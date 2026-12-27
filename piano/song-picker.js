import {labelFor} from './practice-tools.js?v=20261227.1';
import {icon,readPreference,writePreference} from './studio.js?v=20261227.1';

const $=id=>document.getElementById(id);
const node=(tag,cls,text)=>{
 const e=document.createElement(tag);
 if(cls)e.className=cls;
 if(text!==undefined)e.textContent=text;
 return e;
};
const button=cls=>{const b=node('button',cls);b.type='button';return b;};
const textKey=s=>s.normalize('NFKD').toLocaleLowerCase().replace(/[\p{M}\p{P}\p{Z}\s]/gu,'');
const readIds=name=>{
 const a=readPreference(name,[]);
 return Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)))]:[];
};
const recentKey='@recent',importsKey='@imports';
function aliases(title){
 if(title.includes('月光奏鸣曲')){
   const n=Number(title.match(/第(\d)乐章/)?.[1]);
   return ['月光'+n,'月光'+'一二三'[n-1],'第'+'一二三'[n-1]+'乐章','Moonlight '+n,'Beethoven'];
 }
 if(title.includes('卡农'))return ['Canon in D','Pachelbel'];
 if(title.includes('车尔尼'))return ['Czerny'];
 if(title.includes('布格缪勒'))return ['Burgmuller'];
 return [];
}
// Match only actual local imports requested for this library. A title does not
// supply any musical content. Removing the heart overrides the initial choice.
function requestedImport(e){
  if(e.group)return false;
  return [e.title,e.fileName].some(source=>{
    const name=source.normalize('NFKC').replace(/(?:\.pianoroll)?\.json$/i,'');
    return /(?:^|[^a-z])let[\s_.-]*it[\s_.-]*go(?![a-z])|随它吧/i.test(name)||
      /(?:卡农|canon).{0,18}(?:简易|入门|easy)|(?:简易|入门|easy).{0,18}(?:卡农|canon)/i.test(name);
  });
}
function groupLabel(group){
 if(group==='')return '全部曲集';
 if(group===recentKey)return '最近练习';
 if(group===importsKey)return '我的导入';
 return group.replace(/^\d+\s*/,'');
}

export function createSongPicker({catalog,personal,featured,load,current}){
 const selector=$('scoreGroup'),search=$('songSearch'),list=$('songList'),nav=$('libraryNav');
 const defaults=new Set([...featured,...catalog.filter(e=>e.group===personal).map(e=>e.id)]);
 const added=new Set(readIds('recommend')),excluded=new Set(readIds('hiddenRecommendations'));
 let recent=readIds('recent'),entries=[],warning='',filter=personal,status='',saved=true,searchOrigin=personal;
 const localPicks=new Set();
 const isDefault=id=>defaults.has(id)||localPicks.has(id);
 const recommended=id=>added.has(id)||isDefault(id)&&!excluded.has(id);
 const groups=[personal,recentKey,importsKey,'',...new Set(catalog.filter(e=>e.group!==personal).map(e=>e.group))];
 const groupIcons=new Map([[personal,'pin'],[recentKey,'clock'],[importsKey,'file'],['','book']]);
 const navButtons=new Map();
 const books=new Map();
 function select(value){
   filter=value;search.value='';searchOrigin=value;
   render(true);
 }
 selector.replaceChildren(...groups.map(group=>{
    const b=button('collection');b.dataset.group=group;
    const glyph=groupIcons.get(group)?icon(groupIcons.get(group)):node('span','collection-id',group.slice(0,2));
    const label=groupLabel(group);
    const [name,caption]=label.split(' · ');
    const t=node('span','category-text');t.append(node('strong','',name));
    if(caption)t.append(node('small','',caption));
    b.append(glyph,t,node('span','count'));b.title=label;
    b.onclick=()=>select(group);nav.append(b);navButtons.set(group,b);
    return new Option(label,group);
 }));
 selector.onchange=()=>select(selector.value);
 search.oninput=()=>{
    if(search.value.trim()){if(filter!=='')searchOrigin=filter;filter='';}
    else filter=searchOrigin;
    render(true);
 };
 search.addEventListener('keydown',e=>{
   if(e.isComposing)return;
   if(e.key==='Escape'&&search.value){e.preventDefault();e.stopPropagation();select(searchOrigin);}
   if(e.key==='Enter'){e.preventDefault();list.querySelector('.song-list-item')?.click();}
   if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('.song-list-item')?.focus();}
 });
 $('viewAll').onclick=()=>select('');
 function record(id){
   recent=[id,...recent.filter(k=>k!==id)].slice(0,24);
   writePreference('recent',recent);
 }
 function togglePin(e){
    const add=!recommended(e.id);
    if(add){if(!isDefault(e.id))added.add(e.id);excluded.delete(e.id);}
    else{added.delete(e.id);if(isDefault(e.id))excluded.add(e.id);}
    const stored=writePreference('recommend',[...added]);
    saved=writePreference('hiddenRecommendations',[...excluded])&&stored;
    status=add?'已加入个人推荐':'已从个人推荐移出，曲谱仍在全部曲集';
    render();
 }
 function groupEntries(group){
   if(group===personal){
     const rank=id=>{
       const i=featured.indexOf(id);
       if(localPicks.has(id))return 1.5;
       return i>=0?i:featured.length+(added.has(id)?0:1);
     };
     return entries.filter(e=>recommended(e.id)).sort((a,b)=>rank(a.id)-rank(b.id));
   }
   if(group===recentKey)return recent.map(id=>books.get(id)).filter(Boolean);
   if(group===importsKey)return entries.filter(e=>!e.group);
   return !group?entries:entries.filter(e=>e.group===group);
 }
 function makeRow(e,i){
   const row=node('div','work-row'),active=e.id===current(),pinned=recommended(e.id);
   const b=button('song-list-item');b.dataset.id=e.id;b.title=e.title+'\n'+e.fileName;
   b.setAttribute('aria-current',String(active));
   const index=node('span','work-index',active?'':String(i+1).padStart(2,'0'));
   if(active)index.append(icon('tune'));
   const details=node('span','work-info'),label=labelFor(e.title);
   const suffix=e.title.split('__')[1]?.trim();
   const info=[label.by==='钢琴练习'?'':label.by,e.arrangement||label.tempo||(suffix&&!/^(完整版|AI复核)$/.test(suffix)?suffix:''),e.notes+' 音'];
   if(!e.group)info.push(e.persisted?'本机导入':'仅本次');
   if(e.review==='draft')info.push(e.scoreCheck==='unreviewed'?'未校对':'草稿');
   // Keep draft warnings on the row. The full review status lives with the source metadata.
   details.append(node('strong','',label.title),node('small','',info.filter(Boolean).join('  ·  ')));
   b.append(index,details);
   if(active){row.classList.add('current');b.append(node('span','current-tag','当前'));}
   b.onclick=async()=>{
      if(b.disabled)return;
      b.disabled=true;row.classList.add('opening');$('libraryStatus').textContent='正在打开…';
      try{await load(e.id);}finally{row.classList.remove('opening');b.disabled=false;}
   };
   const pin=button('pin-song');pin.append(icon('pin'));pin.setAttribute('aria-pressed',String(pinned));
   pin.title=pinned?'从个人推荐移出':'加入个人推荐';
   pin.setAttribute('aria-label',pin.title+' · '+label.title);
   pin.onclick=()=>{
     togglePin(e);
     const focus=Array.from(list.querySelectorAll('.song-list-item')).find(x=>x.dataset.id===e.id)?.nextElementSibling??list.children[i]?.lastElementChild??list.lastElementChild?.lastElementChild??search;
     focus.focus({preventScroll:true});
   };
   row.append(b,pin);return row;
 }
 function render(reset=false){
   if(reset)status='';
   const top=reset?0:list.scrollTop;
   const words=search.value.trim().split(/\s+/).map(textKey).filter(Boolean);
   selector.value=filter;
   for(const [group,b] of navButtons){
      b.setAttribute('aria-pressed',String(group===filter));
      b.lastChild.textContent=groupEntries(group).length;
   }
   const rows=groupEntries(filter).filter(e=>words.every(w=>e.search.includes(w)));
   const active=books.get(current());
   $('catalogCount').textContent=entries.length+' 首';
   $('reviewNote').textContent=!active?.group?'':active.review==='draft'?
      (active.scoreCheck==='unreviewed'?'未校对':'草稿'):active.scoreCheck==='aiChecked'?'AI 复核':'已校对';
   $('groupName').textContent=words.length?'搜索结果':groupLabel(filter);
   $('libraryStatus').textContent=rows.length+' 首';
   $('persistState').textContent=[status,!saved?'本次更改无法永久保存':warning].filter(Boolean).join(' · ')||'导入文件保存在本机';
   $('libraryEmpty').hidden=!!rows.length;list.hidden=!rows.length;
   if(!rows.length){
     $('emptyTitle').textContent=words.length?'没找到匹配的曲谱':filter===importsKey?'还没有导入曲谱':'这里还没有乐曲';
     $('emptyHelp').textContent=words.length?'试试曲名中的几个字，或作曲家和编号。':filter===importsKey?'点右上方导入曲谱，选择 .pianoroll.json 文件。':'在全部曲集里打开一首，点心形图标即可加入个人推荐。';
   }
   list.replaceChildren(...rows.map(makeRow));list.scrollTop=top;
 }
 function update(items,problem=''){
   books.clear();localPicks.clear();warning=problem;
   entries=items.map(e=>{
     if(requestedImport(e))localPicks.add(e.id);
     const row={...e,search:textKey([e.title,e.fileName,e.group,...aliases(e.title)].join(' '))};
     books.set(e.id,row);return row;
   });
   render();
 }
 function imported(e){
    const pinned=recommended(e.id)||(requestedImport(e)&&!excluded.has(e.id));
    status=pinned?'已导入个人推荐。':'已导入。点心形图标加入个人推荐。';
    filter=pinned?personal:importsKey;search.value='';searchOrigin=filter;
    return pinned;
 }
 return {update,record,imported,render};
}
