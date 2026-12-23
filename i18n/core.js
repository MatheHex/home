/* MatheHex language layer: exact source-keyed translations, no translation service. */
(() => {
 "use strict";
 const script = document.currentScript;
 const mode = script?.dataset.localeMode || "full";
 const site = new URL("../", script.src || location.href);
 const langs = {zh:"zh-Hans",en:"en",es:"es"};
 const key = "mathehex.locale.v1";
 const messages = {
   zh:{label:"语言",fallback:"此项目保留原始中文内容。界面语言偏好将用于已翻译的页面。",partial:"尚未翻译的游戏和长篇档案保留中文原文。",home:"返回编辑部",legacy:"此作品仍使用中文原版。",sourceTitle:"原文（中文）"},
   en:{label:"Language",fallback:"This project retains its original Chinese content. Your language preference applies to translated pages.",partial:"Games and long archives not yet translated retain their original Chinese content.",home:"Back to Editorial",legacy:"This work remains in its original Chinese edition.",sourceTitle:"Original text (Chinese)"},
   es:{label:"Idioma",fallback:"Este proyecto conserva su contenido original en chino. Tu idioma se aplica a las páginas traducidas.",partial:"Los juegos y archivos extensos aún no traducidos conservan el original chino.",home:"Volver a la redacción",legacy:"Esta obra conserva su edición original en chino.",sourceTitle:"Texto original (chino)"}
 };
 const valid = v => Object.prototype.hasOwnProperty.call(langs,v);
 const readStored = () => {try{return localStorage.getItem(key)}catch(_){return null}};
 const url = new URL(location.href);
 let language = valid(url.searchParams.get("lang")) ? url.searchParams.get("lang") : valid(readStored()) ? readStored() : "zh";
 const dict = window.MatheHexCatalog || Object.create(null);
 const textCache = new WeakMap(), attrCache = new WeakMap(), linkCache = new WeakMap();
 const chinese = /[\u3400-\u9fff]/u;
 let localeBox, note, select, returnLink, scheduled = false, observer;
 const legacy = /\/(?:civilization|ember|flame|focus|guichao|huadao|ledger|nightfall|piano)(?:\/|$)/;
 const allowedAttr = ["title","aria-label","placeholder","alt"];
 const lookup = (s,lang=language) => {
   if (lang==="zh" || typeof s!=="string") return s;
   const t = s.trim(); const idx = lang==="en"?0:1;
   if(!t || !chinese.test(t)) return s;
   let out = Object.prototype.hasOwnProperty.call(dict,t) ? dict[t][idx] : null;
   if(out==null){
     let m;
     if((m=t.match(/^(\d+)\s*个副团$/)))out=m[1]+(lang==="en"?" subdivisions":" subdivisiones");
     else if((m=t.match(/^(\d+)\s*项$/)))out=m[1]+(lang==="en"?" records":" registros");
     else if((m=t.match(/^(\d+\s*\/\s*\d+)\s*个档案(.*)$/)))out=m[1]+(lang==="en"?" records":" registros")+lookup(m[2],lang);
     else if((m=t.match(/^(.*?)\s*(\d+)\s*个档案$/)))out=lookup(m[1],lang)+" "+m[2]+(lang==="en"?" records":" registros");
     else if((m=t.match(/^(.*?)\s*·\s*再点取消$/)))out=lookup(m[1],lang)+(lang==="en"?" · click again to clear":" · pulsa para borrar");
     else if((m=t.match(/^(.*?)\s*·\s*条件性方法（需依场景复核）$/)))out=m[1]+(lang==="en"?" · Conditional method (recheck in context)":" · Método condicional (revisar según contexto)");
     else if((m=t.match(/^(\d+)\s*个条目 · (\d+)\s*类$/)))out=m[1]+(lang==="en"?" records · ":" registros · ")+m[2]+(lang==="en"?" categories":" categorías");
     else if((m=t.match(/^ · (.+)$/)))out=" · "+lookup(m[1],lang);
   }
   if(out==null)return s;
   return s.replace(t,out);
 };
 const recordText = node => {
   const value=node.nodeValue;
   if (!value||!value.trim()||!node.parentElement||node.parentElement.closest("#mh-locale,script,style,pre,code,textarea,[contenteditable],[data-no-i18n]"))return;
   let record=textCache.get(node);
   if(!record||record.output!==value){record={source:value,output:value};textCache.set(node,record)}
   const out=lookup(record.source);
   if(out!==value)node.nodeValue=out;
   record.output=out;
 };
 function translateAttr(el,name) {
   if(!el.hasAttribute(name)||el.closest("#mh-locale,[data-no-i18n]"))return;
   const value=el.getAttribute(name);
   let records=attrCache.get(el); if(!records){records={};attrCache.set(el,records)}
   let record=records[name];
   if(!record||record.output!==value)record=records[name]={source:value,output:value};
   const out=lookup(record.source);if(out!==value)el.setAttribute(name,out);record.output=out;
 }
 function localUrl(a,original) {
   if(!original||original.startsWith("#")||a.hasAttribute("download")||a.hasAttribute("data-no-lang")||!/^https?:$/.test(location.protocol)) return null;
   try{
     const u=new URL(original,location.href);
     if(u.origin!==site.origin||!u.pathname.startsWith(site.pathname)||(!u.pathname.endsWith("/")&&!/\.html?$/i.test(u.pathname)))return null;
     u.searchParams.set("lang",language);return u;
   }catch(_){return null}
 }
 function links() {
   for (const a of document.querySelectorAll("a[href]")){
     let value=a.getAttribute("href"),old=linkCache.get(a);
     if(!old||old.output!==value){old={source:value,output:value};linkCache.set(a,old)}
     const dest=localUrl(a,old.source);
     if(!dest)continue;
     const out=dest.href;
     if(out!==value)a.setAttribute("href",out);
     old.output=out;
     if(mode==="full" && legacy.test(dest.pathname)&&language!=="zh"){a.setAttribute("data-mh-legacy","1");} else if(a.hasAttribute("data-mh-legacy")){
       a.removeAttribute("data-mh-legacy");
     }
   }
 }
 function translatePage(){
   scheduled=false;observer?.disconnect();
   document.documentElement.lang=langs[language];
   if(mode==="original"){
     document.body.setAttribute("lang","zh-Hans");
     const title=document.querySelector("title")?.firstChild;if(title)recordText(title);
   }else{
     const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
     let n;while((n=walker.nextNode()))recordText(n);
     for(const el of document.querySelectorAll("[title],[aria-label],[placeholder],[alt]")) for(const attr of allowedAttr)translateAttr(el,attr);
   }
   links();
   if(localeBox){
     const msg=messages[language];
     localeBox.lang=langs[language];localeBox.querySelector("label").textContent=msg.label;
     select.setAttribute("aria-label",msg.label);select.value=language;note.textContent=mode==="original"?msg.fallback:msg.partial;
     note.hidden=language==="zh";
     if(returnLink){returnLink.textContent=msg.home;const u=new URL(site);u.searchParams.set("lang",language);returnLink.href=u.href}
   }
   if(observer && mode==="full")observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["href","title","aria-label","placeholder","alt"]});
 }
 function schedule(){if(!scheduled){scheduled=true;setTimeout(translatePage,0)}}
 function setLanguage(next,{writeUrl=true}={}){
   if(!valid(next))return;
   language=next;
   try{localStorage.setItem(key,language)}catch(_){}
   if(writeUrl&&/^https?:$/.test(location.protocol)){const u=new URL(location.href);u.searchParams.set("lang",language);try{history.replaceState(history.state,"",u.href)}catch(_){}}
   translatePage();
   window.dispatchEvent(new CustomEvent("mathehex:language",{detail:{language}}));
 }
 const normalizeSearch = value => String(value ?? "").normalize("NFD").toLowerCase().replace(/([aeiou])\u0301/g,"$1").normalize("NFC").trim();
 window.MatheHexLocale={get language(){return language},lookup,setLanguage,normalizeSearch,refresh:schedule};
 function setup(){
   const css=document.createElement("style");
   css.textContent="#mh-locale{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .55rem;font:600 13px/1.4 system-ui,sans-serif;color:#244b43;padding:.4rem .65rem;background:#fff7e7;border:1px solid #a79a80;border-radius:4px;max-width:100%;min-width:0}#mh-locale label{white-space:nowrap}#mh-locale select{font:inherit;max-width:100%;color:#204e47;background:#fff;border:1px solid #a79a80;border-radius:3px;padding:.2rem .35rem;min-height:34px}#mh-locale .mh-note{font-weight:400;font-size:11px;max-width:37ch;line-height:1.25}#mh-locale.mh-original{position:fixed;bottom:8px;right:8px;z-index:5000;max-width:min(310px,calc(100vw - 16px));box-shadow:0 2px 10px #0003}#mh-locale .mh-note[hidden]{display:none}#mh-locale a{color:#204e47;text-decoration:underline}html[lang=en] .ai-column,html[lang=es] .ai-column{min-height:max-content;aspect-ratio:1}html[lang=en] .ai-column h2,html[lang=es] .ai-column h2{overflow-wrap:anywhere;letter-spacing:-.04em}html[lang=en] .ed-frontspread #zx-title,html[lang=es] .ed-frontspread #zx-title{white-space:normal}html[lang=en] .gc-feature .gc-actions,html[lang=es] .gc-feature .gc-actions{grid-template-columns:1fr}html[lang=en] .gc-feature .gc-enter,html[lang=es] .gc-feature .gc-enter{white-space:normal} @media(max-width:600px){#mh-locale{font-size:12px;max-width:100%}#mh-locale .mh-note{max-width:100%;flex-basis:100%}}";
   document.head.append(css);
   localeBox=document.createElement("div");localeBox.id="mh-locale";localeBox.className=mode==="original"?"mh-original":"";
   localeBox.innerHTML='<label for="mh-lang">语言</label><select id="mh-lang"><option value="zh" lang="zh-Hans">中文</option><option value="en" lang="en">English</option><option value="es" lang="es">Español</option></select><span class="mh-note" role="status"></span>';
   select=localeBox.querySelector("select");note=localeBox.querySelector(".mh-note");
   if(mode==="original"){returnLink=document.createElement("a");localeBox.append(returnLink);document.body.append(localeBox)}
   else {const target=document.querySelector(".ed-top,header.top,body>header");(target||document.body).append(localeBox)}
   select.addEventListener("change",()=>setLanguage(select.value));
   observer=new MutationObserver(schedule);
   if(mode==="original")document.addEventListener("click",event=>{const a=event.target.closest?.("a[href]");if(a){const u=localUrl(a,a.getAttribute("href"));if(u)a.href=u.href}},true);
   setLanguage(language,{writeUrl:false});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
 window.addEventListener("storage",event=>{if(event.key===key&&valid(event.newValue)&&event.newValue!==language)setLanguage(event.newValue)});
 window.addEventListener("popstate",()=>{const next=new URL(location.href).searchParams.get("lang");if(valid(next)&&next!==language)setLanguage(next,{writeUrl:false})});
})();