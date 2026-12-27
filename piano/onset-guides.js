// A guide follows the leading edge (startTick) of a physical note, even
// between beats. Its host shares the note layer's scroll and playback clock.
const svgNS='http://www.w3.org/2000/svg';
const svg=tag=>document.createElementNS(svgNS,tag);
const colors=['var(--mm-l,var(--scene-left,#237f72))','var(--mm-r,var(--scene-right,#c06938))'];

function strand(side){
  const group=svg('g'),line=svg('line'),tips=svg('path');
  group.style.stroke=colors[side];
  group.setAttribute('fill','none');
  line.setAttribute('x2','100%');
  // Distinct dash shapes remain legible without colour. When both hands
  // attack together the two patterns interleave on precisely the same line.
  line.setAttribute('stroke-dasharray',side?'1.5 2 1.5 11':'5 11');
  if(side)line.setAttribute('stroke-dashoffset','-8');
  line.setAttribute('stroke-width',side?'1.25':'1');
  tips.setAttribute('stroke-width','2.2');
  tips.setAttribute('stroke-linecap','round');
  group.append(line,tips);
  return {group,tips};
}

function makeRow(layer,tick){
  const node=svg('svg');
  node.style.cssText='position:absolute;left:0;width:100%;height:4px;overflow:hidden';
  node.setAttribute('data-onset',tick);
  const content=svg('g');
  content.setAttribute('transform','translate(0 2)');
  node.append(content);layer.append(node);
  return {node,content,strokes:[],drawn:[],marks:[]};
}

export function createOnsetGuides(notes){
  const layer=document.createElement('div');
  layer.id='onsetGuides';
  layer.style.cssText='position:absolute;inset:0;pointer-events:none';
  layer.setAttribute('aria-hidden','true');
  notes.before(layer); // behind all note bodies, labels and fingers
  const rows=new Map();
  let enabled=0,min=0,frame=0;

  function begin(left=false,right=false,visibleMin=0){
    enabled=(left?1:0)|(right?2:0);min=visibleMin;frame++;
  }
  function add(note,bounds){
    if(!enabled||note.startTick<min)return;
    // One physical key can represent voices in both hands. Unknown parts
    // are never assigned by pitch or guessed from the other hand.
    const hands=note.sourceHands;
    const mask=enabled&((hands.includes('left')?1:0)|(hands.includes('right')?2:0));
    if(!mask)return;
    const tick=note.startTick;
    let row=rows.get(tick);
    if(!row){row=makeRow(layer,tick);rows.set(tick,row)}
    if(row.frame!==frame){row.frame=frame;row.marks[0]=row.marks[1]=''}
    const start=bounds.left-3,end=bounds.left+bounds.width+3;
    if(mask&1)row.marks[0]+='M'+start+' 0H'+(mask===3?bounds.center:end);
    if(mask&2)row.marks[1]+='M'+(mask===3?bounds.center:start)+' 0H'+end;
  }
  function paint(y){
    for(const [tick,row] of rows){
      if(row.frame!==frame){row.node.remove();rows.delete(tick);continue}
      const top=y(tick)-2;
      if(row.top!==top){row.top=top;row.node.style.top=top+'px'}
      for(let i=0;i<2;i++){
        const path=row.marks[i];
        if(row.drawn[i]===path)continue;
        row.drawn[i]=path;
        if(!path){row.strokes[i]?.group.remove();continue}
        const stroke=row.strokes[i]??=strand(i);
        if(!stroke.group.parentNode)row.content.append(stroke.group);
        stroke.tips.setAttribute('d',path);
      }
    }
  }
  return {layer,begin,add,paint};
}
