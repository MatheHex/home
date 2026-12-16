// 仅由 review/verify.py 注入测试页，生产页面不加载。只返回计数、标识与域名。
async () => {
  const ok = (value, name) => { if (!value) throw Error(name) }
  const checkSource = s => {
    ok(s && s[0] && /^https?:$/.test(new URL(s[1]).protocol),'来源名称或协议')
  }
  const domains = {}
  const events = new Set()
  for (const [i,e] of records.entries()) {
    ok(e.id===i && e.uid && !events.has(e.uid),'事件编号 '+i)
    events.add(e.uid)
    ok(e.year && Number.isInteger(e.year) && e.year>=-3000 && e.year<=2026,'年份 '+i)
    ok(e.title && e.detail && e.eras,'缺少正文或时期 '+i)
    checkSource([e.src,e.url])
    const host=new URL(e.url).hostname
    domains[host]=(domains[host]||0)+1
  }
  // 从编辑方案和追加条目标志重建主图集合，与运行时主图逐个比 ID。
  const expected = new Set(eraPlan.flatMap(group=>group.flatMap(p=>p.major)))
  for (const [k,plans] of eraPlan.entries()) for(const [i,p] of plans.entries()) {
    for (const [j,x] of (p.extras||[]).entries()) if (x.major) {
      expected.add(records.find(e=>e.code==='local-'+EraLibrary.keyOf(k,i)+'-'+(j+1)).id)
    }
  }
  for (const x of window.ModernPeriods||[]) if(x.major) expected.add(records.find(e=>e.code===x.code).id)
  ok(milestones.length===expected.size && milestones.every(e=>expected.has(e.id)),'大事集合不一致')
  const periods=[...EraLibrary.entries.values()], covered=new Set()
  for (const p of periods) {
    ok(p.row.length && p.events?.length && p.from<=p.to,'空时期 '+p.key)
    const view=EraLibrary.read(p)
    ok(Object.keys(view.nodes).length===p.row.length,'节点标识冲突 '+p.key)
    for (const e of p.row) {
      ok(p.from<=e.year && e.year<=p.to && p.threads[p.byID.get(e.id)],'时期边界或轨道 '+e.id)
      ok(e.eras[p.k]===p.key,'时期反向索引 '+e.id)
      covered.add(e.id)
    }
    for(const n of Object.values(view.nodes)) n.sources.forEach(checkSource)
  }
  ok(covered.size===records.length,'时期覆盖')
  const books=Object.values(StoryShelf.books)
  for (const book of [...books,WarringData]) {
    for (const g of Object.values(book.groups))
      for (const [key] of g.steps) ok(book.nodes[key], '失效故事步骤 '+key)
    for (const n of Object.values(book.nodes)) {
      ok(n.sources?.length,'故事缺少出处 '+n.id)
      n.sources.forEach(checkSource)
    }
  }
  // 从所有时期出发沿子链接正向遍历；应用本身则沿父链查找上级。
  const reached=new Set(), stack=new Set()
  let edges=0, scenes=0
  function visit(id) {
    const e=Episodes.byId.get(id)
    ok(e && !stack.has(id),'无效专题或循环 '+id)
    if(reached.has(id))return
    stack.add(id)
    for (const n of e.nodes) {
      ok(e.tracks[n.track] && n.title && n.text && n.date && n.sources?.length,'节点字段 '+id)
      n.sources.forEach(checkSource)
      scenes++
    }
    for(const [index,child] of Object.entries(e.children)) {
      ok(e.nodes[index],'失效分支 '+id)
      visit(child)
      edges++
    }
    stack.delete(id)
    reached.add(id)
  }
  for (const p of periods) for(const e of p.events) visit(e.id)
  ok(reached.size===Episodes.byId.size && reached.size===EventChapters.length,'不可达专题')
  ok(findEvents('秦扫六合',records).some(e=>e.year===-221),'搜索别名')
  ok(findEvents('新冠',records).some(e=>e.year===2020),'现代事件检索')
  return {records:records.length,major:expected.size,periods:periods.length,books:books.length,
    warring:Object.keys(WarringData.nodes).length,chapters:reached.size,edges,scenes,domains}
}
