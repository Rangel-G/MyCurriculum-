import{$ as Er,$a as Ht,A as Zt,Aa as Pr,Ab as Ji,B as wr,Ba as Or,Bb as Gr,C as pe,Ca as Lr,Cb as Et,D as zt,Da as Fr,Db as ta,E as zi,Ea as Xe,Eb as qr,F as Sr,Fa as Ye,Fb as ea,G as xr,Ga as Ur,Gb as tn,H as ue,Ha as Gi,Hb as Se,I as G,Ia as qi,Ib as Wr,J as vt,Ja as _,Jb as Kr,K as $,Ka as jt,Kb as Y,L as S,La as Un,Lb as en,M as On,Ma as Ze,Mb as Xr,N as E,Na as Wi,O as q,Oa as zr,P as Cr,Pa as jr,Q as u,Qa as Br,R as y,Ra as Ki,S as l,Sa as k,T as Qt,Ta as W,U as Ir,Ua as J,V as It,Va as Qe,W as Q,Wa as Xi,X as at,Xa as Yi,Y as bt,Ya as Je,Z as C,Za as mt,_ as he,_a as Bt,a as p,aa as lt,ab as ye,b as H,ba as U,bb as pt,ca as Jt,cb as ut,d as D,da as ji,db as te,e as le,ea as At,eb as w,f as Oi,fa as We,fb as v,g as Ge,ga as Nr,gb as yt,h as L,ha as fe,hb as $t,i as et,ia as Ln,ib as Vt,j as ct,ja as ge,jb as zn,k as dt,ka as Mr,kb as Hr,l as g,la as Bi,lb as jn,m as kn,ma as Hi,mb as Zi,n as Li,na as Rr,nb as _t,o as vr,oa as $i,ob as B,p as M,pa as Vi,pb as Qi,q as Fi,qa as x,qb as $r,r as Ut,ra as rt,rb as ot,s as br,sa as Ke,sb as st,t as Pn,ta as Tr,tb as K,u as yr,ua as Fn,ub as _e,v as Ui,va as ve,vb as I,w as Ct,wa as be,wb as X,x as me,xa as Ar,xb as we,y as qe,ya as Dr,yb as Bn,z as _r,za as kr,zb as Vr}from"./chunk-FZS4WBF2.js";var Yr=null;function Dt(){return Yr}function na(n){Yr??=n}var nn=class{},xe=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:()=>l(Zr),providedIn:"platform"})}return n})();var Zr=(()=>{class n extends xe{_location;_history;_doc=l(C);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Dt().getBaseHref(this._doc)}onPopState(t){let e=Dt().getGlobalEventTarget(this._doc,"window");return e.addEventListener("popstate",t,!1),()=>e.removeEventListener("popstate",t)}onHashChange(t){let e=Dt().getGlobalEventTarget(this._doc,"window");return e.addEventListener("hashchange",t,!1),()=>e.removeEventListener("hashchange",t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,e,a){this._history.pushState(t,e,a)}replaceState(t,e,a){(a===""?this.href:new URL(a,this._doc.baseURI).href)===this.href?this._history.replaceState(t,e):this._history.replaceState(t,e,a)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:()=>new n,providedIn:"platform"})}return n})();function to(n,i){return n?i?n.endsWith("/")?i.startsWith("/")?n+i.slice(1):n+i:i.startsWith("/")?n+i:`${n}/${i}`:n:i}function Qr(n){let i=n.search(/#|\?|$/);return n[i-1]==="/"?n.slice(0,i-1)+n.slice(i):n}function Gt(n){return n&&n[0]!=="?"?`?${n}`:n}var Hn=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:()=>l(Ec),providedIn:"root"})}return n})(),Ic=new u(""),Ec=(()=>{class n extends Hn{_platformLocation;_baseHref;_removeListenerFns=[];constructor(t,e){super(),this._platformLocation=t,this._baseHref=e??this._platformLocation.getBaseHrefFromDOM()??l(C).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(t){this._removeListenerFns.push(this._platformLocation.onPopState(t),this._platformLocation.onHashChange(t))}getBaseHref(){return this._baseHref}prepareExternalUrl(t){return to(this._baseHref,t)}path(t=!1){let e=this._platformLocation.pathname+Gt(this._platformLocation.search),a=this._platformLocation.hash;return a&&t?`${e}${a}`:e}pushState(t,e,a,r){let o=this.prepareExternalUrl(a+Gt(r));this._platformLocation.pushState(t,e,o)}replaceState(t,e,a,r){let o=this.prepareExternalUrl(a+Gt(r));this._platformLocation.replaceState(t,e,o)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(t=0){this._platformLocation.historyGo?.(t)}static \u0275fac=function(e){return new(e||n)(y(xe),y(Ic,8))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Ce=(()=>{class n{_subject=new L;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(t){this._locationStrategy=t;let e=this._locationStrategy.getBaseHref();this._basePath=Rc(Qr(Jr(e))),this._locationStrategy.onPopState(a=>{let r={url:this.path(!0),pop:!0,state:a.state,type:a.type};a.hasUAVisualTransition&&(r.hasUAVisualTransition=!0),this._subject.next(r)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(t=!1){return this.normalize(this._locationStrategy.path(t))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(t,e=""){return this.path()==this.normalize(t+Gt(e))}normalize(t){return n.stripTrailingSlash(Mc(this._basePath,Jr(t)))}prepareExternalUrl(t){return t&&t[0]!=="/"&&(t="/"+t),this._locationStrategy.prepareExternalUrl(t)}go(t,e="",a=null){this._locationStrategy.pushState(a,"",t,e),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+Gt(e)),a)}replaceState(t,e="",a=null){this._locationStrategy.replaceState(a,"",t,e),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+Gt(e)),a)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(t=0){this._locationStrategy.historyGo?.(t)}onUrlChange(t){return this._urlChangeListeners.push(t),this._urlChangeSubscription??=this.subscribe(e=>{this._notifyUrlChangeListeners(e.url,e.state)}),()=>{let e=this._urlChangeListeners.indexOf(t);this._urlChangeListeners.splice(e,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(t="",e){this._urlChangeListeners.forEach(a=>a(t,e))}subscribe(t,e,a){return this._subject.subscribe({next:t,error:e??void 0,complete:a??void 0})}static normalizeQueryParams=Gt;static joinWithSlash=to;static stripTrailingSlash=Qr;static \u0275fac=function(e){return new(e||n)(y(Hn))};static \u0275prov=E({token:n,factory:()=>Nc(),providedIn:"root"})}return n})();function Nc(){return new Ce(y(Hn))}function Mc(n,i){if(!n||!i.startsWith(n))return i;let t=i.substring(n.length);return t===""||["/",";","?","#"].includes(t[0])?t:i}function Jr(n){return n.replace(/\/index\.html$/,"")}function Rc(n){if(new RegExp("^(https?:)?//").test(n)){let[,t]=n.split(/\/\/[^\/]+/);return t}return n}function an(n,i){i=encodeURIComponent(i);for(let t of n.split(";")){let e=t.indexOf("="),[a,r]=e==-1?[t,""]:[t.slice(0,e),t.slice(e+1)];if(a.trim()!==i)continue;let o=r;try{o=decodeURIComponent(r)}catch(c){}return o.length>1&&o[0]==='"'&&o[o.length-1]==='"'&&(o=o.slice(1,-1)),o}return null}var ia="browser";function eo(n){return n===ia}var rn=class{_doc;constructor(i){this._doc=i}manager},$n=(()=>{class n extends rn{constructor(t){super(t)}supports(t){return!0}addEventListener(t,e,a,r){return t.addEventListener(e,a,r),()=>this.removeEventListener(t,e,a,r)}removeEventListener(t,e,a,r){return t.removeEventListener(e,a,r)}static \u0275fac=function(e){return new(e||n)(y(C))};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})(),qn=new u(""),sa=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,e){this._zone=e,t.forEach(o=>{o.manager=this});let a=t.filter(o=>!(o instanceof $n));this._plugins=a.slice().reverse();let r=t.find(o=>o instanceof $n);r&&this._plugins.push(r)}addEventListener(t,e,a,r){return this._findPluginFor(e).addEventListener(t,e,a,r)}getZone(){return this._zone}_findPluginFor(t){let e=this._eventNameToPlugin.get(t);if(e)return e;if(e=this._plugins.find(r=>r.supports(t)),!e)throw new S(-5101,!1);return this._eventNameToPlugin.set(t,e),e}static \u0275fac=function(e){return new(e||n)(y(qn),y(U))};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})(),aa="ng-app-id";function no(n){for(let i of n)i.remove()}function io(n,i){let t=i.createElement("style");return t.textContent=n,t}function Ac(n,i,t,e){let a=n.head?.querySelectorAll(`style[${aa}="${i}"],link[${aa}="${i}"]`);if(!a||a.length===0)return!1;for(let r of a)r.removeAttribute(aa),r instanceof HTMLLinkElement?e.set(r.href.slice(r.href.lastIndexOf("/")+1),{usage:0,elements:[r]}):r.textContent&&t.set(r.textContent,{usage:0,elements:[r]});return!0}function oa(n,i){let t=i.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var ca=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,e,a,r={}){this.doc=t,this.appId=e,this.nonce=a,Ac(t,e,this.inline,this.external)&&this.hosts.add(t.head)}addStyles(t,e){for(let a of t)this.addUsage(a,this.inline,io);e?.forEach(a=>this.addUsage(a,this.external,oa))}removeStyles(t,e){for(let a of t)this.removeUsage(a,this.inline);e?.forEach(a=>this.removeUsage(a,this.external))}addUsage(t,e,a){let r=e.get(t);r?r.usage++:e.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,a(t,this.doc)))})}removeUsage(t,e){let a=e.get(t);a&&(a.usage--,a.usage<=0&&(no(a.elements),e.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])no(t);this.hosts.clear()}addHost(t){if(!this.hosts.has(t)){this.hosts.add(t);for(let[e,{elements:a}]of this.inline)a.push(this.addElement(t,io(e,this.doc)));for(let[e,{elements:a}]of this.external)a.push(this.addElement(t,oa(e,this.doc)))}}removeHost(t){this.hosts.delete(t);for(let e of[...this.inline.values(),...this.external.values()]){let a=[];for(let r of e.elements)r.parentNode===t?r.remove():a.push(r);e.elements=a}}addElement(t,e){return this.nonce&&e.setAttribute("nonce",this.nonce),t.appendChild(e)}static \u0275fac=function(e){return new(e||n)(y(C),y(We),y(ge,8),y(fe))};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})(),ra={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},da=/%COMP%/g;var ro="%COMP%",Dc=`_nghost-${ro}`,kc=`_ngcontent-${ro}`,Pc=!0,Oc=new u("",{factory:()=>Pc}),Lc=new u("");function Fc(n){return kc.replace(da,n)}function Uc(n){return Dc.replace(da,n)}function oo(n,i){return i.map(t=>t.replace(da,n))}var sn=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(t,e,a,r,o,c,s=null,d=null,m=null){this.eventManager=t,this.sharedStylesHost=e,this.appId=a,this.removeStylesOnCompDestroy=r,this.doc=o,this.ngZone=c,this.nonce=s,this.tracingService=d,this.cssVarNamespace=m??"",this.defaultRenderer=new Ie(t,o,c,this.tracingService,this.cssVarNamespace)}createRenderer(t,e){if(!t||!e)return this.defaultRenderer;let a=this.getOrCreateRenderer(t,e);return a instanceof Gn?a.applyToHost(t):a instanceof on&&a.applyStyles(),a}getOrCreateRenderer(t,e){let a=this.rendererByCompId,r=a.get(e.id);if(!r){let o=this.doc,c=this.ngZone,s=this.eventManager,d=this.sharedStylesHost,m=this.removeStylesOnCompDestroy,h=this.tracingService;switch(e.encapsulation){case Fn.Emulated:r=new Gn(s,d,e,this.appId,m,o,c,h,this.cssVarNamespace);break;case Fn.ShadowDom:return new Vn(s,t,e,o,c,this.nonce,h,this.cssVarNamespace,d);case Fn.ExperimentalIsolatedShadowDom:return new Vn(s,t,e,o,c,this.nonce,h,this.cssVarNamespace);default:r=new on(s,d,e,m,o,c,h,this.cssVarNamespace);break}a.set(e.id,r)}return r}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(e){return new(e||n)(y(sa),y(Ze),y(We),y(Oc),y(C),y(U),y(ge),y(Gi,8),y(Lc,8))};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})(),Ie=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(i,t,e,a,r=""){this.eventManager=i,this.doc=t,this.ngZone=e,this.tracingService=a,this.cssVarNamespace=r}destroy(){}destroyNode=null;createElement(i,t){return t?this.doc.createElementNS(ra[t]||t,i):this.doc.createElement(i)}createComment(i){return this.doc.createComment(i)}createText(i){return this.doc.createTextNode(i)}appendChild(i,t){(ao(i)?i.content:i).appendChild(t)}insertBefore(i,t,e){if(i){let a=ao(i)?i.content:i;try{a.insertBefore(t,e)}catch(r){throw e!=null&&e.parentNode!==a?new S(-5106,!1):r}}}removeChild(i,t){t.remove()}selectRootElement(i,t){let e=typeof i=="string"?this.doc.querySelector(i):i;if(!e)throw new S(-5104,!1);return t||(e.textContent=""),e}parentNode(i){return i.parentNode}nextSibling(i){return i.nextSibling}setAttribute(i,t,e,a){if(a){t=a+":"+t;let r=ra[a];r?i.setAttributeNS(r,t,e):i.setAttribute(t,e)}else i.setAttribute(t,e)}removeAttribute(i,t,e){if(e){let a=ra[e];a?i.removeAttributeNS(a,t):i.removeAttribute(`${e}:${t}`)}else i.removeAttribute(t)}addClass(i,t){i.classList.add(t)}removeClass(i,t){i.classList.remove(t)}setStyle(i,t,e,a){let r=t.startsWith("--");r&&(t=t.replace("%NS%",this.cssVarNamespace)),r||a&(Ye.DashCase|Ye.Important)?i.style.setProperty(t,e,a&Ye.Important?"important":""):i.style[t]=e}removeStyle(i,t,e){let a=t.startsWith("--");a&&(t=t.replace("%NS%",this.cssVarNamespace)),a||e&Ye.DashCase?i.style.removeProperty(t):i.style[t]=""}setProperty(i,t,e){i!=null&&(i[t]=e)}setValue(i,t){i.nodeValue=t}listen(i,t,e,a){if(typeof i=="string"&&(i=Dt().getGlobalEventTarget(this.doc,i),!i))throw new S(-5102,!1);let r=this.decoratePreventDefault(e);return this.tracingService?.wrapEventListener&&(r=this.tracingService.wrapEventListener(i,t,r)),this.eventManager.addEventListener(i,t,r,a)}decoratePreventDefault(i){return t=>{if(t==="__ngUnwrap__")return i;i(t)===!1&&t.preventDefault()}}};function so(n){n instanceof Ie&&(n.throwOnSyntheticProps=!1)}function ao(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Vn=class extends Ie{hostEl;sharedStylesHost;shadowRoot;constructor(i,t,e,a,r,o,c,s,d){super(i,a,r,c,s),this.hostEl=t,this.sharedStylesHost=d,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let m=e.styles;m=oo(e.id,m).map(f=>f.replace(/%NS%/g,s));for(let f of m){let T=document.createElement("style");o&&T.setAttribute("nonce",o),T.textContent=f,this.shadowRoot.appendChild(T)}let h=e.getExternalStyles?.();if(h)for(let f of h){let T=oa(f,a);o&&T.setAttribute("nonce",o),this.shadowRoot.appendChild(T)}}nodeOrShadowRoot(i){return i===this.hostEl?this.shadowRoot:i}appendChild(i,t){return super.appendChild(this.nodeOrShadowRoot(i),t)}insertBefore(i,t,e){return super.insertBefore(this.nodeOrShadowRoot(i),t,e)}removeChild(i,t){return super.removeChild(null,t)}parentNode(i){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(i)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},on=class extends Ie{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(i,t,e,a,r,o,c,s,d){super(i,r,o,c,s),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=a;let m=e.styles,h=d?oo(d,m):m;this.styles=h.map(f=>f.replace(/%NS%/g,s)),this.styleUrls=e.getExternalStyles?.(d)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Ur.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Gn=class extends on{contentAttr;hostAttr;constructor(i,t,e,a,r,o,c,s,d){let m=a+"-"+e.id;super(i,t,e,r,o,c,s,d,m),this.contentAttr=Fc(m),this.hostAttr=Uc(m)}applyToHost(i){this.applyStyles(),this.setAttribute(i,this.hostAttr,"")}createElement(i,t){let e=super.createElement(i,t);return super.setAttribute(e,this.contentAttr,""),e}};var Wn=class n extends nn{supportsDOMEvents=!0;static makeCurrent(){na(new n)}onAndCancel(i,t,e,a){return i.addEventListener(t,e,a),()=>{i.removeEventListener(t,e,a)}}dispatchEvent(i,t){i.dispatchEvent(t)}remove(i){i.remove()}createElement(i,t){return t=t||this.getDefaultDocument(),t.createElement(i)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(i){return i.nodeType===Node.ELEMENT_NODE}isShadowRoot(i){return i instanceof DocumentFragment}getGlobalEventTarget(i,t){return t==="window"?window:t==="document"?i:t==="body"?i.body:null}getBaseHref(i){let t=jc();return t==null?null:Bc(t)}resetBaseElement(){cn=null}getUserAgent(){return window.navigator.userAgent}getCookie(i){return an(document.cookie,i)}},cn=null;function jc(){return cn=cn||document.head.querySelector("base"),cn?cn.getAttribute("href"):null}function Bc(n){return new URL(n,document.baseURI).pathname}var co=["alt","control","meta","shift"],Hc={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},$c={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},lo=(()=>{class n extends rn{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,e,a,r){let o=n.parseEventName(e),c=n.eventCallback(o.fullKey,a,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Dt().onAndCancel(t,o.domEventName,c,r))}static parseEventName(t){let e=t.toLowerCase().split("."),a=e.shift();if(e.length===0||!(a==="keydown"||a==="keyup"))return null;let r=n._normalizeKey(e.pop()),o="",c=e.indexOf("code");if(c>-1&&(e.splice(c,1),o="code."),co.forEach(d=>{let m=e.indexOf(d);m>-1&&(e.splice(m,1),o+=d+".")}),o+=r,e.length!=0||r.length===0)return null;let s={};return s.domEventName=a,s.fullKey=o,s}static matchEventFullKeyCode(t,e){let a=Hc[t.key]||t.key,r="";return e.indexOf("code.")>-1&&(a=t.code,r="code."),a==null||!a?!1:(a=a.toLowerCase(),a===" "?a="space":a==="."&&(a="dot"),co.forEach(o=>{if(o!==a){let c=$c[o];c(t)&&(r+=o+".")}}),r+=a,r===e)}static eventCallback(t,e,a){return r=>{n.matchEventFullKeyCode(r,t)&&a.runGuarded(()=>e(r))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(e){return new(e||n)(y(C))};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})();function la(n,i,t){return D(this,null,function*(){let e=p({rootComponent:n},Vc(i,t));return Kr(e)})}function Vc(n,i){return{platformRef:i?.platformRef,appProviders:[...Xc,...n?.providers??[]],platformProviders:Kc}}function Gc(){Wn.makeCurrent()}function qc(){return new Jt}function Wc(){return Tr(document),document}var Kc=[{provide:fe,useValue:ia},{provide:Nr,useValue:Gc,multi:!0},{provide:C,useFactory:Wc}];var Xc=[{provide:Ir,useValue:"root"},{provide:Jt,useFactory:qc},{provide:qn,useClass:$n,multi:!0},{provide:qn,useClass:lo,multi:!0},sn,{provide:Ze,useClass:ca},{provide:ca,useExisting:Ze},sa,{provide:jt,useExisting:sn},[]];var Pt=class n{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(i){i?typeof i=="string"?this.lazyInit=()=>{this.headers=new Map,i.split(`
`).forEach(t=>{let e=t.indexOf(":");if(e>0){let a=t.slice(0,e),r=t.slice(e+1).trim();this.addHeaderEntry(a,r)}})}:typeof Headers<"u"&&i instanceof Headers?(this.headers=new Map,i.forEach((t,e)=>{this.addHeaderEntry(e,t)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(i).forEach(([t,e])=>{this.setHeaderEntries(t,e)})}:this.headers=new Map}has(i){return this.init(),this.headers.has(i.toLowerCase())}get(i){this.init();let t=this.headers.get(i.toLowerCase());return t&&t.length>0?t[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(i){return this.init(),this.headers.get(i.toLowerCase())||null}append(i,t){return this.clone({name:i,value:t,op:"a"})}set(i,t){return this.clone({name:i,value:t,op:"s"})}delete(i,t){return this.clone({name:i,value:t,op:"d"})}maybeSetNormalizedName(i,t){this.normalizedNames.has(t)||this.normalizedNames.set(t,i)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(i=>this.applyUpdate(i)),this.lazyUpdate=null))}copyFrom(i){i.init();for(let[t,e]of i.headers.entries())this.headers.set(t,e),this.normalizedNames.set(t,i.normalizedNames.get(t))}clone(i){let t=new n;return t.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,t.lazyUpdate=(this.lazyUpdate||[]).concat([i]),t}applyUpdate(i){let t=i.name.toLowerCase();switch(i.op){case"a":case"s":let e=i.value;if(typeof e=="string"&&(e=[e]),e.length===0)return;this.maybeSetNormalizedName(i.name,t);let a=i.op==="a"?(this.headers.get(t)||[]).slice():[];a.push(...e),this.headers.set(t,a);break;case"d":let r=i.value;if(r===void 0)this.headers.delete(t),this.normalizedNames.delete(t);else{let o=Array.isArray(r)?r:[r],c=this.headers.get(t);if(!c)return;c=c.filter(s=>o.indexOf(s)===-1),c.length===0?(this.headers.delete(t),this.normalizedNames.delete(t)):this.headers.set(t,c)}break}}addHeaderEntry(i,t){let e=i.toLowerCase();this.maybeSetNormalizedName(i,e),this.headers.has(e)?this.headers.get(e).push(t):this.headers.set(e,[t])}setHeaderEntries(i,t){let e=(Array.isArray(t)?t:[t]).map(r=>r.toString()),a=i.toLowerCase();this.headers.set(a,e),this.maybeSetNormalizedName(i,a)}forEach(i){this.init(),Array.from(this.normalizedNames.keys()).forEach(t=>i(this.normalizedNames.get(t),this.headers.get(t)))}};var pa=class{map=new Map;set(i,t){return this.map.set(i,t),this}get(i){return this.map.has(i)||this.map.set(i,i.defaultValue()),this.map.get(i)}delete(i){return this.map.delete(i),this}has(i){return this.map.has(i)}keys(){return this.map.keys()}},ua=class{encodeKey(i){return mo(i)}encodeValue(i){return mo(i)}decodeKey(i){return decodeURIComponent(i)}decodeValue(i){return decodeURIComponent(i)}};function Yc(n,i){let t=new Map;return n.length>0&&n.replace(/^\?/,"").split("&").forEach(a=>{let r=a.indexOf("="),[o,c]=r==-1?[i.decodeKey(a),""]:[i.decodeKey(a.slice(0,r)),i.decodeValue(a.slice(r+1))],s=t.get(o)||[];s.push(c),t.set(o,s)}),t}var Zc=/[&+#]/g;function mo(n){return encodeURI(n).replace(Zc,encodeURIComponent)}function Kn(n){return`${n}`}var kt=class n{map;encoder;updates=null;cloneFrom=null;constructor(i={}){if(this.encoder=i.encoder||new ua,i.fromString){if(i.fromObject)throw new S(2805,!1);this.map=Yc(i.fromString,this.encoder)}else i.fromObject?(this.map=new Map,Object.keys(i.fromObject).forEach(t=>{let e=i.fromObject[t],a=Array.isArray(e)?e.map(Kn):[Kn(e)];a.length>0&&this.map.set(t,a)})):this.map=null}has(i){return this.init(),this.map.has(i)}get(i){this.init();let t=this.map.get(i);return t?t[0]:null}getAll(i){return this.init(),this.map.get(i)||null}keys(){return this.init(),Array.from(this.map.keys())}append(i,t){return this.clone({param:i,value:t,op:"a"})}appendAll(i){let t=[];return Object.keys(i).forEach(e=>{let a=i[e];Array.isArray(a)?a.forEach(r=>{t.push({param:e,value:r,op:"a"})}):t.push({param:e,value:a,op:"a"})}),this.clone(t)}set(i,t){return this.clone({param:i,value:t,op:"s"})}delete(i,t){return this.clone({param:i,value:t,op:"d"})}toString(){return this.init(),this.keys().map(i=>{let t=this.encoder.encodeKey(i);return this.map.get(i).map(e=>t+"="+this.encoder.encodeValue(e)).join("&")}).filter(i=>i!=="").join("&")}clone(i){let t=new n({encoder:this.encoder});return t.cloneFrom=this.cloneFrom||this,t.updates=(this.updates||[]).concat(i),t}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[i,t]of this.cloneFrom.map.entries())this.map.set(i,t);this.updates.forEach(i=>{switch(i.op){case"a":case"s":let t=i.op==="a"?(this.map.get(i.param)||[]).slice():[];t.push(Kn(i.value)),this.map.set(i.param,t);break;case"d":if(i.value!==void 0){let e=(this.map.get(i.param)||[]).slice(),a=e.indexOf(Kn(i.value));a!==-1&&e.splice(a,1),e.length>0?this.map.set(i.param,e):this.map.delete(i.param)}else{this.map.delete(i.param);break}}}),this.cloneFrom=this.updates=null}}};function Qc(n){switch(n){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function po(n){return typeof ArrayBuffer<"u"&&n instanceof ArrayBuffer}function uo(n){return typeof Blob<"u"&&n instanceof Blob}function ho(n){return typeof FormData<"u"&&n instanceof FormData}function Jc(n){return typeof URLSearchParams<"u"&&n instanceof URLSearchParams}var ma="Content-Type",fo="Accept",bo="text/plain",yo="application/json",td=`${yo}, ${bo}, */*`,Ee=class n{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(i,t,e,a){this.url=t,this.method=i.toUpperCase();let r;if(Qc(this.method)||a?(this.body=e!==void 0?e:null,r=a):r=e,r){if(this.reportProgress=!!r.reportProgress,this.reportUploadProgress=!!r.reportUploadProgress,this.reportDownloadProgress=!!r.reportDownloadProgress,this.withCredentials=!!r.withCredentials,this.keepalive=!!r.keepalive,r.responseType&&(this.responseType=r.responseType),r.headers&&(this.headers=r.headers),r.context&&(this.context=r.context),r.params&&(this.params=r.params),r.priority&&(this.priority=r.priority),r.cache&&(this.cache=r.cache),r.credentials&&(this.credentials=r.credentials),typeof r.timeout=="number"){if(r.timeout<1||!Number.isInteger(r.timeout))throw new S(2822,"");this.timeout=r.timeout}r.mode&&(this.mode=r.mode),r.redirect&&(this.redirect=r.redirect),r.integrity&&(this.integrity=r.integrity),r.referrer!==void 0&&(this.referrer=r.referrer),r.referrerPolicy&&(this.referrerPolicy=r.referrerPolicy),this.transferCache=r.transferCache}if(this.headers??=new Pt,this.context??=new pa,!this.params)this.params=new kt,this.urlWithParams=t;else{let o=this.params.toString();if(o.length===0)this.urlWithParams=t;else{let c=t,s="",d=t.indexOf("#");d!==-1&&(s=t.substring(d),c=t.substring(0,d));let m=c.indexOf("?"),h=m===-1?"?":m<c.length-1?"&":"";this.urlWithParams=c+h+o+s}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||po(this.body)||uo(this.body)||ho(this.body)||Jc(this.body)?this.body:this.body instanceof kt?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||ho(this.body)?null:uo(this.body)?this.body.type||null:po(this.body)?null:typeof this.body=="string"?bo:this.body instanceof kt?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?yo:null}clone(i={}){let t=i.method||this.method,e=i.url||this.url,a=i.responseType||this.responseType,r=i.keepalive??this.keepalive,o=i.priority||this.priority,c=i.cache||this.cache,s=i.mode||this.mode,d=i.redirect||this.redirect,m=i.credentials||this.credentials,h=i.referrer??this.referrer,f=i.integrity||this.integrity,T=i.referrerPolicy||this.referrerPolicy,F=i.transferCache??this.transferCache,O=i.timeout??this.timeout,P=i.body!==void 0?i.body:this.body,it=i.withCredentials??this.withCredentials,z=i.reportProgress??this.reportProgress,j=i.reportUploadProgress??this.reportUploadProgress,ce=i.reportDownloadProgress??this.reportDownloadProgress,Ft=i.headers||this.headers,$e=i.params||this.params,Ve=i.context??this.context;return i.setHeaders!==void 0&&(Ft=Object.keys(i.setHeaders).reduce((de,Tt)=>de.set(Tt,i.setHeaders[Tt]),Ft)),i.setParams&&($e=Object.keys(i.setParams).reduce((de,Tt)=>de.set(Tt,i.setParams[Tt]),$e)),new n(t,e,P,{params:$e,headers:Ft,context:Ve,reportProgress:z,reportUploadProgress:j,reportDownloadProgress:ce,responseType:a,withCredentials:it,transferCache:F,keepalive:r,cache:c,priority:o,timeout:O,mode:s,redirect:d,credentials:m,referrer:h,integrity:f,referrerPolicy:T})}},ne=(function(n){return n[n.Sent=0]="Sent",n[n.UploadProgress=1]="UploadProgress",n[n.ResponseHeader=2]="ResponseHeader",n[n.DownloadProgress=3]="DownloadProgress",n[n.Response=4]="Response",n[n.User=5]="User",n})(ne||{}),dn=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(i,t=200,e="OK"){this.headers=i.headers||new Pt,this.status=i.status!==void 0?i.status:t,this.statusText=i.statusText||e,this.url=i.url||null,this.redirected=i.redirected,this.responseType=i.responseType,this.ok=this.status>=200&&this.status<300}},ha=class n extends dn{constructor(i={}){super(i)}type=ne.ResponseHeader;clone(i={}){return new n({headers:i.headers||this.headers,status:i.status!==void 0?i.status:this.status,statusText:i.statusText||this.statusText,url:i.url||this.url||void 0})}},ln=class n extends dn{body;constructor(i={}){super(i),this.body=i.body!==void 0?i.body:null}type=ne.Response;clone(i={}){return new n({body:i.body!==void 0?i.body:this.body,headers:i.headers||this.headers,status:i.status!==void 0?i.status:this.status,statusText:i.statusText||this.statusText,url:i.url||this.url||void 0,redirected:i.redirected??this.redirected,responseType:i.responseType??this.responseType})}},ee=class extends dn{name="HttpErrorResponse";message;error;ok=!1;constructor(i){super(i,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${i.url||"(unknown url)"}`:this.message=`Http failure response for ${i.url||"(unknown url)"}: ${i.status} ${i.statusText}`,this.error=i.error||null}},ed=200;var nd=/^\)\]\}',?\n/,pu=1024*1024,id=new u("",{factory:()=>null}),ad=(()=>{class n{fetchImpl=l(fa,{optional:!0})?.fetch??((...t)=>globalThis.fetch(...t));ngZone=l(U);destroyRef=l(he);maxResponseSize=l(id);handle(t){return new Ge(e=>{if(this.destroyRef.destroyed){e.unsubscribe();return}let a=new AbortController,r=!1,o={next:d=>{this.destroyRef.destroyed||(d.type===ne.Response&&(r=!0),e.next(d))},error:d=>{this.destroyRef.destroyed||(r=!0,e.error(d))},complete:()=>{this.destroyRef.destroyed||(r=!0,e.complete())}},c=this.destroyRef.onDestroy(()=>{e.unsubscribe()});this.doRequest(t,a.signal,o).then(ga,d=>o.error(new ee({error:d})));let s;return t.timeout&&(s=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{a.signal.aborted||a.abort(new DOMException("signal timed out","TimeoutError"))},t.timeout))),()=>{c(),s!==void 0&&clearTimeout(s),!r&&!a.signal.aborted&&a.abort()}})}doRequest(t,e,a){return D(this,null,function*(){let r=this.createRequestInit(t),o;try{let P=this.ngZone.runOutsideAngular(()=>this.fetchImpl(t.urlWithParams,p({signal:e},r)));rd(P),a.next({type:ne.Sent}),o=yield P}catch(P){a.error(new ee({error:P,status:P.status??0,statusText:P.statusText,url:t.urlWithParams,headers:P.headers}));return}if(this.destroyRef.destroyed){yield o.body?.cancel();return}let c=new Pt(o.headers),s=o.statusText,d=o.url||t.urlWithParams,m=o.status,h=null,f=t.reportProgress||t.reportDownloadProgress;if(f&&a.next(new ha({headers:c,status:m,statusText:s,url:d})),o.body){let P=o.headers.get(ma)??"",it=o.headers.get("content-length"),z=it!==null?Number(it):NaN;this.maxResponseSize!==null&&Number.isFinite(z)&&z>this.maxResponseSize&&(yield o.body.cancel(),go(this.maxResponseSize));let j=[],ce=o.body.getReader(),Ft=0,$e,Ve,de=typeof Zone<"u"&&Zone.current,Tt=!1;if(yield this.ngZone.runOutsideAngular(()=>D(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield ce.cancel(),Tt=!0;break}let{done:Dn,value:Pi}=yield ce.read();if(this.destroyRef.destroyed){Dn||(yield ce.cancel()),Tt=!0;break}if(Dn)break;if(j.push(Pi),Ft+=Pi.length,this.maxResponseSize!==null&&Ft>this.maxResponseSize&&(yield ce.cancel(),go(this.maxResponseSize)),f){Ve=t.responseType==="text"?(Ve??"")+($e??=vo(P)).decode(Pi,{stream:!0}):void 0;let gr=()=>a.next({type:ne.DownloadProgress,total:Number.isFinite(z)?z:void 0,loaded:Ft,partialText:Ve});de?de.run(gr):gr()}}})),Tt)return;let Cc=this.concatChunks(j,Ft);try{h=this.parseBody(t,Cc,P,m)}catch(Dn){a.error(new ee({error:Dn,headers:new Pt(o.headers),status:o.status,statusText:o.statusText,url:o.url||t.urlWithParams}));return}}m===0&&(m=h?ed:0);let T=m>=200&&m<300,F=o.redirected,O=o.type;T?(a.next(new ln({body:h,headers:c,status:m,statusText:s,url:d,redirected:F,responseType:O})),a.complete()):a.error(new ee({error:h,headers:c,status:m,statusText:s,url:d,redirected:F,responseType:O}))})}parseBody(t,e,a,r){switch(t.responseType){case"json":let o=new TextDecoder().decode(e).replace(nd,"");if(o==="")return null;try{return JSON.parse(o)}catch(c){if(r<200||r>=300)return o;throw c}case"text":return vo(a).decode(e);case"blob":return new Blob([e],{type:a});case"arraybuffer":return e.buffer}}createRequestInit(t){if(t.reportUploadProgress)throw new S(2824,!1);let e={},a;if(a=t.credentials,t.withCredentials&&(a="include"),t.headers.forEach((r,o)=>e[r]=o.join(",")),t.headers.has(fo)||(e[fo]=td),!t.headers.has(ma)){let r=t.detectContentTypeHeader();r!==null&&(e[ma]=r)}return{body:t.serializeBody(),method:t.method,headers:e,credentials:a,keepalive:t.keepalive,cache:t.cache,priority:t.priority,mode:t.mode,redirect:t.redirect,referrer:t.referrer,integrity:t.integrity,referrerPolicy:t.referrerPolicy}}concatChunks(t,e){let a=new Uint8Array(e),r=0;for(let o of t)a.set(o,r),r+=o.length;return a}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),fa=class{};function ga(){}function rd(n){n.then(ga,ga)}function go(n){throw new S(-2825,!1)}var od=/charset=\s*["']?([^;"'\s]+)["']?/i;function vo(n){let i=n.match(od);if(i!==null)try{return new TextDecoder(i[1])}catch(t){}return new TextDecoder}var sd=new u("",{factory:()=>!0}),cd="XSRF-TOKEN",dd=new u("",{factory:()=>cd}),ld="X-XSRF-TOKEN",md=new u("",{factory:()=>ld}),pd=(()=>{class n{cookieName=l(dd);doc=l(C);lastCookieString="";lastToken=null;parseCount=0;getToken(){let t=this.doc.cookie||"";return t!==this.lastCookieString&&(this.parseCount++,this.lastToken=an(t,this.cookieName),this.lastCookieString=t),this.lastToken}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),ud=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:function(e){let a=null;return e?a=new(e||n):a=y(pd),a},providedIn:"root"})}return n})();function hd(n,i){if(!l(sd)||n.method==="GET"||n.method==="HEAD"||n.method==="QUERY")return i(n);try{let a=l(xe).href,{origin:r}=new URL(a),{origin:o}=new URL(n.url,r);if(r!==o)return i(n)}catch(a){return i(n)}let t=l(ud).getToken(),e=l(md);return t!=null&&!n.headers.has(e)&&(n=n.clone({headers:n.headers.set(e,t)})),i(n)}function fd(n,i){return i(n)}function gd(n,i,t){return(e,a)=>Q(t,()=>i(e,r=>n(r,a)))}var vd=new u("",{factory:()=>[hd]}),_o=new u(""),bd=new u("",{factory:()=>!0});var yd=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:function(e){let a=null;return e?a=new(e||n):a=y(ad),a},providedIn:"root"})}return n})();var _d=(()=>{class n{backend;injector;chain=null;pendingTasks=l(Rr);contributeToStability=l(bd);destroyRef=l(he);constructor(t,e){this.backend=t,this.injector=e}handle(t){if(this.chain===null){let a=this.injector.get(wo,null,{skipSelf:!0}),r=a!==null&&this.backend===a,o=this.injector.get(_o,[],r?{self:!0}:void 0),c=Array.from(new Set([...this.injector.get(vd),...o]));this.chain=c.reduceRight((s,d)=>gd(s,d,this.injector),fd)}let e=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let a=this.pendingTasks.add(),r=this.destroyRef.onDestroy(a),o=()=>{r(),a()};try{return Et(()=>e(t,c=>this.backend.handle(c))).pipe(pe(o))}catch(c){throw o(),c}}else return Et(()=>e(t,a=>this.backend.handle(a)))}static \u0275fac=function(e){return new(e||n)(y(yd),y(It))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),wo=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:function(e){let a=null;return e?a=new(e||n):a=y(_d),a},providedIn:"root"})}return n})();function Xn(n,i){return p({body:i},n)}var va=(()=>{class n{handler;constructor(t){this.handler=t}request(t,e,a={}){let r;if(t instanceof Ee)r=t;else{let s;a.headers instanceof Pt?s=a.headers:s=new Pt(a.headers);let d;a.params&&(a.params instanceof kt?d=a.params:d=new kt({fromObject:a.params})),r=new Ee(t,e,a.body!==void 0?a.body:null,{headers:s,context:a.context,params:d,reportProgress:a.reportProgress,reportUploadProgress:a.reportUploadProgress,reportDownloadProgress:a.reportDownloadProgress,responseType:a.responseType||"json",withCredentials:a.withCredentials,transferCache:a.transferCache,keepalive:a.keepalive,priority:a.priority,cache:a.cache,mode:a.mode,redirect:a.redirect,credentials:a.credentials,referrer:a.referrer,referrerPolicy:a.referrerPolicy,integrity:a.integrity,timeout:a.timeout})}let o=g(r).pipe(qe(s=>this.handler.handle(s)));if(t instanceof Ee||a.observe==="events")return o;let c=o.pipe(Ct(s=>s instanceof ln));switch(a.observe||"body"){case"body":switch(r.responseType){case"arraybuffer":return c.pipe(M(s=>{if(s.body!==null&&!(s.body instanceof ArrayBuffer))throw new S(2806,!1);return s.body}));case"blob":return c.pipe(M(s=>{if(s.body!==null&&!(s.body instanceof Blob))throw new S(2807,!1);return s.body}));case"text":return c.pipe(M(s=>{if(s.body!==null&&typeof s.body!="string")throw new S(2808,!1);return s.body}));default:return c.pipe(M(s=>s.body))}case"response":return c;default:throw new S(2809,!1)}}delete(t,e={}){return this.request("DELETE",t,e)}get(t,e={}){return this.request("GET",t,e)}head(t,e={}){return this.request("HEAD",t,e)}jsonp(t,e){return this.request("JSONP",t,{params:new kt().append(e,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(t,e={}){return this.request("OPTIONS",t,e)}patch(t,e,a={}){return this.request("PATCH",t,Xn(a,e))}post(t,e,a={}){return this.request("POST",t,Xn(a,e))}query(t,e,a={}){return this.request("QUERY",t,Xn(a,e))}put(t,e,a={}){return this.request("PUT",t,Xn(a,e))}static \u0275fac=function(e){return new(e||n)(y(wo))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var So=(()=>{class n{_doc;constructor(t){this._doc=t}getTitle(){return this._doc.title}setTitle(t){this._doc.title=t||""}static \u0275fac=function(e){return new(e||n)(y(C))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var ba=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=E({token:n,factory:function(e){let a=null;return e?a=new(e||n):a=y(Sd),a},providedIn:"root"})}return n})(),Sd=(()=>{class n extends ba{_doc=l(C);sanitize(t,e){if(e==null)return null;switch(t){case at.NONE:return e;case at.HTML:return be(e,"HTML")?ve(e):Fr(this._doc,String(e)).toString();case at.STYLE:return be(e,"Style")?ve(e):e;case at.SCRIPT:if(be(e,"Script"))return ve(e);throw new S(5200,!1);case at.URL:return be(e,"URL")?ve(e):Lr(String(e));case at.RESOURCE_URL:if(be(e,"ResourceURL"))return ve(e);throw new S(-5201,!1);default:throw new S(5202,!1)}}bypassSecurityTrustHtml(t){return Ar(t)}bypassSecurityTrustStyle(t){return Dr(t)}bypassSecurityTrustScript(t){return kr(t)}bypassSecurityTrustUrl(t){return Pr(t)}bypassSecurityTrustResourceUrl(t){return Or(t)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var b="primary",_n=Symbol("RouteTitle"),Ca=class{params;constructor(i){this.params=i||{}}has(i){return Object.hasOwn(this.params,i)}get(i){if(this.has(i)){let t=this.params[i];return Array.isArray(t)?t[0]:t}return null}getAll(i){if(this.has(i)){let t=this.params[i];return Array.isArray(t)?t:[t]}return[]}get keys(){return Object.keys(this.params)}};function Ae(n){return new Ca(n)}function ya(n,i,t){for(let e=0;e<n.length;e++){let a=n[e],r=i[e];if(a[0]===":")t[a.substring(1)]=r;else if(a!==r.path)return!1}return!0}function Ed(n,i,t){let e=t.path.split("/"),a=e.indexOf("**");if(a===-1){if(e.length>n.length||t.pathMatch==="full"&&(i.hasChildren()||e.length<n.length))return null;let s={},d=n.slice(0,e.length);return ya(e,d,s)?{consumed:d,posParams:s}:null}if(a!==e.lastIndexOf("**"))return null;let r=e.slice(0,a),o=e.slice(a+1);if(r.length+o.length>n.length||t.pathMatch==="full"&&i.hasChildren()&&t.path!=="**")return null;let c={};return!ya(r,n.slice(0,r.length),c)||!ya(o,n.slice(n.length-o.length),c)?null:{consumed:n,posParams:c}}function ei(n){return new Promise((i,t)=>{n.pipe(zt()).subscribe({next:e=>i(e),error:e=>t(e)})})}function Nd(n,i){if(n.length!==i.length)return!1;for(let t=0;t<n.length;++t)if(!Mt(n[t],i[t]))return!1;return!0}function Mt(n,i){let t=n?Ia(n):void 0,e=i?Ia(i):void 0;if(!t||!e||t.length!=e.length)return!1;let a;for(let r=0;r<t.length;r++)if(a=t[r],!Do(n[a],i[a]))return!1;return!0}function Ia(n){return[...Object.keys(n),...Object.getOwnPropertySymbols(n)]}function Do(n,i){if(Array.isArray(n)&&Array.isArray(i)){if(n.length!==i.length)return!1;let t=[...n].sort(),e=[...i].sort();return t.every((a,r)=>e[r]===a)}else return n===i}function Md(n){return n.length>0?n[n.length-1]:null}function wn(n){return Li(n)?n:jr(n)?dt(Promise.resolve(n)):g(n)}function ko(n){return Li(n)?ei(n):Promise.resolve(n)}var Rd={exact:Lo,subset:Fo},Po={exact:Td,subset:Ad,ignored:()=>!0},Oo={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},ni={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function xo(n,i,t){let e=p(p({},ni),t||{});return Rd[e.paths](n.root,i.root,e.matrixParams)&&Po[e.queryParams](n.queryParams,i.queryParams)&&!(e.fragment==="exact"&&n.fragment!==i.fragment)}function Td(n,i){return Mt(n,i)}function Lo(n,i,t){if(!ae(n.segments,i.segments)||!Qn(n.segments,i.segments,t)||n.numberOfChildren!==i.numberOfChildren)return!1;for(let e in i.children)if(!n.children[e]||!Lo(n.children[e],i.children[e],t))return!1;return!0}function Ad(n,i){return Object.keys(i).length<=Object.keys(n).length&&Object.keys(i).every(t=>Do(n[t],i[t]))}function Fo(n,i,t){return Uo(n,i,i.segments,t)}function Uo(n,i,t,e){if(n.segments.length>t.length){let a=n.segments.slice(0,t.length);return!(!ae(a,t)||i.hasChildren()||!Qn(a,t,e))}else if(n.segments.length===t.length){if(!ae(n.segments,t)||!Qn(n.segments,t,e))return!1;for(let a in i.children)if(!n.children[a]||!Fo(n.children[a],i.children[a],e))return!1;return!0}else{let a=t.slice(0,n.segments.length),r=t.slice(n.segments.length);return!ae(n.segments,a)||!Qn(n.segments,a,e)||!n.children[b]?!1:Uo(n.children[b],i,r,e)}}function Qn(n,i,t){return i.every((e,a)=>Po[t](n[a].parameters,e.parameters))}var St=class{root;queryParams;fragment;_queryParamMap;constructor(i=new N([],{}),t={},e=null){this.root=i,this.queryParams=t,this.fragment=e}get queryParamMap(){return this._queryParamMap??=Ae(this.queryParams),this._queryParamMap}toString(){return Od.serialize(this)}},N=class{segments;children;parent=null;constructor(i,t){this.segments=i,this.children=t,Object.values(t).forEach(e=>e.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Jn(this)}},ie=class{path;parameters;_parameterMap;constructor(i,t){this.path=i,this.parameters=t}get parameterMap(){return this._parameterMap??=Ae(this.parameters),this._parameterMap}toString(){return jo(this)}};function Dd(n,i){return ae(n,i)&&n.every((t,e)=>Mt(t.parameters,i[e].parameters))}function ae(n,i){return n.length!==i.length?!1:n.every((t,e)=>t.path===i[e].path)}function kd(n,i){let t=[];return Object.entries(n.children).forEach(([e,a])=>{e===b&&(t=t.concat(i(a,e)))}),Object.entries(n.children).forEach(([e,a])=>{e!==b&&(t=t.concat(i(a,e)))}),t}var pi=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:()=>new re})}return n})(),re=class{parse(i){let t=new Na(i);return new St(t.parseRootSegment(),t.parseQueryParams(),t.parseFragment())}serialize(i){let t=`/${Ne(i.root,!0)}`;Pd(t)&&(t="/");let e=zd(i.queryParams),a=typeof i.fragment=="string"?`#${Fd(i.fragment)}`:"";return`${t}${e}${a}`}},Co="http://fake";function Pd(n){try{let i=new URL(n,Co);return i.origin!==Co||i.pathname.startsWith("//")}catch(i){return!0}}var Od=new re;function Jn(n){return n.segments.map(i=>jo(i)).join("/")}function Ne(n,i){if(!n.hasChildren())return Jn(n);if(i){let t=n.children[b]?Ne(n.children[b],!1):"",e=[];return Object.entries(n.children).forEach(([a,r])=>{a!==b&&e.push(`${a}:${Ne(r,!1)}`)}),e.length>0?`${t}(${e.join("//")})`:t}else{if(Object.keys(n.children).length===1&&n.children[b]!=null)return`${Jn(n)}/${Ne(n.children[b],!1)}`;let t=kd(n,(e,a)=>a===b?[Ld(Ne(n.children[b],!1))]:[`${a}:${Ne(e,!1)}`]);return`${Jn(n)}/(${t.join("//")})`}}function Ld(n){return n.replace(Bo,i=>i.replace(/:/g,"%3A"))}function zo(n){return encodeURIComponent(n).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Yn(n){return zo(n).replace(/%3B/gi,";")}function Fd(n){return encodeURI(n)}function Ea(n){return zo(n).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function ti(n){return decodeURIComponent(n)}function Io(n){return ti(n.replace(/\+/g,"%20"))}function jo(n){return`${Ea(n.path)}${Ud(n.parameters)}`}function Ud(n){return Object.entries(n).map(([i,t])=>`;${Ea(i)}=${Ea(t)}`).join("")}function zd(n){let i=Object.entries(n).map(([t,e])=>Array.isArray(e)?e.map(a=>`${Yn(t)}=${Yn(a)}`).join("&"):`${Yn(t)}=${Yn(e)}`).filter(t=>t);return i.length?`?${i.join("&")}`:""}var _a=1073741824;function ii(n,i,t){Number(i)>=32&&!Object.hasOwn(n,_a)&&(n[_a]=t,delete n[_a]),n[i]=t}var Bo=/^[^\/()?;#]+/;function wa(n){let i=n.match(Bo);return i?i[0]:""}var jd=/^[^\/()?;=#]+/;function Bd(n){let i=n.match(jd);return i?i[0]:""}var Hd=/^[^=?&#]+/;function $d(n){let i=n.match(Hd);return i?i[0]:""}var Vd=/^[^&#]+/;function Gd(n){let i=n.match(Vd);return i?i[0]:""}var Na=class{url;remaining;constructor(i){this.url=i,this.remaining=i}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new N([],{}):new N([],this.parseChildren())}parseQueryParams(){let i={};if(this.consumeOptional("?"))do this.parseQueryParam(i);while(this.consumeOptional("&"));return i}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(i=0){if(i>50)throw new S(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let t=[];for(this.peekStartsWith("(")||t.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),t.push(this.parseSegment());let e={};this.peekStartsWith("/(")&&(this.capture("/"),e=this.parseParens(!0,i));let a={};return this.peekStartsWith("(")&&(a=this.parseParens(!1,i)),(t.length>0||Object.keys(e).length>0)&&(a[b]=new N(t,e)),a}parseSegment(){let i=wa(this.remaining);if(i===""&&this.peekStartsWith(";"))throw new S(4009,!1);return this.capture(i),new ie(ti(i),this.parseMatrixParams())}parseMatrixParams(){let i={};for(;this.consumeOptional(";");)this.parseParam(i);return i}parseParam(i){let t=Bd(this.remaining);if(!t)return;this.capture(t);let e="";if(this.consumeOptional("=")){let a=wa(this.remaining);a&&(e=a,this.capture(e))}ii(i,ti(t),ti(e))}parseQueryParam(i){let t=$d(this.remaining);if(!t)return;this.capture(t);let e="";if(this.consumeOptional("=")){let o=Gd(this.remaining);o&&(e=o,this.capture(e))}let a=Io(t),r=Io(e);if(Object.hasOwn(i,a)){let o=i[a];Array.isArray(o)||(o=[o],i[a]=o),o.push(r)}else i[a]=r}parseParens(i,t){let e=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let a=wa(this.remaining),r=this.remaining[a.length];if(r!=="/"&&r!==")"&&r!==";")throw new S(4010,!1);let o;a.indexOf(":")>-1?(o=a.slice(0,a.indexOf(":")),this.capture(o),this.capture(":")):i&&(o=b);let c=this.parseChildren(t+1),s=Object.keys(c).length===1&&c[b]?c[b]:new N([],c);ii(e,o??b,s),this.consumeOptional("//")}return e}peekStartsWith(i){return this.remaining.startsWith(i)}consumeOptional(i){return this.peekStartsWith(i)?(this.remaining=this.remaining.substring(i.length),!0):!1}capture(i){if(!this.consumeOptional(i))throw new S(4011,!1)}};function Ho(n){return n.segments.length>0?new N([],{[b]:n}):n}function $o(n){let i=Object.create(null);for(let[e,a]of Object.entries(n.children)){let r=$o(a);if(e===b&&r.segments.length===0&&r.hasChildren())for(let[o,c]of Object.entries(r.children))ii(i,o,c);else(r.segments.length>0||r.hasChildren())&&ii(i,e,r)}let t=new N(n.segments,i);return qd(t)}function qd(n){if(n.numberOfChildren===1&&n.children[b]){let i=n.children[b];return new N(n.segments.concat(i.segments),i.children)}return n}function De(n){return n instanceof St}function Wd(n,i,t=null,e=null,a=new re){let r=Vo(n);return Go(r,i,t,e,a)}function Vo(n){let i;function t(r){let o={};for(let s of r.children){let d=t(s);o[s.outlet]=d}let c=new N(r.url,o);return r===n&&(i=c),c}let e=t(n.root),a=Ho(e);return i??a}function Go(n,i,t,e,a){let r=n;for(;r.parent;)r=r.parent;if(i.length===0)return Sa(r,r,r,t,e,a);let o=Kd(i);if(o.toRoot())return Sa(r,r,new N([],{}),t,e,a);let c=Xd(o,r,n),s=c.processChildren?pn(c.segmentGroup,c.index,o.commands):Wo(c.segmentGroup,c.index,o.commands);return Sa(r,c.segmentGroup,s,t,e,a)}function ai(n){return typeof n=="object"&&n!=null&&!n.outlets&&!n.segmentPath}function gn(n){return typeof n=="object"&&n!=null&&n.outlets}function Eo(n,i,t){n||="\u0275";let e=new St;return e.queryParams={[n]:i},t.parse(t.serialize(e)).queryParams[n]}function Sa(n,i,t,e,a,r){let o={};for(let[d,m]of Object.entries(e??{}))m!=null&&(o[d]=Array.isArray(m)?m.map(h=>Eo(d,h,r)):Eo(d,m,r));let c;n===i?c=t:c=qo(n,i,t);let s=Ho($o(c));return new St(s,o,a)}function qo(n,i,t){let e=Object.create(null);return Object.entries(n.children).forEach(([a,r])=>{r===i?e[a]=t:e[a]=qo(r,i,t)}),new N(n.segments,e)}var ri=class{isAbsolute;numberOfDoubleDots;commands;constructor(i,t,e){if(this.isAbsolute=i,this.numberOfDoubleDots=t,this.commands=e,i&&e.length>0&&ai(e[0]))throw new S(4003,!1);let a=e.find(gn);if(a&&a!==Md(e))throw new S(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function Kd(n){if(typeof n[0]=="string"&&n.length===1&&n[0]==="/")return new ri(!0,0,n);let i=0,t=!1,e=n.reduce((a,r,o)=>{if(typeof r=="object"&&r!=null){if(r.outlets){let c={};return Object.entries(r.outlets).forEach(([s,d])=>{c[s]=typeof d=="string"?d.split("/"):d}),[...a,{outlets:c}]}if(r.segmentPath)return[...a,r.segmentPath]}return typeof r!="string"?[...a,r]:o===0?(r.split("/").forEach((c,s)=>{s==0&&c==="."||(s==0&&c===""?t=!0:c===".."?i++:c!=""&&a.push(c))}),a):[...a,r]},[]);return new ri(t,i,e)}var Re=class{segmentGroup;processChildren;index;constructor(i,t,e){this.segmentGroup=i,this.processChildren=t,this.index=e}};function Xd(n,i,t){if(n.isAbsolute)return new Re(i,!0,0);if(!t)return new Re(i,!1,NaN);if(t.parent===null)return new Re(t,!0,0);let e=ai(n.commands[0])?0:1,a=t.segments.length-1+e;return Yd(t,a,n.numberOfDoubleDots)}function Yd(n,i,t){let e=n,a=i,r=t;for(;r>a;){if(r-=a,e=e.parent,!e)throw new S(4005,!1);a=e.segments.length}return new Re(e,!1,a-r)}function Zd(n){return gn(n[0])?n[0].outlets:{[b]:n}}function Wo(n,i,t){if(n??=new N([],{}),n.segments.length===0&&n.hasChildren())return pn(n,i,t);let e=Qd(n,i,t),a=t.slice(e.commandIndex);if(e.match&&e.pathIndex<n.segments.length){let r=new N(n.segments.slice(0,e.pathIndex),{});return r.children[b]=new N(n.segments.slice(e.pathIndex),n.children),pn(r,0,a)}else return e.match&&a.length===0?new N(n.segments,{}):e.match&&!n.hasChildren()?Ma(n,i,t):e.match?pn(n,0,a):Ma(n,i,t)}function pn(n,i,t){if(t.length===0)return new N(n.segments,{});{let e=Zd(t),a=Object.create(null);if(Object.keys(e).some(r=>r!==b)&&n.children[b]&&n.numberOfChildren===1&&n.children[b].segments.length===0){let r=pn(n.children[b],i,t);return new N(n.segments,r.children)}return Object.entries(e).forEach(([r,o])=>{typeof o=="string"&&(o=[o]),o!==null&&(a[r]=Wo(n.children[r],i,o))}),Object.entries(n.children).forEach(([r,o])=>{e[r]===void 0&&(a[r]=o)}),new N(n.segments,a)}}function Qd(n,i,t){let e=0,a=i,r={match:!1,pathIndex:0,commandIndex:0};for(;a<n.segments.length;){if(e>=t.length)return r;let o=n.segments[a],c=t[e];if(gn(c))break;let s=`${c}`,d=e<t.length-1?t[e+1]:null;if(a>0&&s===void 0)break;if(s&&d&&typeof d=="object"&&d.outlets===void 0){if(!Mo(s,d,o))return r;e+=2}else{if(!Mo(s,{},o))return r;e++}a++}return{match:!0,pathIndex:a,commandIndex:e}}function Ma(n,i,t){let e=n.segments.slice(0,i),a=0;for(;a<t.length;){let r=t[a];if(gn(r)){let s=Jd(r.outlets);return new N(e,s)}if(a===0&&ai(t[0])){let s=n.segments[i];e.push(new ie(s.path,No(t[0]))),a++;continue}let o=gn(r)?r.outlets[b]:`${r}`,c=a<t.length-1?t[a+1]:null;o&&c&&ai(c)?(e.push(new ie(o,No(c))),a+=2):(e.push(new ie(o,{})),a++)}return new N(e,{})}function Jd(n){let i={};return Object.entries(n).forEach(([t,e])=>{typeof e=="string"&&(e=[e]),e!==null&&(i[t]=Ma(new N([],{}),0,e))}),i}function No(n){let i={};return Object.entries(n).forEach(([t,e])=>i[t]=`${e}`),i}function Mo(n,i,t){return n==t.path&&Mt(i,t.parameters)}var Ko=new u(""),Ra=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(i){this.rootInjector=i,this.children=new ke(this.rootInjector)}resetChildren(){this.children=new ke(this.rootInjector)}},ke=(()=>{class n{rootInjector;contexts=new Map;constructor(t){this.rootInjector=t}onChildOutletCreated(t,e){let a=this.getOrCreateContext(t);a.outlet=e,this.contexts.set(t,a)}onChildOutletDestroyed(t){let e=this.getContext(t);e&&(e.outlet=null,e.attachRef=null)}onOutletDeactivated(){let t=this.contexts;return this.contexts=new Map,t}onOutletReAttached(t){this.contexts=t}getOrCreateContext(t){let e=this.getContext(t);return e||(e=new Ra(this.rootInjector),this.contexts.set(t,e)),e}getContext(t){return this.contexts.get(t)||null}static \u0275fac=function(e){return new(e||n)(y(It))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),oi=class{_root;constructor(i){this._root=i}get root(){return this._root.value}parent(i){let t=this.pathFromRoot(i);return t.length>1?t[t.length-2]:null}children(i){let t=Ta(i,this._root);return t?t.children.map(e=>e.value):[]}firstChild(i){let t=Ta(i,this._root);return t&&t.children.length>0?t.children[0].value:null}siblings(i){let t=Aa(i,this._root);return t.length<2?[]:t[t.length-2].children.map(a=>a.value).filter(a=>a!==i)}pathFromRoot(i){return Aa(i,this._root).map(t=>t.value)}};function Ta(n,i){if(n===i.value)return i;for(let t of i.children){let e=Ta(n,t);if(e)return e}return null}function Aa(n,i){if(n===i.value)return[i];for(let t of i.children){let e=Aa(n,t);if(e.length)return e.unshift(i),e}return[]}var tt=class{value;children;constructor(i,t){this.value=i,this.children=t}toString(){return`TreeNode(${this.value})`}};function Me(n){let i={};return n&&n.children.forEach(t=>i[t.value.outlet]=t),i}var si=class extends oi{snapshot;constructor(i,t){super(i),this.snapshot=t}toString(){return this.snapshot.toString()}};function Xo(n,i){let t=tl(n,i),e=new et([new ie("",{})]),a=new et({}),r=new et({}),o=new et({}),c=new et(""),s=new oe(e,a,o,c,r,b,n,t.root);s.snapshot=t.root;let d=new tt(s,[]),m=new si(d,t);return ui(m,d),m}function tl(n,i){let t={},e={},a={},o=new vn([],t,a,"",e,b,n,null,{},i);return new ci("",new tt(o,[]))}var oe=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;_ownResources;_ownRawResourcesSignal;_resourceContextSignal;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(i,t,e,a,r,o,c,s){this.urlSubject=i,this.paramsSubject=t,this.queryParamsSubject=e,this.fragmentSubject=a,this.dataSubject=r,this.outlet=o,this.component=c,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(M(d=>d[_n]))??g(void 0),this.url=i,this.params=t,this.queryParams=e,this.fragment=a,this.data=r}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(M(i=>Ae(i))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(M(i=>Ae(i))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(i){this._futureSnapshot=i,this.pending?.set(!0)}},el="always";function Ya(n,i,t){let e,{routeConfig:a}=n;return i!==null&&(t==="always"||a?.path===""||!i.component&&!i.routeConfig?.loadComponent)?e={params:Object.keys(n.params).length===0?i.params:Object.freeze(p(p({},i.params),n.params)),data:Object.freeze(p(p({},i.data),n.data)),resolve:p(p(p(p({},n.data),i.data),a?.data),n._resolvedData)}:e={params:Object.freeze(p({},n.params)),data:Object.freeze(p({},n.data)),resolve:p(p({},n.data),n._resolvedData??{})},a&&Zo(a)&&(e.resolve[_n]=a.title),e}var vn=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[_n]}constructor(i,t,e,a,r,o,c,s,d,m){this.url=i,this.params=t,this.queryParams=e,this.fragment=a,this.data=r,this.outlet=o,this.component=c,this.routeConfig=s,this._resolve=d,this._environmentInjector=m}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Ae(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Ae(this.queryParams),this._queryParamMap}toString(){let i=this.url.map(e=>e.toString()).join("/"),t=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${i}', path:'${t}')`}},ci=class extends oi{url;constructor(i,t){super(t),this.url=i,ui(this,t)}toString(){return Yo(this._root)}};function ui(n,i){i.value._routerState=n,i.children.forEach(t=>ui(n,t))}function Yo(n){let i=n.children.length>0?` { ${n.children.map(Yo).join(", ")} } `:"";return`${n.value}${i}`}function xa(n){if(n.snapshot){let i=n.snapshot,t=n._futureSnapshot;n.snapshot=t,Mt(i.queryParams,t.queryParams)||n.queryParamsSubject.next(t.queryParams),i.fragment!==t.fragment&&n.fragmentSubject.next(t.fragment),Mt(i.params,t.params)||n.paramsSubject.next(t.params),Nd(i.url,t.url)||n.urlSubject.next(t.url),Mt(i.data,t.data)||n.dataSubject.next(t.data)}else n.snapshot=n._futureSnapshot,n.dataSubject.next(n._futureSnapshot.data)}function Da(n,i){let t=Mt(n.params,i.params)&&Dd(n.url,i.url),e=!n.parent!=!i.parent;return t&&!e&&(!n.parent||Da(n.parent,i.parent))}function Zo(n){return typeof n.title=="string"||n.title===null}var nl=new u(""),Qo=(()=>{class n{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;isErrorComponentActive=!1;name=b;activateEvents=new lt;deactivateEvents=new lt;attachEvents=new lt;detachEvents=new lt;routerOutletData=tn();parentContexts=l(ke);location=l(zr);changeDetector=l(Se);inputBinder=l(hi,{optional:!0});errorBoundaryHandler=l(Ko,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(t){if(t.name){let{firstChange:e,previousValue:a}=t.name;if(e)return;this.isTrackedInParentContexts(a)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(a)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(t){return this.parentContexts.getContext(t)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let t=this.parentContexts.getContext(this.name);t?.route&&(t.attachRef?this.attach(t.attachRef,t.route):this.activateWith(t.route,t.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new S(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new S(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new S(4012,!1);this.isErrorComponentActive=!1,this.location.detach();let t=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(t.instance),t}attach(t,e){this.activated=t,this._activatedRoute=e,this.isErrorComponentActive=!1,this.location.insert(t.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(t.instance)}deactivate(){this._activatedRoute=null,this.destroyActivatedComponent()}activateWith(t,e){if(this.isActivated)throw new S(4013,!1);this._activatedRoute=t,this.isErrorComponentActive=!1;let r=t.snapshot.component,o=this.parentContexts.getOrCreateContext(this.name).children,c=this.errorBoundaryHandler,s=c?(m,h)=>{c.handleError(m,h,this,t,e,o)}:void 0,d;try{d=this.activateComponent(r,t,e,o,s)}catch(m){if(s){s(m);return}throw m}this.changeDetector.markForCheck(),this.activateEvents.emit(d.instance)}destroyActivatedComponent(){if(!this.activated)return;let t=this.component,e=this.isErrorComponentActive;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this.isErrorComponentActive=!1,e||this.deactivateEvents.emit(t)}activateComponent(t,e,a,r,o){let c=this.location.createComponent(t,{index:this.location.length,injector:new ka(e,r,this.location.injector,this.routerOutletData),environmentInjector:a,onError:o});return this.activated=c,this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),c}static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[$i]})}return n})(),ka=class{route;childContexts;parent;outletData;constructor(i,t,e,a){this.route=i,this.childContexts=t,this.parent=e,this.outletData=a}get(i,t){return i===oe?this.route:i===ke?this.childContexts:i===nl?this.outletData:this.parent.get(i,t)}},hi=new u("");var Jo=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=k({type:n,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(e,a){e&1&&yt(0,"router-outlet")},dependencies:[Qo],encapsulation:2,changeDetection:1})}return n})();function Za(n){let i=n.children&&n.children.map(Za),t=i?H(p({},n),{children:i}):p({},n);return!t.component&&!t.loadComponent&&(i||t.loadChildren)&&t.outlet&&t.outlet!==b&&(t.component=Jo),t}var un="imperative",V=(function(n){return n[n.NavigationStart=0]="NavigationStart",n[n.NavigationEnd=1]="NavigationEnd",n[n.NavigationCancel=2]="NavigationCancel",n[n.NavigationError=3]="NavigationError",n[n.RoutesRecognized=4]="RoutesRecognized",n[n.ResolveStart=5]="ResolveStart",n[n.ResolveEnd=6]="ResolveEnd",n[n.GuardsCheckStart=7]="GuardsCheckStart",n[n.GuardsCheckEnd=8]="GuardsCheckEnd",n[n.RouteConfigLoadStart=9]="RouteConfigLoadStart",n[n.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",n[n.ChildActivationStart=11]="ChildActivationStart",n[n.ChildActivationEnd=12]="ChildActivationEnd",n[n.ActivationStart=13]="ActivationStart",n[n.ActivationEnd=14]="ActivationEnd",n[n.Scroll=15]="Scroll",n[n.NavigationSkipped=16]="NavigationSkipped",n})(V||{}),ht=class{id;url;constructor(i,t){this.id=i,this.url=t}},Pe=class extends ht{type=V.NavigationStart;navigationTrigger;restoredState;constructor(i,t,e="imperative",a=null){super(i,t),this.navigationTrigger=e,this.restoredState=a}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},qt=class extends ht{urlAfterRedirects;type=V.NavigationEnd;constructor(i,t,e){super(i,t),this.urlAfterRedirects=e}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Z=(function(n){return n[n.Redirect=0]="Redirect",n[n.SupersededByNewNavigation=1]="SupersededByNewNavigation",n[n.NoDataFromResolver=2]="NoDataFromResolver",n[n.GuardRejected=3]="GuardRejected",n[n.Aborted=4]="Aborted",n})(Z||{}),di=(function(n){return n[n.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",n[n.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",n})(di||{}),wt=class extends ht{reason;code;type=V.NavigationCancel;constructor(i,t,e,a){super(i,t),this.reason=e,this.code=a}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function ts(n){return n instanceof wt&&(n.code===Z.Redirect||n.code===Z.SupersededByNewNavigation)}var Wt=class extends ht{reason;code;type=V.NavigationSkipped;constructor(i,t,e,a){super(i,t),this.reason=e,this.code=a}},Oe=class extends ht{error;target;type=V.NavigationError;constructor(i,t,e,a){super(i,t),this.error=e,this.target=a}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},li=class extends ht{urlAfterRedirects;state;type=V.RoutesRecognized;constructor(i,t,e,a){super(i,t),this.urlAfterRedirects=e,this.state=a}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Pa=class extends ht{urlAfterRedirects;state;type=V.GuardsCheckStart;constructor(i,t,e,a){super(i,t),this.urlAfterRedirects=e,this.state=a}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Oa=class extends ht{urlAfterRedirects;state;shouldActivate;type=V.GuardsCheckEnd;constructor(i,t,e,a,r){super(i,t),this.urlAfterRedirects=e,this.state=a,this.shouldActivate=r}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},La=class extends ht{urlAfterRedirects;state;type=V.ResolveStart;constructor(i,t,e,a){super(i,t),this.urlAfterRedirects=e,this.state=a}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Fa=class extends ht{urlAfterRedirects;state;type=V.ResolveEnd;constructor(i,t,e,a){super(i,t),this.urlAfterRedirects=e,this.state=a}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Ua=class{route;type=V.RouteConfigLoadStart;constructor(i){this.route=i}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},za=class{route;type=V.RouteConfigLoadEnd;constructor(i){this.route=i}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},ja=class{snapshot;type=V.ChildActivationStart;constructor(i){this.snapshot=i}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Ba=class{snapshot;type=V.ChildActivationEnd;constructor(i){this.snapshot=i}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Ha=class{snapshot;type=V.ActivationStart;constructor(i){this.snapshot=i}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},$a=class{snapshot;type=V.ActivationEnd;constructor(i){this.snapshot=i}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var Le=class{},bn=class{},Fe=class{url;navigationBehaviorOptions;constructor(i,t){this.url=i,this.navigationBehaviorOptions=t}};function il(n){return!(n instanceof Le)&&!(n instanceof Fe)&&!(n instanceof bn)}function al(n,i,t){let e=new Set,a=yn(n,i._root,t?t._root:void 0,e);return{newlyCreatedRoutes:e,state:new si(a,i)}}function yn(n,i,t,e){if(t&&n.shouldReuseRoute(i.value,t.value.snapshot)){let a=t.value;a._setPending(i.value);let r=rl(n,i,t,e);return new tt(a,r)}else{if(n.shouldAttach(i.value)){let o=n.retrieve(i.value);if(o!==null){let c=o.route;return c.value._setPending(i.value),c.children=i.children.map(s=>yn(n,s,void 0,e)),c}}let a=ol(i.value);a._setPending(i.value),e.add(a);let r=i.children.map(o=>yn(n,o,void 0,e));return new tt(a,r)}}function rl(n,i,t,e){return i.children.map(a=>{for(let r of t.children)if(n.shouldReuseRoute(a.value,r.value.snapshot))return yn(n,a,r,e);return yn(n,a,void 0,e)})}function ol(n){return new oe(new et(n.url),new et(n.params),new et(n.queryParams),new et(n.fragment),new et(n.data),n.outlet,n.component,n)}var Kt=class n extends Error{redirectTo;navigationBehaviorOptions;constructor(i,t){super(),this.redirectTo=i,this.navigationBehaviorOptions=t,Object.setPrototypeOf(this,n.prototype)}},es="ngNavigationCancelingError";function hn(n,i){let{redirectTo:t,navigationBehaviorOptions:e}=De(i)?{redirectTo:i,navigationBehaviorOptions:void 0}:i,a=ns(!1,Z.Redirect);return a.url=t,a.navigationBehaviorOptions=e,a}function ns(n,i){let t=new Error(`NavigationCancelingError: ${n||""}`);return t[es]=!0,t.cancellationCode=i,t}function sl(n){return is(n)&&De(n.url)}function is(n){return!!n&&n[es]}var Va=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(i,t,e,a,r){this.routeReuseStrategy=i,this.futureState=t,this.currState=e,this.forwardEvent=a,this.inputBindingEnabled=r}activate(i){ui(this.futureState,this.futureState._root);let t=this.futureState._root,e=this.currState?this.currState._root:null;this.deactivateChildRoutes(t,e,i),xa(this.futureState.root),this.activateChildRoutes(t,e,i)}deactivateChildRoutes(i,t,e){let a=Me(t);i.children.forEach(r=>{let o=r.value.outlet;this.deactivateRoutes(r,a[o],e),delete a[o]}),Object.values(a).forEach(r=>{this.deactivateRouteAndItsChildren(r,e)})}deactivateRoutes(i,t,e){let a=i.value,r=t?t.value:null;if(a===r)if(a.component){let o=e.getContext(a.outlet);o&&this.deactivateChildRoutes(i,t,o.children)}else this.deactivateChildRoutes(i,t,e);else r&&this.deactivateRouteAndItsChildren(t,e)}deactivateRouteAndItsChildren(i,t){!t.getContext(i.value.outlet)?.outlet?.isErrorComponentActive&&i.value.component&&this.routeReuseStrategy.shouldDetach(i.value.snapshot)?this.detachAndStoreRouteSubtree(i,t):this.deactivateRouteAndOutlet(i,t)}detachAndStoreRouteSubtree(i,t){let e=t.getContext(i.value.outlet),a=e&&i.value.component?e.children:t,r=Me(i);for(let o of Object.values(r))this.deactivateRouteAndItsChildren(o,a);if(e&&e.outlet){let o=e.outlet.detach(),c=e.children.contexts;e.resetChildren(),this.routeReuseStrategy.store(i.value.snapshot,{componentRef:o,route:i,contexts:c})}}deactivateRouteAndOutlet(i,t){let e=t.getContext(i.value.outlet),a=e&&i.value.component?e.children:t,r=Me(i);for(let o of Object.values(r))this.deactivateRouteAndItsChildren(o,a);e&&(e.outlet&&(e.outlet.deactivate(),e.children.onOutletDeactivated()),e.attachRef=null,e.route=null),i.value._localInjector?.destroy()}activateChildRoutes(i,t,e){let a=Me(t);i.children.forEach(r=>{this.activateRoutes(r,a[r.value.outlet],e),this.forwardEvent(new $a(r.value.snapshot))}),i.children.length&&this.forwardEvent(new Ba(i.value.snapshot))}activateRoutes(i,t,e){let a=i.value,r=t?t.value:null;if(xa(a),a===r)if(a.component){let o=e.getOrCreateContext(a.outlet);o.outlet?.isErrorComponentActive&&(o.outlet.deactivate(),o.outlet.activateWith(a,o.injector)),this.activateChildRoutes(i,t,o.children)}else this.activateChildRoutes(i,t,e);else if(a.component){let o=e.getOrCreateContext(a.outlet);if(this.routeReuseStrategy.shouldAttach(a.snapshot)){let c=this.routeReuseStrategy.retrieve(a.snapshot);this.routeReuseStrategy.store(a.snapshot,null),o.children.onOutletReAttached(c.contexts),o.attachRef=c.componentRef,o.route=c.route.value,o.outlet&&o.outlet.attach(c.componentRef,c.route.value),xa(c.route.value),this.activateChildRoutes(i,null,o.children)}else o.attachRef=null,o.route=a,o.outlet&&o.outlet.activateWith(a,o.injector),this.activateChildRoutes(i,null,o.children)}else this.activateChildRoutes(i,null,e)}},mi=class{path;route;constructor(i){this.path=i,this.route=this.path[this.path.length-1]}},Te=class{component;route;constructor(i,t){this.component=i,this.route=t}};function cl(n,i,t){let e=n._root,a=i?i._root:null;return mn(e,a,t,[e.value])}function dl(n){let i=n.routeConfig?n.routeConfig.canActivateChild:null;return!i||i.length===0?null:{node:n,guards:i}}function ze(n,i){let t=Symbol(),e=i.get(n,t);return e===t?typeof n=="function"&&!Cr(n)?n:i.get(n):e}function mn(n,i,t,e,a={canDeactivateChecks:[],canActivateChecks:[]}){let r=Me(i);return n.children.forEach(o=>{ll(o,r[o.value.outlet],t,e.concat([o.value]),a),delete r[o.value.outlet]}),Object.entries(r).forEach(([o,c])=>fn(c,t.getContext(o),t,a)),a}function ll(n,i,t,e,a={canDeactivateChecks:[],canActivateChecks:[]}){let r=n.value,o=i?i.value:null,c=t?t.getContext(n.value.outlet):null;if(o&&r.routeConfig===o.routeConfig){let s=ml(o,r,r.routeConfig.runGuardsAndResolvers);s?a.canActivateChecks.push(new mi(e)):(r.data=o.data,r._resolvedData=o._resolvedData),r.component?mn(n,i,c?c.children:null,e,a):mn(n,i,t,e,a),s&&c&&c.outlet&&c.outlet.isActivated&&a.canDeactivateChecks.push(new Te(c.outlet.component,o))}else o&&fn(i,c,t,a),a.canActivateChecks.push(new mi(e)),r.component?mn(n,null,c?c.children:null,e,a):mn(n,null,t,e,a);return a}function ml(n,i,t){if(typeof t=="function")return Q(i._environmentInjector,()=>t(n,i));switch(t){case"pathParamsChange":return!ae(n.url,i.url);case"pathParamsOrQueryParamsChange":return!ae(n.url,i.url)||!Mt(n.queryParams,i.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!Da(n,i)||!Mt(n.queryParams,i.queryParams);default:return!Da(n,i)}}function fn(n,i,t,e){let a=Me(n),r=n.value;Object.entries(a).forEach(([o,c])=>{r.component?i?fn(c,i.children.getContext(o),i.children,e):fn(c,null,null,e):fn(c,t?t.getContext(o):null,t,e)}),r.component?i&&i.outlet&&i.outlet.isActivated?e.canDeactivateChecks.push(new Te(i.outlet.component,r)):e.canDeactivateChecks.push(new Te(null,r)):e.canDeactivateChecks.push(new Te(null,r))}function Sn(n){return typeof n=="function"}function pl(n){return typeof n=="boolean"}function ul(n){return n&&Sn(n.canLoad)}function hl(n){return n&&Sn(n.canActivate)}function fl(n){return n&&Sn(n.canActivateChild)}function gl(n){return n&&Sn(n.canDeactivate)}function vl(n){return n&&Sn(n.canMatch)}function as(n){return n instanceof vr||n?.name==="EmptyError"}var Zn=Symbol("INITIAL_VALUE");function Ue(){return G(n=>Fi(n.map(i=>i.pipe(Zt(1),me(t=>{if(t instanceof Kt)return g(t);throw t}),ue(Zn)))).pipe(M(i=>{for(let t of i)if(t!==!0){if(t===Zn)return Zn;if(t===!1||bl(t))return t}return!0}),Ct(i=>i!==Zn),Zt(1)))}function bl(n){return De(n)||n instanceof Kt}function rs(n){return new Ge(i=>{if(n.aborted){i.next(),i.complete();return}let t=()=>{i.next(),i.complete()};return n.addEventListener("abort",t),()=>n.removeEventListener("abort",t)})}function os(n){return vt(rs(n))}function yl(n){return Ut(i=>{let{targetSnapshot:t,currentSnapshot:e,guards:{canActivateChecks:a,canDeactivateChecks:r}}=i;return r.length===0&&a.length===0?g(H(p({},i),{guardsResult:!0})):_l(r,t,e).pipe(Ut(o=>o&&pl(o)?wl(t,a,n):g(o)),M(o=>H(p({},i),{guardsResult:o})))})}function _l(n,i,t){return dt(n).pipe(Ut(e=>El(e.component,e.route,t,i)),zt(e=>e!==!0,!0))}function wl(n,i,t){return dt(i).pipe(qe(e=>br(xl(e.route.parent,t),Sl(e.route,t),Il(n,e.path),Cl(n,e.route))),zt(e=>e!==!0,!0))}function Sl(n,i){return n!==null&&i&&i(new Ha(n)),g(!0)}function xl(n,i){return n!==null&&i&&i(new ja(n)),g(!0)}function Cl(n,i){let t=i.routeConfig?i.routeConfig.canActivate:null;if(!t||t.length===0)return g(!0);let e=t.map(a=>Pn(()=>{let r=i._environmentInjector,o=ze(a,r),c=hl(o)?o.canActivate(i,n):Q(r,()=>o(i,n));return wn(c).pipe(zt())}));return g(e).pipe(Ue())}function Il(n,i){let t=i[i.length-1],a=i.slice(0,i.length-1).reverse().map(r=>dl(r)).filter(r=>r!==null).map(r=>Pn(()=>{let o=r.guards.map(c=>{let s=r.node._environmentInjector,d=ze(c,s),m=fl(d)?d.canActivateChild(t,n):Q(s,()=>d(t,n));return wn(m).pipe(zt())});return g(o).pipe(Ue())}));return g(a).pipe(Ue())}function El(n,i,t,e){let a=i&&i.routeConfig?i.routeConfig.canDeactivate:null;if(!a||a.length===0)return g(!0);let r=a.map(o=>{let c=i._environmentInjector,s=ze(o,c);return Qa(()=>gl(s)?s.canDeactivate(n,i,t,e):Q(c,()=>s(n,i,t,e))).pipe(zt())});return g(r).pipe(Ue())}function Nl(n,i,t,e,a){let r=i.canLoad;if(r===void 0||r.length===0)return g(!0);let o=r.map(c=>{let s=ze(c,n),d=Qa(()=>ul(s)?s.canLoad(i,t):Q(n,()=>s(i,t)));return a?d.pipe(os(a)):d});return g(o).pipe(Ue(),ss(e))}function Qa(n){try{return wn(n())}catch(i){return new Ge(t=>t.error(i))}}function ss(n){return Oi($(i=>{if(typeof i!="boolean")throw hn(n,i)}),M(i=>i===!0))}function Ml(n,i,t,e,a,r){let o=i.canMatch;if(!o||o.length===0)return g(!0);let c=o.map(s=>{let d=ze(s,n);return Qa(()=>vl(d)?d.canMatch(i,t,a):Q(n,()=>d(i,t,a))).pipe(os(r))});return g(c).pipe(Ue(),ss(e))}function Rl(n){return G(i=>{let t=cs(i.targetRouterState._root,n);return t.length===0?g(i):dt(Promise.all(t).then(()=>i))})}function cs(n,i){let t=[],e=n.value,a=e._futureSnapshot;if(a.routeConfig?._loadedComponent)a.component=a.routeConfig._loadedComponent,e.component=a.routeConfig._loadedComponent;else if(a.routeConfig?.loadComponent){let r=a._environmentInjector;t.push(i.loadComponent(r,a.routeConfig).then(o=>{a.component=o,e.component=o}))}for(let r of n.children)t.push(...cs(r,i));return t}var Nt=class{urlTree;constructor(i){this.urlTree=i}};function Tl(n){throw new S(4e3,!1)}function Al(n){throw ns(!1,Z.GuardRejected)}var Ga=class{urlSerializer;urlTree;constructor(i,t){this.urlSerializer=i,this.urlTree=t}lineralizeSegments(i,t){return D(this,null,function*(){let e=[],a=t.root;for(;;){if(e=e.concat(a.segments),a.numberOfChildren===0)return e;if(a.numberOfChildren>1||!a.children[b])throw Tl(`${i.redirectTo}`);a=a.children[b]}})}applyRedirectCommands(i,t,e,a,r){return D(this,null,function*(){let o=yield Dl(t,a,r);if(o instanceof St)return new Nt(o);let c=this.applyRedirectCreateUrlTree(o,this.urlSerializer.parse(o),i,e);return o[0]==="/"?new Nt(c):c})}applyRedirectCreateUrlTree(i,t,e,a){let r=this.createSegmentGroup(i,t.root,e,a);return new St(r,this.createQueryParams(t.queryParams,this.urlTree.queryParams),t.fragment)}createQueryParams(i,t){let e={};return Object.entries(i).forEach(([a,r])=>{if(typeof r=="string"&&r[0]===":"){let c=r.substring(1);e[a]=t[c]}else e[a]=r}),e}createSegmentGroup(i,t,e,a){let r=this.createSegments(i,t.segments,e,a),o=Object.create(null);return Object.entries(t.children).forEach(([c,s])=>{o[c]=this.createSegmentGroup(i,s,e,a)}),new N(r,o)}createSegments(i,t,e,a){return t.map(r=>r.path[0]===":"?this.findPosParam(i,r,a):this.findOrReturn(r,e))}findPosParam(i,t,e){let a=e[t.path.substring(1)];if(!a)throw new S(4001,!1);return a}findOrReturn(i,t){let e=0;for(let a of t){if(a.path===i.path)return t.splice(e),a;e++}return i}};function Dl(n,i,t){if(typeof n=="string")return Promise.resolve(n);let e=n;return ei(wn(Q(t,()=>e(i))))}function ds(n,i){return n.providers&&!n._injector&&(n._injector=Ki(n.providers,i,`Route: ${n.path}`)),n._injector??i}function Rt(n){return n.outlet||b}function kl(n,i){let t=n.filter(e=>Rt(e)===i);return t.push(...n.filter(e=>Rt(e)!==i)),t}var qa={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function ls(n){return{routeConfig:n.routeConfig,url:n.url,params:n.params,queryParams:n.queryParams,fragment:n.fragment,data:n.data,outlet:n.outlet,title:n.title,paramMap:n.paramMap,queryParamMap:n.queryParamMap}}function Pl(n,i,t,e,a,r,o){let c=ms(n,i,t);if(!c.matched)return g(c);let s=ls(r(c));return e=ds(i,e),Ml(e,i,t,a,s,o).pipe(M(d=>d===!0?c:p({},qa)))}function ms(n,i,t){if(i.path==="")return i.pathMatch==="full"&&(n.hasChildren()||t.length>0)?p({},qa):{matched:!0,consumedSegments:[],remainingSegments:t,parameters:{},positionalParamSegments:{}};let a=(i.matcher||Ed)(t,n,i);if(!a)return p({},qa);let r={};Object.entries(a.posParams??{}).forEach(([c,s])=>{r[c]=s.path});let o=a.consumed.length>0?p(p({},r),a.consumed[a.consumed.length-1].parameters):r;return{matched:!0,consumedSegments:a.consumed,remainingSegments:t.slice(a.consumed.length),parameters:o,positionalParamSegments:a.posParams??{}}}function Ro(n,i,t,e){return t.length>0&&Fl(n,t,e)?{segmentGroup:new N(i,Ll(e,new N(t,n.children))),slicedSegments:[]}:t.length===0&&Ul(n,t,e)?{segmentGroup:new N(n.segments,Ol(n,t,e,n.children)),slicedSegments:t}:{segmentGroup:new N(n.segments,n.children),slicedSegments:t}}function Ol(n,i,t,e){let a={};for(let r of t)if(fi(n,i,r)&&!e[Rt(r)]){let o=new N([],{});a[Rt(r)]=o}return p(p({},e),a)}function Ll(n,i){let t={};t[b]=i;for(let e of n)if(e.path===""&&Rt(e)!==b){let a=new N([],{});t[Rt(e)]=a}return t}function Fl(n,i,t){return t.some(e=>fi(n,i,e)&&Rt(e)!==b)}function Ul(n,i,t){return t.some(e=>fi(n,i,e))}function fi(n,i,t){return(n.hasChildren()||i.length>0)&&t.pathMatch==="full"?!1:t.path===""}function zl(n,i,t){return i.length===0&&!n.hasChildren()}var Wa=class{},nt=class{segmentGroup;constructor(i=null){this.segmentGroup=i}};function jl(n,i,t,e,a,r,o,c){return D(this,null,function*(){return new Ka(n,i,t,e,a,o,r,c).recognize()})}var Bl=31,Ka=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(i,t,e,a,r,o,c,s){this.injector=i,this.configLoader=t,this.rootComponentType=e,this.config=a,this.urlTree=r,this.paramsInheritanceStrategy=o,this.urlSerializer=c,this.abortSignal=s,this.applyRedirects=new Ga(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(p({},this.urlTree.queryParams))}noMatchError(i){return new S(4002,`'${i.segmentGroup}'`)}recognize(){return D(this,null,function*(){let i=Ro(this.urlTree.root,[],[],this.config).segmentGroup,{children:t,rootSnapshot:e}=yield this.match(i),a=new tt(e,t),r=new ci("",a),o=Wd(e,[],this.urlTree.queryParams,this.urlTree.fragment);return o.queryParams=this.urlTree.queryParams,r.url=this.urlSerializer.serialize(o),{state:r,tree:o}})}match(i){return D(this,null,function*(){let t=new vn([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),b,this.rootComponentType,null,{},this.injector),e=yield this.processSegmentGroup(this.injector,this.config,i,b,t);if(e instanceof Nt)return this.absoluteRedirectCount++,this.absoluteRedirectCount>Bl&&(this.allowRedirects=!1),this.urlTree=e.urlTree,this.queryParams=Object.freeze(p({},this.urlTree.queryParams)),this.match(e.urlTree.root);if(e instanceof nt)throw this.noMatchError(e);return{children:e,rootSnapshot:t}})}processSegmentGroup(i,t,e,a,r){return D(this,null,function*(){if(e.segments.length===0&&e.hasChildren())return this.processChildren(i,t,e,r);let o=yield this.processSegment(i,t,e,e.segments,a,!0,r);return o instanceof nt||o instanceof Nt?o:o instanceof tt?[o]:[]})}processChildren(i,t,e,a){return D(this,null,function*(){let r=[];for(let s of Object.keys(e.children))s==="primary"?r.unshift(s):r.push(s);let o=[];for(let s of r){let d=e.children[s],m=kl(t,s),h=yield this.processSegment(i,m,d,d.segments,s,!0,a);if(h instanceof nt||h instanceof Nt)return h;h instanceof tt&&o.push(h)}let c=ps(o);return Hl(c),c})}processSegment(i,t,e,a,r,o,c){return D(this,null,function*(){for(let s of t)try{let d=yield this.processSegmentAgainstRoute(s._injector??i,t,s,e,a,r,o,c);if(d instanceof nt)continue;return d}catch(d){if(as(d))continue;throw d}return zl(e,a)?new Wa:new nt(e)})}processSegmentAgainstRoute(i,t,e,a,r,o,c,s){return D(this,null,function*(){return Rt(e)!==o&&(o===b||!fi(a,r,e)||!e.children?.length&&!e.loadChildren||r.length===0&&!a.hasChildren())?new nt:e.redirectTo===void 0?this.matchSegmentAgainstRoute(i,a,e,r,o,s):this.allowRedirects&&c?this.expandSegmentAgainstRouteUsingRedirect(i,a,t,e,r,o,s):new nt})}expandSegmentAgainstRouteUsingRedirect(i,t,e,a,r,o,c){return D(this,null,function*(){let{matched:s,parameters:d,consumedSegments:m,positionalParamSegments:h,remainingSegments:f}=ms(t,a,r);if(!s)return new nt;let T=this.createSnapshot(i,a,r,d,c);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let F=yield this.applyRedirects.applyRedirectCommands(m,a.redirectTo,h,ls(T),i);if(F instanceof Nt)return F;let O=yield this.applyRedirects.lineralizeSegments(a,F);return this.processSegment(i,e,t,O.concat(f),o,!1,c)})}createSnapshot(i,t,e,a,r){let o=new vn(e,a,this.queryParams,this.urlTree.fragment,Gl(t),Rt(t),t.component??t._loadedComponent??null,t,ql(t),i),c=Ya(o,r,this.paramsInheritanceStrategy);return o.params=c.params,o.data=c.data,o}matchSegmentAgainstRoute(i,t,e,a,r,o){return D(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let c=j=>this.createSnapshot(i,e,j.consumedSegments,j.parameters,o),s=yield ei(Pl(t,e,a,i,this.urlSerializer,c,this.abortSignal));if(e.path==="**"&&(t.children={}),!s?.matched)return new nt;i=ds(e,i);let{routes:d}=yield this.getChildConfig(i,e,a),m=e._loadedInjector??i,{parameters:h,consumedSegments:f,remainingSegments:T}=s,F=this.createSnapshot(i,e,f,h,o),O=Rt(e)===r,{segmentGroup:P,slicedSegments:it}=O?Ro(t,f,T,d):{segmentGroup:t,slicedSegments:T};if(O&&it.length===0&&P.hasChildren()){let j=yield this.processChildren(m,d,P,F);return j instanceof nt||j instanceof Nt?j:new tt(F,j)}if(O&&d.length===0&&it.length===0)return new tt(F,[]);let z=yield this.processSegment(m,d,P,it,O?b:r,!0,F);return z instanceof nt||z instanceof Nt?z:!O&&!(z instanceof tt)?new nt:new tt(F,z instanceof tt?[z]:[])})}getChildConfig(i,t,e){return D(this,null,function*(){if(t.children)return{routes:t.children,injector:i};if(t.loadChildren){if(t._loadedRoutes!==void 0){let r=t._loadedNgModuleFactory;return r&&!t._loadedInjector&&(t._loadedInjector=r.create(i).injector),{routes:t._loadedRoutes,injector:t._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield ei(Nl(i,t,e,this.urlSerializer,this.abortSignal))){let r=yield this.configLoader.loadChildren(i,t);return t._loadedRoutes=r.routes,t._loadedInjector=r.injector,t._loadedNgModuleFactory=r.factory,r}throw Al(t)}return{routes:[],injector:i}})}};function Hl(n){n.sort((i,t)=>i.value.outlet===b?-1:t.value.outlet===b?1:i.value.outlet.localeCompare(t.value.outlet))}function $l(n){let i=n.value.routeConfig;return i&&i.path===""}function ps(n){let i=[],t=new Set;for(let a of n){if(!$l(a)){i.push(a);continue}let r=i.find(o=>a.value.routeConfig===o.value.routeConfig);r!==void 0?(r.children.push(...a.children),t.add(r)):i.push(a)}for(let a of t){let r=ps(a.children);i.push(new tt(a.value,r))}let e=i.filter(a=>!t.has(a));return Vl(e),e}function Vl(n){let i=Object.create(null);n.forEach(t=>{let e=i[t.value.outlet];if(e){let a=e.url.map(o=>o.toString()).join("/"),r=t.value.url.map(o=>o.toString()).join("/");throw new S(4006,!1)}i[t.value.outlet]=t.value})}function Gl(n){return n.data||{}}function ql(n){return n.resolve||{}}function Wl(n,i,t,e,a,r,o){return Ut(c=>D(null,null,function*(){let{state:s,tree:d}=yield jl(n,i,t,e,c.extractedUrl,a,r,o);return H(p({},c),{targetSnapshot:s,urlAfterRedirects:d})}))}function Kl(n){return Ut(i=>{let{targetSnapshot:t,guards:{canActivateChecks:e}}=i;if(!e.length)return g(i);let a=new Set(e.map(c=>c.route)),r=new Set;for(let c of a)if(!r.has(c))for(let s of us(c))r.add(s);let o=0;return dt(r).pipe(qe(c=>a.has(c)?Xl(c,t,n):(c.data=Ya(c,c.parent,n).resolve,g(void 0))),$(()=>o++),zi(1),Ut(c=>o===r.size?g(i):ct))})}function us(n){let i=n.children.map(t=>us(t)).flat();return[n,...i]}function Xl(n,i,t){let e=n.routeConfig,a=e?.title!==void 0&&!Zo(e)?H(p({},n._resolve),{[_n]:e.title}):n._resolve;return Pn(()=>(n.data=Ya(n,n.parent,t).resolve,Yl(a,n,i).pipe(M(r=>(n._resolvedData=r,n.data=p(p({},n.data),r),null)))))}function Yl(n,i,t){let e=Ia(n);if(e.length===0)return g({});let a={};return dt(e).pipe(Ut(r=>Zl(n[r],i,t).pipe(zt(),$(o=>{if(o instanceof Kt)throw hn(new re,o);a[r]=o}))),zi(1),M(()=>a),me(r=>as(r)?ct:kn(r)))}function Zl(n,i,t){let e=i._environmentInjector,a=ze(n,e),r=a.resolve?a.resolve(i,t):Q(e,()=>a(i,t));return wn(r)}var hs=new u("");function fs(n){return G(i=>{let t=n(i);return t?dt(t).pipe(M(()=>i)):g(i)})}var gs=(()=>{class n{buildTitle(t){let e,a=t.root;for(;a!==void 0;)e=this.getResolvedTitleForRoute(a)??e,a=a.children.find(r=>r.outlet===b);return e}getResolvedTitleForRoute(t){return t.data[_n]}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:()=>l(Ql)})}return n})(),Ql=(()=>{class n extends gs{title;constructor(t){super(),this.title=t}updateTitle(t){let e=this.buildTitle(t);e!==void 0&&this.title.setTitle(e)}static \u0275fac=function(e){return new(e||n)(y(So))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),gi=new u("",{factory:()=>({})}),vi=new u(""),vs=(()=>{class n{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=l(Gr);loadComponent(t,e){return D(this,null,function*(){if(this.componentLoaders.get(e))return this.componentLoaders.get(e);if(e._loadedComponent)return Promise.resolve(e._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(e);let a=D(this,null,function*(){try{let r=yield ko(Q(t,()=>e.loadComponent())),o=yield bs(ea(r));return this.onLoadEndListener&&this.onLoadEndListener(e),e._loadedComponent=o,o}finally{this.componentLoaders.delete(e)}});return this.componentLoaders.set(e,a),a})}loadChildren(t,e){if(this.childrenLoaders.get(e))return this.childrenLoaders.get(e);if(e._loadedRoutes)return Promise.resolve({routes:e._loadedRoutes,injector:e._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(e);let a=D(this,null,function*(){try{let r=yield Jl(e,this.compiler,t,this.onLoadEndListener);return e._loadedRoutes=r.routes,e._loadedInjector=r.injector,e._loadedNgModuleFactory=r.factory,r}finally{this.childrenLoaders.delete(e)}});return this.childrenLoaders.set(e,a),a}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function Jl(n,i,t,e){return D(this,null,function*(){let a=yield ko(Q(t,()=>n.loadChildren())),r=yield bs(ea(a)),o;r instanceof Br||Array.isArray(r)?o=r:o=yield i.compileModuleAsync(r),e&&e(n);let c,s,d=!1,m;return Array.isArray(o)?(s=o,d=!0):(c=o.create(t).injector,m=o,s=c.get(vi,[],{optional:!0,self:!0}).flat()),{routes:s.map(Za),injector:c,factory:m}})}function bs(n){return D(this,null,function*(){return n})}var Ja=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:()=>l(tm)})}return n})(),tm=(()=>{class n{shouldProcessUrl(t){return!0}extract(t){return t}merge(t,e){return t}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),ys=new u("");var em=()=>{},_s=new u(""),ws=(()=>{class n{currentNavigation=At(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=At(null);events=new L;transitionAbortWithErrorSubject=new L;configLoader=l(vs);environmentInjector=l(It);destroyRef=l(he);urlSerializer=l(pi);rootContexts=l(ke);location=l(Ce);inputBindingEnabled=l(hi,{optional:!0})!==null;titleStrategy=l(gs);options=l(gi,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||el;urlHandlingStrategy=l(Ja);createViewTransition=l(ys,{optional:!0});navigationErrorHandler=l(_s,{optional:!0});routerResourcesFeature=l(hs,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>g(void 0);rootComponentType=null;destroyed=!1;constructor(){let t=a=>this.events.next(new Ua(a)),e=a=>this.events.next(new za(a));this.configLoader.onLoadEndListener=e,this.configLoader.onLoadStartListener=t,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.destroyed=!0,this.transitions?.complete()}handleNavigationRequest(t){let e=++this.navigationId;Et(()=>{this.transitions?.next(H(p({},t),{extractedUrl:this.urlHandlingStrategy.extract(t.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:e,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(t){return this.transitions=new et(null),this.transitions.pipe(Ct(e=>e!==null),G(e=>{let a=!0,r=!1,o=new AbortController,c=()=>!r&&this.currentTransition?.id===e.id;return g(e).pipe(G(s=>{if(this.navigationId>e.id)return this.cancelNavigationTransition(e,"",Z.SupersededByNewNavigation),ct;this.currentTransition=e;let d=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:d?H(p({},d),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let m=!t.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),h=s.extras.onSameUrlNavigation??t.onSameUrlNavigation;if(!m&&h!=="reload")return this.events.next(new Wt(s.id,this.urlSerializer.serialize(s.rawUrl),"",di.IgnoredSameUrlNavigation)),s.resolve(!1),ct;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return g(s).pipe(G(f=>(this.events.next(new Pe(f.id,this.urlSerializer.serialize(f.extractedUrl),f.source,f.restoredState)),f.id!==this.navigationId?ct:Promise.resolve(f))),Wl(this.environmentInjector,this.configLoader,this.rootComponentType,t.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),$(f=>{e.targetSnapshot=f.targetSnapshot,e.urlAfterRedirects=f.urlAfterRedirects,this.currentNavigation.update(T=>(T.finalUrl=f.urlAfterRedirects,T)),this.events.next(new bn)}),G(f=>dt(e.routesRecognizeHandler.deferredHandle??g(void 0)).pipe(M(()=>f))),$(()=>{let f=new li(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(f)}));if(m&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:f,extractedUrl:T,source:F,restoredState:O,extras:P}=s,it=new Pe(f,this.urlSerializer.serialize(T),F,O);this.events.next(it);let z=Xo(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=e=H(p({},s),{targetSnapshot:z,urlAfterRedirects:T,extras:H(p({},P),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(j=>(j.finalUrl=T,j)),g(e)}else return this.events.next(new Wt(s.id,this.urlSerializer.serialize(s.extractedUrl),"",di.IgnoredByUrlHandlingStrategy)),s.resolve(!1),ct}),M(s=>{let d=new Pa(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(d),this.currentTransition=e=H(p({},s),{guards:cl(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),e}),yl(s=>this.events.next(s)),G(s=>{if(e.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw hn(this.urlSerializer,s.guardsResult);let d=new Oa(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(d),!c())return ct;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",Z.GuardRejected),ct;if(s.guards.canActivateChecks.length===0)return g(s);let m=new La(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(m),!c())return ct;let h=!1;return g(s).pipe(Kl(this.paramsInheritanceStrategy),$({next:()=>{h=!0;let f=new Fa(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(f)},complete:()=>{h||this.cancelNavigationTransition(s,"",Z.NoDataFromResolver)}}))}),G(s=>{let{newlyCreatedRoutes:d,state:m}=al(t.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=e=s=H(p({},s),{targetRouterState:m,newlyCreatedRoutes:d}),this.currentNavigation.update(h=>(h.targetRouterState=m,h)),g(s)}),G(s=>{let d=g(s).pipe(Rl(this.configLoader));if(!this.routerResourcesFeature)return d;let m=g(s).pipe(this.routerResourcesFeature.setupAndRunResources(o.signal));return Fi([d,m]).pipe(M(()=>s))}),fs(()=>this.afterPreactivation()),G(()=>{let{currentSnapshot:s,targetSnapshot:d}=e,m=this.createViewTransition?.(this.environmentInjector,s.root,d.root,e.hasUAVisualTransition);return m?dt(m).pipe(M(()=>e)):g(e)}),Zt(1),G(s=>{a=!1,this.events.next(new Le);let d=e.beforeActivateHandler.deferredHandle;return d?dt(d.then(()=>s)):g(s)}),$(s=>{new Va(t.routeReuseStrategy,e.targetRouterState,e.currentRouterState,d=>this.events.next(d),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),c()&&(Ss(s.targetRouterState),r=!0,this.currentNavigation.update(d=>(d.abort=em,d)),this.lastSuccessfulNavigation.set(Et(this.currentNavigation)),this.events.next(new qt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),vt(rs(o.signal).pipe(Ct(()=>!r&&a),$(()=>{this.cancelNavigationTransition(e,o.signal.reason+"",Z.Aborted)}))),$({complete:()=>{r=!0}}),vt(this.transitionAbortWithErrorSubject.pipe($(s=>{throw s}))),pe(()=>{o.abort(),r||this.cancelNavigationTransition(e,"",Z.SupersededByNewNavigation),this.currentTransition?.id===e.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),me(s=>{if(r=!0,To(e),this.destroyed||this.environmentInjector.destroyed)return e.resolve(!1),ct;if(s instanceof Kt&&(s=hn(this.urlSerializer,s)),is(s))this.events.next(new wt(e.id,this.urlSerializer.serialize(e.extractedUrl),s.message,s.cancellationCode)),sl(s)?this.events.next(new Fe(s.url,s.navigationBehaviorOptions)):e.resolve(!1);else{let d=new Oe(e.id,this.urlSerializer.serialize(e.extractedUrl),s,e.targetSnapshot??void 0);try{let m=Q(this.environmentInjector,()=>this.navigationErrorHandler?.(d));if(m instanceof Kt){let{message:h,cancellationCode:f}=hn(this.urlSerializer,m);this.events.next(new wt(e.id,this.urlSerializer.serialize(e.extractedUrl),h,f)),this.events.next(new Fe(m.redirectTo,m.navigationBehaviorOptions))}else throw this.events.next(d),s}catch(m){this.options.resolveNavigationPromiseOnError?e.resolve(!1):e.reject(m)}}return ct}))}))}cancelNavigationTransition(t,e,a){if(To(t),!this.destroyed&&!this.environmentInjector.destroyed){let r=new wt(t.id,this.urlSerializer.serialize(t.extractedUrl),e,a);this.events.next(r)}t.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let t=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),e=Et(this.currentNavigation),a=e?.targetBrowserUrl??e?.extractedUrl;return t.toString()!==a?.toString()&&!e?.extras.skipLocationChange}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function nm(n){return n!==un}function To(n){for(let i of n.newlyCreatedRoutes??[])i._localInjector?.destroy(),i._localInjector=void 0;Ss(n.targetRouterState)}function Ss(n){if(!n)return;let i=t=>{t.value.pending?.set(!1),t.children.forEach(i)};i(n._root)}var xs=new u("");var im=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:()=>l(am)})}return n})(),Xa=class{shouldDetach(i){return!1}store(i,t){}shouldAttach(i){return!1}retrieve(i){return null}shouldReuseRoute(i,t){return i.routeConfig===t.routeConfig}shouldDestroyInjector(i){return!0}},am=(()=>{class n extends Xa{static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),tr=(()=>{class n{urlSerializer=l(pi);options=l(gi,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=l(Ce);urlHandlingStrategy=l(Ja);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new St;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:t,initialUrl:e,targetBrowserUrl:a}){let r=t!==void 0?this.urlHandlingStrategy.merge(t,e):e,o=a??r;return o instanceof St?this.urlSerializer.serialize(o):o}routerUrlState(t){return t?.targetBrowserUrl===void 0||t?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(t.finalUrl)}}commitTransition({targetRouterState:t,finalUrl:e,initialUrl:a}){e&&t?(this.currentUrlTree=e,this.rawUrlTree=this.urlHandlingStrategy.merge(e,a),this.routerState=t):this.rawUrlTree=a}routerState=Xo(null,l(It));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:()=>l(rm)})}return n})(),rm=(()=>{class n extends tr{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(t){return this.location.subscribe(e=>{e.type==="popstate"&&setTimeout(()=>{t(e.url,e.state,"popstate",{replaceUrl:!0},e.hasUAVisualTransition)})})}handleRouterEvent(t,e){t instanceof Pe?this.updateStateMemento():t instanceof Wt?this.commitTransition(e):t instanceof li?this.urlUpdateStrategy==="eager"&&(e.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(e),e)):t instanceof Le?(this.commitTransition(e),this.urlUpdateStrategy==="deferred"&&!e.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(e),e)):t instanceof wt?ts(t)?t.code===Z.Redirect&&this.routerState===e.targetRouterState&&this.resetInternalState(e):this.restoreHistory(e):t instanceof Oe?this.restoreHistory(e,!0):t instanceof qt&&(this.lastSuccessfulId=t.id,this.currentPageId=this.browserPageId)}setBrowserUrl(t,e){let{extras:a,id:r}=e,{replaceUrl:o,state:c}=a;if(this.location.isCurrentPathEqualTo(t)||o){let s=this.browserPageId,d=p(p({},c),this.generateNgRouterState(r,s,e));this.location.replaceState(t,"",d)}else{let s=p(p({},c),this.generateNgRouterState(r,this.browserPageId+1,e));this.location.go(t,"",s)}}restoreHistory(t,e=!1){if(this.canceledNavigationResolution==="computed"){let a=this.browserPageId,r=this.currentPageId-a;r!==0&&this.lastSuccessfulId!==-1?this.location.historyGo(r):this.getCurrentUrlTree()===t.finalUrl&&r===0&&(this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(e&&this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:t}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,t??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(t,e,a){return this.canceledNavigationResolution==="computed"?p({navigationId:t,\u0275routerPageId:e},this.routerUrlState(a)):p({navigationId:t},this.routerUrlState(a))}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function Cs(n,i){n.events.pipe(Ct(t=>t instanceof qt||t instanceof wt||t instanceof Oe||t instanceof Wt),M(t=>t instanceof qt||t instanceof Wt?0:(t instanceof wt?t.code===Z.Redirect||t.code===Z.SupersededByNewNavigation:!1)?2:1),Ct(t=>t!==2),Zt(1)).subscribe(()=>{i()})}var er=(()=>{class n{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=l(Xi);stateManager=l(tr);options=l(gi,{optional:!0})||{};pendingTasks=l(Er);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=l(ws);urlSerializer=l(pi);location=l(Ce);urlHandlingStrategy=l(Ja);injector=l(It);_events=new L;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=l(im);injectorCleanup=l(xs,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=l(vi,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!l(hi,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.subscribeToNavigationEvents(),this.eventsSubscription.add(this.navigationTransitions.setupNavigations(this).subscribe({error:()=>{}}))}eventsSubscription=new le;subscribeToNavigationEvents(){let t=this.navigationTransitions.events.subscribe(e=>{try{let a=this.navigationTransitions.currentTransition,r=Et(this.navigationTransitions.currentNavigation);if(a!==null&&r!==null){if(this.stateManager.handleRouterEvent(e,r),e instanceof wt&&e.code!==Z.Redirect&&e.code!==Z.SupersededByNewNavigation)this.navigated=!0;else if(e instanceof qt)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(e instanceof Fe){let o=e.navigationBehaviorOptions,c=this.urlHandlingStrategy.merge(e.url,a.currentRawUrl),s=p({scroll:a.extras.scroll,focusReset:a.extras.focusReset,browserUrl:a.extras.browserUrl,info:a.extras.info,skipLocationChange:a.extras.skipLocationChange,replaceUrl:a.extras.replaceUrl||this.urlUpdateStrategy==="eager"||nm(a.source)},o);this.scheduleNavigation(c,un,null,s,a.hasUAVisualTransition,{resolve:a.resolve,reject:a.reject,promise:a.promise})}}il(e)&&this._events.next(e)}catch(a){this.navigationTransitions.transitionAbortWithErrorSubject.next(a)}});this.eventsSubscription.add(t)}resetRootComponentType(t){this.routerState.root.component=t,this.navigationTransitions.rootComponentType=t}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),un,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((t,e,a,r,o)=>{this.navigateToSyncWithBrowser(t,a,e,r,o)})}navigateToSyncWithBrowser(t,e,a,r,o){let c=a?.navigationId?a:null,s=a?.\u0275routerUrl??t;if(a?.\u0275routerUrl&&(r=H(p({},r),{browserUrl:t})),a){let m=p({},a);delete m.navigationId,delete m.\u0275routerPageId,delete m.\u0275routerUrl,Object.keys(m).length!==0&&(r.state=m)}let d=this.parseUrl(s);this.scheduleNavigation(d,e,c,r,o).catch(m=>{this.disposed||this.injector.get(ji)(m)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Et(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(t){this.config=t.map(Za),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(t,e={}){let{relativeTo:a,queryParams:r,fragment:o,queryParamsHandling:c,preserveFragment:s}=e,d=s?this.currentUrlTree.fragment:o,m=null;switch(c??this.options.defaultQueryParamsHandling){case"merge":m=p(p({},this.currentUrlTree.queryParams),r);break;case"preserve":m=this.currentUrlTree.queryParams;break;default:m=r||null}let h;try{let f=a?a.snapshot:this.routerState.snapshot.root;h=Vo(f)}catch(f){(typeof t[0]!="string"||t[0][0]!=="/")&&(t=[]),h=this.currentUrlTree.root}return Go(h,t,m,d??null,this.urlSerializer)}navigateByUrl(t,e={skipLocationChange:!1}){let a=De(t)?t:this.parseUrl(t),r=this.urlHandlingStrategy.merge(a,this.rawUrlTree);return this.scheduleNavigation(r,un,null,e)}navigate(t,e={skipLocationChange:!1}){return om(t),this.navigateByUrl(this.createUrlTree(t,e),e)}serializeUrl(t){return this.urlSerializer.serialize(t)}parseUrl(t){try{return this.urlSerializer.parse(t)}catch(e){return this.console.warn(On(4018,!1)),this.urlSerializer.parse("/")}}isActive(t,e){let a;if(e===!0?a=p({},Oo):e===!1?a=p({},ni):a=p(p({},ni),e),De(t))return xo(this.currentUrlTree,t,a);let r=this.parseUrl(t);return xo(this.currentUrlTree,r,a)}scheduleNavigation(t,e,a,r,o,c){if(this.disposed)return Promise.resolve(!1);let s,d,m;c?(s=c.resolve,d=c.reject,m=c.promise):m=new Promise((f,T)=>{s=f,d=T});let h=this.pendingTasks.add();return Cs(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(h))}),this.navigationTransitions.handleNavigationRequest({source:e,restoredState:a,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:t,extras:r,hasUAVisualTransition:o,resolve:s,reject:d,promise:m,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),m.catch(Promise.reject.bind(Promise))}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function om(n){for(let i=0;i<n.length;i++)if(n[i]==null)throw new S(4008,!1)}var sm=new u("");function nr(n,...i){return Qt([{provide:vi,multi:!0,useValue:n},{provide:oe,useFactory:cm},{provide:Yi,multi:!0,useFactory:dm},i.map(t=>t.\u0275providers)])}function cm(){return l(er).routerState.root}function dm(){let n=l(bt);return i=>{let t=n.get(Je);if(i!==t.components[0])return;let e=n.get(er),a=n.get(lm);n.get(mm)===1&&e.initialNavigation(),n.get(pm,null,{optional:!0})?.setUpPreloading(),n.get(sm,null,{optional:!0})?.init(),e.resetRootComponentType(t.componentTypes[0]),a.closed||(a.next(),a.complete(),a.unsubscribe())}}var lm=new u("",{factory:()=>new L}),mm=new u("",{factory:()=>1});var pm=new u("");var Is=[];var hm="@",fm=(()=>{class n{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=l(bt);loadingSchedulerFn=l(gm,{optional:!0});_engine;constructor(t,e,a,r,o){this.doc=t,this.delegate=e,this.zone=a,this.animationType=r,this.moduleImpl=o}ngOnDestroy(){this._engine?.flush()}loadImpl(){let t=()=>this.moduleImpl??import("./chunk-O473KXY4.js").then(a=>a),e;return this.loadingSchedulerFn?e=this.loadingSchedulerFn(t):e=t(),e.catch(a=>{throw new S(5300,!1)}).then(({\u0275createEngine:a,\u0275AnimationRendererFactory:r})=>{this._engine=a(this.animationType,this.doc);let o=new r(this.delegate,this._engine,this.zone);return this.delegate=o,o})}createRenderer(t,e){let a=this.delegate.createRenderer(t,e);if(a.\u0275type===0)return a;so(a);let r=new ir(a);return e?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(o=>{let c=o.createRenderer(t,e);r.use(c),this.scheduler??=this.injector.get(Mr,null,{optional:!0}),this.scheduler?.notify(10)}).catch(o=>{r.use(a)}),r}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(t){this._engine?.flush(),this.delegate.componentReplaced?.(t)}static \u0275fac=function(e){Wi()};static \u0275prov=E({token:n,factory:n.\u0275fac})}return n})(),ir=class{delegate;replay=[];\u0275type=1;constructor(i){this.delegate=i}use(i){if(this.delegate=i,this.replay!==null){for(let t of this.replay)t(i);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(i,t){return this.delegate.createElement(i,t)}createComment(i){return this.delegate.createComment(i)}createText(i){return this.delegate.createText(i)}get destroyNode(){return this.delegate.destroyNode}appendChild(i,t){this.delegate.appendChild(i,t)}insertBefore(i,t,e,a){this.delegate.insertBefore(i,t,e,a)}removeChild(i,t,e,a){this.delegate.removeChild(i,t,e,a)}selectRootElement(i,t){return this.delegate.selectRootElement(i,t)}parentNode(i){return this.delegate.parentNode(i)}nextSibling(i){return this.delegate.nextSibling(i)}setAttribute(i,t,e,a){this.delegate.setAttribute(i,t,e,a)}removeAttribute(i,t,e){this.delegate.removeAttribute(i,t,e)}addClass(i,t){this.delegate.addClass(i,t)}removeClass(i,t){this.delegate.removeClass(i,t)}setStyle(i,t,e,a){this.delegate.setStyle(i,t,e,a)}removeStyle(i,t,e){this.delegate.removeStyle(i,t,e)}setProperty(i,t,e){this.shouldReplay(t)&&this.replay.push(a=>a.setProperty(i,t,e)),this.delegate.setProperty(i,t,e)}setValue(i,t){this.delegate.setValue(i,t)}listen(i,t,e,a){return this.shouldReplay(t)&&this.replay.push(r=>r.listen(i,t,e,a)),this.delegate.listen(i,t,e,a)}shouldReplay(i){return this.replay!==null&&i.startsWith(hm)}},gm=new u("");function Es(n="animations"){return qi("NgAsyncAnimations"),Qt([{provide:jt,useFactory:()=>new fm(l(C),l(sn),l(U),n)},{provide:Ln,useValue:n==="noop"?"NoopAnimations":"BrowserAnimations"}])}var Ns={providers:[Wr({eventCoalescing:!0}),nr(Is),Es()]};function xn(n){return n.buttons===0||n.detail===0}function Cn(n){let i=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!i&&i.identifier===-1&&(i.radiusX==null||i.radiusX===1)&&(i.radiusY==null||i.radiusY===1)}var ar;function Ms(){if(ar==null){let n=typeof document<"u"?document.head:null;ar=!!(n&&(n.createShadowRoot||n.attachShadow))}return ar}function rr(n){if(Ms()){let i=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&i instanceof ShadowRoot)return i}return null}function xt(n){if(n.composedPath)try{return n.composedPath()[0]}catch(i){}return n.target}var or;try{or=typeof Intl<"u"&&Intl.v8BreakIterator}catch(n){or=!1}var Ot=(()=>{class n{_platformId=l(fe);isBrowser=this._platformId?eo(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||or)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var In;function Rs(){if(In==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>In=!0}))}finally{In=In||!1}return In}function je(n){return Rs()?n:!!n.capture}function Xt(n){return n instanceof rt?n.nativeElement:n}var Ts=new u("cdk-input-modality-detector-options"),As={ignoreKeys:[18,17,224,91,16]},Ds=650,sr={passive:!0,capture:!0},ks=(()=>{class n{_platform=l(Ot);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new et(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(e=>e===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=xt(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Ds||(this._modality.next(xn(t)?"keyboard":"mouse"),this._mostRecentTarget=xt(t))};_onTouchstart=t=>{if(Cn(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=xt(t)};constructor(){let t=l(U),e=l(C),a=l(Ts,{optional:!0});if(this._options=p(p({},As),a),this.modalityDetected=this._modality.pipe(xr(1)),this.modalityChanged=this.modalityDetected.pipe(wr()),this._platform.isBrowser){let r=l(jt).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[r.listen(e,"keydown",this._onKeydown,sr),r.listen(e,"mousedown",this._onMousedown,sr),r.listen(e,"touchstart",this._onTouchstart,sr)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),En=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(En||{}),Ps=new u("cdk-focus-monitor-default-options"),bi=je({passive:!0,capture:!0}),Nn=(()=>{class n{_ngZone=l(U);_platform=l(Ot);_inputModalityDetector=l(ks);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=l(C);_stopInputModalityDetector=new L;constructor(){let t=l(Ps,{optional:!0});this._detectionMode=t?.detectionMode||En.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let e=xt(t);for(let a=e;a;a=a.parentElement)t.type==="focus"?this._onFocus(t,a):this._onBlur(t,a)};monitor(t,e=!1){let a=Xt(t);if(!this._platform.isBrowser||a.nodeType!==1)return g();let r=rr(a)||this._document,o=this._elementInfo.get(a);if(o)return e&&(o.checkChildren=!0),o.subject;let c={checkChildren:e,subject:new L,rootNode:r};return this._elementInfo.set(a,c),this._registerGlobalListeners(c),c.subject}stopMonitoring(t){let e=Xt(t),a=this._elementInfo.get(e);a&&(a.subject.complete(),this._setClasses(e),this._elementInfo.delete(e),this._removeGlobalListeners(a))}focusVia(t,e,a){let r=Xt(t),o=this._document.activeElement;r===o?this._getClosestElementsInfo(r).forEach(([c,s])=>this._originChanged(c,e,s)):(this._setOrigin(e),typeof r.focus=="function"&&r.focus(a))}ngOnDestroy(){this._elementInfo.forEach((t,e)=>this.stopMonitoring(e))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===En.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,e){t.classList.toggle("cdk-focused",!!e),t.classList.toggle("cdk-touch-focused",e==="touch"),t.classList.toggle("cdk-keyboard-focused",e==="keyboard"),t.classList.toggle("cdk-mouse-focused",e==="mouse"),t.classList.toggle("cdk-program-focused",e==="program")}_setOrigin(t,e=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&e,this._detectionMode===En.IMMEDIATE){clearTimeout(this._originTimeoutId);let a=this._originFromTouchInteraction?Ds:1;this._originTimeoutId=setTimeout(()=>this._origin=null,a)}})}_onFocus(t,e){let a=this._elementInfo.get(e),r=xt(t);!a||!a.checkChildren&&e!==r||this._originChanged(e,this._getFocusOrigin(r),a)}_onBlur(t,e){let a=this._elementInfo.get(e);!a||a.checkChildren&&t.relatedTarget instanceof Node&&e.contains(t.relatedTarget)||(this._setClasses(e),this._emitOrigin(a,null))}_emitOrigin(t,e){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(e))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let e=t.rootNode,a=this._rootNodeFocusListenerCount.get(e)||0;a||this._ngZone.runOutsideAngular(()=>{e.addEventListener("focus",this._rootNodeFocusAndBlurListener,bi),e.addEventListener("blur",this._rootNodeFocusAndBlurListener,bi)}),this._rootNodeFocusListenerCount.set(e,a+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(vt(this._stopInputModalityDetector)).subscribe(r=>{this._setOrigin(r,!0)}))}_removeGlobalListeners(t){let e=t.rootNode;if(this._rootNodeFocusListenerCount.has(e)){let a=this._rootNodeFocusListenerCount.get(e);a>1?this._rootNodeFocusListenerCount.set(e,a-1):(e.removeEventListener("focus",this._rootNodeFocusAndBlurListener,bi),e.removeEventListener("blur",this._rootNodeFocusAndBlurListener,bi),this._rootNodeFocusListenerCount.delete(e))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,e,a){this._setClasses(t,e),this._emitOrigin(a,e),this._lastFocusOrigin=e}_getClosestElementsInfo(t){let e=[];return this._elementInfo.forEach((a,r)=>{(r===t||a.checkChildren&&r.contains(t))&&e.push([r,a])}),e}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:e,mostRecentModality:a}=this._inputModalityDetector;if(a!=="mouse"||!e||e===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let r=t.labels;if(r){for(let o=0;o<r.length;o++)if(r[o].contains(e))return!0}return!1}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var yi=new WeakMap,Yt=(()=>{class n{_appRef;_injector=l(bt);_environmentInjector=l(It);load(t){let e=this._appRef=this._appRef||this._injector.get(Je),a=yi.get(e);a||(a={loaders:new Set,refs:[]},yi.set(e,a),e.onDestroy(()=>{yi.get(e)?.refs.forEach(r=>r.destroy()),yi.delete(e)})),a.loaders.has(t)||(a.loaders.add(t),a.refs.push(Xr(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var Os=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=k({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(e,a){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return n})(),_i;function vm(){if(_i===void 0&&(_i=null,typeof window<"u")){let n=window;if(n.trustedTypes!==void 0)try{_i=n.trustedTypes.createPolicy("angular#components",{createHTML:i=>i})}catch(i){console.error(i)}}return _i}function Be(n){return vm()?.createHTML(n)||n}var Ls=new Set,se,cr=(()=>{class n{_platform=l(Ot);_nonce=l(ge,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):ym}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&bm(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function bm(n,i){if(!Ls.has(n))try{se||(se=document.createElement("style"),i&&se.setAttribute("nonce",i),se.setAttribute("type","text/css"),document.head.appendChild(se)),se.sheet&&(se.sheet.insertRule(`@media ${n.replace(/[{}]/g,"")} {body{ }}`,0),Ls.add(n))}catch(t){console.error(t)}}function ym(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}var _m=200,wi=class{_letterKeyStream=new L;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new L;selectedItem=this._selectedItem;constructor(i,t){let e=typeof t?.debounceInterval=="number"?t.debounceInterval:_m;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(i),this._setupKeyHandler(e)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(i){this._selectedItemIndex=i}setItems(i){this._items=i}handleKey(i){let t=i.keyCode;i.key&&i.key.length===1?this._letterKeyStream.next(i.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(i){this._letterKeyStream.pipe($(t=>this._pressedLetters.push(t)),_r(i),Ct(()=>this._pressedLetters.length>0),M(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(t=>{for(let e=1;e<this._items.length+1;e++){let a=(this._selectedItemIndex+e)%this._items.length,r=this._items[a];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}};function Fs(n,...i){return i.length?i.some(t=>n[t]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Si=class{_items;_activeItemIndex=At(-1);_activeItem=At(null);_wrap=!1;_typeaheadSubscription=le.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=i=>i.disabled;constructor(i,t){this._items=i,i instanceof Ke?this._itemChangesSubscription=i.changes.subscribe(e=>this._itemsChanged(e.toArray())):Hi(i)&&(this._effectRef=Bi(()=>this._itemsChanged(i()),{injector:t}))}tabOut=new L;change=new L;skipPredicate(i){return this._skipPredicateFn=i,this}withWrap(i=!0){return this._wrap=i,this}withVerticalOrientation(i=!0){return this._vertical=i,this}withHorizontalOrientation(i){return this._horizontal=i,this}withAllowedModifierKeys(i){return this._allowedModifierKeys=i,this}withTypeAhead(i=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new wi(t,{debounceInterval:typeof i=="number"?i:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.setActiveItem(e)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(i=!0){return this._homeAndEnd=i,this}withPageUpDown(i=!0,t=10){return this._pageUpAndDown={enabled:i,delta:t},this}setActiveItem(i){let t=this._activeItem();this.updateActiveItem(i),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(i){let t=i.keyCode,a=["altKey","ctrlKey","metaKey","shiftKey"].every(r=>!i[r]||this._allowedModifierKeys.indexOf(r)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&a){this.setNextItemActive();break}else return;case 38:if(this._vertical&&a){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&a){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&a){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&a){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&a){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&a){let r=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(r>0?r:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&a){let r=this._activeItemIndex()+this._pageUpAndDown.delta,o=this._getItemsArray().length;this._setActiveItemByIndex(r<o?r:o-1,-1);break}else return;default:(a||Fs(i,"shiftKey"))&&this._typeahead?.handleKey(i);return}this._typeahead?.reset(),i.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(i){let t=this._getItemsArray(),e=typeof i=="number"?i:t.indexOf(i),a=t[e];this._activeItem.set(a??null),this._activeItemIndex.set(e),this._typeahead?.setCurrentSelectedItemIndex(e)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(i){this._wrap?this._setActiveInWrapMode(i):this._setActiveInDefaultMode(i)}_setActiveInWrapMode(i){let t=this._getItemsArray();for(let e=1;e<=t.length;e++){let a=(this._activeItemIndex()+i*e+t.length)%t.length,r=t[a];if(!this._skipPredicateFn(r)){this.setActiveItem(a);return}}}_setActiveInDefaultMode(i){this._setActiveItemByIndex(this._activeItemIndex()+i,i)}_setActiveItemByIndex(i,t){let e=this._getItemsArray();if(e[i]){for(;this._skipPredicateFn(e[i]);)if(i+=t,!e[i])return;this.setActiveItem(i)}}_getItemsArray(){return Hi(this._items)?this._items():this._items instanceof Ke?this._items.toArray():this._items}_itemsChanged(i){this._typeahead?.setItems(i);let t=this._activeItem();if(t){let e=i.indexOf(t);e>-1&&e!==this._activeItemIndex()&&(this._activeItemIndex.set(e),this._typeahead?.setCurrentSelectedItemIndex(e))}}};var Mn=class extends Si{_origin="program";setFocusOrigin(i){return this._origin=i,this}setActiveItem(i){super.setActiveItem(i),this.activeItem&&this.activeItem.focus(this._origin)}};var Us=new Map,Rn=class n{_appId=l(We);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(i,t=!1){this._appId!=="ng"&&(i+=this._appId);let e=Us.get(i);return e===void 0?e=0:e++,Us.set(i,e),`${i}${t?n._infix+"-":""}${e}`}static \u0275fac=function(t){return new(t||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})};var wm=new u("MATERIAL_ANIMATIONS"),zs=null;function Sm(){return l(wm,{optional:!0})?.animationsDisabled||l(Ln,{optional:!0})==="NoopAnimations"?"di-disabled":(zs??=l(cr).matchMedia("(prefers-reduced-motion)").matches,zs?"reduced-motion":"enabled")}function He(){return Sm()!=="enabled"}function dr(n){return n!=null&&`${n}`!="false"}var ft=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(ft||{}),lr=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ft.HIDDEN;constructor(i,t,e,a=!1){this._renderer=i,this.element=t,this.config=e,this._animationForciblyDisabledThroughCss=a}fadeOut(){this._renderer.fadeOutRipple(this)}},js=je({passive:!0,capture:!0}),mr=class{_events=new Map;addHandler(i,t,e,a){let r=this._events.get(t);if(r){let o=r.get(e);o?o.add(a):r.set(e,new Set([a]))}else this._events.set(t,new Map([[e,new Set([a])]])),i.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,js)})}removeHandler(i,t,e){let a=this._events.get(i);if(!a)return;let r=a.get(t);r&&(r.delete(e),r.size===0&&a.delete(t),a.size===0&&(this._events.delete(i),document.removeEventListener(i,this._delegateEventHandler,js)))}_delegateEventHandler=i=>{let t=xt(i);t&&this._events.get(i.type)?.forEach((e,a)=>{(a===t||a.contains(t))&&e.forEach(r=>r.handleEvent(i))})}},Tn={enterDuration:225,exitDuration:150},xm=800,Bs=je({passive:!0,capture:!0}),Hs=["mousedown","touchstart"],$s=["mouseup","mouseleave","touchend","touchcancel"],Cm=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=k({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(e,a){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return n})(),xi=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new mr;constructor(i,t,e,a,r){this._target=i,this._ngZone=t,this._platform=a,a.isBrowser&&(this._containerElement=Xt(e)),r&&r.get(Yt).load(Cm)}fadeInRipple(i,t,e={}){let a=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),r=p(p({},Tn),e.animation);e.centered&&(i=a.left+a.width/2,t=a.top+a.height/2);let o=e.radius||Im(i,t,a),c=i-a.left,s=t-a.top,d=r.enterDuration,m=document.createElement("div");m.classList.add("mat-ripple-element"),m.style.left=`${c-o}px`,m.style.top=`${s-o}px`,m.style.height=`${o*2}px`,m.style.width=`${o*2}px`,e.color!=null&&(m.style.backgroundColor=e.color),m.style.transitionDuration=`${d}ms`,this._containerElement.appendChild(m);let h=window.getComputedStyle(m),f=h.transitionProperty,T=h.transitionDuration,F=f==="none"||T==="0s"||T==="0s, 0s"||a.width===0&&a.height===0,O=new lr(this,m,e,F);m.style.transform="scale3d(1, 1, 1)",O.state=ft.FADING_IN,e.persistent||(this._mostRecentTransientRipple=O);let P=null;return!F&&(d||r.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let it=()=>{P&&(P.fallbackTimer=null),clearTimeout(j),this._finishRippleTransition(O)},z=()=>this._destroyRipple(O),j=setTimeout(z,d+100);m.addEventListener("transitionend",it),m.addEventListener("transitioncancel",z),P={onTransitionEnd:it,onTransitionCancel:z,fallbackTimer:j}}),this._activeRipples.set(O,P),(F||!d)&&this._finishRippleTransition(O),O}fadeOutRipple(i){if(i.state===ft.FADING_OUT||i.state===ft.HIDDEN)return;let t=i.element,e=p(p({},Tn),i.config.animation);t.style.transitionDuration=`${e.exitDuration}ms`,t.style.opacity="0",i.state=ft.FADING_OUT,(i._animationForciblyDisabledThroughCss||!e.exitDuration)&&this._finishRippleTransition(i)}fadeOutAll(){this._getActiveRipples().forEach(i=>i.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(i=>{i.config.persistent||i.fadeOut()})}setupTriggerEvents(i){let t=Xt(i);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Hs.forEach(e=>{n._eventManager.addHandler(this._ngZone,e,t,this)}))}handleEvent(i){i.type==="mousedown"?this._onMousedown(i):i.type==="touchstart"?this._onTouchStart(i):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{$s.forEach(t=>{this._triggerElement.addEventListener(t,this,Bs)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(i){i.state===ft.FADING_IN?this._startFadeOutTransition(i):i.state===ft.FADING_OUT&&this._destroyRipple(i)}_startFadeOutTransition(i){let t=i===this._mostRecentTransientRipple,{persistent:e}=i.config;i.state=ft.VISIBLE,!e&&(!t||!this._isPointerDown)&&i.fadeOut()}_destroyRipple(i){let t=this._activeRipples.get(i)??null;this._activeRipples.delete(i),this._activeRipples.size||(this._containerRect=null),i===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),i.state=ft.HIDDEN,t!==null&&(i.element.removeEventListener("transitionend",t.onTransitionEnd),i.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),i.element.remove()}_onMousedown(i){let t=xn(i),e=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+xm;!this._target.rippleDisabled&&!t&&!e&&(this._isPointerDown=!0,this.fadeInRipple(i.clientX,i.clientY,this._target.rippleConfig))}_onTouchStart(i){if(!this._target.rippleDisabled&&!Cn(i)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=i.changedTouches;if(t)for(let e=0;e<t.length;e++)this.fadeInRipple(t[e].clientX,t[e].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(i=>{let t=i.state===ft.VISIBLE||i.config.terminateOnPointerUp&&i.state===ft.FADING_IN;!i.config.persistent&&t&&i.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let i=this._triggerElement;i&&(Hs.forEach(t=>n._eventManager.removeHandler(t,i,this)),this._pointerUpEventsRegistered&&($s.forEach(t=>i.removeEventListener(t,this,Bs)),this._pointerUpEventsRegistered=!1))}};function Im(n,i,t){let e=Math.max(Math.abs(n-t.left),Math.abs(n-t.right)),a=Math.max(Math.abs(i-t.top),Math.abs(i-t.bottom));return Math.sqrt(e*e+a*a)}var Ci=new u("mat-ripple-global-options");var Em={capture:!0},Nm=["focus","mousedown","mouseenter","touchstart"],pr="mat-ripple-loader-uninitialized",ur="mat-ripple-loader-class-name",Vs="mat-ripple-loader-centered",Ii="mat-ripple-loader-disabled",Ei=(()=>{class n{_document=l(C);_animationsDisabled=He();_globalRippleOptions=l(Ci,{optional:!0});_platform=l(Ot);_ngZone=l(U);_injector=l(bt);_eventCleanups;_hosts=new Map;constructor(){let t=l(jt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Nm.map(e=>t.listen(this._document,e,this._onInteraction,Em)))}ngOnDestroy(){let t=this._hosts.keys();for(let e of t)this.destroyRipple(e);this._eventCleanups.forEach(e=>e())}configureRipple(t,e){t.setAttribute(pr,this._globalRippleOptions?.namespace??""),(e.className||!t.hasAttribute(ur))&&t.setAttribute(ur,e.className||""),e.centered&&t.setAttribute(Vs,""),e.disabled&&t.setAttribute(Ii,"")}setDisabled(t,e){let a=this._hosts.get(t);if(a){let r=e||this._isGloballyDisabled();a.target.rippleDisabled=r,!r&&!a.hasSetUpEvents&&(a.hasSetUpEvents=!0,a.renderer.setupTriggerEvents(t))}else e?t.setAttribute(Ii,""):t.removeAttribute(Ii)}_onInteraction=t=>{let e=xt(t);if(e instanceof HTMLElement){let a=e.closest(`[${pr}="${this._globalRippleOptions?.namespace??""}"]`);a&&this._createRipple(a)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let e=this._document.createElement("span");e.classList.add("mat-ripple",t.getAttribute(ur)),t.append(e);let a=this._globalRippleOptions,r=this._animationsDisabled?0:a?.animation?.enterDuration??Tn.enterDuration,o=this._animationsDisabled?0:a?.animation?.exitDuration??Tn.exitDuration,c={rippleDisabled:this._isGloballyDisabled()||t.hasAttribute(Ii),rippleConfig:{centered:t.hasAttribute(Vs),terminateOnPointerUp:a?.terminateOnPointerUp,animation:{enterDuration:r,exitDuration:o}}},s=new xi(c,this._ngZone,e,this._platform,this._injector),d=!c.rippleDisabled;d&&s.setupTriggerEvents(t),this._hosts.set(t,{target:c,renderer:s,hasSetUpEvents:d}),t.removeAttribute(pr)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(t){let e=this._hosts.get(t);e&&(e.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var An=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=k({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(e,a){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return n})();var Mm=new u("MAT_BUTTON_CONFIG");function Gs(n){return n==null?void 0:en(n)}var qs=(()=>{class n{_elementRef=l(rt);_ngZone=l(U);_animationsDisabled=He();_config=l(Mm,{optional:!0});_focusMonitor=l(Nn);_cleanupClick;_renderer=l(Un);_rippleLoader=l(Ei);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=tn(!1,{transform:Y});constructor(){l(Yt).load(An);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",e){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,e):this._elementRef.nativeElement.focus(e)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(e,a){e&2&&(mt("disabled",a._getDisabledAttribute())("aria-disabled",a._getAriaDisabled())("tabindex",a._getTabIndex()),_e(a.color?"mat-"+a.color:""),K("mat-mdc-button-progress-indicator-shown",a.showProgress())("mat-mdc-button-disabled",a.disabled)("mat-mdc-button-disabled-interactive",a.disabledInteractive)("mat-unthemed",!a.color)("_mat-animation-noopable",a._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",Y],disabled:[2,"disabled","disabled",Y],ariaDisabled:[2,"aria-disabled","ariaDisabled",Y],disabledInteractive:[2,"disabledInteractive","disabledInteractive",Y],tabIndex:[2,"tabIndex","tabIndex",Gs],_tabindex:[2,"tabindex","_tabindex",Gs],showProgress:[1,"showProgress"]}})}return n})();var Rm=new u("cdk-dir-doc",{providedIn:"root",factory:()=>l(C)}),Tm=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Ws(n){let i=n?.toLowerCase()||"";return i==="auto"&&typeof navigator<"u"&&navigator?.language?Tm.test(navigator.language)?"rtl":"ltr":i==="rtl"?"rtl":"ltr"}var hr=(()=>{class n{get value(){return this.valueSignal()}valueSignal=At("ltr");change=new lt;constructor(){let t=l(Rm,{optional:!0});if(t){let e=t.body?t.body.dir:null,a=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(Ws(e||a||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var gt=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({})}return n})();var Ni=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({imports:[gt]})}return n})();var Ks=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Mi=(()=>{class n extends qs{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=Am(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let e=this._elementRef.nativeElement.classList,a=this._appearance?Ks.get(this._appearance):null,r=Ks.get(t);a&&e.remove(...a),e.add(...r),this._appearance=t}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],e=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function a(r,o){r&1&&($t(0,"div",2),B(1,3),Vt())}return k({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[Qe],ngContentSelectors:e,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(o,c){o&1&&(_t(t),zn(0,"span",0),B(1),$t(2,"span",1),B(3,1),Vt(),B(4,2),Bt(5,a,2,0,"div",2),zn(6,"span",3)(7,"span",4)),o&2&&(K("mdc-button__ripple",!c._isFab)("mdc-fab__ripple",c._isFab),_(5),Ht(c.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();function Am(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var Ri=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({imports:[Ni,gt]})}return n})();var Dm=new u("MAT_CARD_CONFIG"),Ys=(()=>{class n{appearance;constructor(){let t=l(Dm,{optional:!0});this.appearance=t?.appearance||"raised"}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){return k({type:n,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(a,r){a&2&&K("mat-mdc-card-outlined",r.appearance==="outlined")("mdc-card--outlined",r.appearance==="outlined")("mat-mdc-card-filled",r.appearance==="filled")("mdc-card--filled",r.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(a,r){a&1&&(_t(),B(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return n})(),Zs=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return n})();var Qs=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return n})(),Js=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["mat-card-subtitle"],["","mat-card-subtitle",""],["","matCardSubtitle",""]],hostAttrs:[1,"mat-mdc-card-subtitle"]})}return n})(),tc=(()=>{class n{align="start";static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["mat-card-actions"]],hostAttrs:[1,"mat-mdc-card-actions","mdc-card__actions"],hostVars:2,hostBindings:function(e,a){e&2&&K("mat-mdc-card-actions-align-end",a.align==="end")},inputs:{align:"align"},exportAs:["matCardActions"]})}return n})(),ec=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){let t=[[["","mat-card-avatar",""],["","matCardAvatar",""]],[["mat-card-title"],["mat-card-subtitle"],["","mat-card-title",""],["","mat-card-subtitle",""],["","matCardTitle",""],["","matCardSubtitle",""]],"*"];return k({type:n,selectors:[["mat-card-header"]],hostAttrs:[1,"mat-mdc-card-header"],ngContentSelectors:["[mat-card-avatar], [matCardAvatar]",`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,"*"],decls:4,vars:0,consts:[[1,"mat-mdc-card-header-text"]],template:function(r,o){r&1&&(_t(t),B(0),$t(1,"div",0),B(2,1),Vt(),B(3,2))},encapsulation:2})})()}return n})();var nc=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({imports:[gt]})}return n})();var ic=(()=>{class n{isErrorState(t,e){return!!(t&&t.invalid&&(t.touched||e&&e.submitted))}isSignalErrorState(t){if(!t)return!1;let e=t().invalid(),a=t().touched();return e&&a}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var Pm=new u("mat-chips-default-options",{providedIn:"root",factory:()=>({separatorKeyCodes:[13]})}),ac=new u("MatChipAvatar"),rc=new u("MatChipLeadingIcon"),oc=new u("MatChipTrailingIcon"),sc=new u("MatChipEdit"),cc=new u("MatChipRemove"),lc=new u("MatChip"),mc=(()=>{class n{_elementRef=l(rt);_parentChip=l(lc);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(t){this._disabled=t}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?"":null}constructor(){l(Yt).load(An),this._elementRef.nativeElement.nodeName==="BUTTON"&&this._elementRef.nativeElement.setAttribute("type","button")}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(e){return new(e||n)};static \u0275dir=J({type:n,selectors:[["","matChipContent",""]],hostAttrs:[1,"mat-mdc-chip-action","mdc-evolution-chip__action","mdc-evolution-chip__action--presentational"],hostVars:8,hostBindings:function(e,a){e&2&&(mt("disabled",a._getDisabledAttribute())("aria-disabled",a.disabled),K("mdc-evolution-chip__action--primary",a._isPrimary)("mdc-evolution-chip__action--secondary",!a._isPrimary)("mdc-evolution-chip__action--trailing",!a._isPrimary&&!a._isLeading))},inputs:{disabled:[2,"disabled","disabled",Y],tabIndex:[2,"tabIndex","tabIndex",t=>t==null?-1:en(t)],_allowFocusWhenDisabled:"_allowFocusWhenDisabled"}})}return n})(),Om=(()=>{class n extends mc{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(t){!this.disabled&&this._isPrimary&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static \u0275fac=(()=>{let t;return function(a){return(t||(t=Vi(n)))(a||n)}})();static \u0275dir=J({type:n,selectors:[["","matChipAction",""]],hostVars:3,hostBindings:function(e,a){e&1&&jn("click",function(o){return a._handleClick(o)})("keydown",function(o){return a._handleKeydown(o)}),e&2&&(mt("tabindex",a._getTabindex()),K("mdc-evolution-chip__action--presentational",!1))},features:[Qe]})}return n})();var fr=(()=>{class n{_changeDetectorRef=l(Se);_elementRef=l(rt);_tagName=l(qr);_ngZone=l(U);_focusMonitor=l(Nn);_globalRippleOptions=l(Ci,{optional:!0});_document=l(C);_onFocus=new L;_onBlur=new L;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=He();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=l(Rn).getId("mat-mdc-chip-");ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(t){this._value=t}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(t){this._disabled=t}_disabled=!1;removed=new lt;destroyed=new lt;basicChipAttrName="mat-basic-chip";avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=l(Ei);_injector=l(bt);constructor(){let t=l(Yt);t.load(An),t.load(Os),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:"mat-mdc-chip-ripple",disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(".mat-mdc-chip-action-label"),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=Ui(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(t){(t.keyCode===8&&!t.repeat||t.keyCode===46)&&(t.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(t){return this._getActions().find(e=>{let a=e._elementRef.nativeElement;return a===t||a.contains(t)})}_getActions(){let t=[];return this.editIcon&&t.push(this.editIcon),this.primaryAction&&t.push(this.primaryAction),this.removeIcon&&t.push(this.removeIcon),t}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(t){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{let e=t!==null;e!==this._hasFocusInternal&&(this._hasFocusInternal=e,e?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){let t=["*",[["mat-chip-avatar"],["","matChipAvatar",""],["mat-chip-leading-icon"],["","matChipLeadingIcon",""]],[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],e=["*","mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function a(o,c){o&1&&(w(0,"span",3),B(1,1),v())}function r(o,c){o&1&&(w(0,"span",7),B(1,2),v())}return k({type:n,selectors:[["mat-basic-chip"],["","mat-basic-chip",""],["mat-chip"],["","mat-chip",""]],contentQueries:function(c,s,d){if(c&1&&Qi(d,ac,5)(d,rc,5)(d,sc,5)(d,oc,5)(d,cc,5)(d,ac,5)(d,rc,5)(d,oc,5)(d,sc,5)(d,cc,5),c&2){let m;ot(m=st())&&(s.avatar=m.first),ot(m=st())&&(s.leadingIcon=m.first),ot(m=st())&&(s.editIcon=m.first),ot(m=st())&&(s.trailingIcon=m.first),ot(m=st())&&(s.removeIcon=m.first),ot(m=st())&&(s._allAvatars=m),ot(m=st())&&(s._allLeadingIcons=m),ot(m=st())&&(s._allTrailingIcons=m),ot(m=st())&&(s._allEditIcons=m),ot(m=st())&&(s._allRemoveIcons=m)}},viewQuery:function(c,s){if(c&1&&$r(Om,5),c&2){let d;ot(d=st())&&(s.primaryAction=d.first)}},hostAttrs:[1,"mat-mdc-chip"],hostVars:33,hostBindings:function(c,s){c&1&&jn("keydown",function(m){return s._handleKeydown(m)}),c&2&&(Hr("id",s.id),mt("role",s.role)("aria-label",s.ariaLabel),_e("mat-"+(s.color||"primary")),K("mdc-evolution-chip",!s._isBasicChip)("mdc-evolution-chip--disabled",s.disabled)("mdc-evolution-chip--with-trailing-action",s._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",s._hasLeadingGraphic())("mdc-evolution-chip--with-primary-icon",s.leadingIcon||s.avatar)("mdc-evolution-chip--with-avatar",s.avatar)("mat-mdc-chip-with-avatar",s.avatar)("mat-mdc-chip-with-leading-icon",s.leadingIcon)("mat-mdc-chip-highlighted",s.highlighted)("mat-mdc-chip-disabled",s.disabled)("mat-mdc-basic-chip",s._isBasicChip)("mat-mdc-standard-chip",!s._isBasicChip)("mat-mdc-chip-with-trailing-icon",s._hasTrailingIcon())("_mat-animation-noopable",s._animationsDisabled))},inputs:{role:"role",id:"id",ariaLabel:[0,"aria-label","ariaLabel"],ariaDescription:[0,"aria-description","ariaDescription"],value:"value",color:"color",removable:[2,"removable","removable",Y],highlighted:[2,"highlighted","highlighted",Y],disableRipple:[2,"disableRipple","disableRipple",Y],disabled:[2,"disabled","disabled",Y]},outputs:{removed:"removed",destroyed:"destroyed"},exportAs:["matChip"],features:[Ji([{provide:lc,useExisting:n}])],ngContentSelectors:e,decls:9,vars:2,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipContent",""],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mat-mdc-chip-touch-target"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"]],template:function(c,s){c&1&&(_t(t),yt(0,"span",0),w(1,"span",1)(2,"span",2),Bt(3,a,2,0,"span",3),w(4,"span",4),B(5),yt(6,"span",5),v(),yt(7,"span",6),v()(),Bt(8,r,2,0,"span",7)),c&2&&(_(3),Ht(s._hasLeadingGraphic()?3:-1),_(5),Ht(s._hasTrailingIcon()?8:-1))},dependencies:[mc],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var pc=(()=>{class n{_elementRef=l(rt);_changeDetectorRef=l(Se);_dir=l(hr,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new L;_defaultRole="presentation";get chipFocusChanges(){return this._getChipStream(t=>t._onFocus)}get chipDestroyedChanges(){return this._getChipStream(t=>t.destroyed)}get chipRemovedChanges(){return this._getChipStream(t=>t.removed)}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(t){this._explicitRole=t}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new Ke;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(t=>t._hasFocus())}_syncChipsState(){this._chips?.forEach(t=>{t._chipListDisabled=this._disabled,t._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(t){this._originatesFromChip(t)&&this._keyManager.onKeydown(t)}_isValidIndex(t){return t>=0&&t<this._chips.length}_allowFocusEscape(){let t=this._elementRef.nativeElement.tabIndex;t!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=t))}_getChipStream(t){return this._chips.changes.pipe(ue(null),G(()=>Ui(...this._chips.map(t))))}_originatesFromChip(t){let e=t.target;for(;e&&e!==this._elementRef.nativeElement;){if(e.classList.contains("mat-mdc-chip"))return!0;e=e.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(ue(this._chips)).subscribe(t=>{let e=[];t.forEach(a=>a._getActions().forEach(r=>e.push(r))),this._chipActions.reset(e),this._chipActions.notifyOnChanges()}),this._keyManager=new Mn(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:"ltr").withHomeAndEnd().skipPredicate(t=>this._skipPredicate(t)),this.chipFocusChanges.pipe(vt(this._destroyed)).subscribe(({chip:t})=>{let e=t._getSourceAction(document.activeElement);e&&this._keyManager.updateActiveItem(e)}),this._dir?.change.pipe(vt(this._destroyed)).subscribe(t=>this._keyManager.withHorizontalOrientation(t))}_skipPredicate(t){return t.disabled}_trackChipSetChanges(){this._chips.changes.pipe(ue(null),vt(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(vt(this._destroyed)).subscribe(t=>{let a=this._chips.toArray().indexOf(t.chip),r=t.chip._hasFocus(),o=t.chip._hadFocusOnRemove&&this._keyManager.activeItem&&t.chip._getActions().includes(this._keyManager.activeItem),c=r||o;this._isValidIndex(a)&&c&&(this._lastDestroyedFocusedChipIndex=a)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let t=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),e=this._chips.toArray()[t];e.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():e.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){return k({type:n,selectors:[["mat-chip-set"]],contentQueries:function(a,r,o){if(a&1&&Qi(o,fr,5),a&2){let c;ot(c=st())&&(r._chips=c)}},hostAttrs:[1,"mat-mdc-chip-set","mdc-evolution-chip-set"],hostVars:1,hostBindings:function(a,r){a&1&&jn("keydown",function(c){return r._handleKeydown(c)}),a&2&&mt("role",r.role)},inputs:{disabled:[2,"disabled","disabled",Y],role:"role",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:en(e)]},ngContentSelectors:["*"],decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(a,r){a&1&&(_t(),$t(0,"div",0),B(1),Vt())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();var uc=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({providers:[ic,{provide:Pm,useValue:{separatorKeyCodes:[13]}}],imports:[Ni,gt]})}return n})();var Ti={nome:"Jo\xE3o Vitor Rangel de Godoy",apelido:"Rangel",titulo:"Assistente de Inform\xE1tica I \xB7 Estudante de Ci\xEAncia da Computa\xE7\xE3o",localizacao:"Americana, SP \u2014 Brasil",foto:"https://i.ibb.co/LJL2vNr/20240824-082752-2.jpg",sobre:["Estudante de Ci\xEAncia da Computa\xE7\xE3o na Faculdade de Americana (FAM) e Assistente de Inform\xE1tica no Supermercados Crema, onde atuo com suporte t\xE9cnico, infraestrutura de rede, Windows Server, VMware, rotinas de backup e CFTV.","No dia a dia tamb\xE9m trabalho com o ERP Consinco/TOTVS, escrevendo e otimizando consultas Oracle SQL para classifica\xE7\xE3o fiscal, relat\xF3rios e confer\xEAncia de dados de fornecedores.","Fora do trabalho, construo projetos pessoais que juntam software e eletr\xF4nica automotiva: telemetria veicular via OBD-II, assistente de voz e o desenvolvimento do meu Ford Ka 2009."],experiencia:[{cargo:"Assistente de Inform\xE1tica I",empresa:"Supermercados Crema",periodo:"jan/2025 \u2014 atual",atividades:["Suporte t\xE9cnico e manuten\xE7\xE3o de hardware","Infraestrutura de rede, Windows Server e VMware","Rotinas de backup e sistema de CFTV","ERP Consinco/TOTVS: consultas e otimiza\xE7\xE3o em Oracle SQL (classifica\xE7\xE3o fiscal, relat\xF3rios e dados de fornecedores)","Diagn\xF3stico de problemas de rede Windows (SMB, proxy e credenciais)"]}],formacao:[{curso:"Ci\xEAncia da Computa\xE7\xE3o",instituicao:"Faculdade de Americana (FAM)",periodo:"jun/2024 \u2014 previs\xE3o de conclus\xE3o: meio de 2028",detalhes:"Projetos acad\xEAmicos em Intera\xE7\xE3o Humano-Computador e Sistemas Distribu\xEDdos."}],projetos:[{nome:"RanTech",descricao:"Aplicativo mobile de telemetria veicular em React Native (Expo): leitura OBD-II via Bluetooth/USB, mapa em tempo real e sistema de grupos, desenvolvido em torno do meu Ford Ka 2009.",tecnologias:["React Native","Expo","TypeScript","Firebase","BLE","OBD-II"],link:"https://github.com/Rangel-G/RanTech"},{nome:"Jarvis",descricao:"Assistente de voz pessoal em Python com Gemini, Edge TTS, controle do Spotify, detec\xE7\xE3o local de wake word e gerenciamento de arquivos por voz com confirma\xE7\xE3o.",tecnologias:["Python","Gemini","Edge TTS","Spotipy","openWakeWord"]},{nome:"FuelTechno",descricao:"Projeto predecessor do RanTech: telemetria automotiva OBD-II em aplica\xE7\xE3o desktop Python, com port mobile.",tecnologias:["Python","asyncio","OBD-II"]},{nome:"MyCurriculum-",descricao:"Este site de curr\xEDculo, constru\xEDdo com Angular e Angular Material.",tecnologias:["Angular","TypeScript","Angular Material"],link:"https://github.com/Rangel-G/MyCurriculum-"}],habilidades:["TypeScript","Python","Angular","React Native / Expo","Vue.js","Java","Kotlin","Oracle SQL","Firebase","Git / GitHub","Windows Server","VMware","Redes","Linux","BLE / OBD-II","Eletr\xF4nica automotiva"],idiomas:["Portugu\xEAs (nativo)","Ingl\xEAs (avan\xE7ado)"],contato:[{rotulo:"GitHub",valor:"@Rangel-G",link:"https://github.com/Rangel-G"},{rotulo:"Instagram",valor:"@joaorangelgodoy",link:"https://www.instagram.com/joaorangelgodoy"}],secoes:[{id:"sobre",rotulo:"Sobre mim",icone:"person"},{id:"experiencia",rotulo:"Experi\xEAncia",icone:"work"},{id:"formacao",rotulo:"Forma\xE7\xE3o",icone:"school"},{id:"projetos",rotulo:"Projetos",icone:"code"},{id:"habilidades",rotulo:"Habilidades",icone:"build"},{id:"contato",rotulo:"Contato",icone:"mail"}]};function hc(n){return Error(`Unable to find icon with the name "${n}"`)}function Fm(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function fc(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function gc(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var Lt=class{url;svgText;options;svgElement=null;constructor(i,t,e){this.url=i,this.svgText=t,this.options=e}},bc=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(t,e,a,r){this._httpClient=t,this._sanitizer=e,this._errorHandler=r,this._document=a}addSvgIcon(t,e,a){return this.addSvgIconInNamespace("",t,e,a)}addSvgIconLiteral(t,e,a){return this.addSvgIconLiteralInNamespace("",t,e,a)}addSvgIconInNamespace(t,e,a,r){return this._addSvgIconConfig(t,e,new Lt(a,null,r))}addSvgIconResolver(t){return this._resolvers.push(t),this}addSvgIconLiteralInNamespace(t,e,a,r){let o=this._sanitizer.sanitize(at.HTML,a);if(!o)throw gc(a);let c=Be(o);return this._addSvgIconConfig(t,e,new Lt("",c,r))}addSvgIconSet(t,e){return this.addSvgIconSetInNamespace("",t,e)}addSvgIconSetLiteral(t,e){return this.addSvgIconSetLiteralInNamespace("",t,e)}addSvgIconSetInNamespace(t,e,a){return this._addSvgIconSetConfig(t,new Lt(e,null,a))}addSvgIconSetLiteralInNamespace(t,e,a){let r=this._sanitizer.sanitize(at.HTML,e);if(!r)throw gc(e);let o=Be(r);return this._addSvgIconSetConfig(t,new Lt("",o,a))}registerFontClassAlias(t,e=t){return this._fontCssClassesByAlias.set(t,e),this}classNameForFontAlias(t){return this._fontCssClassesByAlias.get(t)||t}setDefaultFontSetClass(...t){return this._defaultFontSetClass=t,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=zm(this._document),this._defaultFontSetClass}getSvgIconFromUrl(t){let e=this._sanitizer.sanitize(at.RESOURCE_URL,t);if(!e)throw fc(t);let a=this._cachedIconsByUrl.get(e);return a?g(Ai(a)):this._loadSvgIconFromConfig(new Lt(t,null)).pipe($(r=>this._cachedIconsByUrl.set(e,r)),M(r=>Ai(r)))}getNamedSvgIcon(t,e=""){let a=vc(e,t),r=this._svgIconConfigs.get(a);if(r)return this._getSvgFromConfig(r);if(r=this._getIconConfigFromResolvers(e,t),r)return this._svgIconConfigs.set(a,r),this._getSvgFromConfig(r);let o=this._iconSetConfigs.get(e);return o?this._getSvgFromIconSetConfigs(t,o):kn(hc(a))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(t){return t.svgText?g(Ai(this._svgElementFromConfig(t))):this._loadSvgIconFromConfig(t).pipe(M(e=>Ai(e)))}_getSvgFromIconSetConfigs(t,e){let a=this._extractIconWithNameFromAnySet(t,e);if(a)return g(a);let r=e.filter(o=>!o.svgText).map(o=>this._loadSvgIconSetFromConfig(o).pipe(me(c=>{let d=`Loading icon set URL: ${this._sanitizer.sanitize(at.RESOURCE_URL,o.url)} failed: ${c.message}`;return this._errorHandler.handleError(new Error(d)),g(null)})));return yr(r).pipe(M(()=>{let o=this._extractIconWithNameFromAnySet(t,e);if(!o)throw hc(t);return o}))}_extractIconWithNameFromAnySet(t,e){for(let a=e.length-1;a>=0;a--){let r=e[a];if(r.svgText&&r.svgText.toString().indexOf(t)>-1){let o=this._svgElementFromConfig(r),c=this._extractSvgIconFromSet(o,t,r.options);if(c)return c}}return null}_loadSvgIconFromConfig(t){return this._fetchIcon(t).pipe($(e=>t.svgText=e),M(()=>this._svgElementFromConfig(t)))}_loadSvgIconSetFromConfig(t){return t.svgText?g(null):this._fetchIcon(t).pipe($(e=>t.svgText=e))}_extractSvgIconFromSet(t,e,a){let r=t.querySelector(`[id="${e}"]`);if(!r)return null;let o=r.cloneNode(!0);if(o.removeAttribute("id"),o.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(o,a);if(o.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(o),a);let c=this._svgElementFromString(Be("<svg></svg>"));return c.appendChild(o),this._setSvgAttributes(c,a)}_svgElementFromString(t){let e=this._document.createElement("DIV");e.innerHTML=t;let a=e.querySelector("svg");if(!a)throw Error("<svg> tag not found");return a}_toSvgElement(t){let e=this._svgElementFromString(Be("<svg></svg>")),a=t.attributes;for(let r=0;r<a.length;r++){let{name:o,value:c}=a[r],s=o.toLowerCase();s!=="id"&&!s.startsWith("on")&&e.setAttribute(o,c)}for(let r=0;r<t.childNodes.length;r++)t.childNodes[r].nodeType===this._document.ELEMENT_NODE&&e.appendChild(t.childNodes[r].cloneNode(!0));return e}_setSvgAttributes(t,e){return t.setAttribute("fit",""),t.setAttribute("height","100%"),t.setAttribute("width","100%"),t.setAttribute("preserveAspectRatio","xMidYMid meet"),t.setAttribute("focusable","false"),e&&e.viewBox&&t.setAttribute("viewBox",e.viewBox),t}_fetchIcon(t){let{url:e,options:a}=t,r=a?.withCredentials??!1;if(!this._httpClient)throw Fm();if(e==null)throw Error(`Cannot fetch icon from URL "${e}".`);let o=this._sanitizer.sanitize(at.RESOURCE_URL,e);if(!o)throw fc(e);let c=this._inProgressUrlFetches.get(o);if(c)return c;let s=this._httpClient.get(o,{responseType:"text",withCredentials:r}).pipe(M(d=>Be(d)),pe(()=>this._inProgressUrlFetches.delete(o)),Sr());return this._inProgressUrlFetches.set(o,s),s}_addSvgIconConfig(t,e,a){return this._svgIconConfigs.set(vc(t,e),a),this}_addSvgIconSetConfig(t,e){let a=this._iconSetConfigs.get(t);return a?a.push(e):this._iconSetConfigs.set(t,[e]),this}_svgElementFromConfig(t){if(!t.svgElement){let e=this._svgElementFromString(t.svgText);this._setSvgAttributes(e,t.options),t.svgElement=e}return t.svgElement}_getIconConfigFromResolvers(t,e){for(let a=0;a<this._resolvers.length;a++){let r=this._resolvers[a](e,t);if(r)return Um(r)?new Lt(r.url,null,r.options):new Lt(r,null)}}static \u0275fac=function(e){return new(e||n)(y(va,8),y(ba),y(C,8),y(Jt))};static \u0275prov=E({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ai(n){return n.cloneNode(!0)}function vc(n,i){return n+":"+i}function Um(n){return!!(n.url&&n.options)}function zm(n){let i=null,t=!1;return n.fonts&&typeof n.fonts.forEach=="function"&&n.fonts.forEach(e=>{let a=e.family.replace(/['"]/g,"").trim().toLowerCase();(a==="material icons"||a.startsWith("material icons "))&&(t=!0),a.startsWith("material symbols rounded")?i="rounded":a.startsWith("material symbols sharp")?i="sharp":a.startsWith("material symbols")&&(i="outlined")}),[i&&!t?`material-symbols-${i}`:"material-icons","mat-ligature-font"]}var jm=new u("MAT_ICON_DEFAULT_OPTIONS"),Bm=new u("mat-icon-location",{providedIn:"root",factory:()=>{let n=l(C),i=n?n.location:null;return{getPathname:()=>i?i.pathname+i.search:""}}}),yc=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],Hm=yc.map(n=>`[${n}]`).join(", "),$m=/^url\(['"]?#(.*?)['"]?\)$/,_c=(()=>{class n{_elementRef=l(rt);_iconRegistry=l(bc);_location=l(Bm);_errorHandler=l(Jt);_defaultColor;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(t){t!==this._svgIcon&&(t?this._updateSvgIcon(t):this._svgIcon&&this._clearSvgElement(),this._svgIcon=t)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(t){let e=this._cleanupFontValue(t);e!==this._fontSet&&(this._fontSet=e,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(t){let e=this._cleanupFontValue(t);e!==this._fontIcon&&(this._fontIcon=e,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=le.EMPTY;constructor(){let t=l(new ta("aria-hidden"),{optional:!0}),e=l(jm,{optional:!0});e&&(e.color&&(this.color=this._defaultColor=e.color),e.fontSet&&(this.fontSet=e.fontSet)),t||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(t){if(!t)return["",""];let e=t.split(":");switch(e.length){case 1:return["",e[0]];case 2:return e;default:throw Error(`Invalid icon name: "${t}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let t=this._elementsWithExternalReferences;if(t&&t.size){let e=this._location.getPathname();e!==this._previousPath&&(this._previousPath=e,this._prependPathToReferences(e))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(t){this._clearSvgElement();let e=this._location.getPathname();this._previousPath=e,this._cacheChildrenWithExternalReferences(t),this._prependPathToReferences(e),this._elementRef.nativeElement.appendChild(t)}_clearSvgElement(){let t=this._elementRef.nativeElement,e=t.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();e--;){let a=t.childNodes[e];(a.nodeType!==1||a.nodeName.toLowerCase()==="svg")&&a.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let t=this._elementRef.nativeElement,e=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(a=>a.length>0);this._previousFontSetClass.forEach(a=>t.classList.remove(a)),e.forEach(a=>t.classList.add(a)),this._previousFontSetClass=e,this.fontIcon!==this._previousFontIconClass&&!e.includes("mat-ligature-font")&&(this._previousFontIconClass&&t.classList.remove(this._previousFontIconClass),this.fontIcon&&t.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(t){return typeof t=="string"?t.trim().split(" ")[0]:t}_prependPathToReferences(t){let e=this._elementsWithExternalReferences,a=t.startsWith("//")?`/.${t}`:t;e&&e.forEach((r,o)=>{r.forEach(c=>{o.setAttribute(c.name,`url('${a}#${c.value}')`)})})}_cacheChildrenWithExternalReferences(t){let e=t.querySelectorAll(Hm),a=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let r=0;r<e.length;r++)yc.forEach(o=>{let c=e[r],s=c.getAttribute(o),d=s?s.match($m):null;if(d){let m=a.get(c);m||(m=[],a.set(c,m)),m.push({name:o,value:d[1]})}})}_updateSvgIcon(t){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),t){let[e,a]=this._splitIconName(t);e&&(this._svgNamespace=e),a&&(this._svgName=a),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(a,e).pipe(Zt(1)).subscribe(r=>this._setSvgElement(r),r=>{let o=`Error retrieving icon ${e}:${a}! ${r.message}`;this._errorHandler.handleError(new Error(o))})}}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=(function(){return k({type:n,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(a,r){a&2&&(mt("data-mat-icon-type",r._usingFontIcon()?"font":"svg")("data-mat-icon-name",r._svgName||r.fontIcon)("data-mat-icon-namespace",r._svgNamespace||r.fontSet)("fontIcon",r._usingFontIcon()?r.fontIcon:null),_e(r.color?"mat-"+r.color:""),K("mat-icon-inline",r.inline)("mat-icon-no-color",r.color!=="primary"&&r.color!=="accent"&&r.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",Y],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(a,r){a&1&&(_t(),B(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return n})(),wc=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({imports:[gt]})}return n})();var Sc=(()=>{class n{get vertical(){return this._vertical}set vertical(t){this._vertical=dr(t)}_vertical=!1;get inset(){return this._inset}set inset(t){this._inset=dr(t)}_inset=!1;static \u0275fac=function(e){return new(e||n)};static \u0275cmp=k({type:n,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(e,a){e&2&&(mt("aria-orientation",a.vertical?"vertical":"horizontal"),K("mat-divider-vertical",a.vertical)("mat-divider-horizontal",!a.vertical)("mat-divider-inset",a.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(e,a){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-top-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-right-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2})}return n})(),xc=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=W({type:n});static \u0275inj=q({imports:[gt]})}return n})();var Wm=(n,i)=>i.id;function Km(n,i){if(n&1&&(w(0,"a",6)(1,"mat-icon"),I(2),v(),I(3),v()),n&2){let t=i.$implicit;te("href","#"+t.id,Xe),_(2),X(t.icone),_(),we(" ",t.rotulo," ")}}var Di=class n{curriculum=Ti;static \u0275fac=function(t){return new(t||n)};static \u0275cmp=k({type:n,selectors:[["app-sidebar"]],decls:15,vars:6,consts:[[1,"sidebar"],[1,"content"],[1,"profile",3,"alt","src"],[1,"titulo"],[1,"localizacao"],[1,"divider"],["mat-button","",1,"nav-button",3,"href"]],template:function(t,e){t&1&&(w(0,"aside",0)(1,"div",1),yt(2,"img",2),w(3,"h1"),I(4),v(),w(5,"p",3),I(6),v(),w(7,"p",4)(8,"mat-icon"),I(9,"place"),v(),I(10),v(),yt(11,"mat-divider",5),w(12,"nav"),pt(13,Km,4,3,"a",6,Wm),v()()()),t&2&&(_(2),te("alt",Vr("Foto de perfil de ",e.curriculum.nome))("src",e.curriculum.foto),_(2),X(e.curriculum.nome),_(2),X(e.curriculum.titulo),_(4),we(" ",e.curriculum.localizacao," "),_(3),ut(e.curriculum.secoes))},dependencies:[Ri,Mi,xc,Sc,wc,_c],styles:[".sidebar[_ngcontent-%COMP%]{position:fixed;inset:0 auto 0 0;width:300px;overflow-y:auto;background:#111;color:#f5f5f5}.content[_ngcontent-%COMP%]{padding:24px 20px;text-align:center}.profile[_ngcontent-%COMP%]{width:160px;height:160px;object-fit:cover;border-radius:50%;border:3px solid #00bcd4}h1[_ngcontent-%COMP%]{margin:16px 0 4px;font-size:1.35rem;line-height:1.25}.titulo[_ngcontent-%COMP%]{margin:0 0 8px;color:#bdbdbd;font-size:.95rem}.localizacao[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;gap:4px;margin:0;color:#9e9e9e;font-size:.9rem}.localizacao[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px}.divider[_ngcontent-%COMP%]{margin:20px 0;border-top-color:#333}nav[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;text-align:left}.nav-button[_ngcontent-%COMP%]{justify-content:flex-start;color:#f5f5f5;border-radius:50px}.nav-button[_ngcontent-%COMP%]:hover{background:#1e1e1e;color:#00bcd4}@media(max-width:800px){.sidebar[_ngcontent-%COMP%]{position:static;width:auto;overflow:visible}nav[_ngcontent-%COMP%]{flex-direction:row;flex-wrap:wrap;justify-content:center}}"],changeDetection:1})};var Xm=(n,i)=>i.empresa,Ym=(n,i)=>i.curso,Zm=(n,i)=>i.nome,Qm=(n,i)=>i.rotulo;function Jm(n,i){if(n&1&&(w(0,"p"),I(1),v()),n&2){let t=i.$implicit;_(),X(t)}}function tp(n,i){if(n&1&&(w(0,"li"),I(1),v()),n&2){let t=i.$implicit;_(),X(t)}}function ep(n,i){if(n&1&&(w(0,"mat-card")(1,"mat-card-header")(2,"mat-card-title"),I(3),v(),w(4,"mat-card-subtitle"),I(5),v()(),w(6,"mat-card-content")(7,"ul"),pt(8,tp,2,1,"li",null,ye),v()()()),n&2){let t=i.$implicit;_(3),X(t.cargo),_(2),Bn("",t.empresa," \xB7 ",t.periodo),_(3),ut(t.atividades)}}function np(n,i){if(n&1&&(w(0,"mat-card")(1,"mat-card-header")(2,"mat-card-title"),I(3),v(),w(4,"mat-card-subtitle"),I(5),v()(),w(6,"mat-card-content")(7,"p"),I(8),v()()()),n&2){let t=i.$implicit;_(3),X(t.curso),_(2),Bn("",t.instituicao," \xB7 ",t.periodo),_(3),X(t.detalhes)}}function ip(n,i){if(n&1&&(w(0,"mat-chip"),I(1),v()),n&2){let t=i.$implicit;_(),X(t)}}function ap(n,i){if(n&1&&(w(0,"mat-card-actions")(1,"a",9),I(2," Ver no GitHub "),v()()),n&2){let t=Zi().$implicit;_(),te("href",t.link,Xe)}}function rp(n,i){if(n&1&&(w(0,"mat-card")(1,"mat-card-header")(2,"mat-card-title"),I(3),v()(),w(4,"mat-card-content")(5,"p"),I(6),v(),w(7,"mat-chip-set"),pt(8,ip,2,1,"mat-chip",null,ye),v()(),Bt(10,ap,3,1,"mat-card-actions"),v()),n&2){let t=i.$implicit;_(3),X(t.nome),_(3),X(t.descricao),_(2),ut(t.tecnologias),_(2),Ht(t.link?10:-1)}}function op(n,i){if(n&1&&(w(0,"mat-chip"),I(1),v()),n&2){let t=i.$implicit;_(),X(t)}}function sp(n,i){if(n&1&&(w(0,"mat-chip"),I(1),v()),n&2){let t=i.$implicit;_(),X(t)}}function cp(n,i){if(n&1&&(w(0,"li")(1,"strong"),I(2),v(),w(3,"a",10),I(4),v()()),n&2){let t=i.$implicit;_(2),we("",t.rotulo,":"),_(),te("href",t.link,Xe),_(),X(t.valor)}}var ki=class n{curriculum=Ti;static \u0275fac=function(t){return new(t||n)};static \u0275cmp=k({type:n,selectors:[["app-root"]],decls:47,vars:3,consts:[[1,"main"],["id","sobre"],["id","experiencia"],["id","formacao"],["id","projetos"],[1,"projetos"],["id","habilidades"],["id","contato"],[1,"contato"],["mat-button","","target","_blank","rel","noopener",3,"href"],["target","_blank","rel","noopener",3,"href"]],template:function(t,e){t&1&&(yt(0,"app-sidebar"),w(1,"main",0)(2,"section",1)(3,"h2"),I(4,"Sobre mim"),v(),pt(5,Jm,2,1,"p",null,ye),v(),w(7,"section",2)(8,"h2"),I(9,"Experi\xEAncia"),v(),pt(10,ep,10,3,"mat-card",null,Xm),v(),w(12,"section",3)(13,"h2"),I(14,"Forma\xE7\xE3o"),v(),pt(15,np,9,4,"mat-card",null,Ym),v(),w(17,"section",4)(18,"h2"),I(19,"Projetos"),v(),w(20,"div",5),pt(21,rp,11,3,"mat-card",null,Zm),v()(),w(23,"section",6)(24,"h2"),I(25,"Habilidades"),v(),w(26,"mat-chip-set"),pt(27,op,2,1,"mat-chip",null,ye),v(),w(29,"h3"),I(30,"Idiomas"),v(),w(31,"mat-chip-set"),pt(32,sp,2,1,"mat-chip",null,ye),v()(),w(34,"section",7)(35,"h2"),I(36,"Contato"),v(),w(37,"ul",8),pt(38,cp,5,3,"li",null,Qm),w(40,"li")(41,"strong"),I(42,"Localiza\xE7\xE3o:"),v(),I(43),v()()(),w(44,"footer")(45,"p"),I(46),v()()()),t&2&&(_(5),ut(e.curriculum.sobre),_(5),ut(e.curriculum.experiencia),_(5),ut(e.curriculum.formacao),_(6),ut(e.curriculum.projetos),_(6),ut(e.curriculum.habilidades),_(5),ut(e.curriculum.idiomas),_(6),ut(e.curriculum.contato),_(5),we(" ",e.curriculum.localizacao),_(3),Bn("",e.curriculum.nome," \xB7 ",e.curriculum.localizacao))},dependencies:[Di,Ri,Mi,nc,Ys,tc,Qs,ec,Js,Zs,uc,fr,pc],styles:[".main[_ngcontent-%COMP%]{margin-left:300px;padding:32px 40px 16px;max-width:900px}section[_ngcontent-%COMP%]{margin-bottom:40px;scroll-margin-top:24px}h2[_ngcontent-%COMP%]{font-size:1.6rem;margin:0 0 16px;padding-bottom:8px;border-bottom:2px solid #00bcd4}h3[_ngcontent-%COMP%]{margin:24px 0 12px}p[_ngcontent-%COMP%]{line-height:1.6}mat-card[_ngcontent-%COMP%]{margin-bottom:16px}.projetos[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}.projetos[_ngcontent-%COMP%]   mat-card[_ngcontent-%COMP%]{margin-bottom:0;display:flex;flex-direction:column}.projetos[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%]{flex:1}.contato[_ngcontent-%COMP%]{list-style:none;padding:0;line-height:2}.contato[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#00838f;text-decoration:none}.contato[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{text-decoration:underline}footer[_ngcontent-%COMP%]{border-top:1px solid #e0e0e0;padding-top:12px;color:#757575;font-size:.9rem}@media(max-width:800px){.main[_ngcontent-%COMP%]{margin-left:0;padding:24px 20px 12px}}"],changeDetection:1})};la(ki,Ns).catch(n=>console.error(n));
