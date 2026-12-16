"""完整仓库检查。使用本机回环服务器，脚本不会向外部史料网站发送请求。"""
import argparse
from collections import Counter
import functools
import gzip
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import threading

ROOT = Path(__file__).resolve().parents[1]


def require(value, context):
    if not value:
        raise AssertionError(context)


def verify_archive():
    # Python 从 gzip 逐行还原；不依赖 JS 按年份提前结束的优化。
    rows = gzip.decompress((ROOT/'sources.dat').read_bytes()).decode('utf-8').split('\n')
    raw = (ROOT/'archive-index.js').read_text('utf-8')
    groups = json.loads(raw.split('const ARCHIVE_INDEX = ', 1)[1])
    cursor, year, sources = 0, -3001, Counter()
    for count, start, *head in groups:
        require(start == cursor and count > 0, f'批次不连续 {start}')
        require(head == rows[start].split('\t'), f'首行不符 {start}')
        for number in range(start, start+count):
            row = rows[number].split('\t')
            require(len(row) == 7 and row[:2] == head[:2], f'字段或分组不符 {number}')
            y, k, topic, title, code, date, info = row
            require(year <= int(y) <= 2026 and -3000 <= int(y) != 0, f'年份错误 {number}')
            require(k in ['0','1','2','3'] and code and title and topic, f'档案标识 {number}')
            year = int(y)
            key = next((p for p in ['MET','CMA','P'] if code.startswith(p)), 'CBDB')
            sources[key] += 1
        cursor += count
    require(cursor == len(rows), '档案尾部漏记')
    print('Archive:', cursor, 'groups:', len(groups), dict(sources), flush=True)
    return rows


def worker_check(page, rows):
    # Python 按全表重算命中行号，浏览器用真实 Worker 检查数量、分页和回传字段。
    for lo,hi,query,number in [(-3000,2026,'',0),(-3000,2026,'',1),
                               (-3000,2026,'', (len(rows)-1)//40),
                               (-3000,2026,'世行项目批准',0),(-3000,-1,'',0),(1900,1900,'',0)]:
        hits = [i for i,line in enumerate(rows)
                if lo <= int(line.partition('\t')[0]) <= hi and query in line]
        require(hits, '测试检索应当命中')
        result = page.evaluate("""d=>new Promise((resolve,reject)=>{
          const worker=new Worker('archive-worker.js')
          const t=setTimeout(()=>{worker.terminate();reject(Error('Worker timeout'))},30000)
          worker.onmessage=e=>{clearTimeout(t);worker.terminate();resolve(e.data)}
          worker.onerror=e=>reject(Error(e.message))
          worker.postMessage({init:'remote'})
          worker.postMessage(d)
        })""", dict(id=1,lo=lo,hi=hi,q=query,k='',topic='',page=number))
        ids = hits[number*40:number*40+40]
        require(result.get('count') == len(hits) and
                result.get('set') == [[i,*rows[i].split('\t')] for i in ids],
                f'检索差异 {lo} {hi} {query} {number}')
    print('Worker vs Python: 6 queries OK', flush=True)


def check_routes(page):
    # 真实触发 hashchange，不直接调用内部渲染器。用事件名确认没有停在上一个窗口。
    print('Routes:', page.evaluate("""async()=>{
      async function go(hash) {
        const done=new Promise(r=>window.addEventListener('hashchange',r,{once:true}))
        location.hash=hash
        await done
      }
      const check=(ok,msg)=>{if(!ok)throw Error(msg)}
      const periods=[...EraLibrary.entries.values()]
      for(const p of periods){
        await go('#era/'+p.key)
        check(!ws.hidden && document.querySelector('.wbanner h1').textContent.includes(p.label),p.key)
      }
      const books=Object.keys(StoryShelf.books)
      for(const key of books){
        await go('#story/'+key)
        check(!ws.hidden && warticle.textContent.trim() && document.querySelector('.wbanner h1').textContent.includes(StoryShelf.books[key].title),key)
      }
      const entries=[...Episodes.byId.values()]
      for(const e of entries){
        await go('#event/'+e.id+'/1')
        check(eventRoom.open && evArticle.querySelector('h3')?.textContent===e.nodes[0].title,e.id)
      }
      await go('#world')
      return [periods.length,books.length,entries.length]
    }"""), flush=True)


def check_views(page, count):
    for width,height in [(320,568),(390,844),(844,390),(810,1080),(1280,720),(1440,900)]:
        page.set_viewport_size(dict(width=width,height=height))
        page.wait_for_timeout(180)
        values = page.evaluate("""()=>{
          const expected=new Map(milestones.map(e=>[e.id,e.title]))
          const seen=new Set(), get=()=>{for(const b of scopeItems.children){
            const r=b.getBoundingClientRect()
            if(r.left<0||r.right>innerWidth+1||r.top<0||r.bottom>innerHeight+1)throw Error('越界 '+b.dataset.lens)
            if(expected.get(+b.dataset.lens)!==b.querySelector('span').textContent)throw Error('事件名不符 '+b.dataset.lens)
            seen.add(b.dataset.lens)
          }}
          function scan(){
            seen.clear()
            scopeRange.value=0
            scopeRange.dispatchEvent(new Event('input'))
            for(let n=0;n<=milestones.length;n++){
              get()
              if(scopeForward.disabled)break
              scopeForward.click()
            }
            return seen.size
          }
          setRange(2500,5026)
          scopeSwitch.click()
          const a=scan()
          wideMode.click()
          const b=scan()
          scopeClose.click()
          const names=new Set()
          for(let n=0;n<Number(panCount.value.split('/')[1]);n++){
            for(const button of panNodes.children)names.add(button.dataset.pin)
            panNext.click()
          }
          longMode.click()
          return [a,b,names.size]
        }""")
        require(values == [count]*3, (width, height, values))
        print('Viewport:', width, height, values, flush=True)


class SilentHTTP(SimpleHTTPRequestHandler):
    # 路由测试快速连续切换版画，浏览器可能主动终止上一张图片的传输。
    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            if not self.path.endswith(('.webp','.svg','.png')):
                raise

    def log_message(self, *args):
        pass


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--chromium', help='使用指定的 Chromium 可执行文件')
    parser.add_argument('--archive-only', action='store_true')
    args = parser.parse_args()
    if not (ROOT/'sources.dat').is_file():
        parser.error('精简包不含数据。请在完整仓库中执行此脚本，离线检查可运行 node review/check.cjs。')
    rows = verify_archive()
    if args.archive_only:
        return
    from playwright.sync_api import sync_playwright
    handler = functools.partial(SilentHTTP,directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1',0),handler) as server, sync_playwright() as play:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = play.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        page = browser.new_page(has_touch=True)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
        page.route('**/*',lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
        page.goto(url+'#world', timeout=60000)
        require(not errors,errors)
        info = page.evaluate((ROOT/'review/probe.js').read_text('utf-8'))
        print('Runtime:',{k:v for k,v in info.items() if k!='domains'},flush=True)
        print('Primary sources:',Counter(info['domains']).most_common(11),flush=True)
        worker_check(page,rows)
        check_routes(page)
        check_views(page, info['major'])
        require(not errors, errors[:5])
        browser.close()
        server.shutdown()
    print('PASS')


if __name__ == '__main__':
    main()
