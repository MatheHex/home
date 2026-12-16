// 独立线程只读取本地档案。首个请求等待解压完成，后续搜索复用分行结果。
let table
async function read(blob){
 // 正式页面按相对路径载入 gzip 字节。另一入口兼容旧版内嵌的 Base64 数据。
 let raw
 if(blob==='remote'){
   const response=await fetch(new URL('sources.dat',self.location.href))
   if(!response.ok)throw Error('Archive HTTP '+response.status)
   raw=new Uint8Array(await response.arrayBuffer())
 }else if(Uint8Array.fromBase64)raw=Uint8Array.fromBase64(blob)
 else{
   const decoded=atob(blob)
   raw=Uint8Array.from(decoded,c=>c.charCodeAt(0))
 }
 const s=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
 return s.split('\n')
}
onmessage=async({data:d})=>{
 if(d.init){table=read(d.init);return}
 try{
 const lines=await table,start=performance.now(),words=d.q.toLowerCase().trim().split(/\s+/).filter(Boolean),set=[],counts=[0,0,0,0]
 let count=0,skip=d.page*40
 // 档案已按年份升序排列，超过结束年即可停止。仍需扫描区间内全部命中才能给出总数。
 for(let j=0;j<lines.length;j++){
   const l=lines[j],i=l.indexOf('\t'),k=+l[i+1],y=+l.slice(0,i)
   if(y<d.lo)continue
   if(y>d.hi)break
   if(d.allow&&!d.allow.includes(k)||d.groups&&!d.groups.includes(l.slice(i+3,l.indexOf('\t',i+3))))continue
   if(d.k!==''&&k!=d.k||d.topic&&!l.startsWith(d.topic+'\t',i+3))continue
   if(words.length){const text=l.toLowerCase();if(!words.every(t=>text.includes(t)))continue}
   // 仅传回本页最多 40 条，首列附上原始行号，供详情卡构造独立编号。
   counts[k]++;if(count>=skip&&count<skip+40)set.push([j,...l.split('\t')]);count++
 }
 postMessage({id:d.id,count,set,counts,ms:performance.now()-start})
 }catch(e){postMessage({error:String(e),id:d.id})}
}
