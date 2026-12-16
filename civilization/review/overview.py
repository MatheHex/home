"""全图布局、放大镜取景、旧链接与跨模式导航回归。仅连接本机。"""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from verify import ROOT, SilentHTTP, require

SIZES = [(320,568),(360,640),(375,667),(390,844),(412,895),(430,932),(465,820),
         (520,820),(568,320),(660,350),(720,360),(760,390),(844,390),(810,1080),
         (1024,768),(1280,720),(1440,900),(1920,1060)]

# 不依赖地图排版算法。每次渲染后以浏览器实测文字和点击区复核边界。
LAYOUT = """() => {
  const seen=new Set(), errors={}
  const rect=n=>n.getBoundingClientRect()
  const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1
  const report=(k,s)=>{errors[k]??=s}
  const visible=selector=>[...document.querySelectorAll(selector)].map(rect).filter(r=>r.width)
  for(const q of ['body>footer>div,#scopeSwitch','body>header>nav,#searchbox,.head-actions','#tools>button,#civs']){
    const parts=visible(q)
    parts.forEach((r,i)=>{
      if(r.left<-1||r.right>innerWidth+1||parts.slice(i+1).some(b=>overlap(b,r)))report('controls',q)
    })
  }
  const stage=rect(document.getElementById('stage'))
  for(let n=0;n<Number(panCount.value.split('/')[1]);n++){
    const blocks=visible('#tools,.panEnd,#panCaption,#panCover')
    const buttons=[...panNodes.children]
    for(const b of buttons){
      const r=rect(b),msg=b.textContent
      if(seen.has(b.dataset.pin))report('repeat',msg)
      seen.add(b.dataset.pin)
      if(r.left<-.5||r.right>innerWidth+.5||r.top<stage.top||r.bottom>stage.bottom)report('bounds',msg)
      if(!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))report('hit',msg)
      if(blocks.some(t=>overlap(t,r)))report('overlap',msg)
      for(const item of b.children){
        const t=rect(item)
        if(t.left<r.left-.5||t.right>r.right+.5||item.scrollWidth>item.clientWidth+1)report('text',msg)
      }
      blocks.push(r)
    }
    panNext.click()
  }
  if(seen.size!==milestones.length)report('coverage',seen.size)
  return errors
}"""


def navigation(browser, url, page):
    for old, book in [('hezong','diplomacy'),('geometry','geometry'),('zero','zero'),('rosetta','rosetta')]:
        # 每个地址都在新文档里初始化，防止上一次加载过的脚本掩盖依赖顺序问题。
        fresh = browser.new_page()
        errors = []
        fresh.on('pageerror', lambda e: errors.append(str(e)))
        fresh.goto(url+'#'+old)
        require(fresh.evaluate("""key=>!ws.hidden && document.querySelector('.wbanner h1')
                .textContent.includes(StoryShelf.books[key].title)""",book) and not errors,(old,errors))
        fresh.close()
    page.goto(url+'#overview')
    page.wait_for_selector('#panNodes button')
    page.goto(url+'#compare/-221/10')
    page.wait_for_selector('#panel.compare',timeout=4000)
    require(page.url.endswith('#compare/-221/10'),page.url)
    page.goto(url+'#overview')
    page.wait_for_selector('#panel',state='hidden')
    require(page.evaluate("""() => records.filter(e=>e.extra).every(e=>findEvents(e.code,records).includes(e))"""),
            '按完整编号必须能找到每条补充记录')
    print('旧链接、同期对照与补充编号通过',flush=True)


def touch(page):
    # 选无大图钉遮挡的真实小点，按屏幕坐标点击，验证镜窗的当前行对应同一个事件。
    pin = page.evaluate("""() => {
      const points=[...document.querySelectorAll('[data-point]')].map(n=>{
        const r=n.getBoundingClientRect()
        return {id:n.dataset.point,x:r.x+r.width/2,y:r.y+r.height/2}
      })
      return points.find(p=>!panNodes.querySelector('[data-pin="'+p.id+'"]') &&
          points.every(q=>p===q||Math.hypot(p.x-q.x,p.y-q.y)>4))
    }""")
    require(pin,'找不到独立小点')
    page.touchscreen.tap(pin['x'],pin['y'])
    focus=page.locator('#scopeItems [aria-current=true]')
    focus.wait_for(timeout=3000)
    require(focus.get_attribute('data-lens')==pin['id'],('小点打开了其他事件',pin))
    page.locator('#scopeClose').tap()
    page.locator('#panNext').tap()
    require(page.evaluate("panCount.value.startsWith('2 /')"),'换组失败')
    page.locator('#panFirst').tap()
    title=page.locator('#panNodes button').first
    title.tap()
    page.locator('#panel [data-action="close"]').tap()
    page.locator('#civs [data-k="0"]').tap()
    require(page.evaluate("""!civs.has(0) && document.querySelectorAll('[data-point]').length===visible.length
      && visible.every(e=>e.k!==0) && panCount.value.startsWith('1 /')"""),'地区筛选未同步')
    page.locator('#civs [data-k="0"]').tap()
    require(page.evaluate("document.querySelectorAll('[data-point]').length===milestones.length"),'恢复地区失败')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium')
    args = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SilentHTTP,directory=str(ROOT))) as server, sync_playwright() as play:
        Thread(target=server.serve_forever,daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = play.chromium.launch(executable_path=args.chromium,args=['--disable-gpu'])
        page = browser.new_page(has_touch=True,is_mobile=True)
        errors = []
        page.set_default_timeout(5000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        navigation(browser,url,page)
        for w,h in SIZES:
            page.set_viewport_size(dict(width=w,height=h))
            page.evaluate('() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))')
            if w in [320,390,844,1440]:
                touch(page)
            result = page.evaluate(LAYOUT)
            if result:
                errors.append([w,h,result])
            print(w,h,result or 'OK',flush=True)
        browser.close()
        server.shutdown()
        require(not errors,errors)
    print('PASS')


if __name__=='__main__':
    main()
