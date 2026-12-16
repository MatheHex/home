"""时期阅读器和多层专题的 Chromium 回归检查，需要项目完整版和 Playwright。"""

import argparse
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from verify import ROOT, SilentHTTP


SIZES = [(320, 568), (390, 844), (844, 390), (1440, 900)]


def check_reader(page, url, width, expect):
    def visit(fragment):
        page.goto(url + fragment, wait_until='domcontentloaded')

    def scene(episode, beat):
        page.wait_for_function('''([episode, beat]) =>
            eventRoom.open && location.hash === `#event/${episode}/${beat}` &&
            evArticle.querySelector('h3')?.textContent === Episodes.byId.get(episode).nodes[beat - 1].title
        ''', arg=[episode, beat])

    def return_to(fragment):
        expect(page.locator('#eventRoom')).to_be_hidden()
        page.wait_for_function('fragment => location.hash === fragment', arg=fragment)

    def branch(episode):
        page.locator('#evBranchToggle').tap()
        page.locator(f'#evBranchMenu [data-child="{episode}"]').tap()

    if width == 390:
        # 从手机画布的专题色带进入，逐层返回时恢复原节点和父专题节号。
        visit('#story/us/us-3')
        page.locator('#wRanges [data-eventstory="economy"]').tap()
        scene('economy', 1)
        page.reload()
        scene('economy', 1)
        expect(page.locator('#ws')).to_have_attribute('data-era', 'no')
        expect(page.locator('#warticle h3')).to_contain_text('权利法案')
        branch('subprime')
        scene('subprime', 1)
        branch('subprime-lending')
        scene('subprime-lending', 1)
        page.reload()
        scene('subprime-lending', 1)
        page.keyboard.press('Escape')
        scene('subprime', 1)
        page.locator('#evReturn').tap()
        scene('economy', 14)
        page.locator('#evReturn').tap()
        return_to('#story/us/us-3')
        expect(page.locator('#warticle h3')).to_contain_text('权利法案')

        visit('#era/us-4')
        page.locator('#wmini .wprimary').tap()
        page.locator('.eraSequence [data-node="scene-us-4-subprime-1"]').tap()
        return_to('#era/us-4/scene-us-4-subprime-1')
        expect(page.locator('#warticle h3')).to_contain_text('花旗')
        page.locator('#warticle .evRead').tap()
        scene('subprime-lending', 1)

        visit('#event/subprime/4')
        branch('subprime-world')
        scene('subprime-world', 1)
        branch('trade-rebound')
        scene('trade-rebound', 1)
        page.locator('#eventOrigin [data-hop="2"]').tap()
        scene('subprime', 4)

        visit('#warring/diplomacy/middle-zhang-chu')
        page.locator('#ws .wbooks').tap()
        page.locator('#wmodal [data-eventstory="economy"]').tap()
        scene('economy', 1)
        page.reload()
        scene('economy', 1)
        expect(page.locator('#warticle h3')).to_contain_text('张仪')
        page.locator('#evReturn').tap()
        return_to('#warring/diplomacy/middle-zhang-chu')

    # 在同一个标签页连续打开同一时期的独立链接，必须各自返回登记的锚点。
    anchors = []
    for episode in ['subprime-pool', 'covid-vaccine-review']:
        visit(f'#event/{episode}/1')
        scene(episode, 1)
        anchor = page.evaluate('''episode => {
            const {home, ref} = Episodes.byId.get(episode)
            return `#era/${home.key}/${ref}`
        }''', episode)
        anchors.append(anchor)
        if episode == 'covid-vaccine-review':
            # 高度受限的屏幕也应能点开直接链接的父专题入口。
            page.locator('#eventOrigin [data-up="covid"]').click()
            scene('covid', 10)
        page.locator('#evReturn').click()
        return_to(anchor)
    assert anchors[0] != anchors[1], anchors

    # 点击横轴和纵轴上首、末节点的分支标签，并返回原节。
    branches = [
        ('western-rome', 1, 'rome-two-capitals'),
        ('caesar-republic', 8, 'augustus-two-faces'),
        ('economy', 16, 'svb-run'),
    ]
    for episode, beat, child in branches:
        visit(f'#event/{episode}/{beat}')
        scene(episode, beat)
        page.locator(f'#evTracks .evFold[data-seq="{beat - 1}"]').click()
        scene(child, 1)
        page.locator('#evReturn').click()
        scene(episode, beat)

    visit('#warring')
    page.locator('#ws .wfind').click()
    for query, found in [('公元221年', False), ('公元前221年', True), ('-221', True), ('221', True)]:
        page.locator('#wq').fill(query)
        count = page.locator('#wfound [data-node]').count()
        assert bool(count) == found, (query, count)

    for origin in ['#archive', '#shelf']:
        visit(origin)
        expect(page.locator('#panel')).to_be_visible()
        visit('#overview')
        expect(page.locator('#panel')).to_be_hidden()
        page.wait_for_function('Panorama.active')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium', help='使用指定的 Chromium 可执行文件')
    args = parser.parse_args()
    if not (ROOT/'data.js').is_file():
        parser.error('此检查需要完整版网站和叙事数据。')
    from playwright.sync_api import expect, sync_playwright

    handler = partial(SilentHTTP, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as play:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = play.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        try:
            for width, height in SIZES:
                page = browser.new_page(viewport={'width': width, 'height': height},
                                        has_touch=width < 900, reduced_motion='reduce')
                page.set_default_timeout(8000)
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
                page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
                check_reader(page, url, width, expect)
                assert not errors, errors
                page.close()
                print(f'{width}×{height}: PASS', flush=True)
        finally:
            browser.close()
            server.shutdown()


if __name__ == '__main__':
    main()
