"""长卷的世界阶段、画布触摸、详情返回、同屏区间与筛选回归。只读取本机站点。"""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright
from verify import ROOT, SilentHTTP, require


SIZES = [(320, 568), (390, 844), (844, 390), (1440, 900)]
# 用独立的区间表检查时间轴，尤其是公元前后相接处和近现代首尾。
BROAD = [
    ('rivers', -3000, -1001), ('thought', -1000, -301), ('empires', -300, 299),
    ('faith', 300, 999), ('ports', 1000, 1449), ('oceans', 1450, 1749),
    ('industry', 1750, 2026),
]
MODERN = [('revolutions', 1750, 1913), ('crisis', 1914, 1945), ('connections', 1946, 2026)]


def settle(page):
    page.evaluate('() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))')


def check_labels(page, expected):
    settle(page)
    actual = page.evaluate("""() => {
      const rect=n=>n.getBoundingClientRect(), stage=rect(document.getElementById('stage'))
      const bounds=[], labels=[]
      const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1
      for(const btn of document.querySelectorAll('#themeLayer button[data-theme]')){
        const b=rect(btn), x=b.x+b.width/2, y=b.y+b.height/2
        if(!b.width||!b.height||b.left<-.5||b.right>innerWidth+.5||b.top<stage.top-.5||
           b.bottom>stage.bottom+.5||bounds.some(r=>overlap(b,r))||
           document.elementFromPoint(x,y)!==map||getComputedStyle(btn).opacity<.1||
           getComputedStyle(themeLayer).opacity<.1)
          throw Error('题签越界、遮挡或不可见 '+btn.dataset.theme)
        bounds.push(b)
        labels.push(btn.dataset.theme)
      }
      // 旧版以单个汉字分次绘制国名。在本帧中把实际绘制的字拼回去。
      const text=[], original=ctx.fillText
      ctx.fillText=function(s,...args){if(this.globalAlpha>0)text.push(s);original.call(this,s,...args)}
      try{draw()}finally{ctx.fillText=original}
      if(names.some(n=>text.join('').includes(n))||hits.some(a=>a.type==='era'))
        throw Error('宏观比例仍在重复绘制地区或时期标题')
      return labels
    }""")
    require(actual == [row[0] for row in expected], ('阶段顺序或范围错误', actual))


def tap_label(page, band, empty=False):
    key, start, end = band
    label = page.locator(f'#themeLayer [data-theme="{key}"]')
    title = label.locator('strong').inner_text()
    box = label.bounding_box()
    require(box, ('没有题签', key))
    # 题签 DOM 不接收指针事件。不能调用 click() 跳过原画布的命中判断。
    page.touchscreen.tap(box['x'] + box['width']/2, box['y'] + box['height']/2)
    page.locator('#panel.theme').wait_for()
    require(page.locator('#panelTitle').inner_text() == title, ('打开了其他阶段', title))
    result = page.evaluate("""([start,end])=>{
      const btn=panel.querySelector('[data-action=themeZoom]')
      const rows=[...panel.querySelectorAll('#listItems button')]
      return [Number(btn.dataset.from),Number(btn.dataset.to),rows.length,
        rows.every(node=>visible.some(e=>e.id===Number(node.dataset.id)&&e.year>=start&&
          e.year<=end&&e.k===Number(node.dataset.perspective)&&civs.has(e.k)&&kinds.has(e.cat)))]
    }""", [start, end])
    require(result[:2] == [start, end] and result[3] and (result[2] == 0) == empty,
            ('事件、区间或筛选不同步', key, result))
    return title


def check_interval(page, start, end):
    settle(page)
    # 年份从首年到末年都计入，跳过不存在的公元 0 年。
    count = end - start + 1 - int(start < 0 < end)
    actual = page.evaluate('[M.lens,toY(M.lo),toY(M.hi),M.count,spanbar.hidden]')
    require(actual == [True, start, end, count, False], ('同屏年份不符', actual))


def check_page(page):
    minus = page.locator('footer [data-action="minus"]')
    for _ in range(15):
        if minus.is_disabled():
            break
        minus.tap()
        settle(page)
    require(page.evaluate('!M.lens&&Math.abs(M.z-M.minZoom)<.00001'), '缩小按钮未到达最小比例')
    check_labels(page, BROAD)
    for band in BROAD:
        name = tap_label(page, band)
        if band == BROAD[0]:
            first = page.locator('#listItems button').first
            event = first.locator(':scope > span').inner_text()
            first.tap()
            require(page.locator('#panel.detail h1').inner_text() == event, '详情与选中事件不符')
            page.locator('#panel [data-action="back"]').tap()
            require(page.locator('#panel.theme h2').inner_text() == name, '返回未恢复原阶段')
        if band != BROAD[-1]:
            page.locator('#panel [data-action="close"]').tap()
    page.locator('#panel [data-action="themeZoom"]').tap()
    check_interval(page, 1750, 2026)
    check_labels(page, MODERN)
    for band in MODERN:
        tap_label(page, band)
        if band != MODERN[-1]:
            page.locator('#panel [data-action="close"]').tap()
    page.locator('#panel [data-action="themeZoom"]').tap()
    check_interval(page, 1946, 2026)
    require(page.locator('#themeLayer').is_hidden(), '具体时期仍被宏观题签遮挡')

    # 手动设定全部年份也应恢复七段。用真实控件同时改变地区和事件类别。
    page.locator('#interval').tap()
    page.locator('#fromBC').select_option('-1')
    page.locator('#fromNum').fill('3000')
    page.locator('#useSpan').tap()
    check_interval(page, -3000, 2026)
    check_labels(page, BROAD)
    page.locator('#civs [data-k="0"]').tap()
    page.locator('#civs [data-k="1"]').tap()
    page.locator('#filter').tap()
    page.locator('#catgrid [data-cat="数学"]').tap()
    page.locator('#filter').tap()
    settle(page)
    require(page.evaluate("!civs.has(0)&&!civs.has(1)&&kinds.size===1&&kinds.has('数学')"), '筛选未生效')
    tap_label(page, BROAD[0])
    page.locator('#panel [data-action="close"]').tap()
    tap_label(page, BROAD[-1], empty=True)
    require(page.locator('#panel .muted').is_visible(), '筛选为空时缺少提示')
    page.locator('#panel [data-action="close"]').tap()
    if page.viewport_size['width'] == 390:
        # 普通手势缩放与「同屏区间」走不同的比例计算分支。
        page.evaluate('go(T,.248,null,false)')
        settle(page)
        require(page.evaluate("""[...themeLayer.children].slice(-3).map(n=>n.dataset.theme)""")
                == [row[0] for row in MODERN] and page.locator('#themeLayer').is_visible(),
                '长卷近现代放大时缺少细分阶段')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium', help='本机 Chromium 可执行文件')
    args = parser.parse_args()
    handler = partial(SilentHTTP, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as play:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = play.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        try:
            for w, h in SIZES:
                page = browser.new_page(viewport=dict(width=w, height=h), has_touch=True,
                                        is_mobile=w<950, reduced_motion='reduce')
                errors = []
                page.set_default_timeout(4500)
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
                page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
                page.goto(url+'#world', timeout=30000)
                check_page(page)
                page.goto(url+'#overview')
                page.wait_for_selector('#panNodes button')
                page.goto(url+'#epochs')
                page.wait_for_selector('#themeLayer [data-theme="rivers"]')
                check_labels(page, BROAD)
                page.reload()
                check_labels(page, BROAD)
                page.close()
                require(not errors, (w, h, errors))
                print(f'{w}×{h} 阶段、触摸、详情、区间与筛选 PASS', flush=True)
        finally:
            browser.close()
            server.shutdown()


if __name__ == '__main__':
    main()
