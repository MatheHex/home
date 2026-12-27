import {validateEdits} from './brick-data.js?v=20261227.3';
import {MIN_BPM,MAX_BPM,MIN_RATE,MAX_RATE} from './audio.js?v=20261227.1';
const $=id=>document.getElementById(id);
const type='manmantan.practice.v1';
const maxBytes=2*1024*1024;
const maxMarkers=2048;
const valid=(value,min,max)=>Number.isFinite(value)&&value>=min&&value<=max;
const fail=message=>{throw new Error(message)};

// Export only identifiers and scalar practice settings. Never include the score,
// notes, file path, audio, other songs, or arbitrary fields from an input file.
export function practiceRecord(data,current){
  if(data?.type!==type)fail('请选择慢慢弹导出的练习记录。曲谱请从曲库导入。');
  if(!current||data.id!==current.id)fail('记录与当前曲谱不匹配。请先打开备份时使用的同一份曲谱。');
  const v=data.progress,cp=v?.checkpoint;
  const at=p=>valid(p?.tick,0,current.total)&&valid(p?.handleX,0,1);
  if(!v||!valid(v.tick,0,current.total)||!valid(v.xScale,1,4)||!valid(v.yScale,28,140)||
      !['all','score'].includes(v.rangeMode)||!valid(v.scrollLeft,0,1000000)||
      !valid(v.rate,MIN_RATE,MAX_RATE)||!valid(v.bpm,MIN_BPM,MAX_BPM)||
      !at(cp)||typeof cp.enabled!=='boolean'||!Array.isArray(v.sectionMarkers)||
      v.sectionMarkers.length>maxMarkers)fail('记录缺少有效的进度、速度或标记。已保留当前练习。');
  const ids=new Set();
  const sectionMarkers=v.sectionMarkers.map(m=>{
    if(!at(m)||typeof m.id!=='string'||!m.id||m.id.length>128||ids.has(m.id)||
       typeof m.name!=='string'||!m.name.trim()||m.name.length>80||
       typeof m.color!=='string'||!/^#[0-9a-f]{6}$/i.test(m.color))fail('分段记录有误，未应用任何更改。');
    ids.add(m.id);
    return {id:m.id,tick:m.tick,handleX:m.handleX,name:m.name,color:m.color};
  });
  const bricks=v.bricks===undefined?undefined:validateEdits(v.bricks,current.total);
  return {bricks,tick:v.tick,xScale:v.xScale,yScale:v.yScale,rangeMode:v.rangeMode,scrollLeft:v.scrollLeft,
    scrollRatio:valid(v.scrollRatio,0,1)?v.scrollRatio:null,
    bpm:v.bpm,rate:v.rate,checkpoint:{enabled:cp.enabled,tick:cp.tick,handleX:cp.handleX},sectionMarkers};
}

export function setupBackup({read,apply}){
  const status=$('backupStatus'),input=$('backupFile'),confirm=$('applyBackup'),cancel=$('cancelBackup'),undo=$('undoBackup');
  let pending,previous,request=0;
  function reset(clearUndo=true){
    request++;pending=null;confirm.hidden=cancel.hidden=true;status.textContent='';
    if(clearUndo)previous=null;
    undo.hidden=!previous;
  }
  function save(){
    const state=read();if(!state)return;
    reset(false);
    try{
      const title=state.title.slice(0,96);
      const payload={type,id:state.id,title,progress:practiceRecord({type,id:state.id,progress:state.progress},state)};
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
      if(blob.size>maxBytes)fail('分段记录过多，无法导出。');
      const a=document.createElement('a'),url=URL.createObjectURL(blob);
      try{
        a.href=url;
        a.download='慢慢弹-'+title.replace(/[\\/:*?"<>|\u0000-\u001f]/g,'-').slice(0,64)+'.practice.json';
        document.body.append(a);a.click();status.textContent='已请求下载，请保留 .practice.json 文件。';
      }finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
    }catch(e){status.textContent=e.message;}
  }
  async function load(){
    const file=input.files[0];input.value='';if(!file)return;
    reset(false);const ticket=request;
    try{
      if(file.size>maxBytes)fail('练习记录超过 2 MiB，未应用。');
      const raw=await file.text();
      if(ticket!==request)return;
      let json;
      try{json=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{fail('文件无法读取。请重新选择练习记录。')}
      const state=read(),progress=practiceRecord(json,state);
      pending={id:state.id,progress};
      const percent=Math.round(progress.tick/state.total*100);
      status.textContent='将替换本曲当前记录。进度 '+percent+'%，'+progress.sectionMarkers.length+' 条分段线，起点'+(progress.checkpoint.enabled?'已开启':'已关闭')+(progress.bricks?'。将恢复积木划分。':'。保留当前积木划分。');
      confirm.hidden=cancel.hidden=false;undo.hidden=true;
    }catch(e){if(ticket===request)status.textContent=e.message;}
  }
  function restore(revert){
    const selected=revert?previous:pending,now=read();
    if(!selected||!now||selected.id!==now.id){reset();return;}
    reset();const stored=apply(selected.progress);
    if(!revert){previous=now;undo.hidden=false;}
    status.textContent=(revert?'已撤销恢复。':'已恢复，当前已暂停。')+(stored?'':'浏览器禁止保存，仅本次有效。');
  }
  $('backupSave').onclick=save;$('backupOpen').onclick=()=>input.click();input.onchange=load;
  confirm.onclick=()=>restore(false);cancel.onclick=()=>reset(false);undo.onclick=()=>restore(true);
  $('zoomDialog').addEventListener('close',()=>reset(false));
  return {reset};
}
