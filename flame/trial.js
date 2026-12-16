const trials = {
  dragon: {
    name:'烛龙', arena:'无昼窟', image:'dragon',
    forms:[
      ['照夜','镇魔甲胄','04_Lamplord','四盏烛火照亮洞窟。每熄灭一盏，黑暗就逼近一步。最后一盏熄灭时，它会挣碎铠甲。','查看紫焰真身'],
      ['无昼','紫焰真身','05_Unbound','紫焰从裂开的鳞片下涌出。洞窟重新亮起，烛龙恢复生命，攻势也比从前更快。','回到镇魔甲胄']
    ],
    tips:['把准星对准头顶、两只前爪和尾尖的烛火。对烛火造成的伤害会双倍传给烛龙。','想绕到身后时，留一次翻滚躲尾扫。龙车起步前沿侧面撤离。','先补满箭，再打灭最后一烛。破甲后没有烛火弱点，等冲锋结束再蓄力反击。']
  },
  giant: {
    name:'玄骸', arena:'炼体遗窟', image:'giant',
    forms:[
      ['巨人法师','奥术双杖','02_Ascetic','他以秘法催长血肉，神智却一点点消散。蓝杖挥出飞弹时，另一只手仍能横扫近身的对手。','查看炼体失控'],
      ['失控','炼体失控','03_Overgrown','他痛苦地蜷起身体，紫斑沿肌肉蔓延。等那声怒吼落下，两根法杖便会再次砸向地面。','回到双杖形态']
    ],
    tips:['跳砸之后还有三击。先横移离开落点，留着疾驰躲最后的双杖砸地。','喷火经过的地面会一直燃烧。先把玄骸引到外圈，给之后的战斗留下落脚处。','奥术飞弹先散开，再短暂追踪。先侧移，等飞弹转向后再翻滚。贴身时还要看另一只手。']
  },
  spirit: {
    name:'法师的残魂', arena:'残魂试炼', image:'spirit',
    forms:[
      ['','六相祭坛','ritual','残魂绕着古树汲取生机。草地能为它疗伤，却会毒伤闯入者。让火焰替你烧出一条路。','查看祭坛实战'],
      ['','水灵凝聚','spirit','水灵凝聚需要 25 秒。若它成功成形并触碰树干，就会牺牲自己强化古树。','回到六相祭坛']
    ],
    tips:['陨石会避开草地。短暂触碰火雨留下的火焰，再带着灼烧进入草地，点燃草木。','趁水灵尚在凝聚时射散它，也可以引导追踪金箭穿过水灵。','把土丘留在自己和残魂之间。金箭插入后击破土丘，捡起箭芯，按 Tab 瞄准残魂反击。']
  }
};
const get = id => document.getElementById(id);
const video = document.querySelector('video');
let selected, phase;
function drawForm() {
  const t = trials[selected], [suffix, form, photo, note, action] = t.forms[phase];
  get('name').textContent = t.name;
  if(suffix){
    const sub = document.createElement('span');
    sub.textContent = suffix;
    get('name').append(sub);
  }
  get('name').style.fontSize = selected === 'spirit' ? 'clamp(35px, 4.8vw, 66px)' : '';
  get('portrait').src = 'media/' + photo + '.png';
  get('portrait').alt = t.name + ' · ' + form;
  get('arena').textContent = t.arena + '　/　' + form;
  get('lore').textContent = note;
  get('switch').textContent = action;
  get('switch').setAttribute('aria-pressed', String(Boolean(phase)));
}
function choose(){
  selected = Object.hasOwn(trials,location.hash.slice(1)) ? location.hash.slice(1) : 'dragon';
  phase = 0;
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash === '#' + selected) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  }
  const t = trials[selected];
  drawForm();
  get('tips').replaceChildren(...t.tips.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  video.pause();
  video.hidden = selected !== 'giant';
  const still = get('still');
  still.hidden = !video.hidden;
  still.href = still.querySelector('img').src = 'media/' + t.image + '.png';
  still.querySelector('img').alt = t.name + '实机战斗，点击查看原图';
  document.title = t.name + ' · 炎魔 · 三首领试炼';
}
get('switch').addEventListener('click', () => {phase = 1 - phase; drawForm();});
window.addEventListener('hashchange',choose);
choose();
