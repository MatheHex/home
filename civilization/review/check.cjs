// 离线自检。只依赖 Node.js 18+，无需访问网络，也不读取任何真实历史数据。
'use strict';
const assert = require('node:assert/strict');
const {readFileSync, readdirSync} = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {gzipSync} = require('node:zlib');
const root = path.resolve(__dirname, '..');
const load = name => readFileSync(path.join(root, name), 'utf8');
const A = require('../geometry.js');

// 语法检查不执行页面，不会发起资源请求。
const scripts = readdirSync(root).filter(name => name.endsWith('.js'));
for (const file of scripts) new vm.Script(load(file), {filename: file});
console.log('JS syntax OK:', scripts.length);

// 用显式枚举的自然年序列作为对照，不能用 toT 自己生成预期答案。
const years = [];
for (let year = -3000; year <= 2026; year++) if (year !== 0) years.push(year);
assert.equal(A.T + 1, years.length);
years.forEach((year, i) => {
  assert.equal(A.toT(year), i);
  assert.equal(A.toY(i), year);
});
for (const [w,h] of [[320,460],[390,690],[844,260],[1280,720]]) {
  for (const z of [0.01,1,2.25,6,20]) {
    const m = A.frame(w,h,z,120,-350);
    assert.ok(m.z <= 6 && (m.z < 6 || m.dx === 0));
    let y = -Infinity;
    for (let i = 0; i < years.length; i++) {
      const point = A.point(m,i);
      assert.ok(point.y > y, '年份必须向下递增');
      assert.ok(Math.abs(A.nearest(m,point.x,point.y).t - i) < 1e-6);
      y = point.y;
    }
  }
  for (const size of [1,2,25,500,5026]) {
    for (const mid of [0,2999.5,5025]) {
      const m = A.lens(w,h,mid,size);
      assert.equal(m.hi-m.lo+1,size);
      assert.ok(m.lo>=0 && m.hi<=A.T);
    }
  }
}
console.log('Calendar and layout OK:', years.length, 'years, 20 viewport/zoom combinations');

// 在隔离环境中执行原始 Worker，输入 91 行合成 TSV。分别验证分页、端点、
// 关键词与分类交集，确保结果总数不会因只显示 40 条而变少。
async function testWorker() {
  const rows = Array.from({length:91}, (_, i) =>
    [i+1,i%4,i%2?'B':'A','Probe '+(i%3),'ID'+i,'D','S'].join('\t'));
  const init = gzipSync(rows.join('\n')).toString('base64');
  let reply;
  const ctx = vm.createContext({Blob, Response, DecompressionStream, atob, performance,
    postMessage: value => {reply = JSON.parse(JSON.stringify(value));}});
  vm.runInContext(load('archive-worker.js'),ctx);
  await ctx.onmessage({data:{init}});
  async function check(params, expected) {
    const d = {id:7,k:'',q:'',lo:1,hi:91,page:0,...params};
    await ctx.onmessage({data:d});
    assert.equal(reply.error,undefined);
    assert.equal(reply.id,7);
    assert.equal(reply.count,expected.length);
    const totals = [0,0,0,0];
    for (const i of expected) totals[i%4]++;
    assert.deepEqual(reply.counts,totals);
    assert.deepEqual(reply.set,expected.slice(40*d.page,40*d.page+40)
      .map(i=>[i,...rows[i].split('\t')]));
  }
  for (let page=0; page<4; page++) await check({page},rows.map((_,i)=>i));
  await check({lo:41,hi:41},[40]);
  await check({lo:3,hi:29,groups:['A'],allow:[2],q:'pRoBe  ID'},[2,6,10,14,18,22,26]);
  await check({topic:'B',k:'1',lo:1,hi:10},[1,5,9]);
  await check({q:'no-match'},[]);
  console.log('Archive worker OK: 8 synthetic queries');
}
testWorker().catch(err => {console.error(err);process.exitCode=1;});

// 以每万分之一弧长为步长，独立检查两处回转和三段直道的切线、法线、方向与采样间距。
const FoldRoute=vm.runInNewContext(load('fold-route.js')+';FoldRoute')
const near=(a,b,eps=1e-5)=>assert(Math.abs(a-b)<eps,`${a} vs ${b}`)
for(const [w,h,top] of [[320,454,85],[390,725,105],[430,825,125],[520,710,116],[844,285,52],[768,910,149],[1024,626,115],[1366,658,168],[1440,818,141],[1920,938,210]]){
 const {point,rowAt,spans,left,right,ys,radius}=FoldRoute(w,h,top)
 near(left+right,w);assert(radius<=.105*w); near(spans[0][0],0);near(spans[2][1],1)
 const ry=(h-top)/6,bendRadius=Math.min(radius*radius/ry,ry*ry/radius)
 for(let i=0;i<3;i++){
  const [a,b]=spans[i],d=i%2?-1:1
  near(ys[i],top+(h-top)*(2*i+1)/6)
  assert(a<b && (i===0||a>spans[i-1][1]))
  for(const u of [a,b]){
   near(point(u)[0],(u===a)===(i!==1)?left:right)
   near(point(u)[1],ys[i]);near(point(u,5)[1],ys[i]+5*d)
   const [x1,y1]=point(u-.00000001),[x2,y2]=point(u+.00000001)
   assert(d*(x2-x1)>0)
   near((y2-y1)/(x2-x1),0,.00001)
  }
  const mid=(a+b)/2
  near(point(mid)[0],w/2,.25);assert.equal(rowAt(mid),i)
  if(i<2){
   const turn=(b+spans[i+1][0])/2
   near(point(turn)[0],i?left-radius:right+radius);near(point(turn)[1],ys[i]+ry)
   near(point(turn,5)[0],point(turn)[0]-5)
  }
 }
 let min=Infinity,max=0,prev=point(0),prevRow=0
 for(let k=1;k<=10000;k++){
  const u=k/10000,p=point(u),q=point(u,5),step=Math.hypot(p[0]-prev[0],p[1]-prev[1])
  near(Math.hypot(q[0]-p[0],q[1]-p[1]),5)
  assert(p[0]>=0&&p[0]<=w&&p[1]>=top&&p[1]<=h)
  assert(rowAt(u)>=prevRow);prevRow=rowAt(u)
  min=Math.min(min,step);max=Math.max(max,step);prev=p
 }
 assert(max/min<1.016)
}
console.log('Folded route OK: 100,000 samples, 10 screens')

const WorldThemes=vm.runInNewContext(load('world-themes.js')+';WorldThemes')
for (const detailed of [false, true]) {
  const bands = WorldThemes.bands(detailed)
  assert.equal(bands.length, detailed ? 9 : 7)
  const coverage = [...bands].flatMap(e=>years.filter(y=>y>=e.from && y<=e.to))
  assert.deepEqual(coverage,years,'世界主题必须恰好覆盖每一年')
}
console.log('World themes OK: 7 / 9, without year zero')
