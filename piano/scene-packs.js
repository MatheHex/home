import {ART20_STYLES} from './themes.js?v=20261227.1';
import {STANDALONE_IMAGE_URLS} from './assets.js?v=20261227.1';
(()=>{/** Data-only scene packs. No network, storage, executable package content or DOM.
 * Hosts may inject decodeImage for actual image decoding before an install plan.
 */
const SCENE_PACK_LIMITS=Object.freeze({fileBytes:64*1024*1024,scenes:32,assets:128,imagePixels:4096*4096});
const FORMAT='manmandan-scene-pack',FIELDS=['background','palette','noteSkin','flash','motion'];
const plans=new WeakSet(),encoder=new TextEncoder();
const fail=message=>{throw new Error('场景包：'+message);};
function object(v,label){if(!v||typeof v!=='object'||Array.isArray(v)||Object.getPrototypeOf(v)!==Object.prototype)fail(label+'必须是普通对象');return v;}
function keys(v,allowed,label){object(v,label);for(const k of Object.keys(v))if(!allowed.includes(k))fail(label+'含不支持的字段 '+k);}
function text(v,label,max=80){if(typeof v!=='string'||!v.trim()||v.length>max||/[\u0000-\u001f\u007f]/.test(v))fail(label+'无效');return v;}
function id(v,label){text(v,label,96);if(!/^[a-z0-9][a-z0-9._/-]*$/.test(v)||v.split('/').some(p=>!p||p==='.'||p==='..'))fail(label+'无效');return v;}
function integer(v,label,min=1,max=Number.MAX_SAFE_INTEGER){if(!Number.isSafeInteger(v)||v<min||v>max)fail(label+'超出范围');return v;}
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){for(const value of Object.values(v))freeze(value);Object.freeze(v);}return v;}
function canonical(v){if(Array.isArray(v))return '['+v.map(canonical).join(',')+']';if(v&&typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';return JSON.stringify(v);}
function semver(v,label){text(v,label,32);if(!/^\d+\.\d+\.\d+$/.test(v))fail(label+'必须是三段版本号');return v.split('.').map(n=>integer(Number(n),label,0,99999));}
function atLeast(current,required){for(let i=0;i<3;i++){if(current[i]!==required[i])return current[i]>required[i];}return true;}
async function digestHex(bytes,digest){const out=digest?await digest(bytes):await globalThis.crypto?.subtle?.digest('SHA-256',bytes);if(out===undefined)fail('当前环境无法计算资源摘要');const value=typeof out==='string'?out.toLowerCase():Array.from(new Uint8Array(out instanceof Uint8Array?out.buffer.slice(out.byteOffset,out.byteOffset+out.byteLength):out),n=>n.toString(16).padStart(2,'0')).join('');if(!/^[a-f0-9]{64}$/.test(value))fail('摘要计算结果无效');return value;}
function decodeBase64(s,expected){
  if(typeof s!=='string'||!s.length||s.length%4||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))fail('资源不是规范Base64编码');
  const pad=s.endsWith('==')?2:s.endsWith('=')?1:0,length=s.length/4*3-pad;
  if(length!==expected)fail('资源声明字节数与编码不符');
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  if((pad===2&&(alphabet.indexOf(s.at(-3))&15))||(pad===1&&(alphabet.indexOf(s.at(-2))&3)))fail('资源Base64填充位无效');
  let binary;try{binary=globalThis.atob(s);}catch{fail('资源Base64无法解码');}
  const bytes=new Uint8Array(length);for(let i=0;i<length;i++)bytes[i]=binary.charCodeAt(i);return bytes;
}
const ascii=(b,p,n)=>String.fromCharCode(...b.subarray(p,p+n));
const u32be=(b,p)=>((b[p]*0x1000000)+(b[p+1]<<16)+(b[p+2]<<8)+b[p+3])>>>0;
const u32le=(b,p)=>(b[p]+(b[p+1]<<8)+(b[p+2]<<16)+(b[p+3]*0x1000000))>>>0;
function imageHeader(b,mime){
  if(mime==='image/png'){
    if(b.length<45||![137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v)||u32be(b,8)!==13||ascii(b,12,4)!=='IHDR')fail('PNG签名或IHDR无效');
    let p=8,ended=false,hasData=false;
    while(p<b.length){if(p+12>b.length)fail('PNG数据截断');const n=u32be(b,p),kind=ascii(b,p+4,4);if(n>b.length-p-12)fail('PNG区块长度无效');if(kind==='IDAT'&&n>0)hasData=true;p+=n+12;if(kind==='IEND'){if(n!==0||p!==b.length)fail('PNG结束区块无效');ended=true;break;}}
    if(!ended||!hasData)fail('PNG缺少图像数据或结束区块');return {width:u32be(b,16),height:u32be(b,20)};
  }
  if(mime!=='image/webp')fail('仅支持PNG和WebP图片');
  if(b.length<30||ascii(b,0,4)!=='RIFF'||ascii(b,8,4)!=='WEBP'||u32le(b,4)+8!==b.length)fail('WebP签名或长度无效');
  let p=12,size,content=false;
  while(p<b.length){if(p+8>b.length)fail('WebP区块截断');const kind=ascii(b,p,4),n=u32le(b,p+4),o=p+8;if(n>b.length-o)fail('WebP区块长度无效');
    if(kind==='ANIM'||kind==='ANMF')fail('场景资源不支持动画图片');
    if(kind==='VP8X'){if(n!==10||(b[o]&2))fail('WebP扩展头无效或包含动画');size={width:1+b[o+4]+(b[o+5]<<8)+(b[o+6]<<16),height:1+b[o+7]+(b[o+8]<<8)+(b[o+9]<<16)};}
    if(kind==='VP8L'){if(n<5||b[o]!==47)fail('WebP无损头无效');const found={width:1+b[o+1]+((b[o+2]&63)<<8),height:1+(b[o+2]>>6)+(b[o+3]<<2)+((b[o+4]&15)<<10)};if(!size)size=found;content=true;}
    if(kind==='VP8 '){if(n<10||b[o+3]!==157||b[o+4]!==1||b[o+5]!==42)fail('WebP有损头无效');const found={width:(b[o+6]+(b[o+7]<<8))&16383,height:(b[o+8]+(b[o+9]<<8))&16383};if(!size)size=found;content=true;}
    p=o+n+(n&1);if(p>b.length)fail('WebP填充截断');
  }
  if(!size||!content||p!==b.length)fail('WebP缺少图像内容');return size;
}
function sourceObject(input){let value=input;if(typeof input==='string'){if(input.length>SCENE_PACK_LIMITS.fileBytes||encoder.encode(input).length>SCENE_PACK_LIMITS.fileBytes)fail('文件超过64MiB');try{value=JSON.parse(input);}catch{fail('文件不是有效JSON');}}else{let json;try{json=JSON.stringify(input);}catch{fail('输入不能序列化');}if(!json||json.length>SCENE_PACK_LIMITS.fileBytes||encoder.encode(json).length>SCENE_PACK_LIMITS.fileBytes)fail('文件超过64MiB');value=JSON.parse(json);}return value;}

async function validateScenePack(input,{catalog,digest,appVersion='11.25.0',decodeImage}={}){
  const p=sourceObject(input);keys(p,['format','formatVersion','id','name','revision','requires','scenes','assets'],'根对象');
  if(p.format!==FORMAT||p.formatVersion!==1)fail('不支持的格式或格式版本');
  id(p.id,'包ID');text(p.name,'包名称');integer(p.revision,'包修订号');keys(p.requires,['appVersion','renderers'],'兼容声明');
  if(!atLeast(semver(appVersion,'应用版本'),semver(p.requires.appVersion,'最低应用版本')))fail('此包需要更新版本的慢慢弹');
  if(typeof catalog==='function')catalog=catalog(p.id);
  object(catalog,'能力目录');const capabilities=catalog.capabilities??catalog;object(capabilities,'组件能力目录');object(catalog.requiredAssets,'可信资源依赖目录');const choices={};for(const field of FIELDS){const list=capabilities[field];if(!Array.isArray(list)&&!(list instanceof Set))fail('能力目录缺少 '+field);choices[field]=new Set(list);object(catalog.requiredAssets[field],'可信资源依赖 '+field);}
  if(catalog.requiredCovers!==undefined)object(catalog.requiredCovers,'可信封面目录');
  if(!Array.isArray(p.requires.renderers)||new Set(p.requires.renderers).size!==p.requires.renderers.length)fail('渲染能力声明无效或重复');
  for(const renderer of p.requires.renderers)if(!choices.flash.has(renderer)||renderer==='none')fail('未知渲染能力 '+renderer);
  if(!Array.isArray(p.scenes)||!p.scenes.length||p.scenes.length>SCENE_PACK_LIMITS.scenes)fail('场景数量必须为1至32');
  if(catalog.scenes&&catalog.scenes.length!==p.scenes.length)fail('此场景包清单不完整或含其他场景');
  object(p.assets,'资源表');const assetIds=Object.keys(p.assets);if(!assetIds.length||assetIds.length>SCENE_PACK_LIMITS.assets)fail('资源数量必须为1至128');
  const unique=new Set(),usedAssets=new Set(),usedRenderers=new Set(),scenes=[];
  for(const s of p.scenes){
    keys(s,['id','name','recipe','noteVariants','cover','assets'],'场景');id(s.id,'场景ID');if(unique.has(s.id))fail('场景ID重复 '+s.id);unique.add(s.id);text(s.name,'场景名称');
    keys(s.recipe,FIELDS,'场景配方');const recipe={};for(const field of FIELDS){if(typeof s.recipe[field]!=='string'||!choices[field].has(s.recipe[field]))fail('场景配方包含未知 '+field+'：'+s.recipe[field]);recipe[field]=s.recipe[field];}
    if(recipe.flash!=='none')usedRenderers.add(recipe.flash);
    const noteVariants=s.noteVariants??[recipe.noteSkin];if(!Array.isArray(noteVariants)||!noteVariants.length||noteVariants.length>16||new Set(noteVariants).size!==noteVariants.length||noteVariants.some(n=>!choices.noteSkin.has(n))||!noteVariants.includes(recipe.noteSkin))fail('音条变体无效');
    id(s.cover,'封面资源ID');if(!Array.isArray(s.assets)||!s.assets.length||s.assets.length>128||new Set(s.assets).size!==s.assets.length||!s.assets.includes(s.cover))fail('场景资源引用无效');
    if(catalog.requiredCovers!==undefined&&catalog.requiredCovers[s.id]!==s.cover)fail('封面或场景ID不在支持目录中');
    if(catalog.scenes){
      // The app supplies the five linked controls. An image update must match
      // those controls and all offered note variants for this exact scene.
      const original=catalog.scenes.find(scene=>scene.id===s.id);
      if(!original||canonical(recipe)!==canonical(original.recipe)||canonical(noteVariants)!==canonical(original.noteVariants))fail('配方或音条变体与场景不匹配 '+s.id);
    }
    const required=new Set([s.cover]);
    const requireComponent=(field,value)=>{const refs=catalog.requiredAssets[field][value];if(!Array.isArray(refs)||new Set(refs).size!==refs.length)fail('可信目录缺少资源依赖 '+field+':'+value);for(const ref of refs){id(ref,'可信资源ID');required.add(ref);}};
    for(const field of FIELDS)requireComponent(field,recipe[field]);for(const variant of noteVariants)requireComponent('noteSkin',variant);
    for(const resource of required)if(!s.assets.includes(resource))fail('缺少必需资源引用 '+resource);
    for(const resource of s.assets){id(resource,'资源ID');if(!required.has(resource))fail('场景包含不需要的资源 '+resource);if(!Object.hasOwn(p.assets,resource))fail('缺少场景资源 '+resource);usedAssets.add(resource);}
    scenes.push({id:s.id,name:s.name,recipe,noteVariants:[...noteVariants],cover:s.cover,assets:[...s.assets].sort()});
  }
  if(canonical([...usedRenderers].sort())!==canonical([...p.requires.renderers].sort()))fail('渲染能力声明与场景使用情况不符');
  const assets={};let totalBytes=0;
  for(const resource of assetIds.sort()){
    id(resource,'资源ID');if(!usedAssets.has(resource))fail('包包含未引用资源 '+resource);
    const a=p.assets[resource];keys(a,['mime','bytes','width','height','sha256','base64'],'资源');
    if(!['image/png','image/webp'].includes(a.mime))fail('资源类型仅支持PNG和WebP');integer(a.bytes,'资源字节数',1,SCENE_PACK_LIMITS.fileBytes);integer(a.width,'资源宽度');integer(a.height,'资源高度');
    if(a.width*a.height>SCENE_PACK_LIMITS.imagePixels)fail('图片像素超过4096²');if(typeof a.sha256!=='string'||!/^[a-f0-9]{64}$/.test(a.sha256))fail('资源SHA256无效');
    totalBytes+=a.bytes;if(totalBytes>SCENE_PACK_LIMITS.fileBytes)fail('资源总字节数超过64MiB');
    const bytes=decodeBase64(a.base64,a.bytes),size=imageHeader(bytes,a.mime);if(size.width!==a.width||size.height!==a.height)fail('图片尺寸与声明不符');
    if(await digestHex(bytes,digest)!==a.sha256)fail('资源SHA256不符 '+resource);
    if(decodeImage!==undefined){if(typeof decodeImage!=='function')fail('图片解码器无效');let decoded;try{decoded=await decodeImage(bytes,a.mime);}catch{fail('图片无法解码 '+resource);}if(decoded?.width!==a.width||decoded?.height!==a.height)fail('实际解码尺寸与声明不符 '+resource);}
    assets[resource]={mime:a.mime,bytes:a.bytes,width:a.width,height:a.height,sha256:a.sha256,base64:a.base64};
  }
  return freeze({format:FORMAT,formatVersion:1,id:p.id,name:p.name,revision:p.revision,requires:{appVersion:p.requires.appVersion,renderers:[...p.requires.renderers].sort()},scenes,assets});
}

async function fingerprintScenePack(pack,{digest}={}){const assets=Object.fromEntries(Object.entries(pack.assets).map(([key,{base64,...a}])=>[key,a]));return digestHex(encoder.encode(canonical({...pack,assets})),digest);}
function summary(record){return record?{id:record.pack.id,name:record.pack.name,revision:record.pack.revision,fingerprint:record.fingerprint}:null;}
async function prepareScenePackImport(input,{library,catalog,digest,appVersion,decodeImage}={}){
  if(!library||typeof library.get!=='function')fail('缺少场景库');const pack=await validateScenePack(input,{catalog,digest,appVersion,decodeImage}),fingerprint=await fingerprintScenePack(pack,{digest}),existing=await library.get(pack.id);
  const kind=!existing?'install':fingerprint===existing.fingerprint?'identical':pack.revision<existing.pack.revision?'older':pack.revision===existing.pack.revision?'conflict':'update';
  const plan=freeze({kind,pack,fingerprint,expectedFingerprint:existing?.fingerprint??null,existing:summary(existing),summary:{name:pack.name,revision:pack.revision,sceneCount:pack.scenes.length,assetCount:Object.keys(pack.assets).length,resourceBytes:Object.values(pack.assets).reduce((n,a)=>n+a.bytes,0)}});plans.add(plan);return plan;
}
async function commitScenePackImport(plan,{library}={}){
  if(!plans.has(plan)||!library||typeof library.commit!=='function')fail('导入计划无效');
  if(!['install','update'].includes(plan.kind))return {status:'unchanged',record:await library.get(plan.pack.id),reason:plan.kind};
  const record=await library.commit({pack:plan.pack,fingerprint:plan.fingerprint,expectedFingerprint:plan.expectedFingerprint});return {status:plan.kind==='install'?'installed':'updated',record};
}
function createMemoryScenePackLibrary({beforeCommit,clock=()=>Date.now()}={}){
  const records=new Map();let commits=0;
  return Object.freeze({get:id=>records.get(id)??null,list:()=>[...records.values()],get commitCount(){return commits;},
    async commit({pack,fingerprint,expectedFingerprint}){
      const matches=()=>((records.get(pack.id)?.fingerprint??null)===expectedFingerprint);
      if(!matches())fail('场景库已变化，请重新预检');
      const next=freeze({pack,fingerprint,installedAt:clock(),persisted:false});
      if(beforeCommit)await beforeCommit(next);
      if(!matches())fail('场景库已变化，请重新预检');records.set(pack.id,next);commits++;return next;
    }
  });
}

const ART20_APP_VERSION='11.25.1';
const fields=['background','palette','noteSkin','flash','motion'];
const ART20_PACK_CATALOG=Object.freeze({
 capabilities:Object.fromEntries(fields.map(field=>[field,ART20_STYLES.map(s=>s.recipe[field])])),
 requiredCovers:Object.fromEntries(ART20_STYLES.map(s=>[s.id,'art31/'+s.number+'/background'])),
 requiredAssets:Object.fromEntries(fields.map(field=>[field,Object.fromEntries(ART20_STYLES.map(s=>[s.recipe[field],field==='background'?['art31/'+s.number+'/background']:[]]))])),
});
const packIds=new Set(['manmandan.art20.all',...ART20_STYLES.map(s=>'manmandan.art20.'+s.number)]);
// BEGIN approved classic scene data
const CLASSIC_PACKS=freeze({
  "manmandan.scene.colorful":{
    format:"manmandan-scene-pack",
    formatVersion:1,
    id:"manmandan.scene.colorful",
    name:"炫彩场景",
    revision:1,
    requires:{"appVersion":"11.25.0","renderers":["court-gleam","forest-breath","gravity-lens","ink-breath","lake-refraction","sand-drift","scan-afterimage","stellar-veil","topology-wave"]},
    scenes:[
      {"id":"ink-resonance","name":"墨韵留声","recipe":{"background":"ink-paper","palette":"ink-porcelain","noteSkin":"ink-stud","flash":"ink-breath","motion":"gentle-press"},"noteVariants":["ink-stud","ink-seal","ink-layers"],"cover":"cover/ink-resonance","assets":["background/ink-paper","cover/ink-resonance","texture/ink-paper-grain"]},
      {"id":"sandgold-erosion","name":"沙金风蚀","recipe":{"background":"sandgold","palette":"sandstone-bronze","noteSkin":"sand-amber","flash":"sand-drift","motion":"weighted-press"},"noteVariants":["sand-amber","sand-inlay","sand-blades"],"cover":"cover/sandgold-erosion","assets":["background/sandgold","cover/sandgold-erosion","texture/mineral-grain"]},
      {"id":"spectral-topology","name":"光谱拓扑","recipe":{"background":"spectral-field","palette":"spectral-glass","noteSkin":"spectral-core","flash":"topology-wave","motion":"gentle-press"},"noteVariants":["spectral-core","spectral-latch","spectral-rails"],"cover":"cover/spectral-topology","assets":["background/spectral-field","cover/spectral-topology"]},
      {"id":"gravity-mercury","name":"引力水银","recipe":{"background":"mercury-void","palette":"mercury-chrome","noteSkin":"mercury-mirror","flash":"gravity-lens","motion":"weighted-press"},"noteVariants":["mercury-mirror","mercury-frame","mercury-facet"],"cover":"cover/gravity-mercury","assets":["background/mercury-void","cover/gravity-mercury"]},
      {"id":"analog-afterimage","name":"磁带余像","recipe":{"background":"analog-grain","palette":"analog-ivory","noteSkin":"analog-foil","flash":"scan-afterimage","motion":"gentle-press"},"noteVariants":["analog-foil","analog-core","analog-sleeve"],"cover":"cover/analog-afterimage","assets":["background/analog-grain","cover/analog-afterimage"]},
      {"id":"lake","name":"烟湖琴案","recipe":{"background":"lake","palette":"ivory-satin","noteSkin":"classic","flash":"lake-refraction","motion":"gentle-press"},"noteVariants":["classic"],"cover":"cover/lake","assets":["background/lake","cover/lake","texture/moonwhite-reflection"]},
      {"id":"stellar","name":"午夜薄纱","recipe":{"background":"stellar","palette":"midnight-glass","noteSkin":"classic","flash":"stellar-veil","motion":"porcelain-lift"},"noteVariants":["classic"],"cover":"cover/stellar","assets":["background/stellar","cover/stellar","texture/glass-reflection"]},
      {"id":"forest","name":"静苔雾林","recipe":{"background":"forest","palette":"jade-porcelain","noteSkin":"classic","flash":"forest-breath","motion":"gentle-press"},"noteVariants":["classic"],"cover":"cover/forest","assets":["background/forest","cover/forest","texture/porcelain-glaze"]},
      {"id":"court","name":"借景斜廊","recipe":{"background":"court","palette":"walnut-brass","noteSkin":"classic","flash":"court-gleam","motion":"gentle-press"},"noteVariants":["classic"],"cover":"cover/court","assets":["background/court","cover/court","texture/walnut-basecolor"]}
    ]
  },
  "manmandan.scene.ordinary":{
    format:"manmandan-scene-pack",
    formatVersion:1,
    id:"manmandan.scene.ordinary",
    name:"普通场景",
    revision:1,
    requires:{"appVersion":"11.25.0","renderers":["abyss-medusa","aurora-plume","enamel-butterfly","ink-fan","prism-bloom","silk-resonance"]},
    scenes:[
      {"id":"crystal","name":"折光琉庭","recipe":{"background":"crystal","palette":"crystal-glass","noteSkin":"crystal-ribbon","flash":"prism-bloom","motion":"spring-return"},"noteVariants":["crystal-ribbon"],"cover":"cover/crystal","assets":["background/crystal","cover/crystal","effect/prism-bloom"]},
      {"id":"aurora","name":"绢光云汐","recipe":{"background":"aurora","palette":"aurora-enamel","noteSkin":"aurora-silk","flash":"aurora-plume","motion":"velvet-pulse"},"noteVariants":["aurora-silk"],"cover":"cover/aurora","assets":["background/aurora","cover/aurora","effect/aurora-plume"]},
      {"id":"cloisonne","name":"珐华游园","recipe":{"background":"cloisonne","palette":"peacock-enamel","noteSkin":"enamel-cell","flash":"enamel-butterfly","motion":"weighted-press"},"noteVariants":["enamel-cell"],"cover":"cover/cloisonne","assets":["background/cloisonne","cover/cloisonne","texture/couture-enamel","effect/enamel-wing","effect/enamel-wire"]},
      {"id":"abyssal","name":"渊光织海","recipe":{"background":"abyssal","palette":"abyssal-glaze","noteSkin":"abyss-glass","flash":"abyss-medusa","motion":"tidal-return"},"noteVariants":["abyss-glass"],"cover":"cover/abyssal","assets":["background/abyssal","cover/abyssal","texture/couture-abyssal"]},
      {"id":"inkstone","name":"砚海流云","recipe":{"background":"inkstone","palette":"inkstone-silver","noteSkin":"ink-scroll","flash":"ink-fan","motion":"gentle-press"},"noteVariants":["ink-scroll"],"cover":"cover/inkstone","assets":["background/inkstone","cover/inkstone","texture/couture-inkstone","effect/ink-fan","effect/ink-gold-thread"]},
      {"id":"velour","name":"绛幕金霭","recipe":{"background":"velour","palette":"velour-gilt","noteSkin":"velvet-gilt","flash":"silk-resonance","motion":"weighted-press"},"noteVariants":["velvet-gilt"],"cover":"cover/velour","assets":["background/velour","cover/velour","texture/couture-velour"]}
    ]
  },
});
const CLASSIC_SLOTS=freeze({
  "background/ink-paper":37,
  "texture/ink-paper-grain":114,
  "background/sandgold":38,
  "texture/mineral-grain":115,
  "background/spectral-field":39,
  "background/mercury-void":40,
  "background/analog-grain":41,
  "background/lake":57,
  "texture/moonwhite-reflection":53,
  "background/stellar":58,
  "texture/glass-reflection":54,
  "background/forest":59,
  "texture/porcelain-glaze":55,
  "background/court":60,
  "texture/walnut-basecolor":56,
  "background/crystal":61,
  "effect/prism-bloom":65,
  "background/aurora":63,
  "effect/aurora-plume":67,
  "background/cloisonne":90,
  "texture/couture-enamel":86,
  "effect/enamel-wing":99,
  "effect/enamel-wire":100,
  "background/abyssal":91,
  "texture/couture-abyssal":87,
  "background/inkstone":92,
  "texture/couture-inkstone":88,
  "effect/ink-fan":101,
  "effect/ink-gold-thread":102,
  "background/velour":93,
  "texture/couture-velour":89
});
// END approved classic scene data

// Only the trusted manifest can map data to renderer slots. The file provides
// static PNG/WebP bytes, never paths, style names, shader or script sources.
function packCatalog(id){
  if(packIds.has(id))return ART20_PACK_CATALOG;
  if(!Object.hasOwn(CLASSIC_PACKS,id))fail('请选择炫彩场景、普通场景或二十种画风的完整包，或二十种画风的单套包。');
  const {scenes}=CLASSIC_PACKS[id];
  const requiredAssets=Object.fromEntries(FIELDS.map(field=>[field,{}]));
  for(const {recipe,noteVariants,assets} of scenes){
    requiredAssets.background[recipe.background]=assets.filter(key=>key.startsWith('background/')||key.startsWith('cover/'));
    requiredAssets.palette[recipe.palette]=assets.filter(key=>key.startsWith('texture/'));
    requiredAssets.flash[recipe.flash]=assets.filter(key=>key.startsWith('effect/'));
    requiredAssets.motion[recipe.motion]=[];
    for(const note of noteVariants)requiredAssets.noteSkin[note]=[];
  }
  return {
    scenes,requiredAssets,
    capabilities:Object.fromEntries(FIELDS.map(field=>[field,Object.keys(requiredAssets[field])])),
    requiredCovers:Object.fromEntries(scenes.map(scene=>[scene.id,scene.cover])),
  };
}
// Assemble exact v1 downloads on demand. The 18 large originals are already
// installed via assets.js, as same-origin pictures or offline data URLs.
async function builtInImage(slot,asset,win){
  const source=STANDALONE_IMAGE_URLS[slot],prefix='data:'+asset.mime+';base64,';
  if(source?.startsWith(prefix))return source.slice(prefix.length);
  const response=await win.fetch(source,{mode:'same-origin',redirect:'error'});
  if(!response.ok)fail('无法读取内置图片，请稍后重试。');
  const blob=await response.blob();
  if(blob.size!==asset.bytes)fail('内置图片与包清单不一致，请刷新后重试。');
  return new Promise((resolve,reject)=>{
    const reader=new win.FileReader();
    reader.onload=()=>resolve(reader.result.slice(reader.result.indexOf(',')+1));
    reader.onerror=reader.onabort=()=>reject(Error('内置图片读取失败。'));
    reader.readAsDataURL(blob);
  });
}
async function assembleClassicPack(template,win,options){
  const {CLASSIC_ASSETS}=await import('./scene-classic.js?v=20261227.1');
  const assets={};
  for(const scene of template.scenes)for(const key of scene.assets){
    const asset=CLASSIC_ASSETS[key];
    assets[key]=asset.base64?asset:{...asset,base64:await builtInImage(CLASSIC_SLOTS[key],asset,win)};
  }
  // Verify the assembled bytes, preserving the original artist's field order.
  const json=JSON.stringify({...template,assets});
  await validateScenePack(json,options);
  return new Blob([json],{type:'application/json'});
}
/** An IndexedDB transaction owns compare-and-swap and the complete package.
 * Unsupported/denied storage is explicitly session-only. A failed disk commit
 * is never relabelled as durable success and never replaces an older record. */
function createArt20SceneLibrary({indexedDB,clock=()=>Date.now()}={}){
 // Some file previews and strict privacy contexts reject property access
 // itself. A missing optional scene store must not prevent piano startup.
 if(indexedDB===undefined)try{indexedDB=globalThis.indexedDB;}catch{indexedDB=null;}
 const memory=createMemoryScenePackLibrary({clock});let opening,db,disposed=false,activeRecords=[];
 const open=()=>opening??=new Promise(resolve=>{
   if(!indexedDB||disposed){resolve(null);return;}
   let request,degraded=false;try{request=indexedDB.open('pianoroll:art20-packs:v1',1);}catch{resolve(null);return;}
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('packs'))request.result.createObjectStore('packs',{keyPath:'id'});};
   request.onsuccess=()=>{if(disposed||degraded){request.result.close();resolve(null);return;}db=request.result;db.onversionchange=()=>{db.close();db=null;};resolve(db);};
   request.onerror=()=>{degraded=true;resolve(null);};request.onblocked=()=>{degraded=true;resolve(null);};
 });
 const read=async(method,id)=>{const database=await open();if(!database)return method==='get'?memory.get(id):memory.list();return new Promise((resolve,reject)=>{
   try{const transaction=database.transaction('packs','readonly'),request=transaction.objectStore('packs')[method](...(method==='get'?[id]:[]));
     let value;request.onsuccess=()=>{value=request.result;};transaction.oncomplete=()=>resolve(value??(method==='get'?null:[]));transaction.onabort=transaction.onerror=()=>reject(Error('场景库读取失败，原有内容保留。'));
   }catch{reject(Error('场景库暂不可读，原有内容保留。'));}
 });};
 return Object.freeze({get:id=>read('get',id),list:async()=>(await read('getAll')).filter(row=>row.pack),
   async installedIds(){
     // Avoid reading the large @active snapshot twice on each app startup.
     return await open()?(await read('getAllKeys')).filter(key=>key!=='@active'):memory.list().map(row=>row.pack.id);
   },
   async getActive(){const database=await open();return database?(await read('get','@active'))?.records??[]:activeRecords;},
   async setActive(records){
     const database=await open();if(!database){activeRecords=records;return {persisted:false};}
     return new Promise((resolve,reject)=>{let transaction;try{transaction=database.transaction('packs','readwrite');transaction.objectStore('packs').put({id:'@active',records});transaction.oncomplete=()=>resolve({persisted:true});transaction.onabort=transaction.onerror=()=>reject(Error('使用中的素材未能保存，原有外观保留。'));}catch{try{transaction?.abort();}catch{}reject(Error('使用中的素材未能保存，原有外观保留。'));}});
   },
   async commit({pack,fingerprint,expectedFingerprint}){
     if(disposed)throw Error('场景库已关闭');const database=await open();
     if(!database)return memory.commit({pack,fingerprint,expectedFingerprint});
     return new Promise((resolve,reject)=>{
       let transaction,next,problem;
       try{transaction=database.transaction('packs','readwrite');const store=transaction.objectStore('packs'),request=store.get(pack.id);
         request.onsuccess=()=>{
           if((request.result?.fingerprint??null)!==expectedFingerprint){problem='场景库已变化，请重新预检';transaction.abort();return;}
           next={id:pack.id,pack,fingerprint,installedAt:clock(),persisted:true};store.put(next);
         };
         transaction.oncomplete=()=>resolve(next);
         transaction.onabort=transaction.onerror=()=>reject(Error(problem||'场景包保存失败，原有内容保留；请检查本机可用空间。'));
       }catch{try{transaction?.abort();}catch{}reject(Error('场景包保存失败，原有内容保留。'));}
     });
   },dispose(){disposed=true;db?.close();db=null;},
 });
}
async function decodeArt20Image(bytes,mime,win=globalThis){
 const blob=new Blob([bytes],{type:mime});
 if(typeof win.createImageBitmap==='function'){
   const image=await win.createImageBitmap(blob);try{return {width:image.width,height:image.height};}finally{image.close();}
 }
 const url=win.URL.createObjectURL(blob);
 try{return await new Promise((resolve,reject)=>{const image=new win.Image();let settled=false;
   const finish=(error)=>{if(settled)return;settled=true;win.clearTimeout(timer);image.onload=image.onerror=null;image.removeAttribute?.('src');error?reject(error):resolve({width:image.naturalWidth,height:image.naturalHeight});};
   const timer=win.setTimeout(()=>finish(Error('图片解码超时')),12000);
   image.onload=()=>{const size={width:image.naturalWidth,height:image.naturalHeight};if(!size.width||!size.height){finish(Error('图片无效'));return;}if(!settled){settled=true;win.clearTimeout(timer);image.onload=image.onerror=null;image.removeAttribute?.('src');resolve(size);}};
   image.onerror=()=>finish(Error('图片解码失败'));image.src=url;
 });}finally{win.URL.revokeObjectURL(url);}
}
function createArt20PackManager({document:doc,window:win=globalThis,library=createArt20SceneLibrary(),decodeImage=(b,m)=>decodeArt20Image(b,m,win),digest}={}){
 let disposed=false,committing=false,exporting=false,sequence=0,plan,urls=[];const removers=[];
 let restoring=true,checking=false,hasInstalled=false;
 const options={library,catalog:packCatalog,appVersion:ART20_APP_VERSION,decodeImage,digest};
 const byId=id=>doc?.getElementById(id),status=message=>{if(!disposed&&byId('art20PackStatus'))byId('art20PackStatus').textContent=message;};
 const listen=(node,type,callback)=>{if(!node)return;node.addEventListener(type,callback);removers.push(()=>node.removeEventListener(type,callback));};
 const syncUse=()=>{
   const use=byId('art20PackUse');
   if(use&&!disposed)use.disabled=restoring||checking||committing||!!plan||!hasInstalled;
 };
 const clearPlan=()=>{plan=undefined;if(byId('art20PackConfirm'))byId('art20PackConfirm').hidden=true;syncUse();};
 const buildUrls=records=>{
   const wanted=new Map();
   for(const {pack} of [...records].sort((a,b)=>a.installedAt-b.installedAt)){
     if(Object.hasOwn(CLASSIC_PACKS,pack.id)){
       for(const scene of CLASSIC_PACKS[pack.id].scenes)for(const key of scene.assets){
         const style=key===scene.cover?'--scene-cover-'+scene.id:'--standalone-image-'+CLASSIC_SLOTS[key];
         wanted.set(style,pack.assets[key]);
       }
     }else for(const scene of pack.scenes){
       const n=ART20_STYLES.find(s=>s.id===scene.id)?.number;
       if(n)wanted.set('--art20-background-'+n,pack.assets[scene.cover]);
     }
   }
   const next=[];
   try{
     for(const [style,asset] of wanted){
       const bytes=decodeBase64(asset.base64,asset.bytes);
       next.push({style,url:win.URL.createObjectURL(new Blob([bytes],{type:asset.mime}))});
     }
     return next;
   }catch(error){for(const item of next)win.URL.revokeObjectURL(item.url);throw error;}
 };
 const applyUrls=next=>{
   const old=urls;for(const {style}of old)doc?.body?.style?.removeProperty(style);
   for(const {style,url}of next)doc?.body?.style?.setProperty(style,`url("${url}")`);
   urls=next;for(const {url}of old)win.URL.revokeObjectURL(url);
 };
 const prepare=async(input,{token:ownedToken}={})=>{
   if(committing)throw Error('当前场景包正在保存，请稍候。');
   const token=ownedToken??++sequence;if(token!==sequence)return null;clearPlan();status('正在校验场景、资源和兼容能力…');
   const next=await prepareScenePackImport(input,options);
   if(disposed||token!==sequence)return null;
   // Another tab may have installed this pack after our initial inventory.
   if(next.existing)hasInstalled=true;
   plan=next;syncUse();
   const summary=byId('art20PackSummary'),details=byId('art20PackDetails');
   const change=next.kind==='install'?'新增':next.kind==='update'?'更新 v'+next.existing.revision+' →':'';
   if(summary)summary.textContent=next.summary.name+' · '+next.summary.sceneCount+' 套 · '+change+' v'+next.summary.revision;
   if(details)details.textContent=next.pack.scenes.map(scene=>scene.name).join('、')+'\n'+next.summary.assetCount+' 张图片已解码，资源共 '+(next.summary.resourceBytes/1048576).toFixed(2)+' MiB。确认后仅安装，不切换当前搭配。';
   const confirm=byId('art20PackConfirm'),commit=byId('art20PackCommit');if(confirm)confirm.hidden=false;if(commit)commit.disabled=!['install','update'].includes(next.kind);
   status(({identical:'此包已安装，内容相同，无需重复导入。',older:'这是较旧版本，当前版本保留。',conflict:'相同修订号的内容不同，请使用新修订版本。'})[next.kind]??'预检通过，请确认导入。');
   return next;
 };
 const commit=async()=>{
   if(!plan||disposed)throw Error('请先预检场景包');if(committing)throw Error('当前场景包正在保存，请稍候。');
   const selected=plan,token=sequence;if(!['install','update'].includes(selected.kind))return commitScenePackImport(selected,{library});
   committing=true;for(const id of ['art20Import','art20PackCancel','art20PackCommit'])if(byId(id))byId(id).disabled=true;
   try{
     if(disposed||token!==sequence)throw Error('导入已取消');
     const result=await commitScenePackImport(selected,{library});
     if(result.status==='unchanged'||disposed)return result;
     hasInstalled=true;clearPlan();
     status(selected.summary.name+'已安装'+(result.record.persisted?'并保存在本机。':'，仅本次有效。此浏览器未允许本机保存。')+' 当前外观保持不变。点“使用已导入素材”启用。');
     return result;
   }
   finally{committing=false;syncUse();if(!disposed)for(const id of ['art20Import','art20PackCancel'])if(byId(id))byId(id).disabled=false;}
 };
 const validateRecords=async records=>{
   const valid=[];
   for(const row of records){
     const pack=await validateScenePack(row.pack,options);
     if((row.id!==undefined&&row.id!==pack.id)||await fingerprintScenePack(pack,options)!==row.fingerprint)fail('本地场景包与安装记录不符。');
     valid.push({...row,pack});
   }
   return valid;
 };
 const activate=async()=>{
   if(disposed||committing||checking||restoring||plan)throw Error('请先完成当前导入');
   const token=++sequence;committing=true;syncUse();let next=[];
   const pick=byId('art20Import');if(pick)pick.disabled=true;
   status('正在校验和启用已安装的素材…');
   try{
     const records=await validateRecords(await library.list());
     if(disposed||token!==sequence)throw Error('素材启用已取消');
     next=buildUrls(records);
     const saved=await library.setActive?.(records);
     if(disposed||token!==sequence){for(const {url}of next)win.URL.revokeObjectURL(url);return false;}
     applyUrls(next);
     status('已使用导入素材'+(saved?.persisted?'，已在本机保存。':'，仅本次有效。')+' 画风和五个部件的选择保持不变。');
     return true;
   }catch(error){for(const {url}of next)win.URL.revokeObjectURL(url);throw error;}
   finally{committing=false;syncUse();if(pick&&!disposed)pick.disabled=false;}
 };
 const restore=async()=>{
   const token=sequence;
   try{
     const installed=await (library.installedIds?.()??library.list());
     hasInstalled=hasInstalled||installed.length>0;
     // Stored content is treated as untrusted too. Revalidate before CSS use.
     const valid=await validateRecords(await library.getActive?.()??[]);
     if(disposed)return false;
     // File selection during startup must not cancel the previous active
     // snapshot. It owns the message, while activation waits for restoration.
     if(valid.length)applyUrls(buildUrls(valid));
     if(token===sequence&&!exporting){
       if(valid.length)status('已恢复 '+valid.length+' 个本机场景包。可自由选择搭配。');
       else if(installed.length)status('已恢复 '+installed.length+' 个已安装场景包，尚未启用，当前使用内置素材。');
     }
     return true;
   }catch{if(!disposed&&token===sequence)status('部分本机场景包未能恢复，已保留内置素材。');return false;}
   finally{restoring=false;syncUse();}
 };
 listen(byId('art20Import'),'click',()=>byId('art20PackFile').click());
 listen(byId('art20PackFile'),'change',async event=>{
   const file=event.target.files?.[0];event.target.value='';
   if(!file||committing)return;
   const token=++sequence;checking=true;clearPlan();status('正在读取场景包…');
   try{
     if(file.size>SCENE_PACK_LIMITS.fileBytes)throw Error('场景包超过64MiB');
     const input=await file.text();
     if(disposed||token!==sequence)return;
     await prepare(input,{token});
   }catch(error){if(sequence===token&&!committing){clearPlan();status(error.message);}}
   finally{if(sequence===token){checking=false;syncUse();}}
 });
 listen(byId('art20PackCancel'),'click',()=>{if(committing)return;sequence++;clearPlan();status('已取消导入，当前搭配保持不变。');});
 listen(byId('art20PackCommit'),'click',async()=>{const button=byId('art20PackCommit');button.disabled=true;try{await commit();}catch(error){clearPlan();status(error.message);}});
 listen(byId('art20PackUse'),'click',async()=>{try{await activate();}catch(error){status(error.message);}});
 // The atelier mounts its export buttons after this module has initialized.
 listen(doc,'click',async event=>{
   const button=event.target.closest?.('[data-export-scene-pack]');
   if(!button||committing||exporting||disposed)return;
   const id='manmandan.scene.'+button.dataset.exportScenePack;
   if(!Object.hasOwn(CLASSIC_PACKS,id))return;
   const template=CLASSIC_PACKS[id],token=sequence;
   const buttons=doc.querySelectorAll('[data-export-scene-pack]');
   exporting=true;for(const item of buttons)item.disabled=true;
   if(!plan)status('正在校验并打包'+template.name+'…');
   try{
     const blob=await assembleClassicPack(template,win,options);
     if(disposed)return;
     const link=doc.createElement('a'),url=win.URL.createObjectURL(blob);
     try{
       link.download=template.name+'-v'+template.revision+'.pianoscene.json';
       link.href=url;link.hidden=true;doc.body.append(link);link.click();
       if(token===sequence&&!plan)status('已请求下载'+link.download+'（'+(blob.size/1048576).toFixed(2)+' MiB）。');
     }finally{
       link.remove();
       // Allow the browser to open the download before releasing its URL.
       win.setTimeout(()=>win.URL.revokeObjectURL(url),30000);
     }
   }catch(error){
     if(token===sequence)status('导出失败。'+(error.message?.startsWith('场景包')?error.message:'请检查内置素材是否完整，再重试。'));
   }finally{exporting=false;if(!disposed)for(const item of buttons)item.disabled=false;}
 });
 const ready=restore();
 return Object.freeze({prepare,commit,activate,ready,getDiagnostics:()=>({disposed,committing,pending:!!plan,activeBackgroundUrls:urls.length}),dispose(){if(disposed)return;sequence++;clearPlan();disposed=true;for(const remove of removers)remove();applyUrls([]);library.dispose?.();}});
}
if(typeof document!=='undefined'&&document.getElementById?.('art20Import'))createArt20PackManager({document,window});

})();
