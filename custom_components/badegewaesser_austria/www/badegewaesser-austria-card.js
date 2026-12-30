/*! Badegewässer Austria — bundled by Rolldown. Edit sources in src/, then `npm run build`. */
var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},r,i,a,o,s,c,l,u,d,f=t((()=>{
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
r=globalThis,i=r.ShadowRoot&&(r.ShadyCSS===void 0||r.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,a=Symbol(),o=/* @__PURE__ */ new WeakMap,s=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(i&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=o.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&o.set(t,e))}return e}toString(){return this.cssText}},c=e=>new s(typeof e==`string`?e:e+``,void 0,a),l=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]);return new s(n,e,a)},u=(e,t)=>{if(i)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),i=r.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=n.cssText,e.appendChild(t)}},d=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return c(t)})(e):e})),p,m,h,g,_,v,y,ee,te,ne,b,x,re,ie,S,ae=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
f(),{is:p,defineProperty:m,getOwnPropertyDescriptor:h,getOwnPropertyNames:g,getOwnPropertySymbols:_,getPrototypeOf:v}=Object,y=globalThis,ee=y.trustedTypes,te=ee?ee.emptyScript:``,ne=y.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},re=(e,t)=>!p(e,t),ie={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:re},Symbol.metadata??=Symbol(`metadata`),y.litPropertyMetadata??=/* @__PURE__ */ new WeakMap,S=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ie){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&m(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ie}static _$Ei(){if(this.hasOwnProperty(b(`elementProperties`)))return;let e=v(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b(`properties`))){let e=this.properties,t=[...g(e),..._(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(d(e))}else e!==void 0&&t.push(d(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?x:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?x:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??re)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}},S.elementStyles=[],S.shadowRootOptions={mode:`open`},S[b(`elementProperties`)]=/* @__PURE__ */ new Map,S[b(`finalized`)]=/* @__PURE__ */ new Map,ne?.({ReactiveElement:S}),(y.reactiveElementVersions??=[]).push(`2.1.2`)}));
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
function oe(e,t){if(!tt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return le===void 0?t:le.createHTML(t)}function C(e,t,n=e,r){if(t===N)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=O(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=C(e,i._$AS(e,t.values),i,r)),t}var se,ce,w,le,ue,T,de,et,E,D,O,tt,nt,rt,k,it,at,A,ot,st,ct,lt,j,M,N,P,ut,F,dt,en,tn,nn,I,rn,an,on,sn,cn,ln=t((()=>{se=globalThis,ce=e=>e,w=se.trustedTypes,le=w?w.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ue=`$lit$`,T=`lit$${Math.random().toFixed(9).slice(2)}$`,de=`?`+T,et=`<${de}>`,E=document,D=()=>E.createComment(``),O=e=>e===null||typeof e!=`object`&&typeof e!=`function`,tt=Array.isArray,nt=e=>tt(e)||typeof e?.[Symbol.iterator]==`function`,rt=`[ 	
\f\r]`,k=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,it=/-->/g,at=/>/g,A=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),ot=/'/g,st=/"/g,ct=/^(?:script|style|textarea|title)$/i,lt=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),j=lt(1),M=lt(2),lt(3),N=Symbol.for(`lit-noChange`),P=Symbol.for(`lit-nothing`),ut=/* @__PURE__ */ new WeakMap,F=E.createTreeWalker(E,129),dt=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=k;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===k?c[1]===`!--`?o=it:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=A):(ct.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=A):o=at:o===A?c[0]===`>`?(o=i??k,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?A:c[3]===`"`?st:ot):o===st||o===ot?o=A:o===it||o===at?o=k:(o=A,i=void 0);let d=o===A&&e[t+1].startsWith(`/>`)?` `:``;a+=o===k?n+et:l>=0?(r.push(s),n.slice(0,l)+ue+n.slice(l)+T+d):n+T+(l===-2?t:d)}return[oe(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},en=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=dt(t,n);if(this.el=e.createElement(l,r),F.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=F.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ue)){let t=u[o++],n=i.getAttribute(e).split(T),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?rn:r[1]===`?`?an:r[1]===`@`?on:I}),i.removeAttribute(e)}else e.startsWith(T)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ct.test(i.tagName)){let e=i.textContent.split(T),t=e.length-1;if(t>0){i.textContent=w?w.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],D()),F.nextNode(),c.push({type:2,index:++a});i.append(e[t],D())}}}else if(i.nodeType===8){if(i.data===de)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(T,e+1))!==-1;)c.push({type:7,index:a}),e+=T.length-1}}a++}}static createElement(e,t){let n=E.createElement(`template`);return n.innerHTML=e,n}},tn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??E).importNode(t,!0);F.currentNode=r;let i=F.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new nn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new sn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=F.nextNode(),a++)}return F.currentNode=E,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},nn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=C(this,e,t),O(e)?e===P||e==null||e===``?(this._$AH!==P&&this._$AR(),this._$AH=P):e!==this._$AH&&e!==N&&this._(e):e._$litType$===void 0?e.nodeType===void 0?nt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==P&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(E.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=en.createElement(oe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new tn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ut.get(e.strings);return t===void 0&&ut.set(e.strings,t=new en(e)),t}k(t){tt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(D()),this.O(D()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ce(e).nextSibling;ce(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=P,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=P}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=C(this,e,t,0),(a=!O(e)||e!==this._$AH&&e!==N)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=C(this,r[n+o],t,o))===N&&(s=this._$AH[o]),a||=!O(s)||s!==this._$AH[o],s===P?e=P:e!==P&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},rn=class extends I{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===P?void 0:e}},an=class extends I{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==P)}},on=class extends I{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=C(this,e,t,0)??P)===N)return;let n=this._$AH,r=e===P&&n!==P||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==P&&(n===P||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},sn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){C(this,e)}},(0,se.litHtmlPolyfillSupport)?.(en,nn),(se.litHtmlVersions??=[]).push(`3.3.3`),cn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new nn(t.insertBefore(D(),e),e,void 0,n??{})}return i._$AI(e),i}})),un,L,dn=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
ae(),ae(),ln(),ln(),un=globalThis,L=class extends S{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=cn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}},L._$litElement$=!0,L.finalized=!0,un.litElementHydrateSupport?.({LitElement:L}),(0,un.litElementPolyfillSupport)?.({LitElement:L}),(un.litElementVersions??=[]).push(`4.2.2`)})),er=t((()=>{})),tr=t((()=>{
/**
* @license
* Copyright 2022 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
ae(),ln(),dn(),er()})),nr,rr=t((()=>{nr=e=>(t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})}}));
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
function R(e){return(t,n)=>typeof n==`object`?ar(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}var ir,ar,or=t((()=>{ae(),ir={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:re},ar=(e=ir,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)}}));
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function z(e){return R({...e,state:!0,attribute:!1})}var sr=t((()=>{or()})),cr=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),lr=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),ur=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),dr=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),ei=t((()=>{
/**
* @license
* Copyright 2021 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),ti=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
rr(),or(),sr(),cr(),lr(),ur(),dr(),ei()}));ti(),tr();var ni=l`
  :host {
    /* No color-scheme here. Home Assistant sets it on the document from the
       active theme and light-dark() below resolves against that; declaring
       "light dark" would hand the choice to the OS setting instead. */

    /* Brand accent. Deep lake teal rather than pool blue: Austrian bathing
       lakes read green-teal, and this hue also has to sit beside the success
       green without being confusable with it. Validated, not eyeballed --
       an earlier #0e7c6b was only delta-E 7.8 from --success-color in normal
       vision, which is below the readable floor. #0a7ea4 measures 16.6. */
    --bade-accent: #0a7ea4;

    /* Semantic states layered over HA's flat semantic colours, so a theme
       author recolours the whole portfolio at once. */
    --bade-ok: var(--success-color, #2e7d32);
    --bade-warn: var(--warning-color, #f57c00);
    --bade-alert: var(--error-color, #c62828);

    /* A FILLED danger surface needs a fill + foreground pair, not the flat
       semantic colour above. Measured on the live box: the flat
       --error-color is #db4437, and white on it is 4.29:1 -- under the 4.5:1
       WCAG 1.4.3 floor for normal text. Our own #c62828 fallback is 5.62:1,
       so testing against the fallback said everything was fine while every
       themed install shipped failing contrast.

       HA's design system has a matched pair for exactly this. Light mode
       resolves to red-50 #dc3146 (white -> 4.59:1) and dark to red-40
       #b30532 (white -> 7.04:1), so the contrast becomes HA's problem to
       keep correct rather than ours to re-measure per theme. */
    --bade-alert-fill: var(--ha-color-fill-danger-loud-resting, #c62828);
    --bade-on-alert: var(--ha-color-on-danger-loud, #fff);

    /* The unsampled part of the season track. */
    --bade-track: light-dark(#e4e9ea, #262b2d);

    --bade-pad-x: var(--ha-space-4, 16px);
    /* 12px, not 16: every section below adds its own gap, and at 16 the
       card spent more height on air than on readings. */
    --bade-pad-y: var(--ha-space-3, 12px);
    --bade-section-gap: var(--ha-space-3, 12px);
    --bade-gap: var(--ha-space-2, 8px);
    --bade-radius-sm: var(--ha-border-radius-sm, 4px);
    --bade-radius-md: var(--ha-border-radius-md, 8px);

    display: block;
  }

  /* Fill the grid cell the dashboard gives us. A sections view puts a fixed
     height on the cell wrapper whenever rows is numeric -- and the user
     causes that by dragging the height handle, since a stored grid_options
     overrides getGridOptions(). Because :host is display: block, it is
     ha-card's containing block, so ha-card's block-size: 100% resolves
     against this rule; without it the percentage computes to auto and the
     card paints over the card below. The two declarations only work as a
     pair: ha-lovelace-card, references/gotchas.md.
     Gated on the layout HA sets on the card: "grid" in a sections view and
     its edit dialog, "panel" in a panel view. The add-card picker sets none
     and centres each preview in a tile as tall as the tallest one in its
     row; an ungated 100% resolved against that tile and stretched the card. */
  :host([layout="grid"]),
  :host([layout="panel"]) {
    block-size: 100%;
  }

  /* Takes the height :host took from the cell. In a cell shorter than the
     content, the photo and banners keep their size and the body scrolls,
     instead of the card spilling over its neighbour. */
  :host([layout="grid"]) ha-card,
  :host([layout="panel"]) ha-card {
    block-size: 100%;
  }

  ha-card {
    /* The card can sit in a 280px sidebar column or a full-width section, and
       it must reflow to its own width rather than the viewport's. */
    container-type: inline-size;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  ha-card > * {
    flex-shrink: 0;
  }

  .body {
    padding: var(--bade-pad-y) var(--bade-pad-x);
  }

  /* min-block-size: 0 is what lets a flex child shrink below its content,
     without which overflow-y never engages. */
  ha-card > .body {
    flex: 1 1 auto;
    min-block-size: 0;
    overflow-y: auto;
  }

  /* -- photo header ----------------------------------------------------- */

  .hero {
    --bade-scrim: rgb(0 0 0 / 0.55);
    /* How far above the text the bottom band spends fading out. The dark
       part stays exactly behind the text; this is only the dissolve above
       it, on an eased curve so it has no visible top edge. A short straight
       ramp (1.25rem) read as a hard band. */
    --hero-fade: 3rem;
    /* How long the photo and the map take to swap: HA's normal step rather
       than its fast one, since each travels the card's full width. */
    --hero-slide: var(--ha-animation-duration-normal, 250ms);

    position: relative;
    isolation: isolate;
    /* Clips the sliding views at the card's sides, and only there: clip,
       unlike hidden, leaves the other axis visible, and the credit's tooltip
       may reach below the photo in a narrow card. */
    overflow-x: clip;
    color: #fff;
  }

  /* The photo's view: picture, shading and caption, which slide as one.
     Positioned, so the caption and the shading stay on it as it moves. */
  .hero-photo {
    position: relative;
    transition: translate var(--hero-slide) ease-in-out;
  }

  /* Every photo is built at 600x210 (20:7). The ratio is pinned here too, so
     the card keeps its height while the image loads; the minimum height gives
     the overlay room in a narrow column, where the sides are cropped instead. */
  .hero-img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 20 / 7;
    min-height: 8.5rem;
    object-fit: cover;
    background: var(--bade-track);
  }

  /* The shading: black from the right edge dissolving towards the left on
     the same eased curve as the band, and a soft vignette at the corners. Both are atmosphere; the contrast the
     text needs comes from the band below, not from these. On the photo's
     view, not the header, so it never darkens the map. */
  .hero-photo::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(
        to left,
        rgb(0 0 0 / 0.7) 0%,
        rgb(0 0 0 / 0.517) 14.25%,
        rgb(0 0 0 / 0.379) 25.5%,
        rgb(0 0 0 / 0.267) 35.25%,
        rgb(0 0 0 / 0.195) 42.375%,
        rgb(0 0 0 / 0.136) 48.75%,
        rgb(0 0 0 / 0.088) 54.75%,
        rgb(0 0 0 / 0.052) 60.15%,
        rgb(0 0 0 / 0.029) 64.575%,
        rgb(0 0 0 / 0.015) 68.25%,
        rgb(0 0 0 / 0.006) 71.4%,
        rgb(0 0 0 / 0.001) 73.65%,
        transparent 75%
      ),
      radial-gradient(
        ellipse 90% 115% at 38% 35%,
        transparent 55%,
        rgb(0 0 0 / 0.4) 100%
      );
  }

  /* One row along the bottom: the name on the left and the temperature on
     the right share a baseline, and the Bundesland and the sample date share
     the one below it.

     CONTRAST: the row sits on a band that is 55% black wherever there is
     text, fading out only above it. Over pure white -- the brightest thing a
     photo can put underneath -- that leaves rgb(115 115 115), relative
     luminance 0.171, and white on it measures 4.7:1: over the 4.5:1 floor
     for normal text, so it holds for the 12px lines as well as the large
     figure. This is the floor, not a starting point: 50% fails the small
     lines (3.9:1). */
  .hero-caption {
    position: absolute;
    inset-inline: 0;
    bottom: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "title temperature"
      "place sampled";
    column-gap: var(--bade-pad-x);
    align-items: last baseline;
    padding: var(--hero-fade) var(--bade-pad-x) var(--ha-space-3, 12px);
    /* Eased "scrim" stops (opacity falls fast, then trails off), which is
       what makes a gradient dissolve instead of ending on a line. */
    background: linear-gradient(
      to top,
      var(--bade-scrim) calc(100% - var(--hero-fade)),
      rgb(0 0 0 / 0.406) calc(100% - var(--hero-fade) * 0.81),
      rgb(0 0 0 / 0.298) calc(100% - var(--hero-fade) * 0.66),
      rgb(0 0 0 / 0.21) calc(100% - var(--hero-fade) * 0.53),
      rgb(0 0 0 / 0.153) calc(100% - var(--hero-fade) * 0.435),
      rgb(0 0 0 / 0.107) calc(100% - var(--hero-fade) * 0.35),
      rgb(0 0 0 / 0.069) calc(100% - var(--hero-fade) * 0.27),
      rgb(0 0 0 / 0.041) calc(100% - var(--hero-fade) * 0.198),
      rgb(0 0 0 / 0.023) calc(100% - var(--hero-fade) * 0.139),
      rgb(0 0 0 / 0.012) calc(100% - var(--hero-fade) * 0.09),
      rgb(0 0 0 / 0.004) calc(100% - var(--hero-fade) * 0.048),
      rgb(0 0 0 / 0.001) calc(100% - var(--hero-fade) * 0.018),
      transparent 100%
    );
  }

  /* The name and its map pin, as one run of text. A plain block on purpose:
     a line clamp (display: -webkit-box) has no baseline to offer the grid,
     which then top-aligns the name and leaves it floating above the
     temperature. The grid aligns this block's last line, and the pin keeps
     that line's baseline where the text puts it (see .map-link). */
  .hero-heading {
    grid-area: title;
    font-size: var(--ha-font-size-xl, 1.429rem);
    font-weight: var(--ha-font-weight-bold, 600);
    line-height: 1.2;
    /* Also what keeps the pin off a line of its own: balancing spreads the
       words over the lines, so the last one keeps a word beside the pin. */
    text-wrap: balance;
    /* A one-word name wider than the column (Naturbadesee at six columns)
       would otherwise run under the temperature. HA sets the document's
       lang to the UI language, so a German UI hyphenates the names by German
       rules; break-word catches any other language, and a word the
       hyphenator doesn't split. */
    hyphens: auto;
    overflow-wrap: break-word;
  }

  /* Inline, so the pin after it continues the same line. */
  .hero-title,
  .title {
    display: inline;
    margin: 0;
    font: inherit;
  }

  .hero-place {
    grid-area: place;
    margin: 2px 0 0;
    font-size: var(--ha-font-size-s, 0.857rem);
  }

  /* Inline text rather than a flex row: the row's baseline then comes from
     the figures. As flex items, the raised unit supplied the baseline and
     the name lined up with the degree sign instead of the digits. */
  .hero-temperature {
    grid-area: temperature;
    justify-self: end;
    margin: 0;
    line-height: 1;
    white-space: nowrap;
  }

  /* The one loud element, in light weight. Proportional figures: tabular
     ones give every digit the width of a 0, which makes "21,5" look loose at
     this size (dataviz: tabular only where numbers stack in a column). */
  .hero-value {
    font-size: var(--ha-font-size-5xl, 2.857rem);
    font-weight: var(--ha-font-weight-light, 300);
    letter-spacing: -0.02em;
  }

  /* What the figure is, standing on the digits' baseline. As an inline
     flex box its baseline is its bottom edge, and the thermometer glyph
     stops 2 of MDI's 24 units above that edge, so it moves down by as much.
     No colour: warmer water is not good or bad news in itself. */
  .hero-icon {
    --bade-hero-icon: 1.75rem;
    --mdc-icon-size: var(--bade-hero-icon);
    display: inline-flex;
    translate: 0 calc(var(--bade-hero-icon) * 2 / 24);
    margin-right: 4px;
  }

  .hero-unit {
    margin-left: 3px;
    font-size: var(--ha-font-size-l, 1.143rem);
    vertical-align: top;
  }

  .hero-sampled {
    grid-area: sampled;
    justify-self: end;
    margin: 2px 0 0;
    font-size: var(--ha-font-size-s, 0.857rem);
    white-space: nowrap;
  }

  /* The date lives on the photo; the body keeps a copy for narrow cards. */
  .reading-block.hero-fallback {
    display: none;
  }

  /* -- photo credit ----------------------------------------------------- */

  .photo-info {
    position: absolute;
    top: var(--bade-gap);
    right: var(--bade-gap);
    z-index: 3;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    max-width: calc(100% - 2 * var(--bade-gap));
  }

  /* The map button takes the corner; the credit moves one disc to its left.
     The tooltip keeps its right edge under the credit's button. */
  .has-map .photo-info {
    right: calc(2 * var(--bade-gap) + 32px);
    max-width: calc(100% - 3 * var(--bade-gap) - 32px);
  }

  .photo-info[hidden] {
    display: none;
  }

  /* 32px: over the 24px WCAG 2.5.8 minimum, and about a fingertip. The
     disc is its own backdrop, since the corner may be bright sky: at 55%
     black, over pure white, the white icon measures 4.7:1, above the 3:1
     WCAG 1.4.11 asks of a control. The map button is the same disc, and
     over the map it measures the same, since the disc is its backdrop
     there too. */
  .photo-info-button,
  .map-toggle {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgb(0 0 0 / 0.55);
    color: #fff;
    cursor: pointer;
    --mdc-icon-size: 22px;
  }

  .photo-info-button:hover,
  .map-toggle:hover {
    background: rgb(0 0 0 / 0.8);
  }

  /* The body's teal ring would disappear against the dark corner. */
  .photo-info-button:focus-visible,
  .map-toggle:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 0;
  }

  /* Same look as the season-track tooltip. Not pointer-events: none, unlike
     that one: WCAG 1.4.13 asks that the pointer can move onto the tooltip
     without it closing, and the wrapper's hover covers both. */
  .photo-tip {
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: 18rem;
    margin-top: 4px;
    padding: 6px 10px;
    border-radius: var(--bade-radius-sm);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    box-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.25));
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
    line-height: 1.4;
  }

  .photo-tip[hidden] {
    display: none;
  }

  .photo-tip-source {
    color: var(--secondary-text-color);
  }

  /* -- map view --------------------------------------------------------- */

  /* Top-right: the map card keeps its own zoom and reset buttons down the
     top-left edge, where this would cover the zoom-in button. */
  .map-toggle {
    position: absolute;
    top: var(--bade-gap);
    right: var(--bade-gap);
    z-index: 3;
  }

  /* Exactly the photo's box, so nothing below moves when the map opens.
     The map card's styles are out of reach inside its shadow root, so its
     card chrome is switched off from here through the variables it reads:
     no corners, border or shadow of its own inside this card. Its text is
     set back to the theme's, which the header's white would override. The
     track colour shows until the map has drawn. */
  .hero-map {
    --ha-card-border-radius: 0;
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;

    position: absolute;
    inset: 0;
    z-index: 1;
    background: var(--bade-track);
    color: var(--primary-text-color);
    translate: 100% 0;
    visibility: hidden;
    /* Hidden only once it has slid out; see the photo's twin below. */
    transition:
      translate var(--hero-slide) ease-in-out,
      visibility 0s var(--hero-slide);
  }

  .hero-map-card {
    position: absolute;
    inset: 0;
    display: block;
  }

  /* The swap. The map comes in from the side its button is on and pushes
     the photo out the other. Each view becomes visible as it starts to
     move in and hidden once it is out, so the one off screen is never
     painted. The reduced-motion block at the end makes both instant. */
  .hero.is-map .hero-photo {
    translate: -100% 0;
    visibility: hidden;
    transition:
      translate var(--hero-slide) ease-in-out,
      visibility 0s var(--hero-slide);
  }

  .hero.is-map .hero-map {
    translate: 0;
    visibility: visible;
    transition: translate var(--hero-slide) ease-in-out;
  }

  /* The body opens with whatever the photo header did not take. */
  .body > :first-child {
    margin-top: 0;
  }

  /* -- heading ---------------------------------------------------------- */

  /* Without a photo, the caption's layout in the body's colours: the name and
     the temperature on one row, the Bundesland and the sample date on the
     next, each pair on a shared baseline. */
  .header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "title temperature"
      "meta meta";
    column-gap: var(--bade-pad-x);
    align-items: last baseline;
  }

  /* Across both columns, so the date never widens the temperature's column
     and narrows the name's. On a card too narrow for both, the date wraps
     under the Bundesland and stays on the right. */
  .header .meta {
    grid-area: meta;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: var(--bade-pad-x);
  }

  .header .sampled {
    margin-inline-start: auto;
    white-space: nowrap;
  }

  /* The same run of name and pin as .hero-heading, and balanced for the
     same reason. */
  .heading {
    grid-area: title;
    font-size: var(--ha-font-size-l, 1.143rem);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.2);
    color: var(--primary-text-color);
    text-wrap: balance;
    /* Same break rules as .hero-heading. */
    hyphens: auto;
    overflow-wrap: break-word;
  }

  /* The "no current data" notice under the name: ha-alert is inline by
     default, so without this it would sit flush against the heading. */
  .unreachable {
    display: block;
  }
  .heading + .unreachable {
    margin-block-start: var(--ha-space-3, 12px);
  }

  /* -- map link --------------------------------------------------------- */

  /* 32px, like the photo credit's button: over the 24px WCAG 2.5.8 minimum,
     and about a fingertip. The negative block margins give the line back
     what the box takes beyond one line of text (1.2em), so the name's last
     line keeps its height and its baseline, which is what the temperature
     aligns to. The box's own padding makes the gap to the last word; the
     2px before it keeps the focus ring off that word, and the padding after
     the icon is handed back, so a short name on a narrow card does not wrap
     for the sake of empty space. */
  .map-link {
    --mdc-icon-size: 1.1em;
    display: inline-grid;
    place-items: center;
    inline-size: 32px;
    block-size: 32px;
    margin-block: calc((1.2em - 32px) / 2);
    margin-inline: 2px calc((1.1em - 32px) / 2);
    vertical-align: middle;
    /* Middle is half the x-height, which left the pin's head level with
       the lowercase letters and its point well below the line. Raised to
       sit on the capitals, the point just under the baseline. A transform,
       so the line itself does not move. */
    translate: 0 -0.12em;
    border-radius: 50%;
    color: var(--secondary-text-color);
    text-decoration: none;
  }

  .map-link:hover {
    color: var(--primary-text-color);
    background: color-mix(in srgb, currentColor 12%, transparent);
  }

  /* Inside the target rather than around it: the ring then marks exactly
     what a tap hits, and stays clear of the name. */
  .map-link:focus-visible {
    outline-offset: -2px;
  }

  /* On the photo the pin is white on the band: 4.7:1 over pure white, above
     the 3:1 WCAG 1.4.11 asks of an icon. Hover darkens rather than tints, as
     on the credit button, so the contrast only goes up. */
  .hero .map-link {
    color: inherit;
  }

  .hero .map-link:hover {
    background: rgb(0 0 0 / 0.3);
  }

  /* The body's teal ring would disappear against the band. */
  .hero .map-link:focus-visible {
    outline: 2px solid #fff;
    outline-offset: -2px;
  }

  .place {
    margin: 2px 0 0;
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--secondary-text-color);
  }

  /* -- closure banner --------------------------------------------------- */

  .closure {
    display: flex;
    align-items: center;
    gap: var(--bade-gap);
    padding: var(--ha-space-3, 12px) var(--bade-pad-x);
    background: var(--bade-alert-fill);
    color: var(--bade-on-alert);
    font-size: var(--ha-font-size-m, 1rem);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .closure ha-icon {
    flex: 0 0 auto;
  }

  .closure-reason {
    font-weight: var(--ha-font-weight-normal, 400);
    opacity: 0.92;
  }

  /* -- season track ----------------------------------------------------- */

  .season {
    margin-top: var(--bade-section-gap);
  }

  /* The photo's date fallback, on the right like the date it stands in for. */
  .reading-block {
    text-align: right;
  }

  /* Right-aligned, and deliberately so after a detour.

     An earlier version tried to anchor the reading exactly over the newest
     sample's dot. Exact anchoring is not achievable here: the newest sample
     is always near the end of the axis (the season closes 31 August), so a
     centred label at that position overflows the card and gets clipped. The
     proportional-spacer approximation that avoided clipping landed about
     60px short — too close to read as alignment, too far to read as an
     anchor, i.e. it just looked like a mistake. The right edge reads as
     deliberate.

     Inline text rather than a flex row, like .hero-temperature: the row's
     baseline then comes from the digits, which the grid lines up with the
     name's last line. Sized like the tiles' values below it. */
  .reading {
    grid-area: temperature;
    justify-self: end;
    margin: 0;
    font-size: var(--ha-font-size-xl, 1.429rem);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
    white-space: nowrap;
  }

  /* The same thermometer on the same baseline as on the photo: an inline
     flex box's baseline is its bottom edge, and the glyph stops 2 of MDI's
     24 units above it. Sized and inked like the tiles' icons. */
  .reading-icon {
    --mdc-icon-size: 0.9em;
    display: inline-flex;
    translate: 0 calc(0.9em * 2 / 24);
    margin-inline-end: 4px;
    color: var(--secondary-text-color);
  }

  .sampled {
    margin: 2px 0 0;
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--secondary-text-color);
  }

  .season-status {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--secondary-text-color);
  }

  /* -- readings --------------------------------------------------------- */

  /* Two by two at every width, and still no boxes: four readings in four
     identical rounded tiles is the generic default and reads as a template.
     Whitespace and the type scale carry the grid. */
  .tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--bade-section-gap) var(--ha-space-4, 16px);
    margin: var(--bade-section-gap) 0 0;
  }

  .tile {
    min-width: 0;
  }

  /* The label is the detail, the value the point: small and quiet above, so
     the eye lands on the number. */
  /* Wraps only as a last resort, so the quality stars can never run into
     the next column. */
  .tile dt {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 4px;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
  }

  .tile dd {
    margin: 0;
  }

  /* Hovering or tapping a measurement puts its season on the track; the
     tile's label lights up to say which reading the track now shows. */
  .tile.is-trackable {
    cursor: pointer;
  }

  .tile.is-tracked dt {
    color: var(--primary-text-color);
  }

  /* Proportional figures: these are standalone values, not a column of
     numbers that has to line up. */
  /* A gap rather than margins between value and unit: where a narrow tile
     wraps the unit to a second line, a gap vanishes at the break and the
     unit starts flush left, where a margin would leave it indented. */
  .tile-value {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    column-gap: 4px;
    margin-top: 2px;
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-xl, 1.429rem);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
  }

  /* What the reading is, in front of its value. Twice the gap the unit
     gets: the icon labels the number, the unit belongs to it. The glyphs
     fill most of their box, so 4px left the bacteria touching the digits. */
  .tile-icon {
    --mdc-icon-size: 0.9em;
    align-self: center;
    margin-inline-end: 4px;
    color: var(--secondary-text-color);
  }

  /* Unit and trend, kept together. Unit-sized, so the arrow reads with the
     unit instead of competing with the figure; its baseline is the unit's,
     which lines up with the figure's. The arrow is centred on the unit's
     line, where it sits on the lowercase letters rather than above them. */
  .tile-tail {
    display: inline-flex;
    align-items: center;
    column-gap: 5px;
    font-size: var(--ha-font-size-s, 0.857rem);
    white-space: nowrap;
  }

  .tile-trend {
    --mdc-icon-size: 1.2em;
    display: inline-flex;
    color: var(--secondary-text-color);
  }

  .tile-value .unit {
    margin-left: 0;
  }

  .tile-detail {
    margin-top: 2px;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
  }

  .unit {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
    font-weight: var(--ha-font-weight-normal, 400);
    margin-left: 4px;
  }

  /* The EU symbol (Decision 2011/321/EU) after the tile's label: stars, or a
     dash for poor. Status colour on the symbol only; the class in words
     below stays in text ink. Smaller in a narrow card, where the tile is
     126px and "Wasserqualität" alone takes about 91 of them. */
  .quality-symbol {
    --mdc-icon-size: 1.1em;
    display: inline-flex;
  }

  .quality-symbol.is-excellent,
  .quality-symbol.is-good {
    color: var(--bade-ok);
  }

  .quality-symbol.is-sufficient {
    color: var(--bade-warn);
  }

  .quality-symbol.is-poor {
    color: var(--bade-alert);
  }

  /* -- attribution ------------------------------------------------------ */

  .attribution {
    margin: var(--bade-section-gap) 0 0;
    padding-top: var(--ha-space-2, 8px);
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    font-size: var(--ha-font-size-xs, 0.786rem);
    line-height: var(--ha-line-height-condensed, 1.2);
    color: var(--secondary-text-color);
  }

  /* -- banners ---------------------------------------------------------- */

  .version-banner {
    display: flex;
    align-items: center;
    gap: var(--bade-gap);
    padding: var(--ha-space-2, 8px) var(--bade-pad-x);
    background: color-mix(in srgb, var(--bade-warn) 16%, transparent);
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
  }

  .version-banner button {
    margin-left: auto;
    font: inherit;
    color: var(--primary-text-color);
    background: transparent;
    border: 1px solid currentColor;
    border-radius: var(--bade-radius-sm);
    padding: 4px 10px;
    cursor: pointer;
    /* WCAG 2.5.8: the minimum target is 24px, and this one clears it. */
    min-height: 24px;
  }

  /* The table-view twin of the season track: every plotted value is also
     reachable as text, so a tooltip is never the only way to read one. Not
     display:none -- that would hide it from screen readers too. */
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  :focus-visible {
    outline: 2px solid var(--bade-accent);
    outline-offset: 2px;
  }

  /* -- narrow columns --------------------------------------------------- */

  /* A sidebar column: a smaller figure, and the date moves off the photo to
     the body, where there is room for it. */
  @container (max-width: 360px) {
    .tile-value,
    .reading {
      font-size: var(--ha-font-size-l, 1.143rem);
    }
    .quality-symbol {
      --mdc-icon-size: 0.85em;
    }
    .hero-value {
      font-size: var(--ha-font-size-3xl, 2rem);
    }
    .hero-icon {
      --bade-hero-icon: 1.25rem;
    }
    .hero-heading {
      font-size: var(--ha-font-size-l, 1.143rem);
    }
    .hero-sampled {
      display: none;
    }
    .reading-block.hero-fallback {
      display: block;
    }
  }

  /* WCAG 2.3.3. HA's own theme already collapses its animation-duration
     tokens under this query, but the card must not rely on the theme doing
     it -- a custom theme may not. */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
      animation: none !important;
    }
  }

  /* Windows High Contrast: keep the track readable when the theme colours
     are replaced wholesale. */
  @media (forced-colors: active) {
    .closure {
      border: 1px solid CanvasText;
    }
  }
`;function ri(e){let t={type:e.type??``};for(let[n,r]of Object.entries(e))oi(r)||(t[n]=r);for(let[e,n]of Object.entries(ai))e in t||(t[e]=n);return t}function ii(e){let t=ai,n={};for(let[r,i]of Object.entries(e))oi(i)||r in t&&t[r]===i||(n[r]=i);let{type:r,...i}=n;return{type:r,...i}}function B(e,t){if(t){if(t.device)return t.device;if(t.entity)return e?.entities?.[t.entity]?.device_id}}var ai,oi,si=t((()=>{ai={show_photo:!0,show_map:!0,show_season_track:!0,show_readings:!0,show_attribution:!0},oi=e=>e==null||e===``}));si();var ci=`0.3.1`,li=`badegewaesser-austria-card`,ui,di,ea,ta,na,ra,ia=t((()=>{ui={no_samples:`Noch keine Proben in dieser Saison`,unreachable:`Keine aktuellen Daten von der AGES`,unreachable_detail:`Verschwindet das nicht von selbst, findest du den Grund unter Einstellungen → Reparaturen.`,closed:`Baden verboten`,sampled_on:`Probe vom {date}`,not_measured:`nicht gemessen`,season_axis_label:`Proben der Saison {year}`,water_quality:`Wasserqualität`,e_coli:`E. coli`,enterococci:`Enterokokken`,secchi_depth:`Sichttiefe`,water_temperature:`Wassertemperatur`,rating_year:`Bewertung {year}`,no_rating:`noch nicht bewertet`,below_limit:`unter der Nachweisgrenze`,attribution:`Datenquelle: AGES · CC BY 3.0 AT`,tile_trend_up:`Gestiegen seit der Probe davor`,tile_trend_down:`Gesunken seit der Probe davor`,tile_trend_steady:`Etwa gleich wie bei der Probe davor`,photo_alt:`Badestelle {name}`,photo_credit:`Fotonachweis`,photo_source:`Quelle: AGES Badegewässer-Monitoring`,map_link:`{name} auf der Karte zeigen`,show_map:`Karte zeigen`,show_photo:`Foto zeigen`},di={excellent:`Ausgezeichnet`,good:`Gut`,sufficient:`Ausreichend`,poor:`Mangelhaft`},ea={entity_missing:`Die Entität {entity} gibt es nicht mehr. Wähle im Karteneditor eine andere aus.`,not_this_integration:`{entity} gehört nicht zu Badegewässer Austria. Wähle eine Entität dieser Integration.`,no_device:`Wähle im Karteneditor ein Badegewässer aus.`,device_missing:`Dieses Badegewässer gibt es nicht mehr. Wähle im Karteneditor ein anderes aus.`},ta={mismatch:`Diese Karte ist veraltet ({card} statt {integration}).`,reload:`Neu laden`},na={device:`Badegewässer`,device_helper:`Welchen See oder Fluss die Karte zeigen soll.`,name:`Titel`,name_helper:`Leer lassen, um den Namen des Badegewässers zu verwenden.`,show_photo:`Foto zeigen`,show_photo_helper:`Ein Bild der Badestelle, sofern es eines gibt.`,show_map:`Karte anbieten`,show_map_helper:`Eine Schaltfläche auf dem Foto wechselt zur Karte der Badestelle und zurück. Ab Home Assistant 2026.9.`,show_season_track:`Saisonverlauf zeigen`,show_season_track_helper:`Die Proben der Saison als Zeitachse.`,show_readings:`Messwerte zeigen`,show_readings_helper:`Wasserqualität, E. coli, Enterokokken und Sichttiefe.`,show_attribution:`Datenquelle zeigen`,show_attribution_helper:`Die Quellenangabe der AGES unter den Messwerten. Die Entitäten tragen sie so oder so.`},ra={card:ui,quality:di,error:ea,version:ta,editor:na}})),aa,oa,sa,ca,la,ua,da=t((()=>{aa={no_samples:`No samples yet this season`,unreachable:`No current data from AGES`,unreachable_detail:`If this doesn't clear on its own, Settings → Repairs explains why.`,closed:`Swimming prohibited`,sampled_on:`Sampled {date}`,not_measured:`not measured`,season_axis_label:`Samples from the {year} season`,water_quality:`Water quality`,e_coli:`E. coli`,enterococci:`Enterococci`,secchi_depth:`Secchi depth`,water_temperature:`Water temperature`,rating_year:`{year} rating`,no_rating:`not yet rated`,below_limit:`below the detection limit`,attribution:`Data source: AGES · CC BY 3.0 AT`,tile_trend_up:`Up since the sample before`,tile_trend_down:`Down since the sample before`,tile_trend_steady:`About the same as the sample before`,photo_alt:`Bathing spot at {name}`,photo_credit:`Photo credit`,photo_source:`Source: AGES bathing-water monitoring`,map_link:`Show {name} on the map`,show_map:`Show map`,show_photo:`Show photo`},oa={excellent:`Excellent`,good:`Good`,sufficient:`Sufficient`,poor:`Poor`},sa={entity_missing:`The entity {entity} no longer exists. Pick another one in the card editor.`,not_this_integration:`{entity} isn't part of Badegewässer Austria. Pick an entity from this integration.`,no_device:`Pick a bathing water in the card editor.`,device_missing:`That bathing water no longer exists. Pick another one in the card editor.`},ca={mismatch:`This card is out of date ({card} instead of {integration}).`,reload:`Reload`},la={device:`Bathing water`,device_helper:`Which lake or river the card should show.`,name:`Title`,name_helper:`Leave empty to use the bathing water's own name.`,show_photo:`Show the photo`,show_photo_helper:`A picture of the bathing spot, where there is one.`,show_map:`Offer the map`,show_map_helper:`A button on the photo switches to a map of the bathing spot and back. Needs Home Assistant 2026.9 or newer.`,show_season_track:`Show the season track`,show_season_track_helper:`This season's samples on a time axis.`,show_readings:`Show the readings`,show_readings_helper:`Water quality, E. coli, enterococci and Secchi depth.`,show_attribution:`Show the data source`,show_attribution_helper:`The AGES credit under the readings. The entities carry it either way.`},ua={card:aa,quality:oa,error:sa,version:ca,editor:la}}));function V(e,t,n={}){let r=(t??H).toLowerCase().split(`-`)[0]??H,[i,a]=e.split(`.`),o=eo[r]??eo[H],s=eo[H],c=e=>i&&a?e?.[i]?.[a]:void 0,l=c(o)??c(s)??e;return Object.entries(n).reduce((e,[t,n])=>e.replaceAll(`{${t}}`,String(n)),l)}var eo,H,to=t((()=>{ia(),da(),eo={de:ra,en:ua},H=`en`}));tr(),to();var no={month:5,day:15},ro={month:8,day:31},io=10,ao=24,oo=44,so=36,co=240,lo=14,uo=3,es=48,ts=4,ns=6,rs=12,is=[5,6,7,8],as=e=>{let t=Date.UTC(e.getUTCFullYear(),0,1),n=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate());return Math.round((n-t)/864e5)};function os(e){let t=e.getUTCFullYear(),n=as(new Date(Date.UTC(t,no.month-1,no.day))),r=as(new Date(Date.UTC(t,ro.month-1,ro.day)))-n;return r<=0?0:Math.min(1,Math.max(0,(as(e)-n)/r))}var ss=e=>{let t=/* @__PURE__ */ new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t};function cs(e,t){let n=Array.from({length:uo},()=>-1/0);return e.map(e=>{if(e.value===null)return null;let r=n.findIndex(n=>e.fraction-n>=t);return r<0?null:(n[r]=e.fraction,r)})}var U=e=>`${(e*100).toFixed(3)}%`;function ls(e){let{samples:t,formatDate:n,formatTemperature:r,language:i}=e,a=us(e);return t.length===0?V(`card.no_samples`,i):t.map(e=>{let t=ss(e.date);return`${t?n(t):e.date}: ${r(a(e),e)}`}).join(`, `)}function us(e){let t=e.read??(e=>e.water_temperature);return e=>t(e)??null}function ds(e){let{samples:t,now:n,language:r,formatDate:i,formatTemperature:a,formatLabel:o,hovered:s,onHover:c,axisWidth:l}=e,u=us(e),d=os(n),f=t.map(e=>({sample:e,date:ss(e.date)})).filter(e=>e.date!==null).map(e=>{let t=os(e.date);return{...e,fraction:t,cx:U(t)}}),p=cs(f.map(e=>({fraction:e.fraction,value:u(e.sample)})),so/(l&&l>0?l:co)),m=Math.max(0,...p.map(e=>e??0))*lo,h=ao+m,g=f.length-1,_=s==null?void 0:f[s],v=f.at(-1)?.date.getUTCFullYear()??n.getUTCFullYear(),y=e=>new Intl.DateTimeFormat(r??`en`,{month:`short`,timeZone:`UTC`}).format(new Date(Date.UTC(v,e-1,15)));return j`
    <div class="track-wrap">
      <!-- role="group", not "img". ARIA makes every descendant of an img
           presentational, so the focusable, labelled points below would take
           keyboard focus and announce nothing (axe: nested-interactive,
           WCAG 4.1.2). A group keeps the axis label AND exposes the points. -->
      <svg
        class="track"
        style=${m?`height:${es+m}px`:P}
        role="group"
        aria-label=${V(`card.season_axis_label`,r,{year:v})}
      >
        <!-- Solid hairlines only. A dashed rule reads as a threshold or a
             projection when it is just an axis. -->
        ${M`<line
          class="track-ground"
          x1=${U(0)} y1=${h} x2=${U(1)} y2=${h}
        />`}
        ${M`<line
          class="track-filled"
          x1=${U(0)} y1=${h} x2=${U(d)} y2=${h}
        />`}
        ${is.map((e,t)=>{let n=os(new Date(Date.UTC(v,e-1,t===0?no.day:1)));return M`<text
            class="month"
            x=${U(n)}
            y=${oo+m}
            text-anchor=${t===0?`start`:`middle`}
          >${y(e)}</text>`})}
        ${f.map((e,t)=>{let n=u(e.sample),r=p[t];return r!=null&&n!==null?M`<text
                class=${t===g?`value-label is-latest`:`value-label`}
                x=${e.cx}
                y=${io+m-r*lo}
                text-anchor="middle"
                aria-hidden="true"
              >${o(n,e.sample)}</text>`:P})}
        ${f.map((e,t)=>M`
            <g
              class=${t===g?`point is-latest`:`point`}
              tabindex="0"
              role="img"
              aria-label=${`${i(e.date)}: ${a(u(e.sample),e.sample)}`}
              @pointerenter=${()=>c?.(t)}
              @pointerleave=${()=>c?.(null)}
              @focus=${()=>c?.(t)}
              @blur=${()=>c?.(null)}
            >
              <circle
                class="dot"
                cx=${e.cx}
                cy=${h}
                r=${t===g?ns:ts}
              />
              <circle class="hit" cx=${e.cx} cy=${h} r=${rs} />
            </g>
          `)}
      </svg>
      ${_?j`<div
            class="tip"
            role="status"
            style=${`--tip-x:${_.cx}`}
          >
            <span class="tip-date">${i(_.date)}</span>
            <span class="tip-value"
              >${a(u(_.sample),_.sample)}</span
            >
          </div>`:P}
    </div>
  `}var ec=l`
  /* Room for the end dots at 0% and 100%: the latest dot's radius
     (LATEST_R, 6px) plus 2. Keep in step with LATEST_R by hand. */
  .track-wrap {
    position: relative;
    padding-inline: 8px;
    margin-top: var(--ha-space-1, 4px);
  }

  /* An in-card tooltip rather than an SVG <title>. The native one renders as
     an OS tooltip box outside the card, unthemed and detached from the point
     it describes. This one sits above its dot, inherits the theme, and
     appears on keyboard focus as well as hover — the values also stay
     reachable as text in the visually-hidden twin, so it enhances rather than
     gates. */
  .tip {
    position: absolute;
    /* Over the dot and its value label, which it stands in for. */
    bottom: 34px;
    left: clamp(0px, var(--tip-x), 100%);
    translate: -50% 0;
    display: flex;
    gap: var(--ha-space-2, 8px);
    align-items: baseline;
    white-space: nowrap;
    padding: 4px 8px;
    border-radius: var(--bade-radius-sm, 4px);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    box-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.25));
    font-size: var(--ha-font-size-s, 0.857rem);
    pointer-events: none;
    z-index: 1;
  }

  .tip-date {
    color: var(--secondary-text-color);
  }

  .tip-value {
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }

  .point {
    cursor: default;
  }

  .point:focus-visible {
    outline: 2px solid var(--bade-accent);
    outline-offset: 2px;
    border-radius: var(--bade-radius-sm, 4px);
  }

  .track {
    display: block;
    width: 100%;
    /* Sized to include the month labels. A container that fits only the plot
       gives the card a tiny nested scrollbar instead of an axis.

       There is no viewBox on purpose, so one CSS pixel is one user unit: r=4
       draws a 8px CIRCLE at any card width. With a viewBox plus
       preserveAspectRatio="none" the x and y scales differ and every dot
       renders as a horizontally stretched ellipse. */
    height: 48px;
    overflow: visible;
  }

  .track-ground {
    stroke: var(--bade-track);
    stroke-width: 2;
    stroke-linecap: round;
  }

  .track-filled {
    stroke: var(--bade-accent);
    stroke-width: 2;
    stroke-linecap: round;
  }

  .dot {
    fill: var(--bade-accent);
    /* A 2px surface ring rather than a border, so overlapping dots separate
       without drawing an outline around every mark. */
    stroke: var(--ha-card-background, var(--card-background-color, #fff));
    stroke-width: 2;
  }

  .hit {
    fill: transparent;
    /* Pointer only; the group carries the accessible name. */
    pointer-events: all;
  }

  .month {
    fill: var(--secondary-text-color);
    font-size: 10px;
    font-family: var(--ha-font-family-body, inherit);
  }

  /* Text tokens, never the mark's colour: the dot carries identity, the
     label only the value. The latest reads in full ink, the others quieter. */
  .value-label {
    fill: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 0.857rem);
    font-family: var(--ha-font-family-body, inherit);
  }

  .value-label.is-latest {
    fill: var(--primary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  @media (forced-colors: active) {
    .track-filled,
    .dot {
      forced-color-adjust: none;
    }
  }
`,tc,nc,rc,W,G,K,q,J,ic,ac=t((()=>{tc=`badegewaesser_austria`,nc=`photo`,rc=/* @__PURE__ */ new Set([`unknown`,`unavailable`,``,`none`]),W=e=>e!==void 0&&!rc.has(e.state.toLowerCase()),G=e=>{if(!W(e))return null;let t=Number(e?.state);return Number.isFinite(t)?t:null},K=e=>e?.locale?.language??e?.language,q=(e,t,n=1)=>e===null?null:new Intl.NumberFormat(t??`en`,{minimumFractionDigits:n,maximumFractionDigits:n}).format(e),J=(e,t)=>new Intl.DateTimeFormat(t??`en`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(e),ic=(e,t,n)=>{let r=q(e,n,0);return r===null?null:t?`<${r}`:r}}));function Y(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var oc,sc=t((()=>{oc=(e,t,n)=>{e.dispatchEvent(new CustomEvent(t,{detail:n,bubbles:!0,composed:!0}))}})),cc=/* @__PURE__ */ n({BadegewaesserAustriaCardEditor:()=>X}),lc,uc,dc,X,el=t((()=>{tr(),to(),sc(),ac(),lc=[{name:`device`,required:!0,selector:{device:{filter:{integration:tc}}}},{name:`name`,selector:{text:{}}},{name:`show_photo`,selector:{boolean:{}}},{name:`show_map`,selector:{boolean:{}}},{name:`show_season_track`,selector:{boolean:{}}},{name:`show_readings`,selector:{boolean:{}}},{name:`show_attribution`,selector:{boolean:{}}}],uc=/* @__PURE__ */ new Set([`show_photo`,`show_map`]),dc=lc.filter(e=>!uc.has(e.name)),X=class extends L{constructor(...e){super(...e),this._computeLabel=e=>V(`editor.${e.name}`,K(this.hass)),this._computeHelper=e=>{let t=`editor.${e.name}_helper`,n=V(t,K(this.hass));return n===t?void 0:n},this._valueChanged=e=>{let t=ii(e.detail.value);this._config=t,oc(this,`config-changed`,{config:t})}}setConfig(e){this._config=e}render(){return!this.hass||!this._config?P:j`
      <ha-form
        .hass=${this.hass}
        .data=${ri(this._config)}
        .schema=${this._hasPhoto()?lc:dc}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_hasPhoto(){let e=B(this.hass,this._config);return e?Object.values(this.hass?.entities??{}).some(t=>t.device_id===e&&t.platform===`badegewaesser_austria`&&t.translation_key===`photo`):!1}},Y([R({attribute:!1})],X.prototype,`hass`,void 0),Y([z()],X.prototype,`_config`,void 0),X=Y([nr(`badegewaesser-austria-card-editor`)],X)}));tr(),ti(),si(),to(),ac();var Z={temperature:`water_temperature`,quality:`water_quality`,eColi:`e_coli`,enterococci:`enterococci`,secchi:`secchi_depth`,lastSample:`last_sample`,closed:`closed`,season:`bathing_season`,photo:nc},tl={excellent:{icon:`mdi:star`,count:3},good:{icon:`mdi:star`,count:2},sufficient:{icon:`mdi:star`,count:1},poor:{icon:`mdi:minus`,count:1}},Q={temperature:`mdi:thermometer-water`,secchi:`mdi:eye-outline`,e_coli:`mdi:bacteria`,enterococci:`mdi:bacteria-outline`},nl=.2,rl=.2,il={up:`mdi:arrow-up`,down:`mdi:arrow-down`,steady:`mdi:arrow-right`};function al(e,t,n){let r=e.at(-1),i=r?t(r):null;if(!r||i==null)return null;let a=e.slice(0,-1).filter(e=>t(e)!=null).at(-1);if(!a)return null;let o=Math.round((i-(t(a)??i))*1e3)/1e3;return{direction:n(r,a,o)?`steady`:o>0?`up`:`down`,delta:o}}var ol=e=>al(e,e=>e.secchi_depth,(e,t,n)=>Math.abs(n)<nl);function sl(e,t){let n=e=>e[`${t}_below_limit`]===!0;return al(e,e=>e[t],(e,r,i)=>{if(n(e)&&n(r))return!0;let a=Math.max(e[t]??0,r[t]??0);return Math.abs(i)<=rl*a})}function cl(e){let t=e?.attributes.latitude,n=e?.attributes.longitude;if(typeof t==`number`&&typeof n==`number`&&Number.isFinite(t)&&Number.isFinite(n)&&t!==0&&n!==0&&!(Math.abs(t)>90||Math.abs(n)>180))return{latitude:t,longitude:n}}function ll(e){let t=cl(e);if(!t)return;let n=t.latitude.toFixed(6),r=t.longitude.toFixed(6);return`https://www.openstreetmap.org/?mlat=${n}&mlon=${r}#map=16/${n}/${r}`}function ul(e){let t=e?.config?.components;return Array.isArray(t)&&t.includes(`map_tiles`)}var dl=13;function eu(e){return{type:`map`,entities:[{entity:e,label_mode:`icon`}],theme_mode:`auto`,hours_to_show:0,default_zoom:dl}}function tu(e,t,n,r){if(!e.device&&!e.entity)return V(`error.no_device`,r);if(!e.device&&e.entity){let n=t.entities?.[e.entity];if(!n||!t.states[e.entity])return V(`error.entity_missing`,r,{entity:e.entity});if(n.platform!==`badegewaesser_austria`)return V(`error.not_this_integration`,r,{entity:e.entity})}if(Object.keys(n).length===0)return V(`error.device_missing`,r)}var $=class extends L{constructor(...e){super(...e),this.preview=!1,this._hoveredPoint=null,this._trackHover=null,this._trackPinned=null,this._photoTip=!1,this._photoTipHovered=!1,this._photoTipPinned=!1,this._versionChecked=!1,this._showMap=!1,this._mapFailed=!1,this._mapLoading=!1,this._reload=async()=>{try{if(`caches`in window){let e=await caches.keys();await Promise.all(e.map(e=>caches.delete(e)))}}catch{}location.reload()},this._mapWheel={handleEvent:e=>{e.ctrlKey||e.stopPropagation()},capture:!0,passive:!0}}static{this.styles=[ni,ec]}static async getConfigElement(){return await Promise.resolve().then(()=>(el(),cc)),document.createElement(`badegewaesser-austria-card-editor`)}static getStubConfig(e){return{device:Object.values(e.entities??{}).find(e=>e.platform===`badegewaesser_austria`&&e.device_id)?.device_id??``}}setConfig(e){if(!e)throw Error(V(`error.no_device`,void 0));this._config=ri(e)}getCardSize(){let e=this._config??ri({}),t=1;return this._showsPhoto()&&(t+=4),e.show_season_track&&(t+=1),e.show_readings&&(t+=3),t}_showsPhoto(){let e=this._config??ri({}),t=this.hass?this._siteEntities()?.[Z.photo]:void 0;return e.show_photo&&(!this.hass||W(t))}getGridOptions(){return{columns:12,min_columns:6,rows:`auto`,min_rows:this._showsPhoto()?4:2}}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>{let t=Math.round(e[0]?.contentRect.width??0);t>0&&t!==this._width&&(this._width=t)}),this._resizeObserver.observe(this))}disconnectedCallback(){this._resizeObserver?.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}willUpdate(e){let t=this._mapCard;if(t&&(e.has(`hass`)&&this.hass&&(t.hass=this.hass),e.has(`_config`))){let e=this._siteEntities()?.[Z.temperature]?.entity_id;e&&e!==this._mapEntityId&&(t.setConfig?.(eu(e)),this._mapEntityId=e)}}updated(){this._checkVersion()}async _checkVersion(){if(!this._versionChecked&&this.hass?.callWS){this._versionChecked=!0;try{let e=await this.hass.callWS({type:`${tc}/card_version`});e?.version&&e.version!==`0.3.1`&&(this._staleVersion=e.version)}catch{}}}_siteEntities(){let e=this.hass,t=B(e,this._config);if(!e||!t)return;let n={};for(let r of Object.values(e.entities??{}))r.device_id===t&&r.platform===`badegewaesser_austria`&&r.translation_key&&(n[r.translation_key]=e.states[r.entity_id]);return n}_deviceName(){let e=B(this.hass,this._config),t=e?this.hass?.devices?.[e]:void 0;return t?.name_by_user??t?.name}render(){let e=this._config,t=this.hass;if(!e||!t)return P;let n=K(t),r=this._siteEntities()??{},i=tu(e,t,r,n);if(i)return this._renderAlert(i);let a=e.name??this._deviceName()??``;if(Object.values(r).every(e=>!e||e.state===`unavailable`))return this._renderAlert(V(`card.unreachable_detail`,n),{heading:V(`card.unreachable`,n),title:a});let o=r[Z.temperature],s=r[Z.closed],c=r[Z.season],l=o?.attributes.season_samples??[],u=c?.state===`on`,d=s?.state===`on`,f=r[Z.photo],p=e.show_photo?this._photoUrl(f):void 0,m=p!==void 0&&this._photoFailed!==p,h=this._renderMapLink(a,ll(o),n),g=m&&e.show_map&&!this._mapFailed&&cl(o)!==void 0&&ul(t)?o?.entity_id:void 0;return j`
      <ha-card>
        ${m?this._renderHero(p,f,a,h,g,o,l,n):P}
        ${this._renderVersionBanner(n)}
        ${d?this._renderClosure(s,n):P}
        <div class="body">
          ${m?P:this._renderHeader(a,h,o,l,n)}
          ${e.show_season_track?this._renderSeason(o,r,l,u,n,m):P}
          ${e.show_readings?this._renderReadings(r,l,n):P}
          ${e.show_attribution?j`<p class="attribution">${V(`card.attribution`,n)}</p>`:P}
        </div>
      </ha-card>
    `}_renderAlert(e,t){return t?j`
      <ha-card>
        ${this._renderVersionBanner(K(this.hass))}
        <div class="body">
          ${t.title?j`<div class="heading"><h2 class="title">${t.title}</h2></div>`:P}
          <ha-alert class="unreachable" alert-type="warning" .title=${t.heading}
            >${e}</ha-alert
          >
        </div>
      </ha-card>
    `:j`
        <ha-card>
          <div class="body"><ha-alert alert-type="error">${e}</ha-alert></div>
        </ha-card>
      `}_renderVersionBanner(e){return!this._staleVersion||this.preview?P:j`
      <div class="version-banner">
        <ha-icon icon="mdi:refresh" aria-hidden="true"></ha-icon>
        <span
          >${V(`version.mismatch`,e,{card:ci,integration:this._staleVersion})}</span
        >
        <button type="button" @click=${this._reload}>
          ${V(`version.reload`,e)}
        </button>
      </div>
    `}_renderClosure(e,t){let n=e?.attributes.closure_reason;return j`
      <div class="closure">
        <ha-icon icon="mdi:close-octagon" aria-hidden="true"></ha-icon>
        <span>${V(`card.closed`,t)}</span>
        ${typeof n==`string`&&n?j`<span class="closure-reason">${n}</span>`:P}
      </div>
    `}_renderHero(e,t,n,r,i,a,o,s){let c=t?.attributes.attribution,l=typeof c==`string`?c:``,u=B(this.hass,this._config),d=u?this.hass?.devices?.[u]?.model:void 0,f=q(G(a),s),p=a?.attributes.unit_of_measurement,m=o.at(-1),h=this._showMap&&i!==void 0,g=[`hero`,i?`has-map`:``,h?`is-map`:``].filter(Boolean).join(` `);return j`
      <div class=${g}>
        <div class="hero-photo" ?inert=${h}>
          <img
            class="hero-img"
            src=${e}
            alt=${V(`card.photo_alt`,s,{name:n})}
            width="600"
            height="210"
            decoding="async"
            @error=${()=>this._onPhotoError(e)}
          />
          <div class="hero-caption">
            <div class="hero-heading"><h2 class="hero-title">${n}</h2>${r}</div>
            ${d?j`<p class="hero-place">${d}</p>`:P}
            <p class=${f===null?`hero-temperature is-missing`:`hero-temperature`}>
              <ha-icon
                class="hero-icon"
                icon=${Q.temperature}
                aria-hidden="true"
              ></ha-icon
              ><span class="hero-value">${f??`—`}</span>${f!==null&&typeof p==`string`?j`<span class="hero-unit">${p}</span>`:P}
            </p>
            ${m?j`<p class="hero-sampled">
                  ${V(`card.sampled_on`,s,{date:J(/* @__PURE__ */ new Date(`${m.date}T00:00:00Z`),s)})}
                </p>`:P}
          </div>
        </div>
        ${l?this._renderPhotoCredit(l,s,h):P}
        ${i?j`${h?j`<h2 class="visually-hidden">${n}</h2>`:P}
              ${this._renderMapToggle(i,h,s)}
              <div class="hero-map" ?inert=${!h} @wheel=${this._mapWheel}>
                ${this._mapCard??P}
              </div>`:P}
      </div>
    `}_renderMapToggle(e,t,n){let r=V(t?`card.show_photo`:`card.show_map`,n);return j`<button
      type="button"
      class="map-toggle"
      aria-label=${r}
      title=${r}
      @click=${()=>this._toggleMap(e)}
    >
      <ha-icon icon=${t?`mdi:image-outline`:`mdi:map-outline`} aria-hidden="true"></ha-icon>
    </button>`}_toggleMap(e){this._showMap=!this._showMap,this._photoTipHovered=!1,this._photoTipPinned=!1,this._photoTip=!1,this._showMap&&this._createMap(e)}async _createMap(e){if(!(this._mapCard||this._mapLoading)){this._mapLoading=!0;try{let t=await window.loadCardHelpers?.();if(!t)throw Error(`window.loadCardHelpers is not available`);let n=t.createCardElement(eu(e));n.layout=`grid`,this.hass&&(n.hass=this.hass),n.classList.add(`hero-map-card`),this._mapEntityId=e,this._mapCard=n}catch(e){console.warn(`badegewaesser-austria-card: the map could not be created`,e),this._mapFailed=!0,this._showMap=!1}finally{this._mapLoading=!1}}}_renderPhotoCredit(e,t,n){let r=()=>{this._photoTip=this._photoTipHovered||this._photoTipPinned},i=()=>{this._photoTipHovered=!1,this._photoTipPinned=!1,r()};return j`
      <div
        class="photo-info"
        ?hidden=${n}
        @pointerenter=${()=>{this._photoTipHovered=!0,r()}}
        @pointerleave=${()=>{this._photoTipHovered=!1,r()}}
      >
        <button
          type="button"
          class="photo-info-button"
          aria-label=${V(`card.photo_credit`,t)}
          aria-describedby="photo-tip"
          @click=${()=>{this._photoTipPinned=!this._photoTipPinned,r()}}
          @focus=${()=>{this._photoTipHovered=!0,r()}}
          @blur=${i}
          @keydown=${e=>{e.key===`Escape`&&i()}}
        >
          <ha-icon icon="mdi:information-outline" aria-hidden="true"></ha-icon>
        </button>
        <div class="photo-tip" id="photo-tip" role="tooltip" ?hidden=${!this._photoTip}>
          <span>${e}</span>
          <span class="photo-tip-source">${V(`card.photo_source`,t)}</span>
        </div>
      </div>
    `}_photoUrl(e){let t=e?.attributes.entity_picture;if(e&&W(e)&&typeof t==`string`)return this._photo?.state!==e.state&&(this._photo={state:e.state,url:t}),this._photo.url}_onPhotoError(e){let t=this._siteEntities()?.[Z.photo]?.attributes.entity_picture;typeof t==`string`&&t!==e?(this._photo=void 0,this.requestUpdate()):this._photoFailed=e}_renderMapLink(e,t,n){if(!t)return P;let r=V(`card.map_link`,n,{name:e});return j`<a
      class="map-link"
      href=${t}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${r}
      title=${r}
      ><ha-icon icon="mdi:map-marker" aria-hidden="true"></ha-icon
    ></a>`}_renderTrend(e,t){return e?j`<ha-icon
        class="tile-trend"
        icon=${il[e.direction]}
        aria-hidden="true"
      ></ha-icon
      ><span class="visually-hidden"
        >${V(`card.tile_trend_${e.direction}`,t)}</span
      >`:P}_renderHeader(e,t,n,r,i){let a=q(G(n),i),o=n?.attributes.unit_of_measurement,s=r.at(-1);return j`
      <div class="header">
        <div class="heading"><h2 class="title">${e}</h2>${t}</div>
        <p class="reading">
          <ha-icon
            class="reading-icon"
            icon=${Q.temperature}
            aria-hidden="true"
          ></ha-icon
          ><span class=${a===null?`temperature is-missing`:`temperature`}
            >${a??`—`}</span
          >${a!==null&&typeof o==`string`?j`<span class="unit">${o}</span>`:P}
        </p>
        <div class="meta">
          ${this._renderPlace()}
          ${s?j`<p class="sampled">
                ${V(`card.sampled_on`,i,{date:J(/* @__PURE__ */ new Date(`${s.date}T00:00:00Z`),i)})}
              </p>`:P}
        </div>
      </div>
    `}_renderPlace(){let e=B(this.hass,this._config),t=e?this.hass?.devices?.[e]?.model:void 0;return t?j`<p class="place">${t}</p>`:P}_renderSeason(e,t,n,r,i,a=!1){let o=e?.attributes.unit_of_measurement,s=n.at(-1),c=s?/* @__PURE__ */ new Date(`${s.date}T00:00:00Z`):null,l={samples:n,now:/* @__PURE__ */ new Date,inSeason:r,language:i,formatDate:e=>J(e,i),hovered:this._hoveredPoint,onHover:e=>{this._hoveredPoint=e},formatLabel:e=>`${q(e,i)??``}°`,axisWidth:this._width?this._width-48:void 0,formatTemperature:e=>q(e,i)===null?V(`card.not_measured`,i):`${q(e,i)} ${typeof o==`string`?o:`°C`}`,...this._trackMetric(this._trackHover??this._trackPinned,t,i)};return j`
      <div class="season">
        ${a&&c?j`<div class="reading-block hero-fallback">
              <p class="sampled">
                ${V(`card.sampled_on`,i,{date:J(c,i)})}
              </p>
            </div>`:P}
        ${ds(l)}
        ${n.length===0?j`<p class="season-status">${V(`card.no_samples`,i)}</p>`:P}
        <p class="visually-hidden">${ls(l)}</p>
      </div>
    `}_trackMetric(e,t,n){if(!e)return{};let r=t[e]?.attributes.unit_of_measurement,i=typeof r==`string`?` ${r}`:``,a=V(`card.not_measured`,n);if(e===Z.secchi)return{read:e=>e.secchi_depth,formatLabel:e=>`${q(e,n)??``}${i}`,formatTemperature:e=>e===null?a:`${q(e,n,2)??``}${i}`};let o=(t,r)=>ic(t,r[`${e}_below_limit`]===!0,n);return{read:t=>t[e],formatLabel:(e,t)=>o(e,t)??``,formatTemperature:(e,t)=>{let n=o(e,t);return n===null?a:`${n}${i}`}}}_tileClass(e){return(this._trackHover??this._trackPinned)===e?`tile is-trackable is-tracked`:`tile is-trackable`}_pinTrack(e){this._trackPinned=this._trackPinned===e?null:e}_renderReadings(e,t,n){let r=e[Z.quality],i=e[Z.secchi],a=r?.attributes.rating_year,o=W(r),s=r?.state??``,c=o?tl[s]:void 0,l=i?.attributes.unit_of_measurement,u=W(i)?ol(t):null;return j`
      <dl class="tiles">
        <div class="tile">
          <dt>
            ${V(`card.water_quality`,n)}${c?j`<span class=${`quality-symbol is-${s}`} aria-hidden="true"
                  >${Array.from({length:c.count},()=>j`<ha-icon icon=${c.icon}></ha-icon>`)}</span
                >`:P}
          </dt>
          <dd class="tile-value">
            ${V(o?`quality.${s}`:`card.no_rating`,n)}
          </dd>
          ${typeof a==`number`?j`<dd class="tile-detail">
                ${V(`card.rating_year`,n,{year:a})}
              </dd>`:P}
        </div>
        <div
          class=${this._tileClass(Z.secchi)}
          @pointerenter=${()=>{this._trackHover=Z.secchi}}
          @pointerleave=${()=>{this._trackHover=null}}
          @click=${()=>this._pinTrack(Z.secchi)}
        >
          <dt>${V(`card.secchi_depth`,n)}</dt>
          <dd class="tile-value">
            ${this._renderReadingIcon(Q.secchi)}${q(G(i),n,2)??`—`}${this._renderTail(W(i)&&typeof l==`string`?l:void 0,u,n)}
          </dd>
        </div>
        ${this._renderCount(Z.eColi,e[Z.eColi],sl(t,`e_coli`),n)}
        ${this._renderCount(Z.enterococci,e[Z.enterococci],sl(t,`enterococci`),n)}
      </dl>
    `}_renderTail(e,t,n){return e===void 0&&!t?P:j`<span class="tile-tail"
      >${e===void 0?P:j`<span class="unit">${e}</span>`}${this._renderTrend(t,n)}</span
    >`}_renderReadingIcon(e){return j`<ha-icon class="tile-icon" icon=${e} aria-hidden="true"></ha-icon>`}_renderCount(e,t,n,r){let i=t?.attributes.below_detection_limit===!0,a=ic(G(t),i,r),o=t?.attributes.unit_of_measurement,s=a===null?null:n;return j`
      <div
        class=${this._tileClass(e)}
        @pointerenter=${()=>{this._trackHover=e}}
        @pointerleave=${()=>{this._trackHover=null}}
        @click=${()=>this._pinTrack(e)}
      >
        <dt>${V(`card.${e}`,r)}</dt>
        <dd class="tile-value">
          ${this._renderReadingIcon(Q[e])}${a??`—`}${this._renderTail(a!==null&&typeof o==`string`?o:void 0,s,r)}
        </dd>
        ${i?j`<dd class="tile-detail">${V(`card.below_limit`,r)}</dd>`:P}
      </div>
    `}};Y([R({attribute:!1})],$.prototype,`hass`,void 0),Y([R({reflect:!0})],$.prototype,`layout`,void 0),Y([R({type:Boolean})],$.prototype,`preview`,void 0),Y([z()],$.prototype,`_config`,void 0),Y([z()],$.prototype,`_staleVersion`,void 0),Y([z()],$.prototype,`_hoveredPoint`,void 0),Y([z()],$.prototype,`_trackHover`,void 0),Y([z()],$.prototype,`_trackPinned`,void 0),Y([z()],$.prototype,`_photoTip`,void 0),Y([z()],$.prototype,`_photoFailed`,void 0),Y([z()],$.prototype,`_width`,void 0),Y([z()],$.prototype,`_showMap`,void 0),Y([z()],$.prototype,`_mapCard`,void 0),Y([z()],$.prototype,`_mapFailed`,void 0),$=Y([nr(li)],$);var nu=window;nu.customCards=nu.customCards??[],nu.customCards.push({type:li,name:`Badegewässer Austria`,description:`Wasserqualität und Temperatur eines österreichischen Badegewässers`,preview:!0,documentationURL:`https://github.com/rolandzeiner/badegewaesser-austria`,getEntitySuggestion:(e,t)=>{let n=e.entities?.[t];return n?.platform!==`badegewaesser_austria`||!n.device_id?null:{config:{type:`custom:${li}`,device:n.device_id}}}});export{$ as BadegewaesserAustriaCard,sl as countTrend,eu as mapCardConfig,ol as secchiTrend,ul as servesMapTiles,ll as siteMapUrl,cl as sitePosition};