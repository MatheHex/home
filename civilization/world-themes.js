// 世界长卷的跨地区导览。题名由本项目拟定，分期思路参考 UCLA 的世界史课程。
// 起止年都包含在内。第 7 段放大后拆成 3 段，前 6 段沿用同一批对象。
const WorldThemes=(()=>{
 const early=[
  {id:'rivers',from:-3000,to:-1001,title:'河谷与古城',
   intro:'从尼罗河到印度河，再到长江下游，人们如何调水、储粮，养活一座座古城？'},
  {id:'thought',from:-1000,to:-301,title:'诸国与思想',
   intro:'孔子周游列国，释迦牟尼在北印度传法，柏拉图在雅典办学，他们怎样看待理想的生活？'},
  {id:'empires',from:-300,to:299,title:'帝国与商路',
   intro:'汉朝的使者走向西域，印度洋上的商船往来于南亚和红海，丝绸与香料经多次转手抵达地中海。'},
  {id:'faith',from:300,to:999,title:'迁徙与信仰',
   intro:'玄奘从印度带回佛经时，兴起于阿拉伯半岛的伊斯兰教也在向北非和西亚传播。'},
  {id:'ports',from:1000,to:1449,title:'商港与驼队',
   intro:'海船载着瓷器和香料穿行于印度洋，驼队则带着黄金和盐往返撒哈拉南北。'},
  {id:'oceans',from:1450,to:1749,title:'远洋与殖民',
   intro:'远洋航线把美洲作物带到欧亚大陆，欧洲殖民者也把大批非洲人强行贩运到美洲。'}
 ]
 const modern={id:'industry',from:1750,to:2026,title:'工业与互联',
  intro:'从苏伊士运河通航到万维网诞生，货物和消息穿越大洲与海洋的速度有了怎样的变化？'}
 const recent=[
  {id:'revolutions',from:1750,to:1913,title:'工业与革命',
   intro:'蒸汽动力改变了英国的工厂和日本的铁路，大西洋两岸的革命让更多人追问国家权力来自哪里。'},
  {id:'crisis',from:1914,to:1945,title:'战争与危机',
   intro:'两次世界大战和经济大萧条波及多洲，埃及与印度的民众也在这段岁月里争取独立。'},
  {id:'connections',from:1946,to:2026,title:'冷战与互联',
   intro:'亚非多国相继独立，美苏把竞争带入太空，随后数字通信又改变了各洲人们相互联系的方式。'}
 ]
 const broad=[...early,modern],fine=[...early,...recent]
 function bands(detail=false){return detail?fine:broad}

 // 只保存编辑选题的稳定编号。正文、日期与地区叙述都从当前地图读取。
 const picks={
  rivers:['R1-0-0','R1-2-3','R1-3-5','R1-1-5','R1-0-9'],
  thought:['R1-0-15','ER04','R1-2-16','ER07','R1-3-44'],
  empires:['R1-0-30','R1-0-35','GR05','R1-1-48','R1-2-27'],
  faith:['R1-1-57','R1-2-35','R1-3-76','CR05','REG-baghdad-1'],
  ports:['R1-1-85','R1-2-69','REG-baghdad-10','R1-1-92','CR08'],
  oceans:['R1-1-97','R1-2-83','R1-0-118','GR09','R1-2-98'],
  industry:['R1-1-127','GR10','REG-meiji-4','R1-1-179','R1-0-152','scene-us-4-covid-4'],
  revolutions:['R1-1-127','REG-us-1','R1-1-128','GR10','REG-meiji-4','R1-0-135'],
  crisis:['R1-1-144','GN41','R1-2-123','R1-0-140','R1-1-152','REG-ussr-6'],
  connections:['R1-2-126','REG-ussr-10','REG-us-14','R1-1-179','R1-0-152','scene-us-4-covid-4']
 }
 function examples(theme){
  const pool=visible.filter(e=>e.year>=theme.from&&e.year<=theme.to)
  const ids=picks[theme.id]
  const selected=new Set(ids.map(id=>pool.find(e=>e.uid===id)).filter(Boolean))
  // 筛选后以剩余地区的大事补位，优先选还未出现的地区。不能改动 visible 的时间顺序。
  if(selected.size<ids.length){
   const regions=new Set([...selected].map(e=>e.k))
   pool.sort((a,b)=>a.rank-b.rank||a.t-b.t)
   for(const e of pool){
    if(selected.size===ids.length)break
    if(!regions.has(e.k)){selected.add(e);regions.add(e.k)}
   }
   for(const e of pool){
    if(selected.size===ids.length)break
    selected.add(e)
   }
  }
  return [...selected].sort((a,b)=>a.t-b.t||a.id-b.id)
 }

 function open(theme){
  const {title,from,to,intro}=theme,events=examples(theme)
  context={name:title,fn:()=>open(theme)}
  showPanel('theme',title,
   '<div class="themeDates">'+fmt(from)+' — '+fmt(to)+'</div>'+
   '<p class="themeIntro">'+esc(intro)+'</p>'+
   '<button class="primary" data-action="themeZoom" data-from="'+from+'" data-to="'+to+'"><i>'+icon('fit')+'</i>放大这一段</button>'+
   '<h3>同期大事</h3>'+
   (events.length?'<div id="listItems">'+events.map(rowButton).join('')+'</div>':'<div class="muted">这一段没有符合当前筛选条件的大事。</div>')+
   '<div class="themeNote">这些年份方便对照各地历史，各地区的变化有先有后。'+
   '<a target="_blank" rel="noopener noreferrer" href="https://whfua.history.ucla.edu/shared/units.php">分期参考 · UCLA 世界史课程</a></div>')
  // 同一件事可在不同地区中讲述。保留启用的视角，使点开的详情与列表一致。
  panel.querySelectorAll('#listItems [data-id]').forEach((button,i)=>{
   button.dataset.perspective=events[i].k
  })
 }
 return {bands,open}
})()
