import * as T from "./three.js";
const preset={
  "schema": 1,
  "axes": {
    "length": "metre",
    "up": "+Y",
    "forward": "+X",
    "ground": "XZ"
  },
  "moves": {
    "idle": {
      "duration": 2.1,
      "loop": true
    },
    "run": {
      "duration": 0.54,
      "loop": true,
      "contact": [
        0,
        0.5
      ]
    },
    "attack": {
      "duration": 0.43,
      "loop": false
    },
    "dash": {
      "duration": 0.28,
      "loop": false
    },
    "hit": {
      "duration": 0.26,
      "loop": false
    },
    "fall": {
      "duration": 0.64,
      "loop": false
    }
  },
  "player": {
    "ling": {
      "projectileColor": 7272173,
      "attackSfx": [
        "JianAir0",
        "JianAir1",
        "JianAir2"
      ],
      "fireSpeed": 19,
      "attachment": "joint_04"
    },
    "sun": {
      "projectileColor": 16767858,
      "attackSfx": [
        "SunLaunch"
      ],
      "fireSpeed": 25,
      "attachment": "joint_04"
    },
    "flame": {
      "projectileColor": 16745266,
      "attackSfx": [
        "Attack"
      ],
      "fireSpeed": 15,
      "attachment": "joint_04"
    }
  },
  "travel": {
    "dashTime": 0.21,
    "dashRange": 4.2,
    "stepDistance": 1.37,
    "steps": [
      "ClothStep0",
      "ClothStep1",
      "ClothStep2",
      "ClothStep3"
    ],
    "dashSfx": "PivotSilk"
  },
  "ambience": "shore",
  "impact": "JianEdge1",
  "pulse": [
    "Splash",
    "JianArc"
  ],
  "boss": {
    "quake": {
      "aura": 16751432,
      "intro": "RiteEarth"
    },
    "tide": {
      "aura": 4318956,
      "intro": "RiteWater"
    },
    "eclipse": {
      "aura": 16287487,
      "intro": "RiteFire"
    }
  }
}
;
const field={
  "name": "风灯原",
  "limit": 81,
  "seed": 4242,
  "landmarks": [
    [
      "风灯台",
      0,
      0,
      "#ffe3a0"
    ],
    [
      "赤枫渡",
      -48,
      -4,
      "#ff9160"
    ],
    [
      "悬镜关",
      1,
      -52,
      "#e3c292"
    ],
    [
      "鸣泉井",
      50,
      1,
      "#82efee"
    ],
    [
      "沉舟滩",
      3,
      50,
      "#e7cb8e"
    ]
  ]
}
;
const actors=[{"id": "ling", "file": "models/guichao-r1/ling.glb", "triangles": 143196, "vertices": 83559, "mixedWeights": 46275, "joints": 53, "clips": {"idle": 2.8, "run": 0.54, "attack": 0.47, "backhand": 0.49, "thrust": 0.45, "dash": 0.32, "edict": 0.77, "array": 1.0, "cast": 0.74, "hit": 0.32, "stagger": 0.61, "fall": 1.12, "victory": 1.8}, "materials": 20, "pieces": 16, "title": "凌霄", "role": "sword", "source": "hero_r1_ling", "scale": 1.29, "labels": {"idle": "待机", "run": "移动", "attack": "出剑", "backhand": "回身横削", "thrust": "长锋刺击", "dash": "瞬身斩", "edict": "剑令", "array": "起阵", "cast": "施术", "hit": "受击", "stagger": "重击踉跄", "fall": "倒地", "victory": "收式"}, "profile": "guichao-r1"}, {"id": "mage", "file": "models/guichao-r1/mage.glb", "triangles": 125430, "vertices": 76404, "mixedWeights": 36059, "joints": 39, "clips": {"idle": 3.4, "run": 0.86, "attack": 0.46, "charge": 0.9, "glidecast": 0.8, "dash": 0.42, "nova": 0.67, "power": 1.14, "echo": 0.57, "hit": 0.38, "stagger": 0.68, "fall": 1.38, "victory": 2.1}, "materials": 14, "pieces": 11, "title": "奥法师", "role": "arcane", "source": "hero_r1_mage", "scale": 1.18, "labels": {"idle": "待机", "run": "浮行", "attack": "落印", "charge": "聚印", "glidecast": "行咒", "dash": "闪烁", "nova": "抗拒火环", "power": "奥术之力", "echo": "回响", "hit": "受击", "stagger": "重击踉跄", "fall": "失坠", "victory": "归星"}, "profile": "guichao-r1"}, {"id": "sun", "title": "逐日", "source": "hero2", "role": "bow", "scale": 1.36, "triangles": 12642, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/sun.glb"}, {"id": "flame", "title": "炎魔", "source": "hero0", "role": "brute", "scale": 1.22, "triangles": 35124, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/flame.glb"}, {"id": "wolf", "title": "灰脊狼", "source": "wild0", "role": "hound", "scale": 0.85, "triangles": 3090, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/wolf.glb"}, {"id": "spider", "title": "雾蛛", "source": "wild1", "role": "bug", "scale": 0.8, "triangles": 3032, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/spider.glb"}, {"id": "scarab", "title": "铠甲虫", "source": "wild3", "role": "bug", "scale": 0.83, "triangles": 2980, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/scarab.glb"}, {"id": "spark", "title": "焰灵", "source": "wild4", "role": "hover", "scale": 0.73, "triangles": 1938, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/spark.glb"}, {"id": "rhino", "title": "裂角犀", "source": "wild8", "role": "hound", "scale": 1.1, "triangles": 3458, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/rhino.glb"}, {"id": "hawk", "title": "雷翼隼", "source": "wild13", "role": "wing", "scale": 0.76, "triangles": 4164, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/hawk.glb"}, {"id": "quake", "title": "裂地巨兽", "source": "wild14", "role": "hound", "scale": 2.3, "triangles": 3458, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/quake.glb"}, {"id": "tide", "title": "潮汐女王", "source": "wild15", "role": "hover", "scale": 2.2, "triangles": 4246, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/tide.glb"}, {"id": "eclipse", "title": "日蚀魔龙", "source": "wild16", "role": "wing", "scale": 1.82, "triangles": 3728, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/eclipse.glb"}, {"id": "bandit", "title": "山匪", "source": "kit20", "role": "guard", "scale": 1.17, "triangles": 2842, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/bandit.glb"}, {"id": "scout", "title": "山林弓手", "source": "kit21", "role": "guard", "scale": 1.17, "triangles": 3374, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/scout.glb"}, {"id": "guard", "title": "盾卫", "source": "kit22", "role": "guard", "scale": 1.17, "triangles": 4102, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/guard.glb"}, {"id": "herbalist", "title": "药师", "source": "kit23", "role": "guard", "scale": 1.17, "triangles": 3698, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/herbalist.glb"}, {"id": "twin", "title": "双刀精锐", "source": "kit24", "role": "guard", "scale": 1.17, "triangles": 3596, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/twin.glb"}, {"id": "captain", "title": "精兵队长", "source": "kit25", "role": "guard", "scale": 1.17, "triangles": 3988, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/captain.glb"}, {"id": "chief", "title": "断岳寨主", "source": "kit26", "role": "guard", "scale": 1.17, "triangles": 5530, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/chief.glb"}, {"id": "remnant", "title": "法师残魂", "source": "kit27", "role": "hover", "scale": 1.17, "triangles": 10376, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/remnant.glb"}, {"id": "tidekin", "title": "水元素", "source": "kit28", "role": "hover", "scale": 1.17, "triangles": 3922, "clips": ["idle", "run", "attack", "dash", "hit", "fall"], "file": "models/tidekin.glb"}];
// Small reader for the TideCommons GLB profile: rigid node trees, shared mesh buffers and linear actions.
const library={};
function decode64(str){const s=atob(str),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
async function loadActor(spec){
 const stream=(await readAsset('actors/'+spec.id+'.bin')).body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=await new Response(stream).arrayBuffer(),n=new DataView(bytes).getUint32(12,true);
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,n)));
 function get(id){const acc=doc.accessors[id],v=doc.bufferViews[acc.bufferView],A=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[acc.componentType];return new A(bytes,28+n+v.byteOffset,v.byteLength/A.BYTES_PER_ELEMENT)}
 const root=new T.Group(),nodes=doc.nodes.map(node=>{
  let g=new T.Object3D();
  if(node.mesh!==undefined){
   const p=doc.meshes[node.mesh].primitives[0],a=p.attributes,b=new T.BufferGeometry();
   b.setAttribute('position',new T.BufferAttribute(get(a.POSITION),3));
   b.setAttribute('normal',new T.BufferAttribute(get(a.NORMAL),3));
   const c=get(a.COLOR_0),cols=new Float32Array(c.length*.75);
   for(let i=0;i<c.length/4;i++)for(let j=0;j<3;j++)cols[i*3+j]=Math.pow(c[i*4+j]/255,.92)*1.1;
   b.setAttribute('color',new T.BufferAttribute(cols,3));b.setIndex(new T.BufferAttribute(get(p.indices),1));
   g=new T.Mesh(b,new T.MeshStandardMaterial({vertexColors:true,roughness:.63,metalness:.12,side:T.DoubleSide}));
   g.castShadow=true;g.receiveShadow=true;
  }
  g.name=node.name;g.position.fromArray(node.translation);return g;
 });
 doc.nodes.forEach((n,i)=>n.children?.forEach(c=>nodes[i].add(nodes[c])));
 doc.scenes[0].nodes.forEach(i=>root.add(nodes[i]));
 const clips=doc.animations.map(a=>new T.AnimationClip(a.name,-1,a.channels.map(c=>{
  const s=a.samplers[c.sampler],q=c.target.path==='rotation',K=q?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
  return new K(nodes[c.target.node].name+(q?'.quaternion':'.position'),get(s.input),get(s.output))
 })));
 library[spec.id]={root,clips,spec};
}
function rigOf(id){
 const {root,clips,spec}=library[id],model=root.clone(),mixer=new T.AnimationMixer(model),moves={};
 for(const clip of clips)moves[clip.name]=mixer.clipAction(clip);
 const group=new T.Group();group.add(model);model.scale.setScalar(spec.scale);
 let action=null;
 return {group,model,id,spec,moves,animate(name,dt,speed=1){
  const next=moves[name];
  if(next!==action){if(action)action.fadeOut(.085);next.reset().setEffectiveWeight(1).fadeIn(.085).play();action=next}
  action.timeScale=speed;
  mixer.update(dt);
 }};
}

// Layered wave mesh: transparent trough, offset crest, fine foam and spray.
function breaker(x,z,r){
 for(let j=0;j<3;j++){
  const pos=[],idx=[],color=[];
  for(let i=0;i<=192;i++){
   const a=tau*i/192,breaks=.40+.25*sin(a*8)+.18*cos(a*13)+.17*sin(a*5);
   const top=.045+.175*breaks,spread=1+.046*cos(a*7)+.026*sin(a*11);
   const h=j===0?.01:top*(j===1?.9:1.07),v=j===0?.69:j===1?.84:.925;
   pos.push(v*cos(a),h*.52,v*sin(a),spread*cos(a),top,spread*sin(a));
   color.push(.03,.29,.36,...(j===0?[.17,.72,.86]:j===1?[.54,1,.96]:[1,1,1]));
   const k=i*2;if(i&&(j<2||breaks>.34))idx.push(k-2,k,k+1,k-2,k+1,k-1)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);
  const e=effect(g,0xffffff,x,.18,z,.64-.04*j,.63,r*(1+.04*j),j===0?.88:1,j>0);
  e.m.material.vertexColors=true;e.m.userData.own=true;e.twist=1.35+j*.08;
 }
 for(let i=0;i<40;i++){
  const a=i*2.4,len=8+Math.random()*7;
  let e=effect(dust,0xdffffc,x,.41,z,.36+Math.random()*.32,.095,.015,.8);
  e.dy=1.2+Math.random()*3.1;e.dx=cos(a)*len;e.dz=sin(a)*len
 }
}

const $=id=>document.getElementById(id),tau=2*Math.PI, {sin,cos,abs,hypot,max,min,pow,PI,floor,sqrt,atan2}=Math;
const clamp=(a,l=0,h=1)=>max(l,min(a,h)),lerp=(a,b,f)=>a+(b-a)*f,dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const vec=(x,y,z)=>new T.Vector3(x,y,z), C=color=>new T.Color(color);
const stage=$('stage'),render=new T.WebGLRenderer({canvas:stage,antialias:true,powerPreference:'high-performance'});
const scene=new T.Scene(),cam=new T.OrthographicCamera(-15,15,10,-10,.1,180);
scene.background=C(0x8eb8b0);scene.fog=new T.FogExp2(0x90b8b1,.004);
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;
const sun=new T.DirectionalLight(0xffe3b6,2.16);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00035;sun.shadow.normalBias=.018;
Object.assign(sun.shadow.camera,{near:.1,far:95,left:-24,right:24,top:24,bottom:-24});
scene.add(sun,sun.target,new T.HemisphereLight(0xd5eaff,0xc1a687,1.66));
const rim=new T.DirectionalLight(0xb0e8ff,1.04);rim.position.set(-5,4,-12);scene.add(rim);
const world=new T.Group(),cast=new T.Group(),fx=new T.Group();scene.add(world,cast,fx);
function size(){render.setPixelRatio(Math.min(Math.max(devicePixelRatio,1),1.6,2160/innerWidth));render.setSize(innerWidth,innerHeight);cam.updateProjectionMatrix()}
size();window.addEventListener('resize',size);
let overview=false,mode='title',hero='ling',demo,poseName='idle',drag=null,rot=0,zoom=1,ct=0,time=0,clock=0,player,alive=[],hazards=[],drops=[],shots=[],particles=[],next=0,cleared=0,kills=0,score=0,landmarks=[],shake=0,hurt=0,toastEnd=0,waveStamp=0,boss,seed=field.seed,runSeed=1,cache=[],held=new Set(),choices=[],spawnCD=0;
const ran=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const random=()=>((runSeed=(Math.imul(1664525,runSeed)+1013904223)>>>0)/4294967296);
const range=(a,b)=>a+(b-a)*ran(),pick=arr=>arr[floor(ran()*arr.length)];
function on(obj){obj.hidden=false}function off(obj){obj.hidden=true}
function button(label,fn,p,cl=''){const b=document.createElement('button');b.textContent=label;b.className=cl;b.onclick=()=>{b.blur();fn()};p.appendChild(b);return b}
function showScreen(s){mode=s;$('touchFight').hidden=s!=='play';for(let id of ['title','archive','hud','modal'])$(id).hidden=!(s===id||id==='hud'&&s!=='title'&&s!=='archive'||id==='modal'&&['pause','level','lost','won'].includes(s))}
function message(txt,duration=2){$('toast').textContent=txt;toastEnd=time+duration}
const audio={ctx:null,enabled:true,bank:{},played:{},active:0};
async function unlock(){
 if(audio.ctx){audio.ctx.resume();return}
 const a=audio.ctx=new AudioContext(),out=audio.bus=a.createGain(),limiter=a.createDynamicsCompressor();
 out.gain.value=audio.enabled?.7:0;out.connect(limiter);limiter.connect(a.destination);
 webSounds(a,["ArmorHit", "Attack", "ClothStep0", "ClothStep1", "ClothStep2", "ClothStep3", "Collapse", "Dial", "Guard", "Ignite", "ImpactHeavy", "JianAir0", "JianAir1", "JianAir2", "JianArc", "JianEdge0", "JianEdge1", "JianPerfect0", "Mark", "Pearl", "PivotSilk", "RiteEarth", "RiteFire", "RiteWater", "shore", "Splash", "SunLaunch"]);
 const src=a.createBufferSource(),g=a.createGain();src.buffer=audio.bank[preset.ambience];src.loop=true;g.gain.value=.16;src.connect(g);g.connect(out);src.start()
}
function snd(k,volume=.42,speed=1,pan=0,gate=.06){
 const a=audio.ctx;if(!a||!audio.enabled||!audio.bank[k]||audio.active>23||a.currentTime-(audio.played[k]??-3)<gate)return;
 audio.played[k]=a.currentTime;let s=a.createBufferSource(),g=a.createGain(),p=a.createStereoPanner();
 s.buffer=audio.bank[k];s.playbackRate.value=speed;g.gain.value=volume;p.pan.value=clamp(pan,-1,1);s.connect(g);g.connect(p);p.connect(audio.bus);audio.active++;s.onended=()=>audio.active--;s.start();
}
function toggleSound(){audio.enabled=!audio.enabled;unlock();audio.bus.gain.setTargetAtTime(audio.enabled?.7:0,audio.ctx.currentTime,.035);$('sound').textContent='声音　'+(audio.enabled?'开':'关');$('sound').blur()}
$('sound').onclick=toggleSound;
function mesh(geo,mat,parent,x=0,y=0,z=0){const b=new T.Mesh(geo,mat);parent.add(b);b.position.set(x,y,z);return b}
function canvasTexture(n,draw){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const soft=canvasTexture(128,(g,n)=>{let h=g.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,'white');h.addColorStop(.34,'#ffffffbb');h.addColorStop(1,'#ffffff00');g.fillStyle=h;g.fillRect(0,0,n,n)});
const pad=new T.PlaneGeometry(1,1).rotateX(-PI/2),dust=new T.OctahedronGeometry(1),disc=new T.CircleGeometry(1,64).rotateX(-PI/2),halo=new T.RingGeometry(.95,1,80).rotateX(-PI/2);
const plain=(color,opacity=1,map=null,glow=false)=>new T.MeshBasicMaterial({color,opacity,map,transparent:true,depthWrite:false,blending:glow?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide});
const smudge=plain(0x10262a,.64,soft);
function blob(parent,w){let s=mesh(pad,smudge,parent,0,.034,0);s.scale.set(w,1,w*.7);return s}
function sprite(parent,color,size,x,y,z){let sp=new T.Sprite(new T.SpriteMaterial({map:soft,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));sp.position.set(x,y,z);sp.scale.setScalar(size);parent.add(sp);return sp}
const border=field.limit,places=field.landmarks,shrines=[],cut={value:new T.Vector4(-1,-1,0,0)};
const fixed=(n,m=1)=>n.toFixed(m);

// guichao-r1. Packed GLB, one skin, contiguous joint table, linear sampled actions.
// Geometry, materials and keyframes are shared. Instances own their poses and bone textures.
const heroSkins=Object.create(null);
// A compact reflection probe for the heroes only. Copper and silver need broad highlights
// when the sun is behind the character. Keep the arena, ghosts and other actors independent.
let heroSky;
function studioProbe(){
 if(heroSky)return heroSky;
 const w=256,h=128,values=new Uint16Array(w*h*4);
 for(let i=0;i<h;i++)for(let j=0;j<w;j++){
  const u=(j+.5)*2*Math.PI/w,v=(i+.5)*Math.PI/h;
  const up=-Math.cos(v),x=Math.cos(u)*Math.sin(v),z=Math.sin(u)*Math.sin(v);
  const cool=Math.pow(Math.max(0,.71*x+.66*up-.24*z),18)*3.1;
  const fill=Math.pow(Math.max(0,-.66*x+.37*up+.65*z),12)*2.6;
  const a=.29+.20*up,l=(i*w+j)*4;
  const c=[a+cool*.64+fill,a+cool*.81+fill*.91,a*1.11+cool+fill*.79,1];
  for(let k=0;k<4;k++)values[l+k]=T.DataUtils.toHalfFloat(c[k])
 }
 heroSky=new T.DataTexture(values,w,h,T.RGBAFormat,T.HalfFloatType);
 heroSky.mapping=T.EquirectangularReflectionMapping;heroSky.needsUpdate=true;return heroSky
}
async function loadSkin(spec){
 const stream=(await readAsset('actors/'+spec.id+'.bin')).body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=await new Response(stream).arrayBuffer(),n=new DataView(bytes).getUint32(12,true);
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,n)));
 function bytesOf(i){const v=doc.bufferViews[i];return new Uint8Array(bytes,28+n+v.byteOffset,v.byteLength)}
 function data(i){
  const a=doc.accessors[i],v=bytesOf(a.bufferView),A=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
  return new A(bytes,v.byteOffset,v.byteLength/A.BYTES_PER_ELEMENT)
 }
 const textures=await Promise.all(doc.textures.map(async ({source})=>{
  const im=doc.images[source],pic=await createImageBitmap(new Blob([bytesOf(im.bufferView)],{type:im.mimeType}),{colorSpaceConversion:'none'});
  const t=new T.Texture(pic);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  if(im.name.endsWith('_color'))t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t
 }));
 const materials=doc.materials.map(({pbrMetallicRoughness:p,name,normalTexture,emissiveFactor})=>{
  const rm=textures[p.metallicRoughnessTexture?.index]||null;
  return new T.MeshStandardMaterial({name,side:T.DoubleSide,vertexColors:true,roughness:p.roughnessFactor,
   envMap:studioProbe(),envMapIntensity:p.metallicFactor>.4?1.03:.51,
   metalness:p.metallicFactor,map:textures[p.baseColorTexture?.index]||null,roughnessMap:rm,metalnessMap:rm,
   normalMap:textures[normalTexture?.index]||null,normalScale:new T.Vector2(.58,.58),
   emissive:new T.Color().fromArray(emissiveFactor||[0,0,0])})
 });
 const surfaces=doc.meshes.flatMap(mesh=>mesh.primitives.map(p=>{
  const g=new T.BufferGeometry();
  for(const [name,key,size] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4],['skinIndex','JOINTS_0',4],['skinWeight','WEIGHTS_0',4]]){
   const i=p.attributes[key];g.setAttribute(name,new T.BufferAttribute(data(i),size,!!doc.accessors[i].normalized))
  }
  g.setIndex(new T.BufferAttribute(data(p.indices),1));
  return {g,mat:p.material,name:mesh.name}
 }));
 const clips=Object.fromEntries(doc.animations.map(a=>[a.name,new T.AnimationClip(a.name,-1,a.channels.map(c=>{
  const s=a.samplers[c.sampler],name=doc.nodes[c.target.node].name;
  return c.target.path==='rotation'?new T.QuaternionKeyframeTrack(name+'.quaternion',data(s.input),data(s.output)):new T.VectorKeyframeTrack(name+'.position',data(s.input),data(s.output))
 }))]));
 // Keep the actual foot cycle under hand cuts while running.
 if(spec.id==='ling'){
  // Keep the shared skeleton and original clips intact. Resample local joint turns onto
  // the R1 poses, with a staggered torso / shoulder / wrist wind-up and a short settle.
  function variant(name,source,turns){
   const take=clips[source].clone();take.name=name;
   for(const t of take.tracks){
    const bone=t.name.split('.')[0],angles=turns[bone];
    if(!angles||!t.name.endsWith('.quaternion'))continue;
    const [x,y,z,lag=0]=angles,q=new T.Quaternion(),delta=new T.Quaternion();
    for(let i=0;i<t.times.length;i++){
     const phase=clamp((t.times[i]/take.duration-lag)/(1-lag));
     const amount=sin(phase*PI)*(.93-.28*cos(phase*PI*2));
     delta.setFromEuler(new T.Euler(x*amount,y*amount,z*amount,'YXZ'));
     q.fromArray(t.values,i*4).multiply(delta).normalize().toArray(t.values,i*4)
    }
   }
   clips[name]=take
  }
  variant('gatherSteel','edict',{Waist:[0,-.28,.11],Chest:[0,-.17,0],UpperArm_L:[.23,-.21,.41,.04],Elbow_L:[0,.33,.31,.12],Wrist_R:[0,-.38,.21,.13]});
  variant('swordGuide','thrust',{Waist:[0,.36,-.04],Chest:[0,.14,0],UpperArm_L:[-.19,.16,-.43,.06],UpperArm_R:[0,-.28,.21,.06],Wrist_R:[-.22,.31,.19,.16]});
  variant('reverseGuide','backhand',{Waist:[0,-.35,-.09],Chest:[0,-.19,0],UpperArm_L:[.41,-.22,.19,.07],Elbow_R:[.12,.25,.15,.13],Wrist_R:[.34,-.35,0,.15]});
  variant('lowerBlade','cast',{Waist:[0,.24,.12],Chest:[0,-.1,.07],UpperArm_R:[0,.16,-.47,.03],Elbow_L:[0,.23,-.24,.11],Wrist_R:[.21,.13,-.37,.16]});
  variant('skimmingCut','dash',{Chest:[0,-.27,-.14],UpperArm_R:[-.32,.26,-.24],UpperArm_L:[.21,.26,.2],Wrist_R:[.16,-.34,.43,.06],Thigh_L:[.03,0,.11]});
  variant('stepFinish','attack',{Waist:[0,.44,-.04],Chest:[0,.29,0],UpperArm_R:[.08,.3,.11,.05],Elbow_R:[0,.22,0,.1],Wrist_R:[-.19,-.32,.05,.13],Knee_L:[.1,0,.16]});
  const extra={gatherSteel:'唤剑',swordGuide:'引剑横穿',reverseGuide:'反手回引',lowerBlade:'归剑收势',skimmingCut:'掠地拔剑',stepFinish:'落步回斩'};
  spec={...spec,labels:{...spec.labels,...extra},clips:{...spec.clips}};
  for(const k of Object.keys(extra))spec.clips[k]=clips[k].duration;
  const leg=t=>/^(Thigh|Knee|Foot|Toe|Hem|Skirt)_/.test(t.name);
  const stride=clips.run.tracks.filter(leg);
  clips.stride=new T.AnimationClip('stride',clips.run.duration,stride);
  for(const k of ['attack','backhand','thrust','gatherSteel','swordGuide','reverseGuide','lowerBlade','stepFinish']){
   clips[k+'Top']=new T.AnimationClip(k+'Top',clips[k].duration,clips[k].tracks.filter(t=>!leg(t)))
  }
 }
 const skin=doc.skins[0],inv=data(skin.inverseBindMatrices),inverses=skin.joints.map((j,i)=>new T.Matrix4().fromArray(inv,16*i));
 heroSkins[spec.id]={spec,nodes:skin.joints.map(j=>doc.nodes[j]),inverses,clips,surfaces,materials}
 if(spec.id==='ling'&&typeof bakeLingMoves==='function')bakeLingMoves()
}
function skinRig(id,ghost=false){
 const {spec,nodes,inverses,clips,surfaces,materials}=heroSkins[id],group=new T.Group(),model=new T.Group();
 const bones=nodes.map(n=>{let b=new T.Bone();b.name=n.name;b.position.fromArray(n.translation);return b});
 nodes.forEach((n,i)=>n.children?.forEach(j=>bones[i].add(bones[j])));
 model.add(bones[0]);model.updateMatrixWorld(true);
 const skeleton=new T.Skeleton(bones,inverses),mats=ghost?materials.map(src=>{
  const m=src.clone();m.transparent=true;m.opacity=.35;m.depthWrite=false;m.emissive.setHex(0x476dc9);m.side=T.FrontSide;return m
 }):materials;
 for(const {g,mat,name} of surfaces){
  const m=new T.SkinnedMesh(g,mats[mat]);m.name='part_'+name;m.frustumCulled=false;m.castShadow=m.receiveShadow=!ghost;
  model.add(m);m.bind(skeleton,new T.Matrix4())
 }
 model.scale.setScalar(spec.scale);group.add(model);
 const mixer=new T.AnimationMixer(model),moves=Object.fromEntries(Object.entries(clips).map(([k,c])=>[k,mixer.clipAction(c)]));
 const layers=id==='ling'&&clips.tideCast&&!ghost&&typeof lingLayers==='function'?lingLayers(bones,clips):null;
 const support=layers&&typeof makeLingSupport==='function'?makeLingSupport(T,{group,model,skeleton,spec}):null;
 const blocked=new Set(['hit','stagger','fall','victory']);
 let sample=null,priorX=0,priorZ=0,hasRoot=false,strideClock=0;
 function clearPosture(){
  support?.reset();layers?.reset?.();sample=null;hasRoot=walking=false;strideClock=0
 }
 let current=null,queued=null,last=null,walking=false;
 function cue(key,length=clips[key]?.duration,priority=1){
  if(!moves[key])return;
  // An interrupted gesture must not reappear on the next unprotected tick.
  if(layers&&queued&&blocked.has(queued.key)&&!blocked.has(key))return;
  if(layers&&!layers.start(key,length,queued))return;
  if(queued?.priority>priority&&!(layers?.hand.has(key)&&!['dash','skimmingCut'].includes(queued.key)))return;
  queued={key,priority,left:length,speed:clips[key].duration/length}
 }
 function animate(key,dt,speed=1){
  const terminal=key==='fall'||key==='victory';
  const live=!!(this.sword&&layers);
  // Combat captures roll before stepBlink can stop at a wall and queue stepFinish.
  const dashTravel=key==='dash';
  if(live){support?.restore();layers.restore()}
  if(terminal||live&&blocked.has(key))queued=null;
  // The space between cuts is an unlocked visual rest. Do not put it in
  // the cue queue, restart the blade trail, or suppress an incoming cast.
  const heldCut=live&&!queued&&!terminal&&!blocked.has(key)&&key!=='dash'&&
    (last?.key==='attack'||last?.key==='backhand')&&this.cd>0&&
    typeof held!=='undefined'&&held.has('Sword');
  const take=heldCut?last:queued;
  const c=this.mage?.cast;
  if(take){key=take.key;speed=heldCut?0:take.speed}
  else if(c){key=this.moving?'glidecast':'charge';speed=clips[key].duration/c.total}
  else if(this.sword&&key==='attack'){key=this.moving?'run':'idle';speed=1}
  const airborne=key==='skimmingCut'||key==='dash';
  let moving=!!this.moving,dx=0,dz=0,travel=0;
  if(live&&support){
   if(hasRoot){dx=group.position.x-priorX;dz=group.position.z-priorZ;travel=Math.hypot(dx,dz)}
   priorX=group.position.x;priorZ=group.position.z;
   if(dashTravel||airborne)moving=false;
   else if(hasRoot&&dt>0)moving=travel>.00001&&travel<1.36*spec.scale;
   hasRoot=true;
   if(moving)strideClock=(strideClock+travel/(1.78*spec.scale))%1;
   if(key==='run'&&!moving)key='idle'
  }
  const step=!!(this.sword&&moving&&moves[key+'Top']);
  if(step!==walking){
   if(step)moves.stride.reset().play().fadeIn(.07);else moves.stride.fadeOut(.08);
   walking=step
  }
  const action=moves[step?key+'Top':key]||moves.idle;
  if(action!==current||last!==take){
   const sameTake=action!==current&&last===take&&take&&current;
   const phase=sameTake?current.time/current.getClip().duration*action.getClip().duration:0;
   if(current&&action!==current)current.fadeOut(.065);
   action.reset().setEffectiveWeight(1).play();action.time=phase;
   if(current&&action!==current)action.fadeIn(.065);
   action.clampWhenFinished=!!(terminal&&this.hp!==undefined||take||c);
   action.setLoop(action.clampWhenFinished?T.LoopOnce:T.LoopRepeat,action.clampWhenFinished?1:Infinity);
   current=action;last=take
  }
  if(heldCut)current.time=action.getClip().duration;
  current.setEffectiveTimeScale(speed);
  // Sample the same foot clock on both sides of a full-body / upper-body switch.
  if(live&&support&&(step||key==='run')){
   const legs=step?moves.stride:current;
   legs.time=strideClock*legs.getClip().duration;legs.setEffectiveTimeScale(0)
  }
  mixer.update(dt);
  if(live){
   layers.apply(this,key,dt,step?moves.stride:null);
   const phase=Math.min(1,current.time/current.getClip().duration);
   sample={key:heldCut?'bladeRest':key,heldCut:!!heldCut,phase,dt,moving,dash:airborne,vx:travel>1e-5?dx/travel:this.vx||0,vz:travel>1e-5?dz/travel:this.vz||0};
   if(support)sample.contact=support.apply(sample)
  }
  if(queued&&(queued.left-=dt)<=0)queued=null
 }
 function seek(key,phase){
  clearPosture();mixer.stopAllAction();current=moves[key];last=queued=null;
  current.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).setLoop(T.LoopRepeat,Infinity).play();
  current.clampWhenFinished=false;current.time=phase*clips[key].duration;mixer.update(0)
 }
 function releaseSkin(){
  clearPosture();group.removeFromParent();mixer.stopAllAction();mixer.uncacheRoot(model);skeleton.dispose();if(ghost)mats.forEach(m=>m.dispose())
 }
 return {id,spec,group,model,animate,cue,seek,releaseSkin,mixer,moves,skeleton,crown:bones.find(b=>b.name==='Orbit'),gesture:()=>layers?.active(),motionSample:()=>sample,currentTake:()=>sample?.heldCut?'bladeRest':current?.getClip().name}
}


// The editor's study is sampled on a detached skeleton once. Never replace the shared GLB.
// Its pose sampler uses metres in actor space. Gameplay only evaluates baked tracks.
function bakeLingMoves(){
 const rig=skinRig('ling'),{spec}=rig,bones=Object.fromEntries(rig.skeleton.bones.map(b=>[b.name,b]));
 const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion();
 const moveset=[]
function add(title,key,seconds,original,rule,frames,beats,note){
 moveset.push({title,key,seconds,original,rule,frames,beats:beats.split('|'),note})
}
// Keys are time, source pose, source phase, sword azimuth and elevation, then the left wrist in actor space.
const ready=[0,'idle',.12,-26,-22,.29,1.27,-.32]
const rest=(t=1)=>[t,...ready.slice(1)]
add('藏锋式','主城 · 待机',2.8,'idle','平时松肩垂剑。敌人靠近时，眼神先走，手腕只提半寸。',
[ready,[.33,'idle',.38,-33,-28,.23,1.23,-.31],[.74,'idle',.8,-19,-12,.34,1.36,-.27],rest()],
'松肩·剑垂外侧|沉息·肘贴肋下|提眼·剑尖微起','主城慢呼吸，战斗缩短抬手时间。保留面甲与左手之间的空隙。')
add('横抹回削','左键 · 正反两剑',.9,'attack','两次输入分别起剑。第一剑结束时把剑留在身侧，下一剑沿相反方向返回。',
[[0,'attack',.17,-56,15,.29,1.36,-.28],[.115,'attack',.48,3,1,-.18,1.29,-.57],[.31,'attack',.66,67,-12,.15,1.32,-.38],[.5,'backhand',.21,62,-8,.27,1.33,-.31],[.62,'backhand',.46,-5,8,.06,1.24,-.6],[.79,'backhand',.64,-70,18,.17,1.23,-.44],rest()],
'压步·右肩送出|换胯·剑从身前过|翻腕·反削回右侧','每挥独立判定。连续输入省去中间回正，松手就收势。按两次各 0.45 秒试排。')
add('开山压斩','左键 · 开山',.45,'attack','开山扩大扇面、缩短距离。重心降低，剑尖沿低弧横切，最后压住余势。',
[[0,'attack',.21,-82,22,.22,1.39,-.36],[.21,'attack',.42,-21,9,-.11,1.33,-.58],[.45,'attack',.61,75,-14,-.22,1.21,-.47],[.75,'attack',.81,76,-22,.21,1.17,-.31],rest()],
'肩开·先亮剑脊|转胯·斜压大弧|屈膝·压住剑尾','用腰胯和低弧表现分量。避免额外跳劈，落点与现有扇形一致。')
add('进步直刺','左键 · 长锋',.45,'thrust','有效距离变远、攻击夹角收窄。用剑尖和前肩指向同一条线。',
[[0,'thrust',.24,-9,4,.38,1.25,-.16],[.21,'thrust',.48,0,1,-.22,1.37,-.53],[.44,'thrust',.58,0,0,-.29,1.35,-.48],[.74,'thrust',.77,-4,3,.16,1.25,-.36],rest()],
'收肘·剑贴腰肋|送肩·后手向外展|抽剑·原线退回','保持剑尖高度。手肘留余量，不把手臂拉长来补攻击距离。')
add('掠地错身','空格 · 瞬身斩',.46,'skimmingCut','按下锁定光标方向。滑行上限 0.21 秒，随后约 0.25 秒落步收剑。提前撞墙则立即落步。',
[[0,'dash',.13,-81,-9,.35,1.19,-.24],[.15,'dash',.31,-107,-6,.46,1.12,-.23],[.39,'skimmingCut',.63,-23,3,-.04,1.15,-.59],[.457,'dash',.73,36,3,-.15,1.21,-.53],[.64,'stepFinish',.56,71,13,.18,1.29,-.44],[.81,'stepFinish',.73,30,12,.22,1.29,-.4],rest()],
'折膝·藏剑至胯后|掠地·肩先越过敌线|落步·刃回身侧','轨迹展示身体相对动作。沿途命中由实际位置决定，落步动作本身不追加判伤。')
add('万剑纵横','主剑令 · 群攻',1.56,'gatherSteel','剑令持续 1.32 秒，另留 0.24 秒沉腕。四剑八击，首击与第五击各引导一次。',
[ready,[.18/1.56,'gatherSteel',.34,-47,-21,.13,1.48,-.18],[.25,'swordGuide',.53,-55,-17,.56,1.42,-.22],[(.18+4*1.08/7)/1.56,'edict',.45,-61,-16,.33,1.49,-.56],[.57,'reverseGuide',.45,-46,-6,.43,1.54,.04],[1.32/1.56,'reverseGuide',.67,-22,-12,.47,1.31,-.31],rest()],
'唤剑·剑指收至眉侧|横引·向外分开剑群|回引·反向合拢再沉腕','四剑示意。第二次引导由实际剑数决定。右手留在身侧，左手是视觉主角。')
add('贯星','主剑令 · 穿击',.82,'edict','飞剑收束后停留 0.20 秒再穿过目标。左手指路，右剑顺势跟进。',
[ready,[.28,'edict',.3,-37,20,.28,1.39,-.28],[.52,'edict',.44,-12,10,.49,1.43,-.23],[.69,'thrust',.49,0,1,.51,1.43,-.26],[.84,'thrust',.64,0,0,.36,1.31,-.34],rest()],
'归线·两肘向内合|定势·剑指定住目标|贯出·手中剑跟线','这里演示收束较短的样本。实战在飞剑到位后再进入停留段。')
add('回澜','主剑令 · 护身',.95,'edict','0.22 秒收剑到身侧，其后飞剑每 0.45 秒绕一圈。只做一次收拢动作。',
[ready,[.12,'edict',.34,-65,9,.2,1.42,-.65],[.232,'edict',.51,19,36,.29,1.34,-.13],[.47,'backhand',.3,55,23,.02,1.24,-.43],[.72,'lowerBlade',.6,-36,-10,.2,1.28,-.36],rest()],
'展臂·接剑入身|拢袖·剑横胸前|让线·外圈还给飞剑','收住后允许继续跑动和挥剑。不要让角色跟着飞剑连续自转。')
add('踏罡定阵','E · 阵法',.81,'array','周天剑阵、天火阵图、繁花林阵共用起阵身法。发动后仍要走到阵眼。',
[ready,[.22,'array',.3,-48,49,.24,1.72,-.28],[.48,'array',.55,-20,13,.55,1.37,-.21],[.68,'array',.7,-23,-45,.35,1.01,-.34],rest()],
'起诀·腕提过肩|划界·肘向外撑|落印·剑尖点地','阵眼逐一踏亮时仅用落足反馈。回门沿阵眼方向折返，不重播整段起阵。')
add('回春','Q / R · 术法',.52,'cast','左掌由丹田托向胸前，右手垂剑护侧，身体稍微展开。',
[ready,[.23,'cast',.23,-41,-23,.32,1.01,-.19],[.59,'cast',.54,-54,-21,.31,1.39,-.13],[.77,'cast',.67,-41,-19,.27,1.45,-.2],rest()],
'纳气·掌心向内|托起·胸廓微开|归息·剑归身侧','本稿先看肘腕与呼吸的方向，掌心和手指留给精修。')
add('土墙','Q / R · 术法',.52,'cast','抬臂挑起地势，再用前掌向外抵住。画墙版本在松键后发力。',
[ready,[.21,'cast',.28,-44,-34,.38,1.01,-.22],[.53,'cast',.51,-55,3,.49,1.54,-.32],[.73,'cast',.62,-52,8,.54,1.36,-.29],rest()],
'触地·沉肘|拔起·抬掌|定墙·掌根向外','蓄画期间保留移动，施放之后不继续维持推墙姿势。')
add('风行','Q / R · 术法',.52,'cast','肩胯错开，左袖往身后掠出，接入轻快的跑步。',
[ready,[.21,'cast',.29,-47,-14,.3,1.43,-.21],[.55,'dash',.3,-104,-16,-.32,1.28,-.47],[.77,'run',.33,-71,-19,-.24,1.25,-.37],rest()],
'聚气·收肩|拂袖·身体前倾|起步·接疾走','演示原地起势。持续加速时沿用步伐，避免持续重复施术。')
add('引力','Q / R · 术法',.52,'cast','先把左手送向吸引点，随后折肘拉回，肩背同时收紧。',
[ready,[.22,'cast',.38,-55,-18,.54,1.34,-.25],[.48,'cast',.5,-48,-12,.49,1.37,-.19],[.72,'cast',.72,-68,-13,.18,1.19,-.23],rest()],
'探手·指向目标|止腕·短暂停住|攥回·肘贴肋骨','聚拢中心仍在目标位置，收手只传达牵引，不改变敌人的实际终点。')

 const samples={},clips=heroSkins.ling.clips
for(const [name,c] of Object.entries(clips))samples[name]=c.tracks.map(track=>{
 const [bone,key]=track.name.split('.')
 return {bone:bones[bone],key,track:track.createInterpolant()}
})
let idx=1,rate=.25,t=.19,playing=true,last=performance.now(),yaw=.84,pitch=.26,zoom=1,original=false,top=false,show=true,hold=0
const world=o=>o.getWorldPosition(V()),unit=v=>v.normalize()
function rotateWorld(b,from,to){
 const turn=Q().setFromUnitVectors(unit(from),unit(to)),P=b.parent.getWorldQuaternion(Q())
 b.quaternion.premultiply(P.clone().invert().multiply(turn).multiply(P)).normalize()
 b.updateWorldMatrix(false,true)
}
function reach(goal,side){
 const a=bones["UpperArm_"+side],b=bones["Elbow_"+side],c=bones["Wrist_"+side],A=world(a),B=world(b),C=world(c)
 const u=A.distanceTo(B),v=B.distanceTo(C),n=goal.clone().sub(A)
 const d=Math.max(.135,Math.min(u+v-.007,n.length()));n.normalize()
 // Keep the elbow pole off the low dash reach axis, including its first reversal.
 const m=(u*u-v*v+d*d)/(2*d),bend=side==="R"&&lingPhrase[idx]?V(-.8,-.8,1.05):V(-.23,-1,side==="L"?-.63:.56)
 bend.addScaledVector(n,-bend.dot(n)).normalize()
 const target=A.clone().addScaledVector(n,d),elbow=A.clone().addScaledVector(n,m).addScaledVector(bend,Math.sqrt(Math.max(0,u*u-m*m)))
 rotateWorld(a,B.sub(A),elbow.clone().sub(A))
 rotateWorld(b,world(c).sub(elbow),target.sub(elbow))
}
const tip=()=>V(1.033,-.511,.285).applyMatrix4(bones.Weapon.matrixWorld)
function trackAt(name,p){
 for(const tr of samples[name])tr.bone[tr.key].fromArray(tr.track.evaluate(p*clips[name].duration))
}
// Actor-space choreography. Columns: time, pelvis yaw, torso yaw, forward lean,
// right wrist XYZ, azimuth, pitch, axial roll, left wrist XYZ, seal pronation.
// Preserve momentum through the contact keys, stop only at an actual reversal.
const lingPhrase={
 1:[
 [0,-15,-21,5,.32,1.23,.47,-52,17,-18,.29,1.37,-.29,6],
 [.054,-2,-19,7,.39,1.29,.51,-45,17,-18,.18,1.38,-.43,2],
 [.125,12,3,12,.68,1.26,.25,1,4,-4,-.05,1.33,-.58,-13],
 [.223,17,21,14,.58,1.17,-.12,65,-10,15,-.15,1.23,-.49,-21],
 [.302,13,24,10,.46,1.11,-.23,83,-15,28,-.08,1.18,-.46,-24],
 [.409,9,16,5,.39,1.18,-.17,66,-10,54,.18,1.28,-.37,-3],
 [.5,3,14,4,.45,1.28,-.13,60,-2,69,.23,1.38,-.34,8],
 [.559,-8,9,7,.54,1.28,-.06,54,2,72,.18,1.36,-.43,12],
 [.64,-15,-8,12,.64,1.32,.24,-4,14,63,.07,1.34,-.56,18],
 [.743,-18,-19,9,.37,1.39,.53,-73,25,36,.03,1.26,-.57,14],
 [.818,-14,-16,5,.25,1.34,.51,-84,19,12,.19,1.21,-.41,5],
 [.942,-12,-17,4,.29,1.19,.48,-58,9,-13,.25,1.29,-.32,3],
 [1,-15,-21,5,.32,1.23,.47,-52,17,-18,.29,1.37,-.29,6]],
 2:[
 [0,-18,-23,6,.22,1.32,.52,-86,18,-32,.24,1.4,-.33,9],
 [.09,-5,-25,11,.31,1.33,.58,-76,12,-28,.12,1.38,-.48,4],
 [.21,16,-3,18,.65,1.15,.36,-21,-5,-8,-.11,1.33,-.58,-14],
 [.26,21,10,21,.72,1.08,.16,5,-10,5,-.2,1.28,-.55,-23],
 [.38,23,26,22,.6,1.02,-.13,61,-15,23,-.25,1.21,-.47,-30],
 [.45,20,29,20,.49,.99,-.21,79,-17,34,-.22,1.21,-.47,-28],
 [.56,11,25,16,.41,.98,-.24,90,-19,51,-.09,1.19,-.45,-14],
 [.69,-3,13,11,.47,1.06,-.07,61,-16,65,.15,1.22,-.38,4],
 [.84,-12,-4,6,.43,1.08,.29,4,-12,28,.26,1.28,-.34,11],
 [1,-9,0,1,.19,.99,.4,-26,-22,0,.29,1.27,-.32,0]],
 3:[
 [0,-14,-13,4,.19,1.13,.34,-9,5,-38,.38,1.25,-.21,12],
 [.09,1,-12,7,.24,1.24,.21,0,0,-32,.29,1.33,-.4,8],
 [.21,14,3,13,.56,1.24,.21,0,0,-8,-.1,1.37,-.52,-9],
 [.33,18,13,17,.78,1.24,.21,0,0,16,-.25,1.34,-.46,-23],
 [.44,18,15,18,.82,1.24,.21,0,0,24,-.29,1.32,-.43,-29],
 [.52,13,14,16,.77,1.24,.21,0,0,21,-.23,1.3,-.45,-23],
 [.66,0,6,9,.46,1.24,.21,0,0,-6,.04,1.27,-.48,-9],
 [.75,-9,-4,5,.24,1.24,.21,0,0,-25,.18,1.26,-.37,7],
 [.86,-12,-6,3,.18,1.13,.31,-12,-8,-16,.26,1.29,-.33,9],
 [1,-9,0,1,.19,.99,.4,-26,-22,0,.29,1.27,-.32,0]],
 4:[
 [0,-13,-14,9,.21,1.09,.48,-69,-13,-22,.29,1.32,-.28,7],
 [.091,-18,-22,23,-.16,.87,.48,-123,-16,-37,.43,1.13,-.21,3],
 [.225,-9,-27,31,-.25,.82,.44,-142,-10,-41,.55,1.06,-.26,-17],
 [.323,8,-10,27,.27,.87,.55,-89,-5,-19,.3,1.02,-.48,-26],
 [.408,18,12,19,.72,1.05,.21,4,2,6,-.11,1.13,-.53,-19],
 [.457,20,19,16,.69,1.09,-.04,43,9,21,-.22,1.14,-.49,-14],
 [.55,16,25,20,.53,1.05,-.21,80,18,39,-.19,1.13,-.55,-22],
 [.643,9,19,15,.44,1.14,-.17,68,19,51,.01,1.2,-.43,-8],
 [.788,-3,6,8,.46,1.25,.16,7,7,15,.21,1.31,-.38,10],
 [.92,-10,-4,3,.27,1.08,.41,-32,-18,-9,.26,1.32,-.29,4],
 [1,-9,0,1,.19,.99,.4,-26,-22,0,.29,1.27,-.32,0]],
 5:[
 [0,-9,0,1,.19,.99,.4,-26,-22,0,.29,1.27,-.32,0],
 [.07,-13,-9,-3,.15,1,.46,-43,-18,-13,.25,1.53,-.11,26],
 [.18/1.56,-4,-15,1,.17,1.07,.51,-57,-12,-21,.37,1.57,-.17,38],
 [.24,10,9,8,.23,1.04,.49,-42,-18,-12,.57,1.42,-.44,11],
 [.365,13,18,6,.33,1.01,.41,-32,-23,7,.18,1.37,-.73,-36],
 [.45,8,14,1,.32,1.11,.43,-36,-19,13,.14,1.53,-.58,-51],
 [(.18+4*1.08/7)/1.56,-3,11,3,.24,1.12,.46,-45,-15,7,.32,1.58,-.49,-24],
 [.625,-12,-16,8,.12,.99,.52,-65,-22,-15,.59,1.38,.06,36],
 [.736,-11,-19,6,.13,.97,.46,-56,-24,-19,.44,1.29,.12,48],
 [1.32/1.56,-8,-9,2,.23,1.09,.41,-37,-17,-9,.29,1.36,-.14,23],
 [.94,-7,-2,1,.22,1.04,.41,-28,-21,0,.26,1.22,-.3,4],
 [1,-9,0,1,.19,.99,.4,-26,-22,0,.29,1.27,-.32,0]]
}
function phraseSample(K,t){
 let j=1;while(j<K.length-1&&t>K[j][0])j++
 const a=K[j-1],b=K[j],d=b[0]-a[0],s=clamp((t-a[0])/d)
 function slope(i,k){
  if(i===0||i===K.length-1)return 0
  const l=K[i-1],c=K[i],r=K[i+1]
  const p=(c[k]-l[k])/(c[0]-l[0]),q=(r[k]-c[k])/(r[0]-c[0])
  return p*q>0?2*p*q/(p+q):0
 }
 return a.map((v,k)=>v+(b[k]-v)*s*s*(3-2*s)+d*s*(1-s)*((1-s)*slope(j-1,k)-s*slope(j,k)))
}
function phrasePose(t){
 const k=phraseSample(lingPhrase[idx],t),rad=PI/180
 const turn=(name,y,z)=>bones[name].quaternion.setFromEuler(new T.Euler(0,y*rad,z*rad,'YXZ'))
 turn('Pelvis',k[1],0);turn('Waist',k[2]*.58,-k[3]*.46);turn('Chest',k[2]*.42,-k[3]*.54)
 turn('Neck',-k[2]*.34,k[3]*.31);turn('Head',-k[1]*.83-k[2]*.51,k[3]*.38)
 rig.group.updateMatrixWorld(true)
 const actor=rig.group.getWorldQuaternion(Q())
 const goal=i=>rig.group.localToWorld(V(k[i],k[i+1],k[i+2]).multiplyScalar(spec.scale))
 reach(goal(10),'L');reach(goal(4),'R')
 const arm=unit(world(bones.Wrist_L).sub(world(bones.Elbow_L)))
 const lead=idx===5?Math.min(1,t*11,(1-t)*8):.27
 const desired=unit(V(.8,.27+Math.max(0,k[11]-1.4)*3,(k[12]+.27)*1.5).applyQuaternion(actor))
 const pointer=arm.lerp(desired,.65*lead).normalize()
 rotateWorld(bones.Wrist_L,world(bones.Digit1_L).sub(world(bones.Wrist_L)),pointer)
 const localAxis=pointer.applyQuaternion(bones.Wrist_L.getWorldQuaternion(Q()).invert())
 bones.Wrist_L.quaternion.multiply(Q().setFromAxisAngle(localAxis,k[13]*rad))
 // A continuous frame along the blade controls true pronation independently of aim.
 const blade=unit(V(.906,-.434,.246)),bind=Q().setFromUnitVectors(blade,V(1,0,0))
 const orientation=Q().setFromEuler(new T.Euler(k[9]*rad,k[7]*rad,k[8]*rad,'YZX'))
 const wrist=bones.Wrist_R
 wrist.quaternion.copy(wrist.parent.getWorldQuaternion(Q()).invert()).multiply(actor).multiply(orientation).multiply(bind).multiply(bones.Weapon.quaternion.clone().invert())
 rig.group.updateMatrixWorld(true)
 return tip()
}

function pose(t){
 const m=moveset[idx]
 if(original){
  if(idx===1)trackAt(t<.5?'attack':'backhand',t<.5?t*2:t*2-1)
  else if(idx===4)trackAt(t<.457?'skimmingCut':'stepFinish',t<.457?t/.457:(t-.457)/.543)
  else trackAt(m.original,t)
  rig.group.updateMatrixWorld(true);return tip()
 }
 const keys=m.frames
 let j=1;while(j<keys.length-1&&keys[j][0]<t)j++
 const a=keys[j-1],b=keys[j],x=clamp((t-a[0])/(b[0]-a[0])),u=x*x*(3-2*x)
 const lerp=i=>a[i]*(1-u)+b[i]*u
 trackAt(a[1],a[2])
 for(const tr of samples[b[1]]){
  const ref=tr.bone[tr.key],vals=tr.track.evaluate(b[2]*clips[b[1]].duration)
  if(tr.key==='quaternion')ref.slerp(Q().fromArray(vals),u)
  else ref.lerp(V().fromArray(vals),u)
 }
 rig.group.updateMatrixWorld(true)
 if(lingPhrase[idx])return phrasePose(t)
 reach(V(lerp(5),lerp(6),lerp(7)).multiplyScalar(spec.scale),"L")
 // Keep a natural extension between the elbow and the two leading fingers.
 const finger=world(bones.Digit1_L).sub(world(bones.Wrist_L))
 const pointing=unit(world(bones.Wrist_L).sub(world(bones.Elbow_L)))
 if(idx===5||idx===6)pointing.lerp(V(1,.04,-.08),.68*Math.sin(PI*t))
 if(idx===0||idx===9)pointing.lerp(V(.14,1,-.12),.56)
 rotateWorld(bones.Wrist_L,finger,pointing)
 const power=idx===3?Math.min(1,t/.21,(1-t)/.54):idx===6?Math.max(0,Math.min(1,(t-.49)/.21,(1-t)/.17)):0
 if(power>0){
  const point=world(bones.UpperArm_R).add(V(.60,-.04,.025).multiplyScalar(spec.scale))
  reach(world(bones.Wrist_R).lerp(point,power),"R")
 }
 const rot=lerp(3)*PI/180,tilt=lerp(4)*PI/180
 const axis=V(cos(rot)*cos(tilt),sin(tilt),-sin(rot)*cos(tilt))
 const current=tip().sub(V(.127,-.077,.039).applyMatrix4(bones.Weapon.matrixWorld))
 rotateWorld(bones.Wrist_R,current,axis)
 return tip()
}

 // These sections are driven by game events (gate contact, blade departure, strike N+1).
 // Bake four-blade reference poses. Runtime cue lengths follow the equipped blade count.
 const first=.18/1.56,reverse=(.18+4*1.08/7)/1.56,release=1.32/1.56;
 const sections=[
  ['idle','藏锋式'],['attack','横抹回削',0,.5],['backhand','横抹回削',.5,1],
  ['broadCut','开山压斩'],['thrust','进步直刺'],
  ['skimmingCut','掠地错身',0,.457],['stepFinish','掠地错身',.457,1],
  ['gatherSteel','万剑纵横',0,first],['swordGuide','万剑纵横',first,reverse],
  ['reverseGuide','万剑纵横',reverse,release],['lowerBlade','万剑纵横',release,1],
  ['alignSteel','贯星',0,.28],['pinStar','贯星',.28,.52],['sendStar','贯星',.52,1],
  ['tideCast','回澜'],['array','踏罡定阵'],['cureCast','回春'],['wallCast','土墙'],
  ['windCast','风行'],['pullCast','引力']
 ];
 const baked={};
 for(const [key,title,lo=0,hi=1] of sections){
  idx=moveset.findIndex(m=>m.title===title);
  if(idx<0)throw Error('凌霄身法缺少 '+title);
  const duration=(hi-lo)*moveset[idx].seconds,steps=Math.max(14,Math.ceil(duration*60));
  const times=Float32Array.from({length:steps+1},(_,i)=>duration*i/steps);
  const target=clips.idle.tracks.map(tr=>{
   const [bone,prop]=tr.name.split('.');
   return {tr,values:[],ref:bones[bone][prop]}
  });
  for(let i=0;i<=steps;i++){
   pose(lo+(hi-lo)*i/steps);
   for(const o of target)o.ref.toArray(o.values,o.values.length)
  }
  baked[key]=new T.AnimationClip(key,duration,target.map(({tr,values})=>new tr.constructor(tr.name,times,values)))
 }
 rig.releaseSkin();
 Object.assign(clips,baked);
 for(const [key,c] of Object.entries(baked)){
  spec.clips[key]=c.duration;
  if(key==='idle'||key==='skimmingCut')continue;
  clips[key+'Top']=new T.AnimationClip(key+'Top',c.duration,c.tracks.filter(t=>!/^(Thigh|Knee|Foot|Toe|Hem|Skirt|Apron)/.test(t.name)))
 }
}
function lingLayers(bones,clips){
 const names=Object.fromEntries(bones.map(b=>[b.name,b]));
 const hand=new Set(['attack','backhand','broadCut','thrust']);
 const signals={};
 for(const k of ['gatherSteel','swordGuide','reverseGuide','lowerBlade','alignSteel','pinStar','sendStar','tideCast','array','wallCast','windCast','cureCast','pullCast']){
  signals[k]=clips[k].tracks.filter(t=>/^(Clavicle|UpperArm|Elbow|Wrist|Cuff|Guard|Silk|Digit[0-3])_L\.quaternion$/.test(t.name))
   .map(tr=>[names[tr.name.split('.')[0]],tr.createInterpolant()])
 }
 let signal=null,turn=0;
 // Restore the mixer baseline even on a repeated or clamped animation sample.
 const transient=[names.Pelvis,names.Waist,...signals.gatherSteel.map(([bone])=>bone)].map(b=>[b,new T.Quaternion()]);
 let saved=false;
 function restore(){
  if(saved)for(const [b,q] of transient)b.quaternion.copy(q);
  saved=false
 }
 const rot=new T.Quaternion(),axis=new T.Vector3(0,1,0);
 function start(key,length,current){
  if(key==='skimmingCut'||key==='dash')signal=null;
  if(signals[key]){
   if(current?.key==='skimmingCut'||current?.key==='dash')return false;
   // Adjacent edict samples share endpoints. Keep the left arm engaged across
   // those seams while a continuous right-hand combo owns the torso.
   signal={key,length,age:0};
   if(hand.has(current?.key))return false
  }
  return true
 }
 function apply(p,key,dt,stride){
  if(['fall','victory','stagger','hit'].includes(key)){signal=null;turn=0;return}
  if(signal||stride||Math.abs(turn)>.0001){
   for(const [b,q] of transient)q.copy(b.quaternion);
   saved=true
  }
  if(signal){
   const {key:sign,length}=signal,u=clamp((signal.age+=dt)/length);
   if(hand.has(key)||key==='idle'||key==='run'){
    const entering=sign==='swordGuide'||sign==='reverseGuide'||sign==='lowerBlade';
    const carrying=sign==='gatherSteel'||sign==='swordGuide'||sign==='reverseGuide';
    const w=Math.min(1,entering?1:u*5,carrying?1:(1-u)*5);
    for(const [bone,sampler] of signals[sign])bone.quaternion.slerp(rot.fromArray(sampler.evaluate(u*clips[sign].duration)),w)
   }
   if(u>=1)signal=null
  }
  // Keep the sword facing the target. Backpedal on obtuse turns, limit hip twist.
  let goal=0,reverse=false;
  if(stride&&p.moving&&Math.hypot(p.vx||0,p.vz||0)>.01){
   const angle=-Math.atan2(p.vz,p.vx)-p.group.rotation.y;
   reverse=Math.cos(angle)<0;
   goal=Math.atan2(Math.sin(angle)*(reverse?-1:1),Math.abs(Math.cos(angle)));
   goal=clamp(goal,-.65,.65)
  }
  turn+=(goal-turn)*(1-Math.exp(-dt*18));
  // Conjugate at the waist so aiming cannot drift with a change of foot direction.
  if(Math.abs(turn)>.0001){
   names.Pelvis.quaternion.multiply(rot.setFromAxisAngle(axis,turn));
   names.Waist.quaternion.premultiply(rot.invert())
  }
 }
 function reset(){restore();signal=null;turn=0}
 return {start,restore,reset,apply,hand,active:()=>signal?.key}
}


// World coordinates are metres. All landmarks stay on the same navigation plane.
function groundMap(){
 const n=4096;return canvasTexture(n,(g,s)=>{
  const u=s/180,base=g.createLinearGradient(150,160,2400,s);
  base.addColorStop(0,'#b19e60');base.addColorStop(.37,'#688764');base.addColorStop(.62,'#528977');base.addColorStop(.88,'#a59667');base.addColorStop(1,'#51746c');g.fillStyle=base;g.fillRect(0,0,s,s);
  for(let layer=0;layer<5;layer++){
   let a=document.createElement('canvas'),w=a.height=a.width=10*3**layer,h=a.getContext('2d'),pix=h.createImageData(w,w);
   for(let i=0;i<w*w;i++){let f=ran()>.48?1:0;pix.data.set([f?250:16,f?231:62,f?153:60,ran()*(148-25*layer)],i*4)}h.putImageData(pix,0,0);g.drawImage(a,0,0,s,s)
  }
  g.translate(s/2,s/2);g.scale(u,u);
  for(let [name,x,z,c]of places){
   let grad=g.createRadialGradient(x,z,1,x,z,33);grad.addColorStop(0,c+'78');grad.addColorStop(1,c+'00');g.fillStyle=grad;g.fillRect(x-34,z-34,68,68)
  }
  g.lineCap='round';
  for(let r=0;r<4;r++){
   g.rotate(PI/2);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(19,0,26,-7,48,0);g.quadraticCurveTo(70,6,85,0);
   for(let [w,c]of [[6,'#d7ba7921'],[4,'#e1c0873a'],[2.6,'#d7c5976a']]){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
   for(let j=0;j<130;j++){
    let x=range(3,80),y=(x<48?-3*sin(x/48*PI):2.5*sin((x-48)/35*PI))+range(-1.4,1.4);
    g.save();g.translate(x,y);g.rotate(range(-.25,.25));g.fillStyle=pick(['#74705688','#c7b892a0','#e4c8986b']);g.fillRect(-.28,-.31,range(.34,.67),range(.28,1.14));g.restore()
   }
  }
  for(let j=0;j<65000;j++){
   let x=range(-90,90),z=range(-90,90),w=ran()**3*.37+.03;
   g.fillStyle=pick(['#233f3525','#eef0bf2d','#162d271b','#ffe49635']);g.beginPath();g.ellipse(x,z,w,w*range(.2,.77),ran()*PI,0,tau);g.fill()
  }
  for(let i=0;i<54000;i++){g.fillStyle=ran()<.52?'#e9dbad40':'#002c253a';g.fillRect(range(-90,90),range(-90,90),range(.03,.13),range(.02,.1))}
  for(let j=0;j<62000;j++){let x=range(-87,87),z=range(-87,87);g.fillStyle=pick(['#ffd38499','#fff4aa62','#3d725f4a','#112f2d82']);for(let k=0;k<3;k++)g.fillRect(x+range(-.19,.19),z+range(-.18,.18),range(.036,.095),range(.045,.14))}
  g.lineWidth=.32;g.strokeStyle='#b1efe2';g.strokeRect(-81,-81,162,162);
 })
}
const pools=new Map(),obj=new T.Object3D(),gold=0xdea65d,roof=0x20505a,rock=0x536567,slate=0x3a5051,wood=0x783827;
function inst(geo,x,y,z,sx,sy,sz,col,ay=0,az=0,ax=0,shadow=true){
 if(!pools.has(geo))pools.set(geo,[]);obj.position.set(x,y,z);obj.scale.set(sx,sy,sz);obj.rotation.set(ax,ay,az,'YXZ');obj.updateMatrix();pools.get(geo).push([obj.matrix.clone(),C(col),shadow])
}
const box=new T.BoxGeometry(),boulder=new T.DodecahedronGeometry(1,0),cyl=new T.CylinderGeometry(.5,.5,1,12),spikeGeo=new T.ConeGeometry(.48,1,6),leaf=new T.IcosahedronGeometry(1,0),rimGeo=new T.TorusGeometry(1,.044,6,48),grassGeo=new T.ConeGeometry(.52,1,3);
function flush(){
 for(let [shape,list]of pools){const mat=new T.MeshStandardMaterial({roughness:.89,flatShading:true});// Open a dithered sight line only where raised scenery would hide the player.
 mat.onBeforeCompile=sh=>{
  sh.uniforms.cut=cut;
  sh.vertexShader='varying float worldY;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldY=(instanceMatrix*vec4(transformed,1.)).y;');
  sh.fragmentShader='uniform vec4 cut;varying float worldY;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(cut.z>0.0 && worldY>0.22){float radius=length((gl_FragCoord.xy-cut.xy)/cut.z); if(radius<1.1 && fract(sin(dot(floor(gl_FragCoord.xy),vec2(17.23,43.91)))*512.21)>smoothstep(0.60,1.10,radius)*0.94+0.06) discard;}');
 };
 let b=new T.InstancedMesh(shape,mat,list.length);
 list.forEach(([m,c],i)=>{b.setMatrixAt(i,m);b.setColorAt(i,c)});b.userData.groundcover=shape===grassGeo;b.receiveShadow=true;b.castShadow=shape!==grassGeo;b.computeBoundingSphere();world.add(b)}pools.clear()
}
function beam(x,y,z,X,Y,Z,r,c){
 let d=vec(X-x,Y-y,Z-z);obj.quaternion.setFromUnitVectors(vec(0,1,0),d.clone().normalize());obj.position.set((x+X)/2,(y+Y)/2,(z+Z)/2);obj.scale.set(r,d.length(),r);obj.updateMatrix();if(!pools.has(cyl))pools.set(cyl,[]);pools.get(cyl).push([obj.matrix.clone(),C(c)])
}
function tree(x,z,s,hue=0){
 let palette=[[0x96542b,0xe78231,0xf9ac38,0xffce5c],[0x792c22,0xd34b24,0xf46b2a,0xff9142],[0x215855,0x377b6c,0x579267,0x89ab62]][hue];
 beam(x,0,z,x+.22*s,s*1.72,z,.35*s,0x4c3929);
 for(let i=0;i<6;i++){
  const a=i*2.4,dx=x+cos(a)*s*1.04,dz=z+sin(a)*s*.92,dy=s*range(1.8,2.47);
  beam(x+.12*s,s,z,dx,dy,dz,.17*s,0x523c2b);beam(x,0,z,x+.57*cos(a)*s,.05,z+.55*sin(a)*s,.14*s,0x44352b);
  for(let k=0;k<4;k++)inst(leaf,dx+range(-.52,.52)*s,dy+k*.16*s,dz+range(-.44,.44)*s,s*range(.58,1.05),s*range(.36,.65),s*.78,palette[k],ran()*5,.15)
 }
 inst(leaf,x+.27*s,2.84*s,z,1.23*s,.67*s,1.03*s,palette[3]);
}
function lamp(x,z,s=1){
 for(let [h,d,w,c]of [[.12,.24,.82,slate],[.4,.54,.42,rock],[.77,.19,.69,slate],[1.1,.58,.45,0xffbe53],[1.48,.17,.85,roof],[1.63,.18,.53,roof],[1.8,.25,.13,gold]])inst(box,x,h*s,z,w*s,d*s,w*s,c,.18);
 for(let i of [-1,1])for(let j of [-1,1])inst(box,x+i*s*.218,s*1.1,z+j*s*.218,s*.043,s*.6,s*.043,wood,.18);
 sprite(world,0xff9b31,s*2.05,x,1.15*s,z)
}
function gate(x,z,s){
 let B=(a,b,w,h,d,c,t=0)=>inst(box,x+s*a,s*b,z,w*s,h*s,s*d,c,0,t);
 for(const m of [-1,1]){
  B(2.26*m,.49,1,1,1,slate);B(2.26*m,2.55,.45,4.5,.53,wood,.025*m);
  for(let y of [1,3.5,4.45])B(2.26*m,y,.6,.16,.66,gold);
  B(m*3.76,5.1,1.3,.38,1.62,roof,.31*m);B(m*3.76,5.28,1.34,.07,1.72,gold,.31*m);
  B(m*1.65,3.37,.14,1.75,.14,0xba3e23);B(m*1.65,2.68,.27,.39,.32,gold)
 }
 B(0,3.95,6.6,.23,.46,wood);B(0,4.52,7.3,.38,.95,wood);B(0,4.86,6.5,.44,1.64,roof);B(0,5.11,6.53,.09,1.65,roof);for(let i=-15;i<=15;i++)B(i*.21,5.17,.072,.085,1.66,i%5===0?0x679183:0x345958);B(0,5.28,6.6,.18,.19,gold);B(0,4.36,1.04,1.29,1.06,slate);B(0,4.35,.53,.53,1.1,gold,.785);
}
function dais(x,z,r){
 inst(cyl,x,-.04,z,2*r,.12,r*2,slate);
 for(let j=0;j<3;j++){let inner=r*[.16,.44,.75][j],n=[10,18,26][j];for(let i=0;i<n;i++){
  let a=(i+.4*j)*tau/n;inst(box,x+sin(a)*inner,.031,z+cos(a)*inner,inner*tau/n*.91,.043,r*.278,pick([0x657a77,0x788780,0x879088,0x657675]),a)
 }}
 for(let p of [.32,.61,.917,.966]){let m=mesh(new T.RingGeometry(p*r-.046,p*r,128).rotateX(-PI/2),plain(0xffda88,.83),world,x,.063,z);m.renderOrder=1}
 for(let i=0;i<48;i++){let a=i*PI/24;inst(box,x+sin(a)*r*.84,.07,z+cos(a)*r*.84,.047,.019,r*(i%3===0?.105:.046),gold,a)}
 for(let i=0;i<8;i++){let a=i*PI/4;inst(box,x+sin(a)*r*.58,.073,z+cos(a)*r*.58,.23,.02,.23,gold,a+.785)}
}
function buildWorld(){
 let ground=mesh(new T.PlaneGeometry(180,180).rotateX(-PI/2),new T.MeshStandardMaterial({map:groundMap(),color:0xb4bca7,roughness:1}),world);ground.receiveShadow=true;
 for(let k=0;k<4700;k++){
  let x=range(-86,86),z=range(-86,86);if(places.some(p=>hypot(x-p[1],z-p[2])<5.1))continue;
  const col=pick([0x708636,0x93ac50,0x537939,0x2b6956,0xd8be5f,0x90a64a]);let h=range(.12,.48);
  for(let i=0;i<6;i++){inst(grassGeo,x+range(-.39,.39),h*.35,z+range(-.26,.26),.076,h*range(.75,1.48),.096,col,ran()*3,range(-.44,.66))}
  if(k%4===0)inst(leaf,x,.13,z,.10,.085,.084,pick([0xffefad,0xffbc48,0xfca263,0xa5eecf]))
 }
 for(let k=0;k<580;k++){
  let x=range(-85,85),z=range(-85,85),r=range(.28,1.28);
  if(places.some(p=>hypot(x-p[1],z-p[2])<10)||abs(z)<2||abs(x)<2)continue;
  for(let i=0;i<4;i++)inst(boulder,x+range(-.9,.9),-.08,z+range(-.7,.7),r*range(.3,.83),r*range(.18,.64),r*.63,pick([0x53615c,0x738078,0x858477]),ran()*5);
  if(k%6===0)tree(x,z,range(.64,1.26),x<-10?1:z>16?0:2)
 }
 for(let i=-88;i<=88;i+=2.15)for(let m of [-1,1]){
  let h=range(1.1,3.3);inst(boulder,m*84,h*.12,i,2.3,h,2.4,slate,i);inst(boulder,i,h*.1,m*84,2.45,h,2.3,slate,i)
 }
 dais(0,0,4.45);gate(0,-7.65,1.1);
 for(let x of [-1,1]){
  lamp(x*4.6,-2.3,1.27);lamp(x*4.85,2.52,.92);tree(x*8.35,-5.7,1.57,x>0?1:0);
  for(let j=0;j<13;j++)inst(boulder,x*range(5.6,10.3),-.07,range(-8.5,-4.3),range(.48,1.34),range(.42,1.6),.94,pick([rock,slate,0x798989]),j)
 }
 for(let i=0;i<230;i++)inst(leaf,range(-9,9),.095,range(-6,6),.08,.019,.043,pick([0xffc054,0xeb7931,0xd7ae52]),ran()*PI);
 for(let i=0;i<4;i++)for(let j=12;j<78;j+=11){let a=i*PI/2;lamp(j*cos(a)+3*sin(a),j*sin(a)-3*cos(a),.9)}
 for(let i=1;i<5;i++){
  let [,x,z]=places[i];dais(x,z,4.15);for(let a of [-1,1])lamp(x+4.5*a,z+1,1.25);
  const token=new T.Group();world.add(token);shrines[i]=token;token.position.set(x,1.32,z);mesh(rimGeo,plain(gold),token);mesh(leaf,plain(0x56f7df),token).scale.set(.27,.69,.27);sprite(token,0x40e9ce,2.1,0,0,0)
 }
 for(let i=-1;i<=1;i++)gate(1+i*8,-56+i*i*1.7,i?.78:1.17);
 tree(-52,-8,2.73,1);tree(-55,1,1.55,1);tree(-47,-11,1.3,0);
 for(let j=0;j<12;j++){let a=j*PI/6;inst(spikeGeo,50+cos(a)*6.7,1.08,1+sin(a)*6.7,1,range(2.6,5.4),1,0x409aab,a,.3)}
 for(let i=-4;i<=4;i++){inst(box,3+i,.38,56,.95,.92,5.3-abs(i)*.64,wood,0,i*.12);beam(3+i,0,56,3+i,2.7,57.3,.2,wood)}
 beam(3,0,56,4,7,56,.3,wood);beam(.5,5,56,6.5,5,56,.21,gold);inst(box,3.6,3.59,56,4.4,2.66,.17,0xb9432d,0,-.15);
 flush();
}

const roster={ling:['凌霄','剑修 · 按住左键挥剑，飞剑自动穿敌。右键剑令，E 布阵。',125,6.4,26,.54,11,3],sun:['逐日','游侠 · 双发追猎，擅长远距离游走',102,6.95,21,.48,15,1],flame:['炎魔','重卫 · 爆裂火种，命中后灼烧周围敌人',166,5.7,37,.75,10,1]};
const foes={wolf:[23,2.62,.45,9],spider:[17,3.16,.46,7],scarab:[47,2,.55,12],spark:[31,1.62,.53,8],rhino:[89,2.19,.67,17],hawk:[26,3.8,.45,10],quake:[845,2.66,1.43,25],tide:[1450,2.3,1.28,23],eclipse:[2280,2.74,1.35,26]};
const gates=[['quake',40],['tide',90],['eclipse',145]];
const upgrades=[
 ['锋芒','所有普攻伤害提高 30%','dmg',6],['急雨','普通攻击间隔缩短 14%','speed',5],['分光','额外发射一道攻击，向两翼展开','extra',3],['引星','拾取半径增加 2.6 米','pull',3],['疾行','移动提速 12%，闪避冷却缩短 10%','stride',3],['固元','生命上限 +32，立即恢复 50 点','vital',4],['潮轮','回潮伤害 +50%，冷却缩短 15%','pulse',4],['回春','每击败 8 个敌人，回复 2 点生命','drain',3],['冰环','增加一枚环身冰刃，擦过敌人时造成伤害','orbit',4]];
const names=['idle','run','attack','dash','hit','fall'],labels=['待机','奔跑','攻击','闪避','受击','倒地'];
const tones=Object.fromEntries(Object.entries(preset.player).map(([k,v])=>[k,v.projectileColor])),bossColors=Object.fromEntries(Object.entries(preset.boss).map(([k,v])=>[k,v.aura]));
let floating=[],deaths=[],shards=[],acc=0;
function disposeMesh(m){m.removeFromParent();if(m.userData.own)m.geometry.dispose();if(m.material&&m.material!==smudge)m.material.dispose()}
function vanish(a){a.group?.removeFromParent();if(a.trail)disposeMesh(a.trail);if(a.m)disposeMesh(a.m)}
function effect(geometry,color,x,y,z,life,from,to,opacity=1,glow=true){
 const m=mesh(geometry,plain(color,opacity,null,glow),fx,x,y,z);m.scale.setScalar(from);
 const a={m,life,total:life,from,to,opacity,dx:0,dz:0,dy:0};particles.push(a);return a
}
function sparks(x,z,col,count=7,power=1){
 for(let i=0;i<count;i++){
  let a=Math.random()*tau,l=1+Math.random()*4,p=effect(dust,col,x,.51,z,.21+Math.random()*.3,.09*power,0);p.dx=cos(a)*l*power;p.dz=sin(a)*l*power;p.dy=Math.random()*3*power;p.m.rotation.x=a
 }
}
function ripple(x,z,col,r,d=.42){let v=effect(halo,col,x,.15,z,d,.24,r,.92);effect(halo,col,x,.145,z,d*.8,r*.33,r*.85,.63);return v}
function strikeVisual(a,b,color,wide=1){
 // A white lip precedes a translucent surge, followed by small droplets.
 for(let k=0;k<2;k++){
 const g=new T.RingGeometry(k?.91:.52,1,30,1,-1.1,2.2).rotateX(-PI/2),e=effect(g,k?0xd5ffff:color,a.x,.73+k*.06,a.z,.22,1.12,2.65*wide,k?.98:.51);
 e.m.userData.own=true;e.m.rotation.y=-b;e.m.rotation.z=.12;
 }
}
function makeEnemy(id,x,z,isBoss=false,stats=foes[id],list=alive){
 const [hp,spd,r,damage]=stats,rig=rigOf(id),hp0=Math.round(hp*(isBoss?1:1+time*.0057));
 let a={...rig,x,z,dx:0,dz:0,hp:hp0,max:hp0,r,damage,spd,cd:isBoss?1.8:1+random()*2.6,phase:0,hit:0,attack:0,charge:0,cold:0,boss:isBoss,uid:++score};
 a.group.position.set(x,0,z);cast.add(a.group);blob(a.group,r*3.5);
 if(isBoss){
  a.ring=mesh(halo,plain(bossColors[id],.97),a.group,0,.13,0);a.ring.scale.setScalar(r*1.23);boss=a;
  message('潮主现身　·　'+a.spec.title,2.6);snd(preset.boss[id].intro,.83);
 }
 list.push(a);return a
}
function spawn(id,b=false){
 let a=random()*tau,r=b?9.6:15+random()*5;
 let x=player.x+cos(a)*r,z=player.z+sin(a)*r;
 if(abs(x)>border)x=player.x-cos(a)*r;if(abs(z)>border)z=player.z-sin(a)*r;
 return makeEnemy(id,x,z,b)
}
function cycle(dt){
 if(!boss&&next<3&&time>=gates[next][1]){spawn(gates[next][0],true);next++}
 spawnCD-=dt;
 if(spawnCD<=0){
  let pool=['wolf','spider','wolf'];if(time>10)pool.push('scarab');if(time>20)pool.push('spark');if(time>40)pool.push('hawk','wolf');if(time>72)pool.push('rhino','scarab');
  if(alive.length<64)for(let i=0;i<1+floor(time/46)&&i<4;i++)spawn(pool[floor(random()*pool.length)]);
  spawnCD=(.74-.00255*min(150,time))*(boss?1.36:1)
 }
}
function orb(e,points){
 const m=mesh(dust,plain(points>2?0xffcf50:0x71ffeb,.99),fx,e.x,.3,e.z);m.scale.set(.12,.21,.12);const a={x:e.x,z:e.z,points,m};drops.push(a);
 if(drops.length>146){const t=drops.shift();drops[0].points+=t.points;disposeMesh(t.m)}
}
function heal(n){player.hp=min(player.max,player.hp+n*(1+fVal(player,10)/100))}
function harm(e,d,kind='pulse',axis){
 if(e.hp<=0)return;
 let crit=false;
 if(player.fnd&&player.sword)({damage:d,crit}=foundationHit(player,d));
 e.hp-=d;e.hit=.14;
 if(player.sword&&d>0)swordFX.impact(e,d,crit,kind,axis);
 if(e.ward){
  const log=e.recent??=[],last=log.at(-1),dealt=d+min(0,e.hp);
  if(last&&last.time===time)last.d+=dealt;else log.push({time,d:dealt});
  while(log.length&&log[0].time<=time-3)log.shift();
  if(e.hp<=0)shatter(e);
  return
 }
 if(player.fnd&&e.hp>0&&e.lastSpark>time)return;
 if(player.fnd)e.lastSpark=time+.085;
 if(e.hp>0){if(!player.sword)sparks(e.x,e.z,tones[hero],2,.68);return}
 kills++;if(player.sword)recordStudy(e);e.life=.56;deaths.push(e);orb(e,e.boss?12:e.id==='rhino'?3:1);sparks(e.x,e.z,0xffd67c,6);
 if(kills%8===0)heal(2*player.mods.drain);
 snd(e.boss?'Collapse':preset.impact,e.boss?.81:.18,.9+Math.random()*.24,(e.x-player.x)*.08,.11);
 if(e.station){mountainKill(e);return}
 if(e.boss){
  boss=alive.find(o=>o.boss&&!o.ward&&!o.station&&o.hp>0)||null;cleared++;earnStudy();shake=.23;heal(32);ripple(e.x,e.z,0xffcb65,6);message(e.spec.title+'　·　已平息');for(let h of hazards)if(h.owner===e)h.done=true;
  for(let d of drops)d.pull=true;
 }
}
function damage(n){
 let p=player;if(p.guard>0||p.dash>0||p.hp<=0)return;
 p.hp=max(0,p.hp-n);p.cue?.(n>=18?'stagger':'hit',undefined,4);p.guard=.58+fVal(p,17);hurt=.34;shake=.17;snd('ArmorHit',.74);sparks(p.x,p.z,0xff7656);
}
function fire(){
 let p=player,near=alive.filter(e=>e.hp>0&&dist(e,p)<p.range+e.r).sort((a,b)=>dist(a,p)-dist(b,p));if(!near.length)return;
 let target=near[0],a=atan2(target.z-p.z,target.x-p.x),col=tones[hero],n=p.bolts;
 p.attack=min(.35,p.gap*.85);p.cd=p.gap;p.dir=a;
 for(let i=0;i<n;i++){
  let dir=a;
  if(i){let e=near[i];dir=e?atan2(e.z-p.z,e.x-p.x):a+((i%2)?1:-1)*.068*Math.ceil(i/2)}
  const speed=preset.player[hero].fireSpeed;
  let m=mesh(dust,plain(col,1,null,true),fx,p.x,.83,p.z);m.scale.set(.58,.15,.17);m.rotation.y=-dir;
  const trail=mesh(box,plain(col,.56,null,true),fx,p.x,.78,p.z);trail.scale.set(1.27,.035,.085);trail.rotation.y=-dir;
  shots.push({x:p.x,z:p.z,dx:cos(dir)*speed,dz:sin(dir)*speed,life:p.range/speed,m,trail,hit:new Set(),pierce:hero==='ling'?4:1,d:p.power*(i?.78:1)})
 }
 if(hero==='ling')strikeVisual(p,a,col);else if(hero==='flame')ripple(p.x,p.z,col,1.53,.3);
 const cue=preset.player[hero].attackSfx;snd(cue[kills%cue.length],.35,.94+Math.random()*.12)
}
function projectileStep(dt){
 for(let s of shots){
  s.life-=dt;s.x+=s.dx*dt;s.z+=s.dz*dt;s.m.position.set(s.x,.86,s.z);s.trail.position.set(s.x-s.dx*.04,.81,s.z-s.dz*.04);
  for(let e of alive)if(e.hp>0&&!s.hit.has(e)&&dist(s,e)<e.r+.37){
   s.hit.add(e);harm(e,s.d);if(hero==='flame'){ripple(e.x,e.z,0xff7b39,2.4,.28);for(let o of alive)if(o!==e&&dist(e,o)<2.5)harm(o,s.d*.66)}
   if(--s.pierce===0){s.life=0;break}
  }
  if(s.life<=0)vanish(s)
 }shots=shots.filter(s=>s.life>0);
}
function dodge(){
 let p=player;if(mode!=='play'||p.roll>0)return;
 p.dash=preset.travel.dashTime;p.roll=2.9*pow(.9,p.mods.stride);p.guard=.35;p.dir=p.moving?atan2(p.vz,p.vx):p.dir;
 p.ddx=cos(p.dir);p.ddz=sin(p.dir);snd(preset.travel.dashSfx,.65);snd('JianAir2',.46,.72)
}
function pulse(){
 if(mode!=='play'||player.wave>0)return;
 let p=player;p.wave=8*pow(.85,p.mods.pulse);shake=.15;
 snd(preset.pulse[0],.65);snd(preset.pulse[1],.42);breaker(p.x,p.z,6.8);ripple(p.x,p.z,0x67fafa,6.8,.47);
 for(let i=0;i<20;i++){
  let a=i*tau/20;const e=effect(dust,0xc7ffff,p.x,.25,p.z,.46,.20,.035);e.dx=cos(a)*14;e.dz=sin(a)*14;e.dy=3*abs(cos(3*a))
 }
 for(let e of alive)if(dist(e,p)<6.8+e.r){
  harm(e,(68+p.level*3)*(1+.5*p.mods.pulse));if(!e.boss){let l=dist(e,p)||1;const x=e.x+(e.x-p.x)*2/l,z=e.z+(e.z-p.z)*2/l;if(p.fnd)mountain.slide(e,x,z);else{e.x=x;e.z=z}}
 }
}
function warning(owner,x,z,outer,wait,dmg,inner=0,dir=null,length=0,charge=false){
 const m=new T.Group();fx.add(m);if(player?.sword)m.renderOrder=20;m.position.set(x,.121,z);m.rotation.y=-(dir??0);
 const stripe=dir!==null,ink=0xff583b;
 let base=mesh(stripe?pad:new T.RingGeometry(inner,outer,64).rotateX(-PI/2),plain(0xf32914,.32),m),edge=mesh(stripe?pad:halo,plain(ink,.96),m,0,.014,0);
 if(stripe){base.scale.set(length,1,2*outer);edge.scale.set(.16,1,outer*2)}else{base.userData.own=true;edge.scale.setScalar(outer)}
 const progress=mesh(stripe?pad:halo,plain(0xffdaa3,.8),m,0,.034,0);
 hazards.push({group:m,base,edge,progress,x,z,r:outer,inner,dir,length,stripe,t:wait,total:wait,dmg,owner,charge})
}
function telegraph(e,p){
 const a=atan2(p.z-e.z,p.x-e.x),x=e.x,z=e.z,f=e.hp/e.max<.34?2:e.hp/e.max<.67?1:0;
 const j=e.phase++; e.cd=e.boss?3.19-.52*f:4.15;e.attack=.57;
 if(e.boss)snd('Mark',.59,1+f*.09);
 switch(e.id){
  case 'quake':
   if(j%2===0)warning(e,x+cos(a)*7,z+sin(a)*7,1.43,.98,26,0,a,14,true);
   else {warning(e,x,z,3.5,.79,23);warning(e,x,z,7,1.52,22,3.5);if(f>0)warning(e,x,z,10,2.21,24,7)}break;
  case 'tide':
   if(j%2===0){warning(e,x,z,4.6,1.03,25);warning(e,x,z,9.4,1.86,24,4.6)}
   else for(let m=-3;m<=3;m++)if(m!==1)warning(e,p.x+cos(a+PI/2)*m*2.48,p.z+sin(a+PI/2)*m*2.48,1.2,1.26,22,0,a,14);
   break;
  case 'eclipse':
   for(let i=0;i<2;i++)warning(e,p.x,p.z,.94,1.14,24,0,j*.51+i*PI/2,21);
   for(let i=0;i<f+2;i++)warning(e,p.x+cos(i*2.2+j)*4,p.z+sin(i*2.2+j)*4,2.05,1.87,21);break;
  case 'spark':warning(e,p.x,p.z,1.5,1.2,11);break;
  case 'rhino':warning(e,x+cos(a)*4,z+sin(a)*4,.8,1.06,17,0,a,8,true);break
 }
}
function hazardStep(dt,p){
 for(let h of hazards){
  if(p.sword&&h.owner.hp>0&&h.owner.stopTime>time)continue;
  h.t-=dt;const f=clamp(1-h.t/h.total);
  if(h.stripe){h.progress.position.x=(f-1)*h.length/2;h.progress.scale.set(f*h.length,1,.1);h.edge.position.x=(f-.5)*h.length}
  else h.progress.scale.setScalar(lerp(h.inner,h.r,f));
  if(h.owner.hp<=0)h.done=true;
  if(h.t<=0&&!h.done){
   const x=p.x-h.x,z=p.z-h.z,d=hypot(x,z),a=h.dir;
   if(h.stripe){
    if(h.charge){const e=h.owner;e.charge=.29;e.cx=cos(a)*h.length/.29;e.cz=sin(a)*h.length/.29;e.dir=a}
    else if(abs(x*cos(a)+z*sin(a))<=h.length/2&&abs(-x*sin(a)+z*cos(a))<=h.r)damage(h.dmg);
    let flash=effect(pad,h.owner.id==='tide'?0x77ffff:0xff835e,h.x,.23,h.z,.34,1,1);flash.m.rotation.y=-a;flash.width=h.r*1.94;flash.len=h.length
   }else{if(h.owner.id==='tide')breaker(h.x,h.z,h.r);
    if(p.sword&&h.owner.id==='spark')for(const bud of p.sword.buds)if(dist(bud,h)<h.r){bud.end-=2;sparks(bud.x,bud.z,0x81de6f,4)}
    if(d>=h.inner&&d<=h.r)damage(h.dmg);ripple(h.x,h.z,bossColors[h.owner.id]||0xff7630,h.r,.35);sparks(h.x,h.z,0xffc46e,11,1.4)}
   snd(h.owner.id==='tide'?'Splash':h.owner.id==='eclipse'?'Ignite':'ImpactHeavy',.59,1,(h.x-p.x)/16,.2);h.done=true;
  }
  if(h.done){for(let m of [h.base,h.edge,h.progress])disposeMesh(m);h.group.removeFromParent()}
 }hazards=hazards.filter(h=>!h.done)
}
function rush(dt,p){
 for(let i=0;i<alive.length;i++){
  const a=alive[i];if(a.hp<=0||a.ward)continue;
  if(a.landedAt!==undefined){
   const u=clamp((time-a.landedAt)/.21);
   a.model.scale.y=a.spec.scale*(1-.17*(1-u)*cos(u*PI));
   if(u<1){a.animate('idle',dt);continue}
   delete a.landedAt
  }
  const oldX=a.x,oldZ=a.z;
  if(a.station&&dist(a,p)>32){a.group.visible=false;continue}
  if(a.station)a.group.visible=true;
  if(p.sword&&a.stopTime>time)continue;
  a.cd-=dt;a.hit-=dt;a.attack-=dt;a.cold-=dt;
  if(p.mage&&controlled(a,dt))continue;
  let d=dist(a,p)||.001,dir=atan2(p.z-a.z,p.x-a.x);
  if(d>34&&!a.boss&&!a.station){if(p.fnd){
   const spot=waveEntry(p,random()*tau,16);
   if(spot&&!spot.kind){a.x=spot.x;a.z=spot.z;a.group.position.set(a.x,mountain.stand(a.x,a.z),a.z);continue}
   if(spot?.kind&&!hazards.some(h=>h.owner===a)){
    alive.splice(i--,1);queueLanding(a,spot,p.fnd.arrivals);continue
   }
  }else{const b=random()*tau;a.x=clamp(p.x+cos(b)*16,-80,80);a.z=clamp(p.z+sin(b)*16,-80,80);continue}}
  let casting=hazards.some(h=>h.owner===a),run=false;
  if(a.charge>0){
   a.x+=a.cx*min(dt,a.charge);a.z+=a.cz*min(dt,a.charge);a.charge-=dt;run=true;
   if(dist(a,p)<a.r+.54)damage(a.damage);
  }else{
   let prey=p;
   if(p.sword){
    if(!a.boss)for(const bud of p.sword.buds){
     const range=dist(bud,a);
     if(bud.end>time&&range<5&&(prey===p||range<d)){prey=bud;d=range;dir=atan2(bud.z-a.z,bud.x-a.x)}
    }
    dir=wallSteer(a,prey,dir)
   }if(!casting)a.dir=dir;
   if(a.station){stationAction(a,prey,d,dir,casting,dt);run=a.moved}
   else if(!casting&&a.cd<=0&&d<=(a.boss?12:a.id==='spark'?9:7)&&['quake','tide','eclipse','spark','rhino'].includes(a.id))telegraph(a,prey);
   if(!a.station&&!casting&&d>(a.id==='spark'?5.4:a.r+.3)){
    const v=dt*(p.sword?swordSpeed(p,a):1)*a.spd*(1+min(.43,time*.00285))*(a.hit>0&&!a.boss?.48:1);
    a.x+=cos(dir)*v;a.z+=sin(dir)*v;run=true
   }
   if(!a.station&&d<a.r+.49){
    if(prey===p)damage(a.damage);
    else if(a.attack<-.46){prey.end-=1.7;sparks(prey.x,prey.z,0x81de6f,4)}
    if(a.attack<-.46)a.attack=.34
   }
  }
  for(let j=0;j<i;j++){
   let b=alive[j];if(b.ward||b.hp<=0)continue;let dx=a.x-b.x,dz=a.z-b.z,r=(a.r+b.r)*.93,dd=dx*dx+dz*dz;
   if(dd>0&&dd<r*r){let l=sqrt(dd),c=(r-l)*.43/l;if(!a.boss){a.x+=dx*c;a.z+=dz*c}if(!b.boss&&!p.fnd&&!(b.frozen>time||b.stopTime>time)){b.x-=dx*c;b.z-=dz*c;if(p.sword)repelWall(b,p.sword.wall)}}
  }
  if(p.sword)repelWall(a,p.sword.wall);
  if(p.fnd){
   const x=a.x,z=a.z;a.x=oldX;a.z=oldZ;
   if(a.id==='hawk'){a.x=x;a.z=z}else mountain.slide(a,x,z)
  }else{a.x=clamp(a.x,-82,82);a.z=clamp(a.z,-82,82)}
  a.group.position.set(a.x,p.fnd?mountain.stand(a.x,a.z):0,a.z);a.group.rotation.y=-a.dir;
  a.animate(a.hit>0&&!a.boss?'hit':a.attack>0?'attack':run?'run':'idle',dt,run?min(1.5,a.spd/2.5):1)
 }
}
function step(dt){
 time+=dt;let p=player;
 const key=(a,b)=>Number(held.has(a)||held.has(b)),x=key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),z=key('KeyS','ArrowDown')-key('KeyW','ArrowUp'),l=hypot(x,z)||1;
 p.vx=x/l;p.vz=z/l;p.moving=!!(x||z);p.cd-=dt;p.roll-=dt;p.wave-=dt;p.attack-=dt;p.guard-=dt;hurt=max(0,hurt-dt);shake=max(0,shake-dt);
 const roll=p.dash>0;
 if(p.mage?.cast&&!p.t.move)p.moving=false;
 const moveSpeed=p.speed*(recallActive(p)?1.4:1)*(p.sword?.wind>time?1.4+.1*p.mods.wind:1)*(p.mage?.cast&&!p.mods.move ? .65:1);
 if(roll&&p.sword)stepBlink(p,dt);else if(roll){const len=min(dt,p.dash)*preset.travel.dashRange/preset.travel.dashTime;if(p.fnd)mountain.slide(p,p.x+p.ddx*len,p.z+p.ddz*len);else{p.x+=p.ddx*len;p.z+=p.ddz*len}p.dash-=dt;effect(halo,0x99ebde,p.x,.18,p.z,.22,.18,.94,.4)}
 else if(p.moving){
  if(p.fnd)mountain.slide(p,p.x+p.vx*moveSpeed*dt,p.z+p.vz*moveSpeed*dt);
  else {p.x+=p.vx*moveSpeed*dt;p.z+=p.vz*moveSpeed*dt}if(p.attack<=0)p.dir=atan2(z,x);
  p.walk+=dt*p.speed;if(p.walk>preset.travel.stepDistance){p.walk-=preset.travel.stepDistance;snd(preset.travel.steps[p.foot++%preset.travel.steps.length],.23,1.04);sparks(p.x,p.z,0xd5c78c,1,.33)}
 }
 if(p.fnd)mountainCycle(dt,p);else{
 p.x=clamp(p.x,-border,border);p.z=clamp(p.z,-border,border);
 for(let i=1;i<places.length;i++)if(!landmarks.includes(i)&&hypot(p.x-places[i][1],p.z-places[i][2])<3.4){
  landmarks.push(i);heal(36);p.xp+=6;ripple(p.x,p.z,0x83ffdb,4);message(places[i][0]+'　·　生命 +36　灵砂 +6');snd('Pearl',.58);for(let d of drops)d.pull=true;
 }
 cycle(dt)}if(p.mage)mageStep(p,dt);else if(p.sword)swordStep(p,dt);else if(!roll&&p.cd<=0)fire();
 p.group.position.set(p.x,p.fnd?mountain.stand(p.x,p.z):0,p.z);
 p.group.rotation.y+=atan2(sin(-p.dir-p.group.rotation.y),cos(-p.dir-p.group.rotation.y))*min(1,dt*23);
 p.animate(roll?'dash':p.attack>0?'attack':p.moving?'run':'idle',dt,roll?1.25:p.attack>0?.42/min(.35,p.gap*.85):p.moving?1.06:1);
 if(p.attack>0&&!roll&&!p.mage&&!p.releaseSkin){const f=p.moving?sin(time*14):0;p.legs[0].rotation.z=.61*f;p.legs[1].rotation.z=-.61*f}
 for(let [i,b] of shards.entries()){
  const a=time*3.18+tau*i/shards.length;b.position.set(p.x+cos(a)*2.42,.84,p.z+sin(a)*2.42);b.rotation.y=-a;
  for(let e of alive)if(e.cold<=0&&dist(b.position,e)<e.r+.43){harm(e,24+p.level*2);e.cold=.28}
 }
 projectileStep(dt);rush(dt,p);hazardStep(dt,p);alive=alive.filter(a=>a.hp>0);
 for(let a of deaths){a.life-=dt;a.animate('fall',dt);a.group.scale.setScalar(clamp(a.life*3.5));if(a.life<=0)vanish(a)}deaths=deaths.filter(a=>a.life>0);
 for(let d of drops){
  let l=dist(d,p);if(l<3.55+p.mods.pull*2.6+fVal(p,13))d.pull=true;
  if(d.pull){let f=min(1,dt*max(15,l*3)/(l||1));d.x=lerp(d.x,p.x,f);d.z=lerp(d.z,p.z,f)}
  if(l<.8){p.xp+=d.points;d.dead=true;disposeMesh(d.m);snd('Pearl',.14,1.5+random()*.33,0,.18);continue}
  d.m.position.set(d.x,.32+.09*sin(time*5+d.z),d.z);d.m.rotation.y+=dt*3;
 }drops=drops.filter(d=>!d.dead);
 for(let a of particles){
  a.life-=dt;let f=clamp(a.life/a.total);a.m.material.opacity=a.opacity*(a.solid?1:f);
  a.m.position.x+=a.dx*dt;a.m.position.z+=a.dz*dt;a.m.position.y+=a.dy*dt;a.dy-=a.dy===0?0:dt*8;
  if(a.twist)a.m.rotation.y+=dt*a.twist;
  if(a.width)a.m.scale.set(a.len,1,a.width*f);else a.m.scale.setScalar(lerp(a.to,a.from,f));
  if(a.life<=0)disposeMesh(a.m)
 }particles=particles.filter(a=>a.life>0);
 if(p.sword)swordFX.tick(p);
 if(p.hp<=0)finish(false);else if(p.fnd?time>=300:cleared===3)finish(true);else if(p.xp>=p.need)levelUp();
}


// 凌霄 · 飞剑器谱. Model axes in metres: X point, Y face, Z wing. Each row is authored.
function createBladeForge(T){
 const sources=['常驻','阵法','剑令','神剑原型'];
 const profiles=['直脊','阔叶','双锋','重阙','折电','柳刃','细锥','焰纹','穿心','月弧','菱锋','雁齿','日轮','断月'];
 const guards=['鹤翼','凤翎','新月','方胜','雷牙','莲萼','星盘','焰角','玉环','燕尾','飞菱','连山','六曜','双弦'];
 const palettes=[
 // primary steel, ridge, recess, gilt, light
 '478999 d5fcff 132939 e8ba73 74fff2','d34225 ffdb95 4b192a f6ae48 ff6830','77adf7 f5fcff 232c62 cceaff 6fdfff',
 '38445b a3b4cd 111321 f5b952 ffd16c','8758d6 f2dcff 321856 d1b2fc f19cff','34a674 dbffbd 153e3a ead88a 9aff89',
 'cedae7 ffffff 39435e b38954 ffc666','c34a73 ffdce5 5c1c47 ffd492 ff92c6','3263b6 98e7ff 0c1c48 e9b868 37ceff',
 'bc9454 fffff0 4c3427 fcd288 fff4a6','427d72 b1e8d7 112a27 b99865 afffd3','982f33 ffaf83 281320 c8a068 ff513a',
 'f4ae38 fff8cc 772413 ffdb78 fffb99','6169ce e7f8ff 201943 e6dcff 71ffff'
 ].map(p=>p.split(' ').map(s=>s.match(/../g).map(v=>parseInt(v,16)/255)));
 // pattern, blade, crossguard, pommel, alloy, length, width
 const rows=[
 ['鹤翎',0,0,0,0,1,1],['丹凤',1,1,1,1,1,1.05],['霜弦',2,2,2,2,1.03,1],['玄阙',3,3,3,3,.96,1],
 ['掣电',4,4,4,4,1,1],['碧萼',5,5,2,5,1.04,1],['雪针',6,6,1,6,1.09,1],['绛焰',7,7,3,7,.98,1],
 ['沧溟',8,8,0,8,1,1],['沙月',9,9,4,9,.98,1],['竹节',10,10,2,10,1.05,1],['赤鲨',11,11,3,11,.97,1],
 ['白羽',5,0,1,6,1.01,.77],['金鸾',10,1,0,9,.94,1.15],['潮隙',8,2,4,0,1.04,.86],['断岳',11,3,0,3,1,1.13],
 ['雷池',2,4,3,8,.96,1.16],['春汀',1,5,4,7,1.06,.8],['寂星',0,6,2,4,.96,.76],['燎原',9,7,1,1,1.05,1.12],
 ['寒珏',6,8,3,2,1.1,.81],['流霞',7,9,2,11,1.05,.78],['松风',4,10,0,5,1.03,.8],['古城',3,11,1,10,.93,.85],
 ['天枢',10,6,4,9,1.03,1],['天璇',2,8,2,0,.98,.92],['天玑',0,11,3,6,1.03,1.2],['天权',3,0,4,8,.98,.84],
 ['玉衡',8,5,1,10,.95,1.1],['开阳',7,1,2,1,1.03,1.05],['摇光',6,2,0,4,1.1,1.3],['辅星',4,9,3,2,.98,.9],
 ['昼影',1,8,3,9,1.01,.9],['夜影',8,10,0,4,1.02,1],['垂霄',3,2,1,7,1,.87],['逐风',9,0,2,5,.98,.92],
 ['逐浪',5,9,0,8,.98,1.12],['逐火',4,7,4,11,1,.9],['逐霜',11,4,1,2,1,.87],['逐光',0,1,3,6,1,.83],
 ['曜世',12,12,0,12,1.03,1],['蚀月',13,13,2,13,1.05,1]
 ];
 const catalog=rows.map(([title,form,guard,cap,pal,length,width],i)=>{
  const group=i<24?0:i<32?1:i<40?2:3,number=String(i-[0,24,32,40][group]+1).padStart(2,'0');
  return {id:['carry','array','skill','divine'][group]+'-'+number,group,source:sources[group],number,title,form,guard,cap,pal,length,width,
    type:profiles[form]+' · '+guards[guard],previewOnly:group===3}
 });
 const byId=new Map(catalog.map(c=>[c.id,c]));
 const defaults=catalog.slice(0,24).map(c=>c.id);
 function normalize(order){
  return [...new Set([...(Array.isArray(order)?order.filter(id=>byId.get(id)?.group===0):[]),...defaults])];
 }
 function appearance(role,slot,order){
  const skin=role==='carry'?byId.get(order?.[slot]||defaults[slot]):catalog[(role==='array'?24:32)+slot];
  if(!skin||skin.previewOnly||skin.group!==['carry','array','skill'].indexOf(role))throw Error('未知剑位 '+role+slot);
  return {uid:role+':'+slot,skinId:skin.id,displayName:null,divineId:null}
 }
 function geometry(c,detail=true){
  const [steel,edge,ink,gold,light]=palettes[c.pal],pos=[],rgb=[],shine=[];
  const shade=(col,m)=>col.map(k=>k*m), bronze=shade(gold,.62),deep=shade(steel,.53);
  function point(p,col){
   pos.push(...p);rgb.push(...col);shine.push(col===light?1:0)
  }
  function triangle(a,b,c,col){
   // Pointed ends collapse adjacent vertices. Omit zero-area triangles from both LODs.
   const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],i=c[0]-a[0],j=c[1]-a[1],k=c[2]-a[2];
   if((v*k-w*j)**2+(w*i-u*k)**2+(u*j-v*i)**2<1e-18)return;
   point(a,col);point(b,col);point(c,col)
  }
  function quad(a,b,d,e,col){triangle(a,b,d,col);triangle(a,d,e,col)}
  // A bevelled strip swept along a polyline, closed on the back as well as the face.
  // Each station defines (x,z,half-width,half-depth). Shared end tangents keep rings seamless.
  function strip(rows,style=0,y=0,loop=false){
   const bevel=detail&&style===0;
   const colors=[
    bevel?[edge,steel,deep,light,deep,steel,edge]:[edge,steel,steel,edge],
    [gold,bronze,bronze,gold],[gold,steel,steel,gold],[edge,light,light,edge],
    [bronze,ink,ink,bronze],[steel,deep,deep,steel],[edge,steel,steel,edge],
    [gold,ink,ink,gold],[gold,gold,bronze,gold]
   ][style];
   const section=bevel?[[-1,0],[-.72,.68],[-.23,1],[-.055,.82],[.055,.82],[.23,1],[.72,.68],[1,0]]:
     [[-1,0],[-.64,.76],[0,1],[.64,.76],[1,0]];
   const rings=rows.map(([x,z,w,h],i)=>{
    const a=rows[i===0?(loop?rows.length-1:0):i-1],b=rows[i===rows.length-1?(loop?0:i):i+1];
    const dx=b[0]-a[0],dz=b[1]-a[1],r=w/(Math.hypot(dx,dz)||1);
    return [1,-1].map(sign=>section.map(([u,v])=>[x-u*dz*r,y+sign*v*h,z+u*dx*r]))
   });
   for(let i=0;i<rings.length-(loop?0:1);i++){
    const a=rings[i],b=rings[(i+1)%rings.length];
    for(let j=0;j<colors.length;j++){
     quad(a[0][j],a[0][j+1],b[0][j+1],b[0][j],colors[j]);
     quad(a[1][j+1],a[1][j],b[1][j],b[1][j+1],colors[j])
    }
   }
   if(!loop)for(let j=0;j<colors.length;j++){
    const a=rings[0],b=rings.at(-1);
    quad(a[0][j],a[1][j],a[1][j+1],a[0][j+1],colors[j]);
    quad(b[0][j+1],b[1][j+1],b[1][j],b[0][j],colors[j])
   }
  }
  function ring(x,z,rx,rz,w,style=1,y=0,turn=0){
   const n=detail?40:14;
   strip(Array.from({length:n},(_,i)=>{
    const a=i*Math.PI*2/n,u=rx*Math.cos(a),v=rz*Math.sin(a);
    return [x+u*Math.cos(turn)-v*Math.sin(turn),z+u*Math.sin(turn)+v*Math.cos(turn),w,w*.92]
   }),style,y,true)
  }
  function lozenge(x,z,l,w,h,style=3,y=0){strip([[x-l,z,0,0],[x,z,w,h],[x+l,z,0,0]],style,y)}
  function blade(rows,style=0){
   strip(rows.map(([u,z,w,h=.042])=>[-.44+u*1.73*c.length,z*c.width,w*c.width,w?h:0]),style)
  }
  function pair(rows,style=0){for(const s of [-1,1])blade(rows.map(([u,z,...wh])=>[u,z*s,...wh]),style)}
  switch(c.form){
   case 0:blade([[0,0,.125],[.19,0,.091],[.81,0,.073],[1,0,0]]);break;
   case 1:blade([[0,0,.115],[.24,0,.085],[.57,0,.175],[.74,0,.184],[.89,0,.107],[1,0,0]]);break;
   case 2:pair([[0,.045,.082],[.22,.112,.074],[.6,.127,.066],[.85,.087,.04],[1,.048,0]]);break;
   case 3:blade([[0,0,.114],[.11,0,.204,.063],[.74,0,.196,.056],[.75,0,.154],[.88,0,.15],[1,0,0]]);
    pair([[.025,.106,0],[.14,.22,.04],[.32,.194,0]],1);break;
   case 4:blade([[0,0,.113],[.27,-.046,.104],[.32,.086,.137],[.55,-.048,.073],[.58,.048,.106],[.78,-.037,.058],[1,.038,0]]);
    pair([[.015,.02,.04],[.14,.113,.052],[.26,.173,0]],2);break;
   case 5:blade([[0,0,.09],[.23,.055,.11],[.46,.053,.08],[.67,-.008,.112],[.81,-.052,.122],[.94,-.066,.064],[1,-.04,0]]);break;
   case 6:blade([[0,0,.109],[.14,0,.108],[.24,0,.055],[.85,0,.033],[1,0,0]]);
    pair([[0,.07,.05],[.08,.131,.036],[.26,.062,0]],1);break;
   case 7:blade(Array.from({length:detail?33:16},(_,i)=>{
    const t=i/(detail?32:15);return [t,.065*Math.sin(t*15)*(1-.43*t),.12*(1-t**3)]}));break;
   case 8:pair([[0,.025,.07],[.22,.133,.06],[.49,.142,.052],[.73,.035,.043],[.78,0,0]]);
    blade([[.66,0,0],[.8,0,.115],[1,0,0]]);blade([[.23,0,0],[.37,0,.044],[.59,0,0]],3);break;
   case 9:blade([[0,0,.11],[.22,.034,.114],[.46,.035,.125],[.68,-.017,.142],[.83,-.092,.13],[.94,-.182,.07],[1,-.28,0]]);
    blade([[0,-.076,.02],[.25,-.079,.026],[.52,-.105,0]],1);break;
   case 10:blade([[0,0,.118],[.16,0,.061],[.57,0,.054],[.73,0,.17],[.82,0,.11],[1,0,0]]);
    pair([[.53,.04,0],[.68,.155,.024],[.76,.19,0]],1);break;
   case 11:blade([[0,0,.13],[.52,0,.126],[.84,0,.097],[1,0,0]]);
    for(let j=0;j<4;j++)pair([[.045+j*.148,.184-j*.008,0],[.11+j*.148,.126-j*.006,.048],[.22+j*.148,.094,0]],6);break;
   case 12:blade([[0,0,.154],[.36,0,.087],[.74,0,.182],[1,0,0]]);
    for(let j=0;j<3;j++)pair([[.07+.105*j,.13,0],[.21+j*.127,.207,.047],[.54+.123*j,.215-j*.024,0]],j===1?3:1);
    ring(.76,0,.252,.251,.014,1);break;
   case 13:pair([[0,.052,.114],[.17,.186,.084],[.38,.208,.057],[.64,.127,0]]);
    pair([[.45,.273,0],[.67,.16,.065],[.92,.062,0]],6);
    for(let j=0;j<3;j++)blade([[.14+j*.193,0,0],[.215+j*.193,0,.06-j*.01],[.29+j*.193,0,0]],3);
    blade([[.692,0,0],[.815,0,.068],[1,0,0]]);break
  }
  // Wings are drawn from the socket outwards. Their open areas are real through-holes.
  for(const s of [-1,1]){
   const wing=(rows,style=2,y=0)=>strip(rows.map(([x,z,w,h=.054])=>[x-.46,s*z,w,w?h:0]),style,y);
   switch(c.guard){
    case 0:case 12:
     for(let j=0;j<(c.guard===12?5:3);j++)
      wing([[-.026,.043,.065],[.014+j*.072,.2-j*.019,.058],[.07+j*.124,.46-j*.05,0]],j%2?1:2);
     break;
    case 1:
     wing([[0,0,.08],[-.071,.21,.074],[-.22,.38,0]]);
     for(let j=0;j<3;j++)wing([[-.03,.13,.031],[-.125+j*.122,.24,.045],[-.32+j*.21,.43-j*.025,0]],j===1?1:6);break;
    case 2:case 13:
     wing([[-.037,.013,.09],[-.044,.196,.078],[.055,.35,.067],[.186,.39,.042],[.35,.357,0]]);
     wing([[0,.036,.043],[.084,.21,.04],[.246,.296,0]],1);
     if(c.guard===13){wing([[-.1,0,.042],[-.185,.25,.056],[-.103,.478,.034],[.089,.57,0]],6);
      lozenge(-.33,s*.515,.075,.035,.036)}
     break;
    case 3:
     wing([[0,0,.092],[0,.32,.092],[-.054,.374,.04]],7);
     wing([[-.13,.327,0],[.014,.322,.076],[.194,.272,0]],1);break;
    case 4:wing([[-.035,.02,.09],[.11,.195,.079],[.004,.274,.051],[.223,.43,0]]);
     wing([[-.032,.027,.04],[-.138,.22,.039],[-.18,.355,0]],1);break;
    case 5:for(let j=0;j<3;j++)wing([[0,0,.05],[(j-1)*.127,.166,.075],[(j-1)*.233,.366-Math.abs(j-1)*.08,0]],j===1?2:6);break;
    case 6:ring(-.47,0,.156,.334,.017,1,.028*s,s*.41);
     wing([[0,.025,.042],[.012,.31,.06],[.009,.445,0]],6);break;
    case 7:wing([[0,0,.082],[-.08,.169,.063],[.017,.218,.055],[.117,.306,.047],[.061,.411,0]]);
     wing([[-.007,.147,.026],[-.135,.241,.054],[-.211,.376,0]],1);break;
    case 8:ring(-.448,s*.199,.151,.157,.045,2);
     lozenge(-.46,s*.235,.092,.047,.045);break;
    case 9:wing([[-.02,0,.119],[-.089,.123,.084],[-.354,.28,0]]);
     wing([[-.045,.1,.044],[.062,.216,.048],[.206,.25,0]],1);break;
    case 10:wing([[0,0,.061],[0,.196,.034],[0,.329,.071],[0,.443,0]]);
     wing([[0,.076,.045],[.117,.216,.052],[.26,.173,0]],1);break;
    case 11:wing([[0,0,.088],[0,.324,.043],[.11,.42,0]],7);
     for(let j=0;j<2;j++)wing([[0,.12+.142*j,.063],[.1,.131+.142*j,.048],[.237-.096*j,.13+.142*j,0]]);break
   }
   if(detail||c.group===3){
    // Socket stones stand proud of the metal.
    lozenge(-.474,0,.205,.125,.043,1,s*.098);
    lozenge(-.46,0,.129,.082,.058,3,s*.133);
    if(c.group===1)lozenge(-.427,s*.41,.068,.029,.029);
   }
  }
  if(c.group===1||c.group===3)ring(-.46,0,.274,.28,.016,1,0);
  if(c.group===3){
   ring(-.46,0,.41,.41,.013,3);
   for(let j=0;j<6;j++){const a=j*Math.PI/3;lozenge(-.46+.411*Math.cos(a),.411*Math.sin(a),.055,.03,.035,1)}
  }
  // Handle, collars, binding and finial
  strip([[-1,0,.061,.063],[-.8,0,.049,.051],[-.555,0,.071,.07]],4);
  for(const x of [-.992,-.592])strip([[x-.039,0,.062,.061],[x,0,.084,.079],[x+.036,0,.07,.067]],1);
  if(detail)for(let j=0;j<8;j++){
   const x=-.932+j*.042,w=.055+Math.abs(j-3.2)*.003;
   strip([[x-.014,0,w-.007,w-.007],[x,0,w,w],[x+.014,0,w-.007,w-.007]],j%3===0?1:5)
  }
  lozenge(-.467,0,.222,.159,.113,2);
  if(!detail)for(const s of [-1,1])lozenge(-.45,0,.14,.093,.062,3,s*.092);
  switch(c.cap){
   case 0:ring(-1.084,0,.089,.091,.025);break;
   case 1:lozenge(-1.087,0,.158,.086,.077,2);break;
   case 2:for(const s of [-1,1])strip([[-.98,0,.04,.04],[-1.084,s*.051,.045,.045],[-1.195,s*.068,0,0]],2);
     lozenge(-1.115,0,.068,.033,.033);break;
   case 3:strip([[-1.136,0,.084,.069],[-1.102,0,.118,.093],[-1.011,0,.073,.066]],7);break;
   case 4:lozenge(-1.038,0,.078,.105,.084,1);lozenge(-1.144,0,.097,.042,.046);break
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('luster',new T.Float32BufferAttribute(shine,1));
  g.computeVertexNormals();g.computeBoundingBox();return g
 }
 function mesh(c,detail=false){
  const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,uniforms:{finish:{value:0}},
   vertexShader:`attribute float luster;
    varying vec3 tone,n,p;varying float glow;
    void main(){
     tone=color;glow=luster;n=normalMatrix*normal;p=position;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`uniform int finish; varying vec3 tone,n,p;varying float glow;
    void main(){
     vec3 N=normalize(n);if(N.z<0.)N=-N;
     float d=dot(N,normalize(vec3(-.45,.69,.73)));
     float shine=pow(max(0.,dot(N,normalize(vec3(-.17,.5,.83)))),19.);
     float line=pow(.5+.5*cos(p.x*10.+N.y*5.+p.z*3.),8.);
     vec3 col=tone*(.76+.32*d+.12*line)+vec3(.91,.97,1.)*(shine*.32+line*.15);
     col=mix(col,tone*1.14+.075,glow);
     if(finish==1)col=vec3(.56,.59,.63)*(.81+.45*d)+.13*shine;
     if(finish==2)col=vec3(.94,.92,.84);
     gl_FragColor=vec4(col,1.);
    }`
  });
  const m=new T.Mesh(geometry(c,detail),mat);m.name=c.id+' '+c.title;m.userData.own=true;return m
 }
 return {catalog,byId,defaults,normalize,appearance,mesh,geometry,sources}
}
const swordForge=createBladeForge(T);


// Shared by the offline study and the sword cultivator's loadout.
let bladeRoom;
function bladeCaseVisible(){return !!bladeRoom?.box.open}
function openBladeCase(){
 if(hero!=='ling')return;
 showBladeRoom(profile().sect.bladeOrder,order=>{
  profile().sect.bladeOrder=order;saveStudy();
  return typeof trialData!=='undefined'?'试剑场本次有效':canSave?'已存入凌霄的本机存档':'本机存储不可用，仅本次有效'
 })
}
function showBladeRoom(initialOrder,save){
 if(!bladeRoom)bladeRoom=makeBladeRoom();
 bladeRoom.open(initialOrder,save)
}
function makeBladeRoom(){
 const forge=swordForge,book=forge.catalog,box=document.createElement('dialog');
 box.id='bladeCase';box.setAttribute('aria-label','凌霄的飞剑剑匣');document.body.append(box);
 const ticks=Array.from({length:120},(_,i)=>'<path d="M0 -292v'+(i%10===0?17:i%5===0?10:4)+'" transform="rotate('+i*3+')"/>').join('');
 const seal=Array.from({length:8},(_,i)=>'<path d="M0 -244 l8 -16 -8 -15 -8 15Z M-20 -259h12m16 0h12" transform="rotate('+i*45+')"/>').join('');
 box.innerHTML=`<div class="bc-frame">
  <div class="bc-head"><div class="bc-mark">归<br>潮</div><div class="bc-logo">飞剑剑匣</div><div class="bc-tag">凌霄　 /　 器谱四十二式</div>
   <button data-act="leave"></button></div>
  <div class="bc-work">
  <div class="bc-view">
   <svg class="bc-disc" viewBox="-305 -305 610 610" fill="none" stroke="currentColor" stroke-width="1">
    <circle r="300"/><circle r="294"/><circle r="259" stroke-dasharray="3 12"/><circle r="223"/><circle r="218" stroke-dasharray="90 12 1 12"/>
    <g>${ticks}${seal}</g>
    <g opacity=".5"><path d="M0 -194 194 0 0 194 -194 0Z M137 -137v274h-274v-274Z"/><circle r="137"/></g>
   </svg>
   <div class="bc-model"></div>
   <div class="bc-caption"><div data-info="num"></div><div data-info="title"></div><div data-info="type"></div></div>
   <div class="bc-tools"><button data-act="turn">自转</button><button data-act="front">正视</button><button data-act="side">斜视</button><button data-act="finish">灰模</button><button data-act="outline">剪影</button></div>
   <div class="bc-tip">拖动旋转　·　滚轮缩放　·　← → 切换剑式</div>
  </div>
  <div class="bc-side">
   <div class="bc-nav"></div><div class="bc-grid"></div>
   <div class="bc-pager"><button data-act="prev" aria-label="上一页">‹</button><span></span><button data-act="next" aria-label="下一页">›</button></div>
  </div></div>
  <div class="bc-foot"><div class="bc-footnote"><b></b><div data-info="note"></div></div>
   <div class="bc-edit"><select aria-label="要调整的剑位"></select><button class="bc-main" data-act="swap">调至此位</button><button data-act="reset">恢复默认</button></div>
  </div>
  </div>`;
 const get=q=>box.querySelector(q),btn=k=>get('[data-act="'+k+'"]'),info=k=>get('[data-info="'+k+'"]');
 const stage=get('.bc-model'),select=get('select'),grid=get('.bc-grid'),nav=get('.bc-nav');
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,15);
 renderer.setClearColor(0x000000,0);stage.append(renderer.domElement);
 camera.position.set(0,5,0);camera.up.set(0,0,-1);camera.lookAt(0,0,0);
 let current,order,saver,mesh,group,page,raf,stamp,drag,auto=false,finish=0,twist=.19,tilt=.38,zoom=1,dirty=true;
 const pages=forge.sources.map((_,i)=>book.filter(c=>c.group===i)),thumbs=new Map();
 function free(){
  if(!mesh)return;
  scene.remove(mesh);mesh.material.dispose();mesh.geometry.dispose();mesh=null
 }
 function view(w,h,span){
  renderer.setSize(w,h,false);const a=h/w;
  Object.assign(camera,{left:-span/2,right:span/2,top:a*span/2,bottom:-a*span/2});camera.updateProjectionMatrix()
 }
 function draw(){
  if(!mesh)return;
  const d=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(stage.clientWidth*d)),h=Math.max(1,Math.round(stage.clientHeight*d));
  const span=Math.max(3.07,2.01*w/h)/zoom;
  if(dirty){view(w,h,span);dirty=false}
  mesh.rotation.set(twist,tilt,0,'YXZ');mesh.material.uniforms.finish.value=finish;
  renderer.render(scene,camera)
 }
 function step(now){
  if(!box.open)return;
  if(auto){twist+=Math.min(.05,(now-stamp)/1000)*.64;draw()}
  stamp=now;raf=requestAnimationFrame(step)
 }
 // Use the same model and camera at each scale, without creating extra WebGL contexts.
 function thumbnail(c){
  if(!thumbs.has(c.id)){
   free();view(320,128,2.98);mesh=forge.mesh(c,true);scene.add(mesh);
   mesh.rotation.set(.1,.194,0,'YXZ');renderer.render(scene,camera);
   thumbs.set(c.id,renderer.domElement.toDataURL());free();dirty=true
  }
  return thumbs.get(c.id)
 }
 function describe(status){
  const slot=order.indexOf(current.id),show=slot!==-1;
  get('.bc-edit').hidden=!show;
  const labels=['当前第 '+(slot+1)+' 剑位','阵法借剑','剑令与御剑','神剑原型 · 仅供鉴赏'];
  const notes=['按获得飞剑的顺序出场。调位只交换外观。', '阵法生效时借来，阵力消退后自动归还。',
   +current.number<=2?'剑令召来的双剑，剑令结束后归还。':+current.number===3?'剑令收势后悬于目标上方。':'御剑追击的临时飞剑，随穿刺来去。',
   '预留独立命名和神剑能力，当前无法装备。'];
  get('.bc-footnote b').textContent=labels[group]+'　·　'+current.title;
  info('note').textContent=status||notes[group];
  if(show){
   const v=select.selectedIndex;
   select.replaceChildren(...order.map((id,i)=>new Option('第 '+String(i+1).padStart(2,'0')+' 位　'+forge.byId.get(id).title,i)));
   select.selectedIndex=Math.max(0,v);btn('swap').disabled=slot===select.selectedIndex
  }
 }
 function choose(c){
  free();current=c;group=c.group;page=Math.floor(pages[group].indexOf(c)/8);
  const count=Math.ceil(pages[group].length/8);
  [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',group===i));
  get('.bc-pager span').textContent=(page+1)+'　/　'+count;
  btn('prev').disabled=btn('next').disabled=count===1;
  grid.replaceChildren();
  for(const v of pages[group].slice(page*8,page*8+8)){
   const b=document.createElement('button');b.dataset.skin=v.id;b.setAttribute('aria-pressed',c===v);
   const label=v.group===0?String(order.indexOf(v.id)+1).padStart(2,'0'):v.number;
   b.innerHTML='<img alt=""><span><i>'+label+'</i>'+v.title+'</span>';
   b.querySelector('img').src=thumbnail(v);b.onclick=()=>choose(v);grid.append(b)
  }
  mesh=forge.mesh(c,true);scene.add(mesh);dirty=true;
  info('num').textContent=forge.sources[group]+'　/　'+c.number;
  info('title').textContent=c.title;info('type').textContent=c.type;
  describe();draw()
 }
 for(const [i,name] of ['常驻','阵法','剑令','神剑'].entries()){
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(pages[i][0]);nav.append(b)
 }
 function apply(result){
  order=forge.normalize(result);
  const status=saver?saver(order.slice()):'顺序已调整，进入试剑场即可体验。';
  choose(current);describe(status)
 }
 select.onchange=()=>describe();
 btn('swap').onclick=()=>{
  const i=order.indexOf(current.id),j=select.selectedIndex;
  [order[i],order[j]]=[order[j],order[i]];apply(order)
 };
 btn('reset').onclick=()=>apply(forge.defaults);
 function scrollByPage(dir){
  const n=Math.ceil(pages[group].length/8);choose(pages[group][((page+dir+n)%n)*8])
 }
 btn('next').onclick=()=>scrollByPage(1);btn('prev').onclick=()=>scrollByPage(-1);
 function turn(value){auto=value;btn('turn').setAttribute('aria-pressed',auto)}
 function angle(a,b){turn(false);twist=a;tilt=b;zoom=1;dirty=true;draw()}
 btn('turn').onclick=()=>turn(!auto);
 btn('front').onclick=()=>angle(0,0);btn('side').onclick=()=>angle(.89,.34);
 function mode(n){
  finish=finish===n?0:n;btn('finish').setAttribute('aria-pressed',finish===1);
  btn('outline').setAttribute('aria-pressed',finish===2);draw()
 }
 btn('finish').onclick=()=>mode(1);btn('outline').onclick=()=>mode(2);
 stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);turn(false);drag=[e.clientX,e.clientY,twist,tilt]};
 stage.onpointermove=e=>{
  if(!drag)return;
  twist=drag[2]+(e.clientY-drag[1])*.012;tilt=drag[3]+(e.clientX-drag[0])*.007;draw()
 };
 stage.onlostpointercapture=()=>{drag=null};
 stage.onwheel=e=>{e.preventDefault();zoom=Math.max(.6,Math.min(2.6,zoom*Math.exp(-e.deltaY*.001)));dirty=true;draw()};
 box.onkeydown=e=>{
  if(e.target===select)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();const list=pages[group];choose(list[(list.indexOf(current)+(e.key==='ArrowRight'?1:-1)+list.length)%list.length])
  }
 };
 box.oncancel=e=>{if(!saver)e.preventDefault()};
 box.onclose=()=>{cancelAnimationFrame(raf);free();turn(false);drag=null};
 new ResizeObserver(()=>{if(box.open){dirty=true;draw()}}).observe(stage);
 return {box,open(initial,save){
  saver=save;order=forge.normalize(initial);
  btn('leave').textContent=saver?'返回　×':'前往试剑场　↗';
  btn('leave').onclick=()=>{if(saver)box.close();else location.href='试剑场.html#case='+order.join(',')};
  box.showModal();select.selectedIndex=0;angle(.18,.38);mode(0);
  choose(forge.byId.get(order[0]));stamp=performance.now();raf=requestAnimationFrame(step)
 }}
}

// Ling's world-space sword effects. All clocks use simulation time. No calls to the combat RNG.
const swordFX=(()=>{
 const sea=0x37f0e5,pearl=0xb3fff4,amber=0xffc361,snow=0x77caff,leaf=0x69ffc1,violet=0xaf8aff;
 const elements=[sea,snow,0xff8745,0xcd96ff];
 const ground=(x,z)=>player?.fnd?mountain.stand(x,z):0;
 const at=(o,h=0)=>vec(o.x,ground(o.x,o.z)+h,o.z);
 const noise=n=>{const v=sin(n*126.7+373.1)*43758.54;return v-floor(v)};
 const bell=t=>pow(max(0,sin(PI*clamp(t))),.68);
 const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
 const memory=[],strokes=[],tracks=new Map(),ghosts=[];
 let refused=0,serial=0;
 // Indexed ribbon batch. Two vertices per section define a rolled, asymmetric cross section.
 const limit=48000,vert=new Float32Array(limit*10),indices=new Uint16Array(limit*3);
 const geo=new T.BufferGeometry(),data=new T.InterleavedBuffer(vert,10).setUsage(T.DynamicDrawUsage);
 const bind=(name,count,offset)=>geo.setAttribute(name,new T.InterleavedBufferAttribute(data,count,offset));
 bind('position',3,0);bind('uv',2,3);bind('tint',4,5);bind('style',1,9);
 const index=new T.BufferAttribute(indices,1).setUsage(T.DynamicDrawUsage);geo.setIndex(index);
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,toneMapped:false,
  blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  uniforms:{clockFX:{value:0}},
  vertexShader:`
   attribute vec4 tint; attribute float style;
   varying vec2 q; varying vec4 ink; varying float mode;
   void main(){q=uv;ink=tint;mode=style;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
   uniform float clockFX;
   varying vec2 q; varying vec4 ink; varying float mode;
   float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float grain(vec2 p){
    vec2 cell=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(cell),hash(cell+vec2(1,0)),f.x),mix(hash(cell+vec2(0,1)),hash(cell+1.),f.x),f.y);
   }
   void main(){
    float u=q.x,v=q.y,t=clockFX,w=ink.a;
    vec3 hue=ink.rgb,light=vec3(0.);float a=0.;
    if(mode<.5){
     // Polished crest, transparent blue-green body, torn current and an independent lip.
     float z=v-.21,dist=abs(z),across=max(z,0.)*1.27;
     float slip=grain(vec2(7.*u-3.*t,10.*across+t));
     float hair=grain(vec2(12.*u-3.*t,68.*across+2.*slip));
     float edge=exp(-39.*dist),bloom=exp(-10.*dist);
     float flow=(.15+1.08*hair)*smoothstep(-.02,.045,z)*(1.-smoothstep(.04,.72+.31*slip,across));
     float filigree=1.-smoothstep(.002,.021,abs(z-.112-.026*slip));
     vec3 base=mix(hue*.31,hue,clamp(.88-across*1.7,0.,1.));
     light=base*flow*1.12+hue*(.46*bloom+.32*filigree)+vec3(1.,.996,.94)*edge*1.38;
     a=min(.98,flow*.98+edge*.96+.13*bloom+.22*filigree);
    }else if(mode<1.5){
     float d=abs(v*2.-1.),e=exp(-d*6.6);
     light=(hue*(.25*(1.-d)+.83*e)+vec3(.9,.97,1.)*e*e*.83);
     a=e*.73;
    }else if(mode<2.5){
     // Broad, low contrast mist. The two octaves advect at different rates.
     vec2 b=2.*q-1.;float radius=length(b);
     float n=grain(b*3.1+vec2(t,-.7*t));
     n=.67*n+.33*grain(b*8.-vec2(t,2.*n));
     a=pow(max(0.,1.-radius),1.8)*(.12+.88*n);
     light=hue*a;
    }else if(mode<3.5){
     vec2 p=abs(2.*q-1.);float d=length(p);
     a=max(0.,1.-d);float k=pow(a,3.);
     light=hue*(.35*k+.78*exp(-d*7.))+vec3(1.)*pow(a,16.);
     a=k*.39;
    }else if(mode<4.5){
     float d=abs(v*2.-1.);
     a=1.-smoothstep(.48,1.,d);
     light=hue*a;
    }else if(mode<5.5){
     float d=abs(v*2.-1.),facet=mix(.16,1.,step(.5,v));
     a=1.-smoothstep(.88,1.,d);
     light=mix(hue*facet,vec3(1.),pow(d,8.)*.88)*a+hue*exp(-d*26.)*.45;
    }else if(mode<6.5){
     // A translucent, torn silk wake. The rim advects faster than the dark spine.
     float n=grain(vec2(6.*u-4.5*t,4.*v+1.6*t));
     float x=2.*v-1.+.21*(n-.5);
     float fil=grain(vec2(14.*u-9.*t,x*34.+n*3.));
     float lace=grain(vec2(10.*u-5.*t,x*9.+n));
     float d=abs(x),lip=exp(-60.*abs(x-.14-.11*n));
     float feather=1.-smoothstep(.32+.20*lace,.63+.40*fil,d);
     float body=feather*(.25+.65*fil)*(.4+.6*lace);
     float hot=exp(-12.*d);
     vec3 blue=mix(hue*.14,hue,smoothstep(-.45,.35,x));
     light=blue*body+hue*(.17*feather+.65*hot)+vec3(.93,1.,.98)*(.89*hot*hot+.54*lip);
     a=.54*body+.33*feather+.37*hot+.17*lip;
    }else if(mode<7.5){
     // Rising tongues. Scrolling in local height keeps each flame attached to its own foot.
     float n=grain(vec2(v*3.+u*2.,u*4.-t*5.));
     float e=grain(vec2(v*9.-3.*n,u*8.-8.*t));
     float x=abs(2.*v-1.+(.23+.6*u)*(n-.5));
     float heat=clamp((1.-x)*1.48-u+.65*(e-.52)+.35*(n-.5),0.,1.);
     a=smoothstep(.16,.65,heat)*(1.-smoothstep(.76,1.,u));
     light=mix(hue*.85,vec3(1.,.83,.27),heat*heat)*a+vec3(.52,.34,.12)*pow(heat,6.)*a;
    }else if(mode<8.5){
     // Sumi-e ground contact and an illuminated ridge. No depth writes.
     float x=abs(2.*v-1.),g=grain(vec2(u*12.,v*4.));
     a=(1.-smoothstep(.12,.6+.4*g,x))*(.43+.5*g);
     light=hue*a*(.4+.6*g);
    }else{
     vec2 d=2.*q-1.;
     a=1.-smoothstep(.04,.93,length(d)+.14*grain(d*6.));light=hue*a;
    }
    gl_FragColor=vec4(light*w,min(.99,a*w));
   }`
 });
 const meshFX=new T.Mesh(geo,mat);meshFX.name='Ling / sword ribbons';meshFX.frustumCulled=false;
 meshFX.renderOrder=6;meshFX.visible=false;scene.add(meshFX);
 let count=0,used=0,first=0,red=0,green=0,blue=0,style=0,alpha=1,skipped=0;
 function strip(col,power,kind=1){
  first=count;red=(col>>16)/255;green=(col>>8&255)/255;blue=(col&255)/255;alpha=power;style=kind
 }
 function put(x,y,z,u,v,w){
  const j=10*count++;vert[j]=x;vert[j+1]=y;vert[j+2]=z;vert[j+3]=u;vert[j+4]=v;
  vert[j+5]=red;vert[j+6]=green;vert[j+7]=blue;vert[j+8]=alpha*w;vert[j+9]=style
 }
 function knot(x,y,z,dx,dy,dz,u,w=1){
  if(count+2>limit){skipped++;return}
  const n=count;
  if(n>first){
   indices[used++]=n-2;indices[used++]=n-1;indices[used++]=n;
   indices[used++]=n;indices[used++]=n-1;indices[used++]=n+1
  }
  put(x-dx,y-dy,z-dz,u,0,w);put(x+dx,y+dy,z+dz,u,1,w)
 }
 function streak(a,b,width,col,power,kind=1,point=false){
  if(width<.0001||power<=.001)return;
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
  let x=.56*dy-.83*dz,y=-.56*dx,z=.83*dx;
  const m=width/(hypot(x,y,z)||1);x*=m;y*=m;z*=m;
  strip(col,power,kind);
  knot(a.x,a.y,a.z,x*.14,y*.14,z*.14,0,.28);
  knot(a.x+.43*dx,a.y+.43*dy,a.z+.43*dz,x,y,z,.43,1);
  knot(b.x,b.y,b.z,x*.04,y*.04,z*.04,1,point?.85:.15)
 }
 function spot(o,r,col,power,kind=3,aspect=1){
  if(r<.005||power<.002)return;
  strip(col,power,kind);
  knot(o.x-r,o.y,o.z,0,.56*r*aspect,-.83*r*aspect,0);
  knot(o.x+r,o.y,o.z,0,.56*r*aspect,-.83*r*aspect,1)
 }
 function star(o,r,col,power=1,ang=.12){
  spot(o,r*1.4,col,.92*power);
  for(let i=0;i<2;i++){
   const a=ang+i*PI/2,k=r*(i?.6:1);
   const x=k*cos(a),y=.56*k*sin(a),z=-.83*k*sin(a);
   streak(vec(o.x-x,o.y-y,o.z-z),vec(o.x+x,o.y+y,o.z+z),.082*k+.026,col,1.3*power)
  }
 }
 function circle(o,r,col,w=.043,power=.86,phase=0,arc=tau,slope=0,kind=1){
  const n=clamp(Math.ceil(r*arc*4),16,128);
  strip(col,power,kind);
  for(let i=0;i<=n;i++){
   const u=i/n,a=phase+u*arc,x=cos(a),z=sin(a);
   const k=arc===tau?1:bell(u);
   knot(o.x+r*x,o.y+slope*sin(a-phase),o.z+r*z,w*x*k,0,w*z*k,u,k)
  }
 }
 function emit(duration,fn,delay=0){
  if(memory.length>=230){refused++;return}
  memory.push({start:time+delay,life:duration,fn})
 }
 function spray(o,col,number,spread=1,carry=0,axis=0){
  const index=++serial*51;
  emit(.59,(t,f)=>{
   for(let j=0;j<number;j++){
    const i=index+j*7,seed=noise(i),age=t-.024*noise(i+1),life=.19+.37*noise(i+2);
    if(age<0||age>=life)continue;
    const a=tau*seed,v=spread*(1.5+noise(i+3)*5.2),lift=1.3+noise(i+4)*4.3;
    const x=cos(a)*v+carry*cos(axis),z=sin(a)*v+carry*sin(axis);
    const vel=lift-14*age,l=.016+.046*noise(i+5);
    const p=vec(o.x+x*age,o.y+lift*age-7*age*age,o.z+z*age);
    streak(vec(p.x-x*l,p.y-vel*l,p.z-z*l),p,.018+.043*seed,j%4?col:0xffecc2,(1-age/life)*1.16,1,true);
    if(j%5===0)spot(p,.17,col,.61*(1-age/life))
   }
  })
 }
 // One moving axis. Each section keeps the tangent at release, with a delayed wider veil.
 function mist(o,a,col,delay,size=1){
  const phase=++serial;
  emit(.58,(t,u)=>{
   const l=.96*t+.08*sin(phase+t*8),p=vec(o.x+l*cos(a),o.y+t*.57,o.z+l*sin(a));
   spot(p,size*(.19+.81*u),col,.42*pow(1-u,1.5),2,.65);
   if(t>.076)spot(p,size*(.45+1.32*u),col,.18*bell((t-.076)/.51),2,.84)
  },delay)
 }
 function cut(o,a,inner,r,arc,role='echo'){
  const manual=role==='hand'||role==='thrust',ring=arc>6,reverse=manual?!player.t.wide&&!player.t.long&&player.sword.swings%2:serial%2;
  // Editor axes use -sin(azimuth) for blade Z. The first stroke travels from +Z to -Z.
  const sign=(reverse?-1:1)*(manual?-1:1),col=inner>0||manual&&(reverse||player.t.wide)?amber:ring?pearl:manual?sea:0x80cfff;
  const power=manual?1.04:ring?.77:inner>0?.8:.65,base=at(o,ring?.42:.91),id=++serial;
  const sweepTime=ring?.143:manual?min(.45,player.cd)*(player.t.wide?.45:.46):.099;
  const reach=min(1.92,r*.57)*(manual?1:.76);
  if(manual)strokes.length=0;
  const thrust=role==='thrust';
  const sample=(u,t)=>{
   const age=t-u*sweepTime,angle=a+sign*(u-.5)*arc;
   const rad=r*(.88+.12*bell(u))-.13+.12*sin(5*u+id)*bell(u)+.15*age;
   const bank=(manual?.58:.38)*sin(u*4.7+id);
   const x=cos(angle),z=sin(angle);
   return {x:o.x+rad*x,y:base.y+(ring?.34*sin(angle*2):sign*(u-.5)*.89+.18*bell(u))+.25*age,z:o.z+rad*z,dx:x*cos(bank),dy:sin(bank),dz:z*cos(bank),age,angle}
  };
  emit(sweepTime+.247,(t,f)=>{
   const front=min(1,t/sweepTime+.005);
   for(let layer=0;layer<3;layer++){
    strip(layer===1?0xe4fffb:col,power*(thrust?.34:1)*[1,.82,.44][layer],layer?1:0);
    const n=ring?84:52;
    for(let i=0;i<=n;i++){
     const u=front*i/n,v=sample(u,t);
     const e=bell(u)*(.5+.58*u),k=ease((.236-v.age)/.206);
     const w=reach*e*(.66+.34*k);
     const d=layer===0?w*.35:layer===1?-.025:w*(.64+.12*sin(u*10+f*3));
     const half=layer===0?w*.6:layer===1?.105*e:.045*e;
     knot(v.x-v.dx*d,v.y-v.dy*d,v.z-v.dz*d,-v.dx*half,-v.dy*half,-v.dz*half,u,k*min(1,e*2+.08))
    }
   }
   if(t<sweepTime+.055)star(sample(front,t),manual?.52:.33,col,power*ease((sweepTime+.055-t)/.055),a+.32);
   if(thrust){
    const extension=.27+.73*ease(t/(sweepTime*.56));
    const q=vec(base.x+r*extension*cos(a),base.y+.61,base.z+r*extension*sin(a));
    const from=vec(base.x,base.y+.58,base.z);
    streak(from,q,.34,sea,kick(f),6,true);streak(from,q,.113,pearl,kick(f),1,true);
    for(const side of [-1,1]){
     const back=offsetXZ(q,a+PI+side*.39,.91);
     streak(vec(back.x,q.y+.08,back.z),q,.058,amber,kick(f),5,true)
    }
    star(q,.69,amber,kick(f),a)
   }
   if(manual||ring){
    const p=vec(base.x,base.y-.77,base.z);
    circle(p,r*.94,col,.23,.24*(1-f),a-arc*.5,arc)
   }
  });
  for(let i=0;i<(manual?7:4);i++){
   const u=.09+.8*i/(manual?6:3),v=sample(u,u*sweepTime);
   const tangent=v.angle+sign*PI/2;
   mist(v,tangent,col,u*sweepTime,manual?.86:.56);
   emit(.31,(t,f)=>{
    const p=vec(v.x+cos(tangent)*t*3,v.y+t*(.4+noise(i+id)),v.z+sin(tangent)*t*3);
    streak(v,p,.032,i%2?amber:pearl,(1-f)*.78)
   },u*sweepTime)
  }
  if(manual){
   spray(sample(.68,.078),pearl,11,.53,2.3,a+sign*PI/2);
   emit(.48,(t,f)=>{
    const tip=ease(t/sweepTime),fade=kick(f);
    for(let i=0;i<9;i++){
     const u=(i+1)*.1;if(tip<u)continue;
     const q=sample(u,t),age=t-u*sweepTime;
     const end=offsetXZ(q,q.angle+sign*PI/2,age*(1.6+noise(i)*3));
     const contact=at(q,.12);
     streak(contact,at(end,.12),.12,col,fade*.76,6);
     const edge=at(end,.15+.71*bell(age/.41));
     streak(edge,vec(edge.x+.12,edge.y+.16,edge.z+.09),.064,i%2?pearl:amber,fade,5)
    }
   })
  }
 }
 const kick=u=>ease((1-u)*1.4);
 function beam(o,b,col=sea,width=.18,kind='art',order=0,total=1){
  const from=at(o,.82),to=at(b,.82),dx=to.x-from.x,dz=to.z-from.z,l=hypot(dx,dz);
  if(l<.025)return;
  const nx=dz/l,nz=-dx/l,side=order%2?-1:1;
  const pair=kind==='pair',back=col===amber||col===gilt;
  const bow=pair?side*(back?-.49:.4)*(1+order/total):.09;
  const gain=pair?1.06/sqrt(max(1,total*.3)):.84;
  emit(pair?.21:.26,(t,f)=>{
   const progress=min(1,t/(pair?.09:.067)+.035),tail=clamp((f-.26)*1.45);
   const point=u=>{
    const d=sin(PI*u)*bow;
    return vec(lerp(from.x,to.x,u)+d*nx,lerp(from.y,to.y,u)+abs(d)*(back?1.42:.75),lerp(from.z,to.z,u)+d*nz)
   };
   strip(col,gain*kick(f),1);
   for(let j=0;j<=14;j++){
    const u=lerp(tail,progress,j/14),v=point(u),w=width*(.11+bell(j/14));
    knot(v.x,v.y,v.z,nx*w,.24*w,nz*w,u,1)
   }
   const top=point(progress);
   if(progress<1&&pair)streak(point(max(tail,progress-.27)),top,.094,pearl,gain*1.5,5,true);
   if(order%3===0)spot(top,.33,col,kick(f)*gain)
  })
 }
 // Per-target contacts are separate from the action queue. A flurry can refresh a cut
 // without taking the slots needed by a later sword order or by the cast itself.
 const contacts=new Map(),flashed=[],flashSkins=new WeakMap(),lastTint=new WeakMap();
 let hitSerial=0;
 function impact(e,damage,crit,kind,axis){
  const kill=e.hp<=0,ward=!!e.ward,old=contacts.get(e);
  const blade=kind!=='pulse',heavy=damage>=45||kind==='pierce'||kind==='dash';
  const priority=kill?4:crit?3:heavy?2:blade?1:0;
  // Merge simultaneous pairs on one body, but never swallow a killing or critical blow.
  if(old&&time-old.start<(kind==='repeat'?.05:old.crit?.11:.078)&&priority<=old.priority)return;
  if(!old&&contacts.size>=64){
   let victim;
   for(const [target,h] of contacts)if(!victim||h.priority<victim.priority||h.priority===victim.priority&&h.start<victim.start)victim=h;
   if(victim.priority>priority)return;
   contacts.delete(victim.e)
  }
  const i=++hitSerial,from=swordAngle(e,player);
  const q=offsetXZ(e,from,ward?e.r:e.r*.22);
  const o=at(q,ward?1.2:clamp((e.spec?.scale||1)*.72,.56,1.65));
  const a=axis??(from+PI),flip=sin(a)>0?-1:1;
  const angle=atan2(-.83*sin(a)+.18*flip,cos(a));
  const steel=['auto','recall','repeat','pierce'].includes(kind)?elements[player.book.weapon]:null;
  const color=ward?amber:kill?0xff9654:crit?0xffce60:steel||(
   kind==='dash'?0x74caff:kind==='dance'?0x88faff:kind==='ring'?0x74ffdf:kind==='pulse'?0x93deff:sea);
  const size=(kill?1.28:crit?1.17:heavy?1.04:blade?.91:.66)*(e.boss?1.13:1);
  const tint=kill||time-(lastTint.get(e)??-1)>(kind==='dance'||kind==='ring'?.32:.15);
  if(tint)lastTint.set(e,time);
  contacts.set(e,{e,i,o,a,angle,tint,start:time,life:kill?.46:ward?.36:crit?.35:blade?.29:.215,
   priority,kind,ward,kill,crit,color,size,blade})
 }
 // Rigid actors share their source materials. Swap only the struck instance and
 // restore it immediately after rendering, including in the paused viewer.
 function flashBody(h,dim){
  const tone=h.kill?2:h.crit?1:0,key=tone+(dim?3:0);
  h.e.model?.traverse(m=>{
   if(!m.isMesh||!m.material.isMeshStandardMaterial)return;
   const src=m.material;
   let set=flashSkins.get(src);
   if(!set){set=[];flashSkins.set(src,set)}
   if(!set[key]){
    const mat=src.clone();
    mat.emissive.setHex([0x51e4de,0xffca5f,0xff8852][tone]);
    mat.emissiveIntensity=[.26,.61,.53][tone]*(dim?.37:1);set[key]=mat
   }
   flashed.push(m,src);m.material=set[key]
  })
 }
 function restoreFlashes(){
  for(let i=0;i<flashed.length;i+=2)flashed[i].material=flashed[i+1];
  flashed.length=0
 }
 meshFX.onAfterRender=restoreFlashes;
 function contactMark(h,compact){
  const {o,color,angle:a,crit,kill,ward,kind}=h,age=time-h.start,f=age/h.life;
  if(age<0||f>=1)return;
  const s=h.size*(compact?.69:1),peak=1-ease((age-.038)/.118);
  if(!ward&&h.tint&&age<(kill?.105:crit?.095:.075))flashBody(h,age>.041||compact||kind==='dance'||kind==='ring');
  // Place the cutting plane on the near side of the body, above sloping ground.
  const front=ward?.13:clamp(h.e.r*.83,.31,1.1);
  const v=vec(o.x,o.y+.83*front,o.z+.56*front);
  const dx=cos(a),dy=sin(a);
  const pt=(x,y)=>{const z=s*(x*dy+y*dx);return vec(v.x+s*(x*dx-y*dy),v.y+.56*z,v.z-.83*z)};
  const life=1-ease((f-.26)/.69),edge=.42+.62*ease(age/.068);
  const len=kind==='pierce'||kind==='dash'||kind==='thrust'?1.66:1.13;
  if(peak>.005){
   spot(v,s*(.94+.36*edge),0x071b28,.74*peak,9);
   spot(v,s*(1.1+.42*peak),color,1.18*peak);
   streak(pt(-.43*edge,0),pt(len*edge,0),s*.23,color,peak*1.54,1,true);
   streak(pt(0,-.33),pt(0,.51),s*.084,0xfff7db,peak*1.37,1);
   spot(v,.42*s,0xfffbd5,peak*2.1)
  }
  if(life>.01){
   const tail=-.86+.96*f,tip=len*edge+.35*f;
   streak(pt(tail,-.016),pt(tip,.018),s*(.17-.08*f),color,.83*life,6,true);
   streak(pt(tail,0),pt(tip,0),s*.042,0xf6ffef,life,4,true);
   if(crit||kill)streak(pt(-.28,-.78*edge),pt(.36,.94*edge),s*.114,0xffe68e,1.55*life,1,true)
  }
  if(compact)return;
  // A broken, elliptical pressure wave. Reinforced impacts fracture it into gold facets.
  if((crit||kill||ward||h.priority>=2)&&f<.75){
   const r=.17+.97*(1-(1-f)**4),k=1-ease(f/.75);
   for(let j=0;j<2;j++){
    strip(ward?0xffc462:color,.84*k,ward?5:1);
    for(let n=0;n<=12;n++){
     const u=n/12,b=j*PI-.72+u*2.17+.82*f;
     const x=cos(b),y=sin(b),p=pt(.24*r+.78*r*x,r*y);
     const w=s*(ward?.036:.063)*bell(u)*k,up=w*(x*dy+y*dx);
     knot(p.x,p.y,p.z,w*(x*dx-y*dy),.56*up,-.83*up,u,bell(u))
    }
   }
  }
  if(ward){
   for(let j=0;j<5;j++){
    const b=j*1.256+.21,reach=(.38+.58*noise(h.i+j))*edge;
    const p=pt(.38*cos(b),.38*sin(b)),q=pt(.62*cos(b+.24),.62*sin(b+.24));
    streak(v,p,.032,0xffedb6,life,4,true);
    streak(p,q,.028,amber,life,4,true);
    streak(q,pt((.61+reach)*cos(b+.11),(.61+reach)*sin(b+.11)),.022,amber,life,4)
   }
  }
  // Ballistic chips leave along the weapon axis. A few kick back against the cut.
  const n=kill?18:crit||ward?14:h.blade?9:4;
  for(let j=0;j<n;j++){
   const seed=37*h.i+11*j,t=age-.021*noise(seed),span=h.life*(.53+.47*noise(seed+1));
   if(t<0||t>=span)continue;
   const b=h.a+(j%4===0?PI:0)+(noise(seed+2)-.5)*(kill?3.35:1.83);
   const speed=(3.6+8.8*noise(seed+3))*s,up=(noise(seed+4)*6.7-1.1)*s;
   const along=speed*t*(1-.8*t),y=up*t-8.5*t*t;
   const p=vec(v.x+along*cos(b),v.y+y,v.z+along*sin(b));
   const lag=.025+.045*noise(seed+5),back=speed*(1-1.6*t)*lag;
   const q=vec(p.x-back*cos(b),p.y-(up-17*t)*lag,p.z-back*sin(b));
   const k=1-(t/span)**2,c=j%3?color:0xffe7a1;
   streak(q,p,(j%3?.055:.068)*s*k,c,k*1.42,j%3?1:5,true);
   if(j%3===1)spot(p,s*.28,c,k)
  }
 }
 function drawContacts(){
  let full=0;
  // Priority passes keep finishers legible when an area attack hits a crowd.
  for(let rank=4;rank>=0;rank--)for(const h of contacts.values()){
   if(h.priority!==rank)continue;
   if(count>limit-220)continue;
   contactMark(h,full++>=12||count>limit-600)
  }
 }
 function swordMesh(skinId){
  const g=new T.Group();g.add(swordForge.mesh(swordForge.byId.get(skinId)));
  g.rotation.order='YXZ';g.rotation.x=.31;g.scale.setScalar(.83);fx.add(g);return g
 }
 function record(key,v,col,w,duration,kind,stamp=time){
  let track=tracks.get(key);
  if(!track||track.kind!==kind){
   track={path:[],col,w,duration,kind};tracks.set(key,track)
  }
  track.path.push({v,t:stamp});
  if(track.path.length>26)track.path.shift()
 }
 // Leave a thin fading wake while braking. During the flick, trace the tip, not the centre.
 function coast(b,g,a,h,u){
  const col=elements[player.book.weapon]||sea;
  if(time-g.start<.21)record(g,at(b,h),col,.124,.14,'brake');
  if(u>0)record(g.tip,at(offsetXZ(b,a,.92),h+.89*sin(b.m.rotation.z)),col,.102,.115,'flick')
 }
 function release(b,a,h){
  const o=at(b,h),col=elements[player.book.weapon]||sea;
  emit(.15,(_,f)=>{
   const k=(1-f)**2;star(o,.63+.19*f,col,.96*k,-a);
   for(const side of [-1,1]){
    const d=a+side*.19;
    streak(vec(o.x-.18*cos(d),o.y,o.z-.18*sin(d)),vec(o.x-(.88+f)*cos(d),o.y+.09,o.z-(.88+f)*sin(d)),.072,pearl,.92*k)
   }
  })
 }
 function flight(b,a,command){
  const kind=b.path?.kind||'orbit',order=!!command||kind==='pierce'||kind==='recall';
  const col=order?amber:elements[player.book.weapon]||sea;
  if(dist(a,b)>.002){
   const key=order?b.path:b;
   if(kind==='pierce'&&!tracks.has(key))record(key,at(a,.88),amber,.37,.19,kind);
   if(kind==='auto'&&!tracks.has(key))record(key,at(a,.88),col,.196,.18,kind);
   record(key,at(b,.88),col,kind==='pierce'?.37:order?.25:.196,order?.19:.18,kind)
  }
  if(kind==='pierce'&&!b.path.lit){b.path.lit=true;const v=at(a,.88);emit(.28,(t,f)=>star(v,.84,col,1-f))}
 }
 // A plane transported along each actual flight rather than a radial sprite.
 function stream(path,col,w,duration,kind){
  const l=path.length-1;if(l<1)return;
  const bolt=kind==='pierce',tide=kind==='recall'||kind==='spiral',blink=kind==='dash';
  const tip=path[l].v,tail=1-clamp((time-path[l].t)/duration);
  const width=w*(bolt?1.55:blink?1.17:1),gain=blink?.95:bolt?.83:.72;
  for(let layer=0;layer<4;layer++){
   const shadow=layer===0;
   strip(shadow?0x08293b:layer===1?col:layer===2?pearl:amber,
     gain*(shadow?.48:layer===1?1.02:layer===2?.81:.71),shadow?8:layer===1?6:1);
   let lastX=0,lastZ=0;
   for(let i=0;i<=l;i++){
    const {v,t}=path[i],a=path[max(0,i-1)].v,b=path[min(l,i+1)].v;
    const u=i/l,age=clamp((time-t)/duration),fade=(1-age)**1.3*ease(u*3+.07);
    let dx=b.z-a.z,dz=a.x-b.x;
    const inv=1/(hypot(dx,dz)||1);
    dx*=inv;dz*=inv;
    if(dx*lastX+dz*lastZ<0){dx=-dx;dz=-dz}
    lastX=dx;lastZ=dz;
    const turn=shadow?0:bolt?.37:sin(t*14+u*2)*.67+.18;
    const half=width*(.15+sqrt(fade)*.92)*(shadow?1.3:layer===1?1:layer===2?.29:.105);
    const side=layer<2?0:width*(layer===2?-.38:.64)*sin(u*PI);
    const lift=shadow?ground(v.x,v.z)+.123:v.y+side*sin(turn);
    knot(v.x+side*dx,lift,v.z+side*dz,dx*cos(turn)*half,sin(turn)*half,dz*cos(turn)*half,u,fade)
   }
  }
  if(!blink)star(tip,bolt?.73:tide?.42:.48,col,.88*tail,time*3);
  for(let i=1;i<l;i+=2){
   const {v,t}=path[i],age=clamp((time-t)/duration),seed=noise(floor(t*60)+v.x*.5);
   const a=seed*tau,h=age*(.25+.73*seed),q=vec(v.x+h*cos(a),v.y+h*.94,v.z+h*sin(a));
   streak(q,vec(q.x+.16*cos(a),q.y+.1,q.z+.16*sin(a)),.044,seed<.4?amber:pearl,.92*bell(age),5)
  }
 }
 function trackDraw({path,col,w,duration,kind}){
  const n=path.length;if(!n)return;
  if(['dash','pierce','recall','spiral'].includes(kind))return stream(path,col,w,duration,kind);
  const end=path[n-1].v;
  if(n>1)for(let layer=0;layer<2;layer++){
   strip(layer===1?pearl:col,layer===0?.87:layer===1?.78:.43,layer?1:0);
   for(let j=0;j<n;j++){
    const v=path[j].v,old=path[max(0,j-1)].v,next=path[min(n-1,j+1)].v;
    const age=(time-path[j].t)/duration,fade=clamp(1-age);
    const dx=next.x-old.x,dz=next.z-old.z,L=hypot(dx,dz)||1;
    const shift=layer===0?0:layer===1?.26*w:-w*.56;
    const width=w*(.15+.85*sqrt(fade))*(layer===0?1:layer===1?.4:.14);
    knot(v.x+dz/L*shift,v.y+shift*.53,v.z-dx/L*shift,dz/L*width,.4*width,-dx/L*width,j/n,fade)
   }
  }
  if(kind!=='brake')spot(end,kind==='flick'?.32:.49,col,.71*clamp(1-(time-path[n-1].t)/duration));
  if(kind==='auto'&&n>1&&col!==sea){
   for(let i=1;i<n;i++){
    const a=path[i-1],b=path[i],u=1-(time-b.t)/duration,q=b.v;
    const k=noise(floor(b.t*60)+i);
    if(col===elements[3]){
     const twist=v=>vec(v.v.x,v.v.y+.36*sin(v.t*186),v.v.z+.29*sin(v.t*246));
     streak(twist(a),twist(b),.062,violet,u)
    }else if(col===elements[2]){
     streak(q,vec(q.x+.22*k,q.y+.29+.63*k,q.z-.13),.11,0xff9029,.81*u)
    }else if(i%2===1)streak(q,vec(q.x+.21*k,q.y+.38,q.z+.16*k),.073,snow,u,5)
   }
  }
 }
 function snapshot(p){
  if(!p.skeleton||ghosts.length>=3)return;
  const ghost=skinRig('ling',true);
  ghost.skeleton.bones.forEach((b,i)=>{const a=p.skeleton.bones[i];b.position.copy(a.position);b.quaternion.copy(a.quaternion);b.scale.copy(a.scale)});
  const mats=new Set();ghost.group.traverse(m=>{if(!m.isMesh)return;
   m.material.color.setHex(0x258583);m.material.emissive.setHex(0x41d6c7);
   m.material.depthWrite=false;mats.add(m.material)
  });
  ghost.group.position.copy(at(p));ghost.group.rotation.copy(p.group.rotation);
  scene.add(ghost.group);ghosts.push({ghost,mats,t:time})
 }
 function dash(p,a){
  const s=p.sword.dash;
  if(!s.trail){s.trail=0;record(s,at(a,.78),sea,.61,.31,'dash');spray(at(a,.42),sea,11,.86)}
  record(s,at(p,.78),sea,.61,.31,'dash');
  if(s.trail%4===0){
   snapshot(p);mist(at(a,.26),s.a+PI,pearl,.01,1.29)
  }
  s.trail++;
  if(!p.dash){
   const end=at(p,.19);
   const axis=s.a;
   emit(.42,(t,f)=>{
    for(let j=0;j<2;j++)fanArc(end,.49+1.42*ease(f),axis+j*PI+f*1.26,2.43,.13,.37,.34,j?amber:sea,kick(f));
    const from=offsetXZ(end,axis+PI,1.26);
    streak(at(from,.13),end,.27,sea,kick(f),6)
   });emit(.37,(t,f)=>circle(end,1.34*ease(f*1.76),pearl,.12,kick(f)));
   spray(end,amber,15,.88,2.4,s.a)
  }
 }
 function mandala(o,r,col,phase,weight,style=0){
  if(weight<.01)return;
  circle(o,r,col,.107,weight*.82);
  circle(o,r*.93,amber,.034,weight*.84,0,tau,0,4);
  circle(o,r*.72,col,.059,weight*.73);
  const sides=[8,6,10,6,5,4][style]||8;
  for(let i=0;i<sides;i++){
   const a=phase+i*tau/sides;
   const pt=(angle,radius,h=0)=>vec(o.x+radius*cos(angle),o.y+h,o.z+radius*sin(angle));
   const v=pt(a,r*.72),q=pt(a,r*.86);
   circle(o,r*.97,col,.054,weight,a+.052,tau/sides-.104);
   streak(v,pt(a+tau*2/sides,r*.72),.032,col,.64*weight,4);
   streak(pt(a,r*.66),pt(a,r*1.06),.074,amber,weight);
   const lune=.078;
   for(const side of [-1,1]){
    const t=pt(a+side*lune,r*.835);
    streak(v,t,.031,col,weight,4);streak(t,pt(a,.93*r),.029,col,weight,4)
   }
   for(let j=0;j<3;j++){
    const m=a+PI/sides,k=(.801+.041*j)*r;
    if((i>>j)&1)for(const side of [-1,1])streak(pt(m+side*.021,k),pt(m+side*.088,k),.019,pearl,weight,4);
    else streak(pt(m-.085,k),pt(m+.085,k),.019,pearl,weight,4)
   }
   spot(q,.21,col,weight*.93)
  }
 }
 // Multi-plane ribbons independently orbit the action, not a common flight waypoint.
 function orderTrail(b,c){
  const i=player.sword.blades.indexOf(b);
  const sweep=c.kind==='spiral',col=sweep?(i%2?0xff94d8:0xffce7c):i%2?0x27dba9:0x96fff0;
  const path=b.path,prev=path.trackTurn;
  const put=(v,stamp)=>record(path,v,col,(sweep?.69:.48)*min(1,sqrt(8/c.n)),sweep?.136:.124,c.kind,stamp);
  if(prev!=null&&c.cycle>prev){
   const steps=Math.ceil((c.cycle-prev)*44);
   for(let j=1;j<steps;j++){
    const u=j/steps,turn=lerp(prev,c.cycle,u),a=ringAngle(c,i,turn);
    const mid={x:lerp(path.trackX,c.center.x,u),z:lerp(path.trackZ,c.center.z,u)};
    put(at(offsetXZ(mid,a,ringRadius(c,turn)),1.05+.38*sin(a*2+i*.51)),lerp(path.trackTime,time,u))
   }
  }
  put(at(b,b.m.position.y),time);
  path.trackTurn=c.cycle;path.trackTime=time;path.trackX=c.center.x;path.trackZ=c.center.z
 }
 // Sample both ends of the rotating steel. A ribbon extruded in the ground plane
 // would collapse when viewed from the side or when a blade dives vertically.
 function danceTrail(b,i,c,stamp){
  let track=tracks.get(b.path);
  if(!track){
   track={path:[],kind:'rain',col:[0x55e9ff,0xf3bd75,0x9595ff,0x51fada][i%4],
     duration:c.n>12?.139:.22,power:min(1,2.26/sqrt(c.n))};
   tracks.set(b.path,track)
  }
  const v=at(b,b.m.position.y);
  const edge=vec(b.m.scale.x*1.27,0,0).applyQuaternion(b.m.quaternion);
  track.path.push({v,edge,t:stamp});
  if(track.path.length>32)track.path.shift()
 }
 function sweptSteel(track){
  const {path,col,duration,power}=track,n=path.length;
  if(n<2)return;
  const head=path[n-1],tail=clamp(1-(time-head.t)/duration);
  // Translucent slash surface and a pair of fine strands on the actual tip and pommel.
  for(let layer=0;layer<3;layer++){
   strip(layer===1?pearl:col,power*[.65,.94,.64][layer],layer===0?6:1);
   for(let j=0;j<n;j++){
    const {v,edge:d,t}=path[j],u=j/(n-1),fade=clamp(1-(time-t)/duration)**1.4*ease(4*u);
    const shift=layer===0?.16:layer===1?1:-.7;
    const half=(layer===0?.95:layer===1?.105:.085)*(.16+.84*sqrt(fade));
    knot(v.x+d.x*shift,v.y+d.y*shift,v.z+d.z*shift,d.x*half,d.y*half,d.z*half,u,fade)
   }
  }
  const v=head.v,d=head.edge,foot=ground(v.x,v.z);
  const tip=vec(v.x+d.x,v.y+d.y,v.z+d.z);
  star(tip,.47,col,tail*power,.1+time*2);
  // A separate contact shadow reads as height when a blade climbs away from the arena.
  const depth=clamp((v.y-foot)/8);
  streak(vec(v.x-d.x,foot+.065,v.z-d.z),vec(v.x+d.x,foot+.065,v.z+d.z),
    .32+.25*depth,0x071420,tail*(.84-.46*depth),8);
  for(let j=3;j<n-2;j+=6){
   const {v,edge:e,t}=path[j],u=(time-t)/duration;
   const q=vec(v.x+e.x*1.1,v.y+e.y*1.1+.36*u,v.z+e.z*1.1);
   streak(q,vec(q.x+.18*e.x,q.y+.14+e.y*.18,q.z+.18*e.z),.043,col,power*bell(u),5)
  }
 }
 function fanArc(o,r,a,arc,h,bank,width,col,gain,steps=32){
  strip(col,gain,6);
  for(let i=0;i<=steps;i++){
   const u=i/steps,k=bell(u),ang=a+arc*u,x=cos(ang),z=sin(ang);
   const span=width*k*(.3+u),d=r+.12*k*sin(ang*3+time*8);
   knot(o.x+d*x,o.y+h+bank*sin(u*PI),o.z+d*z,x*span,bank*.32*span,z*span,u,k)
  }
 }
 function rune(o,a,r,col,power){
  const axis=vec(cos(a)*r,0,sin(a)*r),cross=vec(-axis.z*.37,0,axis.x*.37);
  for(const s of [-1,1]){
   const v=o.clone().addScaledVector(cross,s);
   streak(o.clone().sub(axis),v,.042+r*.032,col,power,4);
   streak(v,o.clone().add(axis),.042+r*.032,pearl,power,4)
  }
  streak(o.clone().addScaledVector(axis,-.45),o.clone().addScaledVector(axis,.52),r*.13,col,power,5)
 }
 function perimeter(c,gain){
  const r=c.radius;
  for(let k=0;k<2;k++){
   strip(k?pearl:sea,gain*(k?.82:.44),k?1:6);
   for(let j=0;j<=128;j++){
    const u=j/128,a=u*tau,x=cos(a),z=sin(a);
    const d=r-(k?0:.35+.11*sin(12*a+time*9)),v=offsetXZ(c.center,a,d),w=k?.113:.42;
    knot(v.x,ground(v.x,v.z)+.15,v.z,x*w,0,z*w,u,.91+.09*cos(9*a-time*14))
   }
  }
 }
 // Accentuate the blade that delivers this beat in its current rotation plane.
 function danceBeat(c){
  const i=(c.round-1)%c.n,b=player.sword.blades[i],last=c.round===c.rounds;
  const color=last?amber:tracks.get(b.path)?.col||sea;
  const root=at(b,b.m.position.y),sign=i%2?-1:1;
  const edge=vec(1,0,0).applyQuaternion(b.m.quaternion);
  const up=vec(0,sign,0).applyQuaternion(b.m.quaternion);
  const gain=min(1,2.3/sqrt(c.n));
  emit(last?.31:.194,(age,f)=>{
   const m=kick(f)*gain;
   for(let layer=0;layer<2;layer++){
    strip(layer?pearl:color,m*(layer?.81:.94),layer?1:0);
    for(let j=0;j<=24;j++){
     const u=j/24,k=bell(u),a=(u-1)*(2.46+.87*f)+f*1.7;
     const x=edge.x*cos(a)+up.x*sin(a),y=edge.y*cos(a)+up.y*sin(a),z=edge.z*cos(a)+up.z*sin(a);
     const r=1.26+f*(last?1.6:.83)+.18*k;
     const h=(layer?.065:.44)*k;
     knot(root.x+r*x,root.y+r*y,root.z+r*z,x*h,y*h,z*h,u,k)
    }
   }
   if(last)for(let j=0;j<6;j++)fanArc(at(c.center),c.radius*(.87+.11*f),j*PI/3+.26*f,.92,.24,.3,.44,amber,m*.75)
  });
  spray(root.clone().addScaledVector(edge,1.26),color,last?10:4,.59,2.4,atan2(edge.z,edge.x))
 }
 function spearCross(c){
  const q=at(c.t,.92);
  emit(.36,(t,u)=>{
   star(q,2.12-1.35*u,amber,kick(u),.76);
   for(let j=0;j<3;j++)fanArc(q,.4+2.8*ease(u),j*tau/3-.3*u,1.91,-.62,.16,.38,amber,kick(u));
  });
  spray(q,amber,19,1.06)
 }
 // The highlighted rim marks the current damage radius, never the full future radius.
 function spiralBeat(c,origin,r){
  const last=c.beats===c.total,lap=c.beats%c.n===0;
  const i=(c.beats-1)%c.n,phase=ringAngle(c,i,c.beats/c.n);
  const gain=min(1,sqrt(7/c.n));
  const tip=at(offsetXZ(origin,phase,r),1.05+.38*sin(phase*2+i*.51));
  emit(last?.29:.132,(_,u)=>{
   const f=(1-u)*gain;
   if(last||lap)circle(at(origin,.21),r*(1-.095*u),last?pearl:amber,.095+.32*u,1.05*f);
   const arc=last?tau:lap?2.86:1.14;
   fanArc(at(origin,.11),r*(1-.07*u),phase-arc*.5+u*.43,arc,.31,.38,.56,lap?amber:0xff91d1,.93*f,last?96:28);
   // One curved afterimage from the striking blade into the swept disc.
   const n=c.n>12?14:26;
   strip(lap?amber:0xe59dff,.87*f,0);
   for(let j=0;j<=n;j++){
    const k=j/n,a=phase-(1-k)*1.22+u*.51,d=r*(.22+.78*k)*(1-.17*u);
    const q=offsetXZ(origin,a,d),w=(.27+.036*r)*bell(k);
    knot(q.x,ground(q.x,q.z)+.42+.49*k,q.z,cos(a)*w,.27*w,sin(a)*w,k,bell(k))
   }
   star(tip,1.82-.91*u,lap?pearl:amber,f,phase)
  })
 }
 function spiralGuide(p,c){
  const u=clamp(c.elapsed/c.gather),r=c.radius,a=c.offset+tau*c.cycle;
  const base=at(p,.14),pulse=c.flash==null?0:clamp(1-(time-c.flash)/.088);
  const swell=clamp(r/6);
  if(u<1){
   for(const b of p.sword.blades){
    const v=b.m.position;
    streak(v,base,.095,amber,.8*(1-u))
   }
  }
  // Fresh arcs follow the actual ring. Older curls recede towards the hilt as the front expands.
  for(let j=0;j<3;j++){
   const theta=a+j*tau/3;
   fanArc(base,r,theta-1.54,1.54,.49,.5,.43+.29*pulse,amber,.87*u);
   fanArc(base,r*.96,theta-1.96,1.77,.13,.68,.25,0xff88c2,.76*u);
   const count=37;
   strip(j%2?0xffbd5b:0xee8aff,.53*swell,6);
   for(let n=0;n<=count;n++){
    const k=n/count,angle=theta-(1-k)*4.8,dist=r*(.16+.79*k);
    const x=cos(angle),z=sin(angle),q=offsetXZ(p,angle,dist),w=(.19+.29*k)*bell(k);
    knot(q.x,ground(q.x,q.z)+.23+.52*k,q.z,x*w,.19*w,z*w,k,bell(k))
   }
  }
  // Terrain-following edge and runes keep the rapidly growing footprint legible.
  strip(0xffd991,(.77+.2*pulse)*u,1);
  for(let i=0;i<=128;i++){
   const angle=tau*i/128,x=cos(angle),z=sin(angle),q=offsetXZ(p,angle,r),w=.096+.09*pulse;
   knot(q.x,ground(q.x,q.z)+.17,q.z,x*w,0,z*w,i/128)
  }
  for(let j=0;j<12;j++){
   const theta=j*PI/6+.17*c.elapsed,q=offsetXZ(p,theta,r);
   rune(at(q,.24),theta,.32+.33*swell,j%3?amber:pearl,swell*(.61+.25*pulse))
  }
  circle(base,1.38+.13*pulse,amber,.089,.82*u,a,5.4,.23);
  for(let i=0;i<5;i++){
   const angle=i*tau/5-a*.35,pt=at(offsetXZ(p,angle,1.29),.52+.32*sin(angle*2));
   streak(pt,vec(pt.x-.23*sin(angle),pt.y+.87,pt.z+.23*cos(angle)),.086,amber,.62*u)
  }
 }
 function orderGuide(p,c){
  const t=time-c.start;
  if(c.kind==='rain'){
   const o=at(c.center,.1),pulse=c.flash!=null?clamp(1-(time-c.flash)/.12):0;
   const appear=.44+.56*ease(t/.18);
   perimeter(c,appear*(.57+.24*pulse));
   for(let j=0;j<12;j++){
    const a=j*PI/6+.06*sin(4*t),q=at(offsetXZ(c.center,a,c.radius-.2),.24);
    rune(q,a,.33+.17*pulse,j%3?pearl:amber,appear*(j%3?.62:.92));
    if(j%3===0){
     fanArc(o,c.radius*.92,a+.81*t,1.17,.25,.57,.33,sea,.42*appear);
     fanArc(o,c.radius*.88,a-1.2*t,-.76,.54,1.14,.17,0xb3afff,.39*appear)
    }
    const h=1.65*((j*.618+t*1.5)%1);
    streak(q,vec(q.x+.29*cos(a),q.y+h,q.z+.29*sin(a)),.058,sea,.76*bell(h/1.65))
   }
  }else if(c.kind==='spiral'){
   spiralGuide(p,c)
  }else if(c.kind==='recall'){
   const o=at(p,.1),join=clamp(c.elapsed/c.gather),a=tau*c.cycle+c.offset*join;
   const r=c.radius;
   for(let i=0;i<3;i++){
    const phase=a+i*tau/3;
    fanArc(o,r+.55*(1-join),phase-1.81,1.81,.24,.13,.55,0x26c7c1,.86);
    fanArc(o,r-.46,phase-1.65,1.52,.52+sin(phase)*.25,.61,.42,0x6dffd6,.73*join);
    circle(o,r+.21,amber,.062,.91,phase-1.88,1.77,.185);
    const v=offsetXZ(p,phase,r);
    star(vec(v.x,o.y+.85+.41*sin(phase),v.z),.53,pearl,.77*join,phase)
   }
   for(let i=0;i<24;i++){
    const u=(i*.618+t*1.47)%1,ang=i*2.4+a*.67+u,d=r-.12+u*.92;
    const start=offsetXZ(p,ang,d),end=offsetXZ(p,ang+.092,d+.08),h=o.y+.21+(1.3+.55*sin(i))*bell(u);
    streak(vec(start.x,h,start.z),vec(end.x,h+.08,end.z),.058,i%3?pearl:amber,.89*bell(u),5)
   }
   if(join<1)for(const b of p.sword.blades){
    // renderFight has already lifted the meshes onto the mountain at draw time.
    const v=b.m.position;
    streak(v,vec(p.x,o.y+.9,p.z),.12,leaf,.82*(1-join))
   }
  }else{
   const target=at(c.t,.15),pin=c.stage==='hold',go=c.stage==='pierce';
   const k=pin?1-clamp((c.launch-time)/c.hold):go?1:0;
   if(!go){
    const size=2.16-1.52*ease(k);
    circle(target,size,amber,.111,.8);
    for(let i=0;i<4;i++){
     const a=i*PI/2+k*1.4,v=offsetXZ(c.t,a,size);
     rune(vec(v.x,target.y+.025,v.z),a,.42,amber,.92)
    }
   }
   for(const [i,b] of p.sword.blades.entries()){
    const v=at(b,.86);
    if(!go){
     const a=swordAngle(b,c.t),d=offsetXZ(b,a+PI,1.3+1.33*k);
     const q=vec(d.x,v.y,d.z),mark=vec(target.x,target.y+.6,target.z);
     streak(v,mark,.098,amber,.35+.52*k);
     streak(q,v,.28+.34*k,0xffa439,.69+.38*k,6,true);
     star(v,.52+.9*k,amber,.8+.46*k,a+.48);
     if(pin)for(let j=0;j<6;j++){
      const u=(k+j/6)%1,ang=j*2.399+i,r=(1-u)*1.8;
      const part=vec(v.x+cos(ang)*r,v.y+r*.8,v.z+sin(ang)*r);
      streak(part,part.clone().lerp(v,.21),.052,pearl,bell(u),5)
     }
    }else if(b.path){
     const a=swordAngle(b,b.path.t),end=offsetXZ(b,a,1.46),rear=offsetXZ(b,a,-1.57);
     streak(vec(rear.x,v.y,rear.z),vec(end.x,v.y,end.z),.27,amber,.85,5,true)
    }
   }
  }
 }
 function flameColumn(o,h,w,gain,phase){
  for(let j=0;j<3;j++){
   const a=phase+2.39*j;
   strip(j===0?0xff4a11:0xff9224,gain*(j===0?.96:.76),7);
   for(let i=0;i<=11;i++){
    const t=i/11,d=t*(.19+.13*j)*sin(phase+t*4+time*6),width=w*(1-.67*t);
    knot(o.x+d*cos(a),o.y+t*h*(1-.14*j),o.z+d*sin(a),width*cos(a),0,width*sin(a),t,1)
   }
  }
  spot(o,w*2.44,0xff6020,gain*.89,3,.62);
  for(let i=0;i<4;i++){
   const u=(i*.25+time*1.28+phase)%1,a=phase+i*2.4;
   const q=vec(o.x+.41*cos(a)*u,o.y+h*1.12*u,o.z+.41*sin(a)*u);
   streak(q,vec(q.x+.06,q.y+.21,q.z),.058,amber,gain*bell(u))
  }
 }
 function brand(e,fire){
  // Reuse an enemy's single status emitter for consecutive ticks.
  if(e.brandUntil>time)return;
  const q=at(e,.46);e.brandUntil=time+.43;
  emit(.48,(t,u)=>{
   const o=e.hp>0?at(e,.46):q;
   if(fire)flameColumn(o,1.32,.4,kick(u),q.x);
   else for(let k=0;k<4;k++){
    const a=1.57*k+u*2,d=.37+.17*u;
    const b=vec(o.x+d*cos(a),o.y+u*(.9+k*.12),o.z+d*sin(a));
    spot(b,.27,violet,kick(u));circle(b,.092,leaf,.047,kick(u),0,tau,.066)
   }
  })
 }
 function flare(o,r){
  const b=at(o,.14);
  emit(.63,(t,u)=>{
   for(let i=0;i<10;i++){
    const a=i*tau/10+.24*ease(u),d=r*(.23+.62*ease(u));
    const q=at(offsetXZ(o,a,d),.14);
    flameColumn(q,(1.6+.85*noise(i))*bell(u),.45,kick(u),a+i);
    fanArc(b,d,a,.58,.02,.16,.54,0xff721a,kick(u))
   }
  })
 }
 function diagramGlow(p,f,o,c){
  const type=p.book.array,rank=diagramRank(p),phase=time*.26;
  for(const [i,v] of f.points.entries()){
   const q=at(v,.2),angle=swordAngle(f,v);
   const next=f.points[(i+1)%f.points.length];
   // Light runs between real eyes even if walls forced an asymmetric layout.
   strip(type===2?leaf:c,.65,1);
   for(let j=0;j<=24;j++){
    const u=j/24,x=lerp(v.x,next.x,u),z=lerp(v.z,next.z,u);
    knot(x,ground(x,z)+.15,z,.046,.056,.05,u,.48+.5*cos(u*tau-time*4))
   }
   if(type===1){
    for(let j=0;j<3;j++)fanArc(q,1.22,phase+2.09*j,1.85,.12,.54,.27,c,.8);
    flameColumn(q,1.44+.26*rank+.26*cos(5*time+i),.61,.97,angle+i)
   }else if(type===2){
    const active=p.sword.buds.some(b=>b.eye===v&&b.end>time);
    if(active&&diagramHas(p,2,2))circle(q,6,violet,.091,.63);
    for(let j=0;j<5;j++){
     const a=angle+tau*j/5+phase,r=active?1.48:.84;
     fanArc(q,r,a,.87,.21,.32,.24,active?0xfface3:leaf,.74);
     const k=(time*.58+i*.25+j*.37)%1;
     const top=vec(q.x+r*cos(a+2*k),q.y+.15+2.25*k,q.z+r*sin(a+2*k));
     streak(top,vec(top.x+.16,top.y+.19,top.z+.06),.09,j%2?leaf:0xffa0bd,bell(k),5)
    }
   }else{
    const y=.67+.17*sin(time*3+i),tip=vec(q.x,q.y+y,q.z),pommel=tip.clone();pommel.y+=1.85;
    streak(tip,pommel,.19,amber,.97,5,true);
    const cross=pommel.clone();cross.y-=.38;
    streak(vec(q.x-.42,cross.y,q.z),vec(q.x+.42,cross.y,q.z),.091,pearl,.93,5);
    star(tip,.56,amber,.94,phase);rune(q,angle,1.23,c,.81);
    for(let j=0;j<rank;j++)circle(q,.73+.08*j,c,.069,.72,time*1.21+tau*j/rank,1.41,.7)
   }
  }
  for(let i=0;i<rank*4;i++){
   const a=phase*.45+i*tau/(rank*4),x=offsetXZ(f,a,4.26);
   rune(at(x,.21),a,.46,i%2?c:amber,.64)
  }
 }
 function diagramCast(p,f){
  const color=f.color,center=at(f,.19);
  emit(.99,(t,u)=>{
   const charge=ease(t/.54),release=ease((t-.54)/.36);
   const h=charge*(1-release);
   if(h>.001){
    const above=vec(center.x,center.y+2.4*(1-charge),center.z);
    for(let i=0;i<4;i++)fanArc(above,2.2-1.7*charge,i*PI/2+charge*3,1.36,.09,.6,.27,color,h)
   }
   for(const v of f.points){
    const end=at(v,.16);
    if(!release)continue;
    const tip=center.clone().lerp(end,release);
    streak(center,tip,.24,color,.85*bell(release),6,true);
    star(tip,.74,amber,bell(release))
   }
  })
 }
 function pulse(o,r,c,style=0){
  const center=at(o,.16);
  emit(.9,(t,f)=>{
   const radius=(1-pow(1-f,2))*r;
   strip(c,.77*kick(f),1);
   for(let i=0;i<=110;i++){
    const a=tau*i/110,x=center.x+radius*cos(a),z=center.z+radius*sin(a);
    const width=.13+.038*sin(i*2+time*7);
    knot(x,ground(x,z)+.18,z,cos(a)*width,0,sin(a)*width,i/110)
   }
   if(style===2)lotus(center,2.2,c,f,kick(f));
   if(style===1||style===0)for(let i=0;i<8;i++){
    const q=offsetXZ(o,i*tau/8+.19*t,3.1+f*.48);
    const b=vec(q.x,center.y+.4+.88*f,q.z);
    style===1?streak(b,vec(b.x+.24,b.y+1.36,b.z),.36,0xff6b24,kick(f),0):star(b,.27,c,kick(f)*.56)
   }
  })
 }
 function eye(o,c){
  const v=at(o,.14);spray(v,c,12,.61);
  emit(.66,(t,f)=>{
   star(vec(v.x,v.y+.55+t*2,v.z),1.15,c,kick(f));
   for(let i=0;i<4;i++)circle(v,1.5*(1-f),c,.13,kick(f),i*PI/2+t*5,1.41,1.6*bell(f))
  })
 }
 function formation(p){
  const s=p.sword,f=s.field;if(!f)return;
  const o=at(f,.16),c=f.counter?0xf2ce7b:f.color;
  if(f.active){
   mandala(o,min(f.radius*.31,4.87),c,time*.081,.7,p.book.array);
   diagramGlow(p,f,o,c);
  }else{
   mandala(o,2.14,c,time*.21,.68,f.counter?5:p.book.array);
   for(const v of f.points){
    const q=at(v,.12),tone=v.on?sea:amber;
    streak(o,q,.083,tone,v.on?.91:.5);
    for(let i=0;i<3;i++){
     const u=(i/3+time*.66)%1;
     spot(vec(lerp(o.x,q.x,u),lerp(o.y,q.y,u)+.18,lerp(o.z,q.z,u)),.19,tone,.91)
    }
   }
  }
  for(const v of f.points){
   if(v.on&&f.target!==v)continue;
   const q=at(v,.16);circle(q,1.18,amber,.079,.79);
   star(vec(q.x,q.y+1.4+.16*sin(time*4),q.z),v===f.nextEye?.68:.38,amber,.79);
   if(v===f.nextEye)circle(q,1.68+.17*sin(time*5),pearl,.11,.84);
   for(let i=0;i<3;i++){
    circle(q,.89,amber,.075,.85,time*2.7+tau*i/3,1.64,.52)
   }
  }
 }
 function lotus(o,r,col,f,power){
  for(let j=0;j<8;j++){
   const a=j*PI/4+f*.65,side=j%2?.79:1;
   strip(col,power*.83,0);
   for(let i=0;i<=40;i++){
    const s=i/40,swell=sin(s*PI),d=r*side*(.18+s*.82),w=r*.145*swell;
    knot(o.x+cos(a)*d,o.y+(1.21*f+.22)*s*s+.28*swell,o.z+sin(a)*d,w*sin(a),.18*swell,-w*cos(a),s,swell*.81+.16)
   }
  }
 }
 function blossom(b){
  const o=at(b,.15),t=time-b.m.userData.sprout;
  const scale=(.16+.84*ease(t/.39))*ease((b.end-time)/.28);
  const h=scale*(.84+.068*sin(time*3+b.x))*(b.garden?1.58:1);
  const top=vec(o.x,o.y+h,o.z);
  streak(o,top,.047,leaf,scale,4);circle(o,.68*scale,leaf,.033,.7);
  for(let i=0;i<12;i++){
   const bud=i>5,a=i*PI/3+t*(bud?.35:-.25)+(bud?.41:0);
   const x=cos(a),z=sin(a),r=scale*(bud?.33:.63)*(b.garden?1.56:1);
   strip(bud?(b.garden?0xff91e8:0xffd893):0x58e8a2,bud?.91:.76,5);
   for(let j=0;j<=13;j++){
    const u=j/13,v=bell(u),w=r*v*.27,d=u*r;
    const y=bud?top.y+scale*(u*u*.36-.08*v):o.y+scale*(.14+.31*u+.23*v);
    knot(o.x+x*d,y,o.z+z*d,w*z,w*.28,-w*x,u,scale)
   }
  }
  spot(top,.62*scale,amber,.9);star(vec(top.x,top.y+.25*scale,top.z),.24*scale,pearl,1,time);
  for(let i=0;i<5;i++){
   const age=(t*.6+i*.2)%1,a=time+1.3*i;
   spot(vec(o.x+.46*cos(a),top.y+.95*age,o.z+.46*sin(a)),.078,leaf,bell(age))
  }
 }
 function healFX(p,r){
  const base=at(p,.15);
  emit(.95,(t,f)=>{
   const gain=kick(f),size=r*(.51+.36*ease(f*1.7));
   lotus(base,size,leaf,f,gain);
   circle(base,r*ease(f*1.6),leaf,.096,gain*.92);
   for(let i=0;i<13;i++){
    const a=i*2.4+t*1.7,d=(1-.65*f)*r*(.18+.58*noise(i)),v=vec(base.x+cos(a)*d,base.y+f*(2+noise(i+2)),base.z+sin(a)*d);
    star(v,.14+.13*noise(i+6),i%3?leaf:amber,gain*.84,a)
   }
  })
 }
 function pull(o,r){
  const base=at(o,.5);
  emit(.69,(t,f)=>{
   const s=1-pow(1-f,2);
   for(let j=0;j<6;j++){
    strip(j%2?0xa691ff:0x69c8ff,kick(f),0);
    for(let i=0;i<=30;i++){
     const u=i/30,d=r*(1-u*.82)*(.97-.91*s),a=j*PI/3+u*2+s*3.6,w=.42*bell(u);
     knot(o.x+cos(a)*d,base.y+.83*u,o.z+sin(a)*d,cos(a)*w,.2*w,sin(a)*w,u)
    }
   }
   spot(base,1.78,violet,bell(f),3);star(base,1.15,pearl,bell(f),1.4*t)
  })
 }
 function wind(p){
  const o=at(p,.17);
  for(let i=0;i<3;i++){
   const a=time*6+i*tau/3;
   circle(o,.95+.1*sin(a),pearl,.063,.86,a,1.67,.87);
   const v=offsetXZ(p,p.dir+PI+.4*(i-1),.46);
   streak(vec(v.x,o.y+.34+i*.22,v.z),vec(v.x-1.5*cos(p.dir),o.y+.3+i*.12,v.z-1.5*sin(p.dir)),.068,sea,p.moving?.85:.19)
  }
 }
 // Build one irregular prism per collidable piece. All seams live on the rock's own faces.
 function cliff(m,j,seed){
  const P=[],colors=[],stones=[0x4b5160,0x303745,0x636169,0x484351,0x786459,0x695852,0x404550];
  function face(a,b,c,h){
   P.push(...a,...b,...c);
   const tint=C(h);for(let i=0;i<3;i++)colors.push(tint.r,tint.g,tint.b)
  }
  const rim=[[-.56,-.31],[-.33,-.52],[.31,-.52],[.55,-.26],[.54,.32],[.28,.53],[-.31,.51],[-.56,.27]];
  const rings=rim.map(([x,z],i)=>{
   const r=noise(22*i+j*51),q=noise(j*17+i),a=x*(.91+.1*q),b=z*(.92+.11*r);
   const y=.36+.14*q+.15*(seed-.5)-.09*x+.12*z;
   const h=y-.12-.16*r-.21*(.5-z),d=.048+.064*r;
   return [[x*1.11,-.56,z*1.09],[a,h,b],[a*1.025,h+.014+.017*q,b*1.025],
    [a*1.01,y-d,b*1.02],[a*(.58+.33*r),y,b*(.67+.28*q)]]
  });
  for(let i=0;i<8;i++){
   const a=rings[i],b=rings[(i+1)%8],c=stones[(j+i*2)%stones.length];
   for(let k=0;k<4;k++){
    const h=k===1?0xffbb52:k===3?(i%3===0?0xc19a67:0xa18068):c;
    face(a[k],b[k],a[k+1],h);face(b[k],b[k+1],a[k+1],k===0?stones[(i+j+1)%7]:h)
   }
   face(a[4],b[4],[.06,.55+.09*seed,.02],i%3===0?0xad9179:0x827773)
  }
  m.geometry=new T.BufferGeometry();
  m.geometry.setAttribute('position',new T.Float32BufferAttribute(P,3));
  m.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));m.geometry.computeVertexNormals();
  m.userData.own=true;m.material.color.set(0xffffff);m.material.side=T.DoubleSide;
  m.material.vertexColors=true;m.material.roughness=.86;m.material.needsUpdate=true
 }
 function rise(p){
  const w=p.sword.wall;if(!w?.lift)return;
  const t=time-w.born;
  for(const {m,h,start,height} of w.lift){
   const k=clamp((t-start)/.235),spring=1-pow(1-k,3)+.12*sin(k*PI);
   m.position.y=h-(1-spring)*height*.7;m.scale.y=height*(.17+.83*spring)
  }
  if(t>.48)w.lift=null
 }
 function wall(w){
  const axis=atan2(w.xn,-w.zn),blocks=w.m.children,n=blocks.length;
  w.born=time;w.lift=[];
  let prev;
  for(let j=0;j<n;j++){
   const m=blocks[j],u=j/max(1,n-1),q=w.parts?w.parts[j]:offsetXZ(w,axis,m.position.z);
   const v=at(q,.09),seed=noise(j+2),start=abs(u-.5)*.24;
   cliff(m,j,seed);m.rotation.x=(seed-.5)*.19;
   const height=m.scale.y*(.92+seed*.39),h=height*.485+ground(q.x,q.z)-(w.parts?0:ground(w.x,w.z));
   w.lift.push({m,h,start,height});
   m.position.y=h-height*.7;m.scale.y=height*.17;
   const xn=w.parts?w.parts[j].xn:w.xn,zn=w.parts?w.parts[j].zn:w.zn;
   const b=vec(v.x+(.39+.13*seed)*xn,v.y,v.z+(.39+.13*seed)*zn);
   const from=prev;prev=b;
   mist(v,axis+PI/2,0xf6d698,start,1.23);
   emit(.7,(t,f)=>{
    const q=vec(b.x+.1*sin(j),v.y+1.18+.12*seed,b.z);
    streak(b,q,.067,amber,kick(f));spot(b,.89,0xff9a41,kick(f));
    if(from)streak(from,b,.084,amber,kick(f));
    for(const sign of [1,-1]){
     const a=axis+sign*(1.12+.7*seed),end=vec(b.x+cos(a)*(.5+seed),v.y,b.z+sin(a)*(.5+seed));
     streak(b,end,.054,amber,kick(f))
    }
   },start);
   if(j%2===0)spray(v,amber,5,.49);
  }
 }
 function collapse(w){
  const a=atan2(w.xn,-w.zn);
  for(let i=0;i<15;i++){
   const v=at(w.parts?w.parts[floor(i*w.parts.length/15)]:offsetXZ(w,a,w.l*(2*i/14-1)),.05);
   mist(v,a+(i%2?-1:1)*1.57,0xd8bf93,.033,1.55);
   emit(.64,(t,f)=>{
    const h=1.22+2.71*t-9.7*t*t;
    const x=v.x+.88*cos(i)*t,z=v.z+.88*sin(i)*t;
    const pt=vec(x,v.y+max(0,h),z);
    streak(pt,vec(x+.32*sin(t*9+i),pt.y+.35*cos(t*9+i),z+.29),.23,0x987654,kick(f),5)
   })
  }
 }
 // Sample sockets AFTER the current mixer and locomotion layers. The trail is in world space.
 let sockets=null,activeSign=null;
 const handKeys=new Set(['attack','backhand','thrust','broadCut','stepFinish','skimmingCut']);
 const inkFor={wallCast:amber,cureCast:leaf,windCast:sea,pullCast:violet,alignSteel:amber,pinStar:amber,sendStar:amber,tideCast:leaf};
 const signs=[];
 // One small additive strip batch complements the existing broad blade, hit and flight ribbons.
 // It lives in world space (incl. mountain height), never in the camera or actor's local space.
 let breath=null,breathRig=null,breathSeal=false
 const sealNames=new Set(['gatherSteel','swordGuide','reverseGuide','lowerBlade'])
 function releaseBreath(){
  breath?.dispose();breath=breathRig=null;breathSeal=false
 }
 function sampleBreath(p){
  if(breathRig&&breathRig!==p.skeleton)releaseBreath()
  if(!p.skeleton||typeof makeLingSpirit!=='function')return
  const sample=p.motionSample?.()
  const take=p.currentTake?.()||'',key=(sample?.key||take).replace(/Top$/,'')
  const hand=handKeys.has(key)
  // A left-hand command can share the pose with a manual cut. Read the secondary
  // gesture instead of restarting the right-hand track when its phase changes.
  const gesture=p.gesture?.()
  const orderKey=sealNames.has(gesture)?gesture:sealNames.has(key)?key:''
  breathSeal=!!orderKey
  if(!hand&&!orderKey){breath?.clear();return}
  if(!breath){breath=makeLingSpirit(T,scene,p);breathRig=p.skeleton}
  const action=p.moves?.[take],phase=sample?.phase??(action?clamp(action.time/action.getClip().duration):0)
  const c=p.sword?.order,turn=c?.kind==='rain'?.18+c.n*1.08/(2*c.n-1):0
  const g=orderKey===key?phase:turn?clamp(orderKey==='gatherSteel'?c.elapsed/.18:
   orderKey==='swordGuide'?(c.elapsed-.18)/(turn-.18):(c.elapsed-turn)/(1.32-turn)):0
  breath.update({key,phase,orderKey,orderPhase:g,clock:time,studio:false})
 }
 function sampleHands(p){
  if(!p.skeleton)return;
  if(sockets?.rig!==p.skeleton){
   const joint=k=>p.skeleton.bones.find(b=>b.name===k);
   sockets={rig:p.skeleton,weapon:joint('Weapon'),palm:joint('Wrist_L'),finger:joint('Digit1_L')};
   signs.length=strokes.length=0
  }
  const {weapon,palm,finger}=sockets;if(!weapon||!palm||!finger)return;
  const key=(p.currentTake?.()||'').replace(/Top$/,''),gesture=p.gesture?.();
  const sample=(bone,pt=vec(0,0,0))=>{bone.updateWorldMatrix(true,false);return pt.applyMatrix4(bone.matrixWorld)};
  while(strokes.length&&time-strokes[0].t>.155)strokes.shift();
  while(signs.length&&time-signs[0].t>.17)signs.shift();
  if(handKeys.has(key)){
   // Jian steel root and tip in the editor's Weapon bind space.
   const v=sample(weapon,vec(1.033,-.511,.285));
   const a=vec(.127,-.077,.039).applyMatrix4(weapon.matrixWorld);
   const prev=strokes.at(-1);
   if(prev&&prev.key!==key&&key!=='stepFinish')strokes.length=0;
   const speed=prev?v.distanceTo(prev.v)/max(.001,time-prev.t):0;
   strokes.push({v,a,key,t:time,speed});
   if(prev&&speed>14&&prev.speed<=14)spray(v,key==='backhand'?amber:pearl,6,.47,2.8,atan2(v.z-prev.v.z,v.x-prev.v.x))
  }
  if(gesture){
   const v=sample(finger),a=sample(palm),c=gesture==='array'?p.sword.field?.color||amber:inkFor[gesture]||sea;
   const q=v.clone().addScaledVector(v.clone().sub(a),.25);
   if(gesture!==activeSign){
    if(!activeSign)signs.length=0;
    if(gesture==='sendStar'||gesture==='reverseGuide')spray(q,c,7,.57,2,p.dir)
   }
   signs.push({v:q,a,c,t:time,gesture})
  }
  activeSign=gesture
 }
 function hands(p){
  if(strokes.length>1){
   const {v,a,key,speed}=strokes.at(-1),col=key==='backhand'?0xffd990:key==='broadCut'?amber:sea;
   const gain=(.48+.46*clamp(speed/19))*clamp(1-(time-strokes.at(-1).t)/.155);
   for(let i=0;i<3;i++){
    strip(i===1?pearl:col,gain*(i===2?.43:1),i===0?6:1);
    for(const pt of strokes){
     const {v,a,t}=pt,age=(time-t)/.155;
     const center=i===0?.37:i===1?.045:.77,half=i===0?.48:i===1?.082:.04;
     knot(lerp(v.x,a.x,center),lerp(v.y,a.y,center),lerp(v.z,a.z,center),
       (a.x-v.x)*half,(a.y-v.y)*half,(a.z-v.z)*half,1-age,clamp(1-age)**1.3)
    }
   }
   streak(a,v,.126,pearl,gain);star(v,.43,col,gain*.96,p.dir);
   const bottom=at(v,.117);spot(bottom,.84,col,gain*.39,3,.45)
  }
  if(!signs.length)return;
  const {v,a,c,t,gesture}=signs.at(-1),w=clamp(1-(time-t)/.17);
  const power=w*(gesture==='pinStar'||gesture==='sendStar'?1:.76);
  const r=gesture==='array'?.63:.39;
  strip(c,power,6);
  for(const q of signs){
   const u=1-(time-q.t)/.17;
   knot(q.v.x,q.v.y,q.v.z,.072*u,.16*u,.1*u,u,u)
  }
  spot(v,r*2.3,c,.76*power);star(v,r,c,power*1.14,time*3.7);
  streak(a,v,.064,pearl,power);
  if(!breathSeal)for(let i=0;i<3;i++){
   const phase=tau*i/3+time*5;
   circle(v,r*.72,c,.052,power,phase,1.72,.14);
   const b=vec(v.x+r*cos(phase),v.y+.23*sin(phase),v.z+r*sin(phase));
   spot(b,.12,amber,power)
  }
  const order=p.sword.order;
  if(order&&['gatherSteel','reverseGuide','swordGuide','tideCast','sendStar'].includes(gesture)){
   for(const [i,b] of p.sword.blades.entries()){
    if(i>=4)break;
    const q=b.m.position;strip(i%2?c:pearl,.52*power,1);
    for(let j=0;j<=14;j++){
     const u=j/14,s=bell(u),y=lerp(v.y,q.y,u)+s*(.86+i*.15);
     knot(lerp(v.x,q.x,u)+s*.4,y,lerp(v.z,q.z,u)-s*.48,.02,.058,.03,u,(1-u)*(.62+.37*cos(u*14-time*27)))
    }
   }
  }
 }
 function tick(p){
  rise(p);
  for(const [e,h] of contacts)if(time-h.start>=h.life)contacts.delete(e);
  for(let i=memory.length-1;i>=0;i--)if(time-memory[i].start>=memory[i].life)memory.splice(i,1);
  for(const [key,track] of tracks){
   while(track.path.length&&time-track.path[0].t>track.duration)track.path.shift();
   if(!track.path.length)tracks.delete(key)
  }
  for(let j=ghosts.length-1;j>=0;j--){
   const o=ghosts[j],u=(time-o.t)/.243;
   if(u>=1){o.ghost.releaseSkin();ghosts.splice(j,1)}
   else for(const m of o.mats)m.opacity=.19*(1-u)*(1-u)
  }
  sampleHands(p);sampleBreath(p)
 }
 let showLight=true;
 function draw(){
  restoreFlashes();
  count=used=skipped=0;meshFX.visible=false;
  breath?.setVisible(showLight&&!!player?.sword);
  for(const {ghost} of ghosts)ghost.group.visible=showLight;
  if(!player?.sword||!showLight)return;
  mat.uniforms.clockFX.value=time;
  formation(player);if(player.sword.wind>time)wind(player);
  if(player.sword.order)orderGuide(player,player.sword.order);
  for(const b of player.sword.buds)blossom(b);
  for(const t of tracks.values())if(t.kind==='rain')sweptSteel(t);else trackDraw(t);
  hands(player);
  for(const e of memory){
   const age=time-e.start;if(age>=0&&age<e.life)e.fn(age,age/e.life)
  }
  drawContacts();
  if(!used){restoreFlashes();return}
  geo.setDrawRange(0,used);
  if(data.clearUpdateRanges){
   data.clearUpdateRanges();data.addUpdateRange(0,count*10);
   index.clearUpdateRanges();index.addUpdateRange(0,used)
  }
  data.needsUpdate=true;index.needsUpdate=true;meshFX.visible=true
 }
 function clear(){
  releaseBreath();
  for(const e of ghosts)e.ghost.releaseSkin();
  memory.length=ghosts.length=strokes.length=0;tracks.clear();sockets=activeSign=null;signs.length=0;
  restoreFlashes();contacts.clear();hitSerial=0;
  count=used=serial=refused=skipped=0;meshFX.visible=false;geo.setDrawRange(0,0)
 }
 return {cut,impact,beam,swordMesh,dash,flight,coast,release,diagramCast,orderTrail,danceTrail,danceBeat,spiralBeat,spearCross,eye,brand,flare,pulse,healFX,pull,wall,collapse,tick,draw,clear,
  light:on=>{showLight=on;breath?.setVisible(on)},stats:()=>({contacts:contacts.size,impacts:hitSerial,steel:strokes.length,fingers:signs.length,vertices:count,triangles:used/3,refused,overflow:skipped,bursts:memory.length,trails:tracks.size,ghosts:ghosts.length})}
})();










const swordPaths=[['挥剑','sweep'],['瞬身斩','blink'],['御剑','fleet'],['剑令','edict'],['阵法','circle'],['术法','spell']];
const jade=0x66ffee,gilt=0xffcb65,stoneGeo=new T.BoxGeometry(1,1,1);
const pointer={x:0,y:0},ray=new T.Raycaster(),ground=new T.Plane(vec(0,1,0),0);
function aim(){
 ray.setFromCamera(pointer,cam);
 if(player?.fnd)return mountain.cursor(ray.ray);
 const v=ray.ray.intersectPlane(ground,vec(0,0,0));
 return {x:clamp(v.x,-border,border),z:clamp(v.z,-border,border)}
}
function initSword(p){
 p.book={...profile().sect};
 p.lines=['sweep','blink','fleet','edict','circle',spellIds[p.book.q],spellIds[p.book.r]];
 if(p.prefer==='spell')p.prefer=p.lines[5];
 for(const k of [...p.lines,'second'])p.mods[k]=0;
 p.sword={blades:[],jobs:[],buds:[],swings:0,cd:{rain:0,pierce:0,recall:0,spiral:0,cure:0,wall:0,wind:0,pullCast:0}};initReading(p);
}
function training(p,k){return p.fnd?(['edict','spell'].includes(k)?1+fVal(p,3)/100:1):1+(p.book[k]-1)*.01}
function later(delay,fn){player.sword.jobs.push({due:time+delay,fn})}
function hurtArea(o,r,d,freeze=0){
 for(const e of alive)if(e.hp>0&&dist(e,o)<=r+e.r){
  if(d>0)harm(e,d,'pulse',swordAngle(o,e));if(freeze&&!e.boss)e.root=time+freeze
 }
}
function segmentDistance(o,a,b){
 const x=b.x-a.x,z=b.z-a.z,t=clamp(((o.x-a.x)*x+(o.z-a.z)*z)/(x*x+z*z||1));
 return hypot(o.x-a.x-x*t,o.z-a.z-z*t)
}
function trace(a,b,color=jade,width=.16){
 if(player?.sword)return swordFX.beam(a,b,color,width);
 const v=effect(pad,color,(a.x+b.x)/2,.79,(a.z+b.z)/2,.22,1,1,.9);
 v.len=dist(a,b);v.width=width;v.m.scale.set(v.len,1,width);v.m.rotation.y=-atan2(b.z-a.z,b.x-a.x)
}
function sweep(o,angle,inner,outer,arc,dmg,role='echo'){
 const back=role==='hand'&&!player.t.wide&&player.sword.swings%2;
 const axis=role==='thrust'?angle:angle+(back?1:-1)*PI/2;
 for(const e of alive){
  const d=dist(o,e);
  if(d>outer+e.r||d+e.r<inner)continue;
  if(e.ward?wardInArc(e,o,angle,inner,outer,arc):(e.x-o.x)*cos(angle)+(e.z-o.z)*sin(angle)>=d*cos(arc/2)-e.r)harm(e,dmg,role,axis)
 }
 swordFX.cut(o,angle,inner,outer,arc,role);
 snd('JianAir2',.38,inner?1.4:1.05)
}
function swordAttack(p){
 const t=aim(),a=atan2(t.z-p.z,t.x-p.x),s=p.sword,k=p.mods.sweep,o={x:p.x,z:p.z},r=((k?3.4:p.fnd?3:2.6)+(p.t.long?1.3:0)-(p.t.wide?.5:0))*reach(p)*(recallActive(p)?1.6:1),arc=((k?130:p.fnd?100:80)-(p.t.long?28:0)+(p.t.wide?65:0))*PI/180;
 p.dir=a;p.cd=p.gap*(k>=2?.85:1)*(swift(p)||s.wind>time&&learned(p,'wind',5)?.65:1);p.attack=.35;
 sweep(o,a,0,r,arc,p.power*training(p,'sweep'),p.t.long?'thrust':'hand');
 s.swings++;if(p.fnd)parallelCuts(p,o,a,r,arc);p.cue?.(p.t.long?'thrust':p.t.wide?'broadCut':s.swings%2?'attack':'backhand',min(.45,p.cd));onHandCut(p,o,a,r,arc);pagesCut(p,o,a,r,arc);
 if(p.t.cut&&s.swings%3===0)later(.18,()=>sweep(o,a,r,r*2,arc,24));
 if((k>=3||learned(p,'sweep',4))&&s.swings%(learned(p,'sweep',6)?2:learned(p,'sweep',4)?3:4)===0){
  for(let i=0;i<(learned(p,'sweep',5)?5:learned(p,'sweep',4)?2:1);i++)later(.5+i*.12,()=>sweep(o,a,i<2?0:r,i<2?r:2*r,arc,19))
 }
}
function blinkCooldown(p){return p.fnd?5/training(p,'spell'):learned(p,'blink',4)?3:p.mods.blink>=2?4:5}
function blinkRange(p){return 3*(preset.travel.dashRange+(p.t.strideBlade?1.8:0))}
function blink(p){
 if(p.roll>0||p.dash>0)return;
 // Capture the ground point once. Subsequent mouse and movement input cannot steer this cut.
 const t=aim(),a=swordAngle(p,t),length=min(dist(p,t),blinkRange(p));
 if(length<.001)return;
 p.cue?.('skimmingCut',preset.travel.dashTime,3);
 p.sword.dash={o:pos(p),a,length,aimed:true,hit:new Set()};
 p.dash=preset.travel.dashTime;p.dir=a;p.roll=blinkCooldown(p);p.guard=max(p.guard,.35);p.attack=0;
 snd(preset.travel.dashSfx,.6)
}
function stepBlink(p,dt){
 const {a,o,hit,length,aimed}=p.sword.dash,prev=pos(p);
 p.dash=max(0,p.dash-dt);
 const u=1-p.dash/preset.travel.dashTime,d=length*u*(1.6-.6*u);
 const end=offsetXZ(o,a,d);
 if(p.fnd&&aimed){
  // Stop at the last clear point on the ray, without sliding around a wall or jumping thin barriers.
  const n=Math.ceil(dist(prev,end)/.16);
  for(let i=1;i<=n;i++){
   const x=lerp(prev.x,end.x,i/n),z=lerp(prev.z,end.z,i/n);
   if(!mountain.ok(x,z)){p.dash=0;break}
   p.x=x;p.z=z
  }
 }else if(p.fnd)mountain.slide(p,end.x,end.z);
 else{p.x=clamp(end.x,-border,border);p.z=clamp(end.z,-border,border)}
 swordFX.dash(p,prev);
 for(const e of alive)if(!hit.has(e)&&segmentDistance(e,prev,p)<e.r+.72*reach(p)){hit.add(e);harm(e,(p.mods.blink>=3?65:45)*training(p,'blink'),'dash',a)}
 if(p.dash>0)return;
 if(aimed)p.cue?.('stepFinish',.25,3);
 const b=pos(p);p.sword.dash=null;onBlinkEnd(p,o,b,hit);pagesDash(p,o,b,hit);
 if(p.t.surge){hurtArea(b,4,42);ripple(b.x,b.z,gilt,4)}p.attack=.2;
 if(p.t.rush)later(.12,()=>{trace(b,o);for(const e of alive)if(segmentDistance(e,o,b)<e.r+.72)harm(e,22,'dash',a+PI)});
 if(p.t.wake)later(.25,()=>{hurtArea(o,3,33);ripple(o.x,o.z,jade,3)});
 const cut=()=>sweep(b,a,0,2.9,tau,26);
 if(p.fnd){
  for(let i=0;i<fVal(p,16);i++)later(.04+i*.12,()=>sweep(b,a,0,2.9*reach(p),tau,p.power));
  if(repeatCast(p))later(.15,()=>artLine(o,b,45,.72*reach(p)))
 }
 if(p.mods.blink)cut();if(learned(p,'blink',5))for(let i=0;i<3;i++)later(.5+i*.14,cut)
}
function blade(p,i,role='carry',slot=i){
 const identity=swordForge.appearance(role,slot,p.book.bladeOrder);
 const m=swordFX.swordMesh(identity.skinId);
 return {m,...identity,x:p.x,z:p.z,docked:role==='carry'||role==='array',ready:time+i*.08}
}
function resetGlide(b){
 b.glide=null;b.docked=false;b.m.rotation.x=.31;b.m.rotation.z=0
}
function fly(b,t,speed,dmg,kind){
 resetGlide(b);
 b.path={t,speed,dmg,kind,hit:new Set()};b.m.rotation.y=-swordAngle(b,t);
 // Ease out of a fast first stroke, reaching the endpoint in the original flight time.
 if(kind==='auto'||kind==='recall'||kind==='return'){
  b.path.span=dist(b,t)||.001;b.path.travel=0
 }
}
function patrolPoint(b,p,targets){
 // Lock one swept segment just before release. Never steer a live attack toward a moving enemy.
 let best=null,score=-Infinity;
 for(const e of targets){
  const a=atan2(e.z-b.z,e.x-b.x),l=min(32,max(12,dist(b,e)+3));
  const t=p.fnd?offsetXZ(b,a,l):{x:clamp(b.x+cos(a)*l,-82,82),z:clamp(b.z+sin(a)*l,-82,82)};
  let n=-.004*dist(p,t)+(p.t.hunt&&e.boss?100:0);
  for(const u of targets)if(segmentDistance(u,b,t)<=u.r+.42*reach(p))n+=p.mods.fleet>=2&&u.covered?.55:1;
  if(n>score){score=n;best=t}
 }
 return best
}
function coverLane(b,p,targets,t){
 for(const e of targets)if(segmentDistance(e,b,t)<=e.r+.42*reach(p))e.covered=true
}
function patrol(b,p,targets,best=patrolPoint(b,p,targets)){
 if(best){
  coverLane(b,p,targets,best);
  fly(b,best,29*tempo(p),p.fnd?Deck.coeff.flight*100:14*training(p,'fleet'),'auto');
  const from=pos(b);bladeMark(p,from,best);
  if(p.t.swarm)later(.25,()=>artLine(from,best,13,.38,jade));
  if(p.t.crescent){
   const len=dist(from,best)||1;
   b.side=-(b.side||1);
   b.path.curve={from,len,dx:b.side*(best.z-b.z)/len,dz:b.side*(b.x-best.x)/len}
  }
 }else if(dist(b,p)>2)fly(b,pos(p),22,0,'return');
 else b.docked=true;
 b.ready=time+.18;
 if(p.fnd&&best)b.path.next=time+1.6/tempo(p)/(swift(p)?1.5:1)
}
// Coast is real displacement without a hit set. It can be interrupted by any sword order.
function coastBlade(b,f,i,back){
 const a=-b.m.rotation.y,sign=b.bankSign=-(b.bankSign||(i%2?-1:1));
 const until=back?time+.23:max(time+.105,b.ready);
 b.glide={origin:pos(b),a,sign,back,start:time-(f.after||0),until,pivot:min(.1,(until-time)*.49),speed:min(43,f.speed),height:b.m.position.y};
 b.path=null
}
function coastPoint(g,t){
 // Tangential overshoot decays into a curved cross-drift while the attack recovers.
 const brake=.056*(1-Math.exp(-t/.056)),turn=(t-brake)*1.67;
 const front=g.speed*brake+1.72*(sin(.37+turn)-sin(.37));
 const cross=g.sign*1.72*(cos(.37)-cos(.37+turn));
 const x=cos(g.a),z=sin(g.a);
 return {x:g.origin.x+x*front-z*cross,z:g.origin.z+z*front+x*cross}
}
function glideStep(b,p,targets,i){
 const g=b.glide,age=time-g.start;
 const t=min(age,g.until-g.start),left=g.until-time;
 const q=coastPoint(g,t),yaw=g.a+g.sign*(.19+.94*(1-Math.exp(-2.5*t)))*(1-Math.exp(-t/.14));
 const u=clamp(1-left/g.pivot),snap=u*u*(3-2*u);
 if(u>0&&!g.tip){
  g.tip=coastPoint(g,g.until-g.start);
  g.target=g.back?pos(p):patrolPoint(g.tip,p,targets);
  const aim=g.target||pos(p),a=swordAngle(g.tip,aim),l=dist(g.tip,aim)||1;
  // Aim along the outgoing tangent, including the first bend of a crescent sword.
  const bend=g.target&&!g.back&&p.t.crescent?(b.side||1)*Math.atan(PI*min(.12,1.6/l)):0;
  g.yaw=yaw;g.angle=atan2(sin(a+bend-yaw),cos(a+bend-yaw));
 }
 if(g.target&&!g.back)coverLane(g.tip,p,targets,g.target);
 const facing=g.tip?g.yaw+snap*g.angle:yaw;
 b.x=q.x;b.z=q.z;
 const bank=sin(PI*u),lift=(1-Math.exp(-t/.09))*(1-snap);
 const h=lerp(g.height,.85+.12*sin(time*5+i),clamp(t*8))+.37*lift+.14*bank;
 b.m.position.set(q.x,h,q.z);
 b.m.rotation.set(.31+g.sign*(.32*lift+.94*bank),-facing,.16*lift-.29*bank,'YXZ');
 swordFX.coast(b,g,facing,h,u);
 if(left>1e-8)return;
 resetGlide(b);
 if(g.back)fly(b,g.target,32,9,'recall');
 else patrol(b,p,targets,g.target);
 if(b.path&&b.path.dmg)swordFX.release(b,facing,h)
}
function bladeProgress(b,f,dt){
 if(!f.span)return min(1,dt*f.speed/(dist(b,f.t)||.001));
 const u=min(1,(f.travel+=dt*f.speed)/f.span);
 // Spend the unused part of the arrival frame coasting instead of losing one frame of velocity.
 if(u===1)f.after=max(0,(f.travel-f.span)/f.speed);
 const progress=u+.92*u*(1-u)**5;
 if(f.curve)return progress;
 const old=f.progress||0;f.progress=progress;
 return u===1?1:(progress-old)/(1-old)
}
function syncBladeCount(p){
 const s=p.sword,k=p.mods.fleet;
 const count=1+fVal(p,8)+Number(k>=1)+[5,6,7].filter(n=>learned(p,'fleet',n)).length;
 const circle=diagramSwords(p),borrow=s.field?.borrow>time,tomb=s.field?.tomb>time;
 const mask=circle+(borrow?8:0)+(tomb?16:0);
 if(count===s.carryCount&&mask===s.loanMask)return;
 // Preserve in-flight paths when a new card is taken or one kind of loan expires.
 const old=new Map(s.blades.map(b=>[b.uid,b]));
 s.blades.length=0;
 function keep(role,slot){
  const key=role+':'+slot;
  s.blades.push(old.get(key)??blade(p,s.blades.length,role,slot));old.delete(key)
 }
 for(let i=0;i<count;i++)keep('carry',i);
 for(let i=0;i<circle;i++)keep('array',i);
 if(borrow)keep('array',5);
 if(tomb){keep('array',6);keep('array',7)}
 for(const b of old.values())removeSwordMesh(b.m);
 s.carryCount=count;s.loanMask=mask
}
// Saved order slots stay stable. The area has a boundary but no shared flight waypoint.
function recallActive(p){return p.sword?.order?.kind==='recall'}
function endSwordOrder(p,c){
 const s=p.sword;
 for(const b of s.blades){
  if(c.kind==='rain'){b.m.scale.setScalar(b.path.size);b.m.rotation.x=.31}
  b.path=null;b.queue=[];b.ready=time;b.m.rotation.z=0
 }
 finishOrder(p,c);s.order=null;if(p.t.comet)skyBlades(c.center);
 if(p.t.echoBlade)for(const b of s.blades)fly(b,pos(p),38,16,'echo')
}
const swordCooldown={rain:12,pierce:9,recall:9,spiral:12};
function command(p,kind){
 const s=p.sword,t=aim(),k=p.mods.edict;
 if(s.cd[kind]>0)return;
 if(s.order){message('剑令执行中',.6);return}
 syncBladeCount(p);
 s.cd[kind]=swordCooldown[kind]*(k>=3?.75:1)/training(p,'edict');
 const c=s.order={kind,t,k,start:time,center:kind==='recall'||kind==='spiral'?pos(p):t,round:0,elapsed:0};
 if(hasEdict(p,6)){
  c.names=[blade(p,1,'skill',0),blade(p,3,'skill',1)];s.blades.push(...c.names)
 }
 s.orbit=null;onSwordOrder(p,c.center);
 c.repeat=repeatCast(p);
 c.n=s.blades.length;
 p.dir=swordAngle(p,t);p.cue?.(kind==='rain'?'gatherSteel':kind==='pierce'?'alignSteel':'tideCast',kind==='rain'?.18:kind==='pierce'?.19:.95,2);
 snd('Mark',.54);
 const extra=fVal(p,12);
 if(kind==='rain'){
  c.radius=(k?13.5:9)*reach(p)*(p.t.gather?1.1:1);
  c.rounds=2*c.n;c.duration=1.32;c.stage='dance';
  // Bonus rounds improve the existing strikes. Keep exactly 2N damage events, including replays.
  c.damage=(34+8*extra+(k>=2?16:0)+(p.t.splitSky?8:0)+(hasEdict(p,7)?(hasEdict(p,9)?16:8):0)+(learned(p,'fleet',9)?8:0))*(hasEdict(p,4)?1.3:1);
  message('万剑纵横　'+c.n+' 柄 · '+c.rounds+' 击',1.15)
 }else if(kind==='recall'||kind==='spiral'){
  const expand=kind==='spiral';
  c.laps=3+extra;c.total=c.laps*c.n;c.beats=0;c.cycle=0;c.stage='gather';
  c.gather=.20;c.interval=expand?.38:.34;c.offset=.74;
  c.limit=(expand?18:3.65)*reach(p);c.inner=1.45;c.radius=ringRadius(c,0);
  c.damage=((expand?13:18)+5*min(2,c.k)+(p.t.splitSky?12:0))*(hasEdict(p,4)?1.3:1)*(c.repeat?2:1);
  message(expand?'剑灵旋身　'+c.laps+' 圈 × '+c.n+' 剑　·　'+c.total+' 击':'回澜 · 剑令环　'+c.laps+' 圈　·　移速 +40%　挥剑 +60%',1.25)
 }else{c.stage='back';c.hold=.2}
 for(const [i,b] of s.blades.entries()){
  if(!b.path&&dist(b,p)<.52&&b.m.position.y>0){b.x=b.m.position.x;b.z=b.m.position.z}
  resetGlide(b);b.queue=[];b.path=null;
  if(kind!=='pierce'){
   b.path={kind,from:pos(b),h:b.m.position.y||.9,hit:new Set(),lap:-1};
   if(kind==='rain')Object.assign(b.path,{yaw:b.m.rotation.y,size:b.m.scale.x});
   continue
  }
  const a=dist(b,t)<.1?i*2.4:swordAngle(t,b);
  const point=r=>offsetXZ(t,a,r);
  if(p.fnd||k)fly(b,point(10),90,0,'back');
  const passes=p.fnd?1+extra:k>=2?2:1;
  const n=passes+(p.t.splitSky?2:0);
  for(let j=0;j<n;j++)b.queue.push([point(j%2?10:-12),108,j>=passes?35:j&&!p.fnd?48:66,'pierce']);
  if(c.repeat)for(let j=0;j<passes;j++)b.queue.push([point((n+j)%2?10:-12),108,66,'pierce'])
 }
}
function moveOrderedSword(b,q,h,c){
 const dx=q.x-b.x,dz=q.z-b.z,dy=h-b.m.position.y;
 b.x=q.x;b.z=q.z;b.m.position.set(q.x,h,q.z);
 if(hypot(dx,dz)>.001){
  b.m.rotation.y=-atan2(dz,dx);b.m.rotation.z=atan2(dy,hypot(dx,dz))
 }
 swordFX.orderTrail(b,c)
}
// The formation defines a volume, not a waypoint. Each blade sweeps its own
// precessing ellipse. The changing plane of the blade is independent of its velocity.
function dancePose(b,c,i,t){
 const path=b.path,from=path.from,sign=i%2?-1:1,seed=i*2.39996323;
 const u=clamp(t/c.duration),s=clamp(t/.17),e=clamp((1-u)/.105);
 const take=s*s*(3-2*s),mix=take*e*e*(3-2*e);
 const phase=seed+.63+sign*(tau*(1.82+.28*cos(i*1.71))*u+.22*sin(tau*u+seed));
 const axis=seed+.18+sign*(2.48*u+.37*sin(tau*u+seed)),x=cos(axis),z=sin(axis);
 // Changing offsets keep the trajectories from collapsing into a single hub.
 const along=.685*cos(phase)+.071*sin(2*phase+seed);
 const across=(.3+.11*cos(seed+u*tau))*sin(phase)+.097*sin(2*phase-seed);
 const drift=seed*1.72-2.8*u;
 const dx=c.radius*(x*along-z*across+.154*cos(drift));
 const dz=c.radius*(z*along+x*across+.154*sin(drift));
 b.x=lerp(from.x,c.center.x+dx,take);b.z=lerp(from.z,c.center.z+dz,take);
 const rise=.5+.421*sin(phase+.64*cos(seed))+.079*cos(phase*2+seed);
 const height=1.29+min(7.1,c.radius*.62)*rise;
 const wind=-axis+sign*.86*sin(phase+.44),arc=wind-path.yaw;
 const spin=sign*(tau*(3+i%3)*u+.48*mix*(sin(phase)-sin(seed+.63)));
 const bank=.31+mix*(sign*(.56+.68*sin(phase*.83+seed))-.31);
 const yaw=path.yaw+take*atan2(sin(arc),cos(arc));
 b.m.rotation.set(bank,yaw,spin,'YXZ');
 b.m.scale.setScalar(path.size*(1+.22*mix));
 const h=max(.23+abs(sin(spin)*cos(bank))*1.43,lerp(lerp(path.h,.96,take),height,mix));
 b.m.position.set(b.x,h,b.z);
}
function danceStep(p,c,dt){
 const start=c.elapsed,t=c.elapsed=min(c.duration,start+dt);
 // Sample the blade edges between simulation ticks so even a fast reversal produces a continuous sweep.
 const steps=max(1,Math.ceil((t-start)*120-1e-7));
 for(const [i,b] of p.sword.blades.entries()){
  for(let k=1;k<=steps;k++){
   const sample=lerp(start,t,k/steps);
   dancePose(b,c,i,sample);
   swordFX.danceTrail(b,i,c,time-t+sample)
  }
 }
 // Re-evaluate targets on every beat, independent of meshes, display FPS and individual paths.
 while(c.round<c.rounds&&t+1e-8>=.18+c.round*(c.duration-.24)/(c.rounds-1)){
  const last=++c.round===c.rounds;
  const damage=(c.damage+(last&&p.t.rainfire?33:0)+(c.round===1&&p.t.edictFlow?22:0))*(c.repeat?2:1);
  for(const e of alive)if(e.hp>0&&dist(c.center,e)<=c.radius+e.r){
   if(!e.boss&&!e.ward){
    if(hasEdict(p,5))e.stopTime=time+.45;
    if(last&&hasEdict(p,8))e.root=time+.4
   }
   harm(e,damage,'dance',c.round*2.4+swordAngle(c.center,e))
  }
  c.flash=time;swordFX.danceBeat(c);
  if(!p.dash&&(c.round===1||c.round===c.n+1)){
   const returnAt=.18+c.n*(c.duration-.24)/(c.rounds-1);
   p.cue?.(c.round===1?'swordGuide':'reverseGuide',c.round===1?returnAt-.18:max(.16,c.duration-returnAt),2)
  }
  snd(c.round%2?'JianAir2':'JianAir0',.36,1.08,0,.085)
 }
 if(t>=c.duration-1e-8){if(!p.dash)p.cue?.('lowerBlade',.24,2);endSwordOrder(p,c)}
}
// Both orders follow the caster. The ring has blade contact damage, the expanding
// order schedules one area hit per blade per lap, using the radius at that instant.
function ringRadius(c,turns){
 if(c.kind==='recall')return c.limit;
 const u=clamp(turns/c.laps);
 return lerp(c.inner,c.limit,u*(1.26-.26*u))
}
function ringAngle(c,i,turns){return c.offset+tau*(i/c.n+turns)}
function ringFeedback(c){
 const label=c.kind==='spiral'?'剑灵旋身':'回澜 · 剑令环';
 if(c.stage==='gather')return label+'　·　收剑入轨';
 const detail=c.kind==='spiral'?c.beats+' / '+c.total+' 击':'移速 +40%　挥剑 +60%';
 return label+'　'+c.round+' / '+c.laps+' 圈　·　'+c.radius.toFixed(c.kind==='recall'?2:1)+' 米　·　'+detail
}
function lingOrderRingStep(p,c,dt){
 const expanding=c.kind==='spiral',duration=c.gather+c.laps*c.interval;
 const prev=c.elapsed,t=c.elapsed=min(duration,prev+dt),join=clamp(t/c.gather);
 const from=c.center;
 c.center=pos(p);c.stage=join<1?'gather':'orbit';
 const before=max(0,(prev-c.gather)/c.interval),cycle=c.cycle=clamp((t-c.gather)/c.interval,0,c.laps);
 c.radius=ringRadius(c,cycle);
 const lap=min(c.laps-1,floor(cycle));
 if(join===1&&c.round<=lap){c.round=lap+1;snd('JianAir1',.4,1.25)}
 // Resolve the centre at sub-frame boundaries, even while sprinting across an enemy.
 const centreAt=turn=>{
  const f=clamp((c.gather+c.interval*turn-prev)/(t-prev||1));
  return {x:lerp(from.x,p.x,f),z:lerp(from.z,p.z,f)}
 };
 for(const [i,b] of p.sword.blades.entries()){
  const f=b.path,angle=ringAngle(c,i,cycle)-.74*(1-join);
  const q=offsetXZ(p,angle,c.radius),v=1-(1-join)**3;
  const h=lerp(f.h,1.05+.38*sin(angle*2+i*.51),v);
  moveOrderedSword(b,{x:lerp(f.from.x,q.x,v),z:lerp(f.from.z,q.z,v)},h,c);
  if(join<1)continue;
  b.m.rotation.y=-angle-PI/2;
  if(expanding)continue;
  // Split segments crossing a lap boundary. Gathering must never deal contact damage.
  for(let a=before;a<cycle-1e-8;){
   const turn=floor(a),end=min(cycle,turn+1,a+1/32);
   if(f.lap!==turn){f.hit.clear();f.lap=turn}
   const u=offsetXZ(centreAt(a),ringAngle(c,i,a),c.radius),w=offsetXZ(centreAt(end),ringAngle(c,i,end),c.radius);
   for(const e of alive)if(e.hp>0&&!f.hit.has(e)&&segmentDistance(e,u,w)<=e.r+.7*reach(p)){
    f.hit.add(e);harm(e,c.damage,'ring',swordAngle(u,w));
    if(hasEdict(p,5)&&!e.boss){const dir=swordAngle(p,e);e.x+=cos(dir);e.z+=sin(dir)}
   }
   a=end
  }
 }
 if(expanding)while(c.beats<c.total&&c.beats+1<=cycle*c.n+1e-7){
  const turn=++c.beats/c.n,origin=centreAt(turn),radius=ringRadius(c,turn);
  for(const e of alive)if(e.hp>0&&dist(origin,e)<=radius+e.r)harm(e,c.damage,'ring',swordAngle(origin,e)+PI/2);
  c.flash=time;
  swordFX.spiralBeat(c,origin,radius)
 }
 if(t>=duration-1e-8){
  if(expanding)message('剑灵旋身　'+c.laps+' 圈 × '+c.n+' 剑　·　'+c.beats+' 击',.85);
  endSwordOrder(p,c)
 }
}
function swordFlight(p,dt){
 const s=p.sword,c=s.order,k=p.mods.fleet;
 if(!c)syncBladeCount(p);
 const targets=alive.filter(e=>e.hp>0&&dist(e,p)<17+(e.ward?e.r:0));
 for(const e of targets)e.covered=false;pagesFlight(p,targets);
 if(c?.kind==='rain'){danceStep(p,c,dt);return}
 if(c?.kind==='recall'||c?.kind==='spiral'){lingOrderRingStep(p,c,dt);return}
 if(c?.stage==='back'&&s.blades.every(b=>!b.path)){
  c.stage='hold';c.launch=time+c.hold;if(!p.dash)p.cue?.('pinStar',c.hold,2);
  for(const b of s.blades)b.m.rotation.y=-swordAngle(b,c.t);
  snd('Guard',.42,1.32)
 }
 if(c?.stage==='hold'){
  if(time+1e-8<c.launch)return;
  c.stage='pierce';snd('JianArc',.66,1.28);if(!p.dash)p.cue?.('sendStar',.36,2)
 }
 for(const [i,b] of s.blades.entries()){
  if(orbitStep(p,b,dt))continue;
  if(b.glide){
   glideStep(b,p,targets,i);
   if(b.glide)continue
  }else if(!b.path){
   if(c&&c.stage==='pierce'&&b.queue?.length)fly(b,...b.queue.shift());
   else if(!c&&time>=b.ready)patrol(b,p,targets)
  }
  const f=b.path;
  if(f){
   const a=pos(b),curve=f.curve;
   const u=bladeProgress(b,f,dt);
   if(curve){
    const off=sin(PI*u)*min(1.6,curve.len*.12);
    b.x=lerp(curve.from.x,f.t.x,u)+curve.dx*off;b.z=lerp(curve.from.z,f.t.z,u)+curve.dz*off;
    b.m.rotation.y=-atan2(b.z-a.z,b.x-a.x)
   }else{b.x=lerp(b.x,f.t.x,u);b.z=lerp(b.z,f.t.z,u)}
   if(p.t.stoneEdge&&s.wall&&!f.rock&&f.kind==='auto'){
    const wall=nearWall(s.wall,b),[x,z]=wallLocal(wall,b);
    if(abs(x)<.45&&abs(z)<wall.l+.2){f.rock=true;hurtArea(b,3,34);ripple(b.x,b.z,gilt,3)}
   }
   if(c&&f.kind==='pierce'&&!c.struck&&segmentDistance(c.t,a,b)<.09){
    c.struck=true;swordFX.spearCross(c)
   }
   swordFX.flight(b,a,c);
   if(f.dmg)for(const e of alive)if(e.hp>0&&!f.hit.has(e)&&segmentDistance(e,a,b)<=e.r+.42*reach(p)){
    f.hit.add(e);harm(e,f.dmg*((e.boss||e.id==='rhino')&&f.kind==='pierce'&&hasEdict(p,5)?1.7:1)*(c&&hasEdict(p,4)?1.3:1),f.kind,swordAngle(a,b));
    if(f.kind==='auto'){
     swordArtHit(p,f,e);
     if(fVal(p,11)){
      const axis=swordAngle(a,b);
      for(let j=0;j<fVal(p,11);j++)later(.07*(j+1),()=>harm(e,Deck.coeff.flight*100,'repeat',axis))
     }
     if(!p.book.weapon&&!p.fnd)harm(e,2);
     if(p.book.weapon===1)e.chill=time+1.5;
     if(p.book.weapon===2)for(let j=1;j<=3;j++)later(.35*j,()=>harm(e,3));
     if(p.book.weapon===3){const other=alive.find(o=>o!==e&&o.hp>0&&dist(e,o)<4);if(other){trace(e,other,0xcc91ff);harm(other,12)}}
    }
    if(p.t.bind&&f.kind==='pierce'&&!e.boss)e.root=time+1;
    if(f.kind==='pierce'&&hasEdict(p,5)&&e.hp>0){
     const point=pos(e),a=swordAngle(b,f.t);
     later(.26,()=>sweep(point,a,0,1.9,tau,19))
    }
    if(k>=3&&f.kind==='auto'&&f.hit.size>=3)f.fast=true
   }
   if(u===1){
    b.path=null;b.ready=f.next??time+(k>=2?.4:.58)*(f.fast?.5:1)*(swift(p)?.55:1);
    if(!c&&f.kind==='auto')coastBlade(b,f,i,!!(p.t.return&&f.hit.size));
    else if(!c&&['recall','echo'].includes(f.kind)&&targets.length)coastBlade(b,f,i,false);
    else if(!c&&['recall','echo','return'].includes(f.kind))b.docked=true
   }
  }
  if(b.glide){glideStep(b,p,targets,i);continue}
  if(!b.path&&!c&&b.docked){
   // Blend returns into the moving escort ring instead of snapping out from its centre.
   const a=tau*i/s.blades.length+time*.83+PI,q=offsetXZ(p,a,1.49);
   const blend=min(1-Math.exp(-dt*10),dt*21/(dist(b,q)||1));
   b.x=lerp(b.x,q.x,blend);b.z=lerp(b.z,q.z,blend);
   const delta=-a-PI*.5-b.m.rotation.y;
   b.m.rotation.y+=atan2(sin(delta),cos(delta))*(1-Math.exp(-dt*15))
  }
  b.m.position.set(b.x,.85+.12*sin(time*5+i),b.z);
 }
 if(c&&s.blades.every(b=>!b.path&&!b.queue.length))endSwordOrder(p,c)
}
function removeSwordMesh(m){m.traverse(o=>{if(o.userData.own)o.geometry?.dispose();o.material?.dispose()});m.removeFromParent()}
function swift(p){return diagramHas(p,0,4)&&inCircle(p)}
function clearDiagram(p){
 const s=p.sword,f=s.field;
 s.buds=s.buds.filter(b=>{if(b.garden!==f)return true;removeSwordMesh(b.m);return false});
 removeSwordMesh(f.m);s.field=null
}
function inCircle(p){const f=p.sword.field;return f?.active&&dist(f,p)<=f.radius}
function arrayCast(p,counter=null){
 if(returnGate(p,p.sword.field)||p.wave>0)return;
 const pts=formationPoints(p);
 if(pts.length<eyeCount){message('此处过窄 · 移向开阔地布阵');return}
 if(p.sword.field)clearDiagram(p);
 p.cue?.('array',.81,2);const m=new T.Group();fx.add(m);p.wave=42/training(p,'spell');
 const f=p.sword.field={x:p.x,z:p.z,m,counter,refresh:fVal(p,15),points:[],radius:16,end:time+15,next:0,ticks:0,color:counter?0xf1b457:formations[p.book.array][2]};
 f.ring=mesh(halo,plain(f.color,.48),m,p.x,.12,p.z);f.ring.scale.setScalar(16);
 f.disc=mesh(disc,plain(f.color,.075),m,p.x,.11,p.z);f.disc.scale.setScalar(16);
 const elevation=p.fnd?mountain.stand(p.x,p.z):0;
 f.ring.position.y+=elevation;f.disc.position.y+=elevation;
 for(const {x,z} of pts){
  const ring=mesh(halo,plain(gilt),m,x,.21,z);ring.scale.setScalar(eyeRange);
  const gem=mesh(dust,plain(gilt),m,x,1,z);gem.scale.set(.33,.71,.33);
  if(p.fnd){ring.position.y+=mountain.stand(x,z);gem.position.y+=mountain.stand(x,z)}
  f.points.push({x,z,ring,gem})
 }
 swordFX.diagramCast(p,f);guideEye(p,f);message((counter?'破阵阵图':diagramLabel(p))+'　·　踏亮四枚金色阵眼',3);snd('Guard',.54)
}
function fieldStep(p,dt){
 const s=p.sword,f=s.field,k=p.mods.circle;
 if(!f)return;
 f.radius=(k>=2?19:16)*reach(p);
 if(p.fnd)fitFoundationField(f);else{f.ring.scale.setScalar(f.radius);f.disc.scale.setScalar(f.radius)}
 if(swift(p))p.roll-=dt*(k?.65:.35);
 if(time>=f.end){
  if(!f.active)p.wave=max(0,p.wave-21);
  clearDiagram(p);return
 }
 if(!f.active){
  if(f.viaCenter&&dist(p,f)<.65)guideEye(p,f);
  for(const v of f.points){
   v.gem.rotation.y+=dt*3;
   if(!p.dash&&!v.on&&dist(p,v)<eyeRange){
    f.first??=pos(v);swordFX.eye(v,f.color);onEye(p);v.on=true;v.gem.visible=false;v.ring.material.color.set(jade);snd('Pearl',.67);
    guideEye(p,f);message('阵眼　'+f.points.filter(v=>v.on).length+' / '+f.points.length)
   }
  }
  if(f.points.every(v=>v.on)){
   if(f.counter)return counterFinish(p,f);
   if(p.t.field)for(const v of f.points){ripple(v.x,v.z,gilt,5);for(const e of alive)if(!e.boss&&dist(e,v)<5){const a=atan2(e.z-v.z,e.x-v.x);e.x+=3*cos(a);e.z+=3*sin(a)}}
   if(p.t.borrowSword)f.tomb=time+10;
   if(p.t.spring)heal(18);f.active=true;arrayEcho(p);if(learned(p,'circle',4))f.door=f.first;f.end=time+(k?36:32)*training(p,'circle')*lengthen(p);f.ring.material.opacity=.84;f.bonus=time+3;message(formations[p.book.array][0]+'已启'+(f.door?' · 再按 E 回第一眼':''));snd(preset.pulse[0],.52)
  }
 }
 if(f.active&&time>=f.next){
  pagesArray(p,f);
  if(f.ticks%3===0){
   if(p.t.weave)for(let i=0;i<2;i++)artLine(f.points[i],f.points[i+2],40,.9);
   if(p.t.pulseEye)for(const v of f.points){hurtArea(v,4,25);ripple(v.x,v.z,jade,4)}
  }
  f.next=time+1/tempo(p);f.ticks++;if(p.t.spring&&inCircle(p))heal(3);
  mainPulse(p,f);
 }
 if(f.active&&(k>=3||f.refresh>0)&&time>=f.bonus){
  const v=f.points.reduce((a,b)=>dist(a,p)>dist(b,p)?a:b);
  if(!f.target){f.target=v;v.gem.visible=true;v.gem.material.color.set(f.color)}
  if(!p.dash&&dist(p,f.target)<eyeRange){
   if(p.fnd)f.refresh--;swordFX.eye(f.target,f.color);onEye(p);f.target.gem.visible=false;f.target=null;f.bonus=time+6;heal(12);
   arrayEcho(p);
   snd('Pearl',.58);message('阵眼 · 回气 +12')
  }
 }
}
// A single oriented wall. Ground units steer around the nearer free end.
// Neither flight segments nor sword commands consult this obstacle.
function wallCast(p,pts){
 const s=p.sword;if(s.cd.wall>0)return;
 const t=aim(),a=atan2(t.z-p.z,t.x-p.x),m=new T.Group(),l=(learned(p,'wall',4)?4:p.mods.wall?3:2.5)*reach(p);
 const w=s.wall={...t,m,l,xn:cos(a),zn:sin(a),end:time+(p.mods.wall>=2?7:5)*lengthen(p)};
 if(repeatCast(p))later(.24,()=>quakeWall(w,44));
 p.cue?.('wallCast',.52,2);onCasting(p,'wall');s.cd.wall=13/training(p,'spell');fx.add(m);
 if(pts?.length>1){
  w.parts=[];for(let i=1;i<pts.length;i++){
   const u=pts[i-1],v=pts[i],x=(u.x+v.x)/2,z=(u.z+v.z)/2;
   w.parts.push({x,z,xn:(v.z-u.z)*2,zn:(u.x-v.x)*2,l:.25,end:w.end});
   mesh(stoneGeo,new T.MeshStandardMaterial({color:0xac7940}),m,x,.65,z).scale.set(.61,1.3,.61)
  }
  swordFX.wall(w);wallPages(p,w);snd('ImpactHeavy',.63);return
 }
 m.position.set(t.x,0,t.z);m.rotation.y=-a;
 for(let i=0;i<l*4;i++){
  const h=1.1+.26*sin(i*7);
  mesh(stoneGeo,new T.MeshStandardMaterial({color:i%2?0x885637:0x996943}),m,0,h/2,i*.5-l+.25).scale.set(.58,h,.49);
 }
 swordFX.wall(w);wallPages(p,w);snd('ImpactHeavy',.63);

}
function nearWall(w,e){
 if(!w?.parts)return w;
 return w.parts.reduce((a,b)=>dist(e,a)<dist(e,b)?a:b)
}
function wallLocal(w,e){
 w=nearWall(w,e);
 const x=e.x-w.x,z=e.z-w.z;
 return [x*w.xn+z*w.zn,z*w.xn-x*w.zn]
}
function wallSteer(e,target,dir){
 const w=nearWall(player.sword.wall,e);
 if(!w||e.boss||e.id==='hawk')return dir;
 const [x,z]=wallLocal(w,e),[u,v]=wallLocal(w,target),l=w.l+e.r+.25;
 if(x*u>=0||abs(z+(v-z)*x/(x-u))>=l)return dir;
 if(e.wallId!==w.end){
  e.wallId=w.end;e.side=z+v>=0?1:-1;
  if(player.fnd?!mountain.ok(w.x-w.zn*e.side*l,w.z+w.xn*e.side*l):abs(w.x-w.zn*e.side*l)>81||abs(w.z+w.xn*e.side*l)>81)e.side*=-1
 }
 const past=e.side*z>l;
 const along=e.side*(l+.35)-z,normal=(past?-1:1)*Math.sign(x)*(e.r+.5)-x;
 return atan2(normal*w.zn+along*w.xn,normal*w.xn-along*w.zn)
}
function repelWall(e,w){
 w=nearWall(w,e);
 if(!w||e.boss||e.id==='hawk')return;
 const [x,z]=wallLocal(w,e),r=e.r+.32;
 if(abs(z)<w.l+e.r&&abs(x)<r){
  const d=(x<0?-r:r)-x;e.x+=d*w.xn;e.z+=d*w.zn
 }
}
function swordSpeed(p,e){
 const s=p.sword,w=s.wall;
 if(e.root>time)return 0;
 if(w&&p.mods.wall>=3){
  const [x,z]=wallLocal(w,e);if(abs(x)<2&&abs(z)<w.l+1)return .5
 }
 return s.field?.active&&(diagramHas(p,0,3,true)||diagramHas(p,2,3))&&dist(s.field,e)<s.field.radius?.65:e.chill>time?.55:1
}
function swordKey(p,key){
 const s=p.sword;
 if(key==='Space')blink(p);
 if(key==='KeyE'&&!(p.fnd&&counterChoice(p)))arrayCast(p);
 if(key==='KeyF'&&p.second)command(p,orderIds[secondaryOrder(p.book)]);
 if(!['KeyQ','KeyR'].includes(key))return;
 const id=spellIds[key==='KeyQ'?p.book.q:p.book.r],k=p.mods[id];
 if(s.cd[id]>0)return;
 if(id==='wall'){
  if(learned(p,'wall',5)){s.draw=[aim()];s.drawKey=key}else wallCast(p);return
 }
 if(id==='cure'&&p.hp===p.max&&k<3&&!learned(p,'cure',4)){message('气血已满',.9);return}
 p.cue?.(id==='cure'?'cureCast':id==='wind'?'windCast':'pullCast',.52,2);if(id!=='cure')onCasting(p,id);
 if(id==='wind'){s.cd.wind=16/training(p,'spell');s.wind=time+(learned(p,'wind',4)?10:k>=2?8:6)*lengthen(p);if(repeatCast(p))s.wind+=6*lengthen(p);ripple(p.x,p.z,jade,3);return}
 if(id==='pullCast'){
  s.cd.pullCast=14/training(p,'spell');const t=aim(),r=(k>=3?7:k?6:5)*reach(p);
  const pull=()=>{
   swordFX.pull(t,r);
   for(const e of alive)if(dist(e,t)<r){
    if(!e.boss){e.x=lerp(e.x,t.x,.75);e.z=lerp(e.z,t.z,.75)}
    if(k>=2||learned(p,'pullCast',4))harm(e,learned(p,'pullCast',4)?60:30)
   }
  };pull();pullPages(p,t);if(learned(p,'pullCast',5)||repeatCast(p))later(.6,pull);return
 }
 onCasting(p,id);curePages(p);
 if(p.t.shield&&p.hp<p.max*.5)p.guard=max(1.5,p.guard);
 if(p.t.heal){const o=pos(p);for(let j=1;j<=6;j++)later(j,()=>{ripple(o.x,o.z,jade,3);if(dist(p,o)<=3)heal(3)})}
 s.cd.cure=18/training(p,'spell');heal(16+k*5);if(repeatCast(p))later(.18,()=>heal(16+k*5));snd('Pearl',.67);
 for(let i=0;i<Math.round((k>=2?8:6)*lengthen(p));i++)later(i,()=>{
  const r=(learned(p,'cure',4)?6:4)*reach(p);heal(3+k);swordFX.healFX(p,r);
  if(k>=3||learned(p,'cure',4))hurtArea(p,r,20);
  if(learned(p,'cure',5)&&i%2===0)for(let j=0;j<(learned(p,'cure',6)?2:1);j++){
   const b={x:p.x+2*cos(i+PI*j),z:p.z+2*sin(i+PI*j),end:time+5};
   b.m=plantBud(b);s.buds.push(b)
  }
 })
}
function plantBud(o){
 const m=new T.Group();m.position.set(o.x,0,o.z);m.userData.sprout=time;fx.add(m);
 return m
}
function swordStep(p,dt){
 const s=p.sword;
 markStep(p);duringPages(p,dt);s.buds=s.buds.filter(b=>{if(b.end>time)return true;removeSwordMesh(b.m);return false});
 if(s.draw){
  const pts=s.draw,last=pts[pts.length-1],v=aim();
  if(pts.length<17&&dist(v,last)>=.5){
   const a=atan2(v.z-last.z,v.x-last.x),next={x:last.x+.5*cos(a),z:last.z+.5*sin(a)};
   pts.push(next)
  }
  if(held.has(s.drawKey)){
   if(!s.preview||time>=s.preview){s.preview=time+.1;for(let i=1;i<pts.length;i++)trace(pts[i-1],pts[i],gilt,.4)}
  }else{wallCast(p,pts);s.draw=null}
 }
 for(const k in s.cd)s.cd[k]=max(0,s.cd[k]-dt);
 if(s.wall&&time>=s.wall.end){
  const w=s.wall;swordFX.collapse(w);if(p.t.quake)quakeWall(w,65);
  if(learned(p,'wall',7))for(let i=0;i<(learned(p,'wall',9)?7:4);i++)later(.55*i,()=>quakeWall(w,24,learned(p,'wall',8)));
  removeSwordMesh(s.wall.m);s.wall=null}
 const jobs=s.jobs;s.jobs=[];
 for(const job of jobs)if(job.due<=time)job.fn();else s.jobs.push(job);
 if(!p.dash&&held.has('Sword')&&p.cd<=0)swordAttack(p);
 fieldStep(p,dt);swordFlight(p,dt)
}
function swordInput(){
 stage.addEventListener('contextmenu',e=>{if(player?.sword||player?.mage)e.preventDefault()});
 function point(e){pointer.x=e.clientX/innerWidth*2-1;pointer.y=1-e.clientY/innerHeight*2}
 stage.addEventListener('pointermove',point);
 stage.addEventListener('mousedown',e=>{
  if(mode!=='play')return;point(e);
  if(player?.mage){
   if(e.button===0){held.add('Seal');startSeal(player)}
   if(e.button===2)mageKey(player,'ring');
   return
  }
  if(!player?.sword)return;
  if(e.button===0){held.add('Sword');if(!player.dash&&player.cd<=0)swordAttack(player)}
  if(e.button===2)command(player,orderIds[player.book.order])
 });
 window.addEventListener('mouseup',e=>{if(e.button===0){held.delete('Sword');held.delete('Seal')}});
 window.addEventListener('pointercancel',()=>{held.delete('Sword');held.delete('Seal')})
}
function slotsFor(p){
 const ids=[orderIds[p.book.order],p.second?orderIds[secondaryOrder(p.book)]:'locked',p.lines[5],p.lines[6]];
 const map={rain:['万剑纵横',swordCooldown.rain],pierce:['贯星',swordCooldown.pierce],recall:['回澜',swordCooldown.recall],spiral:['剑灵旋身',swordCooldown.spiral],locked:['未习',1],cure:['回春',18],wall:['土墙',13],wind:['风行',16],pullCast:['引力',14]};
 const slot=(i,key)=>[key,map[ids[i]][0],ids[i],map[ids[i]][1]*(i<2&&p.mods.edict>=3?.75:1)/training(p,i<2?'edict':'spell')];
 return [['左键','挥剑','cd',p.gap],['空格','瞬身斩','roll',blinkCooldown(p)],slot(0,'右键'),slot(1,'F'),['E',formations[p.book.array][0],'wave',42/training(p,'spell')],slot(2,'Q'),slot(3,'R')]
}
function swordHUD(p){
 const box=$('swordBar'),f=p.sword.field,swordSlots=slotsFor(p);
 if(!box.children.length)for(const [key,name] of swordSlots){
  const el=document.createElement('div');el.className='skill';el.innerHTML='<b>'+key+'</b>'+name+'<small></small><em></em>';box.append(el)
 }
 swordSlots.forEach(([,name,k,total],i)=>{
  const el=box.children[i],t=p[k]??p.sword.cd[k];
  if(k==='locked'){el.children[1].textContent='—';el.lastChild.style.width='0';return}
  if(k==='wave'){
   const text=f?.counter?'破阵阵图':diagramLabel(p);
   if(el.childNodes[1].nodeValue!==text)el.childNodes[1].nodeValue=text
  }
  const order=p.sword.order;
  const label=order?.kind===k&&order.laps?(order.stage==='gather'?'收剑入轨':order.round+'/'+order.laps+'圈'+(k==='spiral'?' · '+order.beats+'击':'')):k==='wave'&&f?(f.active?(f.door?'留门 ':'阵中 ')+Math.ceil(f.end-time)+'s':(f.counter?'反制 ':'踏阵 ')+f.points.filter(q=>q.on).length+'/'+f.points.length):t>0?fixed(t)+'s':'就绪';
  if(el.children[1].textContent!==label)el.children[1].textContent=label;
  el.lastChild.style.width=100*clamp(1-t/total)+'%'
 });
 if(!p.fnd){readingHUD(p);if(f&&!f.active)$('levels').textContent=eyeText(p,f)}
}

function artLine(a,b,dmg,width=.65,col=gilt,chill=false){
 trace(a,b,col,width);
 for(const e of alive)if(e.hp>0&&segmentDistance(e,a,b)<width+e.r){
  harm(e,dmg,'line',swordAngle(a,b));if(chill)e.chill=time+.7
 }
}
function onHandCut(p,o,a,r,arc){
 const s=p.sword;
 if(p.t.tempo&&s.swings%3===0)p.cd*=.5;
 if(p.t.cross&&s.swings%2===0)for(const side of [-1,1])later(.15,()=>sweep(o,a+side*PI/2,0,r,PI/2,16));
 if(p.t.backcut)later(.3,()=>sweep(o,a+PI,0,r,arc,15));
 if(p.t.river&&s.swings%3===0)for(let j=1;j<=3;j++)later(.22*j,()=>sweep(o,a,r*j,r*(j+1),arc,31));
 const shadow=s.shadow;
 if(shadow?.end>time&&shadow.left>0){shadow.left--;later(.12,()=>sweep(shadow,a,0,r,arc,22))}
}
function onBlinkEnd(p,o,b,hit){
 if(p.t.shadow){p.sword.shadow={...o,end:time+3,left:2};ripple(o.x,o.z,jade,1.5,3)}
 if(p.t.chase&&hit.size>=2)p.roll=max(0,p.roll-1.5);
 if(p.t.frostStep)for(let j=1;j<=4;j++)later(.5*j,()=>artLine(o,b,9,.84,0x8dceff,true))
}
function onSwordOrder(p,center){
 if(p.t.edictFlow&&p.sword.order?.kind!=='rain'){hurtArea(p,3,22);ripple(p.x,p.z,jade,3)}
 if(p.t.gather&&p.sword.order?.kind!=='rain')for(const e of alive)if(!e.boss&&dist(center,e)<6){
  e.x=lerp(e.x,center.x,.55);e.z=lerp(e.z,center.z,.55)
 }
}
function skyBlades(center){
 for(let j=0;j<3;j++)later(.2*j,()=>{
  const dx=cos(j*PI/3)*5,dz=sin(j*PI/3)*5;
  artLine({x:center.x-dx,z:center.z-dz},{x:center.x+dx,z:center.z+dz},23,.55)
 })
}
function orbitStep(p,b,dt){
 const s=p.sword;
 if(!p.t.orbitSword||s.order||b!==s.blades[0])return false;
 if(!s.orbit&&time>=(s.orbitNext??2)&&!b.path){
  resetGlide(b);
  s.orbit={start:time,hit:new Map(),x:b.x,z:b.z,a:atan2(b.z-p.z,b.x-p.x)};
  s.orbitNext=time+8
 }
 const v=s.orbit;if(!v)return false;
 const elapsed=time-v.start,t=clamp(elapsed/.18),angle=v.a+tau*elapsed/.8,from=pos(b);
 b.x=lerp(v.x,p.x+2.8*cos(angle),t);b.z=lerp(v.z,p.z+2.8*sin(angle),t);
 swordFX.flight(b,from,false);b.m.rotation.y=-angle-PI/2;b.m.position.set(b.x,.87,b.z);
 const lap=min(1,floor(elapsed/.8));
 for(const e of alive)if(v.hit.get(e)!==lap&&segmentDistance(e,from,b)<e.r+.45){v.hit.set(e,lap);harm(e,23,'ring',swordAngle(from,b))}
 if(elapsed>=1.6){s.orbit=null;b.ready=time}
 return true
}
function swordArtHit(p,f,e){
 if(p.t.needle&&(e.boss||e.id==='rhino'))harm(e,18);
 if(p.t.scar&&f.hit.size%3===0)later(.5,()=>{hurtArea(e,2.5,24);ripple(e.x,e.z,gilt,2.5)})
}
function onEye(p){
 if(p.t.relay)p.roll=max(0,p.roll-2);
 if(p.t.harvest){heal(5);for(const d of drops)if(dist(p,d)<12)d.pull=true}
}
function onCasting(p,id){
 fieldSpells(p);
 const s=p.sword,o=pos(p);
 if(p.t.spellFlow)p.roll=max(0,p.roll-1);
 if(p.t.briar){
  const b={...o,end:time+5,m:plantBud(o)};
  s.buds.push(b)
 }
 if(p.t.lotus){
  const other=p.lines[5]===id?p.lines[6]:p.lines[5];s.cd[other]=max(0,s.cd[other]-4);
  ripple(o.x,o.z,0xa3ffce,4,1);
  later(1,()=>{if(dist(o,p)<=4)heal(12);hurtArea(o,4,45);ripple(o.x,o.z,0xff9cde,4)})
 }
}












// Only direct input and patrols trigger these pages. Echoes never dispatch the input hooks.
const offsetXZ=(o,a,r)=>({x:o.x+cos(a)*r,z:o.z+sin(a)*r});
const swordAngle=(a,b)=>atan2(b.z-a.z,b.x-a.x);
function pagePulse(o,r,d,color=gilt,hold=0){
 hurtArea(o,r,d,hold);ripple(o.x,o.z,color,r,.38)
}
function pagesCut(p,o,a,r,arc){
 const s=p.sword,has=n=>learned(p,'sweep',n);
 if(s.suspended){
  const h=s.suspended;
  for(const da of hasEdict(p,11)?[-.33,0,.33]:[0])artLine(h,offsetXZ(h,a+da,14),46,.7);
  if(--h.charges<=0){removeSwordMesh(h.m);s.suspended=null}
 }
 if(s.link==='turn')for(const b of s.blades){
  const path=b.path;if(path?.kind!=='auto'||path.turned||dist(b,o)>r||cos(swordAngle(o,b)-a)<cos(arc/2))continue;
  fly(b,offsetXZ(b,a,15),38,24,'auto');b.path.turned=true;ripple(b.x,b.z,gilt,1.2)
 }
 if(s.swings%3)return;
 if(has(7)){
  const near=alive.filter(e=>e.hp>0&&dist(e,o)<12).sort((u,v)=>dist(u,o)-dist(v,o)).slice(0,has(9)?3:1);
  for(const e of near){
   const target=pos(e),ang=swordAngle(o,e);
   const cut=()=>sweep(target,ang,0,2.4,tau,25);
   cut();if(has(8))later(.3,cut)
  }
 }
 if(has(10)){
  for(const da of has(11)?[0,1.6]:[0]){
   const from=offsetXZ(o,a+PI/2,da),end=offsetXZ(from,a,11);
   artLine(from,end,33,.66,jade);later(.5,()=>artLine(end,from,35,.8,gilt));
   if(has(12))for(let n=1;n<=3;n++)later(.5+n*.1,()=>pagePulse(offsetXZ(end,a,-3*n),2.3,26))
  }
 }
}
function pagesDash(p,o,b,hit){
 const has=n=>learned(p,'blink',n);
 if(has(6))p.roll=max(0,p.roll-min(1,hit.size*.2));
 if(has(7)){
  later(1,()=>artLine(o,b,48,.7,jade));
  if(has(8))later(1.28,()=>artLine(b,o,42));
  if(has(9))for(const sign of [-1,1]){
   const a=swordAngle(o,b)+sign*PI/2;
   later(1,()=>artLine(offsetXZ(o,a,1.6),offsetXZ(b,a,1.6),36))
  }
 }
 if(has(10))for(let i=1;i<=(has(12)?6:3);i++)later(i*.48,()=>artLine(o,b,20,has(12)?1.5:.75,0x98d3ff,has(11)))
}
const hasEdict=(p,n)=>learned(p,'edict',n);
function finishOrder(p,c){
 const s=p.sword,has=n=>hasEdict(p,n),t=c.center;
 if(c.kind!=='rain'&&has(7))for(let i=1;i<=(has(9)?4:2);i++)later(.4*i,()=>pagePulse(t,4,32,0x98dcff,has(8)?.4:0));
 if(has(10)){
  if(s.suspended)removeSwordMesh(s.suspended.m);
  const h=blade(p,1,'skill',2);Object.assign(h,t,{charges:has(12)?2:1});h.m.position.set(t.x,1.6,t.z);h.m.rotation.z=PI/2;s.suspended=h
 }
 if(c.kind!=='rain'&&learned(p,'fleet',9))pagePulse(t,5,55);
 if(c.names)for(const b of c.names){removeSwordMesh(b.m);s.blades.splice(s.blades.indexOf(b),1)}
}
function crossing(a,b,c,d){
 const x=b.x-a.x,z=b.z-a.z,u=d.x-c.x,v=d.z-c.z,D=x*v-z*u;
 if(abs(D)<.001)return;
 const h=((c.x-a.x)*v-(c.z-a.z)*u)/D,j=((c.x-a.x)*z-(c.z-a.z)*x)/D;
 if(h>.015&&h<.985&&j>.015&&j<.985)return {x:a.x+x*h,z:a.z+z*h}
}
function bladeMark(p,a,b){
 if(!learned(p,'fleet',10))return;
 const s=p.sword;
 if(learned(p,'fleet',11))for(const old of s.seals){
  const o=crossing(a,b,old.a,old.b);if(!o)continue;
  pagePulse(o,2.2,25);
  if(learned(p,'fleet',12)&&!(s.domain>time)&&s.seals.some(t=>t!==old&&segmentDistance(o,t.a,t.b)<2)){
   s.domain=time+3;for(let j=0;j<4;j++)later(.5*j,()=>pagePulse(o,4.5,26,jade))
  }
  break
 }
 s.seals.push({a,b,end:time+2,next:time});
 if(s.seals.length>18)s.seals.shift()
}
function twinStroke(p,from,to,damage){
 const s=p.sword;
 const slot=[0,1,2,3,4].map(n=>3+((s.starSkin??0)+n)%5).find(i=>!s.starsInFlight?.some(b=>b.uid==='skill:'+i));
 s.starSkin=(slot-2)%5;
 const h=blade(p,0,'skill',slot),start=time,hit=new Set();
 h.m.rotation.y=-swordAngle(from,to);Object.assign(h,from);
 (p.sword.starsInFlight??=[]).push(h);
 const move=()=>{
  const u=clamp((time-start)/.28),o=pos(h);
  h.x=lerp(from.x,to.x,u);h.z=lerp(from.z,to.z,u);
  h.m.position.set(h.x,1,h.z);trace(o,h,0x93f7ff,.37);
  for(const e of alive)if(e.hp>0&&!hit.has(e)&&segmentDistance(e,o,h)<.55+e.r){hit.add(e);harm(e,damage)}
  if(u<1)later(1/120,move);
  else {removeSwordMesh(h.m);p.sword.starsInFlight=p.sword.starsInFlight.filter(x=>x!==h)}
 };
 move()
}
function pagesFlight(p,targets){
 const s=p.sword,has=n=>learned(p,'fleet',n);
 if(has(4)&&targets.length&&!s.order&&!(s.stars>time)){
  let center,score=-Infinity;
  for(const e of targets){
   const value=targets.filter(u=>dist(e,u)<=3).length-.02*dist(e,p);
   if(value>score){center=pos(e);score=value}
  }
  s.stars=time+4;
  for(const a of [.72,2.29]){
   const from=offsetXZ(center,a,-5),to=offsetXZ(center,a,5);
   twinStroke(p,from,to,24);if(has(6))later(.36,()=>twinStroke(p,to,from,20))
  }
  if(has(5))later(.14,()=>pagePulse(center,2.8,30))
 }
 if(has(7)&&s.order&&targets.length&&!(s.spirit>time)){
  const near=targets.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b);s.spirit=time+.45;
  artLine(p,near,22,.45,0x98dcff)
 }
 if(has(8)&&!(s.ward>time)){s.ward=time+3;pagePulse(p,3.8,33,jade)}
 if(s.seals.length){
  s.seals=s.seals.filter(m=>m.end>time);
  for(const m of s.seals)if(m.next<=time){m.next=time+.5;artLine(m.a,m.b,6,.32,0x79bde8)}
 }
}
function pagesArray(p,f){
 const has=n=>learned(p,'circle',n);
 if(has(7)&&f.ticks%(has(9)?2:4)===0)for(const v of f.points){
  const e=alive.filter(e=>e.hp>0&&dist(e,f)<f.radius).sort((a,b)=>dist(a,v)-dist(b,v))[0];
  if(e)artLine(v,offsetXZ(v,swordAngle(v,e),dist(v,e)+(has(8)?5:0)),28,.54,jade)
 }
 if(has(10)&&f.ticks%5===0){
  pagePulse(f,f.radius,38,gilt,has(12)?1.2:0);
  if(has(11)&&inCircle(p))heal(6)
 }
}
function arrayEcho(p){
 if(learned(p,'circle',5))hurtArea(p.sword.field,p.sword.field.radius,35);
 if(learned(p,'circle',6))p.sword.field.borrow=time+8
}
function returnGate(p,f){
 if(p.dash>0||!f?.active||!f.door||!learned(p,'circle',4))return false;
 const o=pos(p),a=swordAngle(p,f.door);
 p.sword.dash={o,a,hit:new Set(),length:dist(o,f.door)};
 f.door=null;p.cue?.('dash',.32,3);p.dir=a;p.dash=preset.travel.dashTime;p.guard=max(p.guard,.35);snd(preset.travel.dashSfx,.5);return true
}
function endsOfWall(w){
 const a=atan2(w.xn,-w.zn);
 return w.parts?[w.parts[0],w.parts.at(-1)]:[offsetXZ(w,a,-w.l),offsetXZ(w,a,w.l)]
}
function quakeWall(w,d,chill=false){
 for(const e of alive){
  const section=nearWall(w,e),[x,z]=wallLocal(section,e);
  if(abs(x)<2&&abs(z)<section.l+1){harm(e,d);if(chill)e.chill=time+1}
 }
 const [a,b]=endsOfWall(w);trace(a,b,0xff934b,.85);
 for(const o of w.parts?.filter((_,i)=>i%4===0)||[a,w,b])ripple(o.x,o.z,0xff9955,1.7)
}
function wallPages(p,w){
 const has=n=>learned(p,'wall',n);
 if(has(6))quakeWall(w,44);
 if(!has(10))return;
 w.eyes=endsOfWall(w);
 for(const o of w.eyes){
  const gem=mesh(dust,plain(gilt),w.m);w.m.updateMatrixWorld(true);gem.position.copy(w.m.worldToLocal(vec(o.x,1.9,o.z)));gem.scale.set(.23,.45,.23)
 }
 for(let i=0;i<=3;i++)later(2*i,()=>{
  if(p.sword.wall!==w)return;
  for(const o of w.eyes){
   pagePulse(o,3,26,gilt,has(11)?.9:0);
   if(has(12))later(1,()=>pagePulse(o,2.6,32))
  }
 })
}
function duringPages(p,dt){
 const s=p.sword,w=s.wall;
 if(libraryDirty&&time>=s.saveAt){flushScroll();s.saveAt=time+5}
 if(s.link==='gate'&&w?.eyes&&s.field?.active&&!w.stepped){
  const touched=w.eyes.find(o=>dist(p,o)<1.3);
  if(touched){
   w.stepped=true;onEye(p);arrayEcho(p);heal(12);
   const v=w.eyes.find(o=>o!==touched);pagePulse(v,4,35);onEye(p);arrayEcho(p);heal(12);
   message('移花接木 · 两眼共鸣')
  }
 }
 if(s.wind>time){
  const has=n=>learned(p,'wind',n);
  if(has(6))p.roll-=dt*.6;
  if(has(7)&&!(s.windCut>time)){
   s.windCut=time+1;
   for(const da of has(9)?[-.5,.5]:[0])artLine(p,offsetXZ(p,p.dir+da,6),28,.7,jade,has(8))
  }
  if(has(10)&&!(s.windPull>time)){
   s.windPull=time+(has(12)?1:2);
   for(const e of alive)if(!e.boss&&dist(p,e)<6){e.x=lerp(e.x,p.x,.45);e.z=lerp(e.z,p.z,.45)}
   ripple(p.x,p.z,jade,6);if(has(11))later(.18,()=>pagePulse(p,4,32))
  }
 }
}
function curePages(p){
 const has=n=>learned(p,'cure',n),o=pos(p);
 if(has(7))for(let j=0;j<4;j++)later(2*j,()=>pagePulse(p,has(9)?7:4,has(8)?23:0,0x69ff9f,1));
 if(has(10))for(let j=0;j<6;j++)later(j,()=>{
  if(dist(p,o)<5){heal(6);if(has(12)&&j%2===0)p.guard=max(p.guard,.45)}
  pagePulse(o,5,has(11)?25:0,0xff94cb)
 })
}
function pullPages(p,t){
 const has=n=>learned(p,'pullCast',n);
 if(has(6))later(.88,()=>pagePulse(t,3.5,48));
 if(has(7))for(let j=1;j<=3;j++)later(j*.7,()=>pagePulse(t,5,has(9)?44:22,0x9a85ff,has(8)?.65:0));
 if(has(10))for(let j=0;j<(has(11)?4:1);j++)later(.35+j*.3,()=>{
  const o=j?offsetXZ(t,tau*j/3,3):t;pagePulse(o,3,54);
  if(has(12))later(.4,()=>pagePulse(o,3,23,0xb8a2ff))
 })
}



// Four ranks per main diagram. Bits 0..2 select the second branch at ranks II..IV.
// Preserve numeric order for the live book. Migrate old indices once in restoreSect.
const formations=[
 ['周天剑阵','每次脉冲对全阵敌人造成 9 点剑伤。',0xffcf72,[
  [['借剑','阵中借两柄飞剑，可响应剑令。'],['震荡','每三次脉冲追加 30 点全阵剑伤。']],
  [['归元','每次脉冲在阵内回复 4 点气血。'],['凝霜','阵内敌人移速降低 35%。']],
  [['御风','阵内挥剑与巡击加快约 50%，瞬身恢复加快。'],['剑冢','大阵持续期间额外借三柄飞剑。']]
 ]],
 ['天火阵图','每次脉冲造成 8 点火伤，灼烧 3 秒，每秒 5 点。',0xff9b55,[
  [['炼火','灼烧提高到每秒 11 点。'],['陨火','每三次脉冲向一名敌人砸落火球，附近 3.5 米受 38 点伤害。']],
  [['焚诀','在阵内成功施放术法，追加 24 点全阵火伤。'],['熔时','每次脉冲在阵内缩短两门术法冷却 0.4 秒。']],
  [['引爆','每三次脉冲引爆阵内已有灼烧，追加 42 点伤害。'],['烈阳','脉冲火伤增加 12 点，灼烧延长至 6 秒。']]
 ]],
 ['繁花林阵','两处阵眼长出花灵，吸引小怪。每四次主脉冲补种。',0x73ef96,[
  [['毒蕊','花灵周围 6 米施毒，持续 3 秒，每秒 14 点。'],['繁枝','四眼各生一株花灵，每次脉冲攻击附近敌人。']],
  [['蔓生','阵内敌人移速降低 35%。'],['缠根','每四次主脉冲定身阵内小怪 1.5 秒。']],
  [['回春','每次脉冲在阵内回复 6 点气血。'],['共生','每株花灵每次脉冲在阵内为你回复 2 点气血。']]
 ]]
];
const diagramRanks=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'],eyeCount=4,eyeRange=1.45;
function diagramRank(p){
 return 1+min(3,p.fnd?Deck.arrayCards(p.fnd.deck):p.mods.circle||0)
}
function diagramChoice(book,stage){
 const id=book.array;
 return formations[id][3][stage-2][((book.arrayBuilds?.[id]||0)>>(stage-2))&1]
}
function diagramHas(p,kind,stage,second=false){
 return p.book.array===kind&&diagramRank(p)>=stage&&!!((p.book.arrayBuilds?.[kind]||0)&(1<<(stage-2)))===second
}
function diagramLabel(p){
 return formations[p.book.array][0]+' '+diagramRanks[diagramRank(p)-1]
}
function diagramRoute(p){
 const items=[diagramLabel(p)];
 for(let stage=2;stage<=4;stage++)items.push((stage<=diagramRank(p)?'◆ ':'◇ ')+diagramChoice(p.book,stage)[0]);
 return items.join('　')
}
function renderDiagramPath(div,v,add,refresh){
 const kind=v.array,details=formations[kind],scroll=scrolls[swordLibrary().id];
 const allowed=scroll.tier||scroll.i>=4||scroll.lines.includes('circle');
 const panel=add('div',div,'','diagramPlan');
 add('div',panel,allowed?'阵修路线　·　开局Ⅰ阶，阵法脉冲与阵眼刷新每选一张升一阶。':'《'+scroll.title+'》未收录阵法，只能使用Ⅰ阶。可到心法书架换《守山小阵》或完整心法。','diagramRule');
 const grid=add('div',panel,'','diagramGrid');
 details[3].forEach((pair,i)=>{
  const col=add('div',grid),selected=(v.arrayBuilds[kind]>>i)&1;
  add('strong',col,diagramRanks[i+1]+' 阶　·　'+(i+1)+' 张阵修');
  pair.forEach(([name,desc],j)=>{
   const chosen=selected===j;
   const btn=button('',()=>{
    if(chosen)return;
    v.arrayBuilds[kind]^=1<<i;refresh()
   },col,chosen?'on':'');
   btn.setAttribute('aria-pressed',String(chosen));btn.dataset.stage=i+2;
   add('b',btn,(chosen?'◆ ':'◇ ')+name);add('span',btn,desc)
  })
 });
 add('small',panel,'专用 · 破阵阵图　第三张阵修另判定反制。悟得后靠近可破护盾按 E，踏亮四眼即破阵，与主阵共用冷却。')
}

// Each eye has a clear radial approach. A shared centre guarantees a route between eyes.
// Try a large rotated square before packing four points around cliffs, shields or water.
function formationPoints(p){
 const reachEye=min(12,.65*(p.mods.circle>=2?19:16)*reach(p));
 const valid=q=>p.fnd?mountain.ok(q.x,q.z):max(abs(q.x),abs(q.z))<=border-.25;
 const rays=Array(24);
 function spoke(i){
  if(rays[i])return rays[i];
  const angle=-.75*PI+i*tau/24,n=Math.ceil(reachEye/.24);
  let r=0;
  for(let j=1;j<=n;j++){
   const d=reachEye*j/n;
   if(!valid(offsetXZ(p,angle,d)))break;
   r=d
  }
  return rays[i]={...offsetXZ(p,angle,r),r,angle}
 }
 for(const shift of [0,3,1,5,2,4]){
  const square=Array.from({length:eyeCount},(_,j)=>spoke(shift+6*j));
  if(square.every(q=>q.r>=reachEye-.01))return square
 }
 const available=[];
 for(let i=0;i<24;i++){
  const q=spoke(i);
  if(q.r>=3.4)available.push(q);
  if(q.r>8)available.push({...offsetXZ(p,q.angle,q.r*.48),angle:q.angle,r:q.r*.48})
 }
 let best=[],score=0;
 for(const start of available){
  const pick=[start];let closest=Infinity;
  while(pick.length<eyeCount){
   let next=null,value=0,separation=0;
   for(const q of available){
    let gap=Infinity;
    for(const v of pick)gap=min(gap,dist(v,q));
    if(gap>=4&&gap+.15*q.r>value){next=q;value=gap+.15*q.r;separation=gap}
   }
   if(!next)break;
   pick.push(next);closest=min(closest,separation)
  }
  const rating=closest+.08*pick.reduce((sum,q)=>sum+q.r,0);
  if(pick.length===eyeCount&&rating>score){score=rating;best=pick}
 }
 return best.sort((a,b)=>a.angle-b.angle)
}
function guideEye(p,f){
 const pending=f.points.filter(v=>!v.on).sort((a,b)=>dist(p,a)-dist(p,b));
 f.nextEye=pending[0];f.viaCenter=false;
 if(!f.nextEye||!p.fnd)return;
 for(const q of pending){
  const n=Math.ceil(dist(p,q)/.24);
  let clear=true;
  for(let j=1;j<n;j++)if(!mountain.ok(lerp(p.x,q.x,j/n),lerp(p.z,q.z,j/n))){clear=false;break}
  if(clear){f.nextEye=q;return}
 }
 f.viaCenter=true
}
function eyeText(p,f){
 const q=f.viaCenter?f:f.nextEye;
 if(!q)return '';
 const arrow=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(4*swordAngle(p,q)/PI)+8)%8];
 return (f.counter?'破阵':'阵眼')+' '+f.points.filter(v=>v.on).length+'/'+f.points.length+'　·　'+(f.viaCenter?'绕回阵心 ':'')+arrow+' '+Math.ceil(dist(p,q))+' m　·　剩余 '+Math.ceil(f.end-time)+' 秒'
}
function drawEyes(g,f,k){
 if(!f||f.active&&!f.target)return;
 g.save();g.lineWidth=3;g.strokeStyle='#10282c';
 for(const q of f.points){
  if(f.active&&q!==f.target)continue;
  const size=q===f.nextEye||q===f.target?8:5;
  g.fillStyle=q.on&&q!==f.target?'#50efd1':'#ffda7d';
  g.beginPath();g.arc(q.x*k,q.z*k,size,0,tau);g.fill();g.stroke()
 }
 g.restore()
}

function diagramSwords(p){
 const f=p.sword.field;
 return f?.active?Number(diagramHas(p,0,2))*2+Number(diagramHas(p,0,4,true))*3:0
}
function afflict(p,e,fire,damage,seconds){
 const marks=p.sword.marks??=new Map(),previous=marks.get(e);
 marks.set(e,{fire,damage,next:previous?.next??time+1,end:time+seconds})
}
function markStep(p){
 const marks=p.sword.marks;if(!marks?.size)return;
 for(const [e,d] of marks){
  if(e.hp<=0||d.next>d.end+.0001){marks.delete(e);continue}
  if(time+.0001>=d.next){
   harm(e,d.damage);d.next+=1;
   if(e.hp>0&&!e.ward)swordFX.brand(e,d.fire)
  }
 }
}
function forestBuds(p,f){
 const s=p.sword;
 for(const [i,q] of f.points.entries()){
  if(i%2&&!diagramHas(p,2,2,true))continue;
  if(s.buds.some(b=>b.garden===f&&b.eye===q&&b.end>time))continue;
  const bud={...pos(q),garden:f,eye:q,end:min(f.end,time+8)};
  bud.m=plantBud(bud);s.buds.push(bud);swordFX.eye(q,0x84ffad)
 }
}
function fieldSpells(p){
 const f=p.sword.field;
 if(!diagramHas(p,1,3)||!inCircle(p))return;
 hurtArea(f,f.radius,24);swordFX.flare(f,f.radius)
}
function mainPulse(p,f,echo=false){
 const kind=p.book.array,third=f.ticks%3===0;
 if(kind===0){
  hurtArea(f,f.radius,9+(p.fnd?0:p.mods.circle*4));
  if(third&&diagramHas(p,0,2,true)){hurtArea(f,f.radius,30);ripple(f.x,f.z,gilt,f.radius,.47)}
  if(diagramHas(p,0,3)&&inCircle(p))heal(4)
 }else if(kind===1){
  const sun=diagramHas(p,1,4,true),burst=third&&diagramHas(p,1,4),burn=diagramHas(p,1,2)?11:5;
  let target=null;
  for(const e of alive){
   if(e.hp<=0||dist(f,e)>f.radius+e.r)continue;
   const mark=p.sword.marks?.get(e);
   harm(e,8+(sun?12:0)+(burst&&mark?.fire&&mark.end>time?42:0));
   if(e.hp<=0)continue;
   afflict(p,e,true,burn,sun?6:3);
   if(!target||dist(e,f)<dist(target,f))target=e
  }
  if(target&&third&&diagramHas(p,1,2,true)){
   const o=pos(target);hurtArea(o,3.5,38);swordFX.flare(o,3.5)
  }
  if(burst)swordFX.flare(f,f.radius);
  if(diagramHas(p,1,3,true)&&inCircle(p))for(const id of p.lines.slice(5,7))p.sword.cd[id]=max(0,p.sword.cd[id]-.4)
 }else{
  const plant=!echo&&(f.ticks-1)%4===0;
  if(plant)forestBuds(p,f);
  const buds=p.sword.buds.filter(b=>b.garden===f&&b.end>time);
  for(const e of alive){
   if(e.hp<=0)continue;
   if(plant&&diagramHas(p,2,3,true)&&!e.boss&&dist(e,f)<f.radius)e.root=max(e.root||0,time+1.5);
   if(diagramRank(p)<2)continue;
   if(diagramHas(p,2,2)){
    if(buds.some(b=>dist(e,b)<=6+e.r))afflict(p,e,false,14,3)
   }else for(const b of buds)if(e.hp>0&&dist(e,b)<=5+e.r){
    harm(e,8);trace(b,e,0x75fca4,.075)
   }
  }
  if(diagramRank(p)>=4&&inCircle(p))heal(diagramHas(p,2,4)?6:2*buds.length)
 }
 swordFX.pulse(f,f.radius,f.color,kind);
 if(!echo&&third)for(let i=1;i<=fVal(p,14);i++)later(i*.12,()=>{
  if(p.sword.field===f)mainPulse(p,f,true)
 })
}

const manuals={base:'宗门基础',sweep:'剑法',blink:'身法',fleet:'御剑',edict:'剑诀',circle:'阵法',spell:'术法'};
const tuition=[0,50,75,100,150,200,250,300,375,450];
const limits=[0,2,2,3,3,4,4,4,5,5,6];
const orderTitles=['万剑纵横','贯星','回澜·剑令环','剑灵旋身'];
const orderIds=['rain','pierce','recall','spiral'];
// A missing/zero secondary selection preserves the pre-R8 automatic F assignment.
function secondaryOrder(book){
 const n=book.subOrder-1;
 return n>=0&&n<orderIds.length&&n!==book.order?n:book.order===0?1:0
}
const equips={
 stance:['左键剑式','sweep',['平斩 · 连挥','长锋 · 直刺','开山 · 横扫'],[1,2,4]],
 weapon:['本命剑','fleet',['青锋 · 巡击增伤','寒霜 · 缓速','赤霄 · 灼烧','惊雷 · 跳电'],[1,3,5,8]],
 order:['右键剑诀','edict',orderTitles,[1,1,3,3]],
 q:['Q 术法','spell',['回春','土墙','风行','引力'],[1,1,3,5]],
 r:['R 术法','spell',['回春','土墙','风行','引力'],[1,1,3,5]],
 subOrder:['F 副剑令','edict',['自动搭配',...orderTitles],[1,3,3,3,3]]
};
function restoreSect(data={},id=hero){
 const num=(n,lo,hi)=>Number.isSafeInteger(n)?clamp(n,lo,hi):lo;
 const v={xp:num(data?.xp,0,1e9),best:num(data?.best,0,3),array:num(data?.array,0,4)};
 for(const k in (id==='mage'?arcManuals:manuals))v[k]=num(data?.[k],1,v.base||10);
 if(id==='mage'){delete v.array;return v}
 // The old 1 and 4 were sword effects. Old healing and cold share the forest path.
 v.bladeOrder=swordForge.normalize(data?.bladeOrder);
 const old=!Array.isArray(data?.arrayBuilds);
 v.array=old?[0,0,2,2,0][v.array]:num(data.array,0,2);
 v.arrayBuilds=formations.map((_,i)=>num(data?.arrayBuilds?.[i],0,7));
 for(const [k,[,line,n,req]] of Object.entries(equips)){
  const i=num(data?.[k],0,n.length-1);v[k]=req[i]<=v[line]?i:0
 }
 if(v.subOrder===v.order+1)v.subOrder=0;
 if(v.q===v.r)v.r=v.q===0?1:0;
 return v
}
function settleSect(p,won){
 const s=p.sword||p.mage;if(!s||s.paid)return '';
 s.paid=true;
 const v=profile().sect,first=max(0,cleared-v.best);
 const gain=floor(time/15)*3+floor(kills/10)*2+[0,20,50,100][cleared]+first*50+(won?30:0);
 v.best=max(v.best,cleared);v.xp+=gain;saveStudy();
 return '　·　修为 +'+gain+'（余 '+v.xp+'）'+(canSave?'':'　仅本次有效')
}
function tuitionFor(v,k){
 const level=v[k],base=k==='base',gate=level===4?1:level===9?2:0;
 const cost=Math.round((tuition[level]||0)*(base?1:.4));
 const reason=level===10?'已圆满':!base&&level>=v.base?'需基础 '+(level+1)+' 重':base&&gate>v.best?'需击败第 '+gate+' 位潮主':'';
 return {cost,reason}
}
function advanceManual(v,k,note=''){
 const {cost,reason}=tuitionFor(v,k);
 if(reason||v.xp<cost)return;
 v.xp-=cost;v[k]++;if(k==='base')profile().points++;
 saveStudy();showStudy('已修炼「'+(hero==='mage'?arcManuals:manuals)[k]+'」至 '+v[k]+' 重'+note)
}
function renderSect(){
 const div=$('sect');div.hidden=!['ling','mage'].includes(hero);if(div.hidden)return;
 const v=profile().sect;div.replaceChildren();
 const add=(tag,parent,label='',cl='')=>{const el=document.createElement(tag);el.className=cl;el.textContent=label;parent.append(el);return el};
 const refresh=()=>{saveStudy();renderSect();$('saved').textContent=canSave?'本机自动保存':'存储不可用，仅本次有效'};
 if(hero==='mage'){
  const bar=add('div',div,'','studyLine');
  add('h3',bar,'奥法心法　 /　修为 '+v.xp);
  add('span',bar,'最高平息 '+v.best+' 潮　·　基础每升一重获得 1 研习点　·　'+(canSave?'本机自动保存':'仅本次有效'));
  const grid=add('div',div,'','manuals');
  for(const [k,n] of Object.entries(arcManuals)){
   const l=v[k],base=k==='base',{cost,reason}=tuitionFor(v,k);
   const card=add('div',grid);
   add('strong',card,n+' · '+l+' 重');
   const related=base?'统领六门专修':mageCards.filter(([,key])=>arcLine[key]===k).map(([name])=>name).join('、');
   add('small',card,related,'arcRelated');
   const meter=add('div',card,'','sectMeter');add('i',meter).style.width=l*10+'%';
   add('small',card,base?'专修上限 '+l+' 重':'局内 Lv.'+limits[l]+(l<10?' → '+(limits.findIndex((m,i)=>i>l&&m>limits[l]))+' 重开放 Lv.'+(limits[l]+1):''));
   const b=button(reason||'修炼 · '+cost,()=>advanceManual(v,k),card);
   b.disabled=!!reason||v.xp<cost;b.dataset.line=k
  }
  add('small',div,'胜负结算获得修为，每潮首次击破额外 +50。心法第 1 / 3 / 5 / 8 / 10 重开放局内 Lv.2 / 3 / 4 / 5 / 6。每局从 Lv.1 起，已选且未满级的修炼项优先出现。');
  add('small',div,'专修决定主技能和对应天赋的等级上限。天赋需先装配，部分强化会提前满级。');
  return
 }
 renderManuals(div,v,add);
 add('h3',div,'主阵图　 /　携带一座 · 四眼成阵 · 每阶二选一').id='loadoutHead';
 const row=add('div',div,'','arrays');
 formations.forEach(([n,d,col],i)=>{
  const b=button('',()=>{v.array=i;refresh()},row,i===v.array?'on':'');
  b.setAttribute('aria-pressed',v.array===i);add('strong',b,(i===v.array?'◆ ':'◇ ')+n).style.color='#'+col.toString(16);add('small',b,d)
 });
 renderDiagramPath(div,v,add,refresh);
 const gear=add('div',div,'','gear');
 for(const [k,[name,line,items,req]] of Object.entries(equips)){
  const label=add('label',gear,name),input=add('select',label);
  items.forEach((n,i)=>{
   const locked=v[line]<req[i],same=k==='subOrder'&&i===v.order+1;
   const title=k==='subOrder'&&!i?'自动 · '+orderTitles[v.order?0:1]:n;
   const opt=new Option(title+(locked?' · '+manuals[line]+req[i]+'重':same?' · 已装备':''),i);opt.disabled=locked||same;input.add(opt)
  });
  input.dataset.slot=k;input.value=v[k];input.onchange=()=>{
   const other=k==='q'?'r':'q';if((k==='q'||k==='r')&&v[other]===+input.value)v[other]=v[k];
   v[k]=+input.value;if(k==='order'&&v.subOrder===v.order+1)v.subOrder=0;refresh()
  }
 }
 add('small',div,'回澜在 3.65 米剑环上连续切敌。剑灵旋身从身边扩到 18 米，每圈每把剑触发一次圈内伤害。两招基础 3 圈，均可用剑令强化增加圈数。');
 button('飞剑剑匣　·　调整出场顺序',openBladeCase,div,'caseGear');
 add('small',div,'剑式只可选一种。专修习得的招式随对应武器或术法触发。风灯原仍按原书页升级，每门专修每重额外加成 1%（第一重除外）。')
}
const spellIds=['cure','wall','wind','pullCast'];
function skillCap(p,k){return limits[p.book[k]||p.book.spell]}





// Sword library. An equipped text is snapshotted once per sortie.
const cultivation=[
 ['筑基',[0,60,150,240],['青锋入门','守山小阵','驭剑初解','夜行散诀','筑基完整心法','林修的筑基心法心得','顾遥的守山手札'],['012','045','234','135'],['fleet','circle']],
 ['结丹',[300,480,720,960],['金丹剑步','剑炉温养录','游星布阵法','敕令三篇','结丹六脉总纲','燕迟的结丹残卷','丹霞子的炉边批注'],['013','025','124','345'],['blink','wall']],
 ['元婴',[1200,1600,2100,2600],['分神御剑','缩地成图','随身洞天','天门敕法','元婴分神全篇','白舟的剑匣录','洛河剑谱旁注'],['023','014','125','345'],['edict','sweep']],
 ['化神',[3200,4000,5000,6200],['山河作剑','斩念篇','无距之境','移星换斗','化神剑道全藏','林修晚年剑解','无名阵师的封山帖'],['024','035','123','145'],['turn','gate']]
];
const lineTitle=k=>swordPaths.find(x=>x[1]===k)?.[0]||equips.q[2][spellIds.indexOf(k)];
const bookLine=k=>spellIds.includes(k)?'spell':k;
const scrolls=cultivation.flatMap(([realm,steps,titles,sets,notes],tier)=>titles.map((title,i)=>({
 id:tier*7+i,tier,i,title,realm,lines:[...(sets[i]||'012345')].map(n=>swordPaths[n][1]),special:notes[i-5],
 price:steps[i<4?0:i===4?2:3]
})));
const bookMilestones=cultivation.flatMap(r=>r[1]);
const archiveKey='gc.web.windplain.ling.library.v1';
function shelfLoad(){
 let data;
 try{data=JSON.parse(localStorage.getItem(archiveKey))}catch{canSave=false}
 const points=Number.isSafeInteger(data?.points)?max(0,data.points):0;
 const picks=cultivation.map((r,i)=>[...new Set((Array.isArray(data?.picks?.[i])?data.picks[i]:[]).filter(n=>[0,1,2,3].includes(n)))].slice(0,points>=r[1][1]?2:points>=r[1][0]?1:0));
 const preferred=[...new Set((Array.isArray(data?.preferred)?data.preferred:[]).filter(k=>swordPaths.some(row=>row[1]===k)))].slice(0,3);
 const v={points,picks,preferred,id:0};
 if(Number.isInteger(data?.id)&&scrolls[data.id]&&ownsScroll(v,scrolls[data.id]))v.id=data.id;
 else v.id=picks[0][0]??0;
 return v
}
function ownsScroll(v,b){
 return v.points>=b.price&&(b.i>=4||v.points>=cultivation[b.tier][1][2]||v.picks[b.tier].includes(b.i))
}
function canRead(v,b){
 const second=cultivation[b.tier][1][1];
 return ownsScroll(v,b)||b.i<4&&v.points>=b.price&&v.picks[b.tier].length<(v.points>=second?2:1)
}
let shelf,libraryDirty=false;
function swordLibrary(){return shelf??=shelfLoad()}
function shelfSave(){
 if(!shelf)return;
 try{localStorage.setItem(archiveKey,JSON.stringify(shelf));libraryDirty=false}catch{canSave=false}
}
function shelve(b){
 const v=swordLibrary();
 if(!canRead(v,b))return;
 if(!ownsScroll(v,b))v.picks[b.tier].push(b.i);
 v.id=b.id;shelfSave()
}
function flushScroll(){if(libraryDirty)shelfSave()}
window.addEventListener('pagehide',flushScroll);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushScroll()});
function recordStudy(e){
 const v=swordLibrary(),s=player.sword,n=e.boss?({quake:25,tide:50,eclipse:100}[e.id]||0):1;
 const prev=v.points;v.points+=n;s.research+=n;libraryDirty=true;
 if(bookMilestones.some(x=>prev<x&&v.points>=x)){
  flushScroll();message('藏经暗室 · 新典籍可研读　研究 '+v.points,2.6)
 }
}
function initReading(p){
 const v=swordLibrary();
 const s=p.sword;s.scroll=scrolls[v.id];s.research=0;s.saveAt=5;s.pages={};s.seals=[];
 s.priorities=s.scroll.i>=4?[...v.preferred]:[];
 for(const k of p.lines)s.pages[k]=new Set();
}
function learned(p,k,n){return p.sword.pages[k]?.has(n)===true}
function manuscriptCap(b,k){
 const rank=b.tier*3+(b.lines.includes(bookLine(k))?3:0);
 return rank+Number(b.special===k&&b.tier<3)
}
function manuscriptOptions(p){
 const s=p.sword,b=s.scroll,pages=s.pages,selection=p.level-2;
 const out=[];
 for(const k of p.lines){
  const top=manuscriptCap(b,k);
  for(let first=1;first<=top;first+=3){
   let n=first;
   while(n<first+3&&pages[k].has(n))n++;
   if(n>top||n>=first+3)continue;
   const rare=n>(b.tier+1)*3;
   if(rare?!pages[k].has(n-1):first>1&&(selection<first-1||!pages[k].has(first-3)))continue;
   const [title,desc]=scriptures[k][n-1].split('｜');
   out.push([lineTitle(k)+' · '+title,desc,k,top,n,rare])
  }
 }
 if(!p.second&&p.book.edict>=3&&manuscriptCap(b,'edict'))out.push(['兼修剑诀','F 学习'+orderTitles[secondaryOrder(p.book)],'second',1]);
 return out
}
function studyChoices(p){
 const s=p.sword,options=manuscriptOptions(p),cards=[];
 const take=(u)=>{if(u&&cards.length<3&&!cards.includes(u))cards.push(u)};
 const sorted=options.slice().sort((a,b)=>(b[4]||0)-(a[4]||0));
 const rare=sorted.find(u=>u[5]);
 if(rare&&!s.offered){take(rare);s.offered=true}
 const nextPage=p.level-1;
 if(nextPage===1)take(options.find(u=>u[2]===p.prefer));
 if([4,7,10].includes(nextPage))take(sorted.find(u=>u[4]===nextPage));
 take(sorted.find(u=>u[2]===p.focus));
 // Show the other required discipline if a final commentary needs it.
 const pair=convergence(p);
 if(pair&&cards.length<2)take(sorted.find(u=>pair.includes(u[2])&&u[2]!==p.focus));
 const preferred=sorted.filter(u=>s.priorities.includes(bookLine(u[2]))&&!cards.includes(u));
 take(preferred[floor(random()*preferred.length)]);
 for(const distinct of [true,false]){
  const pool=options.filter(u=>!cards.includes(u));
  while(cards.length<3&&pool.length){
   const u=pool.splice(floor(random()*pool.length),1)[0];
   if(!distinct||!cards.some(x=>x[2]===u[2]))take(u)
  }
 }
 for(const u of upgrades)if(['vital','pull','dmg','drain'].includes(u[2])&&p.mods[u[2]]<u[3])take(u);
 if(cards.length<3)for(const u of [['调息','立即恢复 30 点生命。','rest'],['护体','获得 3 秒伤害保护。','ward'],['回气','重置瞬身斩冷却。','recover']])take(u);
 return cards
}
function convergence(p){
 const t=p.sword.scroll.special;
 return t==='turn'?['sweep','fleet']:t==='gate'?['circle','wall']:null
}
function selectPage(p,u){
 const k=u[2],s=p.sword;
 if(!u[4])return;
 s.pages[k].add(u[4]);
 // Count only the sequential foundation. Higher pages never grant skipped ranks.
 p.mods[k]=[1,2,3].filter(n=>learned(p,k,n)).length;
 const pair=convergence(p);
 if(pair&&!s.link&&pair.every(key=>learned(p,key,10))){
  s.link=s.scroll.special;message(s.link==='turn'?'化神 · 剑随锋转':'化神 · 移花接木',3)
 }
}
const scriptures={
 sweep:[
 '展锋｜挥剑范围扩大至 3.4 米、130°。','快剑｜攻击间隔缩短 15%。','叠刃｜每四挥延迟半秒追斩一次。',
 '连锋｜每三挥追斩两次，替代叠刃。','破浪｜近段追斩后向前再斩三次。','潮生｜追斩每两挥触发一次。',
 '分心｜每三挥独立向最近敌人补斩。','裂帛｜分心斩在 0.3 秒后重演。','照胆｜分心斩改为同时锁定三个方向。',
 '隔岸｜每三挥向远处放剑，0.5 秒后沿原线回斩。','双渡｜隔岸再向侧方展开一道平行剑气。','江海｜隔岸回斩后沿途爆发三道浪涌。'],
 blink:[
 '落锋｜瞬身落地追斩周围敌人。','疾步｜瞬身冷却降到 4 秒。','穿云｜路径伤害提高到 65。',
 '踏虚｜瞬身冷却降到 3 秒。','残刃｜落点残影追加三斩。','回风｜每穿过一个敌人返还 0.2 秒，至多 1 秒。',
 '旧路重行｜一秒后剑影沿原路再穿刺一次。','回雪｜剑影返程再刺一次。','分途｜原路两侧各加一条平行剑影。',
 '云门｜瞬身起终点间持续出现三次剑门。','凝霜｜剑门命中后减速。','天堑｜剑门持续六次，宽度翻倍。'],
 fleet:[
 '双剑｜增加第二柄常驻飞剑。','分流｜多剑优先走不同路线，缩短巡击等待。','穿林｜一剑穿过三个敌人，归剑等待减半。',
 '双星错轨｜每隔 4 秒对怪群发动一次交叉穿刺。','星爆｜双星相交处爆发剑气，另增一柄剑。','回星｜双星沿原路线折返，另增一柄剑。',
 '剑灵｜增一柄常驻剑。剑令期间剑灵仍会攻击近敌。','护主｜剑灵每 3 秒环斩一次保护自身。','代行｜纵横每击额外增加 8 伤害，其他剑令结束后剑灵补一次范围攻击。',
 '留痕｜巡击路径留下持续 2 秒的伤害剑痕。','相交｜两道剑痕的交点引发范围攻击。','剑域｜三痕汇聚召来持续四轮的剑域。'],
 edict:[
 '开阵｜万剑纵横调剑半径从 9 米增至 13.5 米，贯星拉开距离，回澜与旋身增伤。','再令｜纵横每击增加 16 伤害，贯星折返，回澜与旋身增伤。','催剑｜主动剑令冷却缩短 25%。',
 '蓄势｜主动剑令伤害提高 30%。','断时｜纵横每击短暂停止区域内小怪行动，贯星追加追斩并重创大型敌人，回澜击退。','召名｜剑令临时借来两柄名剑参战。',
 '遗敕｜纵横每击增伤 8，其他剑令结束后留下两次余波。','雷引｜遗敕命中后定身普通敌人。','余音｜纵横的遗敕增伤提高到 16，其他剑令余波增至四轮。',
 '悬令｜剑令结束后留悬剑，下一挥决定穿刺方向。','三才｜悬剑变为扇形三道。','再敕｜悬剑在下一次挥剑再发一轮。'],
 circle:[
 '稳阵｜持续至 36 秒并加强主阵。','扩阵｜半径提高到 19 米。','复眼｜大阵启动后刷新可踩的疗伤阵点。',
 '留门｜开阵后再按 E 快速返回第一阵眼一次。','震阵｜开阵及后续踏点造成全阵震荡。','借剑｜开阵及后续踏点借剑 8 秒。',
 '斗转｜每四秒阵眼各自射出一道追敌剑气。','连珠｜剑气穿过目标再延伸 5 米。','轮转｜阵眼每两秒出剑一次。',
 '山河｜阵内每五秒追加一次周天剑雨。','灵脉｜剑雨期间恢复 6 点生命。','天圆｜剑雨同时冻结阵内普通敌人。'],
 cure:[
 '活血｜回春的立即治疗及持续回复提升。','长息｜治疗持续至 8 秒。','回震｜治疗期间每秒产生伤害波。',
 '春雷｜每秒释放半径 6 米的治疗震波。','生根｜每两秒召唤一株引敌灵芽。','繁茂｜每次再多长出一株灵芽。',
 '青藤｜治疗时每两秒束缚周身普通敌人。','刺藤｜束缚时造成额外伤害。','长青｜青藤半径从 4 米增至 7 米。',
 '芳华｜施法处留下持续六轮的疗伤花海。','落英｜花海每轮同时伤敌。','回生｜花海每两轮使玩家获得短暂保护。'],
 wall:[
 '垒土｜土墙长度增至 6 米。','坚壁｜墙体持续至 7 秒。','流沙｜靠近土墙的敌人减速。',
 '连山｜土墙增至 8 米。','画地｜按住法术键拖动画墙，松开完成。','惊蛰｜立墙时沿墙地震。',
 '地火｜崩墙后沿墙留下四轮地火。','熔岩｜地火命中敌人使其减速。','地脉｜地火增至七轮。',
 '山门｜墙体两端每两秒放出震波。','镇岳｜震波同时定住小怪。','落石｜震波在一秒后追加一次落石。'],
 wind:[
 '顺风｜风行额外增速。','御风｜持续时间增至 8 秒。','轻身｜进一步提高移动速度。',
 '疾风｜持续时间增至 10 秒。','风刃｜风行中挥剑间隔再缩短。','步刃｜风行中瞬身冷却加速恢复。',
 '风迹｜每秒在脚下留下一道风刃。','逆风｜风刃减缓敌人。','旋风｜每次释放两道风刃。',
 '风眼｜风行期间每两秒聚拢附近敌人。','斩风｜聚拢后发动范围攻击。','无息｜聚拢间隔降至一秒。'],
 pullCast:[
 '牵引｜吸引半径增至 6 米。','重压｜牵引时造成震伤。','广域｜半径再增至 7 米。',
 '裂石｜牵引造成 60 伤害。','重引｜0.6 秒后牵引第二次。','坠星｜最后一次牵引后落石。',
 '星核｜目标处留下三轮引力场。','滞空｜星核短暂定住普通怪。','沉星｜星核震伤翻倍。',
 '星陨｜施法后召来范围星落。','星群｜星落沿周围圆周再落三次。','碎星｜星落位置再爆炸一次。']
};


let shelfIndex=0,shelfKey='fleet',shelfOrigin;
const edition=b=>b.i<4?'普通本':b.i===4?'完整本':b.tier===3?'终篇批注':'名家心得';
const roman=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'];
function currentTexts(){
 const v=profile().sect;
 return ['sweep','blink','fleet','edict','circle',spellIds[v.q],spellIds[v.r]]
}
function nextStudy(v){return bookMilestones.find(n=>n>v.points)}
function bookName(v){const b=scrolls[v.id];return (ownsScroll(v,b)?'主修':'试读')+'《'+b.title+'》'}
function librarySummary(){
 const ling=hero==='ling';$('shelfStart').hidden=$('readout').hidden=!ling;
 if(!ling)return;
 const v=swordLibrary();
 $('shelfStart').textContent='藏经暗室　 /　'+bookName(v)+'　·　研究 '+v.points+'　↗'
}
function openLibrary(){
 if(hero!=='ling')return;
 shelfOrigin=mode;shelfIndex=swordLibrary().id;shelfKey='fleet';
 off($('study'));showScreen('library');off($('hud'));on($('library'));$('library').scrollTop=0;renderShelf(true)
}
function leaveLibrary(){
 off($('library'));librarySummary();
 if(shelfOrigin==='study')showStudy();else home()
}
function bookCost(v,b){
 if(b.i>=4)return b.price;
 const r=cultivation[b.tier][1];return r[v.picks[b.tier].length]
}
function bookHint(b){
 if(b.special==='turn')return '剑随锋转　挥剑 10 ＋ 御剑 10。挥剑碰到巡击的飞剑，可令它沿挥剑方向改道一次。';
 if(b.special==='gate')return '移花接木　阵法 10 ＋ 土墙 10。大阵启动后踏入土墙一端，另一端同时触发阵眼效果。';
 if(b.special){
  const n=(b.tier+1)*3+1;
  return '越阶　'+lineTitle(b.special)+' '+n+' · '+scriptures[b.special][n-1].replace('｜','　')+'学到第 '+(n-1)+' 式后，下一次三选一保留此招。'
 }
 return b.i<4?'本阶开放'+b.lines.map(lineTitle).join('、')+'。'+(b.tier?'其余体系保留前阶全部强化。':'其余体系仍可使用基础招式。'):'六系皆可进阶。可圈选最多三系，让它们在三选一中优先出现。'
}
function renderShelf(reset=false){
 const v=swordLibrary(),b=scrolls[shelfIndex],current=scrolls[v.id],next=nextStudy(v),last=bookMilestones.filter(n=>n<=v.points).at(-1);
 const known=ownsScroll(v,b),ready=canRead(v,b),active=v.id===b.id&&known;
 const step=cultivation[b.tier][1],keys=currentTexts();
 const clear=id=>{const el=$(id);el.replaceChildren();return el};
 $('inkText').textContent='研究 '+v.points.toLocaleString()+'　/　已收录 '+scrolls.filter(x=>ownsScroll(v,x)).length+' 本';
 $('inkFill').style.width=(next?100*(v.points-last)/(next-last):100)+'%';
 $('inkNext').textContent=next?'再获 '+(next-v.points)+' 点开放下一批典籍　·　领书不扣点':'四境典籍已齐全　·　可自由改选';
 const nav=clear('bookTiers');
 cultivation.forEach(([name,t],i)=>{
  const first=scrolls[i*7];
  const n=scrolls.filter(x=>x.tier===i&&ownsScroll(v,x)).length;
  const btn=button(roman[i]+'　'+name,()=>{shelfIndex=current.tier===i?current.id:first.id;renderShelf(true)},nav,i===b.tier?'on':'');
  btn.insertAdjacentHTML('beforeend','<span>'+(v.points<t[0]?t[0]+' 点':n+' / 7')+'</span>')
 });
 $('editionInfo').textContent='初选一本　·　'+step[1]+' 点再选　·　'+step[2]+' 点集齐普通本';
 const list=clear('bookList');
 for(const t of scrolls.filter(x=>x.tier===b.tier)){
  const owns=ownsScroll(v,t),allowed=canRead(v,t);
  const btn=button('',()=>{shelfIndex=t.id;renderShelf(true)},list,t===b?'on':'');
  const flag=t===current?(owns?'主修中':'试读中'):owns?'已收录':allowed?'可领取':bookCost(v,t)+' 点';
  btn.innerHTML='<span class="plate">'+['甲','乙','丙','丁','全','注','注'][t.i]+'</span><div><b>'+t.title+'</b><span>'+(t.i<4?t.lines.map(lineTitle).join(' · '):edition(t)+(t.special?' · '+(t.tier===3?t.i===5?'剑随锋转':'移花接木':lineTitle(t.special)+' '+(t.tier*3+4)):' · 六系'))+'</span></div><em class="'+(allowed?'ready':'')+'">'+flag+'</em>'
 }
 const heading=clear('bookHeading');
 heading.innerHTML='<div><small>'+b.realm+'　/　'+edition(b)+'　 /　 第 '+(b.tier*3+1)+' — '+(b.tier*3+3)+' 式</small><h2>'+b.title+'</h2></div>';
 const act=button(active?'已主修':ready?known?'设为主修':'领取并主修':'还差 '+(bookCost(v,b)-v.points)+' 点',()=>{shelve(b);librarySummary();renderShelf()},heading,ready&&!active?'go':'');
 act.id='takeBook';act.disabled=!ready||active;
 const warn=b!==current&&current.special&&(current.tier===3?true:manuscriptCap(b,current.special)<manuscriptCap(current,current.special));
 const fieldNote=b.id===5?'完整牌池，双星错轨每四秒寻敌':b.id===6?'完整牌池，布阵后可留门':b.i>=4||b.tier?'六系牌池':'通用强化与'+b.lines.map(lineTitle).join('、')+'专属牌';
 $('bookEffect').textContent='苍梧山境　'+gradeBrief(b)+'。'+fieldNote+'。20 选后仅辅修。\n风灯原　'+bookHint(b)+(b.special&&['gate','wall'].includes(b.special)&&!keys.includes('wall')?'　需先在局外成长装备土墙。':'')+(warn?'　换书后失去原书的'+(current.tier===3?'联动':'越阶招式')+'。':'');
 const pref=clear('bookFocus');
 if(b.i>=4){
  pref.innerHTML='<span>风灯原优先 '+v.preferred.length+'/3</span>';
  for(const [title,k] of swordPaths){
   const picked=v.preferred.includes(k);
   const btn=button((picked?'✓ ':'')+title,()=>{
    if(picked)v.preferred=v.preferred.filter(x=>x!==k);else if(v.preferred.length<3)v.preferred.push(k);
    shelfSave();renderShelf()
   },pref,picked?'on':'');
   btn.disabled=!known||!picked&&v.preferred.length>=3
  }
 }else pref.textContent=!known&&ready?'本次可从普通本中选择一本。领取后保留在书架，试读不消耗名额。':'苍梧按主修抽取数值　·　风灯原每局重新领悟书中招式';
 const skills=clear('bookSkills'),pages=clear('bookPages');pages.scrollTop=0;
 if(reset)shelfKey=scriptures[b.special]?b.special:b.special==='gate'?'circle':b.special==='turn'?'sweep':keys.find(k=>b.lines.includes(bookLine(k)));
 for(const k of [...keys,...spellIds.filter(k=>!keys.includes(k))]){
  const btn=button(lineTitle(k)+' '+(manuscriptCap(b,k)||'基础'),()=>{shelfKey=k;renderShelf()},skills,k===shelfKey?'on':'');
  if(!keys.includes(k)){btn.classList.add('unworn');btn.title='仅供预览，未装备此术法'}
 }
 const cap=manuscriptCap(b,shelfKey);
 document.querySelector('#library .pageHead span').textContent=!keys.includes(shelfKey)?'未装备 · 在局外成长选入 Q 或 R 后可学':!cap?'本书仅开放基础招式':'局内每次升级择一领悟';
 const groups=[0,1,2,3];if(cap)groups.sort((a,d)=>Number(d===floor((cap-1)/3))-Number(a===floor((cap-1)/3)));
 for(const j of groups){
  const group=document.createElement('div');
  group.className='folio'+(cap<=3*j?' dim':'');
  group.innerHTML='<strong>'+cultivation[j][0]+'</strong><span>'+(cap<=3*j?'本书未收录':cap===j*3+1?'心得越阶 · 仅第一招':j?'已选 '+j*3+' 次并学过本系上阶首招':'开局可选')+'</span>';
  for(let i=j*3;i<j*3+3;i++){
   const [name,desc]=scriptures[shelfKey][i].split('｜');
   group.insertAdjacentHTML('beforeend','<p class="'+(i>=cap?'dim':'')+'"><b>'+(i+1)+'　'+name+'</b>'+desc+'</p>')
  }
  pages.append(group)
 }
 $('bookActive').textContent='下一局　'+bookName(v)+'　·　'+formations[profile().sect.array][0];
 $('bookSave').textContent=canSave?'普通敌人 +1　·　三位潮主 +25 / 50 / 100　·　本机自动保存':'存储不可用，仅本次有效';
 $('shelfPlay').textContent=current.realm+'出战　↗'
}
function bindLibrary(){
 $('shelfStart').onclick=$('shelfStudy').onclick=openLibrary;
 $('leaveShelf').onclick=leaveLibrary;
 $('shelfPlay').onclick=()=>{off($('library'));$('study').classList.remove('treeOpen');playSelected()}
}
function pageLabel(u){return (u[5]?'心得越阶':cultivation[floor((u[4]-1)/3)][0])+'　'+u[4]+' / '+u[3]+' 式'}
function pageRanges(pages){
 const ranges=[];
 for(const n of [...pages].sort((a,b)=>a-b)){
  if(ranges.at(-1)?.[1]===n-1)ranges.at(-1)[1]=n;else ranges.push([n,n])
 }
 return ranges.map(([a,b])=>a===b?a:a+'–'+b).join('·')
}
function readingHUD(p){
 const s=p.sword,v=swordLibrary(),next=nextStudy(v);
 const text='《'+s.scroll.title+'》　研究 +'+s.research+(next?'　距新书 '+(next-v.points):'　四境齐全');
 if($('readout').textContent!==text)$('readout').textContent=text;
 const label='飞剑 × '+s.blades.length+'　'+p.lines.filter(k=>s.pages[k].size).map(k=>lineTitle(k)+' '+pageRanges(s.pages[k])).join('　')+(s.link?'　'+(s.link==='turn'?'剑随锋转':'移花接木'):'');
 if($('levels').textContent!==label)$('levels').textContent=label
}
function readingSummary(p){
 const s=p.sword,step=[3,6,9].find(n=>n>=p.level&&n<=s.scroll.tier*3);
 return '《'+s.scroll.title+'》　已选 '+(p.level-1)+' 次　·　研究 +'+s.research+(step?'　·　再选 '+(step-p.level+1)+' 次可学第 '+(step+1)+' 式':'')+(s.link?'　·　'+(s.link==='turn'?'剑随锋转':'移花接木'):'')+'\n'+(p.lines.filter(k=>s.pages[k].size).map(k=>lineTitle(k)+'　'+[...s.pages[k]].sort((a,b)=>a-b).map(n=>n+' '+scriptures[k][n-1].split('｜')[0]).join('、')).join('\n')||'左键挥剑，空格瞬身斩，右键剑令，E 布阵后踩亮四眼。')
}



// 奥法师保留天赋预算。剑修依专修重数习得招式，出战时一次性读取。
const treeBudget=rank=>6+Number(rank>=5)+Number(rank>=10);
const swordMoves=[
 ['wide','开山','挥剑扇面再展开 65°，攻击距离缩短 0.5 米。'],
 ['tempo','剑拍','每第三挥命中节拍，下一次普攻的等待时间减半。'],
 ['cross','错锋','每第二挥在原地向左右两侧各补一记侧斩，造成 16 伤害。'],
 ['backcut','回首','每次挥剑 0.3 秒后，在原地反向再斩 15 伤害。'],
 ['river','剑气长河','每第三挥后，剑气以 0.22 秒间隔向前推进三段，每段 31 伤害。'],
 ['strideBlade','逐电','瞬身上限从 12.6 米延长至 18 米，移动时间不变。'],
 ['shadow','照影','瞬身起点留下 3 秒残影，模仿你接下来的两次普通挥剑，每次 22 伤害。'],
 ['chase','逐猎','一次瞬身穿过至少两个敌人，返还 1.5 秒冷却。'],
 ['frostStep','寒径','瞬身后路径每 0.5 秒爆发一次霜痕，共四次，减速并造成 9 伤害。'],
 ['crescent','弦月','巡剑交替向左右弯出弧线，扫过直线两侧，再回到锁定终点。'],
 ['scar','剑印','巡剑每穿过三个敌人，在第三个身上留下剑印，半秒后爆开，半径 2.5 米、24 伤害。'],
 ['orbitSword','回环','每 8 秒第一柄巡剑贴身环绕 1.6 秒，每圈切过同一敌人一次，造成 23 伤害。剑令优先。'],
 ['needle','破甲','巡剑命中潮主或犀兽时追加 18 伤害。'],
 ['swarm','剑生双影','每次巡剑出发 0.25 秒后，剑影沿起终点直线补刺，造成 13 伤害。'],
 ['edictFlow','剑引','万剑纵横首击增伤 22，其他剑令起手扫开身边 3 米内的敌人，造成 22 伤害。'],
 ['gather','收束','贯星聚拢目标周围 6 米内小怪，回澜与旋身聚至身边，纵横扩大乱舞半径 10%。'],
 ['comet','借天剑','剑令结束时召来三柄天剑，间隔 0.2 秒穿过目标点，每柄 23 伤害。'],
 ['splitSky','裂空','贯星额外往返一次，万剑纵横每击增加 8 伤害，回澜与剑灵旋身每圈每剑增伤 12。'],
 ['relay','踏星','每踏亮一个阵眼，瞬身斩冷却减少 2 秒。'],
 ['harvest','聚灵','每次踏阵吸引周围 12 米的灵砂，并回复 5 点生命。'],
 ['weave','连星','开启大阵时相对阵眼连成两道交叉剑光，此后每 3 秒重现一次，沿线造成 40 伤害。'],
 ['borrowSword','剑冢','首次启动大阵额外借两柄剑 10 秒，可以响应剑令。'],
 ['pulseEye','震门','四座阵眼在大阵激活期间每 3 秒各产生半径 4 米的震波，造成 25 伤害。'],
 ['spellFlow','灵动','成功施放任一法术后，瞬身斩冷却减少 1 秒。'],
 ['briar','寄生','施放任一法术后，在脚下留下一株引敌 5 秒的灵芽。'],
 ['stoneEdge','土生金','巡剑穿过自己的土墙后引爆半径 3 米的碎岩，造成 34 伤害。每条巡剑路线一次。'],
 ['lotus','并蒂','成功施法后，另一格法术冷却减少 4 秒。1 秒后原地绽放灵莲，回复圈内玩家 12 生命并造成 45 伤害。'],
 ['surge','剑走游龙','瞬身斩抵达后，在落点追加一次半径 4 米的剑气爆发，造成 42 点伤害。'],
 ['echoBlade','百川归海','每次剑令结束后，所有飞剑额外回身穿刺一次，沿途造成 16 点伤害。'],
 ['spring','生生不息','主阵启动立即恢复 18 点生命，阵内每秒额外回复 3 点。'],
 ['long','长锋','挥剑变为窄长刺击，距离增加 1.3 米，扇面收窄 28°。'],
 ['cut','叠浪','每第三挥在原方向追加一道远段剑气。'],
 ['rush','踏风','瞬身斩从落点反向补斩路径上的敌人。'],
 ['wake','留锋','瞬身起点留下延迟爆发的剑痕。'],
 ['hunt','追猎','飞剑寻路优先穿过潮主。'],
 ['return','归刃','飞剑巡击命中后折返本体，沿途再次穿敌。'],
 ['rainfire','天火','万剑纵横最后一击全区追加 33 点火伤，计入本次命中。'],
 ['bind','锁魂','贯星命中的普通敌人定身 1 秒。'],
 ['field','守阵','主阵激活时击退阵眼周围的普通敌人。'],
 ['heal','灵泉','回春在施法处留下持续 6 秒的疗伤阵。'],
 ['shield','护心','生命低于一半时，回春额外提供 1.5 秒保护。'],
 ['quake','崩岩','土墙消失时，沿墙产生一次地震。']
];
const movesById=Object.fromEntries(swordMoves.map(([id,name,text])=>[id,{id,name,text}]));
const way=(name,text)=>({name,text});
function technique(key,n){
 const [name,text]=scriptures[key][n-1].split('｜');
 return {name,text,page:[key,n]}
}
// 每列第一重为基础动作。带 page 的招式在苍梧直接学会，风灯原仍按书页领悟。
const manualSteps={
 sweep:[way('平斩','按住左键连续挥剑。苍梧每第三挥追加一次延迟斩击。'),'long','cut','wide','tempo','backcut',technique('sweep',7),'cross',technique('sweep',10),'river'],
 blink:[way('瞬身斩','空格沿指针方向疾掠，斩击路径上的目标，最远 12.6 米。'),'rush','strideBlade','wake','shadow','chase','frostStep',technique('blink',7),technique('blink',10),'surge'],
 fleet:[way('巡击','一柄本命飞剑追寻敌群，穿敌后折向下一条线路。'),'hunt','crescent','scar','return','orbitSword','needle',technique('fleet',4),technique('fleet',10),'swarm'],
 edict:[way('初令','右键调动飞剑，万剑纵横全区乱舞，贯星蓄势穿刺。'),'edictFlow',way('双令','开放回澜·剑令环、剑灵旋身。苍梧可用 F 施放副剑令。'),'bind','gather','rainfire','comet',technique('edict',5),'splitSky','echoBlade'],
 circle:[way('布阵','E 布阵，依次踏亮四眼启动。三种阵图任选一座。'),'field','relay','harvest',technique('circle',4),'weave','borrowSword','pulseEye',technique('circle',7),'spring'],
 spell:[way('双术','Q、R 各携带一种术法，初始可选回春和土墙。'),'heal','spellFlow','quake','shield','briar',technique('wall',5),technique('cure',4),'stoneEdge','lotus']
};
for(const [line,steps] of Object.entries(manualSteps)){
 manualSteps[line]=steps.map(s=>typeof s==='string'?movesById[s]:s)
}
const stanceKeys=['','long','wide'];
function learnManuals(p,expedition){
 const v=p.book,s=p.sword;
 p.t={};
 for(const [key,steps] of Object.entries(manualSteps)){
  for(const move of steps.slice(0,v[key])){
   if(move.id&&(!stanceKeys.includes(move.id)||stanceKeys[v.stance]===move.id))p.t[move.id]=true;
   if(move.page&&expedition){
    const [line,n]=move.page;
    s.pages[line]?.add(n)
   }
  }
 }
 if(learned(p,'fleet',4))s.stars=4
}

// The progression ledger uses the same step objects and inventories as combat.
let manualTab='moves',manualLine='sweep';
function renderManuals(div,v,add){
 const book=scrolls[swordLibrary().id];
 if(manualTab==='numbers'){renderCardBook(div,book,add);return}
 const layout=add('div',div,'','cultivate'),nav=add('div',layout,'','lineList');
 const top=add('div',nav,'','studyWallet');
 add('strong',top,'修为　'+v.xp);
 add('small',top,'已平息 '+v.best+' 潮 · 结算取得修为');
 const pane=add('div',layout,'','wayPage');
 for(const [k,name] of Object.entries(manuals)){
  const l=v[k],base=k==='base',selected=k===manualLine;
  const b=button('',()=>{manualLine=k;renderSect()},nav,selected?'on':'');
  b.dataset.manual=k;b.setAttribute('aria-pressed',selected);
  add('strong',b,name);add('span',b,l+' 重');
  const rail=add('div',b,'','rankRail');
  for(let i=1;i<=10;i++)add('i',rail,'',i<=l?'filled':'');
 }
 const k=manualLine,l=v[k],base=k==='base',{cost,reason:locked}=tuitionFor(v,k);
 const head=add('div',pane,'','wayHead'),who=add('div',head);
 add('small',who,'苍梧山境　 /　'+book.realm+'　·　'+book.title);
 add('h2',who,manuals[k]+'　'+l+' 重');
 const act=add('div',head,'','nextStep');
 const b=button(locked||'修炼　'+cost+' 修为',()=>{
  advanceManual(v,k,base||locked?'':'　·　习得 '+manualSteps[k][l].name)
 },act,'go');b.disabled=!!locked||v.xp<cost;b.dataset.line=k;
 add('small',act,l===10?'十重已满':locked?'下一重需 '+cost+' 修为':v.xp<cost?'还差 '+(cost-v.xp)+' 修为':base?'提升六门专修上限':'下一重 · '+manualSteps[k][l].name);
 add('p',pane,base?'宗门基础限定六门专修的重数。主修心法的境界决定局内数值档位，可在藏经暗室换书。':'专修不超过宗门基础。招式随重数习得，剑式、剑令和术法在下方选配。','manualIntro');
 const sheet=add('div',pane,'','stepGrid');
 for(let i=1;i<=10;i++){
  const entry=add('div',sheet,'','moveRow '+(i<=l?'learned':i===l+1?'next':''));
  const move=base?way('六门上限 · '+i+' 重',i===1?'开放各门起手式。':(i===5?'先击败第一位潮主。':i===10?'先击败第二位潮主。':'')+'可将全部专修修炼至 '+i+' 重，风灯原研习点 +1。'):manualSteps[k][i-1];
  const cap=add('div',entry,'','moveTitle');
  add('span',cap,String(i).padStart(2,'0'));add('strong',cap,move.name);
  const unlock=Object.entries(equips).filter(([slot,[,line,,req]])=>slot!=='r'&&slot!=='subOrder'&&slot!=='stance'&&line===k&&i>1&&req.includes(i)&&k!=='edict').map(([,x])=>x[2][x[3].indexOf(i)].split(' ')[0]);
  if(unlock.length)add('span',cap,'＋'+unlock.join('、'),'equipTag');
  add('small',cap,i<=l?'已习':i===l+1?'下一重':'未习');
  add('p',entry,move.text);
 }
}
function renderCardBook(div,book,add){
 const nav=add('div',div,'','rarityRoad'),top=gradeCount(book);
 cultivation.forEach(([realm,steps],tier)=>{
  const card=add('div',nav,'',tier===book.tier?'current':'');
  const stock=Deck.levels[tier][0],n=stock.length;
  add('strong',card,realm+'　'+Deck.grades[n-1]+' 档'+(tier===book.tier?' · 主修':''));
  add('small',card,'研究 '+steps[0]+'　·　伤害最高 +'+Deck.defs[0][4][n-1]+'%');
  const sum=stock.reduce((a,b)=>a+b);
  add('p',card,'常规牌 Ⅲ 档以上 '+(100*stock.slice(2).reduce((a,b)=>a+b)/sum).toFixed(1)+'%')
 });
 add('p',div,'《'+book.title+'》 · 首格保底通用，选中后同名更少见。亮色为本境可抽数值，灰色需更高境界或更换主修。20 次主修后仅出现辅修牌。','manualIntro');
 const grid=add('div',div,'','cardLedger');
 const cells=add('div',grid,'','cardRows');
 for(const parity of [0,1]){
  const table=add('table',cells),head=add('tr',add('thead',table));
  for(const t of ['词条',...Deck.grades,'累计上限'])add('th',head,t);
  const body=add('tbody',table);
  Deck.defs.forEach(([name,,q,,values,unit],i)=>{
   if((i<10?0:1)!==parity)return;
   const active=inBook(book,i);
   const row=add('tr',body,'',active?'':'unavailable');row.dataset.card=i;row.title=cardHints[i];
   const tag=add('td',row,name+' '+unit);tag.dataset.quality=q;
   if(!active)tag.title='本书未收录';
   values.forEach((n,j)=>add('td',row,n,active&&j<top?'available':''));
   add('td',row,Number.isFinite(Deck.cap(i))?'+'+Deck.cap(i):'—')
  })
 }
 add('p',div,'词条品质由常见、进阶、稀有到奇珍。各档初始牌量　常规 '+Deck.levels[book.tier][0].join(' / ')+'　·　稀有与奇珍 '+Deck.levels[book.tier][1].join(' / ')+'。累计上限只计额外加成，— 表示无额外限制。','manualIntro')
}


// Shared out-of-run loadouts. Keep each hero's research and selected talents separate.
const schools={
 mage:{
  sets:[['冰霜连咏','move ice echo after image stack'],['引力陨星','pullCast hold image after rock multi'],['奥术天灾','auto ascend blaze stack rain echo'],['镜像冰法','ice echo image hold exit multi'],['不动要塞','ice auto after well fence blaze'],
   ['碎冰传霜','ice shatter coldSnap winter echo move'],['双城幻术','hold recall image exit twinNova lastLight'],
   ['逆时星轨','echo stack weave rewind move slip'],['黑洞碎星','pullCast gravity singular after rock comet'],
   ['星穹终幕','auto ascend corona blaze rain solar'],['寒泉归阵','ice fence well spring hold recall']],
  focus:[['速写','quick'],['重印','force'],['扩印','size'],['瞬移','shift'],['远焰','reach'],['快速回转','cycle']],
  list:[
   ['move','行咒','读条中可移动，保留 65% 移速。'],
   ['hold','施法延续','瞬移保留法印读条与原落点。'],
   ['ice','冰霜之力','法印 20% 获得免费冰霜新星，右键击退并冻结 1.6 秒。'],
   ['echo','奥法回响','读满有 15% 几率获得两次瞬发，可移动选点。'],
   ['auto','巡天小印','每 5 秒自动向敌群投下两枚小印。'],
   ['after','法印余震','法印触地后原地再爆炸一次。'],
   ['rock','陨石降临','发出法印 1.5 秒后落下陨石，持续灼烧 3 秒。'],
   ['pullCast','奥术引力','读条时吸引印心 5 米内的敌人。'],
   ['multi','并行施法','同时落下两枚法印，副印造成 60% 伤害。'],
   ['exit','离位爆发','瞬移原地释放一次火环或法印。'],
   ['image','奥术虚影','瞬移留影，模仿 3 次动作。再瞬移扣 2 次，余数共享。'],
   ['well','回生法阵','瞬移原处留阵 5 秒，阵内每秒恢复 4% 生命。'],
   ['fence','驻留火环','火环在 3 米处留下持续击飞的火圈。'],
   ['blaze','焚环','奥术之力期间每 1.4 秒放火环，火环伤害 +50%。'],
   ['ascend','天印','奥术之力期间小印升格为完整主爆。需巡天小印。'],
   ['stack','层层增幅','奥术之力期间每次施法增强伤害、范围、吸力，至 10 层。'],
   ['rain','陨星雨','奥术之力期间每秒自动召唤两颗陨石。'],
   ['shatter','碎冰','手动法印引爆冰雕，解除冻结并对周围 2.6 米造成 32 点伤害。每枚最多碎冰 3 次。'],
   ['coldSnap','凝冬','连续 3 次手动落印未获得冰霜之力，第 4 次必定获得。持有时停止计数。'],
   ['winter','传霜','碎冰后，寒气跃向 4 米内最近的未冻结小怪，冻结 1.4 秒。每枚主印最多传递 3 次。'],
   ['recall','时空锚','瞬移后 1.8 秒内再按空格，免费回到起点。保留读条，不复制虚影或触发离位技。'],
   ['slip','踏星','步行累计 12 米，下次需要读条的法印施法时间减半。瞬移不计距离。'],
   ['spring','归泉','离开回生法阵再踏回时，获得 1 秒保护并震开近敌。每座阵限一次。'],
   ['twinNova','两界共振','离位爆发后 0.35 秒，在瞬移终点再释放一次相同技能，造成一半伤害。'],
   ['lastLight','镜碎','虚影耗尽次数时，各自在脚下留下不稳定法印，0.28 秒后以主印 60% 伤害炸开。'],
   ['chase','逐迹','法印的最后一次余震追向 6 米内的敌群。没有目标时留在原地。'],
   ['corona','星链','天印触地后向 6 米内最多两名外圈敌人放出星链，各造成 36 点伤害。'],
   ['weave','编时','奥术之力期间每主动施放 3 次法印，下一枚免读条。可与回响叠加。'],
   ['gravity','引力井','手动主印发出后，原地保留 1.6 秒引力。新井替换旧井。'],
   ['solar','天穹坠落','奥术之力结束时，最后一次手动瞄准处落下巨陨石，半径 5 米、160 伤。未施法则自动选敌。'],
   ['rewind','逆时回放','奥术之力结束后，以 0.4 秒间隔倒序重放最后 3 枚手动主印，各造成 70% 伤害。'],
   ['singular','奇点','引力井结束或被替换时坍缩，半径 3 米内造成 24 伤，每聚集一敌额外 8 伤，最多计 6 名。'],
   ['comet','裂星','法印召来的陨石触地时分裂，向周围三个方向再落下小陨石，各造成 32 伤。']
  ]},
 ling:{focus:swordPaths.map(([n,k])=>[n,k]),list:swordMoves}
};
const profiles={},saveKey=id=>'gc.web.windplain.study.v1.'+id;
let canSave=true;
function profile(id=hero){
 if(profiles[id])return profiles[id];
 const school=schools[id],valid=school.list.map(x=>x[0]);
 let v;
 try{v=JSON.parse(localStorage.getItem(saveKey(id)))}catch{canSave=false}
 const sect=restoreSect(v?.sect,id);
 // Legacy sword keys survive saving, but do not grant skills.
 const keys=Array.isArray(v?.keys)?[...new Set(v.keys.filter(k=>valid.includes(k)))].slice(0,treeBudget(sect.base)):id==='ling'?[]:school.sets[0][1].split(' ');
 if(keys.includes('ascend')&&!keys.includes('auto'))keys.splice(keys.indexOf('ascend'),1);
 const known=school.focus.map(x=>x[1]).filter(k=>Array.isArray(v?.known)&&v.known.includes(k));
 const weights=id==='mage'?restoreArcWeights(v?.arcWeights):{};
 return profiles[id]={sect,keys,known,points:Number.isSafeInteger(v?.points)?max(0,v.points):0,focus:known.includes(v?.focus)?v.focus:'',seal:!!v?.seal,...(Object.keys(weights).length?{arcWeights:weights}:{})}
}
function saveStudy(){
 try{localStorage.setItem(saveKey(hero),JSON.stringify(profile()))}catch{canSave=false}
}
function earnStudy(){
 if(!schools[hero])return;
 profile().points++;player.earned++;saveStudy()
}
function buildName(){
 if(hero==='ling')return scrolls[swordLibrary().id].realm+'　·　宗门基础 '+profile().sect.base+' 重';
 const a=profile().keys;
 return schools[hero].sets.find(([,s])=>a.length===6&&s.split(' ').every(k=>a.includes(k)))?.[0]||'自选流派'
}
function studySummary(){
 const active=!!schools[hero];$('train').hidden=$('buildName').hidden=!active;
 $('treeStart').hidden=!active||hero==='ling';
 $('train').textContent=hero==='ling'?'心法与装备':'局外成长';
 if(hero==='ling'){
  const v=profile().sect;
  $('buildName').textContent=buildName()+'　·　'+formations[v.array][0]+'　·　修为 '+v.xp;return
 }
 if(active)$('buildName').textContent=buildName()+'　 ·　天赋 '+profile().keys.length+' / '+(treeBudget(profile().sect.base))+'　 ·　研习点 '+profile().points+'　·　修为 '+profile().sect.xp
}
function closeStudy(){$('study').classList.remove('treeOpen');off($('study'));showScreen('title');select(hero)}
function showStudy(note=''){
 const ling=hero==='ling';$('shelfStudy').hidden=!ling;
 $('arcPrefs').hidden=ling;

 if(ling)$('study').classList.remove('treeOpen');
 $('goTree').parentElement.hidden=ling;
 document.querySelector('#study .treeTools').hidden=ling;
 $('goSect').textContent=ling?'阵图与装备　↓':'心法与研习　↓';
 $('treeToggle').hidden=ling;$('treeToggle').textContent=$('study').classList.contains('treeOpen')?'← 局外成长':'专注天赋树';
 showScreen('study');off($('hud'));on($('study'));
 const s=schools[hero],v=profile(),a=v.keys;
 const clear=id=>{const n=$(id);n.replaceChildren();return n};
 const refresh=(msg='')=>{saveStudy();showStudy(msg)};
 $('school').textContent=roster[hero][0]+'  /  '+buildName();
 $('limit').textContent=a.length+' / '+treeBudget(v.sect.base);

 $('saved').textContent=canSave?'本机自动保存':'浏览器存储不可用，仅本次有效';
 clear('switchHero');
 for(const id of Object.keys(schools))button(roster[id][0],()=>{select(id);showStudy()},$('switchHero'),hero===id?'on':'');
 const grid=clear('talents');
 grid.hidden=ling;
 for(const id of ['exitMode','treeDetail','freePoints'])$(id).hidden=ling;
 if(ling){
  const tabs=clear('sets');
  for(const [k,title] of [['moves','心法进阶'],['numbers','强化数值']]){
   const b=button(title,()=>{manualTab=k;showStudy()},tabs,manualTab===k?'on':'');b.dataset.bookTab=k
  }
  $('advice').textContent=note;
 }else renderTrees(v,grid,refresh,note);
 $('research').textContent=(ling?'风灯原专用　·　':'')+'定向研习　·　余 '+v.points+' 点';
 const chosenBook=ling?scrolls[swordLibrary().id]:null;
 $('research').nextElementSibling.textContent='首次升级及每次击败潮主各得 1 研习点。花 1 点永久研习一系。'+(ling?'主修本收录时，定向招式首轮必出。':'选中后首轮必出现。');
 renderSect();
 const study=clear('studies');
 for(const [name,k] of s.focus){
  const known=v.known.includes(k),locked=ling&&!manuscriptCap(chosenBook,k);
  const b=button(name+(locked?' · 本书未收录':known?v.focus===k?' ✓':'':' · 1 点'),()=>{
   if(!known){if(!v.points)return;v.points--;v.known.push(k)}
   v.focus=v.focus===k?'':k;refresh(v.focus?'已选「'+name+'」，下次出战首轮必出现。':'已取消定向，首轮将随机出现。')
  },study,v.focus===k?'on':'');b.disabled=(locked&&v.focus!==k)||!known&&!v.points
 }
}
function bindStudy(){
 $('arcPrefs').onclick=openArcPreferences;
 const open=flag=>{$('study').classList.toggle('treeOpen',flag);showStudy();$('study').scrollTop=0};
 $('treeToggle').onclick=()=>open(!$('study').classList.contains('treeOpen'));
 $('treeStart').onclick=()=>open(true);
 $('goSect').onclick=()=>{if(hero==='ling')$('loadoutHead').scrollIntoView();else{open(false);$('sect').scrollIntoView({block:'start'})}};
 $('goTree').onclick=()=>open(true);
 $('train').onclick=()=>{manualTab='moves';open(false)};$('leaveStudy').onclick=closeStudy;
 $('studyStart').onclick=()=>{$('study').classList.remove('treeOpen');off($('study'));playSelected()}
}


// [key, horizontal %, tier, any one incoming edge]. Presets and saves use the combat keys.
const branches={
 mage:[
  ['职业天赋','霜火与时空',[
   ['ice',20,0],['hold',50,0],['move',80,0],
   ['shatter',10,1,['ice']],['fence',30,1,['ice']],['recall',50,1,['hold']],['image',70,1,['hold','move']],['slip',90,1,['move']],
   ['coldSnap',10,2,['shatter']],['well',30,2,['fence']],['exit',50,2,['image'],false],['exit',70,2,['image'],true],['lastLight',90,2,['image']],
   ['winter',10,3,['coldSnap']],['spring',30,3,['well']],['twinNova',60,3,['exit']]
  ]],
  ['专精天赋','奥术与星陨',[
   ['auto',13,0],['echo',38,0],['pullCast',63,0],['after',87,0],
   ['ascend',10,1,['auto']],['blaze',29,1,['auto']],['stack',47,1,['echo']],['multi',63,1,['echo','pullCast']],['chase',90,1,['after']],
   ['corona',10,2,['ascend']],['rain',29,2,['blaze','stack']],['weave',48,2,['stack']],['gravity',65,2,['pullCast']],['rock',87,2,['multi','after']],
   ['solar',29,3,['rain']],['rewind',48,3,['weave']],['singular',65,3,['gravity']],['comet',87,3,['rock']]
  ]]
 ]
};
// Original line emblems on the same 32-unit grid.
const sigils={
 shatter:'M16 2L6 11L12 18L5 24L15 30L13 20L20 13L15 9L23 6ZM23 16L29 20L21 26ZM3 5L7 3L6 8Z',
 coldSnap:'M4 6H28L23 16L19 12L16 29L11 12L7 18ZM7 24H10M22 22V28M19 25H25',
 winter:'M4 16H28M20 8L28 16L20 24M7 9L14 16L7 23M4 12V20M16 4V10M13 7H19M16 22V28M13 25H19',
 recall:'M16 10V28M11 5A5 5 0 1 1 11 5.1M4 17Q16 39 28 17M4 23V17H10M22 17H28V23',
 slip:'M4 24Q12 7 29 7L15 22L11 29ZM4 16L10 10M16 3V9M13 6H19M16 20L24 12',
 spring:'M5 19Q16 35 27 19M16 26V12M16 18Q6 18 5 7Q16 7 16 18ZM16 18Q17 6 28 5Q26 17 16 18Z',
 twinNova:'M5 7L13 16L5 25L1 16ZM27 7L19 16L27 25L31 16ZM12 11H20M12 21H20M16 5V27',
 lastLight:'M16 2L28 13L20 12L17 20L13 12L4 13ZM6 18L12 21L7 27ZM23 17L27 25L20 23ZM14 25L17 30L20 27Z',
 chase:'M4 10H20L16 6M10 16H28L21 10M28 16L21 22M4 22H18L14 26',
 corona:'M3 8L9 2L15 8L9 14ZM17 23L23 17L29 23L23 29ZM10 9L22 22M24 5V13M20 9H28M4 22H11',
 weave:'M5 4Q28 13 16 20Q7 25 5 28M27 4Q4 13 16 20L27 28M9 5H23M10 26H22M11 15H21',
 gravity:'M3 8Q16 0 29 8L22 18L17 28H15L10 18ZM4 9Q16 15 28 9M9 17Q16 21 23 17',
 solar:'M16 3V11M6 6L11 12M26 6L21 12M16 12L23 19L16 27L9 19ZM3 26L10 29H22L29 26',
 rewind:'M5 15A11 11 0 1 1 8 24M4 7V16H13M16 10V17L21 20',
 singular:'M14 16A2 2 0 1 0 18 16A2 2 0 1 0 14 16M16 2Q31 7 20 18M30 16Q25 31 14 20M16 30Q1 25 12 14M2 16Q7 1 18 12',
 comet:'M4 9L12 3L19 10L11 17ZM15 16L22 26M19 13L29 16M10 19L8 28M24 21L27 26L30 23Z',
 ice:'M16 2V30M4 9L28 23M4 23L28 9M12 5L16 9L20 5M12 27L16 23L20 27M5 14L10 13L9 8M23 24L22 19L27 18M5 18L10 19L9 24M23 8L22 13L27 14',
 hold:'M7 4H25M7 28H25M9 4C9 14 23 18 23 28M23 4C23 14 9 18 9 28M10 9H22M12 24H20',
 move:'M3 11H21Q30 11 26 5Q23 2 20 6M7 16H29M3 21H19Q27 21 23 27Q20 30 17 26',
 fence:'M3 19Q16 29 29 19M3 19Q3 14 10 14M29 19Q29 14 22 14M16 3C23 11 23 17 16 20C8 17 14 11 16 3ZM6 24Q16 31 26 24',
 image:'M12 4L19 11L12 24L5 11ZM18 6L22 4L28 11L21 24L18 20M6 28H26',
 well:'M16 3Q28 16 23 23Q16 31 9 23Q4 17 16 3ZM12 18H20M16 14V22',
 fieldSeal:'M3 11L11 3L19 11L11 19ZM13 21L21 13L29 21L21 29ZM3 25H9M23 7H29',
 auto:'M3 12L8 5L13 12L8 19ZM19 12L24 5L29 12L24 19ZM11 22L16 15L21 22L16 29Z',
 echo:'M6 7L15 16L6 25M16 7L25 16L16 25M4 16H8',
 pullCast:'M16 2V11M12 7L16 11L20 7M16 30V21M12 25L16 21L20 25M2 16H11L7 12M11 16L7 20M30 16H21L25 12M21 16L25 20',
 after:'M10 16L16 10L22 16L16 22ZM7 8Q0 16 7 24M25 8Q32 16 25 24M11 5Q16 2 21 5M11 27Q16 30 21 27',
 ascend:'M4 12L16 3L28 12L24 23L16 29L8 23ZM10 17L16 11L22 17M16 11V24',
 blaze:'M16 2C25 9 15 13 24 10C34 27 11 36 6 21Q4 14 11 9Q10 15 15 15Q18 11 16 2ZM16 17Q25 27 16 28Q7 27 16 17Z',
 stack:'M3 12L16 5L29 12L16 19ZM3 17L16 24L29 17M3 22L16 29L29 22',
 multi:'M3 8H13V18H3ZM19 8H29V18H19ZM11 22H21V29H11ZM16 3V7',
 rain:'M10 4L3 15M20 3L10 19M28 7L19 21M4 23L7 19L10 23L7 27ZM17 26L20 22L23 26L20 30Z',
 rock:'M5 18L13 13L20 18L18 26L10 28L4 24ZM8 12L17 3M17 12L25 4M22 17L29 10',
};
const branchParents=id=>Object.fromEntries(branches[id].flatMap(([, ,nodes])=>nodes.map(([k,,,deps=[]])=>[k,deps])));
function connectedKeys(id,keys){
 const valid=new Set();
 for(const [k,parents] of Object.entries(branchParents(id))){
  if(keys.includes(k)&&(!parents.length||parents.some(p=>valid.has(p))))valid.add(k)
 }
 return keys.filter(k=>valid.has(k))
}
const treeUndo={};
function renderTrees(v,grid,refresh,note){
 const names=Object.fromEntries(schools[hero].list.map(([k,n,d])=>[k,{n,d}]));
 const a=v.keys,parents=branchParents(hero),has=k=>a.includes(k);
 const connected=connectedKeys(hero,a);
 const allowed=k=>!parents[k].length||parents[k].some(p=>connected.includes(p));
 const old=a.filter(k=>!connected.includes(k));
 const remember=()=>{treeUndo[hero]={keys:[...a],seal:v.seal}};
 const say=msg=>$('advice').textContent=msg;
 const hint=old.length?'旧配装已保留。请补齐前置或重置后重新分配。':'左键点亮或退点，右键退点。连线满足其一即可。宗门基础五重、十重各增加 1 点。';
 say(note||hint);
 $('undoTree').disabled=!treeUndo[hero];
 $('undoTree').onclick=()=>{
  const last=treeUndo[hero];if(!last)return;
  Object.assign(v,last);delete treeUndo[hero];refresh('已撤销上次调整。')
 };
 $('resetTree').disabled=!a.length;
 $('resetTree').onclick=()=>{remember();v.keys=[];refresh('已返还全部天赋点，心法和研习进度不变。')};
 $('exitMode').hidden=!has('exit');
 $('exitMode').textContent='离位爆发　·　'+(v.seal?'法印':'火环')+'　⇄';
 $('exitMode').onclick=()=>{remember();v.seal=!v.seal;refresh('离位爆发已切换为'+(v.seal?'法印':'火环')+'。')};
 const sets=$('sets');sets.replaceChildren();
 const equip=([name,str])=>{remember();v.keys=str.split(' ');refresh('已载入「'+name+'」。')};
 const presets=schools[hero].sets;
 for(const entry of presets.slice(0,5))button(entry[0],()=>equip(entry),sets,entry[0]===buildName()?'on':'');
 const advanced=document.createElement('select');
 advanced.setAttribute('aria-label','衍生流派');
 advanced.add(new Option('衍生流派 · 6 套',''));advanced.options[0].disabled=true;
 presets.slice(5).forEach(([name],i)=>advanced.add(new Option(name,String(i+5),false,buildName()===name)));
 advanced.onchange=()=>equip(presets[Number(advanced.value)]);
 sets.append(advanced);
 const cap=treeBudget(v.sect.base),free=cap-a.length;
 $('limit').textContent=a.length+' / '+cap;
 $('freePoints').textContent='剩余 '+free+' 点';
 for(const [i,[kind,title,nodes]] of branches[hero].entries()){
  const panel=document.createElement('div');panel.className='treePanel tree'+i;
  const picked=(k,seal)=>has(k)&&(k!=='exit'||v.seal===seal);
  const used=nodes.filter(([k,,,,seal])=>picked(k,seal)).length;
  panel.innerHTML='<div class="treeHeading"><small>'+kind+'</small><strong>'+title+'</strong><span>已投入 '+used+'</span></div><div class="sky"></div>';
  grid.append(panel);
  const sky=panel.lastChild;
  const y=tier=>11+tier*24.6;
  let wires='';
  for(const [k,x,row,req=[],seal] of nodes)for(const [key,sx,sr,,branch] of nodes.filter(node=>req.includes(node[0]))){
   const state=picked(key,branch)?picked(k,seal)?'lit':'open':'dim';
   const path=row-sr>1?'M'+sx+' '+y(sr)+' Q'+(k==='gravity'?88:104)+' 36 '+x+' '+y(row):'M'+sx+' '+y(sr)+' L'+x+' '+y(row);
   wires+='<path class="'+state+'" d="'+path+'"/>'
  }
  sky.innerHTML='<svg class="threads" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+wires+'</svg>';
  for(const [k,x,tier,req=[],seal] of nodes){
   const selected=picked(k,seal),open=allowed(k),split=k==='exit';
   const n=split?(seal?'离位法印':'离位火环'):names[k].n;
   const d=split?'瞬移时在出发点释放一次'+(seal?'奥法法印':'抗拒火环')+'，两种离位效果二选一，可直接切换。':names[k].d;
   const need=req.map(key=>names[key].n).join(' 或 ');
   const remainder=selected?connectedKeys(hero,a.filter(key=>key!==k)):[];
   // Keep disconnected legacy selections until the user edits them directly.
   const lost=selected?connected.filter(key=>key!==k&&!remainder.includes(key)):[];
   const refund=()=>{
    if(!selected)return;
    remember();
    const remove=new Set([k,...lost]);
    v.keys=a.filter(key=>!remove.has(key));
    refresh('已退还 '+remove.size+' 点　·　'+[...remove].map(key=>names[key].n).join('、'))
   };
   const add=()=>{
    if(selected)return refund();
    if(!open)return say('「'+n+'」需先装配 '+need+'。');
    if(split&&has(k))return $('exitMode').click();
    if(!free)return say('天赋点已用完。请先退还一个已点亮的节点。');
    remember();if(split)v.seal=seal;a.push(k);refresh('已点亮「'+n+'」　·　'+d)
   };
   const b=button('',add,sky,'talentOrb '+(selected?'chosen':open?'available':'locked')+(tier===3||split?' finalNode':''));
   b.dataset.talent=split&&seal?'exitSeal':k;b.style.left=x+'%';b.style.top=y(tier)+'%';
   b.setAttribute('aria-pressed',selected);b.setAttribute('aria-label',n+'，'+d+(need?' 前置 '+need:''));
   const icon=split?(seal?'fieldSeal':'blaze'):k;
   b.innerHTML='<i><svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+sigils[icon]+'"/></svg></i><span>'+n+'</span>';
   const state=selected?'已点亮':!open?'未解锁':split&&has(k)?'可切换':free?'可修习':'点数已满';
   const details=[state,d,need?'前置　'+need:'起始天赋',lost.length?'退点同时返还　'+lost.map(k=>names[k].n).join('、'):''].filter(Boolean);
   const describe=(highlight=true)=>{
    $('treeDetail').innerHTML='<strong>'+n+'</strong><span>'+details.join('　·　')+'</span>';
    if(highlight)for(const other of sky.querySelectorAll('button'))other.classList.toggle('related',req.includes(other.dataset.talent==='exitSeal'?'exit':other.dataset.talent))
   };
   b.onpointerenter=b.onfocus=describe;
   b.onpointerleave=b.onblur=()=>sky.querySelectorAll('.related').forEach(o=>o.classList.remove('related'));
   b.oncontextmenu=e=>{e.preventDefault();refund()};
   b.onkeydown=e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();b.click()}};
   if(selected&&k===a.at(-1)||!a.length&&!i&&k===nodes[0][0])describe(false)
  }
 }
}

const violet=0xbda3ff,iceBlue=0x66ebff,ember=0xff713b;
roster.mage=['奥法师','奥法 · 左键落印，右键火环。引动冰霜与回响，瞬发连击。',105,6.25,64,1.35,12,1];
tones.mage=violet;
const glyph=canvasTexture(512,g=>{
 g.translate(256,256);g.strokeStyle='white';g.lineWidth=4;
 for(const r of [140,180,220,248]){g.beginPath();g.arc(0,0,r,0,tau);g.stroke()}
 for(let j=0;j<12;j++){
  g.rotate(PI/6);g.beginPath();g.moveTo(0,-216);g.lineTo(108,0);g.lineTo(0,216);g.stroke();
  g.beginPath();g.moveTo(-14,-231);g.lineTo(0,-246);g.lineTo(14,-231);g.lineTo(0,-217);g.closePath();g.stroke()
 }
});
function heroRig(id,ghost=false){
 if(heroSkins[id])return skinRig(id,ghost);
 if(id!=='mage')return rigOf(id);
 const r=rigOf('remnant');r.spec={...r.spec,title:'奥法师',source:'heroMage'};r.id=id;
 r.model.traverse(o=>{if(o.isMesh){
  o.material=o.material.clone();o.material.color.set(ghost?0x79caff:0xbe93ff);
  o.material.emissive.set(ghost?0x2678a8:0x25174c);
  if(ghost){o.material.transparent=true;o.material.opacity=.38;o.material.depthWrite=false;o.castShadow=false}
 }});
 const crown=mesh(pad,plain(ghost?iceBlue:violet,.88,glyph,true),r.group,-.27,1.35,0);
 crown.rotation.z=PI/2;crown.scale.setScalar(1.64);r.crown=crown;
 const tick=r.animate;r.animate=(n,dt,f)=>{tick(n,dt,f);crown.rotateY(dt*.45)};
 return r
}
function clearMageRig(r){
 if(r?.releaseSkin){r.releaseSkin();return}
 if(r?.id!=='mage')return;
 r.group.removeFromParent();r.group.traverse(o=>o.material&&o.material!==smudge&&o.material.dispose())
}
// Index 0 is the starting value. Card text, combat and the HUD use the same levels.
const arcPaths={
 quick:['速写','读条','秒',[.9,.75,.65,.55,.45,.35]],
 force:['重印','法印主爆','伤害',[64,84,108,132,156,184]],
 size:['扩印','法印半径','米',[3,3.8,4.6,5.2,5.8,6.4]],
 shift:['瞬移','瞬移冷却','秒',[5,4,3.5,3,2.5,2]],
 reach:['远焰','火环距离','米',[6,8,10,12,14,16]],
 cycle:['快速回转','奥术之力冷却','秒',[45,36,28,21,18,15]]
};
const arcManuals={base:'宗门基础',quick:'咏唱',force:'奥印',size:'领域',shift:'时空',reach:'冰火',cycle:'奥能'};
// [所属心法，升级名，效果，单位，基础值及每级实际值]。仅已装配的天赋能抽到。
const arcSpecial={
 slip:['quick','踏星步','踏星充能距离','米',[12,9,6]],
 weave:['quick','编时','爆发中每次赠送瞬发','次',[1,2]],
 chase:['force','逐迹','末次余震追踪半径','米',[6,9,12]],
 comet:['force','裂星','陨石分裂','颗',[3,4,5]],
 gravity:['size','引力井','持续时间','秒',[1.6,2.2,3]],
 singular:['size','奇点','每名聚集敌人增加','伤害',[8,12,16]],
 ascend:['size','天印','升格主爆倍率','%',[100,120,140]],
 corona:['size','星链','每次连接','名敌人',[2,3,4]],
 hold:['shift','施法延续','读条中瞬移推进进度','%',[0,25,50]],
 recall:['shift','时空锚','允许回程时间','秒',[1.8,2.4,3]],
 spring:['shift','归泉','回阵保护','秒',[1,1.4,1.8]],
 twinNova:['shift','两界共振','终点爆发倍率','%',[50,75,100]],
 lastLight:['shift','镜碎','虚影消散爆炸倍率','%',[60,85,110]],
 shatter:['reach','碎冰','每枚法印最多引爆','座冰雕',[3,5,7]],
 coldSnap:['reach','凝冬','最迟触发冰霜所需施法','次',[4,3,2]],
 winter:['reach','传霜','传递冻结距离','米',[4,6,8]],
 solar:['cycle','天穹坠落','终幕陨石半径','米',[5,6.5,8]],
 rewind:['cycle','逆时回放','倒序回放','枚主印',[3,4,5]]
};
const arcStat=(p,key)=>arcSpecial[key][4][p.mods[key]||0];
const arcSubs={
 quick:['move','echo','chain'],force:['after','rock','multi'],size:['auto','pullCast'],
 shift:['exit','well','image'],reach:['fire','ice','freeze','fence','outer'],cycle:['over','blaze','stack','rain']
};
for(const [key,[line]] of Object.entries(arcSpecial))arcSubs[line].push(key);
const arcLine=Object.fromEntries(Object.entries(arcSubs).flatMap(([line,keys])=>[line,...keys].map(k=>[k,line])));
const arcValue=(p,k)=>arcPaths[k][3][p.mods[k]];
const mageCards=[
 ...Object.entries(arcSpecial).map(([k,[,name,what,unit,v]])=>[name,k,...v.slice(1).map((n,i)=>what+' '+v[i]+' → '+n+' '+unit)]),
 ...Object.entries(arcPaths).map(([k,[name,what,unit,values]])=>[name,k,...values.slice(1).map((v,i)=>what+' '+values[i]+' → '+v+' '+unit)]),
 ['烈焰','fire','火环伤害提高至 36','火环伤害提高至 48'],
 ['超频','over','爆发期间冷却恢复速度变为 8 倍'],
 ['凝霜','ice','冰霜几率提高到 25%','冰霜几率提高到 30%'],
 ['深冻','freeze','冻结延长至 2.1 秒','冻结延长至 2.6 秒'],
 ['共鸣','echo','回响几率提高到 20%','回响几率提高到 25%'],
 ['连咏','chain','一次回响获得 3 次瞬发','一次回响获得 4 次瞬发'],
 ['行咒','move','读条时全速移动'],['引力','pullCast','聚怪速度提高至 5 米/秒'],
 ['法印余震','after','原地再炸 2 次','原地再炸 3 次'],
 ['并行施法','multi','同时施放 3 枚法印'],
 ['巡天小印','auto','每 4 秒落 3 枚','每 3 秒落 4 枚'],
 ['坠星','rock','陨石直击提高至 105','陨石直击提高至 140'],
 ['离位爆发','exit','离位技能伤害提高 50%'],
 ['回生阵','well','每秒回复提高至 6%'],
 ['留影','image','最多模仿 5 次动作','最多模仿 7 次动作'],
 ['驻环','fence','小火环持续至 4 秒'],['第二道防线','outer','在 6 米处多留一圈火环'],
 ['无界','blaze','爆发期间火环伤害变为 3 倍，距离变为 2.5 倍'],
 ['层层增幅','stack','奥术增幅上限升至 13 层'],['陨星雨','rain','每秒召唤 3 颗陨石']
];
const baseArcCards=new Set(['quick','force','size','shift','reach','fire','cycle','over']);
const mageSupport=upgrades.filter(u=>['vital','pull','stride','drain'].includes(u[2]))
 .map(u=>u[2]==='stride'?['轻身','步行速度提高 12%，不改变瞬移冷却','stride',u[3]]:u);
const arcGroups={quick:'咏唱与瞬发',force:'法印与陨石',size:'引力与自动印',shift:'瞬移与虚影',reach:'冰霜与火环',cycle:'奥术爆发',aid:'生存与机动'};
const arcCategory=key=>arcLine[key]||'aid';
function restoreArcWeights(v){
 const result={};
 for(const line in arcGroups)if([.5,2,4].includes(v?.[line]))result[line]=v[line];
 return result
}
// Pick a school before picking its card, so large families do not crowd out smaller ones.
function drawArcCard(p,pool,extra){
 const groups=new Map();
 for(const [i,card] of pool.entries()){
  if(extra!==undefined&&card[4]!==extra)continue;
  const line=arcCategory(card[2]);
  if(!groups.has(line))groups.set(line,[]);
  groups.get(line).push(i)
 }
 if(!groups.size)return;
 const weight=line=>p.arcWeights[line]??1;
 let roll=random()*[...groups.keys()].reduce((sum,line)=>sum+weight(line),0);
 for(const [line,indices] of groups){
  roll-=weight(line);
  if(roll<0)return pool.splice(indices[floor(random()*indices.length)],1)[0]
 }
}
function arcOffer(p,pool,chosen){
 for(const extra of [false,true,undefined]){
  if(extra!==undefined&&chosen.some(card=>card[4]===extra))continue;
  const card=drawArcCard(p,pool,extra);if(card)chosen.push(card)
 }
 while(chosen.length<3&&pool.length)chosen.push(drawArcCard(p,pool))
}
function arcCap(book,k,len){return min(len,limits[book[arcLine[k]]])}
function arcDep(k){return ({freeze:'ice',chain:'echo',outer:'fence'})[k]||k}
function mageChoices(p){
 const pool=[];
 for(const [name,k,...steps] of mageCards){
  const dep=arcDep(k);
  if(k==='outer'&&!p.mods.reach)continue;
  const rank=p.mods[k],extra=!baseArcCards.has(k);
  const cap=arcCap(p.book,k,steps.length+1);
  if(rank+1<cap&&(!extra||p.t[dep]))pool.push([name,steps[rank],k,cap,extra])
 }
 for(const [name,desc,key,cap] of mageSupport)if(p.mods[key]<cap)pool.push([name,desc,key,cap,false]);
 return pool
}
function initMage(p){
 p.book={...profile().sect};
 p.arcWeights={...profile().arcWeights};
 for(const [,k] of mageCards)p.mods[k]=0;
 const marker=mesh(pad,plain(0xeee1ff,.62,glyph),fx);
 const blinkMark=mesh(halo,plain(iceBlue,.9),fx);blinkMark.scale.setScalar(.46);
 p.mage={marker,blinkMark,jobs:[],tugs:[],rings:[],zones:[],images:[],generation:0,left:0,ice:false,echo:0,power:0,until:0,stacks:0,auto:0,cast:null};
 Object.assign(p.mage,{frostMiss:0,walked:0,lastFoot:pos(p),casts:0,history:[],anchor:null,well:null});
 p.echoGems=Array.from({length:4},(_,i)=>{
  const gem=mesh(dust,plain(0xe7acff,1,null,true),p.group,-.32,2.13,.25-i*.17);
  gem.scale.set(.075,.14,.075);gem.visible=false;return gem
 });
 p.glow=mesh(dust,plain(iceBlue,1,null,true),p.group,0,1.8,.62);p.glow.scale.set(.12,.25,.12);p.glow.visible=false
}
const pos=o=>({x:o.x,z:o.z});
function limitPoint(o,t,r){
 const f=min(1,r/(dist(o,t)||1));
 if(player?.fnd){
  const v=pos(o);mountain.slide(v,lerp(o.x,t.x,f),lerp(o.z,t.z,f));return v
 }
 return {x:clamp(lerp(o.x,t.x,f),-border,border),z:clamp(lerp(o.z,t.z,f),-border,border)}
}
function arcJob(delay,fn){player.mage.jobs.push({due:time+delay,fn})}
function arcStats(p){
 const m=p.mage,k=p.mods,n=m.until>time?m.stacks:0;
 return {d:1+n*.12,r:1+n*.05,force:(3+2*k.pullCast)*(1+n*.1),radius:arcValue(p,'size'),damage:arcValue(p,'force')}
}
function amplify(p){
 const m=p.mage;if(p.t.stack&&time<m.until)m.stacks=min(10+3*p.mods.stack,m.stacks+1)
}
function groupTarget(o,r,used=[],spread=2){
 let best,score=-Infinity;
 for(const e of alive)if(e.hp>0&&dist(o,e)<=r){
  let v=-dist(o,e)*.02;
  for(const j of alive)if(j.hp>0&&dist(j,e)<spread)v++;
  if(used.some(t=>dist(t,e)<spread))v-=100;
  if(v>score){score=v;best=e}
 }
 return best&&pos(best)
}
function sealPoints(p){
 const main=limitPoint(p,aim(),12),ts=[main];
 if(p.t.multi)for(let i=0;i<=p.mods.multi;i++){
  const t=groupTarget(main,6,ts,3);
  ts.push(t&&ts.every(u=>dist(t,u)>=3)?t:limitPoint(main,{x:main.x+(i?-4:4),z:main.z},4))
 }
 return ts
}
function arcZone(o,r,dur,col,tick,interval=.5,delay=0){
 const m=mesh(pad,plain(col,.78,glyph),fx,o.x,.17,o.z);m.scale.setScalar(2*r);
 player.mage.zones.push({m,end:time+dur,next:time+delay,tick,interval})
}
function attract(ts,dt,p){
 const a=arcStats(p);
 for(const e of alive)if(e.hp>0&&!e.boss&&!(e.frozen>time||e.launch?.end>time)){
  let target,d=5*a.r;
  for(const t of ts)if(dist(t,e)<d){d=dist(t,e);target=t}
  if(target&&d>.15){const f=min(1,dt*a.force/d);if(p.fnd)mountain.slide(e,lerp(e.x,target.x,f),lerp(e.z,target.z,f));else{e.x=lerp(e.x,target.x,f);e.z=lerp(e.z,target.z,f)}}
 }
}
function meteor(o,r,d,burn=0,split=false){
 const v=effect(dust,ember,o.x-3.6,7.4,o.z,.46,.65,.43,1,false);v.solid=true;v.dy=-14.5;v.dx=8;
 effect(halo,ember,o.x,.17,o.z,.48,r,r);
 arcJob(.45,()=>{
  hurtArea(o,r,d);ripple(o.x,o.z,ember,r);sparks(o.x,o.z,ember,9,1.7);snd('ImpactHeavy',.38,.8);
  if(burn)arcZone(o,r,3,ember,()=>hurtArea(o,r,burn),.5,.5)
  if(split)for(let i=0;i<split;i++){
   const angle=tau*i/split;
   meteor({x:o.x+cos(angle)*3,z:o.z+sin(angle)*3},1.85,32)
  }
 })
}
function crystalize(e,until){
 e.frozen=until;e.charge=0;
 for(const h of hazards)if(h.owner===e)h.done=true;
 if(!e.crystal){e.crystal=mesh(dust,iceCrystal,e.group,0,.67,0);e.crystal.scale.set(.82,1.3,.82)}
 e.crystal.visible=true
}
function shatterIce(p,sources){
 for(const e of sources){
  e.frozen=0;if(e.crystal)e.crystal.visible=false;
  ripple(e.x,e.z,iceBlue,2.6);sparks(e.x,e.z,iceBlue,5);hurtArea(e,2.6,32);
  if(!p.t.winter)continue;
  let near,range=arcStat(p,'winter');
  for(const target of alive)if(target.hp>0&&!target.boss&&!(target.frozen>time)&&!sources.includes(target)){
   const d=dist(e,target);if(d<=range){range=d;near=target}
  }
  if(near){trace(e,near,iceBlue,.25);crystalize(near,time+1.4)}
 }
}
function dropSeal(p,o,mult=1,full=true,small=false,chain=false){
 const a=arcStats(p),k=p.mods,t=p.t,r=(small?1.6:a.radius)*a.r,d=(small?24:a.damage)*a.d*mult;
 const discFX=effect(pad,violet,o.x,5.45,o.z,.36,r*2,r*2,.96,false);
 discFX.solid=true;discFX.m.material.map=glyph;discFX.dy=-17.65;discFX.twist=3.8;
 effect(halo,violet,o.x,.18,o.z,.31,r,r,.9,false);
 arcJob(.28,()=>{
  const frozen=full&&t.shatter?alive.filter(e=>e.hp>0&&e.frozen>time&&dist(e,o)<=r+e.r).slice(0,arcStat(p,'shatter')):[];
  hurtArea(o,r,d);ripple(o.x,o.z,violet,r,.32);sparks(o.x,o.z,0xc6adff,small?3:10,1.6);
  if(frozen.length)shatterIce(p,frozen);
  if(chain){
   const targets=alive.filter(e=>e.hp>0&&dist(e,o)>r+e.r&&dist(e,o)<=6+e.r).sort((a,b)=>dist(a,o)-dist(b,o));
   for(const e of targets.slice(0,arcStat(p,'corona'))){trace(o,e,violet,.24);harm(e,36)}
  }
  snd('JianArc',small?.16:.42,.78,0,.1);
  if(full&&t.after)for(let j=1;j<=1+k.after;j++)arcJob(.55*j,()=>{
   const target=t.chase&&j===1+k.after?groupTarget(o,arcStat(p,'chase'),[],r)||o:o;
   if(target!==o)trace(o,target,violet);
   hurtArea(target,r,d*.45);ripple(target.x,target.z,violet,r,.29)
  })
 });
 if(full&&t.rock)arcJob(1.05,()=>meteor(o,3*a.r,(70+35*k.rock)*a.d*mult,9*a.d*mult,t.comet?arcStat(p,'comet'):0))
}
function spendImages(p,n,action){
 const m=p.mage;if(m.left<n)return;
 for(const g of [...m.images]){g.attack=time+.35;action?.(g)}
 m.left-=n;
 if(!m.left){
  for(const g of m.images){
   if(p.t.lastLight)dropSeal(p,pos(g),arcStat(p,'lastLight')/100,false);
   clearMageRig(g)
  }
  m.images=[]
 }
}
function addImage(m,o){
 const g=heroRig('mage',true);Object.assign(g,pos(o));cast.add(g.group);m.images.push(g);
 if(m.images.length>3)clearMageRig(m.images.shift())
}
function closeWell(p){
 const m=p.mage,w=m.well;if(!w)return;
 disposeMesh(w.disc);m.well=null;
 if(!p.t.singular)return;
 const count=alive.filter(e=>e.hp>0&&dist(e,w.o)<=3+e.r).length;
 hurtArea(w.o,3,24+arcStat(p,'singular')*min(6,count));ripple(w.o.x,w.o.z,violet,3);snd('JianArc',.26,.65)
}
function releaseSeal(p,c){
 const m=p.mage,k=p.mods;
 p.cue?.(c.instant?'echo':'attack',.39);m.cast=null;p.cd=.45;p.attack=.33;amplify(p);
 if(c.swift)m.walked=0;
 if(p.t.gravity){
  closeWell(p);
  const o=c.points[0],disc=mesh(pad,plain(violet,.74,glyph),fx,o.x,.21,o.z);
  disc.scale.setScalar(6);m.well={o,disc,end:time+arcStat(p,'gravity')}
 }
 c.points.forEach((o,i)=>dropSeal(p,o,i?.6:1));
 if(c.group===m.generation)spendImages(p,1,()=>dropSeal(p,c.points[0],.45,false));
 if(c.instant){
  m.echo--;if(p.t.pullCast)m.tugs.push({points:c.points,end:time+.28})
 }else if(p.t.echo&&random()<.15+.05*k.echo){
  m.echo=2+k.chain;snd('Dial',.52,1.4)
 }
 if(p.t.ice&&!m.ice){
  if(random()<.2+.05*k.ice||p.t.coldSnap&&m.frostMiss>=arcStat(p,'coldSnap')-1){m.ice=true;m.frostMiss=0;snd('Pearl',.68,1.7)}
  else m.frostMiss++
 }
 if(time<m.until){
  m.history.unshift(pos(c.points[0]));m.history.length=min(arcStat(p,'rewind'),m.history.length);
  if(p.t.weave&&++m.casts%3===0){m.echo+=arcStat(p,'weave');snd('Dial',.42,1.65)}
 }
 snd('PivotSilk',.49,1.2)
}
function startSeal(p){
 const m=p.mage;if(p.cd>0||m.cast)return;
 const c=m.cast={group:m.generation,points:sealPoints(p),instant:m.echo>0,total:arcValue(p,'quick'),elapsed:0};
 if(!c.instant&&p.t.slip&&m.walked>=arcStat(p,'slip')){c.swift=true;c.total*=.5}
 const t=c.points[0];p.dir=atan2(t.z-p.z,t.x-p.x);
 if(c.instant)releaseSeal(p,c);
 else{snd('Mark',.24,1.5);for(const o of c.points.slice(1))effect(halo,violet,o.x,.16,o.z,c.total,3,3)}
}
const iceCrystal=plain(iceBlue,.54);
function arcPush(e,o,d,freeze=0,fence=false){
 if(e.boss||e.hp<=0)return;
 if(!freeze&&(e.frozen>time||e.pushCD>time))return;
 const fall=clamp((d-4)/2),len=lerp(fence?.8:freeze?1.5:3,.25,fall),dur=lerp(.3,.06,fall);
 const a=atan2(e.z-o.z,e.x-o.x);
 e.launch={dx:cos(a)*len/dur,dz:sin(a)*len/dur,end:time+dur,dur};e.charge=0;e.pushCD=time+.4;
 if(freeze)crystalize(e,time+dur+freeze)
}
function controlled(e,dt){
 if(e.launch?.end>time){
  const l=e.launch;if(player.fnd)mountain.slide(e,e.x+l.dx*dt,e.z+l.dz*dt);else{e.x=clamp(e.x+l.dx*dt,-border,border);e.z=clamp(e.z+l.dz*dt,-border,border)}
  e.group.position.set(e.x,(player.fnd?mountain.stand(e.x,e.z):0)+l.dur*2.6*sin(PI*(l.end-time)/l.dur),e.z);return true
 }
 if(e.frozen>time){e.group.position.set(e.x,player.fnd?mountain.stand(e.x,e.z):0,e.z);return true}
 if(e.crystal)e.crystal.visible=false;
 return false
}
function arcRing(p,o,frost=false,mult=1,manual=false){
 const a=arcStats(p),k=p.mods,m=p.mage,boost=p.t.blaze&&m.until>time,big=boost&&k.blaze;
 const r=arcValue(p,'reach')*a.r*(big?2.5:1),col=frost?iceBlue:ember,d=(24+12*k.fire)*mult*a.d*(boost?big?3:1.5:1);
 const edge=mesh(halo,plain(col,.96),fx,o.x,.23,o.z);edge.scale.setScalar(.12);
 m.rings.push({o:pos(o),r,d,edge,speed:big?25:10,at:0,hit:new Set(),freeze:frost?1.6+.5*k.freeze:0,
  fences:manual&&!frost&&p.t.fence?(k.outer?[3,6]:[3]):[]});
 ripple(o.x,o.z,col,r,r/(big?25:10));snd(frost?'Splash':'Ignite',.53,frost?1.55:1)
}
function ringStep(p,w,dt){
 const last=w.at;w.at=min(w.r,last+dt*w.speed);w.edge.scale.setScalar(w.at);
 for(const e of alive)if(e.hp>0&&!w.hit.has(e)){
  const d=dist(e,w.o);
  if(d<=w.at+e.r&&d>=last-e.r){w.hit.add(e);harm(e,w.d);arcPush(e,w.o,d,w.freeze)}
 }
 for(const r of w.fences)if(last<r&&w.at>=r)arcZone(w.o,r,p.mods.fence?4:2.5,ember,()=>{
  for(const e of alive){const d=dist(e,w.o);if(abs(d-r)<e.r+.24)arcPush(e,w.o,d,0,true)}
 });
 if(w.at>=w.r){disposeMesh(w.edge);return false}
 return true
}
function endPower(p){
 const m=p.mage;
 if(p.t.solar){
  const at=m.history[0]||groupTarget(p,15,[],5)||pos(p);
  meteor(at,arcStat(p,'solar'),160)
 }
 if(p.t.rewind)m.history.forEach((o,i)=>arcJob(.4*i,()=>dropSeal(p,o,.7,false)));
 m.history=[];m.casts=0
}
function homeSpring(p,o){
 let left=dist(o,p)>2.5,spent=false;
 const end=time+5;
 arcZone(o,2.5,5,0x79ffbb,()=>{if(dist(o,p)<=2.5)heal(p.max*(.04+.02*p.mods.well))},1,1);
 if(!p.t.spring)return;
 const check=()=>{
  if(time>end||spent)return;
  if(dist(o,p)>2.5)left=true;
  else if(left){
   spent=true;p.guard=max(p.guard,arcStat(p,'spring'));ripple(o.x,o.z,0x79ffbb,4);
   for(const e of alive)if(dist(o,e)<4)arcPush(e,o,dist(o,e));
   return
  }
  arcJob(1/30,check)
 };
 check()
}
function mageKey(p,key){
 const m=p.mage,t=p.t,k=p.mods;
 if(key==='ring'&&(m.ice||p.wave<=0)){
  p.cue?.('nova',.54,2);const ice=m.ice;if(!ice)p.wave=7;m.ice=false;amplify(p);
  arcRing(p,p,ice,1,true);spendImages(p,1,g=>arcRing(p,g,ice,.45))
 }
 if(key==='KeyE'&&m.power<=time){
  p.cue?.('power',.84,2);m.until=time+7;m.power=time+arcValue(p,'cycle');m.stacks=0;m.fire=m.rain=time;
  m.history=[];m.casts=0;
  if(t.solar||t.rewind)arcJob(7,()=>endPower(p));
  spendImages(p,1);ripple(p.x,p.z,violet,5);snd('RiteWater',.68)
 }
 if(key!=='Space')return;
 if(m.anchor&&time<m.anchor.end){
  const a=m.anchor.o;m.anchor=null;trace(p,a,iceBlue,.45);p.cue?.('dash',.33,3);Object.assign(p,a);
  m.lastFoot=pos(p);p.guard=max(.2,p.guard);ripple(a.x,a.z,iceBlue,2);snd('PivotSilk',.5,.72);return
 }
 if(p.roll>0)return;
 const o=pos(p),b=limitPoint(o,aim(),6);if(dist(o,b)<.04)return;
 if(!t.hold)m.cast=null;
 else if(m.cast)m.cast.elapsed=min(m.cast.total,m.cast.elapsed+m.cast.total*arcStat(p,'hold')/100);
 p.cue?.('dash',.33,3);Object.assign(p,b);p.roll=arcValue(p,'shift');p.guard=max(.2,p.guard);amplify(p);
 m.lastFoot=pos(p);
 if(t.recall){
  const duration=arcStat(p,'recall');m.anchor={o,end:time+duration,duration};
  effect(halo,iceBlue,o.x,.17,o.z,duration,1.3,.2,.92)
 }
 trace(o,b,violet,.6);snd('PivotSilk',.6);ripple(o.x,o.z,violet,2);
 if(t.exit){
  const mult=1+.5*k.exit;
  const burst=(at,d)=>p.seal?dropSeal(p,at,d,false):arcRing(p,at,false,d);
  burst(o,mult);
  if(t.twinNova)arcJob(.35,()=>burst(b,mult*arcStat(p,'twinNova')/100))
 }
 if(t.well)homeSpring(p,o);
 if(t.image){
  if(m.left===1)return;
  if(m.left){
   spendImages(p,2,g=>{
    const a=pos(g);if(p.fnd)mountain.slide(g,g.x+b.x-o.x,g.z+b.z-o.z);else{g.x=clamp(g.x+b.x-o.x,-border,border);g.z=clamp(g.z+b.z-o.z,-border,border)}addImage(m,a)
   })
  }else{m.left=3+2*k.image;m.generation++}
  if(m.left)addImage(m,o)
 }
}
function mageStep(p,dt){
 const m=p.mage,k=p.mods,t=p.t,active=m.until>time;
 if(t.slip){m.walked=min(arcStat(p,'slip'),m.walked+dist(p,m.lastFoot));m.lastFoot=pos(p)}
 if(m.anchor&&time>=m.anchor.end)m.anchor=null;
 if(m.well&&time>=m.well.end)closeWell(p);
 if(m.well)m.well.disc.rotation.y-=dt*3;
 if(active){
  const extra=dt*(k.over?7:4);p.cd-=extra;p.wave-=extra;p.roll-=extra;
  if(t.blaze&&time>=m.fire&&m.fire<m.until-.001){arcRing(p,p);m.fire+=1.4}
  if(t.rain&&time>=m.rain&&m.rain<m.until-.001){
   const ts=[];
   for(let i=0;i<2+k.rain;i++){const o=groupTarget(p,15,ts);if(o){ts.push(o);meteor(o,2*arcStats(p).r,48*arcStats(p).d)}}
   m.rain+=1
  }
 }
 p.crown.scale.setScalar(p.releaseSkin?(active?1.068+min(.065,m.stacks*.01):1):active?2.4+m.stacks*.1:1.64);
 if(t.auto&&time>=m.auto){
  const ts=[];
  for(let i=0;i<2+k.auto;i++){
   const o=groupTarget(p,13,ts);if(!o)break;
   ts.push(o);arcJob(.22*i,()=>{
    const upgraded=t.ascend&&m.until>time;
    dropSeal(p,o,upgraded?arcStat(p,'ascend')/100:1,false,!upgraded,upgraded&&t.corona)
   })
  }
  if(ts.length)m.auto=time+5-k.auto
 }
 if(held.has('Seal'))startSeal(p);
 const c=m.cast;
 if(c){
  c.elapsed+=dt;p.attack=.14;

  if(c.elapsed>=c.total)releaseSeal(p,c)
 }
 m.tugs=m.tugs.filter(t=>t.end>time);
 if(t.pullCast&&(c||m.well||m.tugs.length)){
  const centers=m.tugs.flatMap(t=>t.points);
  if(c)centers.push(...c.points);
  if(m.well)centers.push(m.well.o);
  attract(centers,dt,p)
 }
 const cursor=aim(),loc=c?c.points[0]:limitPoint(p,cursor,12),a=arcStats(p);
 const blinkTo=m.anchor?.o||limitPoint(p,cursor,6);m.blinkMark.visible=!!m.anchor||p.roll<=0;
 m.blinkMark.position.set(blinkTo.x,.21,blinkTo.z);
 m.marker.position.set(loc.x,.18,loc.z);m.marker.scale.setScalar(2*a.radius*a.r);
 m.marker.rotation.y+=dt*(c?3:.4);m.marker.material.opacity=c?.95:.46;
 p.glow.visible=m.ice;
 for(const [i,gem] of p.echoGems.entries())gem.visible=i<m.echo;
 for(const g of m.images){
  g.crown.scale.setScalar(g.releaseSkin?(active?1.07:1):active?2.4:1.64);g.group.position.set(g.x,p.fnd?mountain.stand(g.x,g.z):0,g.z);g.group.rotation.y=-p.dir;g.animate(g.attack>time||c?'attack':'idle',dt)
 }
 const jobs=m.jobs;m.jobs=[];
 for(const j of jobs)if(time>=j.due)j.fn();else m.jobs.push(j);
 m.rings=m.rings.filter(w=>ringStep(p,w,dt));
 m.zones=m.zones.filter(z=>{
  if(time+.00001>=z.next&&z.next<=z.end+.00001){z.tick();z.next+=z.interval}
  if(time>=z.end){disposeMesh(z.m);return false}return true
 })
}
function arcProgress(p){
 return Object.keys(arcPaths).map(k=>arcPaths[k][0]+' '+(p.mods[k]+1)+'/'+skillCap(p,k)).join('　')
}
function mageHUD(p){
 const m=p.mage,c=m.cast,bar=$('swordBar');
 const slots=[['左键','奥法法印',p.cd,.45],['空格','瞬移',p.roll,arcValue(p,'shift')],['右键',m.ice?'❄ 冰霜新星':'抗拒火环',p.wave,7],['E','奥术之力',m.power-time,arcValue(p,'cycle')]];
 slots.forEach(([key,name,cd,total],i)=>{
  if(!bar.children[i]){const el=document.createElement('div');el.className='skill';el.innerHTML='<b></b><span></span><small></small><em></em>';bar.append(el)}
  const el=bar.children[i],[b,n,status,line]=el.children;
  b.textContent=key;n.textContent=name;
  let v=clamp(1-cd/total),s=cd>0?fixed(cd)+'s':'就绪';
  if(i===0&&c){v=clamp(c.elapsed/c.total);s='读条 '+Math.round(v*100)+'%'}
  if(i===1&&m.anchor){n.textContent='回到锚点';s=fixed(m.anchor.end-time)+'s';v=clamp((m.anchor.end-time)/m.anchor.duration)}
  if(i===2&&m.ice)s='免费 · 火环 '+s;
  if(i===3&&m.until>time)s=fixed(m.until-time)+'s · '+m.stacks+' 层';
  el.style.color=i===2&&m.ice?'#79eeff':i===0&&m.echo?'#e5baff':'';
  status.textContent=s;line.style.width=v*100+'%'
 });
 const procs=[m.echo?'奥法回响　'+ '◆ '.repeat(m.echo):'',m.ice?'❄ 冰霜就绪':p.t.coldSnap?'凝冬 '+m.frostMiss+'/'+arcStat(p,'coldSnap'):'',m.left?'虚影 '+m.images.length+' · 余 '+m.left+' 次':'',m.until>time?'奥术之力 '+fixed(m.until-time)+'s':'',p.t.slip?m.walked>=arcStat(p,'slip')?'踏星就绪':'踏星 '+floor(m.walked)+'/'+arcStat(p,'slip'):'',p.t.weave&&m.until>time?'编时 '+m.casts%3+'/3':''].filter(Boolean).join('　　');
 $('levels').textContent=(procs?procs+'\n':'')+arcProgress(p)
}

function openArcPreferences(){
 const v=profile(),weights=restoreArcWeights(v.arcWeights),panel=$('arcPanel');
 const cards=mageCards.map(([name,k,...steps])=>{
  const enabled=baseArcCards.has(k)||v.keys.includes(arcDep(k));
  return {name,k,steps,enabled,max:arcCap(v.sect,k,steps.length+1)-1}
 });
 for(const [name,kHint,k,cap] of mageSupport)cards.push({name,k,steps:[kHint],enabled:true,max:cap,repeat:true});
 const count=cards.filter(c=>c.enabled).length;
 $('arcStatsText').textContent=buildName()+'　·　当前配装可用 '+count+' / '+cards.length+' 项';
 $('arcControls').replaceChildren();
 const note=()=>$('arcNote').textContent=(canSave?'已在本机保存':'仅本次有效')+'　·　数值按心法上限展示，第二道防线需先强化远焰。';
 const save=()=>{
  if(Object.keys(weights).length)v.arcWeights={...weights};else delete v.arcWeights;
  saveStudy();note()
 };
 const render=()=>{
  $('arcRows').replaceChildren();
  for(const [key,title] of Object.entries(arcGroups)){
   const group=cards.filter(c=>arcCategory(c.k)===key&&($('arcLocks').checked||c.enabled));
   const section=document.createElement('div'),heading=document.createElement('h3');
   heading.textContent=title;section.append(heading);$('arcRows').append(section);
   for(const c of group){
    const row=document.createElement('div');
    row.className='arcUpgrade'+(c.enabled?'':' dormant');
    const tag=document.createElement('strong'),effects=document.createElement('span');
    tag.textContent=c.name;
    effects.textContent=c.repeat?c.steps[0]+' · '+c.max+' 次':c.steps.slice(0,c.max).join('　/　');
    if(!c.enabled)effects.textContent='需装配「'+schools.mage.list.find(([k])=>k===arcDep(c.k))[1]+'」 · '+effects.textContent;
    row.append(tag,effects);section.append(row)
   }
  }
 };
 for(const [key,title] of Object.entries(arcGroups)){
  const label=document.createElement('label'),select=document.createElement('select');
  label.textContent=title;select.dataset.arc=key;
  for(const [n,w] of [['少选',.5],['均衡',1],['偏好',2],['主攻',4]])select.add(new Option(n+' ×'+w,w));
  select.value=weights[key]??1;
  select.onchange=()=>{if(select.value==='1')delete weights[key];else weights[key]=Number(select.value);save()};
  label.append(select);$('arcControls').append(label)
 }
 $('arcReset').onclick=()=>{
  for(const select of $('arcControls').querySelectorAll('select')){delete weights[select.dataset.arc];select.value=1}
  save()
 };
 $('arcLocks').onchange=render;
 $('arcClose').onclick=()=>panel.close();
 panel.onkeydown=e=>e.stopPropagation();
 note();render();panel.showModal();panel.scrollTop=0
}

// Runtime-only, actor-space two-link legs. The game retains exclusive control of the root.
function makeLingSupport(T,rig){
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion()
 const sat=x=>Math.max(0,Math.min(1,x)), smooth=x=>{x=sat(x);return x*x*(3-2*x)}
 const bones=Object.fromEntries(rig.skeleton.bones.map(b=>[b.name,b]))
 const {model}=rig,hip=bones.Pelvis,Y=V(0,1),Z=V(0,0,1)
 const legs=['R','L'].map((side,i)=>{
  const [a,b,c,toe,skirt,hem,train,tip]=['Thigh','Knee','Foot','Toe','Skirt','Hem','Train','TrainTip'].map(n=>bones[n+'_'+side])
  return {a,b,c,toe,skirt,hem,train,tip,side,i,s:i?-1:1,l1:b.position.length(),l2:c.position.length(),anchor:V(),planted:false,free:V(),orientation:Q(),last:V()}
 })
 const writes=[hip.position,...legs.map(l=>l.hem.position),bones.Apron.quaternion,bones.ApronTip.quaternion,...legs.flatMap(l=>[l.a,l.b,l.c,l.toe,l.skirt,l.hem,l.train,l.tip].map(b=>b.quaternion))]
 const saved=writes.map(v=>v.clone())
 let dirty=false,valid=false,wasDash=false,step=0,cycle=0,exert=0,settling=0,walking=false
 const last=V(),direction=V(1),lastFacing=V(1)
 function restore(){if(dirty)writes.forEach((v,i)=>v.copy(saved[i]));dirty=false}
 function reset(){
  restore();valid=wasDash=walking=false;cycle=exert=settling=step=0
  for(const l of legs){l.planted=false;l.serial=-1}
 }
 function apply({key='idle',phase=0,dt=0,moving=false,dash=false,vx=0,vz=0}={}){
  // Call restore before the next mixer/pose sample. Never flatten hit or death poses.
  if(['fall','victory','hit','stagger'].includes(key)){valid=false;walking=false;return {side:null,step}}
  writes.forEach((v,i)=>saved[i].copy(v));dirty=true
  model.updateWorldMatrix(true,false)
  const mat=model.matrixWorld,inv=mat.clone().invert(),scale=new T.Vector3().setFromMatrixScale(mat).y
  const root=V().setFromMatrixPosition(mat),rot=model.getWorldQuaternion(Q()),rev=rot.clone().invert()
  const forward=V(1).applyQuaternion(rot),right=V(0,0,1).applyQuaternion(rot)
  const delta=root.clone().sub(last);delta.y=0
  const distance=delta.length()/scale,sliding=!!dash||key==='skimmingCut'||key==='dash'
  const jump=!valid||distance>1.36||wasDash!==sliding||lastFacing.dot(forward)<.55
  const stride=.89,stance=.68
  const travelling=!sliding&&(moving||distance>.004)&&((!jump&&distance>.00001)||(!valid&&moving))
  if(jump){cycle=0;step++;for(const l of legs)l.planted=false;settling=0}
  if(travelling){
   const aim=jump?V(vx,0,vz).normalize():delta.normalize()
   if(aim.lengthSq()<.01)aim.copy(forward)
   if(!walking||jump||direction.dot(aim)<.1){
    step++;cycle=step%2;for(const l of legs)l.planted=false
   }else{
    const prev=Math.floor(cycle);cycle+=distance/stride
    step+=Math.floor(cycle)-prev;cycle%=2
   }
   direction.copy(aim)
  }else if(walking&&!jump&&!sliding){settling=.16;step++;for(const l of legs)l.free.copy(l.last)}
  // When the body pivots on the spot, take a short settling step instead
  // of leaving both heels facing backwards. Hysteresis prevents idle jitter.
  if(!travelling&&!sliding&&!jump&&!settling&&!walking&&legs[0].planted&&
     Math.abs(legs[0].orientation.dot(rot))<.89){
   settling=.14;step++;for(const l of legs)l.free.copy(l.last)
  }
  if(!travelling&&!sliding)settling=Math.max(0,settling-dt)
  const speed=travelling?1:0
  exert=jump?speed:exert+(speed-exert)*(1-Math.exp(-dt*22))
  const contact=cycle%1,land=key==='stepFinish'?1-smooth(phase):0
  const lift=1-Math.cos(Math.PI*2*contact)
  // Cap the length of a planted leg by settling the hip instead of moving the sole.
  // Measured boot vertex depth below the ankle in model coordinates.
  const floor=.098,targets=[]
  const pelvisRotation=hip.quaternion.clone()
  const lateral=Math.abs(direction.dot(right)),along=direction.dot(forward)
  let side=null,drift=0
  const stepHeight=travelling?.915+.026*lift:.985
  hip.position.y=Math.min(hip.position.y,stepHeight-.038*land)
  for(const l of legs){
   const {s,i}=l
   const u=(cycle+i)%2,planted=travelling?u<stance:!sliding&&settling===0
   const toeOut=-s*.105
   const normal=V(s*(.112+.087*land),floor,s*(.152+.025*land))
   let dest=normal.clone(),heel=0
   if(sliding){
    const f=Math.sin(Math.PI*sat(phase))
    dest.set(s*(.18+.18*f),floor+(s===1?.041:.185)*f,s*.168)
    heel=s===1?-.14*f:-.54*f
   }else if(travelling){
    const swing=sat((u-stance)/(2-stance))
    const height=Math.sin(Math.PI*swing)**1.6
    const travel=u<stance?stride*(stance*.5-u):stride*stance*(smooth(swing)-.5)
    dest.set(0,floor+.206*height,s*(.145+.06*lateral))
    dest.addScaledVector(direction.clone().applyQuaternion(rev),travel)
    heel=-.36*height*along
   }else if(settling>0){
    const w=settling/.16
    dest.lerp(l.free.clone().applyMatrix4(inv),smooth(w))
    dest.y+=.07*Math.sin(w*Math.PI)
   }
   if(planted){
    const desired=dest.clone().applyMatrix4(mat)
    if(!l.planted||jump||travelling!==walking||l.serial!==step||Math.hypot(desired.x-l.anchor.x,desired.z-l.anchor.z)>.42*scale){
     if(l.planted&&l.serial===step&&!jump&&travelling===walking)step++
     l.anchor.copy(desired);l.serial=step
     l.orientation.copy(rot).multiply(Q().setFromAxisAngle(Y,toeOut))
    }
    l.anchor.y=desired.y
    dest.copy(l.anchor).applyMatrix4(inv)
    if(travelling||i===0)side=l.side
   }
   l.planted=planted
   const pivot=l.a.position.clone().applyQuaternion(pelvisRotation).add(hip.position)
   const span2=(pivot.x-dest.x)**2+(pivot.z-dest.z)**2
   if(planted)hip.position.y=Math.min(hip.position.y,dest.y+Math.sqrt(Math.max(.49,(l.l1+l.l2-.002)**2-span2))-(pivot.y-hip.position.y))
   targets.push({dest,heel,toeOut})
  }
  for(const l of legs){
   const {dest,heel,toeOut}=targets[l.i],{a,b,c,l1,l2,s}=l
   const origin=a.position.clone().applyQuaternion(pelvisRotation).add(hip.position)
   const ray=dest.clone().sub(origin),len=Math.max(.15,Math.min(l1+l2-.0001,ray.length()))
   ray.normalize()
   const bow=V(1,0,s*.22).applyQuaternion(pelvisRotation)
   bow.addScaledVector(ray,-ray.dot(bow)).normalize()
   const d=(l1*l1-l2*l2+len*len)/(2*len)
   const thigh=ray.clone().multiplyScalar(d).addScaledVector(bow,Math.sqrt(Math.max(0,l1*l1-d*d)))
   const calf=ray.clone().multiplyScalar(len).sub(thigh)
   const upper=Q().setFromUnitVectors(b.position.clone().normalize(),thigh.normalize())
   const lower=Q().setFromUnitVectors(c.position.clone().normalize(),calf.normalize())
   a.quaternion.copy(pelvisRotation).invert().multiply(upper)
   b.quaternion.copy(upper).invert().multiply(lower)
   const foot=l.planted?rev.clone().multiply(l.orientation):Q().setFromAxisAngle(Y,toeOut).multiply(Q().setFromAxisAngle(Z,heel))
   c.quaternion.copy(lower).invert().multiply(foot)
   l.toe.quaternion.identity()
   // Carry the side panel with the thigh, then flare its outside edge and trail the hem.
   l.skirt.quaternion.copy(a.quaternion).multiply(Q().setFromAxisAngle(V(1),-s*(.048+.072*exert)))
   // Transfer a small part of knee flexion to the upper panel, leaving toe clearance below.
   l.skirt.quaternion.multiply(Q().slerp(b.quaternion,.10*exert))
   l.hem.position.x+=.035*exert
   l.hem.quaternion.identity().slerp(b.quaternion,.82-.15*exert)
   l.hem.quaternion.multiply(Q().setFromAxisAngle(V(1),-s*(.035+.065*land)))
   l.train.quaternion.multiply(Q().setFromAxisAngle(V(1),-s*(.06+.094*exert+.11*land)))
   l.tip.quaternion.multiply(Q().setFromAxisAngle(Z,-.13*(exert+land)))
   l.last.copy(dest).applyMatrix4(mat)
  }
  const front=Math.max(...legs.map(l=>l.b.position.clone().applyQuaternion(l.a.quaternion).x))
  const open=Math.max(0,Math.atan2(front,.46)-.12)
  bones.Apron.quaternion.slerp(Q().setFromAxisAngle(Z,open+.08*exert+.05*land),.86)
  bones.ApronTip.quaternion.slerp(Q().setFromAxisAngle(Z,-.62*open),.72)
  hip.updateWorldMatrix(true,true)
  const locked=legs.find(l=>l.side===side)
  if(locked){
   const actual=V().setFromMatrixPosition(locked.c.matrixWorld)
   drift=Math.hypot(actual.x-locked.anchor.x,actual.z-locked.anchor.z)
  }
  last.copy(root);lastFacing.copy(forward);walking=travelling;wasDash=sliding;valid=true
  return {side,step,phase:cycle,drift,travelling}
 }
 return {apply,reset,restore}
}




// Runtime swept surfaces. World-space samples keep old air and glints behind a moving fighter.
function makeLingSweep(T,root,rig){
 const V=(...a)=>new T.Vector3(...a),sat=x=>Math.min(1,Math.max(0,x)),{sin,cos,PI}=Math
 const geom=new T.BufferGeometry(),xyz=new Float32Array(4096*3),attr=new Float32Array(4096*4),tri=new Uint16Array(24576)
 const dynamic=(a,n)=>new T.BufferAttribute(a,n).setUsage(T.DynamicDrawUsage)
 geom.setAttribute('position',dynamic(xyz,3));geom.setAttribute('flow',dynamic(attr,4));geom.setIndex(dynamic(tri,1))
 const uniforms={warm:{value:0},power:{value:1},layers:{value:5}}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,uniforms,
 vertexShader:`
 attribute vec4 flow;varying vec4 f;
 void main(){f=flow;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec4 f;
 uniform float warm,power,layers;
 float sq(float a){return a*a;}
 float line(float d,float width){
   float aa=max(.00001,.62*fwidth(d));
   return exp(-sq(d/(width+aa)))*width/(width+aa);
 }
 float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.103,.113,.137));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
 float field(vec2 p){
   vec2 i=floor(p),s=fract(p);s=s*s*(3.-2.*s);
   return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
 }
 void main(){
   float u=f.x,v=f.y,age=f.z;
   vec3 ice=mix(vec3(.065,.86,.84),vec3(1.,.47,.085),warm);
   vec3 edge=mix(vec3(.82,1.,1.),vec3(1.,.94,.70),warm);
   vec3 deep=mix(vec3(.023,.29,.59),vec3(.77,.16,.057),warm);
   vec3 rgb=vec3(0.);
   if(f.w>1.5){
     // Detached flakes have their own ballistic age and taper.
     float flare=max(0.,1.-abs(v))*max(0.,1.-abs(u));
     rgb=mix(ice,edge,.73)*flare*(1.-smoothstep(.045,.202,age))*1.85*step(3.,layers);
   }else{
     float fade=smoothstep(.0,.095,u)*(1.-smoothstep(.92,1.,u));
     float flow=u*11.+age*4.;
     if(f.w>.5){
       float r=field(vec2(flow*2.,v*5.-age*3.));
       rgb=ice*exp(-sq(v*1.87))*(.09+.31*r)*smoothstep(.031,.077,age)*(1.-smoothstep(.085,.244,age))*step(4.,layers);
     }else{
       float cut=1.-smoothstep(.022,.117,age);
       float curl=smoothstep(.008,.029,age)*(1.-smoothstep(.046,.184,age));
       float air=smoothstep(.042,.082,age)*(1.-smoothstep(.097,.27,age));
       float noise=field(vec2(flow,v*4.-age*6.));
       float warp=v+.082*sin(2.35*flow+v*5.)*v+.23*v*(noise-.5);
       float thread=field(vec2(flow*.74,warp*26.+age*5.));
       float lines=pow(max(.0,sin(91.*warp+noise*3.)),6.);
       float lip=line(v,.027)*1.88+.45*line(v,.082);
       rgb=edge*lip*cut;
       if(layers>=2.){
         float x=max(0.,warp);
         float sheet=smoothstep(-.035,.035,warp)*exp(-2.65*x)*(1.-smoothstep(.46,1.12,warp));
         rgb+=mix(ice,deep,smoothstep(.0,.65,x))*sheet*curl*(.75+.69*thread+.47*lines);
         rgb+=ice*(.40*exp(-sq(v*5.3))*cut+.34*line(warp-.123,.012)*curl);
         float tear=.47+.21*sin(flow*1.4+age*7.)+.24*noise;
         rgb+=ice*curl*(line(warp-tear,.017)*smoothstep(.3,.67,noise)*.82+
          line(warp-.86+noise*.31,.009)*thread*.62);
       }
       if(layers>=5.){
         float mist=field(vec2(flow*1.56+noise,warp*5.1-age*4.5));
         rgb+=(deep*.58+ice*.42)*air*(.063+.26*mist)*exp(-sq((warp-.37)*1.4))*
          smoothstep(-.49,-.18,v)*(1.-smoothstep(.96,1.38,v));
       }
     }
     rgb*=fade;
   }
   gl_FragColor=vec4(rgb*power,min(.78,max(rgb.r,max(rgb.g,rgb.b))*.69*power));
 }`})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geom,mat);mesh.name='Ling_RollingEdge';mesh.frustumCulled=false;mesh.renderOrder=15;root.add(mesh)
 let nv=0,ni=0,last='',prev=-1,samples=[],flakes=[]
 function point(q,u,v,age,mode){
  q.toArray(xyz,nv*3);const k=nv*4;attr[k]=u;attr[k+1]=v;attr[k+2]=age;attr[k+3]=mode;return nv++
 }
 function join(i,j){tri[ni++]=j;tri[ni++]=j+1;tri[ni++]=i;tri[ni++]=i;tri[ni++]=j+1;tri[ni++]=i+1}
 function clear(){last='';prev=-1;samples.length=flakes.length=0;mesh.visible=false;geom.setDrawRange(0,0)}
 clear()
 const X=V(1,0,0),Y=V(0,1,0)
 function chip(q,tangent,age,r){
  const a=q.clone().addScaledVector(tangent,-r),b=q.clone().addScaledVector(tangent,.27*r)
  const w=V().crossVectors(tangent,Y)
  if(w.lengthSq()<.01)w.copy(X)
  w.normalize()
  for(const axis of [w,V().crossVectors(tangent,w)]){
   let old
   for(const [p,u] of [[a,-1],[q,0],[b,1]]){
    const size=(u?.03:.16)*r
    const i=point(p.clone().addScaledVector(axis,-size),u,-1,age,2)
    point(p.clone().addScaledVector(axis,size),u,1,age,2)
    if(old!==undefined)join(i,old);old=i
   }
  }
 }
 function update({key,clock,phase,tip,hilt,studio,level=5}){
  const thrust=key==='thrust',wide=key==='broadCut',dash=key==='skimmingCut',brake=key==='stepFinish'
  if(last!==key||phase<prev-.01||clock<(samples.at(-1)?.time??-1)||clock-(samples.at(-1)?.time??clock)>.16){
   clear();last=key
  }
  prev=phase
  const gold=key==='backhand'||brake||wide,axis=tip.clone().sub(hilt).normalize()
  const base=rig.group.getWorldPosition(V()),p=tip.clone().addScaledVector(axis,wide?.24:.145)
  const prior=samples.at(-1)

  if(!prior||clock>prior.time){
   const distance=prior?p.distanceTo(prior.p):0
   const s={p,axis,time:clock,dist:(prior?.dist||0)+distance,phase}
   if(prior&&distance>.04&&distance<2.8&&phase<.68){
    const speed=p.clone().sub(prior.p).normalize()
    const count=Math.min(5,Math.ceil(distance*5))
    for(let i=0;i<count;i++){
     const m=i/count,seed=prior.dist*67+i*37+phase*6
     const origin=prior.p.clone().lerp(p,m).addScaledVector(axis,.34*sin(seed))
     const v=speed.clone().multiplyScalar(1.45+1.17*cos(seed*1.48)).addScaledVector(axis,.49+1.72*sin(seed))
     v.y+=.49+1.62*sin(seed*1.89)
     flakes.push({origin,v,time:prior.time+m*(clock-prior.time),r:.024+.092*(.5+.5*sin(9.7*seed))})
    }
   }
   samples.push(s)
  }
  while(samples.length>36||clock-samples[0].time>.27)samples.shift()
  while(flakes.length>78||flakes.length&&clock-flakes[0].time>.202)flakes.shift()
  nv=ni=0
  uniforms.warm.value=+gold;uniforms.layers.value=level
  uniforms.power.value=(studio?1.03:.87)*(1-sat((phase-.72)/.265))*(dash?.86:1)
  // Real time and arc length are distinct. A stationary blade deposits no new crescent.
  const row=(q,d,u,t,ground,old)=>{
   const a=nv
   // Put a real vertex on the hot rim. A single quad across a taper makes a zigzag.
   for(const v of [-.49,-.09,0,.10,.38,.82,1.38])point(q.clone().addScaledVector(d,v),u,v,t,0)
   const g=q.clone();g.y=base.y+.032
   const flat=d.clone();flat.y=0
   point(g.clone().addScaledVector(flat,-.68),u,-1,t,1)
   point(g.clone().addScaledVector(flat,.98),u,1,t,1)
   if(old!==undefined){for(let k=0;k<6;k++)join(a+k,old+k);if(ground)join(a+7,old+7)}
   return a
  }
  if(thrust){
   // Paired pressure fronts contract on the actual point, leaving the line of aim readable.
   const side=V().crossVectors(axis,Y).normalize()
   const drive=sat(phase/.29)*(1-sat((phase-.4)/.39))
   for(const sign of [-1,1]){
    let old
    for(let i=0;i<=42;i++){
     const u=i/42,b=sin(u*PI),s=sign*(1-u)
     const q=tip.clone().addScaledVector(axis,-1.37+u*(1.51+.72*drive))
       .addScaledVector(side,s*(.18+.45*b)*drive)
     q.y+=s*.24*b*drive
     const dir=side.clone().multiplyScalar(-sign).addScaledVector(Y,-.55*cos(u*4))
     dir.multiplyScalar((.018+.34*b)*drive)
     old=row(q,dir,u,(1-u)*.104+Math.max(0,phase-.45)*.55,true,old)
    }
   }
   uniforms.power.value*=drive
  }else if(samples.length>1){
   const path=samples.filter(s=>s.phase<(dash?1.1:brake?.64:.69))
   if(path.length>1){
    const length=path.at(-1).dist-path[0].dist
    const interp=(k,t,a,b,c,d)=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(-a[k]+3*b[k]-3*c[k]+d[k])*t*t*t)
    let old
    for(let j=0;j<path.length-1;j++){
     const l=path[j],r=path[j+1],a=path[Math.max(0,j-1)].p,d=path[Math.min(path.length-1,j+2)].p
     for(let k=j?1:0;k<=4;k++){
      const x=k*.25,u=(l.dist-path[0].dist+x*(r.dist-l.dist))/Math.max(.0001,length)
      const q=V(...['x','y','z'].map(c=>interp(c,x,a,l.p,r.p,d)))
      const time=Math.max(0,clock-l.time-(r.time-l.time)*x)
      const taper=Math.pow(Math.max(0,sin(PI*u)),.68)*(.61+.61*u)
      const bank=(gold?-1:1)*(.49*sin(u*4.5+.62)+.21)
      const radial=l.axis.clone().lerp(r.axis,x).normalize()
      q.addScaledVector(radial,time*.86)
      const dir=radial.clone().multiplyScalar(-cos(bank)).addScaledVector(Y,sin(bank))
      const width=(wide?.89:dash?.56:.70)*sat(length/.88)*(.97+time*.56)
      dir.multiplyScalar(width*(.045+taper))
      old=row(q,dir,u,time,true,old)
     }
    }
   }
  }
  for(const s of flakes){
   const t=clock-s.time
   if(t<.022)continue
   const a=t-.022,q=s.origin.clone().addScaledVector(s.v,a);q.y-=3.7*a*a
   const v=s.v.clone();v.y-=7.4*a
   chip(q,v.normalize(),a,s.r*(studio?1:1.37))
  }
  geom.setDrawRange(0,ni);mesh.visible=ni>0&&uniforms.power.value>.001
  for(const a of [geom.index,...Object.values(geom.attributes)]){
   a.clearUpdateRanges();a.addUpdateRange(0,a===geom.index?ni:nv*a.itemSize);a.needsUpdate=true
  }
 }
 return {update,clear,visible:()=>mesh.visible,dispose(){mesh.removeFromParent();geom.dispose();mat.dispose()}}
}

// Three dimensional sword breath. The arc is a swept strip of actual blade samples.
// The studio uses four rigid instances of the hero's Jian. Combat retains the equipped blades.
function makeLingSpirit(T,scene,rig){
 const V=(...p)=>new T.Vector3(...p),tau=Math.PI*2,{sin,cos}=Math
 const clamp=x=>Math.min(1,Math.max(0,x)),bell=x=>sin(Math.PI*clamp(x))
 const nodes=rig.skeleton.bones,weapon=nodes.find(b=>b.name==='Weapon'),index=nodes.find(b=>b.name==='Digit1_L')
 const root=new T.Group();root.name='Ling_SwordBreath';scene.add(root)
 const jade=[.19,.94,.85],gold=[1,.63,.20],white=[.87,1,.98]
 const n=4096,geom=new T.BufferGeometry(),P=new Float32Array(n*3),C=new Float32Array(n*4),U=new Float32Array(n)
 for(const [key,arr,d] of [['position',P,3],['tone',C,4],['edge',U,1]])geom.setAttribute(key,new T.BufferAttribute(arr,d).setUsage(T.DynamicDrawUsage))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:'attribute vec4 tone;attribute float edge;varying vec4 col;varying float e;void main(){col=tone;e=edge;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec4 col;varying float e;void main(){float f=abs(e);float k=.56*pow(max(0.,1.-f),2.)+.55*exp(-f*13.);gl_FragColor=vec4(col.rgb,k*col.a);}'})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geom,mat);mesh.frustumCulled=false;mesh.renderOrder=16;root.add(mesh)
 const sweep=makeLingSweep(T,root,rig)
 let used=0,last=-1,previous='',history=[],swords=[]
 function vertex(q,col,w,e){
  q.toArray(P,used*3);C.set(col,used*4);C[used*4+3]=w;U[used]=e;used++
 }
 function strip(col){
  let a,b,power
  return (q,d,w)=>{
   const c=q.clone().sub(d),f=q.clone().add(d)
   if(a&&used+6<=n){
    vertex(a,col,power,-1);vertex(b,col,power,1);vertex(c,col,w,-1)
    vertex(c,col,w,-1);vertex(b,col,power,1);vertex(f,col,w,1)
   }
   a=c;b=f;power=w
  }
 }
 function stroke(a,b,width,col,w){
  const d=b.clone().sub(a).normalize(),u=V(-d.z,0,d.x)
  if(u.lengthSq()<.001)u.set(1,0,0)
  u.normalize()
  for(const v of [u,V().crossVectors(d,u)]){
   const knot=strip(col),r=v.multiplyScalar(width)
   knot(a,r,.02*w);knot(a.clone().lerp(b,.48),r,w);knot(b,r,.01*w)
  }
 }
 function star(q,r,w,col){
  for(const v of [V(1,0,.44),V(.13,1,0),V(-.36,0,.92)]){
   stroke(q.clone().addScaledVector(v,-r),q.clone().addScaledVector(v,r),r*.14,col,w)
  }
 }
 function makeBlades(){
  const local=rig.skeleton.boneInverses[nodes.indexOf(weapon)]
  const g=new T.Group(),mount=new T.Group()
  mount.matrixAutoUpdate=false;mount.matrix.copy(local)
  rig.model.traverse(o=>{if(o.isSkinnedMesh&&o.name==='part_Jian')mount.add(new T.Mesh(o.geometry,o.material))})
  g.add(mount)
  for(let i=0;i<4;i++){const copy=g.clone();root.add(copy);swords.push(copy)}
 }
 const bind=V(1.033,-.511,.285).normalize()
 function clear(){
  sweep.clear();previous='';last=-1;history.length=0;used=0;root.visible=false;geom.setDrawRange(0,0)
  for(const sword of swords)sword.visible=false
 }
 function update({key='',phase=0,studio=false,enabled=true,clock=0,orderKey="",orderPhase=phase,level=5}){
  key=key.replace(/Top$/,'')
  const order=['gatherSteel','swordGuide','reverseGuide','lowerBlade'].indexOf(orderKey||key)
  const dash=key==='skimmingCut'||key==='stepFinish'
  const thrust=key==='thrust',wide=key==='broadCut'
  const hand=thrust||wide||key==='attack'||key==='backhand'||dash
  if(!enabled||(!hand&&order<0)){if(last!==-1)clear();return}
  if(clock<last||clock-last>.21||previous!==key&&!(key==='stepFinish'&&previous==='skimmingCut'))history.length=0
  const changed=previous!==key||clock!==last
  previous=key;last=clock;used=0;root.visible=true
  for(const sword of swords)sword.visible=false
  const world=q=>q.applyMatrix4(rig.group.matrixWorld)
  const front=V(1,0,0).transformDirection(rig.group.matrixWorld)
  if(!hand)sweep.clear()
  if(hand){
   weapon.updateWorldMatrix(true,false)
   const tip=V(1.033,-.511,.285).applyMatrix4(weapon.matrixWorld),hilt=V(.127,-.077,.039).applyMatrix4(weapon.matrixWorld)
   sweep.update({key,clock,phase,tip,hilt,studio,level})
   const col=wide||key==='backhand'||key==='stepFinish'?gold:jade
   const gain=(key==='skimmingCut'?.94:clamp((.97-phase)*4))*(studio?1:.63)
   if(thrust){
    // Keep the point on the measured weapon axis even when the torso turns.
    const axis=tip.clone().sub(hilt).normalize()
    const pulse=clamp((phase-.04)/.17)*clamp((.73-phase)/.31),w=pulse*gain
    const end=tip.clone().addScaledVector(axis,.19+.58*pulse)
    if(studio){
     stroke(hilt,end,.093,jade,w)
     stroke(tip.clone().addScaledVector(axis,-.19),end,.036,white,w*1.23)
     star(tip,.15,w,white)
    }
    if(w>0){
     const side=V(-axis.z,0,axis.x).normalize(),up=V().crossVectors(axis,side)
     for(const v of [side,up]){
      for(const sign of [-1,1]){
       const start=tip.clone().addScaledVector(axis,-.47).addScaledVector(v,sign*(.18-.084*pulse))
       stroke(start,end,.027,sign===1?white:jade,w*.93)
      }
     }
    }
   }else{
    if(changed)history.push({tip,hilt,clock})
    while(history.length>32||clock-history[0].clock>(dash?.155:.136))history.shift()
    for(const [center,r,c,g] of (studio?[[.56,.28,col,.30],[.97,.055,white,.86]]:[[.93,.04,col,.43]])){
     const knot=strip(c)
     for(const p of history){
      const u=clamp(1-(clock-p.clock)/.154)
      knot(p.hilt.clone().lerp(p.tip,center+.04*(1-u)),p.tip.clone().sub(p.hilt).multiplyScalar(r*(.26+.74*u)),gain*g*u*u)
     }
    }
    if(studio){stroke(hilt,tip,.084,white,gain);star(tip,.15,gain,col)}
   }
   if(dash){
    const g=(key==='stepFinish'?clamp(1-2*phase):bell(phase)*.67+.33)*(studio?1:.63)
    for(let i=0;i<5;i++){
     const a=world(V(-.29,.25+i*.28,(i%2?1:-1)*(.22+i*.044)))
     stroke(a,a.clone().addScaledVector(front,-1.72-.6*sin(i*2.8)),.026+.012*(i%3),i%2?jade:white,g)
    }
   }
  }
  if(order>=0){
   index.updateWorldMatrix(true,false)
   const finger=V().applyMatrix4(index.matrixWorld),col=order>=2?gold:jade
   const turn=.18+4*1.08/7,keys=[0,.18,turn,1.32,1.56],t=keys[order]+orderPhase*(keys[order+1]-keys[order])
   const g=clamp(t/.11)*clamp((1.56-t)/.24)
   if(studio)star(finger,.19,g*.85,col)
   const seal=strip(col)
   for(let j=0;j<=30;j++){
    const a=tau*j/30+clock*4
    const rot=rig.group.quaternion
    seal(finger.clone().add(V(.18*cos(a),.14*sin(a),.12*sin(a)).applyQuaternion(rot)),V(.017*cos(a),.024*sin(a),.018*sin(a)).applyQuaternion(rot),g*(.6+.4*cos(3*a-clock*8)))
   }
   if(studio){
    if(!swords.length)makeBlades()
    for(let i=0;i<4;i++){
     const sword=swords[i],s=i%2?1:-1,k=i<2?1:-1
     function rail(t){
      const h=clamp((t-.18)/1.08),a=h*tau*1.37+i*tau/4
      const p=V(.91+1.32*sin(a),1.4+.59*k*cos(a*2)+.11*s,1.43*cos(a))
      const home=V(-1.22+.24*i,1.53+.26*i,s*(.53+.18*i))
      return world(home.lerp(p,clamp(t/.18)*clamp((1.56-t)/.26)))
     }
     const q=rail(t),b=rail(t+.014),d=b.sub(rail(t-.014))
     if(d.lengthSq()<.00001)d.copy(front)
     d.normalize();sword.visible=g>.02;sword.position.copy(q);sword.scale.setScalar(.63*g)
     sword.quaternion.setFromUnitVectors(bind,d)
     const edge=q.clone().addScaledVector(d,.71*g)
     stroke(q,edge,.06,col,.65*g)
     const ribbon=strip(i%2?col:white)
     for(let j=0;j<=14;j++){
      const f=j/14
      ribbon(rail(Math.max(0,t-.156*(1-f))),V(.016,.078,.052).multiplyScalar(.26+.74*f),f*g*.85)
     }
    }
   }
  }
  geom.setDrawRange(0,used)
  for(const a of Object.values(geom.attributes)){
   if(a.clearUpdateRanges){a.clearUpdateRanges();a.addUpdateRange(0,used*a.itemSize)}
   a.needsUpdate=true
  }
 }
 return {update,clear,setVisible(on){root.visible=on&&(used>0||sweep.visible())},dispose(){clear();sweep.dispose();root.removeFromParent();geom.dispose();mat.dispose()}}
}

const Deck=(()=>{
// 苍梧 · 主修境界只改变档位库存，词条品质独立结算。
const labels=['常见','进阶','稀有','奇珍'],grades=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];
const typ=[100,60,16,7];
// 每一境分常规和珍稀两类库存。未开放档位没有库存，也不参与同名衰减。
const levels=[
 [[32,18,8],[20,7,1]],
 [[32,18,9,3],[20,8,3,1]],
 [[32,19,11,5,2],[20,9,4,2,1]],
 [[32,22,15,9,4],[20,10,6,3,2]]
];
// 名称、来源、词条品质、库存组、单张数值、单位、累计加成上限（可选）
const defs=[
 ['角色伤害','通用',0,0,[10,20,30,40,50],'%'],
 ['会心率','通用',1,0,[4,8,12,16,20],'%',70],
 ['攻击速度','通用',0,0,[10,20,30,40,50],'%',180],
 ['技能急速','通用',0,0,[8,16,24,32,40],'%',160],
 ['作用范围','通用',1,0,[6,12,18,24,30],'%',90],
 ['追斩段数','挥剑',2,1,[1,2,3,4,5],'段',10],
 ['持续时间','通用',1,0,[10,20,30,40,50],'%',150],
 ['气血上限','通用',0,0,[15,30,45,60,75],'点'],
 ['常驻飞剑','御剑',2,1,[1,2,3,4,5],'柄',23],
 ['移动速度','通用',1,0,[4,8,12,16,20],'%',60],
 ['治疗效果','通用',1,0,[10,20,30,40,50],'%'],
 ['复刺段数','御剑',3,1,[1,2,3,4,5],'段',8],
 ['剑令轮数','剑令',2,1,[1,2,3,4,5],'轮',7],
 ['灵砂拾取','通用',0,0,[1,2,3,4,5],'米'],
 ['阵法脉冲','阵法',1,0,[1,2,3,4,5],'次',8],
 ['阵眼刷新','阵法',1,0,[1,2,3,4,5],'次',8],
 ['落点连斩','瞬身',1,0,[1,2,3,4,5],'段',10],
 ['受击保护','通用',1,0,[.04,.08,.12,.16,.20],'秒',.6],
 ['连发率','通用',2,1,[4,8,12,16,20],'%',50]
];
function rng(seed){let x=seed;return ()=>{x=(x+0x6D2B79F5)|0;let u=Math.imul(x^x>>>15,x|1);u^=u+Math.imul(u^u>>>7,u|61);return ((u^u>>>14)>>>0)/4294967296}}
const stock=defs.map(d=>levels[0][d[3]]);
const value=(i,j)=>defs[i][4][j];
const initial=defs.map(d=>typ[d[2]]);
const total=initial.reduce((a,b)=>a+b,0);
const cap=i=>defs[i][6]??Infinity;
const gain=(s,i,j)=>Math.round(100*Math.min(value(i,j),cap(i)-s.a[i]))/100;
function fresh(seed,tier=0){
 const cnt=defs.map(d=>levels[tier][d[3]].slice()),qty=cnt.map(x=>x.reduce((a,b)=>a+b,0));
 return {seed,tier,r:rng(seed),cnt,qty,left:qty.slice(),w:initial.slice(),sum:total,a:defs.map(()=>0),cards:[]}
}
const common=defs.map((d,i)=>d[1]==='通用'?i:-1).filter(i=>i!==-1);
const generalWeight=s=>common.reduce((sum,i)=>sum+s.w[i],0);
// First slot is shared across all schools. The other two draw from the whole pool.
function draw(s){
 const out=[];let rem=s.sum;
 for(let k=0;k<3;k++){
  let x=s.r()*(k===0?generalWeight(s):rem),i=0;
  while(i<defs.length){
   if(k===0&&defs[i][1]!=='通用'){i++;continue}
   if(x<s.w[i])break;
   x-=s.w[i++]
  }
  if(i>=defs.length)throw Error('缺少可抽的词条');
  let j=0;
  x=x/s.w[i]*s.left[i];
  while(j<s.cnt[i].length-1&&x>=s.cnt[i][j])x-=s.cnt[i][j++];
  out.push([i,j,s.w[i]]);rem-=s.w[i];s.w[i]=0
 }
 for(const [i,,w] of out)s.w[i]=w;
 return out
}
function take(s,c){
 const [i,j]=c;
 if(!s.cnt[i][j]||!s.w[i])throw Error('库存不足或属性已满');
 s.cnt[i][j]--;s.sum-=s.w[i];s.left[i]--;
 s.w[i]=initial[i]*s.left[i]/s.qty[i]*.8**(s.qty[i]-s.left[i]);
 s.a[i]=Math.round(100*(s.a[i]+gain(s,i,j)))/100;
 if(s.a[i]>=cap(i))s.w[i]=0;
 s.sum+=s.w[i];s.cards.push([i,j])
}
const BASE=100;
const power=a=>BASE+a[0]*BASE/100;
const coeff={hand:.32,dash:.45,flight:.18,order:.34,extraBlade:.08,field:.09,shadow:.415};
const hit=(a,key)=>power(a)*coeff[key];
// 必须抽到额外追斩与复刺。联动后基础追斩和首刺也各计一段。
function pairCount(a,link=true){
 if(!link||!a[5]||!a[11])return 0;
 return Math.min(12,(1+a[5])*(1+a[8])*(1+a[11]))
}
function score(a,link=true){
 const crit=1+Math.min(80,10+a[1])/100;
 const speed=1+a[2]/100,haste=1+a[3]/100,duration=1+a[6]/100;
 const doubleCast=1+Math.min(50,a[18])/100;
 const n=1+a[8];
 const pairs=pairCount(a,link);
 const swing=speed/.54*(coeff.hand*(1+(1+a[5])*.7/3)+pairs*2*coeff.shadow);
 const dash=(coeff.dash+coeff.hand*a[16])/5*haste;
 const flight=coeff.flight/1.6*n*speed*(1+a[11]);
 const order=(coeff.order+coeff.extraBlade*a[12])*(2*n)/12*haste;
 const field=coeff.field*speed*Math.min(1,.7*duration*haste)*(1+a[14]/3);
 return power(a)*crit*(swing+flight+field+(dash+order)*doubleCast)
}
function select(s,hand,mode='best',link=true){
 if(mode==='random')return Math.floor(rng((s.seed*31+s.cards.length)^0xf691)()*3);
 let high=-1,k=0,base=score(s.a,link);
 for(let t=0;t<3;t++){
  const [i,j]=hand[t],v=gain(s,i,j),before=s.a[i];
  s.a[i]+=v;let m=score(s.a,link)-base;s.a[i]=before;
  if(mode==='circle'&&[14,15].includes(i)&&s.cards.filter(c=>c[0]===14||c[0]===15).length<3)m+=base*100;
  if(mode==='fleet'&&[2,8,11,12].includes(i))m+=base*(i===8?.6:.18);
  if(mode==='safe'&&[4,6,7,9,10,13,17].includes(i)&&s.cards.length%4===1)m+=base;
  if(m>high){high=m;k=t}
 }
 return k
}
function run(seed,n=20,mode='best',tier=0){
 let s=fresh(seed,tier);for(let t=0;t<n;t++){const h=draw(s);take(s,h[select(s,h,mode)])}return s
}
const D=500;
// 完整本、已学并锋、输出优先的累计目标。只对照统计，抽牌不读取目标。
const targets={picks:20,pct6x:10,pct12x:3};
const nameOf=([i,j])=>defs[i][0]+' +'+value(i,j)+defs[i][5];
function chance(s,i){
 const all=s.sum,w=s.w,g=generalWeight(s);let q=common.includes(i)?w[i]/g:0;
 for(const j of common){
  if(i===j||w[j]<=0)continue;
  const p=w[j]/g,rest=all-w[j];q+=p*w[i]/rest;
  for(let k=0;k<w.length;k++)if(k!==j&&k!==i&&w[k]>0)q+=p*w[k]/rest*w[i]/(rest-w[k])
 }
 return q
}
function lastStage(seed){return rng(seed^0x61af9)()}
function arrayCards(s){return s.cards.filter(c=>c[0]===14||c[0]===15).length}
function arrayLabel(s,book=true){
 if(arrayCards(s)<3)return '阵修 '+arrayCards(s)+'/3';
 let g=lastStage(s.seed);
 return g<.1&&book?'结丹反制':g<.5?'筑基反制':'守阵'
}
return {levels,grades,gain,cap,fresh,draw,take,score,select,run,arrayCards,lastStage,chance,nameOf,defs,stock,labels,D,hit,power,coeff,common,pairCount,targets};




})();
const mountain=(()=>{
const world=new T.Group(),cast=new T.Group();
const patterns=webFinishes(["paving", "stone", "timber", "copper", "court"]);
const P=(()=>{
'use strict';
// X east, Z south in metres. Local elevations are relative to the south camp.
const $=id=>document.getElementById(id);
const PI=Math.PI, TAU=2*PI, {sin,cos,sqrt,hypot,min,max,floor,abs,exp,atan2}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
const dist=(p,q)=>hypot(p.x-q.x,p.z-q.z);
function rng(seed){
  let s=seed>>>0;
  return ()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
}
function shuffle(arr,rand){
  let a=arr.slice();
  for(let i=a.length-1;i>0;i--){let j=floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
const spawn={x:240,z:448}, sect={x:240,z:90,w:150,h:120};
const vertices=[
 {name:'松崖',dir:'西北',x:165,z:30,h:42,sign:'松',line:'沿西侧栈道向北，从老松与崖壁之间切入。',guard:'两名剑卫轮流封住窄道，崖上的弩手能越过前排射击。',tip:'借西边巨石挡住弩线，等剑卫错身再贴近阵眼。'},
 {name:'悬瀑',dir:'东北',x:315,z:30,h:38,sign:'瀑',line:'沿东侧河岸逆流而上，从瀑布旁的短阶登台。',guard:'两名术士在高台交替落雷，水边的狭路限制横移。',tip:'在下层骗出落雷，趁空档上台。北侧石径可撤向松崖。'},
 {name:'镇石',dir:'西南',x:165,z:150,h:18,sign:'石',line:'从中部盆地沿西坡上行，崖外的石柱群可供迂回。',guard:'一名重甲力士据守正面，附近还有两名巡山弟子。',tip:'先把力士引到石柱外，绕过他的正面再攻击阵眼。'},
 {name:'照夜',dir:'东南',x:315,z:150,h:16,sign:'灯',line:'从南坡石灯道上行，也可经东边石桥绕到侧面。',guard:'两名快剑弟子巡逻，灯台周期点亮并标出落剑范围。',tip:'灯亮时往桥头拉开，落剑后折返。这里适合向北连攻悬瀑。'}
];
const places=[
 ['掌门大殿',240,49,42,17,36,'宗门唯一的大首领常驻此殿。掌门以扇形剑气封锁殿前，结丹护法守住两侧。击败掌门后可带走大量心法残篇与残剑。'],
 ['藏经阁',196,56,24,16,32,'西侧高台，双层檐下驻守远程术士。可从丹房后的窄阶上行，避开演武场正面。'],
 ['兵器阁',284,56,24,16,32,'东侧高台，剑卫从回廊增援大殿。靠东墙的后阶通往此处。'],
 ['演武场',240,95,44,34,24,'中路的开阔战场。两队内门弟子交错巡守，左右廊道能绕过中心。北侧主阶直达掌门大殿。'],
 ['炼丹房',193,92,22,14,24,'西院有丹炉和药圃，可利用炉座分开近战守卫。后侧支路连接藏经阁。'],
 ['炼器坊',287,92,22,14,24,'东院锻炉、砧台和料架压窄道路，贴东墙可转上兵器阁。'],
 ['弟子居',195,125,30,22,18,'西侧聚居的三处院落。外门弟子会从巷道合围，院墙转角可以隔断视线。'],
 ['灵兽苑',285,125,31,22,18,'东侧围栏与兽舍之间形成回路。灵兽会突进，沿围栏走可避开正面。'],
 ['南山门',240,145,32,8,16,'主阶正对山门。大阵解除后穿过门楼进入前院，两名结丹门卫看守主路。东西两侧另有偏门。']
].map(([name,x,z,w,d,h,desc],i)=>({name,x,z,w,d,h,desc,i}));
const kinds={
 ruin:{name:'遗迹',icon:'ruin',color:'#ffd387',action:'探查古碑',text:'获得心法残篇，带回基地鉴定后随机获得心法。这里也可能发现更稀有的心得。'},
 spring:{name:'灵泉',icon:'spring',color:'#75ebda',action:'汲取灵气',text:'短暂停留吸收灵气，大幅提升本局经验。适合尽早访问，争取在后续遭遇前多拿几次强化。'},
 sword:{name:'剑冢',icon:'sword',color:'#c0d3ff',action:'收取残剑',text:'收取封在剑冢里的残剑，带回基地的剑冢鉴定。撤离前留好绕开主路的退路。'}
};
const tiers=['筑基','结丹','元婴','化神'];
const region=(x,z)=>z<158?(x<180?'西山断崖':'悬瀑台地'):z>345?(x<155?'南麓竹海':x>325?'回澜古林':'南山道'):x>355?'灵河东岸':x<140?'乱石谷':z<226?'青岚山脚':'古柱原';
const plots=[
  [73,102,1],[106,135,1],[70,176,1],[410,74,1],[433,145,1],[416,198,1],
  [152,214,1],[197,205,1],[292,209,1],[296,243,1],[227,245,1],
  [62,232],[120,261],[173,259],[265,263],[307,270],[425,272],
  [86,320],[149,326],[210,309],[268,326],[318,306],
  [70,383],[125,410],[168,386],[208,408],[272,390],[315,416],[413,404],[428,310],[300,355]
].map(([x,z,high],i)=>({x,z,high:!!high,slot:i+1,area:region(x,z)}));
const bridges=[83,180,285,388];
function river(z){return 364-12*cos((z-30)*.028)+16*sin((z-110)*.035)+6*sin(z*.061)}
function waterW(z){return 7.8+1.2*cos(z*.092)+14*exp(-(((z-125)/17)**2))+11*exp(-(((z-329)/24)**2))}
const rocks=[
 [37,121,16,39,1.25],[101,65,19,32,.9],[61,289,21,24,1.22],[102,221,15,20,.82],
 [137,295,27,11,.78],[183,351,17,11,.5],[282,294,17,10,.57],[330,345,12,23,.7],
 [447,228,27,16,1.2],[421,351,18,17,.83],[137,171,12,14,.75],[103,365,17,12,.51],
 [154,446,29,20,.8],[345,455,26,20,.73],[220,177,9,12,.44],[261,177,9,12,.44],
 [128,99,10,24,1.28],[373,66,7,17,.75],[28,409,14,29,.9],[38,62,14,16,.9]
];
function rough(x,z){
  return min(x-20-6*sin(z*.11)-5*cos(z*.042),460-x+7*cos(z*.088)+4*sin(z*.033),
    z-9+4*cos(x*.066)-max(0,abs(x-240)-100)*.19,465-z+6*cos(x*.06)-max(0,abs(x-240)-85)*.13);
}
function obstacle(x,z,pad=0){
  if(rough(x,z)<pad)return true;
  if(abs(x-river(z))<waterW(z)+pad&&!bridges.some(b=>abs(z-b)<=5-pad&&abs(x-river(b))<=19-pad))return true;
  if(x>165-pad&&x<315+pad&&z>30-pad&&z<150+pad)return true;
  return rocks.some(([cx,cz,rx,rz])=>((x-cx)/(rx+pad))**2+((z-cz)/(rz+pad))**2<1);
}
const GRID=121, UNIT=4, LEN=GRID*GRID;
const solid=new Uint8Array(LEN);
for(let i=0;i<LEN;i++)solid[i]=+obstacle(i%GRID*UNIT,floor(i/GRID)*UNIT,1.5);
const idx=(x,z)=>Math.round(x/UNIT)+GRID*Math.round(z/UNIT);
const loc=k=>({x:k%GRID*UNIT,z:floor(k/GRID)*UNIT});
function survey(events){
  // Four-neighbour flood fill. The path ends outside an intact ward, never in its centre.
  let block=solid.slice(),from=new Int32Array(LEN).fill(-1),queue=new Int32Array(LEN);
  for(const p of events){
    for(let z=p.z-p.r-4;z<=p.z+p.r+4;z+=UNIT)
      for(let x=p.x-p.r-4;x<=p.x+p.r+4;x+=UNIT){
        const k=idx(x,z); if(dist(loc(k),p)<=p.r+1.8)block[k]=1;
      }
  }
  const start=idx(spawn.x,spawn.z);queue[0]=start;from[start]=start;
  let end=1;
  for(let n=0;n<end;n++){
    let i=queue[n];
    for(const j of [i-GRID,i-1,i+1,i+GRID])if(!block[j]&&from[j]===-1){from[j]=i;queue[end++]=j}
  }
  function clear(a,b){
    const steps=Math.ceil(dist(a,b));
    for(let i=0;i<=steps;i++){
      const x=lerp(a.x,b.x,i/steps),z=lerp(a.z,b.z,i/steps);
      if(obstacle(x,z,.6)||events.some(p=>hypot(x-p.x,z-p.z)<p.r+.7))return false;
    }
    return true;
  }
  let paths=[];
  for(const p of [...events,...vertices]){
    let k=-1;
    for(let n=0;n<end;n++){
      const a=queue[n];
      if(abs(a%GRID*UNIT-p.x)>(p.r||5)+6)continue;
      // Approach the northern plinths on their exposed flanks instead of through a wall.
      if(!p.r && p.z===30 && ((p.x===165?a%GRID*UNIT>159:a%GRID*UNIT<321)||floor(a/GRID)*UNIT<32))continue;
      if(!p.r && p.z===150 && floor(a/GRID)*UNIT<155)continue;
      if(dist(loc(a),p)<=(p.r||5)+5.5){k=a;break}
    }
    if(k===-1)return null;
    const raw=[loc(k)];
    while(k!==start){k=from[k]; raw.push(loc(k))}
    raw.reverse();
    let pts=[raw[0]],length=0;
    for(let i=0;i<raw.length-1;){
      let j=raw.length-1;
      while(j>i+1&&!clear(raw[i],raw[j]))j--;
      if(j===i+1&&!clear(raw[i],raw[j]))return null;
      length+=dist(raw[i],raw[j]);pts.push(raw[j]);i=j;
    }
    paths.push({pts,length:Math.round(length)});
  }
  return paths;
}
const candidates=plots.filter(p=>{
  const r=p.high?20:16;
  if(dist(p,spawn)<48||obstacle(p.x,p.z,r+1))return false;
  if(bridges.some(z=>hypot(max(0,abs(p.x-river(z))-19),max(0,abs(z-p.z)-5))<r+3))return false;
  for(let i=0;i<20;i++)if(obstacle(p.x+(r+1)*cos(i*PI/10),p.z+(r+1)*sin(i*PI/10)))return false;
  return true;
});
function deal(seed){
  const rand=rng(seed),choice=arr=>arr[floor(rand()*arr.length)];
  const kind=()=>{const k=rand();return k<.4?'ruin':k<.7?'spring':'sword'};
  const upper=candidates.filter(p=>p.high), ground=candidates.filter(p=>!p.high);
  for(let n=0;n<120;n++){
    let gold=choice(upper),picks=[choice(ground.filter(p=>p.z>350&&dist(spawn,p)<105))];
    for(const p of shuffle(ground.concat(upper),rand)){
      if(picks.length===4)break;
      if([gold,...picks].every(a=>dist(a,p)>77)&&picks.filter(a=>a.area===p.area).length<2)picks.push(p);
    }
    if(picks.length!==4||!picks.some(p=>p.x<196)||!picks.some(p=>p.x>284))continue;
    const mix=shuffle(['spring','sword','ruin',kind()],rand);
    const events=picks.sort((a,b)=>dist(a,spawn)-dist(b,spawn)).concat(gold).map((p,i)=>({...p,i,r:i===4?20:16,realm:tiers[+(i===4)],kind:i===4?kind():mix[i]}));
    const paths=survey(events);if(paths)return {seed,events,paths};
  }
  throw new Error('未能生成可达的事件布局');
}

// Hand-authored approach studies in the same coordinates. These represent proposed attacks.
const defenses=[
 {units:[[153,24,'弩手'],[150,43,'剑卫'],[159,47,'剑卫']],trails:[[[150,32],[150,51]],[[158,38],[159,51]]],danger:[['cone',153,24,34,1.61,.19]],label:'弩箭射界',mark:[147,55]},
 {units:[[325,23,'术士'],[320,41,'术士']],trails:[],danger:[['disc',329,47,5.3],['disc',327,33,5]],label:'交替落雷',mark:[332,56]},
 {units:[[159,159,'力士'],[147,151,'弟子'],[173,162,'弟子']],trails:[[[147,141],[147,159],[155,167]],[[167,161],[177,166],[184,174]]],danger:[['cone',159,159,12,1.91,.92]],label:'正面重击',mark:[155,175]},
 {units:[[326,154,'快剑'],[310,160,'快剑']],trails:[[[326,137],[327,156],[339,166]],[[301,158],[314,161],[321,157]]],danger:[['disc',321,160,6],['disc',315,163,5.3],['disc',315,168,4.5]],label:'石灯落剑',mark:[320,176]}
];

const roads=[
 [[240,456],[239,423],[232,403],[245,370],[233,339],[236,305],[245,285],[243,263],[239,232],[239,201],[240,185],[240,149]],
 [[239,430],[202,416],[177,406],[151,405],[115,404],[70,386],[54,358],[73,329],[110,308],[109,270],[78,249],[59,219],[63,183],[93,153],[90,119],[83,105],[70,86],[74,57]],
 [[235,420],[273,414],[307,401],[346,388],[383,388],[407,398],[432,383],[441,356],[430,311],[409,278],[416,236],[407,197],[408,165],[431,128],[420,92],[392,83],[340,83],[326,90]],
 [[75,330],[128,335],[159,327],[189,308],[227,306],[257,320],[300,323],[314,311],[329,285],[371,285],[410,278]],
 [[64,181],[105,188],[124,210],[155,220],[185,216],[215,220],[239,230],[266,225],[295,211],[323,194],[352,180],[395,180],[416,194]],
 [[113,393],[143,374],[155,339]],[[323,394],[301,369],[300,324]],
 [[102,270],[126,258],[165,254],[192,268],[225,275],[245,282],[284,262],[311,269],[331,285]],
 [[93,154],[122,145],[151,157],[181,173],[213,188],[241,192],[275,185],[308,171],[326,152],[345,168],[352,180]],
 [[180,218],[165,191],[152,161],[150,128],[143,87],[151,42],[157,21],[189,18],[223,20],[253,18],[288,18],[320,20],[326,34],[326,49],[325,83],[329,111],[332,137],[326,152],[305,186],[288,211]],
 [[244,366],[282,355],[301,323]],[[174,253],[153,222]],[[312,266],[295,211]],[[89,119],[111,111],[117,96],[125,70],[149,55]],
 [[240,406],[212,399],[201,372],[210,338],[233,312]]
];
function smoothPath(a){
 let pts=[];
 for(let i=0;i<a.length-1;i++){
  const A=a[max(i-1,0)],B=a[i],C=a[i+1],D=a[min(i+2,a.length-1)];
  const count=Math.ceil(hypot(C[0]-B[0],C[1]-B[1])/1.6);
  for(let j=0;j<count;j++){
   const t=j/count;
   pts.push([0,1].map(u=>B[u]+.5*t*((C[u]-A[u])+t*(2*A[u]-5*B[u]+4*C[u]-D[u]+t*(-A[u]+3*B[u]-3*C[u]+D[u])))));
  }
 }
 return pts.concat([a[a.length-1]]);
}
const trails=roads.map(smoothPath);

return {rng,rough,rocks,river,waterW,bridges,spawn,vertices,defenses,places,region,candidates,kinds,deal,trails}})();
// XZ world in metres. Heights, collision and art use the plan's north-west origin.
const pass=0x405558,stone=0x7a8985,cream=0xddd1ab,red=0x922e20,wood=0x542e20,
 gold=0xe1a54d,ink=0x192f35,teal=0x225657,flame=0xffcf52;
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)},scrub=(x,a,b)=>smooth((x-a)/(b-a));
let rand=P.rng(116048);const rr=(a,b)=>lerp(a,b,rand()),choice=a=>a[floor(rand()*a.length)];
const flows={value:0},feet={value:0};
const statics=new Map(),tmp=new T.Object3D(),tiles=[],blocks=[],accents=[],beacons=[];
const brass=new T.CylinderGeometry(.5,.5,1,48);
const solidMat=new T.MeshStandardMaterial({roughness:.89,flatShading:true});
const litMat=new T.MeshBasicMaterial();
const coverMat=new T.MeshLambertMaterial({side:T.DoubleSide});
const focusZ={value:0},nearFoes={value:Array.from({length:5},()=>new T.Vector4(-1e5,-1e5,-1e5,-1e5))};
function frameMasks(){
 focusZ.value=player.z;
 if(!player.fnd)return;
 const subjects=player.fnd.arrivals.filter(e=>e.group.visible).concat(alive.filter(e=>!e.ward&&e.hp>0&&e.group.visible&&dist(e,player)<13)
  .sort((a,b)=>dist(a,player)-dist(b,player)));
 for(let i=0;i<5;i++){
  const target=subjects[i]?.group,v=nearFoes.value[i];
  if(!target){v.set(-1e5,-1e5,-1e5,-1e5);continue}
  const a=target.position,b=vec(a.x,a.y+.79,a.z).project(cam);
  v.set((b.x*.5+.5)*stage.width,(b.y*.5+.5)*stage.height,a.z,a.y)
 }
}
function seeThrough(shader){
 shader.uniforms.focusZ=focusZ;shader.uniforms.nearFoes=nearFoes;
 shader.uniforms.cut=cut;shader.uniforms.floorY=feet;
 shader.vertexShader='varying float tower,depthZ;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vec4 atW=modelMatrix*instanceMatrix*vec4(transformed,1.);tower=atW.y;depthZ=atW.z;');
 shader.fragmentShader='uniform vec4 cut,nearFoes[5];uniform float floorY,focusZ;varying float tower,depthZ;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(cut.z>0.){float d=tower>floorY+.38&&depthZ>focusZ-.34?distance(gl_FragCoord.xy,cut.xy)/cut.z:10.;for(int i=0;i<5;i++){vec4 foe=nearFoes[i];if(depthZ>foe.z-.28&&tower>foe.w+.21)d=min(d,distance(gl_FragCoord.xy,foe.xy)/(cut.z*.71));}if(d<1.05 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.5698403)))>smoothstep(.55,1.05,d)*.935+.065)discard;}');
}
solidMat.onBeforeCompile=seeThrough;litMat.onBeforeCompile=seeThrough;
function instance(geo,x,y,z,w,h,d,color,rot=0,tilt=0,pitch=0,mat=solidMat){
 if(mat===solidMat){
  if(geo===boulder){geo=crag;mat=finishes.stone}
  else if(color===red||color===wood)mat=finishes.timber;
  else if(color===stone||color===pass||color===cream)mat=finishes.stone;
  else if(color===gold)mat=finishes.copper;
 }
 let key=floor(x/28)+'_'+floor(z/28)+'_'+geo.id+'_'+mat.id;
 let b=statics.get(key);if(!b)statics.set(key,b={geo,mat,m:[],c:[]});
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);
 if(rot?.isQuaternion)tmp.quaternion.copy(rot);else tmp.rotation.set(pitch,rot,tilt,'YXZ');
 tmp.updateMatrix();b.m.push(...tmp.matrix.elements);
 const col=C(color);b.c.push(col.r,col.g,col.b);
}
const B=(...a)=>instance(box,...a),D=(x,y,z,r,h,c)=>instance(brass,x,y,z,2*r,h,2*r,c);
function rod(x,y,z,X,Y,Z,r,c,geo=cyl){
 let v=vec(X-x,Y-y,Z-z),l=v.length();if(l<.001)return;
 instance(geo,(x+X)/2,(y+Y)/2,(z+Z)/2,r,l,r,c,new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.normalize()));
}
function flush(parent){
 for(const {geo,mat,m,c} of statics.values()){
  const a=new T.InstancedMesh(geo,mat,c.length/3);
  a.instanceMatrix.array.set(m);a.instanceColor=new T.InstancedBufferAttribute(new Float32Array(c),3);
  a.castShadow=mat!==lawn&&mat!==coverMat&&mat!==litMat&&mat!==shadeMat;a.receiveShadow=mat!==litMat;a.computeBoundingSphere();
  parent.add(a);
 }
 statics.clear();
}
const imp=(x,z,w,d)=>blocks.push([x,z,w*.5+.34,d*.5+.34]);
const wet=(x,z)=>abs(x-P.river(z))-P.waterW(z);
function grade(z){
 return 13*scrub(z,224,170)+3*clamp((170-z)/13)+8*clamp((122-z)/11)+9*clamp((78-z)/12)+3*clamp((64-z)/6);
}
function base(x,z){
 const f=grade(z);
 const valley=(.64*sin(x*.077+cos(z*.037))+.48*sin(z*.076+x*.041)+.21*cos(z*.15-x*.114))*
 scrub(hypot(x-240,z-448),13,26)*scrub(max(abs(x-240)-90,abs(z-90)-69),0,17);
 const corner=(2*scrub(x,204,165)*scrub(z,116,143)+(2+4*scrub(x,280,165))*scrub(z,57,36))*scrub(abs(x-240),107,82);
 return f+valley+corner*scrub(abs(x-240),65,75);
}
function riverH(z){return grade(z)-.94+4*scrub(z,67,55)}
function bridgeAt(x,z,margin=0){return P.bridges.find(b=>abs(z-b)<5-margin&&abs(x-P.river(b))<19-margin)}
function natural(x,z){
 let h=base(x,z);
 for(const v of P.candidates)if(abs(v.x-x)<14&&abs(v.z-z)<14)h=lerp(h,base(v.x,v.z),scrub(hypot(x-v.x,z-v.z),13.5,8));
 const w=wet(x,z),r=riverH(z);
 let val=lerp(r-1.46,h,scrub(w,-1.9,1.55));
 if(w<7&&z<70)val+=max(0,(r+.32-h))*scrub(w,7,1)*scrub(w,-1,2);
 for(const b of P.bridges){
  const dx=abs(x-P.river(b));
  if(dx<24&&abs(z-b)<10)val=lerp(val,grade(b),scrub(w,0,3)*scrub(dx,24,18.8)*scrub(abs(z-b),10,5));
 }
 return val;
}
const side=545,offset=32,heights=new Float32Array(side*side);
function land(x,z){
 const u=clamp(x+offset,0,side-1.01),v=clamp(z+offset,0,side-1.01),i=floor(u)+floor(v)*side,a=u%1,b=v%1;
 return a+b<1?heights[i]*(1-a-b)+heights[i+1]*a+heights[i+side]*b:heights[i+side+1]*(a+b-1)+heights[i+side]*(1-a)+heights[i+1]*(1-b)
}
const floors=[];
function top(x,z,w,d,y){floors.push([x,z,w/2,d/2,y])}
function stand(x,z){
 let y=land(x,z);
 for(const [cx,cz,u,v,h] of floors)if(abs(x-cx)<=u&&abs(z-cz)<=v)y=max(y,h);
 return y;
}
const mask=new Uint8Array(512*512);
const road=(x,z)=>mask[floor(x)+512*floor(z)];
function fieldTexture(){
 return canvasTexture(4096,(g,s)=>{
  const u=s/(side-1);
  g.fillStyle='#748862';g.fillRect(0,0,s,s);
  for(const [w,a] of [[16,125],[44,94],[134,65],[518,48],[1580,35]]){
   const c=document.createElement('canvas');c.width=c.height=w;
   const ctx=c.getContext('2d'),data=ctx.createImageData(w,w),p=data.data;
   for(let i=0;i<p.length;i+=4){
    const warm=rand()>.53;p[i]=warm?246:9;p[i+1]=warm?202:69;p[i+2]=warm?117:67;p[i+3]=rand()*a
   }
   ctx.putImageData(data,0,0);g.drawImage(c,0,0,s,s);
  }
  g.scale(u,u);g.translate(offset,offset);g.lineJoin=g.lineCap='round';
  function trail(a,w){
   g.beginPath();a.forEach(([x,z],i)=>{
    i?g.lineTo(x,z):g.moveTo(x,z);
    for(let h=-6;h<=6;h++)for(let k=-6;k<=6;k++)if(h*h+k*k<(w*.5+1)**2)mask[floor(x+h)+512*floor(z+k)]=1;
   });
   for(const [k,c] of [[4,'#bd986232'],[2,'#b58c5882'],[0,'#ad9376c2'],[-1,'#dcc09255']]){
    g.lineWidth=w+k;g.strokeStyle=c;g.stroke()
   }
   for(const [x,z] of a)for(let j=0;j<26;j++){
    let dx=x+rr(-.6,.6)*w,dz=z+rr(-.6,.6)*w;
    g.fillStyle=choice(['#f6e2ac61','#88624a59','#f3da972a','#7357383e']);g.beginPath();g.ellipse(dx,dz,rr(.09,.27),rr(.055,.18),rr(0,PI),0,tau);g.fill()
   }
  }
  P.trails.forEach((a,i)=>trail(a,i===0?7.4:i<6?4.9:3.65));
  for(const [x,z,rx,rz] of P.rocks){
   g.save();g.translate(x,z);g.scale(rx,rz);
   const t=g.createRadialGradient(0,0,.62,0,0,1.57);t.addColorStop(0,'#273627cb');t.addColorStop(1,'#2a382800');g.fillStyle=t;g.fillRect(-2,-2,4,4);g.restore()
  }
  for(let j=0;j<226000;j++){
   const x=rand()*490,z=rand()*490;
   g.fillStyle=choice(['#f9df956f','#12492856','#e4efb239','#2447374a']);g.fillRect(x,z,rr(.08,.32),rr(.06,.28))
  }
 })
}
const shadeMat=new T.MeshBasicMaterial({map:soft,transparent:true,color:0x0b141c,depthWrite:false,opacity:.87,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
function shadeAt(x,z,w,d=w,level=stand(x,z)){
 instance(pad,x,level+.035,z,w,1,d,0xffffff,0,0,0,shadeMat)
}
function landscape(){
 const map=fieldTexture(),material=new T.MeshStandardMaterial({map,roughness:1,vertexColors:true});
 for(let j=0;j<side;j++)for(let i=0;i<side;i++)heights[j*side+i]=natural(i-offset,j-offset);
 const grain=canvasTexture(512,(g,n)=>{
  g.fillStyle='#868a81';g.fillRect(0,0,n,n);
  for(let i=0;i<26000;i++){g.fillStyle=rand()<.47?'#423a235e':'#ecebb257';g.fillRect(rand()*n,rand()*n,rr(.45,3),rr(.65,2))}
 });
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.colorSpace=T.NoColorSpace;
 material.onBeforeCompile=s=>{
  s.uniforms.grain={value:grain};
  s.fragmentShader='uniform sampler2D grain;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=.09+texture2D(grain,vMapUv*68.).rgb*1.04+texture2D(grain,vMapUv*28.).rgb*.4;');
 };
 for(let j=0;j<17;j++)for(let i=0;i<17;i++){
  const x0=i*32-offset,z0=j*32-offset,geo=new T.PlaneGeometry(32,32,32,32).rotateX(-PI/2),a=geo.attributes.position,c=[];
  for(let k=0;k<a.count;k++){
   const x=x0+k%33,z=z0+floor(k/33),w=wet(x,z);
   a.setXYZ(k,x,land(x,z),z);geo.attributes.uv.setXY(k,(x+offset)/544,1-(z+offset)/544);
   const riparian=scrub(w,32,0),forest=clamp((sin(x*.028)+sin(z*.039))*.2+.44);
   c.push(.67-.31*forest-.26*riparian,.73+.09*forest,.79+.31*riparian+.26*forest);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();
  const m=mesh(geo,material,world);m.receiveShadow=true
 }
 riverMesh();
}
function riverMesh(){
 const g=new T.PlaneGeometry(1,1,16,1088),pos=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<pos.count;i++){
  let a=i%17/8-1,z=floor(i/17)*.5-32;
  pos.setXYZ(i,P.river(z)+a*(P.waterW(z)+.91),riverH(z),z);uv.setXY(i,a,z);
 }
 const m=new T.ShaderMaterial({uniforms:{t:flows},side:T.DoubleSide,
 vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:[
 'varying vec2 p;uniform float t;void main(){',
 'float x=p.x*17.,z=p.y-t*1.35;float X=x+.23*sin(2.1*x+sin(z*1.75))+.39*cos(x*.54+z*.83);float Z=z+.13*sin(x*4.62+z*.81)+.16*cos(z*4.2+t);float f=sin(Z*8.+sin(X*3.))*sin(X*4.+Z*.7)+sin(X*1.4+Z*3.1)*.58;',
 'float surf=smoothstep(.89,1.01,abs(p.x)+.037*f);float waterfall=smoothstep(53.,59.,p.y)*(1.-smoothstep(66.,72.,p.y));',
 'vec3 water=mix(vec3(.045,.21,.28),vec3(.21,.56,.51),.17+.77*abs(p.x)+.087*f+.059*sin(x+p.y+t));',
 'water+=vec3(.13,.18,.16)*smoothstep(1.22,1.53,f)+surf*.46;',
 'water+=waterfall*(.25+.082*sin(x*9.+.36*sin(Z*2.8-t*4.))+.057*f);float froth=exp(-abs(p.y-66.7-.45*f)*.72);water=mix(water,vec3(.68,.88,.85),froth*.79); gl_FragColor=vec4(water,1.);}'].join('\n')});
 mesh(g,m,world);
 for(let i=0;i<2400;i++){
  const z=rr(2,483),x=P.river(z)+(P.waterW(z)+rr(-.88,1.42))*choice([-1,1]);
  if(bridgeAt(x,z,-1))continue;
  const s=rr(.12,1.06);
  instance(boulder,x,max(land(x,z),riverH(z))-.16,z,s,s*rr(.32,.92),s*.84,choice([stone,pass,0x354f4c,0x657967]),i)
 }
 for(let z of P.bridges){
  const x=P.river(z),y=grade(z)+.15;
  for(let i=-19;i<=19;i++){
   const h=y+.64*cos(i/19*PI/2);
   instance(box,x+i,h-.36,z,.996,.72,10,choice([0x869597,0x768486,0x889392,0x899395]),0,0,0,finishes.paving);
   for(let side of [-1,1]){
    B(x+i,h+.027,z+side*3.94,.987,.063,.54,pass);
    B(x+i,h+.074,z+side*3.74,.993,.058,.043,gold);
    B(x+i,h+.084,z+side*3.98,.198,.014,.198,gold,PI/4);
   }top(x+i,z,1.01,10,h);
   for(const d of [-1,1]){
    const t=z+d*4.78;B(x+i,h+.42,t,1.04,.15,.19,stone);B(x+i,h+.86,t,1.03,.18,.24,cream);
    if(i%3===0){B(x+i,h+.54,t,.39,1.23,.39,pass);B(x+i,h+1.21,t,.46,.17,.46,gold)}
   }
  }
  for(let s of [-1,1])for(let d of [-1,1])lamp(x+s*19,z+d*5,1.55);
 }
}

const crag=new T.DodecahedronGeometry(.62,1).scale(.92,1.16,1),finishes={},windU={value:1},layersU={value:1};

const tickTextures=[];
async function materials(){
 const loader=new T.TextureLoader();
 await Promise.all(Object.entries(patterns).map(async ([name,images])=>{
  const [albedo,norm,orm]=await Promise.all(images.map(async data=>{
   let tx=await loader.loadAsync(data);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;return tx
  }));
  if(name==='court'){finishes.court=courtStone(albedo,norm);return}
  albedo.colorSpace=T.SRGBColorSpace;
  const metal=name==='copper';
  const mat=finishes[name]=new T.MeshStandardMaterial({roughness:metal?.47:.78,metalness:metal?.57:0,envMap:metal?studioProbe():null,envMapIntensity:.76});
  mat.onBeforeCompile=s=>{
   seeThrough(s);
   Object.assign(s.uniforms,{albedo:{value:albedo},relief:{value:norm},orm:{value:orm},tile:{value:({paving:3.7,timber:2.6,copper:1.3,stone:3.1})[name]},lift:{value:name==='stone'?1.7:1}});
   s.vertexShader='varying vec3 posW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nposW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='varying vec3 posW;uniform sampler2D albedo,relief,orm; uniform float tile,lift;\n'+s.fragmentShader
   .replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec3 axis=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));',
   'vec2 uv0=(axis.y>max(axis.x,axis.z)?posW.xz:axis.x>axis.z?posW.zy:posW.xy)/tile;',
   'vec3 su=texture2D(albedo,uv0).rgb; vec3 orm3=texture2D(orm,uv0).rgb;',
   'float mottled=sin(posW.x*1.9+sin(posW.z*4.1))+sin(posW.z*.83+posW.x*.43);',
   'diffuseColor.rgb*=clamp(vec3(.37)+su*2.28*lift,.23,1.5)*(.70+.3*orm3.r)*(.97+.069*mottled);'].join('\n'))
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*.53+.38*orm3.g+.058*mottled,.28,.93);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec3 n0=texture2D(relief,uv0).xyz*2.-1.;normal=normalize(normal+vec3(n0.xy*.55,0.));');
  };
  mat.customProgramCacheKey=()=> 'cang-textured-'+Number(metal);
 }));
}
const foliage=new T.PlaneGeometry(2,2,3,3).rotateX(-PI/2);
for(let i=0;i<16;i++){
 const p=foliage.attributes.position,n=foliage.attributes.normal,x=p.getX(i),z=p.getZ(i);
 p.setY(i,.34-.26*(x*x+z*z));const N=vec(x*.74,1,z*.74).normalize();n.setXYZ(i,N.x,N.y,N.z);
}
function sprayTexture(needle){
 return canvasTexture(512,(g,n)=>{
  g.translate(n/2,n/2);
  function twig(x,y,t,r,k){
   const u=x+r*cos(t),v=y+r*sin(t);
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);
   g.strokeStyle=k===2?'#595135':'#878163';g.lineWidth=k+1;g.stroke();
   if(k){for(let j=0;j<5;j++)twig(lerp(x,u,.32+j*.16),lerp(y,v,.32+j*.16),t+rr(.38,1.03)*(j%2?1:-1),r*rr(.43,.75),k-1);return}
   for(let j=0;j<14;j++){
    const b=rr(.14,1.23),a=t+rr(-1.1,1.1),s=rr(.56,1.22);
    g.save();g.translate(lerp(x,u,b)+rr(-6,6),lerp(y,v,b)+rr(-7,7));g.rotate(a);g.scale(s,s);
    const c=floor(rr(135,255));g.fillStyle='rgb('+c+','+c+','+c+')';g.beginPath();
    if(needle)g.ellipse(10,0,17,2,0,0,tau);
    else for(let h=0;h<=14;h++){let b=h*PI/7,r=h%2?rr(4,7):rr(8,14);g.lineTo(r*cos(b),r*sin(b))}
    g.closePath();g.fill();g.restore()
   }
  }
  for(let k=0;k<12;k++)twig(0,0,k*2.4,rr(75,121),2)
 })
}
function leafMaterial(needle){
 const m=new T.MeshStandardMaterial({map:sprayTexture(needle),alphaTest:.39,alphaToCoverage:true,side:T.DoubleSide,roughness:.94});
 m.onBeforeCompile=s=>{
  seeThrough(s);s.uniforms.flow=flows;s.uniforms.windy=windU;
  s.vertexShader='uniform float flow,windy;\n'+s.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'vec3 q0=instanceMatrix[3].xyz;float phase=dot(q0.xz,vec2(.48,.26))-flow*2.;',
   'transformed.x+=windy*(.025*sin(phase)+.019*sin(phase*1.5+position.z*3.));transformed.y+=windy*.027*sin(flow*4.+q0.z+position.x*3.);'
  ].join('\n'));
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.21;\n#include <opaque_fragment>');
 };
 return m
}
const sprays=[leafMaterial(0),leafMaterial(1)];
const trunk=0x503727;
function tree(x,z,r=1,hue=0){
 const y=land(x,z)-.16,need=hue===0;shadeAt(x,z,5*r);
 const palette=[[0x163f39,0x295748,0x507a51,0x759862],[0x812323,0x992b1c,0xdd4322,0xfd6a2b],[0x8c4e1d,0xc47624,0xe39a31,0xffc352],[0x38542a,0x647b39,0x91a950,0xaabd68]][hue];
 const t=rr(0,tau),dx=r*cos(t),dz=r*sin(t);
 const knot=(a,b,h)=>[x+dx*a+dz*b,y+r*h,z+dz*a-dx*b];
 const l=knot(-.21,0,1.22),u=knot(.39,.2,2.15);
 rod(x,y,z,...l,r*.51,trunk);rod(...l,...u,r*.37,trunk);
 for(let j=0;j<5;j++)rod(x,y+.55*r,z,...knot(.76*cos(j*1.256),.76*sin(j*1.256),.08),r*.21,trunk);
 for(let j=0;j<8;j++){
  const a=j*2.4,d=rr(1.04,1.89)*(j>5?.61:1),c=d*cos(a),b=d*sin(a),h=1.94+j*.242+rr(-.22,.26);
  const joint=knot(c*.62,b*.59,h-.36),q=knot(c,b,h);
  rod(...(j>3?u:l),...joint,r*.184,trunk);rod(...joint,...q,r*.104,wood);
  for(let k=0;k<5;k++){
   const size=r*(k===0?1.22:.68)*rr(.81,1.24),xx=q[0]+(k?.56*r*cos(k*2.4):0),zz=q[2]+(k?.56*r*sin(k*2.4):0);
   instance(foliage,xx,q[1]+(k*.09-.08)*r,zz,size,size*(need?.39:.68),size*rr(.63,1.1),palette[k===0?0:k===4?3:j<4?1:2],rr(0,tau),rr(-.48,.48),rr(-.52,.52),sprays[+need])
  }
 }
}
function mound(x,z,s){
 const y=land(x,z);shadeAt(x,z,s*4.8);
 for(let j=0;j<5;j++){
  const a=j*2.4,dx=x+cos(a)*s*.79,dz=z+sin(a)*s*.79,d=s*rr(.42,.91);
  instance(boulder,dx,land(dx,dz)+.08*d,dz,d,d*rr(.48,1.41),d*.68,choice([0x909684,0x7b847f,0x61746a,0x627674]),a,.12);
 }
}
function leafLitter(x,z,r,count=170){
 for(let i=0;i<count;i++){
  const a=rand()*tau,d=r*sqrt(rand()),u=x+d*cos(a),v=z+d*sin(a),f=rr(.045,.122);
  instance(leaf,u,stand(u,v)+.023,v,f,.018,f*.56,choice([0xad4f1b,0xec9f2f,0xc23712,0xe97a25,0xf4c462]),i,0,0,coverMat)
 }
}
function fireLamp(x,y,z,s=1){
 const bulb=fireLamp.shape||new T.LatheGeometry([[0,-.5],[.23,-.49],[.38,-.41],[.46,-.22],[.48,0],[.46,.23],[.38,.41],[.23,.49],[0,.5]].map(([x,y])=>new T.Vector2(x,y)),14);
 fireLamp.shape??=bulb;
 instance(fireLamp.shape,x,y,z,s*.79,s,s*.79,0xff8735,0,0,0,litMat);
 for(let b of [-1,1]){
  instance(cyl,x,y+s*.49*b,z,.46*s,.126*s,.46*s,wood);
  instance(cyl,x,y+s*.42*b,z,.59*s,.043*s,.59*s,gold)
 }
 for(let i=-2;i<=2;i++)instance(cyl,x,y+i*.128*s,z,(.78-.031*i*i)*s,.018*s,(.78-.031*i*i)*s,0xb53814);
 instance(cyl,x,y-s*.84,z,.08*s,.6*s,.08*s,red);
 const sp=sprite(world,0xff6823,2.75*s,x,y+.03,z);sp.material.opacity=.64;
 accents.push([x,y,z,s]);
}
function lamp(x,z,s=1){
 const y=stand(x,z);shadeAt(x,z,2.6*s);
 for(const [f,h,r,c] of [[.12,.28,.84,pass],[.36,.21,.6,stone],[.77,.8,.32,pass],[1.14,.12,.71,gold],[1.27,.17,.72,stone],[2.11,.15,.99,ink],[2.24,.14,.76,teal],[2.37,.13,.5,ink],[2.5,.19,.16,gold]])
  B(x,y+f*s,z,r*s,h*s,r*s,c);
 fireLamp(x,y+1.72*s,z,s*.71);
 for(let d of [-1,1])for(let b of [-1,1])B(x+d*.289*s,y+1.71*s,z+b*.29*s,.05*s,.76*s,.05*s,wood)
}
const localLamps=Array.from({length:4},()=>{const t=new T.PointLight(0xff843a,0,6,1.6);scene.add(t);return t});
function illuminate(){
 const a=accents.filter(t=>abs(t[0]-player.x)<21&&abs(t[2]-player.z)<17);
 const d=t=>hypot(t[0]-player.x,t[2]-player.z);
 a.sort((u,v)=>d(u)-d(v));
 for(let j=0;j<localLamps.length;j++){
  const l=localLamps[j],t=a[j];l.intensity=t?19*t[3]*layersU.value*(1+.045*sin(ct*7+j))*(1-scrub(d(t),14,21)):0;
  if(t)l.position.set(t[0],t[1],t[2]+.27)
 }
}

function grassTuft(){
 let points=[],cols=[];
 for(let i=0;i<14;i++){
  const a=rand()*tau,u=rr(-.42,.42),v=rr(-.42,.42),h=rr(.15,.52),s=rr(.014,.044);
  points.push(u+s*cos(a),-.086,v+s*sin(a),u-s*cos(a),-.08,v-s*sin(a),u-.23*sin(a),h,v+.22*cos(a));
  cols.push(.24,.3,.26,.26,.36,.26,1.13,1.31,.9)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();return g
}
const grass=grassTuft();coverMat.vertexColors=true;
const lawn=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
coverMat.vertexColors=false;
lawn.onBeforeCompile=s=>{
 s.uniforms.windy=windU;s.uniforms.flow=flows;
 s.vertexShader='uniform float flow,windy;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=position.y*windy*.27*sin(dot(instanceMatrix[3].xz,vec2(.48,.26))-flow*2.);')
};
function patch(x,z,s=1){
 let c=choice([0x668338,0x9f9c43,0x446539,0x9fba56,0x65874f]);
 instance(grass,x,land(x,z),z,s,s,s,c,x+z,0,0,lawn)
}
function lightStudy(){
 sun.color.setHex(0xffdfb1);sun.intensity=2.0;rim.intensity=.76;
 const sky=scene.children.find(m=>m.isHemisphereLight);sky.intensity=1.13;sky.color.setHex(0xc5e3ff);sky.groundColor.setHex(0x897d81);
 for(let i=0;i<900;i++){
  const x=rr(219,261),z=rr(151,176);
  if(abs(x-240)>(z<158?9:7.7)&&!road(x,z))patch(x,z,rr(.46,1.57))
 }
}

// Sweep a curved hip roof between ridge and eaves. Ribs follow the actual valley.
const roofMat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.56,metalness:.14,envMap:studioProbe(),envMapIntensity:.37});
roofMat.onBeforeCompile=s=>{
 seeThrough(s);
 s.vertexShader='varying vec3 roofP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nroofP=position;');
 s.fragmentShader='varying vec3 roofP;\n'+s.fragmentShader.replace('#include <color_fragment>',[
  '#include <color_fragment>',
  'float tile=fract(roofP.z*2.4+.07*sin(roofP.x*8.));',
  'float worn=.5+.5*sin(roofP.x*81.+sin(roofP.z*17.))*sin(roofP.z*53.);',
  'diffuseColor.rgb*=.83+.31*worn-.33*smoothstep(.87,1.,tile)+.17*(1.-smoothstep(.0,.17,tile));'
 ].join('\n'))
};
function roofAt(x,y,z,w,d,rise,lacquer=false){
 const pos=[],idx=[],colors=[],ridge=w*.5-d*.31;
 const shoulder=(u,v,s)=>[x+u*lerp(ridge,w/2,v),y+rise*((1-v)**1.68+.28*abs(u)**5*(.5+v*.5)),z+s*v*d*.5];
 const edge=(u,v,s)=>[x+s*(ridge+(w*.5-ridge)*v),y+rise*((1-v)**1.68+.28*(.5+v*.5)*u**4),z+u*v*d*.5];
 for(let side of [-1,1]){
  for(let face=0;face<2;face++){
   const shape=face?edge:shoulder;
   const cols=4*Math.ceil((face?d:w)/.23),rows=18,base=pos.length/3;
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const u=2*i/cols-1,v=j/rows;
    const p=shape(u,v,side),h=[.018,.052,.021,-.018][i%4];
    p[1]+=h+(j%2?.012:0);pos.push(...p);
    const c=C(lacquer?0x733d2d:0x273747).multiplyScalar(([.81,1.6,.92,.5][i%4])*(1+.1*sin(i*11+j*5))*(j%2?.75:1));colors.push(c.r,c.g,c.b);
    if(i&&j){let k=base+j*(cols+1)+i;idx.push(k-cols-2,k-1,k,k,k-cols-1,k-cols-2)}
   }
   for(let j=0;j<24;j++){
    const a=shape(j/12-1,1,side),b=shape((j+1)/12-1,1,side);
    rod(...a,...b,.25,ink);a[1]+=.095;b[1]+=.095;rod(...a,...b,.064,gold);
    if(!face&&j%2===0)instance(cyl,a[0],a[1]-.14,a[2],.125,.12,.125,gold,0,0,PI/2)
   }
  }
  for(let s of [-1,1]){
   for(let j=0;j<12;j++){
    const a=shoulder(s,j/12,side),b=shoulder(s,(j+1)/12,side);
    a[1]+=.09;b[1]+=.09;rod(...a,...b,.29,ink);a[1]+=.119;b[1]+=.119;rod(...a,...b,.103,gold)
   }
   let [cx,h,cz]=shoulder(s,1,side);
   rod(cx,h,cz,cx+s*.49,h+.44,cz+.22*side,.19,gold);
   rod(cx+s*.49,h+.44,cz+.22*side,cx+s*.59,h+.84,cz+.31*side,.096,gold);
   instance(leaf,cx+s*.38,h+.46,cz+.2*side,.161,.22,.17,gold)
  }
 }
 for(let i=0;i<12;i++){
  const a=shoulder(i/6-1,0,1),b=shoulder((i+1)/6-1,0,1);
  rod(...a,...b,.42,ink);a[1]+=.19;b[1]+=.19;rod(...a,...b,.115,gold)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
 instance(geo,0,0,0,1,1,1,0xffffff,0,0,0,roofMat);
 B(x,y-.21,z,w*.88,.39,d*.81,wood);B(x,y-.42,z,w*.79,.21,d*.73,gold);
}
function plaque(x,y,z,str,w=3.7,h=1.15){
 const tx=canvasTexture(512,(g,n)=>{
  g.fillStyle='#152628';g.fillRect(0,0,n,n);
  g.strokeStyle='#ddaf61';g.lineWidth=6;g.strokeRect(6,14,500,484);g.lineWidth=2;g.strokeRect(15,36,482,440);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f8d077';g.scale(1,3);g.font='bold '+min(123,424/str.length)+'px KaiTi';g.fillText(str,256,92)
 });
 const m=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}),world,x,y,z);m.rotation.x=-.42;
}
function column(x,y,z,h,r=.34){
 for(const [l,t,s,c] of [[0,.65,1.72,pass],[.57,.2,1.45,cream],[.74,h-.74,1,red],[.86,.11,1.16,gold],[h-.78,.11,1.23,gold],[h-.64,.47,1.42,wood]]){
  instance(cyl,x,y+l+t*.5,z,r*2*s,t,r*2*s,c);
 }
 for(let i=-1;i<=1;i++){
  B(x,y+h-.27*i-.65,z,1.28-.32*i,.19,.94-.2*i,red);
  B(x,y+h-.27*i-.68,z+.48-.1*i,.48-.08*i,.098,.09,gold)
 }
}
function arch(x,z,w,txt,big=false){
 shadeAt(x,z,2*w,2.2*w*.57);const y=base(x,z),h=big?5.25:4.05,span=big?4.28:3.1,d=big?6:4;
 for(const s of [-1,1]){
  for(const f of [-1,1]){column(x+s*span,y,z+f*d*.24,h,.31);imp(x+s*span,z+f*d*.24,1,1)}
  if(big){
   for(const u of [7,10.8,13.6]){column(x+s*u,y,z+1.2,h-.66);imp(x+s*u,z+1.2,1,1)}
   B(x+s*10.2,y+1.92,z,10.1,4,1.65,wood);
   for(let j=0;j<15;j++)B(x+s*(5.6+j*.62),y+2.1,z+.86,.43,2.18,.12,red);
   roofAt(x+s*10,y+h-.2,z,12.4,5.7,2.41);
  }
  fireLamp(x+s*(span-.75),y+h-1.72,z+d*.43,.98);
  rod(x+s*(span-.75),y+h-.22,z+d*.43,x+s*(span-.75),y+h-1.72,z+d*.43,.038,gold)
 }
 B(x,y+h-.86,z,w*.61,.42,.46,red);
 roofAt(x,y+h,z,big?14:w,d,2.01);
 if(big){B(x,y+h+1.46,z,8.95,1.86,2.57,wood);roofAt(x,y+h+2.49,z,11.79,4.82,1.73)}
 plaque(x,y+h-.99,z+d*.488,txt)
}
function pave(x,z,w,d,h=base(x,z)+.045){
 instance(box,x,h-.197,z,w,.394,d,(x===240&&z>=78||x===191||x===289||z===49)?0x929ca7:0x657376,0,0,0,(x===240&&z>=78||x===191||x===289||z===49)?finishes.court:finishes.paving);top(x,z,w,d,h)
}
function steps(x,n,s,w){
 const a=base(x,n)+.06,b=base(x,s)+.06,N=max(6,Math.ceil(abs(a-b)/.2)),l=(s-n)/N;
 for(let i=0;i<N;i++){
  let z=n+(i+.5)*l,h=lerp(a,b,i/N);
  if(x===240&&n>=111)instance(box,x,h-.21,z,w,.42,l+.012,0x9197a0,0,0,0,finishes.court);else B(x,h-.21,z,w,.42,l+.012,stone);top(x,z,w,l+.02,h);
  B(x,h-.032,z+l/2,w,.062,.068,0xa9a692);B(x,h+.005,z+l*.36,w,.012,.044,pass)
 }
 for(let f of [-1,1]){
  const t=x+f*(w*.5-.21);
  rod(t,a+.18,n,t,b+.18,s,.42,pass,box);
  for(let j=0;j<=4;j++){
   const y=lerp(a,b,j/4),z=lerp(n,s,j/4);B(t,y+.44,z,.54,1.1,.54,stone);
   B(t,y+1,z,.69,.15,.69,cream);instance(leaf,t,y+1.24,z,.26,.29,.26,gold);
  }
  rod(t,a+.8,n,t,b+.8,s,.19,stone,box)
 }
}
function gateStudy(){
 pave(240,144,34,12);pave(240,154,18,8);
 for(let s of [-1,1]){
  B(240+s*5.87,16.05,154,.4,.038,8,pass);
  B(240+s*5.7,16.077,154,.045,.026,8,gold);
  for(let j=0;j<12;j++)B(240+s*6.35,16.09,150.3+j*.65,.28,.023,.28,j%2?gold:pass,PI/4);
 }
 arch(240,146,15,'青岚宗',true);
 steps(240,157,170,14);
 for(let f of [-1,1]){
  lamp(240+f*6,151,1.34);lamp(240+f*8,157,1.18);
  for(let j=0;j<5;j++)mound(240+f*rr(10.1,15.7),rr(151,157),rr(.8,1.9));
  tree(240+f*11,153,2.04,f<0?1:0);tree(240+f*16,155,1.35,0);
  leafLitter(240+f*9,153,6.1,260)
 }
}

function hall(x,z,w,d,title,tiers=1){
 const y=stand(x,z),h=w>30?6.25:w>16?4.6:3.06;
 shadeAt(x,z,w*1.7,d*2.1);
 imp(x,z,w*.79,d*.73);
 B(x,y+.26,z,w*.87,.58,d*.83,pass);
 B(x,y+.54,z,w*.88,.12,d*.84,cream);
 B(x,y+h*.51,z,w*.76,h*.91,d*.65,wood);
 const count=max(4,2*Math.round(w/6.8));
 for(let i=0;i<=count;i++){
  const u=x+w*.78*(i/count-.5);
  column(u,y+.55,z+d*.361,h-.38,w>17?.34:.2);
  if(i===count)break;
  const pitch=w*.78/count;
  for(let k=0;k<4;k++){
   const a=u+pitch*(k+.5)/4;
   B(a,y+h*.54,z+d*.329,pitch*.212,h*.46,.08,0xffad4c,0,0,0,litMat);
   for(let t of [.4,.56,.61])B(a,y+h*t,z+d*.332,pitch*.25,.071,.09,wood);
   B(a,y+h*.54,z+d*.332,.052,h*.46,.12,wood)
  }
 }
 for(let j=0;j<tiers;j++){
  const f=1-j*.215,H=y+h+j*(2.94+w*.028);
  if(j)B(x,H-1.47,z,w*f*.79,3,d*f*.68,red);
  roofAt(x,H,z,w*f,d*f,1.01+d*f*.173,w>35&&j===0)
 }
 for(let s of [-1,1])fireLamp(x+s*.29*w,y+h-1.36,z+d*.425,.73);
 if(title)plaque(x,y+h-1.19,z+d*.503,title,min(4.52,w*.4),1.13)
}
function wall(x,z,X,Z,small=false){
 let l=hypot(x-X,z-Z),a=-atan2(Z-z,X-x),n=Math.ceil(l/2),h=small?1.3:3.08;
 imp((x+X)/2,(z+Z)/2,abs(X-x)+.77,abs(Z-z)+.77);
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,u=lerp(x,X,t),v=lerp(z,Z,t),y=land(u,v);
  B(u,y+h*.45-.65,v,l/n+.065,h+1.43,.96,0xb9ad90,a);
  B(u,y+.4,v,l/n+.06,1.35,1.04,pass,a);
  for(let f of [-1,1])B(u+sin(a)*f*.35,y+h+.19,v+cos(a)*f*.35,l/n+.04,.32,.87,teal,a,0,f*.41);
  B(u,y+h+.43,v,l/n+.06,.122,.18,gold,a);
  if(i%3===0){B(u,y+h*.46,v,.55,h+1.14,1.28,red,a);B(u,y+h+.44,v,.94,.32,1.68,ink,a)}
 }
}
function fence(x,z,X,Z){
 const n=Math.ceil(hypot(x-X,z-Z)/2);
 for(let i=0;i<=n;i++){
  const a=lerp(x,X,i/n),b=lerp(z,Z,i/n),y=stand(a,b);
  B(a,y+.61,b,.19,1.3,.19,wood);B(a,y+1.26,b,.26,.18,.26,gold);
 }
 for(let y of [.46,1.07])rod(x,stand(x,z)+y,z,X,stand(X,Z)+y,Z,.14,wood,box);
 imp((x+X)/2,(z+Z)/2,abs(X-x)+.12,abs(Z-z)+.12)
}
function temple(){
 gateStudy();
 for(const x of [165,315]){
  wall(x,34,x,102);wall(x,110,x,146);
  for(let t of [102,110])column(x,land(x,t),t,3.5);
  roofAt(x,land(x,106)+3.6,106,7.6,10,1.8)
 }
 for(let s of [-1,1]){
  for(let z of [42,67,89,122,141]){
   const u=240+s*64;tree(u,z,1.72,z===122?1:0);mound(u,z+1,1.4);leafLitter(u,z,5.35,117)
  }
  for(let i=0;i<8;i++){
   const x=240+s*(18+i*6.5);
   if(i%2===0)tree(x,143,rr(1.29,1.98),i===4?1:0);
   if(i%3===0)tree(x,36,1.86,3);
   mound(x,143,rr(.76,1.3));mound(x,34,rr(.79,1.52));
   for(let j=0;j<36;j++)patch(x+rr(-3,3),rr(142,149),rr(.6,1.58))
  }
  for(let z of [74,115]){
   for(let j=0;j<6;j++){const u=240+s*(35+j*5.3);tree(u,z,rr(.83,1.52),choice([3,1,0]));mound(u,z,.84)}
  }
  for(let z of [83,96,117,135])banner(240+s*26,z,.95)
 }
 wall(169,30,311,30);wall(169,150,225,150);wall(255,150,311,150);
 for(const x of [205,275]){
  roofAt(x,land(x,150)+3.6,150,10,5.3,2.03);roofAt(x,land(x,30)+3.6,30,10,5.3,2.03);
 }
 pave(240,130,17,16);pave(240,94.5,48,33);
 for(let x of [191,289]){
  pave(x,129,32,14);pave(x,93,30,29);
  if(x===191)steps(194,58,64,24);else pave(x,60.5,30,5);
  pave(x,49,30,18);
 }
 for(let x of [190,290]){
  for(let u of [x-10,x+10])lamp(u,107,.97);
 }
 pave(240,49,51,18);pave(240,65,34,2);
 for(let x of [210,270]){
  pave(x,128,6,12);pave(x,94.5,6,33);steps(x,111,122,6);steps(x,66,78,6);steps(x,58,64,6)
 }
 steps(240,111,122,15);steps(240,66,78,15);steps(240,58,64,15);
 for(let z of [68,111]){
  for(let [x,X] of [[168,206],[214,231],[249,266],[274,312]])wall(x,z,X,z,true)
 }
 buildPrecincts();
 for(let s of [-1,1]){
  for(let z of [58,69,77,110,122,141])lamp(240+s*9.86,z,1.04);
  for(let z of [81,91,101,109])banner(240+s*20.4,z,1.07);
  for(let j=0;j<14;j++){
   const z=rr(39,140);if(abs(z-106)>5)tree(240+s*69,z,rr(1,1.92),0)
  }
  for(let z of [43,60,82,121,131,137]){
   const x=240+s*(z===43?28:21);
   if(z!==43)tree(x,z,z===60?1.09:rr(1.47,2.24),z===60||z===131?1:0);
   leafLitter(x,z,4.8,144)
  }
  for(let j=0;j<80;j++){const z=rr(38,139),x=240+s*rr(35,55);if(abs(z-74)<2.74||abs(z-114)<1.7)patch(x,z,2)}
 }
 const fieldLevel=seal(240,94,12.93,1);
 for(let s of [-1,1]){
  for(let j=0;j<7;j++){
   B(240+s*16,24.064,81.6+j*4.4,.19,.03,4.29,pass);
   B(240+s*16,24.086,81.6+j*4.4,.37,.034,.37,gold,PI/4)
  }
  for(let j=0;j<9;j++){const a=rr(33,61);tree(240+s*rr(11,14),a>48?62:36,1.41,j%3===0?1:0)}
  for(let j=0;j<27;j++){const z=rr(78,110),x=240+s*rr(24.3,26.8);patch(x,z,1.8);if(j%9===0)mound(x,z,.68)}
  for(let z of [84,102,132]){tree(240+s*66,z,.95,0);leafLitter(240+s*50,z,4.4,100)}
  leafLitter(240+s*19,83,7,221)
 }
 for(const [x,z,id] of [[240,58,'chief'],[230,65,'captain'],[250,65,'captain'],[190,65,'herbalist'],[291,65,'guard'],[224,88,'twin'],[256,88,'twin'],[230,99,'guard'],[250,99,'guard'],[211,121,'guard'],[270,121,'guard'],[234,137,'guard'],[246,137,'guard']])garrison(id,x,z);
 southCourt(fieldLevel)
}
function banner(x,z,s=1){
 const y=stand(x,z);B(x,y+2.28*s,z,.11*s,4.64*s,.11*s,wood);B(x,y+4.28*s,z,1.59*s,.116*s,.14*s,gold);
 B(x,y+3*s,z,1.09*s,2.49*s,.052,red);
 for(let f of [-1,1])B(x+f*.48*s,y+3*s,z+.031,.044,2.49*s,.056,gold);
 B(x,y+3.17*s,z+.05,.49*s,.49*s,.06,gold,0,.785);
 B(x,y+3.17*s,z+.09,.34*s,.34*s,.05,red,0,.785);
 instance(spikeGeo,x,y+4.79*s,z,.39*s,.77*s,.39*s,gold)
}
function brazier(x,z,s){
 const y=stand(x,z);
 shadeAt(x,z,3*s);
 for(let i=0;i<3;i++)rod(x+cos(i*tau/3)*.6*s,y,z+sin(i*tau/3)*.6*s,x,y+s*1.53,z,.16*s,gold);
 for(let [h,r,b,c] of [[.78,.61,.41,pass],[1,.76,.27,ink],[1.16,.81,.08,gold],[1.19,.69,.04,flame]])D(x,y+h*s,z,r*s,b*s,c);
 sprite(world,0xff8436,s*3.3,x,y+1.49*s,z);accents.push([x,y+1.64*s,z,s]);
 for(let j=0;j<9;j++)instance(spikeGeo,x+rr(-.4,.4),y+s*1.26,z+rr(-.4,.4),s*.3,rr(.3,1.21)*s,s*.3,choice([0xffcb49,0xff6332]),j,.22,0,litMat);
}
const steel=new T.MeshStandardMaterial({color:0xebf5ff,metalness:.7,roughness:.29,envMap:studioProbe(),envMapIntensity:1.64});
steel.onBeforeCompile=seeThrough;
function swordStatue(x,z,s,t=0,main=false){
 const h=stand(x,z),orient=main?0:rr(-1.08,1.08),b=main?.162:rr(.059,.109);
 const pt=(a,l,d=0)=>[x+s*(cos(orient)*(a*cos(t)-l*sin(t))+sin(orient)*d),h+s*(a*sin(t)+l*cos(t)),z+s*(-sin(orient)*(a*cos(t)-l*sin(t))+cos(orient)*d)];
 const bar=(u,v,m,n,d,c)=>rod(...pt(u,v),...pt(m,n),s*d,c);
 instance(dust,...pt(0,.84),s*b,s*1.15,s*b*.42,main?0xb3dae4:choice([0x8daeb5,0xb1c4c8,0x8c9b99]),orient,t,0,steel);
 bar(0,1.67,0,2.36,.078,wood);
 for(let j=0;j<5;j++)bar(0,1.81+j*.114,0,1.83+j*.114,.092,j===0||j===4?gold:pass);
 for(let a of [-1,1]){
  bar(0,1.72,.25*a,1.69,.085,gold);bar(.25*a,1.69,.36*a,1.81,.048,gold);
  if(main){
   rod(...pt(0,.18,.055),...pt(a*.056,1.22,.052),.045,0xa7fff8);
   rod(...pt(a*.056,1.22,.052),...pt(0,1.54,.047),.052,gold);
   bar(0,1.44,.17*a,1.72,.049,gold);
   bar(.17*a,1.72,.26*a,1.77,.056,ink)
  }
 }
 instance(dust,...pt(0,1.72,.036),s*.127,s*.2,s*.097,gold,orient,t);
 instance(dust,...pt(0,1.72,.123),s*.066,s*.123,s*.041,0x38e0dc,orient,t,0,litMat);
 instance(dust,...pt(0,2.34),s*.094,s*.14,s*.093,gold,orient,t);
 if(main){
  for(let i=0;i<30;i++){
   const strand=u=>pt(.48*u+.13*sin(u*6),2.31-u,.05+.12*sin(u*5));
   rod(...strand(i/30),...strand((i+1)/30),.154,red,box)
  }
  for(let j=0;j<12;j++){const a=j*2.4;instance(boulder,x+.94*sin(a),h+.26,z+.99*cos(a),.92,.72,.78,pass,j)}
 }
}
function wilderness(){
 for(let [x,z,rx,rz,f] of P.rocks){
  for(let j=0;j<36;j++){
   let a=j*2.4,d=rand()*.87,u=x+rx*d*cos(a),v=z+rz*d*sin(a),r=rr(.23,.48),h=(1.28-d)*f*rr(5.8,11);
   instance(boulder,u,land(u,v)+h*.18,v,r*rx,h,r*rz,choice([0x737d78,0x485c5a,0x687a75,0x566262]),rr(-.32,.32),rr(-.42,.24));
   if(j<5)tree(x+rx*cos(a),z+rz*sin(a),rr(1.14,2.1)*(z===177&&abs(sin(a))<.4?.28:1),0)
  }
 }
 for(let i=0;i<2900;i++){
  let x=rr(-10,490),z=rr(-10,490),t=P.rough(x,z);
  if(wet(x,z)<2||t>2||t< -22)continue;
  if(z>434&&abs(x-240)<33&&z<484)continue;
  instance(boulder,x,land(x,z)+2.1,z,rr(4.2,10.4),rr(7,19),rr(5.4,9.4),choice([0x6d8381,0x486371,0x536764]),i,-.27)
 }
 const free=(x,z)=>wet(x,z)>1.7&&P.rough(x,z)>1&&!(x>156&&x<324&&z>20&&z<158)&&!road(x,z)&&hypot(x-240,z-448)>16&&!(abs(x-240)<14&&z>143&&z<175)&&!bridgeAt(x,z,-4)&&!P.vertices.some(p=>hypot(x-p.x,z-p.z)<12.8);
 for(let j=0;j<53000;j++){
  let x=rr(12,466),z=rr(14,463);if(!free(x,z))continue;
  const density=.45+.29*cos(.088*x+sin(.069*z))+.23*sin(.12*z);
  if(rand()<density)for(let i=0;i<3;i++)patch(x+rr(-.74,.74),z+rr(-.74,.74),rr(.51,1.38));
  if(j>7600||P.candidates.some(p=>dist(p,{x,z})<23))continue;
  if(rand()<density*.42){mound(x,z,rr(.24,1.31));if(rand()<.42)for(let i=0;i<7;i++)patch(x+rr(-1.3,1.3),z+rr(-1,1),1.46)}
  if(j<3900&&density>.39&&rand()<.59){
   if(abs(x-240)<52&&z>150&&z<166)continue;
   if(x<150&&z>345)bamboo(x,z);
   else tree(x,z,rr(.89,2.04),choice([0,0,0,1,2,3]))
  }
 }
 for(let j=0;j<12;j++){
  const a=j*PI/6,x=236+cos(a)*36,z=278+sin(a)*30;
  if(j%3===0)continue;
  column(x,land(x,z),z,rr(3,6),.54);mound(x,z,1.36);imp(x,z,1.4,1.4)
 }
 for(let j=0;j<11000;j++){
  let x=rr(30,452),z=rr(34,454);if(!road(x,z)||abs(wet(x,z))<2||z<166||wet(x,z)<0)continue;
  const s=rr(.022,.144);instance(leaf,x,land(x,z)+.011,z,s,.034,s*.66,choice([0xb29972,0x977646,0x776953,0x77816c]),j)
 }
 for(let i=0;i<3;i++){
  const p=P.trails[i];
  for(let j=18;j<p.length;j+=22){
   let [x,z]=p[j];x+=i?3.74:5.24;if(z>181&&wet(x,z)>2&&!P.candidates.some(v=>dist(v,{x,z})<9))lamp(x,z,.78)
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<10;j++){
   const x=240+s*rr(9.65,14.72),z=rr(438,459);
   if(j<4)tree(x,z,rr(1.35,2.35),s<0?1:0);mound(x,z,rr(.66,1.58))
  }
  for(let z of [444,452])lamp(240+s*6.45,z,1.28);leafLitter(240+s*6.6,448,6,280)
 }
 for(let j=0;j<370;j++){
  const x=240+choice([-1,1])*rr(6.9,14),z=rr(438,460);patch(x,z,rr(.68,1.8));
 }
 arch(240,438,9.6,'苍梧山');seal(240,448,6.08,0);wildSlope()
}
function bamboo(x,z){
 for(let k=0;k<6;k++){
  const u=x+rr(-1.6,1.6),v=z+rr(-1.5,1.5),h=rr(3.2,7.4),y=land(u,v);
  const dx=rr(-.84,.84);
  rod(u,y-.12,v,u+dx,y+h,v,.13,0x557831);
  for(let i=2;i<7;i++)instance(cyl,u+dx*i/7,y+h*i/7,v,.166,.05,.166,0x99a053);
  for(let j=0;j<3;j++)instance(foliage,u+dx+rr(-.47,.47),y+h-j*.94,v,1,.65,.82,0x88b050,k+j,.4,.25,sprays[1]);
 }
}

const sigils=new Map(),wards=[],eyes=[],staff=[],dynamic=new T.Group(),screenGlow=new T.Group();
world.add(dynamic,screenGlow);
let parent3=world,layout,broken=0,dispel=0,study=false,stageLight=true;
function garrison(id,x,z){
 const m=heroRig(id);m.group.position.set(x,stand(x,z),z);
 m.group.rotation.y=-1.57+rr(-.32,.32);cast.add(m.group);blob(m.group,2.24);staff.push(m);m.animate('idle',rand())
}
function mandala(type){
 if(sigils.has(type))return sigils.get(type);
 const tx=canvasTexture(1024,(g,n)=>{
  g.translate(512,512);g.strokeStyle='#d6a55b';g.fillStyle='#fadf96';
  function circ(r,w=2,c='#e0b86c'){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,r,0,tau);g.stroke()}
  for(let r of [68,82,156,182,314,369,377,431,450,470,489,497])circ(r,r%2?6:2);
  for(let i=0;i<64;i++){
   g.rotate(tau/64);g.fillStyle=i%2?'#cc954a':'#edcc83';g.fillRect(-2,451,4,15);
   if(i%2===0){
    g.beginPath();g.moveTo(0,384);g.lineTo(15,404);g.lineTo(0,425);g.lineTo(-15,404);g.closePath();g.stroke();
    g.fillRect(-3,400,6,7);
   }
  }
  const petals=[8,8,12,6][type];
  for(let i=0;i<petals;i++){
   g.rotate(tau/petals);
   if(type===1){
    g.beginPath();g.arc(0,0,304,0,PI/4);g.stroke();
    g.beginPath();g.ellipse(0,214,22,97,.31,0,tau);g.stroke();continue
   }
   g.fillStyle='#c89848';
   for(let j=0;j<3;j++){
    if((i>>j)&1){g.fillRect(-58,327+j*14,50,7);g.fillRect(8,327+j*14,50,7)}
    else g.fillRect(-58,327+j*14,116,7)
   }
   g.beginPath();g.moveTo(0,96);g.lineTo(36,189);g.lineTo(0,306);g.lineTo(-36,189);g.closePath();g.stroke();
   g.beginPath();g.moveTo(0,101);g.lineTo(28,189);g.lineTo(0,296);g.closePath();g.fill();
   for(let s of [-1,1]){
    g.save();g.scale(s,1);g.beginPath();g.moveTo(33,166);g.bezierCurveTo(128,315,25,296,49,265);g.bezierCurveTo(83,244,54,235,37,244);g.stroke();g.restore()
   }
  }
  for(let j=0;j<74000;j++){
   const u=rand()*1024-512,v=rand()*1024-512;
   if(hypot(u,v)>493)continue;
   g.fillStyle=rand()>.68?'#c7a46428':'#15272767';
   g.fillRect(u,v,rr(.47,3.5),rr(.75,3.93))
  }
  g.textAlign='center';g.textBaseline='middle';g.font='bold 96px KaiTi';g.fillStyle='#ffe5a1';g.fillText(['归','武','阵','剑'][type],0,2)
 });sigils.set(type,tx);return tx
}
function matDecal(tx,x,z,r,y,parent=parent3){
 const m=mesh(pad,plain(0xffffff,1,tx),parent,x,y,z);m.scale.set(r*2,1,r*2);m.renderOrder=2;return m
}
function seal(x,z,r,type){
 const y=stand(x,z)+.12;
 D(x,y-.21,z,r,.4,pass);D(x,y-.08,z,r*.962,.21,0x243b43);
 for(let i=0;i<48;i++){
  const t=tau*i/48;B(x+sin(t)*r*.932,y+.007,z+cos(t)*r*.932,r*.118,.071,r*.122,choice([stone,pass,0x576361]),t);
 }
 if(type!==1)matDecal(mandala(type),x,z,r*.91,y+.055);top(x,z,r*1.44,r*1.44,y+.052);
 return y
}
function upright(x,z,r,h,f,s,name){
 const k=new T.Group();parent3.add(k);k.position.set(x,h,z);
 const color=C(f);
 const core=mesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:f,roughness:.24,metalness:.36,emissive:f,emissiveIntensity:.56,envMap:studioProbe()}),k);
 core.scale.set(.47*r,1.1*r,.47*r);
 for(let i=0;i<3;i++){
  const ring=mesh(new T.TorusGeometry(r*(1.1+i*.18),.029*r,6,72),plain(i===1?0xffdc84:f,.93),k);
  ring.rotation.set(i*.94,i*PI/3,.2)
 }
 const sp=sprite(k,f,r*3.63,0,.1,0);sp.material.opacity=.71;
 const dusts=new T.BufferGeometry(),vs=[];for(let i=0;i<58;i++){
  const a=rr(0,tau),d=rr(.68,2.22)*r;vs.push(cos(a)*d,rr(-1.66,1.36)*r,sin(a)*d)
 }
 dusts.setAttribute('position',new T.Float32BufferAttribute(vs,3));
 const bits=new T.Points(dusts,new T.PointsMaterial({color:f,map:soft,transparent:true,depthWrite:false,size:4.8,blending:T.AdditiveBlending}));
 k.add(bits);return {x,z,body:k,h,bits,s,name}
}
function veil(path,length,h,col,parent=parent3){
 const steps=Math.ceil(length*2.5),geo=new T.PlaneGeometry(1,1,steps,1),pos=geo.attributes.position;
 for(let j=0;j<=steps;j++){
  const [x,z]=path(j/steps),y=stand(x,z);
  pos.setXYZ(j,x,y+h,z);pos.setXYZ(j+steps+1,x,y-.36,z)
 }
 const m=mesh(geo,new T.ShaderMaterial({uniforms:{t:flows,tint:{value:C(col)},len:{value:length},tall:{value:h},layers:layersU},depthWrite:false,transparent:true,side:T.DoubleSide,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:[
 'uniform float t,len,tall,layers;uniform vec3 tint;varying vec2 v;void main(){',
 'float s=v.x*len, y=v.y*tall;float w=sin(s*1.2+t*2.)*.06+sin(s*2.4-t)*.028;',
 'float l=abs(y-.6-w),p=abs(y-1.03+w*.37);float line1=exp(-l*21.)+.76*exp(-p*55.);',
 'float a=abs(y-1.64)+abs(fract(s/3.-t*.033)-.5)*3.;',
 'float sig=exp(-abs(a-.44)*32.)+.56*exp(-abs(a-.28)*55.);',
 'float streak=pow(max(0.,sin(s*4.2-t+y*.4)),58.);',
 'float cap=exp(-abs(y-tall+.2-w)*24.); float glow=exp(-l*1.94);',
 'float alpha=.08+.69*line1+.28*glow+.27*cap+layers*(sig*.67+.18*streak+.044*sin(y*4.-t*3.));',
 'gl_FragColor=vec4(mix(tint,vec3(1.,.95,.64),line1*.75+sig*.5),alpha);',
 '#include <colorspace_fragment>','}'].join('\n')}),parent);
 return m
}
const barrier=new T.Group();world.add(barrier);
function arrays(){
 const v=P.vertices;
 for(let [i,j] of [[0,1],[1,3],[3,2],[2,0]]){
  const a=v[i],b=v[j];
  veil(t=>[lerp(a.x,b.x,t),lerp(a.z,b.z,t)],dist(a,b),5.75,0xffb440,barrier)
 }
 for(let i=0;i<4;i++){
  const {x,z,name}=v[i],f=[0x70ffcd,0x73ccff,0xffc05c,0xff7647][i],y=seal(x,z,5.74,2);
  const sign=i%2?1:-1;
  D(x,y+.31,z,1.5,.51,pass);D(x,y+.6,z,1.24,.12,gold);D(x,y+.75,z,1.12,.28,ink);imp(x,z,2.35,2.35);
  for(let j=0;j<8;j++){
   const t=j*PI/4+.39,u=x+cos(t)*4.52,w=z+sin(t)*4.52;
   if(i===0){
    instance(spikeGeo,u,y+1.44,w,.45,3.3,.45,teal,t,-.24);D(u,y+.51,w,.36,.2,gold);
    if(j===0||j===4||j===6)tree(x+cos(t)*9,z+sin(t)*9,1.51,0)
   }else if(i===1){
    instance(dust,u,y+1.16,w,.38,1.44,.38,0x70c4c6,t,.12);
    instance(dust,u,y+2.84,w,.13,.3,.13,0xd3fffc,0,0,0,litMat);
   }else if(i===2){
    stoneTotem(u,y,w,j%2?1.83:3.34,j);instance(boulder,u,y+.3,w,.83,.61,.78,stone,j)
   }else lamp(u,w,1.11)
  }
  if(i===0){for(let k=0;k<35;k++)B(150,stand(150,23+k)+.07,23+k,6,.18,.94,wood);fence(147,23,147,56)}
  if(i===1){for(let j=0;j<8;j++)mound(331,27+j*3,.82)}
  if(i===2){for(let j=0;j<5;j++)stoneTotem(148+j*3.4,land(148+j*3.4,164),164,3.23,j)}
  if(i===3){for(let j=0;j<6;j++)lamp(305+5*j,164,1.11)}
  for(let j=0;j<148;j++){
   const t=j*2.4,d=rr(5.9,13),u=x+cos(t)*d,v=z+sin(t)*d;
   if(wet(u,v)>1.6&&!road(u,v)){
    patch(u,v,rr(.57,1.46));if(j%13===0)mound(u,v,rr(.34,.74))
   }
  }
  if(i===3)for(let side of [-1,1]){
   const a=x+side*6.9;banner(a,z+3,1.3);fireLamp(a,land(a,z+3)+4.4,z+3.29,.81);leafLitter(a,z+3,5)
  }
  if(i===1)for(let j=0;j<12;j++){const t=j*tau/12;instance(boulder,x+cos(t)*6,y-.16,z+sin(t)*6,1,.52,.61,0x567b7c,j)}
  eyes.push(upright(x,z,1.37,y+2.86,f,i,name));
  for(const [u,w,n] of P.defenses[i].units)garrison(({弩手:'scout',剑卫:'guard',术士:'herbalist',力士:'captain',弟子:'guard',快剑:'twin'})[n],u,w)
 }
}
function eventArt(p){
 const {x,z,r,i,kind}=p,f=i===4?0xffbf55:0x66efcf;
 const curtain=veil(t=>[x+r*cos(t*tau),z+r*sin(t*tau)],tau*r,3.95,f);
 let y=stand(x,z);
 for(let j=0;j<17;j++){
  let t=j*2.4,d=rr(7.54,11.34),u=x+cos(t)*d,v=z+sin(t)*d;
  if(sin(t)>.74)continue;
  if(j%4===0)tree(u,v,rr(1,1.76),kind==='ruin'?1:kind==='spring'?0:2);
  else mound(u,v,rr(.5,1.35));
  for(let k=0;k<16;k++)patch(u+rr(-1.7,1.7),v+rr(-1.7,1.7),rr(.69,1.73));
 }
 leafLitter(x,z,9,310);
 if(kind==='ruin'){
  y=seal(x,z,5.08,2);
  for(let j=0;j<12;j++){
   const t=j*PI/6,a=x+sin(t)*6.69,b=z+cos(t)*6.69;
   if(j%3)stoneTotem(a,stand(a,b),b,rr(1.55,4.24),j);
   else if(j!==0)instance(boulder,a,stand(a,b)+.17,b,1.61,.98,1.64,pass,t,.11)
  }
  B(x,y+1.97,z,2.46,4.1,.81,pass);B(x,y+4,z,3.2,.29,1.22,gold);plaqueEvent(x,y+2,z+.425)
 }else if(kind==='sword'){
  y=seal(x,z,5,3);swordStatue(x,z,3.67,.053,true);
  for(let j=0;j<62;j++){const t=j*2.4,d=rr(2.67,8.64);if(sin(t)>.83||j%4===0)continue;swordStatue(x+d*cos(t),z+d*sin(t),rr(.52,1.54),rr(-.73,.72))}
 }else{
  D(x,y+.04,z,5.98,.11,0x249893);top(x,z,8.1,8.1,y+.19);
  const pool=mesh(disc,springMaterial(),dynamic,x,y+.17,z);pool.scale.setScalar(5.98);
  for(let j=0;j<36;j++){
   let a=j*tau/36;if(sin(a)>.92)continue;instance(boulder,x+cos(a)*5.7,y+.2,z+sin(a)*5.7,rr(.52,1.45),rr(.51,1.43),1.12,stone,j)
  }
  // A shallow, broken lip where the walker reaches the pool from the south.
  for(let j=0;j<47;j++){
   const a=PI/2+.61*sin(j*2.4),r=5.72+.47*cos(j*1.8),w=.135+.25*(1+sin(j*2.7))*.5;
   instance(boulder,x+cos(a)*r,y+.095,z+sin(a)*r,w,.14+.31*w,w*.77,j%3?pass:stone,j)
  }
  for(let k=0;k<3;k++){
   const t=[.56,2.62,-1.89][k],cx=x+4*cos(t),cz=z+4*sin(t);
   for(let j=0;j<11;j++){
    const a=j*2.4,d=.44+.077*j;
    instance(brass,cx+cos(a)*d,y+.207,cz+sin(a)*d,.46+j*.026,.03,.38+j*.019,j%3?0x4f8451:0x87a857,a)
   }
   for(let j=0;j<14;j++){
    const a=j*tau/7+(j>6?.41:0),r=j>6?.126:.29;
    instance(dust,cx+r*sin(a),y+(j>6?.43:.33),cz+r*cos(a),.136,.275,.119,j>6?0xffe6d5:0xed9a92,a,0,j>6?.52:1.01);
   }
   D(cx,y+.4,cz,.086,.14,0xffbb4d)
  }
  for(let j=0;j<6;j++){
   const m=mesh(new T.RingGeometry(.993,1,90).rotateX(-PI/2),plain(0xaefff1,.58),dynamic,x,y+.19,z);m.userData.splash=j+1
  }
 }
 const e=upright(x,z+(kind==='ruin'?1.4:0),.96,y+(kind==='sword'?4.27:2.28),f,i,P.kinds[kind].name);
 e.curtain=curtain;
 for(const o of e.body.children)if(o!==e.bits)o.visible=false;
 e.body.scale.setScalar(kind==='spring'?1.58:1);e.h=y+(kind==='spring'?1.23:2.36);
 wards.push(e);
}
function plaqueEvent(x,y,z){
 const tx=canvasTexture(256,(g,n)=>{g.fillStyle='#123534';g.fillRect(0,0,n,n);g.textAlign='center';g.font='bold 162px KaiTi';g.fillStyle='#fad178';g.fillText('道',128,182)});
 mesh(new T.PlaneGeometry(1.67,2.14),plain(0xffffff,1,tx),dynamic,x,y,z)
}
let staticFloors=0;
function redeal(value){
 const stale=new Set();
 dynamic.traverse(m=>{
  if(m.isInstancedMesh)m.dispose();
  else if(m.isMesh||m.isPoints||m.isSprite){
   if(!m.isSprite&&![pad,halo,disc].includes(m.geometry))stale.add(m.geometry);
   if(m.material.map&&m.material.map!==soft&&![...sigils.values()].includes(m.material.map))stale.add(m.material.map);
   stale.add(m.material)
  }
 });for(const x of stale)x.dispose();
 dynamic.clear();floors.length=staticFloors;wards.length=0;
 layout=P.deal(value);parent3=dynamic;
 const state=rand;rand=P.rng(value);layout.events.forEach(eventArt);rand=state;
 flush(dynamic);parent3=world;dispel=0;broken=0;syncMagic()
}
function syncMagic(){
 barrier.visible=broken!==15;
 eyes.forEach((o,i)=>o.body.visible=!(broken&(1<<i)));
 wards.forEach((o,i)=>o.curtain.visible=!(dispel&(1<<i)))
}
function runMagic(dt){
 for(const pet of yardAnimals)pet.animate("idle",dt);
 for(let a of [...eyes,...wards]){
  const o=a.body;o.position.y=a.h+sin(ct*1.76+a.s)*.21;o.rotation.y=.58*ct+a.s;
  o.children[1].rotation.x=.83*ct;o.children[2].rotation.z=-.5*ct;
  a.bits.visible=stageLight;a.bits.rotation.y=.7*ct
 }
 for(const m of dynamic.children)if(m.userData.splash){
  let p=(ct*.39+m.userData.splash/6)%1;m.scale.setScalar(.4+p*4.87);m.material.opacity=.27*(1-p)
 }
 for(const m of staff){
  m.group.visible=dist(m.group.position,player)<max(24,zoom*21);
  if(m.group.visible)m.animate('idle',dt)
 }
}

function stoneTotem(x,y,z,h,j){
 const t=sin(j*18)*.13;
 B(x,y+h*.49,z,.79,h,.84,pass,j,t);
 B(x,y+.21,z,1.4,.42,1.31,stone,j);
 for(let a of [.22,.79,.88]){
  B(x-h*sin(t)*a,y+h*a,z,.89,.087,.92,gold,j,t);
 }
 B(x-h*sin(t),y+h,z,.89,.28,.93,stone,j,t);
 const u=x-h*sin(t)*.57;
 B(u,y+h*.57,z+.52,.3,.09,.07,gold,0,.88);
 B(u+.16,y+h*.53,z+.52,.1,h*.31,.07,gold,0,.09)
}
function cataract(){
 const white=new T.ShaderMaterial({uniforms:{t:flows},transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:'varying vec2 v;varying vec3 p;void main(){p=position;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;varying vec2 v;varying vec3 p;void main(){float f=.55+.45*sin(p.x*7.+v.y*56.+t*9.);float a=sin(v.y*3.14159)*sin(v.x*3.14159);gl_FragColor=vec4(.80,.97,.98,a*.36*f);}'})
 const spray=[];
 for(let j=0;j<32;j++){
  const u=rr(-.88,.88);
  const g=new T.PlaneGeometry(1,1,2,26),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const z=53+floor(i/3)*.61+sin(j*12)*1.37,dy=sin((z-53)*.194)*.48;
   p.setXYZ(i,P.river(z)+P.waterW(z)*u+(i%3-1)*.17,riverH(z)+dy+.04,z)
  }
  mesh(g,white,world);
 }
 for(let i=0;i<920;i++){
  const z=rr(65,71);spray.push(P.river(z)+rr(-6.7,6.7),riverH(z)+.14,z);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(spray,3));
 const mat=new T.PointsMaterial({map:soft,transparent:true,opacity:.67,size:4.1,color:0xe8fffd,depthWrite:false});
 mat.onBeforeCompile=s=>{
  s.uniforms.t=flows;s.uniforms.layers=layersU;
  s.vertexShader='uniform float t,layers;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat u=fract(t*1.25+position.x*1.4+position.z);gl_PointSize=2.;transformed.y+=3.*u*(1.-u)*layers;transformed.z+=1.4*u;')
 };
 world.add(new T.Points(geo,mat));
 for(let side of [-1,1])for(let j=0;j<18;j++){
  const z=48+1.65*j,x=P.river(z)+side*(P.waterW(z)+.6);
  if((side>0||j<4)&&z<74)instance(boulder,x,land(x,z)+.76,z,2.51,rr(1.8,4.12),3.05,stone,j);
 }
}

function springMaterial(){
 return new T.ShaderMaterial({uniforms:{t:flows},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:[
 'varying vec2 q;uniform float t;',
 'void main(){vec2 p=q;float r=length(p);float angle=atan(p.y,p.x);',
 'vec2 a=p*10.;for(int i=1;i<=4;i++){float j=float(i);a+=.66/j*vec2(sin(j*a.y*.96+j+t*.9)+cos(a.x*.73-j*t*.21),cos(j*a.x*1.2+t*.61));}',
 'float light=pow(max(0.,1.-abs(sin(a.x*1.7)+cos(a.y*2.5))*.68),7.);',
 'float b=r+.021*sin(angle*12.+cos(t+a.y))+.013*sin(a.y*5.+a.x+t);',
 'float wave=sin(r*35.-4.*t+.33*sin(angle*6.));',
 'vec3 c=mix(vec3(.032,.227,.262),vec3(.13,.65,.57),smoothstep(.27,.99,b));',
 'c+=.17*light+.033*wave+.04*sin(a.y*1.8+a.x);c+=vec3(.28,.57,.46)*exp(-5.8*r);',
 'c+=.11*smoothstep(.83,1.01,b)*(.5+.5*wave);c=mix(c,vec3(.19,.32,.25),smoothstep(.87,1.035,b));gl_FragColor=vec4(c,1.);}'
 ].join('\n')})
}

// South court, metres. Use the original CourtBasalt packed RGB masks (shade, roughness, AO).
function courtStone(mask,normal){
 const m=new T.MeshStandardMaterial({roughness:.46,metalness:.16,envMap:studioProbe(),envMapIntensity:.39});
 m.onBeforeCompile=s=>{
  seeThrough(s);
  s.uniforms.slabMask={value:mask};s.uniforms.slabN={value:normal};
  s.vertexShader='varying vec3 slabP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nslabP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 slabP;uniform sampler2D slabMask,slabN;\n'+s.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 U=slabP.xz;vec2 UV=U/vec2(1.67,1.13);UV.x+=.5*mod(floor(UV.y),2.);',
   'vec2 cell=floor(UV),edge=abs(fract(UV)-.5);',
   'float seed=fract(sin(dot(cell,vec2(73.9,57.1)))*1271.49);',
   'vec3 stone=texture2D(slabMask,U*.165).rgb; vec3 nm=texture2D(slabN,U*.176).rgb*2.-1.;',
   'float fine=texture2D(slabMask,U*.75).r;',
   'float g=max(edge.x,edge.y)+.053*(.78-fine);',
   'float lip=smoothstep(.467,.49,g)-smoothstep(.49,.512,g);',
   'float pool=smoothstep(.49,.77,.93-stone.r+.28*fine+.086*sin(U.x*1.32+sin(U.y*1.72))+.24*seed);',
   'diffuseColor.rgb*=(.38+.3*seed)*stone.r*stone.b*(.94+.12*fine)*(1.-.26*pool);',
   'diffuseColor.rgb+=.019*lip;diffuseColor.rgb*=1.-.59*smoothstep(.488,.504,g);',
   'float dx=abs(U.x-240.);float r0=length(vec2(dx,U.y-94.));',
   'float shadow=1.-.48*exp(-pow((U.y-146.)*.26,2.))-.23*smoothstep(6.7,9.,dx)*smoothstep(114.,124.,U.y);',
   'diffuseColor.rgb*=shadow;'
  ].join('\n').replace('pow((U.y-146.)*.26,2.)','pow(abs(U.y-146.)*.26,2.)'))
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(.16+.49*stone.g-.29*pool,.16,.68);')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(nm.x,-nm.y,0.)*.55+lip*vec3(.047,-.033,0.));')
  .replace('#include <opaque_fragment>',[
   'float ripples=clamp(.56+.21*nm.x+.44*nm.y+.62*pool,0.,1.);',
   'vec2 v=vec2(dx,U.y)+nm.xy*vec2(.98,1.6);',
   'vec2 da=(v-vec2(3.52,150.45))*vec2(1.22,.35);',
   'vec2 db=(v-vec2(6.,152.7))*vec2(1.37,.52);',
   'vec2 dc=(v-vec2(7.62,139.2))*vec2(1.7,.39);',
   'float light=exp(-dot(da,da))+exp(-dot(db,db))+.7*exp(-dot(dc,dc));',
   'outgoingLight+=vec3(.42,.148,.031)*light*ripples;',
   'outgoingLight+=vec3(.036,.064,.095)*pool*ripples;',
   '#include <opaque_fragment>'
  ].join('\n'))
 };
 return m
}
const courtCopper=0xb88746,slate=0x38434e,blackwood=0x361f1b;
function rimAt(x,y,z,r,width,h,c){
 const geo=new T.RingGeometry(r-width,r,112).rotateX(-PI/2);
 instance(geo,x,y+h,z,1,1,1,c)
}
function talisman(x,y,z,s){
 for(let f of [-1,1]){
  for(let j=0;j<3;j++)B(x+f*(.19+.115*j)*s,y+(.25-.105*j)*s,z,.27*s,.062*s,.076*s,gold,0,f*.51);
 }
 B(x,y,z,.42*s,.42*s,.102*s,courtCopper,0,PI/4);
 B(x,y,z+.064,.299*s,.299*s,.06*s,ink,0,PI/4);
 B(x,y,z+.109,.124*s,.124*s,.05*s,gold,0,PI/4)
}
function drape(x,y,z,s,sign){
 // Strips of silk below the beams. Top edge pinned, split ends lag the breeze.
 const g=new T.PlaneGeometry(1,1,8,18),p=g.attributes.position;
 for(let j=0;j<p.count;j++){
  const u=p.getX(j),v=.5-p.getY(j);
  p.setXYZ(j,u+.2*sign*v*v,-v*(1-.106*abs(u*2)),.11*sin(16*u+v*1.9)+.21*v*v)
 }
 g.computeVertexNormals();
 const mat=drape.mat??=new T.MeshStandardMaterial({map:canvasTexture(512,(c,n)=>{
  c.fillStyle='#871915';c.fillRect(0,0,n,n);
  c.fillStyle='#d4a35f';for(let j of [24,44,464,484])c.fillRect(j,0,5,512);
  c.translate(256,236);c.scale(1,.38);c.strokeStyle='#dda65e';c.lineWidth=10;
  c.rotate(PI/4);c.strokeRect(-116,-116,232,232);c.strokeRect(-94,-94,188,188);
  c.rotate(-PI/4);c.font='bold 154px KaiTi';c.textAlign='center';c.fillText('岚',0,52)
 }),side:T.DoubleSide,roughness:.86});
 mat.onBeforeCompile=shader=>{
  seeThrough(shader);shader.uniforms.waveT=flows;shader.uniforms.windy=windU;
  shader.vertexShader='uniform float waveT,windy;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=windy*position.y*.18*sin(waveT*3.+instanceMatrix[3].x+position.y*6.);')
 };
 instance(g,x,y,z,s,2.88*s,s,0xffffff,0,0,0,mat);
 B(x,y,z,1.28*s,.083,.093,gold)
}
function refineGate(){
 const y=base(240,146);
 for(let f of [-1,1]){
  const x=240+f*4.28;
  for(let z of [147.44,144.56]){
   shadeAt(x,z,2.32);
   for(let [h,w,c] of [[.12,1.33,slate],[.29,1.17,stone],[.46,1.04,courtCopper],[3.49,.79,courtCopper],[3.57,.84,gold]])B(x,y+h,z,w,.105,w,c)
  }
  // Carved grille, lantern mounting, relief studs and copper eave shoes.
  for(let j=0;j<5;j++){
   const a=240+f*(5.82+j*1.85);
   B(a,y+2.19,146.96,1.61,2.88,.11,blackwood);
   B(a,y+2.54,147.045,1.39,1.44,.06,0xbc6d26,0,0,0,litMat);
   for(let i=-2;i<=2;i++)B(a+.28*i,y+2.53,147.09,.061,1.57,.062,wood);
   for(let h of [1.77,1.99,2.85,3.29])B(a,y+h,147.12,1.54,.071,.081,wood);
   talisman(a,y+1.21,147.12,1.2);
  }
  for(let j=0;j<11;j++){
   const a=240+f*(1.95+.452*j);
   B(a,y+4.986,148.62,.194,.206,.903,blackwood);
   B(a,y+4.96,149.071,.142,.129,.057,courtCopper);
   if(j%3===1)for(let k=0;k<3;k++)B(a,y+4.79-k*.17,148.54-k*.153,.74-k*.17,.13,.68-k*.09,k===1?courtCopper:wood);
  }
  drape(240+f*5.08,y+4.43,148.18,1.12,f);
  for(let dx of [6.11,12.2]){
   const a=240+f*dx;B(a,y+4.12,148.27,.082,.94,.08,wood);
   fireLamp(a,y+3.58,148.29,.76);
  }
  for(let dx of [3.61,6.7,15.9]){
   const a=240+f*dx,h=dx<4?8.69:5.76;
   rod(a,y+h,148.64,a,y+h-.61,148.64,.04,gold);
   instance(spikeGeo,a,y+h-.64,148.64,.32,.45,.32,courtCopper);
   D(a,y+h-.95,148.64,.051,.31,red)
  }
  for(let j=0;j<3;j++)B(240+f*(3.68+j*.18),y+9.45+j*.19,146,.34,.41,.45,gold,0,f*.36);
  if(f>0)for(let z of [150.54,156.36]){
   B(240,y+.061,z,11.25,.024,.122,slate);
   B(240,y+.078,z,11.25,.015,.026,courtCopper)
  }
  for(let j=0;j<6;j++){
   const x=240+f*(8.65+.55*j);
   mound(x,156+.64*cos(j),.48);garden(x,156+.64*cos(j),.86)
  }
 }
 for(let j=0;j<3;j++)B(240,y+.075,147.6+.135*j,7.5,.069,.095,j===1?gold:wood);
 shadeAt(240,146,23,12)
}
function garden(x,z,r){
 const y=stand(x,z);
 shadeAt(x,z,r*3.3);
 for(let j=0;j<15;j++){
  const a=j*2.4,sz=r*rr(.26,.62),u=x+.66*r*cos(a),v=z+.53*r*sin(a);
  instance(foliage,u,y+r*rr(.22,.57),v,sz,sz,sz*.78,choice([0x83904a,0x355240,0x587641,0x314c39]),a,rr(-.38,.27),rr(-.45,.51),sprays[0]);
  if(j%3===0)for(let k=0;k<5;k++)instance(leaf,u+.095*cos(k*1.26),y+.44*r,v+.091*sin(k*1.26),.071,.06,.091,choice([0xffe5aa,0xe99a66,0xfed58f]),k)
 }
}
function pineBent(x,z,r,sign,hue=false){
 const y=stand(x,z),at=(u,h,v)=>[x+u*r*sign,y+h*r,z+v*r];
 const path=[[0,0,0],[-.26,1.17,0],[.46,2.23,-.06],[.15,3.12,-.19],[1.05,4.02,-.26],[1.31,4.78,-.6]];
 for(let j=1;j<path.length;j++){
  rod(...at(...path[j-1]),...at(...path[j]),r*(.72-j*.112),trunk);
  for(let k=0;k<3;k++){
   const skew=a=>[a[0]+.142*cos(k*2),a[1]-.06,a[2]+.138*sin(k*2)];
   rod(...at(...skew(path[j-1])),...at(...skew(path[j])),r*(.38-j*.062),blackwood)
  }
 }
 for(let j=0;j<13;j++){
  const a=2.4*j,w=r*rr(.57,1.1),d=rr(.16,.71);
  instance(foliage,...at(1.24+cos(a)*d,4.92+.058*j,-.53+sin(a)*d),w,w*.37,w*.8,
   (hue?[0xba2017,0xec3826,0xfa5931]:[0x275542,0x507250,0x749060])[floor(j/5)],a,.16*cos(a),.17*sin(a),sprays[hue?0:1])
 }
 shadeAt(x,z,r*5);mound(x,z,r*1.27);
 for(let j=0;j<9;j++){
  const a=j*2.4;
  rod(...at(0,.58,0),...at(1.21*cos(a),0,1.06*sin(a)),r*.23,wood);
  const u=cos(a)*1.92+.66,v=sin(a)*1.38,h=2.1+j*.312;
  const neck=at(u*.53,h-.56,v*.43),q=at(u,h,v);
  rod(...at(...path[1+floor(j*.45)]),...neck,r*.169,trunk);rod(...neck,...q,r*.117,wood);
  for(let k=0;k<10;k++){
   const c=k*2.4,d=.72*sqrt(k/9),w=r*rr(.52,1.23);
   const bank=hue?[0x6b1721,0x95212b,0xbe2419,0xf04a2b,0xe56338]:[0x123432,0x184039,0x315944,0x537657,0x75976a];
   instance(foliage,...at(u+d*cos(c),h+.045*k-.14,v+d*sin(c)),w,w*.43,w*.72,bank[floor(k*.5)],a+c,.26*sin(k),.21*cos(k),sprays[hue?0:1])
  }
 }
}

// A six-sided open belfry, distinct from the long hip roofs of the dormitory courts.
function belfry(x,z){
 const y=stand(x,z),bronze=0x927042;
 imp(x,z,5.3,4.8);shadeAt(x,z,13);
 for(let j=0;j<3;j++)D(x,y+.13+j*.23,z,3.46-j*.21,.26,j===1?stone:pass);
 for(let i=0;i<6;i++){
  const a=i*PI/3,u=x+2.48*cos(a),v=z+2.48*sin(a);
  column(u,y+.66,v,4.78,.19);fireLamp(u,y+4.12,v,.59);
  const X=x+3.94*cos(a),Z=z+3.94*sin(a);
  for(let j=0;j<10;j++){
   const b=a+j*PI/30,c=b+PI/30;
   const corner=t=>[x+3.94*cos(t),y+5.23+.54*cos(t*6),z+3.94*sin(t)];
   rod(...corner(b),...corner(c),.172,ink);const q=corner(b),w=corner(c);q[1]+=.079;w[1]+=.079;rod(...q,...w,.057,gold)
  }
  rod(X,y+5.94,Z,x+4.21*cos(a),y+6.41,z+4.21*sin(a),.126,gold)
 }
 const g=new T.PlaneGeometry(1,1,240,36),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const a=tau*(i%241)/240,t=floor(i/241)/36,d=.17+t*3.77,h=5.23+2.73*(1-t)**2+.54*t*t*cos(a*6)+.046*sin(120*a+.98);
  p.setXYZ(i,d*cos(a),h,d*sin(a))
 }
 g.computeVertexNormals();
 const tile=new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.18,roughness:.62});tile.onBeforeCompile=seeThrough;
 instance(g,x,y,z,1,1,1,0x27384a,0,0,0,tile);
 for(let j=0;j<6;j++)for(let k=0;k<14;k++){
  const pt=t=>[x+cos(PI*j/3)*(.17+t*3.77),y+5.34+2.73*(1-t)**2+.54*t*t,z+sin(PI*j/3)*(.17+t*3.77)];
  rod(...pt(k/14),...pt((k+1)/14),.105,gold)
 }
 for(let [h,r] of [[7.8,.51],[8.1,.35],[8.35,.23]])D(x,y+h,z,r,.26,courtCopper);
 instance(spikeGeo,x,y+8.96,z,.41,1.26,.41,gold);
 const gong=new T.LatheGeometry([[1.25,.05],[1.28,.21],[1.11,.29],[.99,1.71],[.84,2.04],[.53,2.23],[0,2.34]].map(a=>new T.Vector2(...a)),36);
 instance(gong,x,y+1.71,z,1,1,1,bronze,0,0,0,finishes.copper);
 for(let j=0;j<5;j++)D(x,y+1.84+j*.46,z,1.31-.082*j,.066,gold);
 rod(x,y+3.7,z,x,y+5.61,z,.29,courtCopper)
}
function drum(x,z,s=1){
 const y=stand(x,z);
 imp(x,z,3.76*s,1.88*s);shadeAt(x,z,s*7,s*4.8);
 for(let f of [-1,1]){
  const u=x+f*1.54*s;
  for(let b of [-1,1])rod(u,y,z+b*1.11*s,u,y+2.35*s,z,.25*s,wood);
  B(u,y+1.64*s,z,.3*s,3.31*s,.28*s,red);
  B(u,y+.2*s,z,.62*s,.29*s,2.84*s,wood);
  D(u,y+3.32*s,z,.22*s,.12*s,gold);
  instance(leaf,u,y+3.63*s,z,.23*s,.36*s,.23*s,courtCopper)
 }
 rod(x-1.81*s,y+1.97*s,z,x+1.81*s,y+1.97*s,z,.226*s,gold);
 for(let [off,r,c] of [[0,1.31,red],[.39,1.25,red],[.61,1.2,blackwood],[.71,1.16,courtCopper],[.77,1.08,0xe1c9a0],]){
  instance(brass,x,y+2.03*s,z+off*s,2*r*s,(off===0?1:.19)*s,2*r*s,c,0,0,PI/2-.19);
 }
 const head=canvasTexture(512,(c,n)=>{
  c.translate(256,256);c.fillStyle='#cfad7c';c.fillRect(-256,-256,512,512);
  function edge(r,w,color){c.beginPath();c.arc(0,0,r,0,tau);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  const grad=c.createRadialGradient(-19,-16,19,0,0,251);
  grad.addColorStop(0,'#e0bc8b');grad.addColorStop(.7,'#c3a474');grad.addColorStop(1,'#70512f');
  c.fillStyle=grad;c.fillRect(-256,-256,512,512);
  edge(245,14,'#492218');edge(219,5,'#a52a14');edge(121,7,'#8b2317');edge(110,3,'#a74524');
  for(let j=0;j<12;j++){
   c.rotate(PI/6);c.beginPath();c.moveTo(-24,131);
   c.bezierCurveTo(-90,241,80,213,35,159);c.bezierCurveTo(-6,131,-29,188,12,178);
   c.strokeStyle='#702213';c.lineWidth=8;c.stroke()
  }
  c.font='bold 160px KaiTi';c.fillStyle='#722316';c.textAlign='center';c.fillText('武',0,58);
  const speck=P.rng(239);for(let i=0;i<14000;i++){c.fillStyle=i%2?'#fff1ad27':'#230b0631';c.fillRect(speck()*512-256,speck()*512-256,2,2)}
 });
 const face=mesh(new T.CircleGeometry(1.078*s,64),new T.MeshStandardMaterial({map:head,roughness:.86}),world,x,y+2.03*s,z+.944*s);
 face.rotation.x=-.19;face.receiveShadow=true;
 for(let j=0;j<24;j++){
  const t=j*PI/12;instance(leaf,x+1.125*s*cos(t),y+s*(2.03+1.11*sin(t)),z+s*(.925-.214*sin(t)),.057*s,.057*s,.057*s,gold)
 }
}
function yardPool(x,z){
 const y=stand(x,z)+.13;
 D(x,y-.107,z,3.55,.19,pass);
 const pool=mesh(disc,springMaterial(),world,x,y+.012,z);pool.scale.setScalar(3.34);
 for(let i=0;i<32;i++){
  const a=i*tau/32,u=x+3.39*sin(a),v=z+3.39*cos(a);
  B(u,y+.08,v,.681,.38,.51,i%4?stone:slate,a);
  if(i%6===0)garden(x+3.95*sin(a),z+3.95*cos(a),.71)
 }
 for(let i=0;i<19;i++){
  let a=i*2.4,r=rr(1.4,2.7);D(x+cos(a)*r,y+.043,z+sin(a)*r,rr(.13,.32),.024,i%2?0x52754b:0x668a52)
 }
 for(let i=0;i<3;i++)instance(boulder,x+.64*cos(i*2.4),y+.53,z+.68*sin(i*2.4),.89,1.3+i*.63,.78,stone,i,-.18);
 imp(x,z,5.7,5.7)
}
function innerWay(){
 // Walkable paving and banding deliberately stay clear of the x=234 / 246 guard stations.
 for(let s of [-1,1]){
  for(let i=0;i<28;i++){
   const x=240+s*7.84,z=122.5+i;
   const h=stand(x,z);
   B(x,h+.014,z,.91,.036,.98,i%4?slate:pass);
   for(let f of [-1,1]) B(x+f*.39,h+.041,z,.036,.024,.99,courtCopper);
   if(i%3===0)B(x,h+.045,z,.28,.035,.28,courtCopper,.785);
   if(i<17)B(x+s*.86,h+.09,z,.64,.32,.96,stone)
  }
  for(let k=0;k<9;k++){
   const u=240+s*rr(8.95,11.3),z=rr(123,141);
   garden(u,z,rr(.47,.99));mound(u,z,rr(.35,.83))
  }
  for(let z of [125,138]){
   const x=240+s*7.61;
   lamp(x,z,1.16);shadeAt(x,z,3.5);leafLitter(x,z,3.5,86)
  }
  for(let z of [143,123]){const u=240+s*13.8;tree(u,z,1.65,s<0?0:2);mound(u,z,1.24)}
  const u=240+s*8.61;
  for(let j=0;j<10;j++){
   const z=122.4+j*1.76;
   for(let h of [.41,.89])B(u,land(u,z)+h,z,.17,.12,1.79,stone);
   B(u,land(u,z)+.55,z,.26,1.14,.26,pass);
   B(u,land(u,z)+1.1,z,.39,.138,.39,courtCopper)
  }
 }
 yardPool(227.22,136.7);pineBent(229.44,133.04,1.34,1,true);
 belfry(227.41,126.98);
 drum(251.46,128.25,1.37);
 pineBent(251.73,139.67,1.25,-1);
 for(let j=0;j<8;j++){
  const x=255.42+sin(j*2.41)*1.68,z=131+j*.93;
  bamboo(x,z);mound(x,z,.82)
 }
 for(let j=0;j<3;j++){
  const x=251.85+.88*cos(j*2.4),z=134.1+.94*sin(j*2.4);
  instance(boulder,x,base(x,z)+.78,z,.98,1.64+j*1.6,1.16,stone,j,.24)
 }
 for(let i=0;i<12;i++)rimAt(252,base(252,134)+.02,134,1.32+i*.202,.061,.012,0xbdb8a0);
 for(let j=0;j<3;j++){
  const u=240+(j-1)*3.08;
  for(let h of [123,141])B(u,stand(u,h)+.025,h,3.04,.031,.12,courtCopper)
 }
 for(let s of [-1,1]){
  leafLitter(240+6.6*s,s===1?139:132,5.71,380);
  for(let z of [140.8,124])drape(240+9.79*s,stand(240,z)+4.32,z,.97,s);
  for(let z of [140.8,124]){
   let x=240+9.79*s;B(x,stand(x,z)+2.34,z-.11,.112,4.83,.1,wood);
   D(x,stand(x,z)+.32,z,.34,.68,pass);
   instance(spikeGeo,x,stand(x,z)+4.98,z,.29,.68,.29,gold)
  }
 }
}

// Etched bronze inlay. Draw raised rims and recesses into the mask, then use real
// specular lighting on the bronze rather than baking a light source into the seal.
function practiceSeal(y){
 const tx=canvasTexture(2048,(g,n)=>{
  g.translate(n*.5,n*.5);
  g.fillStyle='#27313a';g.beginPath();g.arc(0,0,1023,0,tau);g.fill();
  const stroke=(w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
  function fine(w=4){stroke(w+5,'#171f23');stroke(w,'#b58851');if(w>=6)stroke(1.8,'#ffd684')}
  function rim(r,w){g.beginPath();g.arc(0,0,r,0,tau);fine(w)}
  function point(r,v,w){g.beginPath();g.moveTo(0,r);g.lineTo(v,w);g.lineTo(0,w*.92);g.lineTo(-v,w);g.closePath()}
  for(let r of [1016,1005,978,966,932,889,863,850,731,708,586,528,236,222,211,179])rim(r,r===978||r===863||r===222?14:5);
  for(let j=0;j<120;j++){
   g.rotate(tau/120);g.fillStyle='#aa8250';
   g.fillRect(-3,893,6,j%5===0?39:22);
   if(j%5===0){point(963,14,940);g.fill();fine(3)}
  }
  for(let j=0;j<8;j++){
   g.rotate(PI/4);g.save();g.rotate(PI/8);
   for(let k=0;k<3;k++){
    let h=752+k*30;
    g.fillStyle='#c49351';
    if((j>>k)&1)g.fillRect(-71,h,142,16);
    else {g.fillRect(-71,h,58,16);g.fillRect(13,h,58,16)}
   }
   for(let f of [-1,1]){
    g.save();g.scale(f,1);
    for(let m=0;m<3;m++){
     const v=33*m;
     g.beginPath();g.moveTo(0,254+v);
     g.bezierCurveTo(39,387+v,157,476+v,127,574+v);
     g.bezierCurveTo(109,629+v,41,604+v,72,578+v);
     g.bezierCurveTo(82,571+v,88,589+v,99,574+v);
     fine(m===0?6:3)
    }
    g.beginPath();g.moveTo(0,664);g.bezierCurveTo(97,583,3,534,29,470);
    g.bezierCurveTo(72,553,187,472,119,450);fine(6);g.restore()
   }
   g.restore();
   const r=j%2?700:845;
   point(r,85,322);g.fillStyle='#212629';g.fill();fine(7);
   g.fillStyle=j%2?'#a57c45':'#d5a458';g.beginPath();g.moveTo(0,r-38);g.lineTo(0,317);g.lineTo(67,338);g.fill();
   g.beginPath();g.moveTo(0,r-38);g.lineTo(-66,339);g.lineTo(0,308);fine(3)
  }
  g.fillStyle='#bd9357';g.beginPath();g.arc(0,0,164,0,tau);g.fill();
  g.fillStyle='#192631';g.beginPath();g.arc(0,0,159,-PI/2,PI/2);
  g.arc(0,79.5,79.5,PI/2,-PI/2);g.arc(0,-79.5,79.5,PI/2,-PI/2,true);g.fill();
  for(let f of [-1,1]){g.beginPath();g.arc(0,79*f,17,0,tau);g.fillStyle=f===1?'#e0b267':'#192631';g.fill()}
  // Concentric tool marks and a sparse hammered patina, retaining a dark field under telegraphs.
  const tarnish=P.rng(137);
  for(let j=0;j<1300;j++){
   const a=tarnish()*tau;
   g.beginPath();g.arc(0,0,1000*tarnish()+12,a,a+tarnish()*.83);
   stroke(tarnish()*1.85,tarnish()<.54?'#100a0628':'#ffe3aa19')
  }
  for(let j=0;j<320;j++){
   let u=tarnish()*1560-780,v=tarnish()*1560-780;if(hypot(u,v)>930)continue;
   let r=18+tarnish()*85,grad=g.createRadialGradient(u,v,0,u,v,r);
   grad.addColorStop(0,j%5===0?'#66a69744':'#110c093b');grad.addColorStop(1,'#1a151200');g.fillStyle=grad;
   g.fillRect(u-r,v-r,r*2,r*2)
  }
  for(let j=0;j<98000;j++){
   const u=rr(-1024,1024),v=rr(-1024,1024);if(hypot(u,v)>1020)continue;
   g.fillStyle=j%2?'#110b083d':'#abafaa22';g.fillRect(u,v,rr(.61,4),rr(.35,2.1))
  }
 });
 tx.anisotropy=8;
 const mat=new T.MeshStandardMaterial({map:tx,alphaTest:.45,roughness:.52,metalness:.37,bumpMap:tx,bumpScale:.012,envMap:studioProbe(),envMapIntensity:.62});
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 r=(vMapUv-.5)*2.;float radius=length(r);float a=atan(r.x,r.y);',
   'float relief=sin(570.*radius+.3*sin(a*17.));',
   'float gi=.5+.5*sin(5.*r.x-3.*r.y+.27*sin(a*3.));',
   'vec3 metal=vec3(1.,.84,.47)*diffuseColor.r;',
   'diffuseColor.rgb*=.86+.29*gi+.09*relief;',
   'diffuseColor.rgb+=.44*pow(gi,7.)*metal;',
   'diffuseColor.rgb*=.78+.22*smoothstep(.0,.04,abs(radius-.84));'
  ].join('\n'))
 };
 const medal=mesh(pad,mat,world,240,y+.07,94);medal.scale.set(15.4,1,15.4);medal.receiveShadow=true;
 for(let i=0;i<56;i++){
  const a=i*tau/56;
  for(let j=0;j<3;j++){
   const r=8.24+1.48*j;
   instance(box,240+sin(a)*r,y+.026,94+cos(a)*r,r*.108,.061,1.441,choice([0x828180,0x777875,0x89878a]),a,0,0,finishes.court)
  }
  const u=240+11.32*sin(a),v=94+11.32*cos(a);
  B(u,y+.079,v,.31,.025,.31,courtCopper,a+.785)
 }
 for(let r of [7.8,8,10.67,10.81,11.73,12.11])rimAt(240,y,94,r,.088,.082,courtCopper)
}
function cascade(s){
 const x=240+s*8.25,z=116.5;
 // Edge gutters follow the same height interpolation as the stone staircase.
 const geo=new T.PlaneGeometry(1,1,6,42),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
  const t=floor(i/7)/42,u=(i%7)/6-.5;
  p.setXYZ(i,x+u,24.24-8*t+.04*sin(64*t+3*u),111+t*11)
 }
 const m=new T.ShaderMaterial({uniforms:{clock:flows},side:T.DoubleSide,
  vertexShader:'varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 t;uniform float clock;void main(){float a=t.y*83.+clock*6.;float b=sin(a+sin(t.x*11.))*sin(a*.61+t.x*5.);vec3 col=mix(vec3(.07,.24,.27),vec3(.35,.57,.57),.37+.14*b+.24*sin(t.x*15.));col+=.37*pow(abs(t.x*2.-1.),5.)+.19*pow(abs(b),4.);gl_FragColor=vec4(col,1.);}'});
 mesh(geo,m,world);
 for(let f of [-1,1])rod(x+.61*f,24.38,111,x+.61*f,16.38,122,.29,slate,box);
 for(let j=0;j<8;j++){
  const a=240+s*rr(9.8,11.3),b=111.5+j*1.4;
  mound(a,b,1.1);garden(a,b,.9);
  if(j===1||j===6)pineBent(a+s*1.65,b,1.51,-s,s<0?j===6:j===1)
 }
 for(let j=0;j<=4;j++){
  const t=j*.25,b=111+t*11,h=24.06-t*8;
  for(let k=0;k<4;k++){
   const u=x-s*.95;B(u,h+.62+.11*k,b,.66-.046*k,.069,.64,k===2?courtCopper:slate)
  }
  if(j%2===0)fireLamp(x,h+1.58,b,.74)
 }
 for(let j=0;j<40;j++){
  const b=111+(j+.5)*11/40,h=24.06-8*j/40;
  B(240+5.86*s,h+.019,b,.72,.036,.271,pass);
  B(240+5.86*s,h+.047,b,.156,.022,.156,j%3===0?gold:stone,PI/4);
  for(let k of [-1,1])B(240+5.86*s+k*.316,h+.046,b,.046,.019,.272,courtCopper)
 }
}
function weaponStand(x,z,s){
 let y=stand(x,z);shadeAt(x,z,6,3.7);
 for(let f of [-1,1]){
  B(x+f*2,y+.95,z,.21,1.96,.24,wood);
  B(x+f*2,y+.12,z,.39,.26,1.27,blackwood);
  D(x+2*f,y+1.9,z,.19,.13,courtCopper)
 }
 for(let h of [.6,1.43])B(x,y+h,z,4.52,.18,.18,red);
 for(let j=-2;j<=2;j++){
  let u=x+j*.69;
  if(s<0){rod(u,y+.22,z+.31,u,y+3.11,z-.34,.084,wood);instance(dust,u,y+3.38,z-.4,.144,.62,.105,0xbacacf,0,0,-.18,steel)}
  else swordStatue(u,z+.27,1.14,.09)
 }
 imp(x,z,4.38,1.15)
}
function southCourt(y){
 const state=rand;rand=P.rng(12384);
 refineGate();courtWall();innerWay();practiceSeal(y);fallingLeaves();
 for(let s of [-1,1]){
  cascade(s);const x=240+s*14.87;
  for(let z of [87.2,104.62])weaponStand(x,z,s);
  for(let z of [82.2,92.21,101.1,109.4]){
   const u=x+2.24*s;
   B(u,24.54,z,.63,.98,.63,pass);D(u,25.08,z,.45,.16,courtCopper);
   B(u,26.83,z,.17,4.02,.17,wood);
   drape(u,28.46,z+.12,1.34,s);garden(u,z,.91)
  }
  for(let z of [86,99,108]){pineBent(240+19.55*s,z,1.47,-s,z===99&&s>0);leafLitter(x+2.6*s,z,5,203)}
  const a=240+s*10.64;
  brazier(a,108.45,1.24);lamp(a,81,.99);leafLitter(a,108,3.45,108);
  for(let z of [89,96,101]){const u=240+s*18.42;B(u,24.21,z,2.86,.29,1.06,wood);mound(u,z+.94,.73)}
 }
 rand=state
}
function wildSlope(){
 // Additional ledges use the existing map rock, and stay inside its collision ellipse.
 for(const [x,z,w,h,k] of P.rocks){
  const focus=abs(x-240)<25&&z===177;
  for(let j=0;j<27;j++){
   const a=j*2.4,dx=cos(a),dz=sin(a),u=x+w*dx*.94,v=z+h*dz*.94;
   const s=rr(.92,2.11),y=land(u,v);
   instance(boulder,u,y+.31*k,v,s*1.41,s*rr(.71,1.92),s,choice([0x485553,0x66736b,0x79847a]),a,.23);
   if(j%4===0||focus){
    garden(u+dx,v+dz,.96);mound(u+dx,v+dz,.7);
    if(j%6===0&&!(focus&&abs(v-177)<6))pineBent(u,v,1.16,dx>0?1:-1,focus&&j%12===0)
   }
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<14;j++){
   const x=240+s*rr(8.4,11.75),z=158+j*.92;
   mound(x,z,.93);garden(x,z,1.02);
   if(j%6===2)bamboo(x+s*1.51,z)
  }
  pineBent(240+10.6*s,166,1.93,-s,s>0);leafLitter(240+8.38*s,167,5,221)
 }
 for(let s of [-1,1]){
  for(let j=0;j<90;j++){
   const x=240+s*(4.78+rand()*4.65),z=168+rr(0,22.81);
   patch(x,z,rr(.73,1.91));
   if(j%6===0)mound(x,z,rr(.15,.38));
   if(j%19===0)garden(x,z,.64)
  }
  for(let j=0;j<87;j++){
   let x=240+s*rr(1.25,5.82),z=rr(170,186);
   instance(boulder,x,land(x,z)-.047,z,rr(.09,.47),rr(.076,.139),rr(.11,.26),choice([0x6d6961,0x89816a,0x968d77]),j)
  }
  for(let j=0;j<7;j++){
   const x=240+s*rr(1.81,3.63),z=rr(170,185);leafLitter(x,z,2.96,38)
  }
 }
 for(let j=0;j<510;j++){
  const x=rr(32,448),z=rr(27,453);
  if(road(x,z)||wet(x,z)<2.5||abs(x-240)<85&&z<174||P.candidates.some(p=>dist(p,{x,z})<21))continue;
  if(wet(x,z)<11)bamboo(x,z);
  else if(sin(.041*x+cos(.053*z))>.49){garden(x,z,rr(.61,1.42));if(j%8===0)pineBent(x,z,1.54,1,z>310)}
  else if(x>320||z>354)for(let k=0;k<6;k++)patch(x+rr(-1,1),z+rr(-1,1),2.36)
 }
}

function courtWall(){
 for(const s of [-1,1]){
  const y=land(220,150);
  for(let k=0;k<56;k++){
   const x=240+s*(15.49+k);
   for(let j=0;j<3;j++){
    const u=x+s*(j%2)*.46;
    B(u,land(u,150)+.17+j*.36,150.54,.986,.338,.093,choice([pass,stone,slate]))
   }
   const h=land(x,150);
   B(x,h+1.18,150.5,1,.19,.38,stone);B(x,h+2.89,150.53,1,.14,.16,wood);
   for(let i=0;i<4;i++){
    const u=x+i*.25-.375;
    rod(u,h+3.54,150,u,h+3.08,150.84,.136,slate);
    instance(cyl,u,h+3.08,150.85,.141,.106,.141,courtCopper,0,0,PI/2)
   }
   if(k%6===2){
    B(x,h+1.96,150.55,1.27,1.27,.12,pass,0,.785);
    B(x,h+1.96,150.631,1.09,1.09,.072,blackwood,0,.785);
    talisman(x,h+1.95,150.69,1.22);
    for(let d of [-1,1])B(x+d*1.67,h+2.03,150.52,.134,1.68,.16,wood)
   }
   if(k%6===5){
    const u=x+s*.37;
    B(u,h+3.71,150.38,1.09,.19,1.66,slate);
    B(u,h+3.86,150.38,.87,.12,1.36,courtCopper);
    B(u,h+2.89,151,.148,.162,.96,blackwood);
    fireLamp(u,h+2.18,151.37,.77);
    mound(u,151.53,.42);garden(u,151.33,.53)
   }
   if(k%3===0)leafLitter(x,151.34,1.8,56)
  }
 }
}

function fallingLeaves(){
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.67});
 mat.onBeforeCompile=s=>{
  s.uniforms.wind=windU;s.uniforms.leafT=flows;
  s.vertexShader='uniform float wind,leafT;\n'+s.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'vec3 a=instanceMatrix[3].xyz;',
   'float v=fract(leafT*.158+a.x*.19+a.z*.051);',
   'float phase=v*6.28318+a.x;',
   'transformed.yz=mat2(cos(phase*3.),sin(phase*3.),-sin(phase*3.),cos(phase*3.))*transformed.yz;',
   'transformed*=wind*smoothstep(.0,.08,v)*(1.-smoothstep(.91,1.,v));'
  ].join('\n')).replace('#include <project_vertex>',[
   'vec4 b=instanceMatrix*vec4(transformed,1.);',
   'b.xyz+=vec3(1.64*sin(phase)+3.6*v,5.61*(1.-v)+.34*sin(phase*2.),cos(phase*2.)+v);',
   'vec4 mvPosition=modelViewMatrix*b;gl_Position=projectionMatrix*mvPosition;'
  ].join('\n'))
 };
 const state=rand;rand=P.rng(965);
 for(let [x,z] of [[230,154],[231,133],[249,111],[229,119],[253,100],[249,164]]){
  for(let j=0;j<21;j++){
   const u=x+rr(-3.5,2.49),v=z+rr(-3.2,2.91);
   instance(leaf,u,stand(u,v)+.04,v,.097,.025,.071,choice([0xcf4c18,0xf8ab38,0x9a2619]),j,0,0,mat)
  }
 }
 rand=state
}

// All six precincts share the original courtyard datum, materials, rigs and collision list.
const yardAnimals=[];
function buildPrecincts(){
 const state=rand;rand=P.rng(26038);
 const bronze=0xc08d4d,jadeTile=0x457267,oak=0x76422a,bark=0x402c27,paper=0xeac891;
 function metal(x,y,z,r,h,c=bronze){instance(brass,x,y,z,2*r,h,2*r,c,0,0,0,finishes.copper)}
 function terrace(x,z,w,d,h){
  B(x,h-.25,z,w,.52,d,pass);B(x,h+.019,z,w+.12,.082,d+.1,stone);
  shadeAt(x,z,w*1.56,d*1.87);imp(x,z,w,d)
 }
 function bedside(x,z,size,type){
  const h=stand(x,z);
  B(x,h+.14,z,size,.29,size*.65,pass);B(x,h+.31,z,size+.13,.11,size*.65+.13,stone);
  B(x,h+.39,z,size-.22,.12,size*.65-.22,bark);
  for(let i=0;i<16;i++){
   const a=x+rr(-.4,.4)*size,b=z+rr(-.23,.23)*size;
   instance(foliage,a,h+rr(.51,.93),b,.64,.55,.52,choice([0x689149,0x365a40,0x9aab52]),i,.31,.13,sprays[0]);
   if(i%2)for(let j=0;j<5;j++)instance(leaf,a+.087*cos(j*1.26),h+.89,b+.087*sin(j*1.26),.084,.079,.127,type,j)
  }
  imp(x,z,size,size*.65);shadeAt(x,z,size*1.7)
 }
 function scrollShelf(x,y,z,w){
  B(x,y+1.44,z,w,2.82,.45,bark);
  for(let j=0;j<5;j++){
   B(x,y+.33+j*.56,z+.26,w+.13,.085,.75,oak);
   if(j===4)break;
   for(let k=0;k<8;k++){
    const u=x+w*((k+.5)/8-.5),v=y+.62+j*.56;
    if((j+k)%5===0){
     for(let i=0;i<3;i++)instance(cyl,u,v-.12+i*.114,z+.385,.103,.46,.103,paper,0,0,PI/2)
    }else{
     B(u,v,z+.39,w*.105,rr(.36,.51),.38,choice([pass,0x6f3432,0x314658,0x97815c]));
     B(u,v+.053,z+.59,.091,.24,.037,paper)
    }
   }
  }
  for(let s of [-1,1])B(x+s*w*.5,y+1.48,z+.22,.115,2.69,.82,wood)
 }
 function lanterns(x,y,z,w,count){
  for(let i=0;i<count;i++){
   let u=x+w*(i/(count-1)-.5);
   rod(u,y,z,u,y-.71,z,.043,bronze);fireLamp(u,y-.94,z,.71)
  }
 }
 function bookTower(){
  const x=196,z=49,y=stand(x,z);
  terrace(x,z,20,12,y+.34);
  for(let j=0;j<3;j++){
   const w=[18,12,7][j],d=[10,7,5][j],h=y+j*3.68;
   B(x,h+2.37,z,w,4.11,d,bark);
   for(let i=-2;i<=2;i++){
    const u=x+i*w*.2,v=z+d*.5;
    B(u,h+2.35,v+.044,w*.167,2.31,.089,0xffb65c,0,0,0,litMat);
    for(let k=-2;k<=2;k++)B(u+k*w*.032,h+2.35,v+.115,.062,2.4,.09,wood);
    for(let k of [-1,0,1])B(u,h+2.35+k*.74,v+.115,w*.166,.071,.081,wood)
   }
   for(let s of [-1,1]){
    for(let i=0;i<3;i++)column(x+s*(.1+i*.2)*w,h+.39,z+d*.5+.81,3.84,.19);
    if(!j)for(let i=0;i<2;i++)scrollShelf(x+s*(3.61+i*3.6),h+.33,z+5.19,3.18)
   }
   if(j){
    B(x,h+.52,z+d*.5+1,w+2,.19,1.84,red);
    for(let i=0;i<=16;i++)B(x+(w+2)*(i/16-.5),h+1.06,z+d*.5+1.79,.09,1.12,.09,red);
    B(x,h+1.54,z+d*.5+1.79,w+2,.114,.13,gold)
   }
   roofAt(x,h+4.45,z,w+4,d+4.6,2.12);
   lanterns(x,h+4.37,z+d*.5+1.53,w*.83,4)
  }
  plaque(x,y+3.29,56.2,'藏经阁');
  for(let s of [-1,1]){
   const a=x+s*9.65;
   scrollShelf(x+s*5.28,y+.09,55.1,4.44);
   const rack=x+s*3.05;
   for(let p of [-1,1])column(rack+p*.84,y,55.49,2.87,.084);
   const bannerText=canvasTexture(256,(c,n)=>{
    c.fillStyle='#d8c298';c.fillRect(0,0,n,n);c.scale(1,.39);
    c.fillStyle='#2a2018';c.font='bold 118px KaiTi';c.textAlign='center';
    [...(s<0?'道法自然':'上善若水')].forEach((a,i)=>c.fillText(a,128,144+i*147))
   });
   const hanging=mesh(new T.PlaneGeometry(1.21,2.5),new T.MeshBasicMaterial({map:bannerText}),world,rack,y+1.74,56.14);hanging.rotation.x=-.32;
   for(let k of [-1,1])rod(rack-.77,y+1.74+k*1.19,56.14-k*.39,rack+.77,y+1.74+k*1.19,56.14-k*.39,.114,bronze);
   for(let i=0;i<3;i++){const q=x+s*(4.57+i*.64);B(q,y+.156,57.47,.55,.26,1.16,wood)}
   leafLitter(x+s*5.22,55.9,3.7,74);
   bamboo(a+s*2.56,56);pineBent(a+s*3.22,61,1.14,-s,s<0);
   lamp(x+8.89*s,56.79,.94);leafLitter(a,59,5.7,182);
   const u=x+s*5.94,v=57.37,h=stand(u,v);
   B(u,h+.84,v,3.71,.19,1.31,wood);imp(u,v,3.71,1.31);
   for(let k of [-1,1])B(u+1.44*k,h+.43,v,.17,.86,1.13,oak);
   B(u,h+.959,v,1.54,.06,.93,paper);
   for(let k of [-1,1])instance(cyl,u+k*.78,h+1.04,v,.18,1.19,.18,cream,0,0,PI/2);
   for(let k=0;k<9;k++)B(u-.61+.146*k,h+.995,v,.036,.01,rr(.31,.72),bark);
   for(let j=0;j<4;j++)B(u+1.32,h+1+j*.13,v,.65,.115,.87,j%2?ink:paper,.14*j);
   shadeAt(u,v,6,3)
  }
 }
 function vapour(x,y,z,fire){
  const geom=new T.BufferGeometry(),v=[];
  for(let i=0;i<65;i++)v.push(rr(-.52,.52),rand(),rr(-.54,.54));
  geom.setAttribute('position',new T.Float32BufferAttribute(v,3));
  const m=new T.PointsMaterial({color:fire?0xff9827:0xacf5ed,size:fire?4:23,map:soft,transparent:true,opacity:fire?.91:.051,depthWrite:false,blending:T.AdditiveBlending});
  m.onBeforeCompile=s=>{
   s.uniforms.steam=flows;
   s.vertexShader='uniform float steam;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat t=fract(position.y+steam*.37);transformed+=vec3(sin(t*6.+position.z)*t*.71,t*3.2-position.y,.54*t);').replace('gl_PointSize = size;','gl_PointSize = size*(1.-t*t);')
  };
  const points=new T.Points(geom,m);points.position.set(x,y,z);world.add(points)
 }
 function cauldron(x,z){
  const y=stand(x,z);imp(x,z,3.25,3.25);shadeAt(x,z,7);
  D(x,y+.18,z,2,.36,pass);metal(x,y+.39,z,1.85,.1);
  for(let j=0;j<3;j++){
   const a=j*tau/3;rod(x+1.24*cos(a),y+.4,z+1.24*sin(a),x+.94*cos(a),y+1.62,z+.94*sin(a),.29,bronze)
  }
  instance(leaf,x,y+1.94,z,1.59,1.34,1.59,0x468579,0,0,0,finishes.copper);
  for(let [h,r] of [[1.26,1.31],[1.86,1.63],[2.2,1.6],[2.77,1.19],[2.99,1.35],[3.27,.95],[3.53,.52]])metal(x,y+h,z,r,.13);
  for(let s of [-1,1])instance(new T.TorusGeometry(.61,.116,8,28),x+s*1.66,y+2.61,z,1,1,1,gold);
  for(let j=0;j<10;j++){
   const a=j*tau/10;
   instance(dust,x+1.54*sin(a),y+2.03,z+1.54*cos(a),.18,.29,.16,gold,a);
   instance(leaf,x+.76*sin(a),y+3.38,z+.76*cos(a),.15,.126,.15,0x64ffca,0,0,0,litMat)
  }
  instance(leaf,x,y+3.75,z,.31,.36,.31,gold);
  sprite(world,0x69efbb,2.91,x,y+3.69,z).material.opacity=.37;vapour(x,y+3.46,z,false);
  accents.push([x,y+.92,z+.55,1.32])
 }
 function pharmacy(){
  const y=stand(190,86);
  hall(190,85,13,10,'炼丹房');
  for(let s of [-1,1]){
   const x=190+9.1*s;
   terrace(x,85,5,7,y+.21);
   for(let f of [-1,1])column(x+f*2.02,y,88,3.47,.21);
   roofAt(x,y+3.55,85,6.58,9,1.83,true);
   for(let j=0;j<3;j++)for(let k=-2;k<=2;k++){
    B(x+k*.84,y+.78+j*.74,88,.79,.69,.93,wood);
    B(x+k*.84,y+.78+j*.74,88.49,.34,.18,.082,paper);
    metal(x+k*.84,y+.64+j*.74,88.57,.066,.12)
   }
   bedside(x,96.5,3.64,s>0?0xd591dd:0xf3c445);bedside(x,100.32,3.64,0xf6e9db);
   garden(x,92,1.38);pineBent(x+s*4.61,97.5,1.24,-s,s>0);leafLitter(x,97,5,148);
   lamp(190+4.28*s,90,.89)
  }
  cauldron(184.75,93.55);cauldron(195.25,93.55);
  for(let j=0;j<4;j++){
   const u=181.4+j*1.41,v=100.26,h=stand(u,v);
   D(u,h+.56,v,.083,1.09,oak);D(u,h+1.09,v,.681,.149,bronze);
   for(let i=0;i<33;i++)instance(leaf,u+rr(-.43,.43),h+1.205,v+rr(-.43,.43),.103,.073,.14,[0xa83433,0xe69f36,0x93b74d,0xf6d451][j],i)
  }
  for(let s of [-1,1])bamboo(190+12.4*s,90.8)
 }
 function forge(){
  const y=stand(290,85);
  terrace(290,85,21,7,y+.25);
  for(let k of [-10,-5,0,5,10])column(290+k,y,88.6,4.15,.28);
  B(290,y+2,82,21,4,.87,slate);
  roofAt(290,y+4.23,84.38,23.6,8.13,1.61,true);
  B(290,y+3.97,89,21.2,.36,.43,wood);
  for(let i=0;i<2;i++){
   const x=283.66+i*12.68;
   for(let k=0;k<11;k++){
    const r=2.35-.079*k;
    B(x,y+3.73+k*.57,83,r,.55,r,k%2?slate:pass)
   }
   B(x,y+9.98,83,2.07,.31,2.07,bronze);vapour(x,y+10.1,83,true);
   const u=290+(i?1:-1)*7.46;
   for(let j=0;j<7;j++){
    for(let f of [-1,1])B(u+f*1.37,y+.44+j*.49,89.02,.83,.462,2.61,slate);
    if(j>=5)B(u,y+.44+j*.49,89.02,2,.46,2.61,stone)
   }
   B(u,y+1.43,89.96,2.13,2.32,.21,0xff5f13,0,0,0,litMat);
   for(let k=0;k<6;k++)B(u-.91+k*.36,y+1.12,90.31,.09,1.79,.1,bark);
   sprite(world,0xff6610,5.36,u,y+1.36,90.55);accents.push([u,y+1.51,91,2.16]);vapour(u,y+1.1,90.47,true);
   imp(u,89,3.5,2.7);weaponStand(u,99,i?1:-1);
   D(u,y+.68,94,1.08,1.34,wood);metal(u,y+.42,94,1.13,.129);metal(u,y+1.18,94,1.13,.1);
   if(i===1){D(u,y+1.4,94,.968,.12,0x3d8580);for(let k=0;k<4;k++)rod(u-.54+k*.32,y+1.38,94,u-.89+k*.52,y+2.88,94.53,.135,stone);vapour(u,y+1.51,94,false)}else{B(u,y+1.73,94,1.42,.81,.95,ink);B(u,y+2.17,94,2.53,.32,1.07,slate);
   instance(spikeGeo,u+1.68,y+2.1,94,.88,1.11,.84,pass,0,-PI/2);
   B(u,y+2.46,94,1.38,.14,.14,oak,.71);B(u-.48,y+2.63,94.41,.46,.57,.84,pass,.71);}
   imp(u,94,2.24,2.1);shadeAt(u,94,4.81);
   for(let k=0;k<5;k++)for(let j=0;j<3;j++)B(u+(i?1:-1)*(3.29+j*.56),y+.23+k*.31,94,.5,.27,2.32,k%2?slate:stone);
   pineBent(u+(i?5.08:-5.08),100,1.42,i?-1:1)
  }
  plaque(290,y+3.37,89.39,'炼器坊');
  for(let j=-2;j<=2;j++)swordStatue(290+j*1.24,87.9,1.62,.02)
 }

 function beasts(){
  for(const x of [275,304])fence(x,116,x,136);
  fence(275,136,286,136);fence(293,136,304,136);
  for(let s of [-1,1]){
   const x=289.5+8*s,y=stand(x,120);
   terrace(x,119,9,5.4,y+.09);
   for(let f of [-1,1]){
    B(x+f*3.95,y+1.61,119,.39,3.2,5.5,wood);
    rod(x+f*4.3,y+2.7,122.2,x,y+5.13,122.2,.36,oak);
    column(x+f*3.82,y,122,2.97,.186);
    for(let i=0;i<20;i++)B(x+f*(i+.5)*.23,y+5.11-i*.127,118.77,.29,.16,rr(6.12,6.9),i%4?0x916438:0xb28856,0,-f*.52);
    for(let i=0;i<4;i++)B(x+f*(.55+i*.92),y+4.59-i*.51,119,.98,.38,6.27,0xa67846,0,-f*.5)
   }
   B(x,y+2.96,122,8.34,.318,.49,wood);
   for(let i=-4;i<=4;i++)B(x+i*.79,y+1.39,121.56,.114,2.72,.12,oak);
   for(let k of [1.01,2.31])B(x,y+k,121.71,7.65,.13,.13,wood);
   B(x,y+1.52,116.55,8.2,3.12,.41,wood);
   for(let i=0;i<56;i++)B(x+rr(-3,3),y+.22,rr(118,121),1,.092,.19,choice([0xd89e47,0xb28848,0xbc9e5d]),rr(-1,1));
   const pet=rigOf('wolf');pet.animate('idle',.43);pet.group.rotation.y=-PI/2+.41*s;
   pet.group.position.set(x,y+.04,124.19);world.add(pet.group);yardAnimals.push(pet);
   blob(pet.group,2.41);pet.model.scale.multiplyScalar(1.39);
   for(let k=0;k<111;k++){
    let a=x+rr(-2.66,2.66),b=rr(122.4,126.35);
    B(a,stand(a,b)+.029,b,.38,.044,.039,choice([0xddb763,0xae8037,0xe6cc83]),rr(0,PI))
   }
   for(let f of [-1,1])fence(x+3.05*f,122,x+3.05*f,127);
   for(let k of [-1,1])fireLamp(x+2.64*k,y+2.41,122.13,.76);
   imp(x,124.24,5.88,4.28);
   const v=127.11;B(x,y+.45,v,4.82,.89,1.54,wood);B(x,y+.91,v,4.52,.1,1.21,s===1?0x537e81:0xc69853);
   for(let f of [-1,1])B(x+f*1.85,y+.49,v,.11,.99,1.6,pass);
   imp(x,v,4.8,1.5);shadeAt(x,v,6,3);
   for(let k=0;k<44;k++)instance(boulder,x+rr(-2.1,2.1),y+.945,v+rr(-.47,.47),.19,.13,.15,s>0?0x619894:0xcf983c,k);
   for(let j=0;j<5;j++){
    const u=x+3.12*s,b=128+j*.83;garden(u,b,.89);
    instance(cyl,u-s*1.04,y+.59,b,1.26,1.16,1.26,0xb0884e,0,0,PI/2)
   }
   bamboo(x+s*3.61,125);pineBent(x+s*4.1,133,1.06,-s);
   lamp(289.5+s*4.67,134,.9)
  }
  const y=stand(289.5,118);
  B(289.5,y+1.31,118,7.86,2.56,1.74,wood);roofAt(289.5,y+2.87,118,8.64,4,1.53);
  plaque(289.5,y+1.93,119.99,'灵兽苑');
  for(let x of [286.96,292.04])fireLamp(x,y+1.93,120,.79)
 }
 function homes(){
  const y=stand(193,122);
  for(let s of [-1,1]){
   const x=193+s*8.29;
   hall(x,118.24,s<0?12:9.55,6.87,'',s<0?1:2);
   lanterns(x,y+3.16,121.86,6.47,3);B(x,y+3.21,121.86,7.73,.134,.114,oak);
   for(let f of [-1,1])B(x+f*3.79,y+1.59,121.86,.123,3.18,.143,wood);
   const u=x+s*1.69;
   for(let j=0;j<19;j++){
    const v=123+j*.72;
    B(u,y+.17,v,5.24,.31,.706,j%3?wood:oak);
    if(j%6===0)column(u+s*2.27,y,v,3.53,.18)
   }
   B(u+s*2.18,y+1.74,129.36,.46,3.33,13.6,bark);
   for(let j=0;j<13;j++){
    B(u+s*1.92,y+1.86,123.29+j*.99,.1,1.52,.86,0xf7ad56,0,0,0,litMat);
    B(u+s*1.8,y+1.8,123.29+j*.99,.12,.071,1,wood)
   }
   for(let j=0;j<38;j++)rod(u+s*3.2,y+4.06,122.4+j*.38,u-s*.21,y+3.02,122.4+j*.38,.4,j%2?ink:teal);
   imp(u+s*1.91,129,1.12,13);
   const a=193+6.52*s,b=130.21,h=stand(a,b);
   if(s>0){
    const t=a+.15;D(t,h+.43,b,1.42,.85,pass);D(t,h+.86,b,1.17,.06,0x235968);
    for(let k=0;k<18;k++)B(t+1.28*sin(k*tau/18),h+.88,b+1.28*cos(k*tau/18),.438,.24,.33,stone,k*tau/18);
    for(let f of [-1,1])B(t+1.37*f,h+1.55,b,.19,3.1,.21,wood);
    rod(t-1.73,h+2.67,b,t+1.73,h+2.67,b,.18,oak);rod(t,h+1,b,t,h+2.66,b,.046,bronze);
    D(t,h+1.42,b,.33,.57,wood);metal(t,h+1.58,b,.359,.075);
    roofAt(t,h+3.18,b,4.17,2.17,.94);imp(t,b,2.9,2.9);shadeAt(t,b,5);
   }else{
   D(a,h+.61,b,1.19,.19,oak);D(a,h+.33,b,.25,.66,wood);
   for(let i=0;i<5;i++){
    const t=i*tau/5;
    D(a+1.56*cos(t),h+.26,b+1.56*sin(t),.32,.52,wood);
    D(a+.7*cos(t),h+.83,b+.7*sin(t),.14,.21,cream)
   }
   instance(leaf,a,h+.94,b,.32,.35,.34,jadeTile);imp(a,b,2.6,2.6);}
   bedside(a,123.66,2.37,s>0?0xef9986:0xf4ab25);
   pineBent(u+s*2.72,135.8,1.09,-s,s<0);leafLitter(a,131,4.6,150);
   const l=124.98;
   for(let f of [-1,1])B(a+f*2.23,h+1.69,l,.102,3.39,.103,oak);
   rod(a-2.26,h+3.25,l,a+2.26,h+3.25,l,.074,wood);
   for(let i=-1;i<=1;i++){
    const c=[0x538381,0xd3c69d,0x7a5458][i+1],t=a+i*1.26;
    B(t,h+2.54,l,.81,1.49,.09,c);
    B(t,h+2.89,l,1.17,.54,.095,c);B(t,h+2.49,l+.066,.82,.109,.04,wood)
   }
  }
  arch(193,119.22,7.65,'弟子居');
  for(let x of [190.11,195.89])lamp(x,121.82,.76)
 }
 function throne(){
  const y=stand(240,48);
  hall(240,46,36,15,'',2);
  for(let s of [-1,1]){
   const u=240+15.81*s;
   hall(u,48,9,10,'',1);
   drape(240+6.05*s,y+5.85,54.46,1.56,s);
   for(let j=0;j<3;j++){
    const x=240+s*(4.68+j*3.56);
    column(x,y+.15,53.42,6.27,.41);
    metal(x,y+.61,53.42,.86,.18);
    fireLamp(x,y+4.06,54.15,.99)
   }
   const a=240+s*9.03;
   for(let j=0;j<3;j++)B(a,y+.19+j*.33,56.1,3.07-j*.39,.36,2.88-j*.34,j===1?bronze:pass);
   stoneTotem(a,y+.88,56.1,4.81,2);
   for(let j=0;j<3;j++)metal(a,y+1.46+j*1.19,56.1,.91-.12*j,.16);
   instance(dust,a,y+6.11,56.1,.56,1.29,.56,gold);imp(a,56.1,3,3);
   pineBent(a+s*5.89,57,1.47,-s,s<0);leafLitter(a,57,5,210);
   brazier(240+s*6.24,57.56,1.14);
   for(let j=0;j<3;j++){
    const v=59.28+j*2.24;
    lamp(240+s*8.68,v,.85);garden(240+s*9.6,v,.83)
   }
   for(let j=0;j<5;j++){
    let v=58.24+j*1.26;
    const x=240+3.6*s;B(x,stand(x,v)+.064,v,.091,.095,1.11,bronze)
   }
  }
  B(240,y+2.82,52.87,8.21,5.61,1.68,wood);
  for(let s of [-1,1]){
   const x=240+s*1.96;
   B(x,y+2.73,53.79,3.74,5.18,.26,red);
   for(let i=0;i<6;i++)for(let j=0;j<7;j++)instance(leaf,x+(i-2.5)*.607,y+.66+j*.648,54,.086,.094,.108,gold);
   instance(new T.TorusGeometry(.47,.084,8,26),240+s*.72,y+2.18,54.24,1,1,1,gold);
   talisman(240+s*.72,y+2.72,54.21,1.29)
  }
  imp(240,53.13,8.43,1.64);
  roofAt(240,y+6.66,51.86,16.8,7.59,2.87,true);
  plaque(240,y+5.44,55.75,'青岚大殿',5.58,1.49);
  for(let i=0;i<3;i++){
   const h=y+.093+i*.138;
   B(240,h,54.8,9.16-i*.5,.14,2.13-i*.58,stone);top(240,54.8,9.16-i*.5,2.13-i*.58,h+.07)
  }
  for(let j=0;j<15;j++){
   let z=58+(j+.5)*.4,h=stand(240,z);
   B(240,h+.029,z,4.63,.056,.399,0x7e211d);
   for(let s of [-1,1])B(240+s*2.12,h+.067,z,.104,.035,.398,bronze)
  }
 }
 bookTower();pharmacy();forge();beasts();homes();throne();rand=state
}

const inside=(x,z)=>x>165&&x<315&&z>30&&z<150;
function ok(x,z){
 if(P.rough(x,z)<1.1)return false;
 if(wet(x,z)<.42&&!bridgeAt(x,z,.57))return false;
 if(P.rocks.some(([a,b,w,d])=>((x-a)/(w+.21))**2+((z-b)/(d+.21))**2<1))return false;
 if(broken!==15&&x>164.68&&x<315.32&&z>29.68&&z<150.32)return false;
 if(blocks.some(([a,b,w,h])=>abs(x-a)<w&&abs(z-b)<h))return false;
 return layout.events.every((e,i)=>(dispel&(1<<i))||hypot(e.x-x,e.z-z)>=e.r+.25)
}
function freePoint(x,z){
 if(ok(x,z))return [x,z];
 for(let d=.5;d<88;d+=.55)for(let i=0;i<36;i++){
  const u=x+sin(i*tau/36)*d,v=z+cos(i*tau/36)*d;
  if(ok(u,v))return [u,v]
 }
 return [240,448]
}

const atlas=document.createElement('canvas');atlas.width=atlas.height=960;
function paintMap(){
 const g=atlas.getContext('2d');g.setTransform(2,0,0,2,0,0);g.fillStyle='#122c2b';g.fillRect(0,0,480,480);
 const poly=(a,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let [x,z] of a)g.lineTo(x,z);g.stroke()};
 const dot=(x,z,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,z,r,0,tau);g.fill()};
 const label=(t,x,z,size=9,c='#fbedbf')=>{g.font='bold '+size+'px Microsoft YaHei';g.textAlign='center';g.strokeStyle='#0c2324';g.lineWidth=3;g.strokeText(t,x,z);g.fillStyle=c;g.fillText(t,x,z)};
 for(let z=0;z<480;z+=2)for(let x=0;x<480;x+=2){
  if(P.rough(x,z)<0)continue;
  g.fillStyle=wet(x,z)<0?'#348585':land(x,z)>15?'#476559':'#3c5747';g.fillRect(x,z,2,2)
 }
 for(const [x,z,w,h] of P.rocks){g.fillStyle='#243b39';g.beginPath();g.ellipse(x,z,w,h,0,0,tau);g.fill()}
 for(const path of P.trails)poly(path,'#cbb6847a',3);
 for(const b of P.bridges){let x=P.river(b);poly([[x-19,b],[x+19,b]],'#d1b883',7)}
 g.fillStyle='#203a35';g.fillRect(165,30,150,120);g.strokeStyle=broken===15?'#91b399':'#ffce7b';g.lineWidth=2;g.strokeRect(165,30,150,120);
 for(const p of P.places){g.fillStyle='#898467';g.fillRect(p.x-p.w*.5,p.z-p.d*.5,p.w,p.d)}
 label('青 岚 宗',240,95,14);label('南麓',240,466);
 for(let i=0;i<4;i++){
  let p=P.vertices[i];dot(p.x,p.z,7,broken&(1<<i)?'#82a294':'#ffb453');label(p.name,p.x,p.z+(i<2?-12:19))
 }
 for(const e of layout.events){
  dot(e.x,e.z,e.r,dispel&(1<<e.i)?'#285353':e.i===4?'#c88e46':'#3a937d');label(P.kinds[e.kind].name,e.x,e.z+3,10)
 }
 dot(240,448,5,'#c6f2c1');label('古柱原',236,282,10);label('灵河',364,253);

}
// Inside the editor scene closure. Keep its collision, terrain and event coordinates in metres.
let built=false,positions=[],travelY=0;
const sky=scene.children.find(o=>o.isHemisphereLight);
const initialSky=[sky.color.clone(),sky.groundColor.clone(),sky.intensity,sun.color.clone(),sun.intensity,rim.intensity];
const lights=()=>localLamps.forEach(l=>l.visible=world.visible);
world.visible=false;lights();scene.add(world);
function open(value){
 if(!built){
  landscape();cataract();temple();lightStudy();arrays();wilderness();flush(world);
  [0,1,2,3].forEach(mandala);staticFloors=floors.length;
  // The live garrison replaces each preview stand-in with an attackable rig at the same position.
  positions=staff.map(m=>({id:m.id,...pos(m.group.position)}));
  staff.length=0;cast.clear();built=true
 }else{
  sun.color.setHex(0xffdfb1);sun.intensity=2;rim.intensity=.76;
  sky.intensity=1.13;sky.color.setHex(0xc5e3ff);sky.groundColor.setHex(0x897d81)
 }
 redeal(value);world.visible=true;lights();travelY=stand(P.spawn.x,P.spawn.z);paintMap();
 return positions
}
function close(){
 world.visible=false;lights();
 const [c,g,i,s,j,k]=initialSky;sky.color.copy(c);sky.groundColor.copy(g);sky.intensity=i;sun.color.copy(s);sun.intensity=j;rim.intensity=k
}
function breakSeal(e){
 if(e.eye)broken|=1<<e.i;else dispel|=1<<e.i;
 syncMagic();paintMap()
}
function slide(o,x,z){
 const n=Math.ceil(max(abs(x-o.x),abs(z-o.z))/.25)||1,dx=(x-o.x)/n,dz=(z-o.z)/n;
 for(let i=0;i<n;i++){
  if(dx&&ok(o.x+dx,o.z))o.x+=dx;
  if(dz&&ok(o.x,o.z+dz))o.z+=dz
 }
}
function follow(dt){
 camera(dt);
 feet.value=player.group.position.y;
 travelY=lerp(travelY,feet.value,1-Math.exp(-17*dt));
 cam.position.y+=travelY;cam.updateMatrixWorld();
 sun.position.y+=travelY;sun.target.position.y+=travelY;sun.target.updateMatrixWorld();
 flows.value=time;scene.fog.density=.0031;illuminate();frameMasks();runMagic(dt)
}
function renderFight(dt){
 if(overview)return;
 follow(dt);
 // FX use local heights. Add terrain height just for rendering so simulation never accumulates it.
 const lifted=[];
 for(const m of fx.children){
  if(m.userData.grounded)continue;
  const v=m.position;
  if(!v.x&&!v.z)continue;
  lifted.push(v,v.y);v.y+=stand(v.x,v.z)
 }
 if(player.sword)swordFX.draw();
 render.render(scene,cam);
 for(let i=0;i<lifted.length;i+=2)lifted[i].y=lifted[i+1]
}
function cursor(ray){
 let y=stand(player.x,player.z),v=vec(0,0,0);
 for(let i=0;i<4;i++){ray.at((y-ray.origin.y)/ray.direction.y,v);y=stand(v.x,v.z)}
 return pos(v)
}
return {materials,open,close,slide,stand,follow,ok,freePoint,inside,renderFight,cursor,breakSeal,atlas,P,
 get layout(){return layout},get broken(){return broken}}

})();
// The same inventory, probability and pair rules as 角色设计/筑基抽卡设计/pool.js.
const cardSchools={5:'sweep',8:'fleet',11:'fleet',12:'edict',14:'circle',15:'circle',16:'blink'};
const cardHints=[
 '所有攻击与伤害术法共用角色攻击力。','所有攻击共享会心率，会心造成双倍伤害。','加快手剑、巡击和主阵脉冲。','缩短瞬身、剑令、阵法与术法的冷却。','扩大挥剑、穿刺、剑令、阵法和术法范围。',
 '每第三挥，在基础追斩外再追加。与复刺组成并锋。','延长主阵、土墙、风行与回春。','提高气血上限，同时补足新增气血。','额外飞剑参与巡击、剑令与并锋。','提高跑图与踏阵时的移动速度。',
 '提高回春、治疗阵和补给的恢复量。','每柄飞剑穿敌后追加刺击。与追斩组成并锋。','纵横每击 +8，贯星追加穿刺，回澜与剑灵旋身增加环绕圈数。','扩大吸取灵砂的距离。','每三次主脉冲额外触发，附加脉冲不累计。','开阵后再刷新可踏的阵眼，踏点恢复气血。','瞬身抵达后追加周身斩击。','延长受击后的保护时间。','瞬身路径斩、贯星与术法可重演，纵横、回澜和旋身触发时伤害翻倍。'
];
const gradeCount=b=>Deck.levels[b.tier][0].length;
function gradeBrief(b){
 const top=gradeCount(b);
 return b.realm+' · '+Deck.grades[top-1]+' 档封顶 · 角色伤害最高 +'+Deck.defs[0][4][top-1]+'%'
}
function inBook(b,i){return !!(b.tier||b.i>=4||!cardSchools[i]||b.lines.includes(cardSchools[i]))}
const auxCards=[7,9,10,13,17];
const fVal=(p,i)=>p.fnd?.deck.a[i]||0;
const reach=p=>1+fVal(p,4)/100, tempo=p=>1+fVal(p,2)/100, lengthen=p=>1+fVal(p,6)/100;
const repeatCast=p=>p.fnd&&random()<min(.5,fVal(p,18)/100);
const pairsFor=p=>Deck.pairCount(p.fnd.deck.a,p.fnd.link);
function restrictDraw(s,allowed){
 for(let i=0;i<s.w.length;i++)if(!allowed(i)){s.sum-=s.w[i];s.w[i]=0}
}
function foundationInit(p,value){
 const s=p.sword,b=s.scroll,deck=Deck.fresh(value,b.tier);
 restrictDraw(deck,i=>inBook(b,i));
 const gear=mountainGear();
 p.fnd={deck,link:gear.art==='pair',permit:gear.art==='counter'&&swordLibrary().points>=240,
  counter:0,items:{ruin:0,sword:0},wards:[],reserves:[],taken:0,active:null,tracked:0};
 if(b.id===5){s.pages.fleet.add(4);s.stars=4}
 if(b.id===6)s.pages.circle.add(4);
 p.power=Deck.coeff.hand*100;
 p.second=p.book.edict>=3;
 p.need=sandNeed(1);
}
function foundationHit(p,d){
 const crit=random()<(10+min(70,fVal(p,1)))/100;
 return {damage:d*Deck.power(p.fnd.deck.a)/100*(crit?2:1),crit}
}
function estimateText(p){
 const f=p.fnd,k=Deck.score(f.deck.a,f.link)/Deck.D;
 return '单体推演 '+k.toFixed(2)+' 倍'+(k>=12?' · 极境':k>=6?' · 破境':'')
}
function foundationSummary(p){
 const f=p.fnd,s=f.deck;
 return p.sword.scroll.realm+'主修 '+min(s.cards.length,20)+'/20　·　攻击力 '+Deck.power(s.a)+'　·　飞剑 '+(1+s.a[8])+'　·　'+
 (f.link?'并锋 '+pairsFor(p)+' 对':'越阶破阵')+'　·　'+diagramLabel(p)+(f.counter?' · '+['','筑基反制','结丹反制'][f.counter]:'')
}
function foundationPause(p){
 const s=p.fnd.deck;
 return '《'+p.sword.scroll.title+'》　'+foundationSummary(p)+'\n'+diagramRoute(p)+'\n'+
 s.a.map((v,i)=>v?Deck.defs[i][0]+' +'+ +v.toFixed(2)+Deck.defs[i][5]:'').filter(Boolean).join('　')+
 '\n'+estimateText(p)+'　·　1 倍为 500 秒伤，按平斩、纵横、瞬身和周天剑阵持续命中估算，不含专修招式。\n左键挥剑 · 右键剑令 · 空格朝鼠标瞬身（基础上限 12.6 米） · E 布阵踏四眼 · Q / R 术法 · Tab 看图'+
 '\n追猎 00:45 / 02:00 / 03:15　·　活到 05:00 带回收获'
}
function foundationLevel(p){
 const s=p.fnd.deck,n=s.cards.length,aux=n>=Deck.targets.picks;
 if(n===Deck.targets.picks)restrictDraw(s,i=>auxCards.includes(i));
 choices=Deck.draw(s);
 present('level','灵砂凝聚　 /　 等级 '+p.level,aux?'辅修 · 固本':p.sword.scroll.realm+' · 选一项强化',foundationSummary(p)+'　·　'+estimateText(p)+'\n'+(aux?'主修已满，仅可选择生存与机动强化':'按 1、2、3 领悟　·　'+Deck.grades[gradeCount(p.sword.scroll)-1]+' 档封顶　·　同名叠加，选中后更少见'));
 $('options').classList.add('swordChoices','foundationChoices');
 choices.forEach((c,k)=>{
  const [i,j]=c,[name,line,tier,,values,unit]=Deck.defs[i];
  const b=button('',()=>choose(k),$('options'));
  const plus=Deck.gain(s,i,j),amount=s.a[i]+plus;
  const limit=amount>=Deck.cap(i)?' · 满':'';
  const up=(i===14||i===15)&&diagramRank(p)<4?diagramChoice(p.book,diagramRank(p)+1):null;
  const suffix=(up?diagramRanks[diagramRank(p)]+' 阶 · '+up[0]+(diagramRank(p)===3?' · 判定破阵':''):line)+'　累计 '+ +s.a[i].toFixed(2)+' → '+ +amount.toFixed(2)+unit+limit;
  b.dataset.quality=tier;
  b.innerHTML='<small>0'+(k+1)+'　/　'+Deck.labels[tier]+'　·　'+Deck.grades[j]+' 档'+(plus<values[j]?' · 部分生效':'')+'</small><h3>'+name+' <strong>+'+plus+unit+'</strong></h3><span>'+(up?cardHints[i]+' '+up[1]:cardHints[i])+'</span><em>'+suffix+'</em>'
 });
 snd('Dial',.49)
}
function foundationChoose(p,c){
 const f=p.fnd,s=f.deck,[i,j]=c;
 const gain=Deck.gain(s,i,j);Deck.take(s,c);
 if(i===15&&p.sword.field)p.sword.field.refresh+=gain;
 if(i===7){p.max+=gain;p.hp+=gain}
 p.speed=roster.ling[3]*(1+s.a[9]/100);p.gap=.54/tempo(p);
 if((i===14||i===15)&&Deck.arrayCards(s)<=3){
  const stage=diagramRank(p),name=diagramLabel(p)+' · '+diagramChoice(p.book,stage)[0];
  if(stage<4)message(name,2.5);
  else{
  const roll=Deck.lastStage(s.seed);
  f.counter=roll<.1&&f.permit?2:roll<.5?1:0;
  message(name+[' · 主阵圆满',' · 悟得筑基破阵',' · 悟得结丹破阵'][f.counter],3)
  }
 }
 $('options').classList.remove('foundationChoices');
 p.guard=max(.54,p.guard);snd('Guard',.32);choices=[];resume()
}
// Shadow sweeps have independent critical rolls. Their waves do not dispatch hand-attack hooks.
function wardInArc(e,o,a,inner,outer,arc){
 // A shield is one circle, even when the same swing touches both sides.
 const d=dist(o,e),delta=abs(atan2(sin(swordAngle(o,e)-a),cos(swordAngle(o,e)-a)));
 if(delta<=arc/2)return d<=outer+e.r&&d+e.r>=inner;
 const edge=a+Math.sign(sin(swordAngle(o,e)-a))*arc/2;
 return segmentDistance(e,offsetXZ(o,edge,inner),offsetXZ(o,edge,outer))<=e.r
}
function parallelCuts(p,o,a,r,arc){
 const pairs=pairsFor(p),extra=fVal(p,5);
 if(p.sword.swings%3===0)for(let j=0;j<=extra;j++)later(.5+j*.09,()=>sweep(o,a,0,r,arc,Deck.coeff.hand*70));
 if(!pairs)return;
 for(let back=0;back<2;back++)for(let i=0;i<pairs;i++){
  later(.04+back*.17+i*.012,()=>{
   for(const e of alive){
    const d=dist(e,o);
    if(e.hp>0&&d<=r+e.r&&(e.ward?wardInArc(e,o,a,0,r,arc):((e.x-o.x)*cos(a)+(e.z-o.z)*sin(a)>=d*cos(arc/2)-e.r)))harm(e,Deck.coeff.shadow*100,'pair',a+back*PI)
   }
   const v=offsetXZ(o,a+arc*((i+.5)/pairs-.5),r);
   swordFX.beam(back?v:o,back?o:v,back?gilt:jade,.115,'pair',i,pairs)
  })
 }
}
// Rebuild only when a range upgrade changes the footprint on the actual mountain.
function fitFoundationField(f){
 if(f.fitted===f.radius)return;
 f.fitted=f.radius;
 for(const m of [f.ring,f.disc]){
  if(m.userData.own)m.geometry.dispose();
  const rim=m===f.ring;
  const geo=m.geometry=new T.RingGeometry(rim?f.radius-.22:.02,f.radius,96,rim?1:14).rotateX(-PI/2);
  m.userData.own=true;m.scale.setScalar(1);m.position.y=rim?.13:.09;
  const v=geo.attributes.position;
  for(let i=0;i<v.count;i++)v.setY(i,mountain.stand(f.x+v.getX(i),f.z+v.getZ(i)));
  geo.computeBoundingSphere()
 }
}
function counterChoice(p){
 const f=p.fnd;
 if(!f.counter||p.wave>0||p.sword.field?.door)return false;
 const target=f.wards.filter(e=>e.hp>0&&dist(p,e)<e.r+7&&e.rank<=f.counter).sort((a,b)=>dist(p,a)-a.r-dist(p,b)+b.r)[0];
 if(!target)return false;
 present('pause','阵修末式　 /　 '+target.title,'选择阵法','破阵阵图专破护盾，踏亮四眼即生效。与主阵共用本次布阵机会。');
 button(target.eye?'破阵阵图 · 破宗门四眼':'破阵阵图 · 破除护盾',()=>{resume();arrayCast(p,target)},$('buttons'),'go');
 button(formations[p.book.array][0],()=>{resume();arrayCast(p)},$('buttons'));
 button('取消',resume,$('buttons'));return true
}
function counterFinish(p,f){
 const t=f.counter;
 for(const w of p.fnd.wards)if(w.hp>0&&(t.eye?w.eye:w===t))shatter(w);
 removeSwordMesh(f.m);p.sword.field=null;snd('Collapse',.56);message(t.eye?'四眼尽破 · 山门已开':'反制成功 · 护盾已解')
}







// Regular wave entries. Reserve the original direction before looking for another
// stretch of open ground. Only the player's side of a rim is a valid touchdown.
function cangwuRim(x,z){
 if(mountain.P.rough(x,z)<1.1)return {kind:'edge',height:8.3};
 for(const [cx,cz,rx,rz,k] of mountain.P.rocks){
  if(((x-cx)/(rx+.21))**2+((z-cz)/(rz+.21))**2<=1)return {kind:'rock',height:2.6+3.7*k}
 }
 if(z>=29.3&&z<=150.7&&x>=164.3&&x<=315.7){
  const side=x<166||x>314;
  if(side&&z>103&&z<109&&mountain.broken===15)return;
  const gate=abs(x-240)<16&&z>149;
  if(gate&&mountain.broken===15&&abs(x-240)<3.5)return;
  if(side||z<31||z>149)return {kind:'wall',height:gate?8.65:!side&&abs(abs(x-240)-35)<5?5.8:3.65}
 }
}
function waveEntry(p,angle,r){
 const h=(boss?10.8:9.2)*zoom,w=h*innerWidth/innerHeight,here=mountain.stand(p.x,p.z);
 const visible=(x,z)=>abs(x-p.x)<w+1.45&&abs((z-p.z)*.828-(mountain.stand(x,z)-here)*.561)<h+1.85;
 const incoming=p.fnd.arrivals;
 const clear=(x,z)=>mountain.ok(x,z)&&mountain.ok(x+.5,z)&&mountain.ok(x-.5,z)&&mountain.ok(x,z+.5)&&mountain.ok(x,z-.5);
 for(let i=0;i<20;i++){
  const a=angle+i*2.39996,dx=cos(a),dz=sin(a);
  const stop=min(56,hypot(w,h*1.28)+13);
  for(let s=.4;s<=stop;s+=.49){
   const x=p.x+s*dx,z=p.z+s*dz;
   if(s>=r&&!visible(x,z)&&mountain.ok(x,z))return {x,z};
   const rim=cangwuRim(x,z);
   if(!rim)continue;
   if(s>12.5)break;
   // Shift the landing along a ledge if the player is directly below the takeoff.
   const shift=(s<6?5.4:1.7)*(random()<.5?1:-1);
   for(const offset of [shift,-shift,0,shift*1.5,-shift*1.5]){
    let lx=x-dz*offset,lz=z+dx*offset;
    // Find the local silhouette again after shifting along a curved mountain.
    let edge;
    for(let u=-4.4;u<=4.5;u+=.36){
     const ax=lx+dx*u,az=lz+dz*u,b=cangwuRim(ax,az);
     if(b?.kind===rim.kind&&!cangwuRim(ax-dx*.4,az-dz*.4)){edge={x:ax,z:az,...b};break}
    }
    if(!edge)continue;
    const roof=edge.kind==='wall'&&edge.height>7;
    const back=roof?7.1:edge.height>7?4.1:2.75;
    const bx=edge.x+back*dx,bz=edge.z+back*dz;
    if(!cangwuRim(edge.x+dx*.88,edge.z+dz*.88)&&edge.kind!=='wall')continue;
    for(let gap of [2.38,3.24,4.15]){
     const tx=edge.x-gap*dx,tz=edge.z-gap*dz;
     if(!clear(tx,tz)||hypot(tx-p.x,tz-p.z)<3.85||
        incoming.some(v=>hypot(v.x-tx,v.z-tz)<1.65))continue;
     let open=true;
     for(let j=1;j<10;j++)if(!mountain.ok(lerp(tx,p.x,j*.1),lerp(tz,p.z,j*.1))){open=false;break}
     if(!open)continue;
     const y=mountain.stand(tx,tz),crest=mountain.stand(edge.x,edge.z)+edge.height;
     const launch=mountain.stand(bx,bz)+(edge.kind==='wall'?0:edge.height*.64);
     const k=(back-(roof?3.6:0))/(back+gap),rise=max(2.7,(crest+1.24-lerp(launch,y,k))/(4*k*(1-k)));
     return {x:tx,z:tz,y,bx,bz,launch,rise,kind:edge.kind,flight:clamp(sqrt(rise)*.39,.76,1.32)}
    }
   }
   break
  }
 }
 // Last resort for narrow map corners. Never materialize a wave in view.
 for(let j=0;j<48;j++){
  const a=angle+j*.67,d=max(h*1.43+4,r)+j*.46,x=p.x+d*cos(a),z=p.z+d*sin(a);
  if(mountain.ok(x,z)&&!visible(x,z)&&mountain.inside(x,z)===mountain.inside(p.x,p.z))return {x,z}
 }
}
function approachEnemy(id,r,angle=random()*tau){
 const p=player,spot=waveEntry(p,angle,r);
 if(!spot)return;
 const {x,z}=spot;
 if(!spot.kind){
  const a=makeEnemy(id,x,z);a.group.position.y=mountain.stand(x,z);return a
 }
 const pending=p.fnd.arrivals;
 const e=makeEnemy(id,x,z,false,foes[id],pending);
 return queueLanding(e,spot,pending)
}
function queueLanding(e,spot,pending){
 if(!pending.includes(e))pending.push(e);
 const {x,z}=spot;
 Object.assign(e,{x,z,charge:0,hit:0,attack:0,launch:null});
 const marker=mesh(halo,plain(0xffb678,.58),cast,x,spot.y+.108,z);
 const foot=blob(cast,2.1);foot.position.set(x,spot.y+.079,z);
 Object.assign(e,{jump:spot,marker,foot,elapsed:0});
 e.group.children.find(m=>m.material===smudge).visible=false;
 e.group.position.set(spot.bx,spot.launch,spot.bz);
 e.dir=atan2(z-spot.bz,x-spot.bx);e.group.rotation.y=-e.dir;
 e.group.visible=false;
 return e
}
function arriveStep(dt,p){
 const queue=p.fnd.arrivals;
 for(let i=queue.length-1;i>=0;i--){
  const e=queue[i],j=e.jump;
  e.elapsed+=dt;
  const t=clamp((e.elapsed-.115)/j.flight),landed=e.elapsed>=j.flight+.115;
  const h=lerp(j.launch,j.y,t)+4*j.rise*t*(1-t)-2.15*(1-clamp(t*5))**2;
  e.group.visible=t>.005;
  e.group.position.set(lerp(j.bx,j.x,t),h,lerp(j.bz,j.z,t));
  const spin=e.spec.role==='wing'?.28:e.spec.role==='bug'?.38:.58;
  e.model.rotation.z=spin*sin(2*PI*t);
  e.model.scale.y=e.spec.scale*(1-.18*(1-clamp(t*5))-.17*clamp((t-.92)*12.5));
  e.animate(t<.86?'dash':'run',dt,t<.86?.28/j.flight:1.12);
  e.marker.scale.setScalar(1.27-.65*t);e.marker.material.opacity=.34+.34*t;
  e.foot.scale.set(1.1+t,1,.7+t*.68);
  if(!landed)continue;
  e.group.position.set(j.x,j.y,j.z);e.model.rotation.z=0;
  e.group.children.find(m=>m.material===smudge).visible=true;
  disposeMesh(e.marker);e.foot.removeFromParent();
  delete e.marker;delete e.foot;delete e.jump;
  e.landedAt=time;queue.splice(i,1);alive.push(e);
  sparks(j.x,j.z,0xefbd79,5,.52);
  effect(halo,0xe6b268,j.x,.112,j.z,.24,.28,1.22,.68,false);
  snd('ImpactHeavy',.24,e.id==='rhino'?.78:1.14,(e.x-p.x)/16,.08)
 }
}

// Cangwu expedition. Only the hero, books and permanent training are shared with Windplain.
const huntTimes=[45,120,195],gearKey='gc.web.guichao.cangwu.ling.v1';
let mountainStore;
function mountainGear(){
 if(mountainStore)return mountainStore;
 let v;
 try{v=JSON.parse(localStorage.getItem(gearKey))}catch{canSave=false}
 const count=k=>Number.isSafeInteger(v?.[k])?clamp(v[k],0,1e8):0;
 return mountainStore={art:v?.art==='counter'&&swordLibrary().points>=240?'counter':'pair',ruin:count('ruin'),sword:count('sword')}
}
function keepGear(){
 try{localStorage.setItem(gearKey,JSON.stringify(mountainGear()))}catch{canSave=false}
}
function showExpedition(){
 const ling=hero==='ling';
 $('mountGear').hidden=$('windStart').hidden=!ling;
 $('start').textContent=ling?scrolls[swordLibrary().id].realm+'出战　↗':'出战　↗';
 $('landTitle').textContent=ling?'苍 梧 山 境':'风 灯 原';
 $('landIntro').innerHTML=ling?'南麓出发，寻灵泉、遗迹与剑冢。<br>撑过五分钟带回收获，亦可北上挑战青岚宗。':'潮水退去，旧驿道重新露出。<br>收集灵砂，沿四方地标游走，击破三位潮主。';
 if(!ling){
  $('landTitle').textContent='苍 梧 山 境';$('start').textContent='苍梧出战　↗';
  $('windStart').hidden=false;
  $('landIntro').innerHTML='南麓出发，寻灵泉、遗迹与剑冢。<br>每局重排试炼，北上可挑战青岚宗。';return
 }
 const g=mountainGear(),v=swordLibrary(),b=scrolls[v.id],full=b.tier||b.i>=4;
 $('art').value=g.art;$('art').options[1].disabled=v.points<240;
 $('art').options[1].textContent='越阶破阵'+(v.points<240?' · 研究 240':'');
 $('art').onchange=()=>{g.art=$('art').value;keepGear();showExpedition()};
 $('expHint').textContent=gradeBrief(b)+'　·　'+(full?'六系全开':b.lines.map(lineTitle).join('、'))+'　·　'+(g.art==='pair'?(full||b.lines.includes('sweep')&&b.lines.includes('fleet')?'追斩与复刺触发并锋':'并锋需兼修挥剑与御剑'):'三张阵修可悟结丹反制');
 $('relics').textContent='残篇 '+g.ruin+'　残剑 '+g.sword
}
function startExpedition(p){
 const fixedSeed=new URLSearchParams(location.hash.slice(1)).get('seed');
 const value=/^\d{1,9}$/.test(fixedSeed)?Number(fixedSeed):100000+floor(Math.random()*900000);
 world.visible=false;document.body.classList.add('expedition');
 const positions=mountain.open(value);
 Object.assign(p,mountain.P.spawn,{dir:-PI/2});
 p.group.position.set(p.x,mountain.stand(p.x,p.z),p.z);
 if(p.sword)foundationInit(p,value);
 else p.fnd={deck:Deck.fresh(value),counter:0,items:{ruin:0,sword:0},wards:[],taken:0,tracked:0};
 p.fnd.arrivals=[];
 const f=p.fnd;f.reserves=positions.map(g=>({...g}));
 const ward=(v,eye,i)=>{
  const rank=eye||i===4?2:1,hp=Deck.D*(rank===2?100:20);
  const w={...v,ward:true,eye,i,hp,max:hp,rank,r:eye?1.55:v.r,boss:true,id:'ward',
   title:eye?v.name+'阵眼':v.realm+' · '+mountain.P.kinds[v.kind].name};
  f.wards.push(w);alive.push(w)
 };
 mountain.layout.events.forEach((v,i)=>ward(v,false,i));
 mountain.P.vertices.forEach((v,i)=>ward(v,true,i));
 for(let i=0;i<8;i++){
  approachEnemy(i%3===0?'spider':'wolf',7.4+random()*3,i*PI/4+.38)
 }
 $('readout').hidden=false;$('pathHud').hidden=false;
 trackTarget(0);
}
function mountainSpawn(r,a=random()*tau){
 for(let i=0;i<25;i++){
  const q=offsetXZ(player,a+i*2.4,r*(i<14?1:.65));
  if(mountain.ok(q.x,q.z)&&(mountain.broken===15||!mountain.inside(q.x,q.z)))return q
 }
 const [x,z]=mountain.freePoint(player.x+r*cos(a),player.z+r*sin(a));return {x,z}
}
function shatter(e){
 if(e.broken)return;
 e.hp=0;e.broken=true;mountain.breakSeal(e);
 const note=e.eye?(mountain.broken===15?'山门已开 · 掌门仍在北殿':'已击破 · 余 '+player.fnd.wards.filter(v=>v.eye&&v.hp>0).length+' 眼'):'进入中心收取';
 message(e.title+'　·　'+note,2.7);snd('Collapse',.65);shake=.2;ripple(e.x,e.z,gilt,e.r,1)
}
function collectEvent(p,e){
 const f=p.fnd,high=e.rank===2;e.collected=true;f.taken++;
 let reward;
 if(e.kind==='spring'){
  const levels=high?4+floor(random()*3):2+floor(random()*2);
  for(let i=0;i<levels;i++)p.xp+=sandNeed(p.level+i);
  reward='灵砂 +'+levels+' 级'
 }else{
  const n=high?4:1;f.items[e.kind]+=n;reward=(e.kind==='ruin'?'心法残篇':'残剑')+' +'+n
 }
 snd('Pearl',.8);message(e.title+'　·　'+reward,3);ripple(e.x,e.z,jade,7);
 if(e===f.wards[f.tracked])trackTarget(f.wards.findIndex(w=>!w.eye&&!w.collected))
}
const sandNeed=l=>5+floor(.36*(l-1)**2);
const garrisonStats={
 guard:[700,2.85,.58,24],scout:[530,2.4,.52,30],herbalist:[940,2.35,.56,37],
 twin:[1300,3.65,.58,36],captain:[4400,2.7,.83,55],chief:[105000,2.6,1.05,72]
};
function deployGuard(g){
 const interior=mountain.inside(g.x,g.z),elite=interior&&g.z===137;
 const stats=(elite?[4200,3,.72,55]:garrisonStats[g.id]).slice();
 const [x,z]=mountain.freePoint(g.x,g.z);
 const a=makeEnemy(g.id,x,z,false,stats);
 a.max=a.hp=stats[0];a.station={x,z};a.boss=['chief','captain'].includes(g.id)||elite;
 a.title=({chief:'青岚掌门',captain:interior?'结丹护法':'镇石力士',twin:'快剑弟子',guard:elite?'结丹门卫':'剑卫',scout:'弩手',herbalist:'术士'})[g.id];
 a.spec={...a.spec,title:a.title};a.cd=.75+random()*.6;
 a.group.position.y=mountain.stand(x,z);
 const ring=mesh(halo,plain(a.boss?0xffb057:0xf76447),a.group,0,.09,0);ring.scale.setScalar(a.r*1.3)
}
function stationAction(e,target,d,dir,casting,dt){
 e.moved=false;
 if(casting)return;
 const t=e.station,home=dist(e,t),retreat=home>15||dist(t,target)>22;
 const chief=e.id==='chief',ranged=['herbalist','scout'].includes(e.id);
 if(retreat&&home<.3)return;
 if(!retreat&&e.cd<=0&&d<=(ranged?18:chief?13:e.id==='twin'?6:4)){
  const x=e.x,z=e.z;
  e.phase++;e.attack=.58;e.cd=ranged?2.6:chief?1.52:e.boss?1.68:1.43;
  if(e.id==='herbalist')warning(e,target.x,target.z,3.1,.86,e.damage);
  else if(chief){
   for(let j=-2;j<=2;j++){const a=dir+j*.25;warning(e,x+cos(a)*6,z+sin(a)*6,.86,.65,e.damage,0,a,12)}
  }else if(e.id==='captain')warning(e,x+cos(dir)*2,z+sin(dir)*2,3.18,.78,e.damage);
  else {
   const l=ranged?21:e.id==='twin'?6:4.4;
   warning(e,x+cos(dir)*l/2,z+sin(dir)*l/2,ranged?.72:1.09,ranged?.75:.43,e.damage,0,dir,l,e.id==='twin')
  }
  return
 }
 if(retreat||d>(ranged?9:chief?5:1.25)){
  const a=retreat?swordAngle(e,t):dir,v=dt*e.spd*(player.sword?swordSpeed(player,e):1);
  e.x+=cos(a)*v;e.z+=sin(a)*v;e.moved=true;e.dir=a
 }
}
function mountainKill(e){
 if(e.id==='chief'){
  player.fnd.master=true;player.fnd.items.ruin+=10;player.fnd.items.sword+=10;
  message('青岚掌门已败 · 心法残篇与残剑各十份',3);snd('JianPerfect0',.76)
 }
}
function mountainCycle(dt,p){
 arriveStep(dt,p);
 const f=p.fnd;
 if(next<3&&time>=huntTimes[next]){
  const o=mountainSpawn(10),id=gates[next][0];
  const a=makeEnemy(id,o.x,o.z,true);a.max=a.hp=[1300,3400,6300][next++];a.spd=3.6;
  message('追猎 '+next+'/3　·　'+a.spec.title,2.6)
 }
 for(const g of f.reserves)if(!g.deployed&&dist(g,p)<27&&(!mountain.inside(g.x,g.z)||mountain.broken===15)){
  deployGuard(g);g.deployed=true
 }
 if(dist(p,mountain.P.vertices[3])<13&&time>=(f.lamp||0)){
  f.lamp=time+4;
  const t=mountain.P.defenses[3].danger;
  for(const [,x,z,r] of t)warning({hp:1,id:'lamp'},x,z,r,1.35,26)
 }
 for(const e of f.wards){
  if(e.eye||!e.broken||e.collected)continue;
  if(dist(e,p)<=4.8){e.stay=(e.stay||0)+dt;if(e.stay>=(e.kind==='spring'?1.5:.3))collectEvent(p,e)}
  else e.stay=0
 }
 spawnCD-=dt;
 if(spawnCD<=0){
  const pool=['wolf','spider','wolf'];if(time>10)pool.push('scarab');if(time>25)pool.push('spark');if(time>52)pool.push('hawk','wolf');if(time>90)pool.push('rhino','scarab');
  const size=1+min(3,floor(time/58));
  for(let i=0;i<size&&alive.length+f.arrivals.length<78;i++){
   approachEnemy(pool[floor(random()*pool.length)],14+random()*4)
  }
  spawnCD=.77-.00105*min(240,time)
 }
}
function mountainEnd(p,won){
 const f=p.fnd,g=mountainGear();
 if(!f.settled&&won){g.ruin+=f.items.ruin;g.sword+=f.items.sword;keepGear()}
 f.settled=true;
 return (won?'带回':'遗失')+'残篇 '+f.items.ruin+'、残剑 '+f.items.sword+(f.master?'　·　击败青岚掌门':'')+'　·　事件 '+f.taken+'/5'
}
function trackTarget(i){
 const f=player.fnd;
 f.tracked=i<0?f.wards.findIndex(w=>w.eye&&w.hp>0):i
}
function routeTarget(){
 const f=player.fnd,w=f.wards[f.tracked];
 if(w&&!(w.eye?w.broken:w.collected))return w;
 return {x:240,z:mountain.broken===15?58:155,title:mountain.broken===15?'北殿':'南山门'}
}
function showChart(){
 const f=player.fnd,g=$('mountAtlas').getContext('2d');
 g.drawImage(mountain.atlas,0,0);
 const pin=(o,r,c)=>{g.beginPath();g.arc(2*o.x,2*o.z,r,0,tau);g.fillStyle=c;g.fill()};
 const t=routeTarget();
 g.beginPath();g.arc(t.x*2,t.z*2,2*(t.r||7)+7,0,tau);g.strokeStyle='#fff0b7';g.lineWidth=4;g.stroke();
 for(const e of alive)if(!e.ward&&e.boss&&e.hp>0)pin(e,7,'#ff7d65');
 pin(player,13,'#1a3331');pin(player,9,'#fff');
 $('routeMenu').replaceChildren();
 $('chartSeed').textContent='苍梧山境　·　'+mountain.layout.seed;
 f.wards.forEach((e,i)=>{
  const b=button('',()=>{trackTarget(i);showChart()},$('routeMenu'),f.tracked===i?'on':'');
  b.textContent=e.title+'　'+(e.collected?'已收取':e.broken?e.eye?'已破':'可收取':Math.ceil(e.hp/e.max*100)+'%')+'　'+Math.round(dist(e,player))+' m'
 });
 $('chartNote').textContent='三次追猎　00:45 / 02:00 / 03:15\n活到 05:00 带回残篇与残剑。选目标可追踪方位。\n破除野外护盾后靠近中心，灵泉需停留 1.5 秒。\n四眼尽破可攻北殿，掌门为额外挑战。'
}
function mountainHUD(p){
 const f=p.fnd,s=f.deck,t=routeTarget(),ang=swordAngle(p,t);
 $('time').textContent=fmt(Math.ceil(max(0,300-time)));
 $('count').textContent='击败 '+kills+'　·　'+(next<3?'追猎倒计时 '+fmt(Math.ceil(huntTimes[next]-time)):'追猎已至 '+cleared+'/3');
 if(!p.sword)$('readout').textContent=roster[hero][0]+'　·　'+roster[hero][1];
 else $('readout').textContent='《'+p.sword.scroll.title+'》　研究 +'+p.sword.research+'\n'+foundationSummary(p)+'\n'+estimateText(p);
 $('pathHud').textContent='Tab　'+t.title+'　'+Math.round(dist(t,p))+' m　'+['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(4*ang/PI)+8)%8];
 if(p.sword)$('levels').textContent='灵砂 '+p.xp+' / '+p.need+'　·　额外追斩 '+s.a[5]+'　复刺 '+s.a[11]+'　·　残篇 '+f.items.ruin+'　残剑 '+f.items.sword;
 const near=f.wards.find(e=>!e.eye&&e.broken&&!e.collected&&dist(p,e)<e.r+3);
 const field=p.sword?.field;
 if(field&&!field.active){
  $('levels').textContent=eyeText(p,field)
 }else if(near)$('levels').textContent=near.title+'　·　'+(near.stay&&near.kind==='spring'?'汲取灵气 '+Math.ceil(near.stay/1.5*100)+'%':'走近中心收取');
 const target=f.wards.find(e=>e.hp>0&&dist(p,e)<e.r+12)||alive.find(e=>e.station&&e.boss&&dist(e,p)<16)||boss;
 $('bossBar').hidden=!target;
 if(target){
  const canCounter=target.ward&&f.counter>=target.rank&&p.wave<=0&&dist(target,p)<target.r+7;
  const dps=target.recent?.reduce((sum,h)=>sum+(h.time>time-3?h.d:0),0)/3;
  $('bossName').textContent=(target.title||target.spec.title)+'　'+Math.ceil(max(0,target.hp))+' / '+target.max+(canCounter?'　E 反制':dps?'　近 3 秒均伤 '+Math.round(dps):'');$('bhp').style.width=100*clamp(target.hp/target.max)+'%'}
 const g=$('mini').getContext('2d'),k=1.74;g.setTransform(1,0,0,1,0,0);g.fillStyle='#142a2a';g.fillRect(0,0,320,320);
 g.drawImage(mountain.atlas,160-p.x*k,160-p.z*k,480*k,480*k);
 for(const e of alive)if(!e.ward&&e.hp>0){g.fillStyle=e.boss?'#ffab60':'#ff755e';g.beginPath();g.arc(160+k*(e.x-p.x),160+k*(e.z-p.z),e.boss?6:3,0,tau);g.fill()}
 g.save();g.translate(160-p.x*k,160-p.z*k);drawEyes(g,field,k);g.restore();
 g.save();g.translate(160,160);g.rotate(p.dir);g.beginPath();g.moveTo(16,0);g.lineTo(-9,-9);g.lineTo(-5,0);g.lineTo(-9,9);g.closePath();g.fillStyle='#fff';g.strokeStyle='#133832';g.lineWidth=4;g.stroke();g.fill();g.restore();
 $('location').textContent=mountain.inside(p.x,p.z)?'青岚宗':p.z>433?'南麓':mountain.P.region(p.x,p.z);
 p.shield.visible=p.guard>0
}


function stopRun(){
 swordFX.clear();
 if(player?.fnd){for(const e of player.fnd.arrivals)disposeMesh(e.marker);mountain.close();world.visible=true;document.body.classList.remove('expedition');$('pathHud').hidden=$('mountMap').hidden=true;$('options').classList.remove('foundationChoices')}
 flushScroll();
 if(player?.mage){for(const g of player.mage.images)clearMageRig(g);clearMageRig(player)}
 if(demo){clearMageRig(demo);demo=null}
 if(player?.sword){
  player.releaseSkin?.();
  const s=player.sword;if(s.suspended)removeSwordMesh(s.suspended.m);
  for(const a of [...s.blades,...s.buds,...(s.starsInFlight||[]),s.wall,s.field])if(a)removeSwordMesh(a.m)
 }
 stage.style.cursor='';held.clear();overview=false;$('atlas').hidden=true;cast.clear();
 for(let m of [...fx.children])disposeMesh(m);
 for(let h of hazards){h.base.geometry.dispose();for(let m of [h.base,h.edge,h.progress])m.material.dispose()}
 alive=[];boss=null;shots=[];particles=[];drops=[];shards=[];deaths=[];hazards=[];landmarks=[];player=null;
}
let freezeTake=false,takeSpeed=1,closeLook=false;
function freezePreview(flag){
 freezeTake=flag;$('holdPose').textContent=flag?'播放':'暂停';
}
function demoPick(id){
 if(demo){clearMageRig(demo);demo.group.removeFromParent()}
 demo=heroRig(id);cast.add(demo.group);blob(demo.group,2.6);demo.group.rotation.y=-1.9;rot=0;
 const meta=demo.spec,takes=meta.labels||Object.fromEntries(names.map((k,i)=>[k,labels[i]]));
 $('takes').replaceChildren();poseName='idle';
 $('transport').hidden=!demo.seek;closeLook=false;freezePreview(false);takeSpeed=1;$('slowPose').classList.remove('on');$('portrait').classList.remove('on');
 for(const [name,label] of Object.entries(takes)){
  button(label,()=>{poseName=name;demo.seek?.(name,0);freezePreview(false);for(let b of $('takes').children)b.classList.toggle('on',b.textContent===label)},$('takes'));
 }
 $('takes').firstChild.classList.add('on');
 $('modelName').textContent=meta.title;
 $('modelMeta').textContent=(id===hero&&mode==='title'?'出战角色':meta.source.startsWith('hero')?'英雄':bossColors[id]?'首领':demo.spec.source.startsWith('kit')?'山门藏品':'野怪')+'　 /　'+meta.triangles.toLocaleString()+' 三角面　 /　'+Object.keys(takes).length+' 组动作';
 for(let b of $('slots').children)b.classList.toggle('on',b.textContent===meta.title);
}
function select(id){
 hero=id;demoPick(id);$('caseOpen').hidden=id!=='ling';
 studySummary();librarySummary();showExpedition();const hint=document.querySelector('#title .hint');
 if(hint){hint.dataset.base??=hint.textContent;hint.textContent=id==='mage'?'WASD 移动 · 空格瞬移 · E 奥术之力 · Tab 地图 · Esc 暂停':id==='ling'?'WASD 移动 · 空格瞬身斩 · E 踏阵 · Q / R 术法':hint.dataset.base}$('classdesc').textContent=roster[id][1];
 for(let b of $('heroes').children)b.classList.toggle('on',b.textContent===roster[id][0])
}
function home(){stopRun();showScreen('title');select(hero);poseName='idle';time=0;shake=0}
function openArchive(){showScreen('archive');demoPick(hero);$('takes').firstChild.click()}
function playSelected(){begin(true)}
function replay(){begin(!!player?.fnd)}
function begin(expedition=false){
 unlock();snd('Guard',.34);stopRun();showScreen('play');
 time=kills=next=cleared=score=spawnCD=shake=hurt=acc=0;runSeed=(Date.now()&65535)+1;
 const r=roster[hero];player={...heroRig(hero),x:0,z:0,hp:r[2],max:r[2],speed:r[3],power:r[4],gap:r[5],range:r[6],bolts:hero==='sun'?2:1,level:1,xp:0,need:5,mods:Object.fromEntries(upgrades.map(u=>[u[2],0])),cd:0,walk:0,foot:0,dir:1.57,dash:0,guard:0,roll:0,wave:0,attack:0};
 const p=player;
 $('swordBar').replaceChildren();
 if(schools[hero]){
  const v=profile();if(hero!=='ling')p.t=Object.fromEntries(v.keys.map(k=>[k,true]));p.seal=v.seal;p.prefer=v.focus;p.earned=0
 }
 if(hero==='mage'){initMage(p);stage.style.cursor='crosshair'}
 if(hero==='ling'){initSword(p);learnManuals(p,expedition===true);stage.style.cursor='crosshair'}
 if(expedition===true)startExpedition(p);
 if(p.sword)swordFlight(p,0);
 $('swordBar').hidden=!(p.sword||p.mage);$('cds').hidden=$('tips').hidden=!!(p.sword||p.mage);
 cast.add(p.group);blob(p.group,2);if(!p.releaseSkin)p.legs=['joint_08','joint_10'].map(s=>p.model.getObjectByName(s));
 mesh(halo,plain(0xbfffe4,.96),p.group,0,.14,0).scale.setScalar(.84);
 p.group.rotation.y=-p.dir;
 p.shield=mesh(halo,plain(0xffba6d,.84),p.group,0,.18,0);p.shield.scale.setScalar(.995);
 if(p.fnd)mountain.follow(0);
 if(!p.fnd)for(let j=0;j<8;j++){const a=j*PI/4+.38,d=7.4+random()*3;makeEnemy(j%3===0?'spider':'wolf',d*cos(a),d*sin(a),false)}
 $('chop').textContent=r[0][0];message(p.fnd?'南麓　·　生存五分钟　·　Tab 追踪事件':p.mage?'左键落印 · 空格瞬移 · 右键火环 · E 奥术之力':p.sword?'按住左键挥剑　·　右键剑令　·　E 布阵后踩亮四眼':'风灯原　·　第一潮',p.sword?4:2);updateHUD();
}
function present(kind,s,h,p){held.clear();showScreen(kind);$('sub').textContent=s;$('heading').textContent=h;$('message').textContent=p;$('options').replaceChildren();$('buttons').replaceChildren()}
function resume(){held.clear();showScreen('play')}
function pause(){
 if(mode==='pause'){resume();return}if(mode!=='play')return;
 present('pause',(player.fnd?'苍梧山境':'风灯原')+'　 /　 '+fmt(time),'暂歇',player.fnd&&player.sword?foundationPause(player):player.mage?'左键选点落印，空格瞬移，右键火环或免费新星，E 奥术之力。'+mageCards.filter(([,k])=>player.mods[k]).map(([n,k,...steps])=>n+' Lv.'+(player.mods[k]+1)+'/'+min(steps.length+1,skillCap(player,arcLine[k]))).join('　'):player.sword?readingSummary(player):'自动攻击最近目标，拾取灵砂升级。四方灵坛各提供一次补给。');
 button('继续',resume,$('buttons'),'go');button('重新出战',replay,$('buttons'));button('返回选角',home,$('buttons'));button('返回主城',returnCity,$('buttons'))
}
function finish(won){
 flushScroll();const reward=settleSect(player,won)+(player.sword?'　·　研究 +'+player.sword.research+'（累计 '+swordLibrary().points+'）':'');
 if(player.fnd){
  const p=player,loot=mountainEnd(p,won);
  present(won?'won':'lost','苍梧山境　 /　 '+fmt(time),won?'历练归来':'历练中断',loot+'\n'+(p.sword?foundationSummary(p):roster[hero][0])+'\n击败 '+kills+'　·　追猎 '+cleared+'/3　·　研习点 +'+(p.earned||0)+reward)
 }else present(won?'won':'lost',won?'风灯原　 /　 三潮已尽':'风灯原　 /　 试炼结束',won?'潮退灯明':'魂归风灯',roster[hero][0]+'　·　'+fmt(time)+'　·　等级 '+player.level+'　·　击败 '+kills+'　·　潮主 '+cleared+'/3'+(player.t?'　·　研习点 +'+player.earned:'')+reward);
 if(player.sword)button('研读典籍',()=>{home();openLibrary()},$('buttons'));button('再战一局',replay,$('buttons'),'go');if(player.t)button('宗门修炼',()=>{home();showStudy()},$('buttons'));button('返回选角',home,$('buttons'));button('返回主城',returnCity,$('buttons'));snd(won?'JianPerfect0':'Collapse',.7)
}
function levelUp(){
 const p=player;p.xp-=p.need;p.level++;p.need=p.t?5+2*(p.level-1)+floor((p.level-1)**2/12):5+floor((p.level-1)*1.63);
 if(p.level===2)earnStudy();
 if(p.fnd&&p.sword){p.need=sandNeed(p.level);return foundationLevel(p)}
 let pool=p.mage?mageChoices(p):p.sword?studyChoices(p):upgrades.filter(u=>p.mods[u[2]]<u[3]);choices=[];
 if(pool.length===0){heal(40);return}
 if(p.sword)choices=pool;
 const preferred=p.sword?null:p.level===2?p.prefer:p.focus;
 if(preferred){
  const i=pool.findIndex(u=>u[2]===preferred);if(i>=0)choices.push(pool.splice(i,1)[0])
 }
 if(p.mage)arcOffer(p,pool,choices);
 while(!p.sword&&choices.length<3&&pool.length)choices.push(pool.splice(floor(random()*pool.length),1)[0]);
 present('level','灵砂凝聚　 /　 等级 '+p.level,p.t?'择一修炼':'择一祝福',p.sword?'《'+p.sword.scroll.title+'》 · 已选 '+(p.level-2)+' 次　/　按 1、2、3 领悟':'战斗已暂停　·　按数字键或点击选择');snd('Dial',.49);
 $('options').classList.toggle('swordChoices',!!p.sword);
 choices.forEach(([name,desc,key],i)=>{
  let b=button('',()=>choose(i),$('options'));
  if(p.sword&&choices[i][4]){
   const u=choices[i],n=u[4],prior=p.sword.pages[key],next=scriptures[key][n];
   b.className=u[5]?'rareCard':'';
   b.innerHTML='<small>0'+(i+1)+'　/　'+pageLabel(u)+'</small><h3>'+name+'</h3><span>'+desc+'</span><div class="stamps">'+Array.from({length:u[3]},(_,j)=>'<i class="'+(j+1===n?'now':prior.has(j+1)?'read':'')+'"></i>').join('')+'</div><em>'+(u[5]?'名家心得 · 越阶领悟':n===u[3]?'本书最高一式':prior.has(n+1)?'补修 · '+lineTitle(key):n%3===0?'进阶 · '+cultivation[n/3][0]+' '+next.split('｜')[0]:'后续 · '+next.split('｜')[0])+'</em>';
   return
  }
  const tag=p.mage?(arcLine[key]?arcManuals[arcLine[key]]+' Lv.'+(p.mods[key]+1)+' → '+(p.mods[key]+2)+' / '+choices[i][3]:'生存 · '+(p.mods[key]+1)+' / '+choices[i][3]):p.mods[key]?'第 '+(p.mods[key]+1)+' 重':'初习';
  b.innerHTML='<small>0'+(i+1)+'　/　'+tag+'</small><h3>'+name+'</h3><span>'+desc+'</span>';
 })
}
function choose(i){
 if(mode!=='level'||!choices[i])return;
 const p=player;if(p.fnd&&p.sword)return foundationChoose(p,choices[i]);const k=choices[i][2];p.mods[k]=(p.mods[k]||0)+1;
 if(p.sword){
  selectPage(p,choices[i]);
  if(k==='recover')p.roll=0;
  if(k==='ward')p.guard=3;
  if(k==='rest')heal(30)
 }
 if(p.t)p.focus=k;if(p.sword&&k==='second'){p.second=true;$('swordBar').replaceChildren()}
 if(k==='dmg')p.power+=roster[hero][4]*.30;if(k==='speed')p.gap*=.86;if(k==='stride')p.speed+=roster[hero][3]*.12;
 if(k==='extra')p.bolts++;if(k==='vital'){p.max+=32;heal(50)}
 if(k==='orbit'){const b=mesh(dust,plain(0x9afaff,.98,null,true),fx);b.scale.set(.21,.17,.62);shards.push(b)}
 p.guard=max(.54,p.guard);snd('Guard',.32);resume();
}
function fmt(t){return [floor(t/60),floor(t%60)].map(a=>String(a).padStart(2,'0')).join(':')}
function updateHUD(){
 const p=player;
 $('hp').style.width=p.hp/p.max*100+'%';$('health').textContent=Math.ceil(p.hp)+' / '+p.max;$('who').textContent=roster[hero][0]+'　Lv.'+p.level;
 $('xp').style.width=min(100,p.xp/p.need*100)+'%';$('time').textContent=fmt(time);
 $('count').textContent='击败 '+kills+'　·　'+(boss?'潮主 '+next+'/3':next<3?'下潮 '+fmt(max(0,gates[next][1]-time)):'三潮已尽');
 $('bossBar').hidden=!boss;if(boss){$('bossName').textContent=boss.spec.title+'　'+Math.ceil(boss.hp/boss.max*100)+'%';$('bhp').style.width=boss.hp/boss.max*100+'%'}
 $('dash').textContent=p.roll>0?fixed(p.roll)+' s':'闪避';$('wave').textContent=p.wave>0?fixed(p.wave)+' s':'回潮';
 $('dbar').style.width=100*clamp(1-p.roll/(2.9*pow(.9,p.mods.stride)))+'%';$('wbar').style.width=100*clamp(1-p.wave/(8*pow(.85,p.mods.pulse)))+'%';
 $('hurt').style.opacity=hurt*2.5;$('toast').style.opacity=toastEnd>time?1:0;
 if(p.mage)mageHUD(p);else if(p.sword)swordHUD(p);else $('levels').textContent=upgrades.filter(u=>p.mods[u[2]]).map(u=>u[0]+' '+p.mods[u[2]]).join('　');
 if(p.fnd)return mountainHUD(p);
 const g=$('mini').getContext('2d');g.setTransform(1,0,0,1,160,160);g.clearRect(-160,-160,320,320);
 function dot(x,z,r,c,line=0){g.beginPath();g.arc(x,z,r,0,tau);if(line){g.strokeStyle=c;g.lineWidth=line;g.stroke()}else{g.fillStyle=c;g.fill()}}
 dot(0,0,141,'#0b2325df');dot(0,0,142,'#f4ce8c',3);dot(0,0,135,'#fff4bd66',1);
 g.strokeStyle='#72857c';g.lineWidth=1.5;g.strokeRect(-90,-90,180,180);g.strokeRect(-90,-1,180,2);g.strokeRect(-1,-90,2,180);g.fillStyle='#ffe0a1';g.font='bold 21px serif';g.textAlign='center';g.fillText('北',0,-107);
 let loc='风灯原';places.forEach(([n,x,z,c],i)=>{
  if(hypot(p.x-x,p.z-z)<15)loc=n;
  let t=1.11;dot(x*t,z*t,9,landmarks.includes(i)?'#9c9c90':c,3);if(!landmarks.includes(i))dot(x*t,z*t,3,c)
 });
 $('location').textContent=loc;
 for(let e of alive)dot(e.x*1.11,e.z*1.11,e.boss?8:2.8,e.boss?'#ffca7a':'#fa7765');
 drawEyes(g,p.sword?.field,1.11);
 dot(p.x*1.11,p.z*1.11,6,'#e8fff8');dot(p.x*1.11,p.z*1.11,12,'#a0ffe5',2);
 p.shield.visible=p.guard>0;
}
function camera(dt){
 const gameplay=!!player;
 let x=0,y=0,z=0,span;
 if(gameplay){x=player.x;z=player.z;y=.42;span=(boss?21.6:18.4)*zoom;x+=shake*(Math.random()-.5);z+=shake*(Math.random()-.5)}
 else {
  let r=demo.spec.role,large=['eclipse','quake','tide'].includes(demo.id),lib=mode==='archive';
  span=lib?(large?(r==='wing'?8.65:6.55):r==='wing'?4.35:demo.spec.source.startsWith('kit')?4.57:demo.spec.source.startsWith('hero')?3.92:2.61):5.12;
  if(demo.releaseSkin)span=lib?(closeLook?1.75:3.85):4.54;
  span*=max(1,1.42*innerHeight/innerWidth);x=-span*innerWidth/innerHeight*.187;y=demo.releaseSkin?1.39:span*.19;z=0;
  if(lib&&demo.seek&&closeLook)y=demo.id==='ling'?2.02:1.97;
  demo.group.rotation.y=-1.06+rot+(lib&&demo.seek?0:.22*sin(ct*.58));
  if(lib&&demo.seek){
   if(!freezeTake)demo.animate(poseName,dt,takeSpeed);
   const f=demo.moves[poseName].time,d=demo.spec.clips[poseName];
   $('scrub').value=String(Math.round(1000*f/d));$('stamp').textContent=f.toFixed(2)+' / '+d.toFixed(2)+' s'
  }else demo.animate(poseName,dt);
 }
 if(overview){x=z=y=0;span=204*max(1,innerHeight/innerWidth)}
 const w=span*innerWidth/innerHeight;
 cam.near=gameplay?.1:Math.hypot(mode==='archive'?10:15,30)-4;
 const dpr=render.getPixelRatio();cut.value.set(stage.width*.5,stage.height*.5+stage.height*.45/span,gameplay&&!overview?stage.height*2.35/span:0,dpr);
 for(let i=1;i<shrines.length;i++){shrines[i].visible=!landmarks.includes(i);shrines[i].rotation.y=ct*.83;shrines[i].position.y=1.36+sin(ct*2.7)*.16}Object.assign(cam,{left:-w/2,right:w/2,top:span/2,bottom:-span/2});
 cam.position.set(x,y+(gameplay?31:mode==='archive'?10:15),z+(gameplay?21:30));if(overview)cam.position.set(0,107,.01);cam.lookAt(x,y,z);cam.updateProjectionMatrix();
 scene.background.setHex(overview?0x0b262a:0x6a9799);scene.fog.density=overview?.001:.004;
 if(overview)markAtlas(span);sun.position.set(x-15,28,z+9);sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();
}
function markAtlas(span){
 const g=$('atlas'),u=innerHeight/span;
 for(let [i,e] of [...g.children].entries()){
  if(i>places.length)continue;
  if(i===places.length){e.style.left=innerWidth/2+player.x*u+'px';e.style.top=innerHeight/2+player.z*u+'px';continue}
  const [n,x,z]=places[i];e.style.left=innerWidth/2+x*u+'px';e.style.top=innerHeight/2+z*u+26+'px';e.textContent=n+(i===0?'':landmarks.includes(i)?' · 已领取':' · 补给')
 }
}
function mapMode(flag){
 if(flag&&mode!=='play'||!flag&&!overview)return;
 overview=flag;held.clear();mode=flag?'map':'play';$('touchFight').hidden=flag;$('atlas').hidden=!flag;$('hud').hidden=flag;
 if(player?.fnd){$('mountMap').hidden=!flag;if(flag)showChart()}
}
function frame(now){
 if(bladeCaseVisible()){clock=now;requestAnimationFrame(frame);return}
 let dt=min(.06,max(0,(now-clock)/1000));clock=now;ct+=dt;
 if(mode==='city'){cityFrame(dt);requestAnimationFrame(frame);return}
 if(mode==='play'){
  acc+=dt;while(acc>=1/60&&mode==='play'){step(1/60);acc-=1/60}
  updateHUD();
 }
 if(player?.releaseSkin&&(mode==='lost'||mode==='won'))player.animate(mode==='lost'?'fall':'victory',dt);
 if(player?.fnd)mountain.renderFight(dt);else {camera(dt);if(player?.sword)swordFX.draw();render.render(scene,cam)}requestAnimationFrame(frame)
}
function controls(){
 swordInput();bindStudy();bindLibrary();$('caseOpen').onclick=openBladeCase;
 document.addEventListener('keydown',e=>{
  if(bladeCaseVisible())return;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();
  if(e.code==='Tab'&&player){e.preventDefault();if(!e.repeat)mapMode(!overview);return}
  if(e.repeat)return;if(overview){if(e.code==='Escape')mapMode(false);return}
  if(mode==='library'){if(e.code==='Escape')leaveLibrary();return}
  if(mode==='study'){if(e.code==='Escape')closeStudy();return}
  if(e.code==='KeyM')return toggleSound();
  if(e.code==='Escape'||e.code==='KeyP'){if(mode==='archive')home();else pause();return}
  if(mode==='title'&&e.code==='Enter'){playSelected();return}
  if(mode==='level'&&/Digit[123]/.test(e.code))choose(Number(e.key)-1);
  if(mode!=='play')return;
  held.add(e.code);
  if(player.mage){
   if(player.mage.cast&&!player.t.move&&/^(Key[WASD]|Arrow)/.test(e.code)){player.mage.cast=null;held.delete('Seal')}
   return mageKey(player,e.code)
  }
  if(player.sword)return swordKey(player,e.code);if(e.code==='Space')dodge();if(e.code==='KeyE')pulse()
 });
 document.addEventListener('keyup',e=>held.delete(e.code));
 window.onblur=()=>{held.clear();if(overview)mapMode(false);if(mode==='play')pause()};
 stage.addEventListener('wheel',e=>{if(mode==='play')zoom=clamp(zoom+Math.sign(e.deltaY)*.09,.72,1.55)});
 stage.onpointerdown=e=>{if(!player&&mode!=='city'){drag=e.clientX;stage.setPointerCapture(e.pointerId)}};
 stage.onpointermove=e=>{if(drag!==null){rot+=(e.clientX-drag)*.013;drag=e.clientX}};
 stage.onpointerup=stage.onpointercancel=()=>drag=null;
 for(let id of ['ling','mage','sun','flame'])button(roster[id][0],()=>{unlock();select(id);snd('Guard',.28)},$('heroes'));
 for(let s of actors)button(s.title,()=>demoPick(s.id),$('slots'));
 $('holdPose').onclick=()=>freezePreview(!freezeTake);
 $('slowPose').onclick=()=>{takeSpeed=takeSpeed===1?.25:1;$('slowPose').classList.toggle('on',takeSpeed!==1)};
 $('portrait').onclick=()=>{closeLook=!closeLook;$('portrait').classList.toggle('on',closeLook)};
 $('scrub').oninput=()=>{freezePreview(true);demo.seek?.(poseName,Math.min(.99999,+$('scrub').value/1000))};

 $('start').onclick=playSelected;$('windStart').onclick=()=>begin();$('leaveMap').onclick=()=>mapMode(false);$('show').onclick=openArchive;$('back').onclick=home;
}

// Pages edition. World textures and short sounds are synthesized in this browser.
function webFinishes(keys){
 let state=67;
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 const gen=(style,pass)=>{
  const c=document.createElement('canvas'),n=c.height=c.width=256,ctx=c.getContext('2d'),pix=ctx.createImageData(n,n);
  const wood=style==='timber',metal=style==='copper',court=style==='court',stone=style==='stone';
  for(let i=0;i<n*n;i++){
   const u=i%n*Math.PI/128,v=(i>>8)*Math.PI/128;
   const land=Math.sin(u*4+Math.sin(v*6))+Math.cos(v*7+Math.sin(u*3));
   const line=wood?Math.sin(35*u+3*land):Math.sin(15*u+3*land)*Math.cos(19*v-land);
   const grain=rand()-.5,base=(court?146:stone?102:137)+grain*27+land*8+line*9;
   const color=pass===0?[base+4,base,base-5]:pass===1?[128+line*14+grain*11,128+land*6+grain*14,252]:[229+land*7,metal?110:195,metal?210:0];
   pix.data.set([...color,255],i*4)
  }
  ctx.putImageData(pix,0,0);return c.toDataURL()
 };
 return Object.fromEntries(keys.map(k=>[k,[0,1,2].map(i=>gen(k,i))]))
}
async function readAsset(file){
 const response=await fetch(new URL(file,import.meta.url));
 if(!response.ok)throw Error(file+' · '+response.status);
 return response
}
function webSounds(a,keys){
 const hz=a.sampleRate;
 for(const [n,key] of keys.entries()){
  const air=key===preset.ambience,bell=/Guard|Perfect|chime|Level|heal/i.test(key),heavy=/hit|Collapse|impact|foot/i.test(key);
  const t=air?6:bell?.84:heavy?.21:.37;
  let b=audio.bank[key]=a.createBuffer(1,Math.round(t*hz),hz),channel=b.getChannelData(0),noise=0;
  const f=heavy?103:bell?660:300+n*19;
  for(let i=0;i<channel.length;i++){
   let s=i/hz,x=s/t;
   noise=noise*(air?.995:.76)+(Math.random()-.5)*(air?.026:.46);
   const tone=sin(tau*f*s*(bell?1:1.1-.5*x));
   channel[i]=air?noise*(.6+.28*sin(tau*x))+.014*sin(tau*110*s):
    min(1,s*280)*Math.exp(-6*x)*(bell?.18*tone+.058*sin(tau*1.505*f*s):noise*.81+tone*(heavy?.28:.052))
  }
 }
}
const residence=new T.Group(),districts={},residents=new Map(),visits=new Set(),placesWeb=[[1, 34.0, 42.0, 3.1, "hub", "万界星枢 · 打开地图", "星轨移位"], [1, 13.0, 31.0, 2.8, "tree", "血菩提 · 观叶", "红叶坠地，根脉微明"], [1, 16.6, 48.0, 2.4, "forge", "造化坊 · 添火", "炉火复燃"], [1, 53.0, 46.0, 2.0, "pavilion", "悟道亭 · 入定", "松风穿堂"], [1, 48.1, 26.0, 1.6, "home", "故乡之门 · 试推", "旧锁已锈，门后没有回应"], [1, 46.6, 29.0, 1.6, "bike", "旧自行车 · 拨铃", "一声车铃，像是来自另一个世界"], [1, 39.0, 29.0, 1.6, "bell", "檐下铜铃", "铃音随风而远"], [2, 29.0, 11.0, 1.85, "throne", "殿主座 · 上香", "一炷清香"], [2, 18.88, 9.0, 1.7, "study", "书斋 · 翻阅", "残页上画着三枚玉牌"], [2, 16.0, 22.0, 2.5, "arms", "藏器架 · 试锋", "剑未出鞘，寒意已至"], [2, 39.0, 22.0, 2.1, "guest", "会客席 · 落座", "茶仍温热"], [2, 38.620000000000005, 6.24, 1.7, "seal", "转动封印柱", "铜印已松动"], [2, 40.5, 5.04, 1.48, "door", "穿过暗门 · 藏经暗室", ""], [3, 13.0, 17.0, 1.35, "back03", "返回宝库", ""], [3, 7.72, 11.8, 2.5, "shelf", "心法柜 · 抽卷", "青玉引泉，赤玉封莲，白玉藏锋"], [3, 12.4, 7.6, 2.85, "inherit", "心法传承 · 参悟", "心法已参悟 · 本次游历"], [3, 23.42, 4.0, 1.85, "jade", "青玉牌 · 前往灵池", ""], [3, 23.42, 9.0, 1.85, "ruby", "赤玉牌 · 前往血池", "赤玉引路"], [3, 23.42, 14.0, 1.85, "ivory", "白玉牌 · 前往剑冢", "白玉引路"], [4, 24.18, 23.5, 1.45, "back04", "青玉回殿牌 · 返回暗室", ""], [5, 20.35, 24.0, 1.65, "back05", "赤玉回殿牌 · 返回暗室", ""], [5, 18.0, 13.0, 2.26, "blood", "黑莲台 · 引血修炼", "莲心燃起 · 四印共振"], [6, 9.61, 51.0, 1.7, "back06", "白玉回殿牌 · 返回暗室", ""], [6, 38.1, 30.0, 1.53, "sword", "主剑 · 引动共鸣", "剑意破空 · 诸锋齐鸣"], [4, 15.6, 11.6, 2.35, "lotus", "白玉台 · 净化", "灵泉洗尘 · 可沿石桥原路返回"], [2, 38.22, 6.96, 1.35, "box0", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"], [2, 38.22, 9.01, 1.35, "box1", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"], [2, 38.22, 11.059999999999999, 1.35, "box2", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"], [2, 42.12, 6.96, 1.35, "box3", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"], [2, 42.12, 9.01, 1.35, "box4", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"], [2, 42.12, 11.059999999999999, 1.35, "box5", "宝箱 · 开启", "铜扣弹开，匣内透出暖光"]];
residence.visible=false;scene.add(residence);
const gatesWeb=[null,[34,43,'界外归庐','庭院 · 万界星枢'],[29,23,'幽冥殿','殿主座 · 封印柱'],[13,15,'藏经暗室','心法传承 · 三色玉牌'],[22,23.5,'灵池','青玉 · 白玉净台'],[18,24,'血池','赤玉 · 黑莲台'],[11,51,'剑冢','白玉 · 诸锋共鸣']];
const travelWeb={back03:[2,40.5,7.45],back04:[3,20.2,4],back05:[3,20.2,9],back06:[3,20.2,14],jade:[4],ruby:[5],ivory:[6],door:[3,13,16.1]};
const dwell={zone:1,x:34,z:43,y:0,angle:1.57,zoom:1,lock:0,seal:0,gate:0,lids:{},touch:null,target:null,note:0};
let visitor,adventureReady=false,travelling=false;
const cityClock={value:0},cityFocus={value:vec(0,0,0)},webMaterials={};
function localSurface(kind){
 if(webMaterials[kind])return webMaterials[kind];
 let water=/Spring|Ichor|Falls/.test(kind),metal=/Bronze|Oxide|Alloy/.test(kind);
 return webMaterials[kind]=new T.ShaderMaterial({
  uniforms:{hour:cityClock,focus:cityFocus},side:T.DoubleSide,
  vertexShader:`attribute vec4 tint;uniform float hour;varying vec4 ink;varying vec3 wpos;varying vec3 wn;
    void main(){
      vec4 w=modelMatrix*vec4(position,1.);
      ${/Maple|Pine/.test(kind)?'w.x+=sin(w.y*1.03+w.z+hour*1.6)*.043;':''}
      wpos=w.xyz;wn=normalize(mat3(modelMatrix)*normal);ink=tint;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,
  fragmentShader:`varying vec3 wpos;varying vec3 wn;varying vec4 ink;uniform float hour;uniform vec3 focus;
    float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    void main(){
      vec3 n=normalize(wn),eye=normalize(cameraPosition-wpos);
      if(dot(eye,n)<0.)n*=-1.;
      vec3 l=normalize(vec3(-.62,.84,.31));
      float light=max(.0,dot(l,n)), edge=pow(1.-max(0.,dot(n,eye)),3.);
      vec2 p=wpos.xz+wpos.y*vec2(.51,.87);
      float wash=sin(p.x*2.+sin(3.*p.y))+sin(p.y*2.4+sin(p.x));
      float grain=hash(floor(p*67.))-.5;
      vec3 albedo=ink.rgb*(.96+.046*wash+.09*grain);
      vec3 col=albedo*(vec3(.34,.45,.60)+vec3(1.05,.89,.68)*light);
      col+=vec3(.012,.019,.036)*(.6+edge)+ink.rgb*ink.a*(1.2+.12*sin(hour*3.+p.x));
      float d=length(focus.xz-wpos.xz);
      float sunlit=smoothstep(-1.,1.5,sin(.42*p.x+sin(.31*p.y))+sin(.51*p.y+.11*hour));
      col*=mix(vec3(.53,.69,.82),vec3(1.02,.97,.94),sunlit);
      col+=vec3(.12,.26,.22)*albedo*max(.0,1.-.24*d);
      col*=1.-.33*smoothstep(6.,18.,d);
      ${metal?'col+=vec3(1.,.67,.28)*pow(max(0.,dot(normalize(l+eye),n)),16.)*.39;':''}
      ${water?`float t=hour*.94;
        float s=sin(5.*p.x+sin(p.y*4.+t)+t)+cos(7.*p.y+sin(p.x*3.-t));
        col+=vec3(${kind==='Ichor'?'.99,.13,.06':'.24,.86,.92'})*(.07*s+.53*smoothstep(1.65,2.,s)+.08);`:''}
      col=mix(col,vec3(.047,.123,.16),smoothstep(11.,35.,d)*.72);
      if(wpos.z>focus.z+.9&&wpos.y>focus.y+.58&&abs(wpos.x-focus.x)<1.24&&
          abs((wpos.y-focus.y-1.1)-1.22*(wpos.z-focus.z))<1.65&&hash(gl_FragCoord.xy)>.16)discard;
      gl_FragColor=vec4(max(col,vec3(.001)),1.);
      #include <colorspace_fragment>
    }`
 })
}
async function loadDistrict(i){
 if(districts[i])return;
 const resp=await readAsset('zone'+i+'.bin'),buf=await new Response(resp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const v=new DataView(buf),len=v.getUint32(0,true),[[w,h],desc]=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,len)));
 let k=4+len;
 const root=new T.Group(),parts={},nav=new Uint8Array(buf,k,w*h).slice();k+=w*h;
 for(const [section,kind,n,count,unit] of desc){
  if(!parts[section])root.add(parts[section]=new T.Group());
  const geometry=new T.BufferGeometry(),pos=new Float32Array(n*3),normal=new Int8Array(n*3),shade=new Uint8Array(n*4);
  for(let j=0;j<n;j++,k+=14){
   for(let ax=0;ax<3;ax++){pos[j*3+ax]=v.getInt16(k+ax*2,true)*.005;normal[j*3+ax]=v.getInt8(k+6+ax)}
   for(let ax=0;ax<4;ax++)shade[j*4+ax]=v.getUint8(k+9+ax)
  }
  geometry.setAttribute('position',new T.BufferAttribute(pos,3));geometry.setAttribute('normal',new T.BufferAttribute(normal,3,true));geometry.setAttribute('tint',new T.BufferAttribute(shade,4,true));
  const Arr=unit===2?Uint16Array:Uint32Array;
  geometry.setIndex(new T.BufferAttribute(new Arr(buf.slice(k,k+count*unit)),1));k+=count*unit;
  mesh(geometry,localSurface(kind),parts[section])
 }
 if(k!==buf.byteLength)throw Error('场景数据不完整');
 if(i===2)root.position.set(13,1.2,4);
 const lamps=(xs,zs)=>{
  for(const x of xs)for(const z of zs){
   const lamp=sprite(root,0xff9732,2.5,x,1.15,z);lamp.material.opacity=.77;
   const light=mesh(pad,plain(0xff812b,.44,soft,true),root,x,.075,z);light.scale.set(5.6,1,5.6);
   const shadow=mesh(pad,smudge,root,x+.32,.089,z-.13);shadow.scale.set(2,1,1.4)
  }
 };
 if(i===1){lamps([26,42],[34,41,48]);lamps([20],[39,41,43,45])}
 if(i===2)lamps([1.92,9.92,20.92,28.92],[10.25,14.9,20.8]);
 if(i===3)lamps([8.17,16.67],[3.8,9.93,16.18]);
 residence.add(root);root.visible=false;districts[i]={root,parts,nav,w,h};
}
function cityAllowed(x,z){
 let zone=dwell.zone;
 if(zone<=2){
  if(x>=27.39&&x<=30.61&&z>=27.15&&z<=30.1)return true;
  if(x>=13&&x<=45&&z>=4&&z<28){
   if(zone===1&&!(z>=27&&abs(x-29)<1.6))return false;
   zone=2;x-=13;z-=4;
   if(z<1.08&&dwell.seal<1)return false
  }else {if(zone===2||z<30.45&&z>29.8&&x>12&&x<46&&abs(x-29)>2.7)return false;zone=1}
 }
 const {nav,w,h}=districts[zone],i=Math.round(x*10),j=Math.round(z*10);
 return i>=0&&i<w&&j>=0&&j<h&&nav[j*w+i]>0
}
function cityFits(x,z){
 for(let i=0;i<8;i++)if(!cityAllowed(x+cos(i*PI/4)*.27,z+sin(i*PI/4)*.27))return false;
 return cityAllowed(x,z)
}
function cityHeight(x,z,room=dwell.zone){
 if(room===1)return abs(x-29)<3&&z>=27&&z<32.82?clamp((32.82-z)*.395,0,1.2):hypot(x-53,z-46)<4?.12:0;
 if(room===2)return 1.2+(x>23&&x<35?clamp((13-z)*.41,0,.45):0);
 if(room===3)return hypot(x-12.4,z-7.6)<3?.15:0;
 if(room===5)return hypot(x-18,z-13)<4?.16:0;
 if(room===6){
  const steps=[[14,50,6],[24,41,3.17],[29,30,1.3],[36.1,30,1.3]];
  for(let i=1;i<steps.length;i++){
   const [a,b,h]=steps[i-1],[c,d,k]=steps[i],s=c-a,t=d-b,l=hypot(s,t),u=clamp(((x-a)*s+(z-b)*t)/(l*l));
   if(hypot(x-a-s*u,z-b-t*u)<2.62)return lerp(h,k,clamp((l*u-2.2)/(l-4.4)))
  }
  return hypot(x-11,z-51)<7?6:1.3
 }
 return 0
}

const lightWeb=new T.Group();residence.add(lightWeb);
const discWeb=mesh(halo,plain(0xffde92,.9),lightWeb,0,.09,0);discWeb.scale.setScalar(.7);
blob(lightWeb,2.2);
const powerWeb=mesh(halo,plain(0xffda90,.8,null,true),residence);
const sparksWeb=new T.BufferGeometry(),sparkPos=new T.BufferAttribute(new Float32Array(180*3),3);
sparksWeb.setAttribute('position',sparkPos);
const motes=new T.Points(sparksWeb,new T.PointsMaterial({color:0xffd398,transparent:true,map:soft,size:4,depthWrite:false,blending:T.AdditiveBlending}));
motes.frustumCulled=false;residence.add(motes);
function cityLabel(){
 const i=dwell.zone;
 $('placeName').textContent=gatesWeb[i][2];$('placeDetail').textContent=roster[hero][0]+'　／　'+gatesWeb[i][3];
 for(const [n,b] of [...$('routes').children].entries())b.classList.toggle('on',i===n+1)
}
function webToast(t){
 $('cityNote').textContent=t;on($('cityNote'));dwell.note=ct+2.55
}
function routesOpen(open){
 $('journeys').hidden=!open;held.clear();dwell.touch=null
}
async function gateLoad(name,fn){
 if(travelling)return;travelling=true;held.clear();dwell.touch=null;
 $('loading').textContent='归潮　·　'+name;on($('loading'));
 try{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await fn();off($('loading'))}
 catch(e){console.error(e);failedEntry(e)}
 finally{travelling=false}
}
async function goZone(i,x=gatesWeb[i][0],z=gatesWeb[i][1]){
 routesOpen(false);
 if(!districts[i])await loadDistrict(i);
 Object.assign(dwell,{x,z,zone:i,y:cityHeight(x,z,i),angle:i===1?1.57:-1.57,target:null,touch:null,note:0});
 held.clear();cityLabel();
 for(const [k,{root}] of Object.entries(districts))root.visible=i<=2?k<=2:+k===i;
 for(const spot of placesWeb){
  if(spot[0]!==i||spot.marker)continue;
  const [zone,a,b,,key]=spot;
  const m=spot.marker=new T.Group(),gold=/seal|hub|jade|ivory|ruby|door|sword/.test(key);
  const gem=mesh(dust,plain(gold?0xffd693:0x8ef8de,.94),m);gem.scale.set(.1,.19,.1);
  sprite(m,gold?0xffa735:0x49decf,.88,0,0,0);residence.add(m);
  m.position.set(a,cityHeight(a,b,zone)+1.6,b)
 }
}
function jumpZone(...args){
 if(travelling)return;
 if(districts[args[0]])goZone(...args);
 else gateLoad('前往'+gatesWeb[args[0]][2],()=>goZone(...args))
}
function cityUse(){
 const spot=dwell.target;
 if(!spot||ct<dwell.lock||travelling||!$('journeys').hidden)return;
 unlock();snd('Guard',.5);
 const [zone,x,z,,key,,hint]=spot;
 dwell.lock=ct+.32;
 if(key==='hub')return routesOpen(true);
 if(key==='door'&&dwell.seal<1)return webToast('北墙紧闭　·　先转动左侧封印柱');
 if(travelWeb[key])return jumpZone(...travelWeb[key]);
 visits.add(key);powerWeb.position.set(x,cityHeight(x,z)+.33,z);dwell.impact=ct;
 if(key.startsWith('box'))dwell.lids[key.slice(-1)]=.01;
 webToast(key==='seal'?'封印已松动　·　向北穿过暗门':hint)
}
function pivotWeb(group,x,y,z){
 const p=vec(x,y,z);group.position.copy(p).sub(p.clone().applyQuaternion(group.quaternion))
}
function cityFrame(dt){
 const d=dwell,{x,z}=d;
 let vx=+(held.has('KeyD')||held.has('ArrowRight'))-+(held.has('KeyA')||held.has('ArrowLeft'));
 let vz=+(held.has('KeyS')||held.has('ArrowDown'))-+(held.has('KeyW')||held.has('ArrowUp'));
 if(d.touch){
  vx=d.touch[0]-innerWidth*.5;vz=(d.touch[1]-innerHeight*.53)*1.28;
  if(hypot(vx,vz)<20)vx=vz=0
 }
 if(travelling||!$('journeys').hidden)vx=vz=0;
 const len=hypot(vx,vz);
 if(len){
  const t=dt*(held.has('ShiftLeft')||held.has('ShiftRight')?9:5.75)/len;
  d.angle+=atan2(sin(atan2(vz,vx)-d.angle),cos(atan2(vz,vx)-d.angle))*min(1,dt*22);
  const n=Math.ceil(len*t/.12);
  for(let i=0;i<n;i++){
   if(cityFits(d.x+t*vx/n,d.z))d.x+=t*vx/n;
   if(cityFits(d.x,d.z+t*vz/n))d.z+=t*vz/n;
   if(d.zone<=2){
    const zone=d.z<28&&d.x>=13&&d.x<=45&&d.z>=4?2:1;
    if(zone!==d.zone){
     const touch=d.touch,keys=[...held],yaw=d.angle;
     goZone(zone,d.x,d.z);d.touch=touch;d.angle=yaw;keys.forEach(k=>held.add(k))
    }
   }
  }
 }
 d.y=lerp(d.y,cityHeight(d.x,d.z),min(1,dt*18));cityClock.value=ct;
 cityFocus.value.set(d.x,d.y,d.z);visitor.group.position.copy(cityFocus.value);lightWeb.position.copy(cityFocus.value);
 visitor.group.rotation.y=-d.angle;visitor.animate(hypot(x-d.x,z-d.z)>.001?'run':'idle',dt);
 const span=(d.zone===1?17.6:d.zone===6?18:13.4)*d.zoom*clamp(1.1*innerHeight/innerWidth,1,1.35),w=span*innerWidth/innerHeight;
 Object.assign(cam,{near:.1,left:-w/2,right:w/2,top:span/2,bottom:-span/2});
 const y=d.y+1.1,forward=d.zone===1?1.4:0;
 cam.position.set(d.x,y+29,d.z+24-forward);cam.lookAt(d.x,y,d.z-forward);cam.updateProjectionMatrix();
 sun.position.set(d.x-15,28,d.z+9);sun.target.position.copy(cityFocus.value);sun.target.updateMatrixWorld();
 if(d.zone<=2){
  const a=districts[1].parts,b=districts[2].parts;
  const inside=d.z<=28.8&&d.z>=4&&d.x>=13&&d.x<=45;
  a.roof.visible=a.facade.visible=a.gateL.visible=a.gateR.visible=!inside;
  d.gate=lerp(d.gate,hypot(d.x-29,d.z-28)<4.9?1:0,min(1,dt*7));
  a.gateL.position.x=-1.96*d.gate;a.gateR.position.x=1.96*d.gate;
  a.pavilion.visible=hypot(d.x-53,d.z-46)>5.1;
  a.dial.rotation.y=-ct*.14;pivotWeb(a.dial,34,0,42);
  if(visits.has('seal')){
   d.seal=min(1,d.seal+dt*.88);b.left.position.x=-d.seal*1.2;b.right.position.x=d.seal*1.2;
  }
  for(const i of Object.keys(d.lids)){
   const lid=b['lid'+i];d.lids[i]=min(1,d.lids[i]+dt*1.7);lid.rotation.x=-1.53*d.lids[i];pivotWeb(lid,+i<3?25.22:29.12,.85,2.45+2.05*(i%3))
  }
 }
 let best=1.001;d.target=null;
 for(const spot of placesWeb){
  const [zone,a,b,r,key]=spot,m=spot.marker;
  if(!m)continue;
  m.visible=zone===d.zone&&!(visits.has(key)&&(key==='seal'||key.startsWith('box')));
  if(!m.visible)continue;
  const k=hypot(a-d.x,b-d.z)/r;m.rotation.y=ct*1.9;
  m.position.y=cityHeight(a,b,zone)+1.78+sin(ct*2.5+a)*.105;
  if(k<.46)m.visible=false;
  if(k<best){best=k;d.target=spot}
 }
 if(d.target!==d.last){d.last=d.target;$('interact').hidden=!d.target;if(d.target)$('interact').textContent='E　'+d.target[5]}
 $('cityNote').hidden=ct>d.note;
 const u=(ct-(d.impact??-10))*.84;
 powerWeb.visible=u<1;
 if(u<1){powerWeb.scale.setScalar(.4+3*u);powerWeb.material.opacity=.9*(1-u)}
 for(let i=0;i<sparkPos.count;i++){
  const t=i*42+ct*.18,k=(i*.73+ct*.115)%1,r=2+(i*17.34)%15;
  sparkPos.setXYZ(i,Math.round(d.x/12)*12+cos(t)*r,d.y+k*5,Math.round(d.z/12)*12+sin(t)*r)
 }
 sparkPos.needsUpdate=true;render.render(scene,cam)
}

function heroAsset(spec){
 if(!residents.has(spec.id))residents.set(spec.id,spec.profile==='guichao-r1'?loadSkin(spec):loadActor(spec));
 return residents.get(spec.id)
}
async function openResidence(){
 await Promise.all([heroAsset(actors.find(a=>a.id===hero)),loadDistrict(1),loadDistrict(2)]);
 stopRun();showScreen('city');off($('hud'));world.visible=false;residence.visible=true;on($('residence'));
 scene.background.setHex(0x15323b);scene.fog.density=.004;
 if(visitor?.id!==hero){
  if(visitor){visitor.group.removeFromParent();visitor.releaseSkin?.()}
  visitor=heroRig(hero);residence.add(visitor.group)
 }
 await goZone(dwell.zone,dwell.x,dwell.z);cityFrame(.01);
}
function returnCity(){gateLoad('返回界外归庐',openResidence)}
async function adventure(chapter){
 if(!adventureReady){
  await Promise.all([mountain.materials(),...actors.map(heroAsset)]);buildWorld();adventureReady=true
 }
 off($('residence'));residence.visible=false;world.visible=true;home();
 if(chapter)begin(true)
}
function leaveTown(chapter){
 unlock();routesOpen(false);gateLoad(chapter?'进入苍梧山境':'整衣备剑',()=>adventure(chapter))
}
function cityControls(){
 $('role').onclick=()=>leaveTown(false);$('chapter').onclick=$('goFirst').onclick=()=>leaveTown(true);
 $('trip').onclick=()=>routesOpen(true);$('closeRoute').onclick=()=>routesOpen(false);
 $('interact').onclick=cityUse;$('toCity').onclick=returnCity;
 gatesWeb.forEach((e,i)=>{
  if(!i)return;
  const b=button(e[2],()=>jumpZone(i),$('routes')),desc=document.createElement('small');desc.textContent=e[3];b.appendChild(desc)
 });
 for(const event of ['keydown','pointerdown'])document.addEventListener(event,()=>{
  if(audio.ctx?.state==='suspended')audio.ctx.resume()
 },{capture:true});
 document.addEventListener('keydown',e=>{
  if(mode!=='city'||travelling)return;
  if(e.code==='Tab'){e.preventDefault();if(!e.repeat)routesOpen($('journeys').hidden);return}
  if(e.code==='Escape')routesOpen(false);
  if(!$('journeys').hidden)return;
  if(/^(Key[WASD]|Arrow|Shift)/.test(e.code))held.add(e.code);
  if(!e.repeat&&e.code==='KeyE')cityUse();
  if(!e.repeat&&e.code==='KeyC')leaveTown(false)
 });
 stage.addEventListener('wheel',e=>{if(mode==='city')dwell.zoom=clamp(dwell.zoom+Math.sign(e.deltaY)*.09,.66,1.68)});
 stage.addEventListener('pointerdown',e=>{
  if(mode!=='city'||travelling||!$('journeys').hidden)return;
  stage.setPointerCapture(e.pointerId);dwell.touch=[e.clientX,e.clientY]
 });
 stage.addEventListener('pointermove',e=>{if(dwell.touch)dwell.touch=[e.clientX,e.clientY]});
 const end=()=>dwell.touch=null;
 for(const k of ['pointercancel','lostpointercapture','pointerup'])stage.addEventListener(k,end);
 window.addEventListener('blur',end);
 const dial=$('joystick');
 function steer(e){
  const rect=dial.getBoundingClientRect(),x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2;
  const q=min(1,34/max(1,hypot(x,y)));
  dial.firstChild.style.transform='translate('+x*q+'px,'+y*q+'px)';
  for(const [code,v] of [['KeyA',-x],['KeyD',x],['KeyW',-y],['KeyS',y]])if(v>10)held.add(code);else held.delete(code)
 }
 dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);steer(e)};
 dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))steer(e)};
 dial.onlostpointercapture=()=>{for(const s of 'ASDW')held.delete('Key'+s);dial.firstChild.style.transform=''};
 for(const [name,code] of [['地图','Tab'],['暂停','Escape'],['闪身','Space'],['术 Q','KeyQ'],['术 R','KeyR'],['施放','KeyE']]){
  button(name,()=>{document.dispatchEvent(new KeyboardEvent('keydown',{code}));document.dispatchEvent(new KeyboardEvent('keyup',{code}))},dial.nextElementSibling)
 }
 stage.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||mode!=='play')return;
  e.preventDefault();stage.setPointerCapture(e.pointerId);
  stage.dispatchEvent(new MouseEvent('mousedown',{button:0,clientX:e.clientX,clientY:e.clientY}))
 });
 stage.addEventListener('lostpointercapture',e=>{if(e.pointerType==='touch')window.dispatchEvent(new MouseEvent('mouseup',{button:0}))});
 button('右键',()=>stage.dispatchEvent(new MouseEvent('mousedown',{button:2,clientX:(1+pointer.x)*innerWidth/2,clientY:(1-pointer.y)*innerHeight/2})),dial.nextElementSibling);
}
async function init(){
 controls();cityControls();
 const args=new URLSearchParams(location.search),enter=args.get('enter');
 if(['ling','mage','sun','flame'].includes(args.get('hero')))hero=args.get('hero');
 if(enter==='chapter'||enter==='heroes')await adventure(enter==='chapter');else await openResidence();
 off($('loading'));clock=performance.now();requestAnimationFrame(frame)
}
init().catch(e=>{console.error(e);failedEntry(e)});
