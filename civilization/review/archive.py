"""在真实浏览器中检查档案、同期对照和搜索定位。"""
import argparse
from collections import Counter
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from build_archive_counts import render_counts
from verify import ROOT, SilentHTTP, require, verify_archive, worker_check


class ArchiveHTTP(SilentHTTP):
    def do_GET(self):
        if self.path.partition("?")[0] == self.server.fail_path:
            self.server.attempts += 1
            if self.server.attempts == 1:
                self.send_error(503)
                return
        super().do_GET()


def check_period_counts(page, records):
    periods = page.evaluate("""() => [...EraLibrary.entries.values()].map(
        ({key,k,from,to,archiveCount}) => ({key,k,from,to,archiveCount}))""")
    expected = Counter()
    counts = Counter()
    for row in records:
        year, region, _ = row.split('\t', 2)
        counts[(int(year), int(region))] += 1
    for (year, region), count in counts.items():
        matches = [p for p in periods if p['k'] == region and p['from'] <= year <= p['to']]
        require(len(matches) == 1, f'档案应对应唯一时期 {year}/{region}')
        expected[matches[0]['key']] += count
    for period in periods:
        key = period['key']
        require(period['archiveCount'] == expected[key], f'时期档案总数不一致 {key}')
    print(f'时期档案数量一致 · {len(periods)} 个时期')


def check_navigation(page, url):
    page.goto(url + '#world')
    page.locator('#query').fill('zz-top-impossible-exact-identifier')
    page.locator('#query').press('Enter')
    require(page.locator('#aq').input_value() == 'zz-top-impossible-exact-identifier', '键盘打开档案')

    page.goto(url + '#compare/1850/25')
    page.locator('.cols h3').filter(has_text='日本').wait_for()
    page.goto(url + '#compare/1975/0')
    for region in [6, 7]:
        page.locator(f'.cols button[data-perspective="{region}"]').filter(has_text='对接').first.wait_for()
    page.locator('[data-areg="0"]').click()
    for field in ['#al', '#au']:
        require(page.locator(field).input_value() == '1975', '同期档案继承年窗')
    page.get_by_role('button', name='返回同期对照', exact=True).click()
    require(page.locator('#yr').input_value() == '1975' and
            page.locator('#span').input_value() == '0', '恢复原同期对照')

    origin = page.evaluate("""[...EraLibrary.entries.values()].find(
        p => p.k === 0 && p.archiveCount > 100).key""")
    page.goto(url + '#era/' + origin)
    page.locator('[data-do="eraArchive"]').click()
    fields = [page.locator(field) for field in ['#ak', '#al', '#au']]
    scope = [field.input_value() for field in fields]
    page.locator('#aq').fill('任职')
    page.locator('#ac').click()
    require([field.input_value() for field in fields] == scope, '清除查询后保留原时期范围')
    page.locator(f'#panel [data-period="{origin}"]').wait_for()

    page.goto(url + '#archive')
    page.get_by_text('262,645 条 · 中国', exact=False).wait_for()
    stale = page.evaluate("""() => {
        $('#aq').value = 'MET547537'
        $('#aq').dispatchEvent(new Event('input'))
        return document.querySelectorAll('[data-arc]').length
    }""")
    require(stale == 0, '输入查询后立即清除旧记录')
    page.locator('[data-arc="0"]').filter(has_text='MET547537').click()
    page.get_by_role('button', name='返回档案', exact=True).click()
    require(page.locator('#aq').input_value() == 'MET547537', '恢复原档案查询')
    page.locator('#panel [data-action="close"]').click()
    require(page.evaluate("location.hash === '#world'"), '关闭档案时清除深链')

    for major in [True, False]:
        event = page.evaluate("""major => records.find(e =>
            !!e.major === major && !e.extra && e.k === 0 &&
            !EraLibrary.forEvent(e).eventById.has(e.id))""", major)
        page.locator('#query').fill(event['title'])
        page.locator(f'#results [data-id="{event["id"]}"]').click()
        if major:
            page.locator('#panel h1').filter(has_text=event['title']).wait_for()
            require(page.evaluate('id => target === id', event['id']), '大事定位到原图钉')
            page.locator('#panel [data-action="close"]').click()
        else:
            page.locator('#ws').wait_for()
            require(page.evaluate("id => location.hash.endsWith('/e' + id)", event['id']),
                    '普通事件定位到精确时期节点')
    print('档案、同期对照与搜索定位通过')


def check_recovery(browser, url, server):
    for path, reopen in [('/sources.dat', False), ('/sources.dat', True), ('/archive-worker.js', False)]:
        server.fail_path, server.attempts = path, 0
        page = browser.new_page(viewport={'width': 390, 'height': 844})
        page.goto(url + '#archive')
        retry = page.get_by_role('button', name='重试', exact=True)
        retry.wait_for()
        if reopen:
            page.locator('#panel [data-action="close"]').click()
            page.goto(url + '#archive')
        else:
            retry.click()
        page.locator('#asum').filter(has_text='262,645').wait_for()
        require(server.attempts == 2, f'档案恢复应发起两次请求 {path}')
        page.locator('#at').select_option('世行项目批准')
        page.locator('#asum').filter(has_text='1,315').wait_for()
        page.locator('[data-arc="0"]').click()
        page.locator('#panelTitle').filter(has_text='经济').wait_for()
        page.close()
        print(f'{path} 首次 503 后恢复 · {"关闭重开" if reopen else "重试"}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium', help='使用指定的 Chromium 可执行文件')
    args = parser.parse_args()
    from playwright.sync_api import sync_playwright

    records = verify_archive()
    require((ROOT / 'archive-counts.js').read_text(encoding='utf-8') == render_counts(),
            '轻量索引需要用 review/build_archive_counts.py 重新生成')
    handler = partial(ArchiveHTTP, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as play:
        server.fail_path = None
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = play.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        page = browser.new_page()
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
        page.goto(url + '#world')
        check_period_counts(page, records)
        worker_check(page, records)
        check_navigation(page, url)
        require(not errors, errors)
        page.close()
        check_recovery(browser, url, server)
        browser.close()
        server.shutdown()
    print('PASS')


if __name__ == '__main__':
    main()
