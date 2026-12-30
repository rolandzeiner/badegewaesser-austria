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
ae(),ae(),ln(),ln(),un=globalThis,L=class extends S{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=cn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}},L._$litElement$=!0,L.finalized=!0,un.litElementHydrateSupport?.({LitElement:L}),(0,un.litElementPolyfillSupport)?.({LitElement:L}),(un.litElementVersions??=[]).push(`4.2.2`)})),er=t((()=>{})),R=t((()=>{
/**
* @license
* Copyright 2022 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
ae(),ln(),dn(),er()})),tr,nr=t((()=>{tr=e=>(t,n)=>{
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
function z(e){return(t,n)=>typeof n==`object`?ir(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}var rr,ir,ar=t((()=>{ae(),rr={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:re},ir=(e=rr,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)}}));
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function B(e){return z({...e,state:!0,attribute:!1})}var or=t((()=>{ar()})),sr=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),cr=t((()=>{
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
* Copyright 2021 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
})),ei=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
nr(),ar(),or(),sr(),cr(),lr(),ur(),dr()}));ei(),R();var ti=l`:host {
--bade-accent: #0a7ea4;
--bade-ok: var(--success-color, #2e7d32);
--bade-warn: var(--warning-color, #f57c00);
--bade-alert: var(--error-color, #c62828);
--bade-alert-fill: var(--ha-color-fill-danger-loud-resting, #c62828);
--bade-on-alert: var(--ha-color-on-danger-loud, #fff);
--bade-track: light-dark(#e4e9ea, #262b2d);
--bade-pad-x: var(--ha-space-4, 16px);
--bade-pad-y: var(--ha-space-3, 12px);
--bade-section-gap: var(--ha-space-3, 12px);
--bade-gap: var(--ha-space-2, 8px);
--bade-radius-sm: var(--ha-border-radius-sm, 4px);
--bade-radius-md: var(--ha-border-radius-md, 8px);
display: block;
}
:host([layout="grid"]),
:host([layout="panel"]) {
block-size: 100%;
}
:host([layout="grid"]) ha-card,
:host([layout="panel"]) ha-card {
block-size: 100%;
}
ha-card {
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
ha-card > .body {
flex: 1 1 auto;
min-block-size: 0;
overflow-y: auto;
}
.hero {
--bade-scrim: rgb(0 0 0 / 0.55);
--hero-fade: 3rem;
--hero-slide: var(--ha-animation-duration-normal, 250ms);
position: relative;
isolation: isolate;
overflow-x: clip;
color: #fff;
}
.hero-photo {
position: relative;
overflow: clip;
transition: translate var(--hero-slide) ease-in-out;
}
.hero-img {
display: block;
width: 100%;
height: auto;
aspect-ratio: 20 / 7;
min-height: 8.5rem;
object-fit: cover;
background: var(--bade-track);
}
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
.hero-heading {
grid-area: title;
font-size: var(--ha-font-size-xl, 1.429rem);
font-weight: var(--ha-font-weight-bold, 600);
line-height: 1.2;
text-wrap: balance;
hyphens: auto;
overflow-wrap: break-word;
}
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
.hero-temperature {
grid-area: temperature;
justify-self: end;
margin: 0;
line-height: 1;
white-space: nowrap;
}
.hero-value {
font-size: var(--ha-font-size-5xl, 2.857rem);
font-weight: var(--ha-font-weight-light, 300);
letter-spacing: -0.02em;
}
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
.reading-block.hero-fallback {
display: none;
}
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
.has-map .photo-info {
right: calc(2 * var(--bade-gap) + 32px);
max-width: calc(100% - 3 * var(--bade-gap) - 32px);
}
.photo-info[hidden] {
display: none;
}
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
.photo-info-button:focus-visible,
.map-toggle:focus-visible {
outline: 2px solid #fff;
outline-offset: 0;
}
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
.map-toggle {
position: absolute;
top: var(--bade-gap);
right: var(--bade-gap);
z-index: 3;
}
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
transition:
translate var(--hero-slide) ease-in-out,
visibility 0s var(--hero-slide);
}
.hero-map-card {
position: absolute;
inset: 0;
display: block;
}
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
.body > :first-child {
margin-top: 0;
}
.header {
display: grid;
grid-template-columns: minmax(0, 1fr) auto;
grid-template-areas:
"title temperature"
"meta meta";
column-gap: var(--bade-pad-x);
align-items: last baseline;
}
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
.heading {
grid-area: title;
font-size: var(--ha-font-size-l, 1.143rem);
font-weight: var(--ha-font-weight-medium, 500);
line-height: var(--ha-line-height-condensed, 1.2);
color: var(--primary-text-color);
text-wrap: balance;
hyphens: auto;
overflow-wrap: break-word;
}
.unreachable {
display: block;
}
.heading + .unreachable {
margin-block-start: var(--ha-space-3, 12px);
}
.map-link {
--mdc-icon-size: 1.1em;
display: inline-grid;
place-items: center;
inline-size: 32px;
block-size: 32px;
margin-block: calc((1.2em - 32px) / 2);
margin-inline: 2px calc((1.1em - 32px) / 2);
vertical-align: middle;
translate: 0 -0.12em;
border-radius: 50%;
color: var(--secondary-text-color);
text-decoration: none;
}
.map-link:hover {
color: var(--primary-text-color);
background: color-mix(in srgb, currentColor 12%, transparent);
}
.map-link:focus-visible {
outline-offset: -2px;
}
.hero .map-link {
color: inherit;
}
.hero .map-link:hover {
background: rgb(0 0 0 / 0.3);
}
.hero .map-link:focus-visible {
outline: 2px solid #fff;
outline-offset: -2px;
}
.place {
margin: 2px 0 0;
font-size: var(--ha-font-size-s, 0.857rem);
color: var(--secondary-text-color);
}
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
.season {
margin-top: var(--bade-section-gap);
}
.reading-block {
text-align: right;
}
.reading {
grid-area: temperature;
justify-self: end;
margin: 0;
font-size: var(--ha-font-size-xl, 1.429rem);
font-weight: var(--ha-font-weight-medium, 500);
line-height: 1.2;
white-space: nowrap;
}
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
.tiles {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: var(--bade-section-gap) var(--ha-space-4, 16px);
margin: var(--bade-section-gap) 0 0;
}
.tile {
min-width: 0;
}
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
.tile.is-trackable {
cursor: pointer;
}
.tile.is-tracked dt {
color: var(--primary-text-color);
}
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
.tile-icon {
--mdc-icon-size: 0.9em;
align-self: center;
margin-inline-end: 4px;
color: var(--secondary-text-color);
}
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
.attribution {
margin: var(--bade-section-gap) 0 0;
padding-top: var(--ha-space-2, 8px);
border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
font-size: var(--ha-font-size-xs, 0.786rem);
line-height: var(--ha-line-height-condensed, 1.2);
color: var(--secondary-text-color);
}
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
@container (max-width: 220px) {
.tiles,
.header {
grid-template-columns: minmax(0, 1fr);
}
.header {
grid-template-areas:
"title"
"temperature"
"meta";
}
.reading {
justify-self: start;
}
.header .sampled {
margin-inline-start: 0;
}
.closure {
flex-wrap: wrap;
}
.hero-img {
min-height: 11rem;
}
.hero-caption {
grid-template-columns: minmax(0, 1fr);
grid-template-areas:
"title"
"temperature"
"place";
}
.hero-temperature {
justify-self: start;
}
}
@media (prefers-reduced-motion: reduce) {
*,
*::before,
*::after {
transition: none !important;
animation: none !important;
}
}
@media (forced-colors: active) {
.closure {
border: 1px solid CanvasText;
}
}`;function ni(e){let t={type:e.type??``};for(let[n,r]of Object.entries(e))ai(r)||(t[n]=r);for(let[e,n]of Object.entries(ii))e in t||(t[e]=n);return t}function ri(e){let t=ii,n={};for(let[r,i]of Object.entries(e))ai(i)||r in t&&t[r]===i||(n[r]=i);let{type:r,...i}=n;return{type:r,...i}}function V(e,t){if(t){if(t.device)return t.device;if(t.entity)return e?.entities?.[t.entity]?.device_id}}var ii,ai,oi=t((()=>{ii={show_photo:!0,show_map:!0,show_season_track:!0,show_readings:!0,show_attribution:!0},ai=e=>e==null||e===``}));oi();var si=`0.3.2`,ci=`badegewaesser-austria-card`,li,ui,di,ea,ta,na=t((()=>{li={no_samples:`Noch keine Proben in dieser Saison`,unreachable:`Keine aktuellen Daten von der AGES`,unreachable_detail:`Verschwindet das nicht von selbst, findest du den Grund unter Einstellungen → Reparaturen.`,closed:`Baden verboten`,sampled_on:`Probe vom {date}`,not_measured:`nicht gemessen`,season_axis_label:`Proben der Saison {year}`,water_quality:`Wasserqualität`,e_coli:`E. coli`,enterococci:`Enterokokken`,secchi_depth:`Sichttiefe`,water_temperature:`Wassertemperatur`,rating_year:`Bewertung {year}`,no_rating:`noch nicht bewertet`,below_limit:`unter der Nachweisgrenze`,attribution:`Datenquelle: AGES · CC BY 3.0 AT`,tile_trend_up:`Gestiegen seit der Probe davor`,tile_trend_down:`Gesunken seit der Probe davor`,tile_trend_steady:`Etwa gleich wie bei der Probe davor`,photo_alt:`Badestelle {name}`,photo_credit:`Fotonachweis`,photo_source:`Quelle: AGES Badegewässer-Monitoring`,map_link:`{name} auf der Karte zeigen`,show_map:`Karte zeigen`,show_photo:`Foto zeigen`},ui={excellent:`Ausgezeichnet`,good:`Gut`,sufficient:`Ausreichend`,poor:`Mangelhaft`},di={entity_missing:`Die Entität {entity} gibt es nicht mehr. Wähle im Karteneditor eine andere aus.`,not_this_integration:`{entity} gehört nicht zu Badegewässer Austria. Wähle eine Entität dieser Integration.`,no_device:`Wähle im Karteneditor ein Badegewässer aus.`,device_missing:`Dieses Badegewässer gibt es nicht mehr. Wähle im Karteneditor ein anderes aus.`},ea={device:`Badegewässer`,device_helper:`Welchen See oder Fluss die Karte zeigen soll.`,name:`Titel`,name_helper:`Leer lassen, um den Namen des Badegewässers zu verwenden.`,show_photo:`Foto zeigen`,show_photo_helper:`Ein Bild der Badestelle, sofern es eines gibt.`,show_map:`Karte anbieten`,show_map_helper:`Eine Schaltfläche auf dem Foto wechselt zur Karte der Badestelle und zurück. Ab Home Assistant 2026.9.`,show_season_track:`Saisonverlauf zeigen`,show_season_track_helper:`Die Proben der Saison als Zeitachse.`,show_readings:`Messwerte zeigen`,show_readings_helper:`Wasserqualität, E. coli, Enterokokken und Sichttiefe.`,show_attribution:`Datenquelle zeigen`,show_attribution_helper:`Die Quellenangabe der AGES unter den Messwerten. Die Entitäten tragen sie so oder so.`},ta={card:li,quality:ui,error:di,editor:ea}})),ra,ia,aa,oa,sa,ca=t((()=>{ra={no_samples:`No samples yet this season`,unreachable:`No current data from AGES`,unreachable_detail:`If this doesn't clear on its own, Settings → Repairs explains why.`,closed:`Swimming prohibited`,sampled_on:`Sampled {date}`,not_measured:`not measured`,season_axis_label:`Samples from the {year} season`,water_quality:`Water quality`,e_coli:`E. coli`,enterococci:`Enterococci`,secchi_depth:`Secchi depth`,water_temperature:`Water temperature`,rating_year:`{year} rating`,no_rating:`not yet rated`,below_limit:`below the detection limit`,attribution:`Data source: AGES · CC BY 3.0 AT`,tile_trend_up:`Up since the sample before`,tile_trend_down:`Down since the sample before`,tile_trend_steady:`About the same as the sample before`,photo_alt:`Bathing spot at {name}`,photo_credit:`Photo credit`,photo_source:`Source: AGES bathing-water monitoring`,map_link:`Show {name} on the map`,show_map:`Show map`,show_photo:`Show photo`},ia={excellent:`Excellent`,good:`Good`,sufficient:`Sufficient`,poor:`Poor`},aa={entity_missing:`The entity {entity} no longer exists. Pick another one in the card editor.`,not_this_integration:`{entity} isn't part of Badegewässer Austria. Pick an entity from this integration.`,no_device:`Pick a bathing water in the card editor.`,device_missing:`That bathing water no longer exists. Pick another one in the card editor.`},oa={device:`Bathing water`,device_helper:`Which lake or river the card should show.`,name:`Title`,name_helper:`Leave empty to use the bathing water's own name.`,show_photo:`Show the photo`,show_photo_helper:`A picture of the bathing spot, where there is one.`,show_map:`Offer the map`,show_map_helper:`A button on the photo switches to a map of the bathing spot and back. Needs Home Assistant 2026.9 or newer.`,show_season_track:`Show the season track`,show_season_track_helper:`This season's samples on a time axis.`,show_readings:`Show the readings`,show_readings_helper:`Water quality, E. coli, enterococci and Secchi depth.`,show_attribution:`Show the data source`,show_attribution_helper:`The AGES credit under the readings. The entities carry it either way.`},sa={card:ra,quality:ia,error:aa,editor:oa}}));function H(e,t,n={}){let r=(t??U).toLowerCase().split(`-`)[0]??U,[i,a]=e.split(`.`),o=la[r]??la[U],s=la[U],c=e=>i&&a?e?.[i]?.[a]:void 0,l=c(o)??c(s)??e;return Object.entries(n).reduce((e,[t,n])=>e.replaceAll(`{${t}}`,String(n)),l)}var la,U,ua=t((()=>{na(),ca(),la={de:ta,en:sa},U=`en`}));R(),ua();var da={month:5,day:15},eo={month:8,day:31},to=10,no=24,ro=44,io=36,ao=240,oo=14,so=3,co=48,lo=4,uo=6,es=12,ts=[5,6,7,8],ns=e=>{let t=Date.UTC(e.getUTCFullYear(),0,1),n=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate());return Math.round((n-t)/864e5)};function rs(e){let t=e.getUTCFullYear(),n=ns(new Date(Date.UTC(t,da.month-1,da.day))),r=ns(new Date(Date.UTC(t,eo.month-1,eo.day)))-n;return r<=0?0:Math.min(1,Math.max(0,(ns(e)-n)/r))}var is=e=>{let t=/* @__PURE__ */ new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t};function as(e,t){let n=Array.from({length:so},()=>-1/0);return e.map(e=>{if(e.value===null)return null;let r=n.findIndex(n=>e.fraction-n>=t);return r<0?null:(n[r]=e.fraction,r)})}var W=e=>`${(e*100).toFixed(3)}%`;function os(e){let{samples:t,formatDate:n,formatTemperature:r,language:i}=e,a=ss(e);return t.length===0?H(`card.no_samples`,i):t.map(e=>{let t=is(e.date);return`${t?n(t):e.date}: ${r(a(e),e)}`}).join(`, `)}function ss(e){let t=e.read??(e=>e.water_temperature);return e=>t(e)??null}function cs(e){let{samples:t,now:n,language:r,formatDate:i,formatTemperature:a,formatLabel:o,hovered:s,onHover:c,axisWidth:l}=e,u=ss(e),d=rs(n),f=t.map(e=>({sample:e,date:is(e.date)})).filter(e=>e.date!==null).map(e=>{let t=rs(e.date);return{...e,fraction:t,cx:W(t)}}),p=as(f.map(e=>({fraction:e.fraction,value:u(e.sample)})),io/(l&&l>0?l:ao)),m=Math.max(0,...p.map(e=>e??0))*oo,h=no+m,g=f.length-1,_=s==null?void 0:f[s],v=f.at(-1)?.date.getUTCFullYear()??n.getUTCFullYear(),y=e=>new Intl.DateTimeFormat(r??`en`,{month:`short`,timeZone:`UTC`}).format(new Date(Date.UTC(v,e-1,15)));return j`
    <div class="track-wrap">
      <!-- role="group", not "img". ARIA makes every descendant of an img
           presentational, so the focusable, labelled points below would take
           keyboard focus and announce nothing (axe: nested-interactive,
           WCAG 4.1.2). A group keeps the axis label AND exposes the points. -->
      <svg
        class="track"
        style=${m?`height:${co+m}px`:P}
        role="group"
        aria-label=${H(`card.season_axis_label`,r,{year:v})}
      >
        <!-- Solid hairlines only. A dashed rule reads as a threshold or a
             projection when it is just an axis. -->
        ${M`<line
          class="track-ground"
          x1=${W(0)} y1=${h} x2=${W(1)} y2=${h}
        />`}
        ${M`<line
          class="track-filled"
          x1=${W(0)} y1=${h} x2=${W(d)} y2=${h}
        />`}
        ${ts.map((e,t)=>{let n=rs(new Date(Date.UTC(v,e-1,t===0?da.day:1)));return M`<text
            class="month"
            x=${W(n)}
            y=${ro+m}
            text-anchor=${t===0?`start`:`middle`}
          >${y(e)}</text>`})}
        ${f.map((e,t)=>{let n=u(e.sample),r=p[t];return r!=null&&n!==null?M`<text
                class=${t===g?`value-label is-latest`:`value-label`}
                x=${e.cx}
                y=${to+m-r*oo}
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
                r=${t===g?uo:lo}
              />
              <circle class="hit" cx=${e.cx} cy=${h} r=${es} />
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
  `}var ls=l`.track-wrap {
position: relative;
padding-inline: 8px;
margin-top: var(--ha-space-1, 4px);
}
.tip {
position: absolute;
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
stroke: var(--ha-card-background, var(--card-background-color, #fff));
stroke-width: 2;
}
.hit {
fill: transparent;
pointer-events: all;
}
.month {
fill: var(--secondary-text-color);
font-size: 10px;
font-family: var(--ha-font-family-body, inherit);
}
@container (max-width: 220px) {
.month:first-of-type {
display: none;
}
}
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
}`,us,ds,ec,G,K,tc,q,J,nc,rc=t((()=>{us=`badegewaesser_austria`,ds=`photo`,ec=/* @__PURE__ */ new Set([`unknown`,`unavailable`,``,`none`]),G=e=>e!==void 0&&!ec.has(e.state.toLowerCase()),K=e=>{if(!G(e))return null;let t=Number(e?.state);return Number.isFinite(t)?t:null},tc=e=>e?.locale?.language??e?.language,q=(e,t,n=1)=>e===null?null:new Intl.NumberFormat(t??`en`,{minimumFractionDigits:n,maximumFractionDigits:n}).format(e),J=(e,t)=>new Intl.DateTimeFormat(t??`en`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(e),nc=(e,t,n)=>{let r=q(e,n,0);return r===null?null:t?`<${r}`:r}}));rc(),R();var ic=`rz-version-banner-r3`,ac={en:{update:(e,t)=>`${e} ${t} is installed. Reload the page to finish the update.`,reload:`Reload`,reloading:`Reloading…`,stuck:`The old card is still in the cache. Clear the site data for Home Assistant in your browser, or reset the frontend cache in the app settings.`,hide:`Hide`},de:{update:(e,t)=>`${e} ${t} ist installiert. Lade die Seite neu, um das Update abzuschließen.`,reload:`Neu laden`,reloading:`Wird neu geladen…`,stuck:`Die alte Karte liegt noch im Cache. Lösche im Browser die Websitedaten für Home Assistant oder setze in den App-Einstellungen den Frontend-Cache zurück.`,hide:`Ausblenden`}},oc=`M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z`,sc=`M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z`,cc=/* @__PURE__ */ new Set,Y=/* @__PURE__ */ new WeakMap,lc=/* @__PURE__ */ new WeakMap,uc=/* @__PURE__ */ new WeakMap,dc=/* @__PURE__ */ new WeakMap,el=/* @__PURE__ */ new WeakSet,tl=/* @__PURE__ */ new Set,nl=/* @__PURE__ */ new Set,rl=/* @__PURE__ */ new Set,il={},al=`rz-version-banner:`,ol=5e3,sl=6e4,cl=13;function ll(e){for(let t of cc)t(e)}function ul(e,t){let n=e.get(t);return n||(n=/* @__PURE__ */ new Map,e.set(t,n)),n}async function dl(e,t,n){let r=e.callWS;if(typeof r!=`function`)return null;let i=t=>r.call(e,{type:t});try{let r=(await i(t))?.version;if(typeof r!=`string`||r===``)return null;let a=(n?e.config:await i(`get_config`))?.state;return typeof a==`string`&&a!==`RUNNING`?void 0:r}catch{}}function eu(e,t,n){let r=ul(lc,t),i=dc.get(t)??0;if(r.get(n)===i||Y.get(t)?.has(n))return;r.set(n,i);let a=uc.get(t)?.get(n)??0;dl(e,n,i===0&&a===0).then(e=>{(dc.get(t)??0)===i&&(e===void 0?ul(uc,t).set(n,a+1):ul(Y,t).set(n,e),e===void 0&&a<cl?setTimeout(()=>{r.get(n)===i&&(r.delete(n),ll({kind:`retry`,key:t,type:n}))},Math.min(ol*2**a,sl)):r.delete(n),ll({kind:`answer`,key:t,type:n}))})}function tu(e){if(el.has(e))return;el.add(e);let t=e.addEventListener;typeof t==`function`&&t.call(e,`ready`,()=>{dc.set(e,(dc.get(e)??0)+1),Y.get(e)?.clear(),uc.get(e)?.clear(),ll({kind:`reconnect`,key:e})})}function nu(e,t){try{return window.sessionStorage.getItem(`${al}${e}:${t}`)===`1`}catch{return!1}}function ru(e,t){try{window.sessionStorage.setItem(`${al}${e}:${t}`,`1`)}catch{}}function iu(e){try{let t=window.sessionStorage;for(let n=t.length-1;n>=0;--n){let r=t.key(n);r?.startsWith(al)&&r.includes(`:${e}@`)&&t.removeItem(r)}}catch{}}async function au(){let e=(async()=>{let e=globalThis.caches;if(!e)return;let t=await e.keys();await Promise.all(t.map(t=>e.delete(t)))})().catch(()=>void 0);await Promise.race([e,new Promise(e=>setTimeout(e,2e3))]),window.location.reload()}function ou(e,t){return e.localeCompare(t,`en`,{numeric:!0})>0}function su(e){return(e?.locale?.language??e?.language??``).toLowerCase().startsWith(`de`)?`de`:`en`}var cu=class extends L{static{this.properties={domain:{attribute:!1},version:{attribute:!1},name:{attribute:!1},_answer:{state:!0},_busy:{state:!0},_lang:{state:!0}}}constructor(){super(),this._type=``,this._stage=null,this._id=``,this._speaks=``,this._onSignal=e=>{e.kind===`hide`?e.type===this._type&&this.requestUpdate():e.key===this._key&&(e.kind===`reconnect`?this._hass&&eu(this._hass,e.key,this._type):e.type===this._type&&(e.kind===`retry`?this._hass&&eu(this._hass,e.key,this._type):this._answer=Y.get(e.key)?.get(e.type)??null))},this._onReload=()=>{!this._busy&&this._id&&(this._busy=!0,nl.add(this._id),ru(`reload`,this._id),au())},this._onHide=()=>{this._id&&(rl.add(this._id),ru(`hide`,this._id),ll({kind:`hide`,type:this._type}))},this.domain=``,this.version=``,this.name=``,this._answer=null,this._busy=!1,this._lang=`en`}get hass(){return this._hass}set hass(e){this._hass=e;let t=su(e);t!==this._lang&&(this._lang=t),this._sync()}connectedCallback(){super.connectedCallback(),cc.add(this._onSignal),this._sync()}disconnectedCallback(){super.disconnectedCallback(),cc.delete(this._onSignal),this._key=void 0}_sync(){let e=this._hass;if(!e||!this.domain||!this.isConnected)return;let t=e.connection,n=typeof t==`object`&&t?t:il,r=`${this.domain}/card_version`;if(n===this._key&&r===this._type)return;this._key=n,this._type=r,tu(n);let i=Y.get(n)?.get(r);i===void 0?eu(e,n,r):this._answer=i}willUpdate(e){e.has(`domain`)&&this._sync();let t=this._answer;e.has(`_answer`)&&t===this.version&&iu(this._type),this._stage=this._computeStage(),this._id=this._stage&&t?`${this._type}@${t}`:``;let n=`${this._id}:${this._stage??``}`;this._id&&this._speaks!==n&&!tl.has(n)&&(tl.add(n),this._speaks=n),this.hidden=this._stage===null}_computeStage(){let e=this._answer;if(!e||!this._type||!ou(e,this.version))return null;let t=`${this._type}@${e}`;return rl.has(t)||nu(`hide`,t)?null:!nl.has(t)&&nu(`reload`,t)?`stuck`:`update`}render(){let e=this._answer;if(!this._stage||!e)return P;let t=ac[this._lang],n=this._stage===`stuck`,r=t.reload;n?r=t.hide:this._busy&&(r=t.reloading);let i=this._speaks===`${this._id}:${this._stage}`?`alert`:P;return j`<div class=${n?`banner stuck`:`banner`} lang=${this._lang}>
      <div class="body">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d=${n?sc:oc}></path>
        </svg>
        <p class="message" role=${i}>${n?t.stuck:t.update(this.name,e)}</p>
      </div>
      <button
        class="action"
        type="button"
        aria-disabled=${this._busy?`true`:P}
        @click=${n?this._onHide:this._onReload}
      >${r}</button>
    </div>`}static{this.styles=l`:host {
display: block;
container: rz-version-banner / inline-size;
}
:host([hidden]) {
display: none;
}
.banner {
--rz-vb-tint: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
--rz-vb-mark: color-mix(
in srgb,
var(--warning-color, #ffa600) 50%,
var(--primary-text-color, #212121)
);
display: grid;
grid-template-columns: var(--rz-vb-columns, minmax(0, 1fr) auto);
align-items: center;
gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
margin: var(--rz-vb-margin, var(--ha-space-2, 8px));
padding: var(--rz-vb-padding, var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-3, 12px));
border: 1px solid transparent;
border-radius: max(4px, calc(var(--ha-card-border-radius, 12px) - var(--ha-space-2, 8px)));
background-color: var(--card-background-color, #fff);
background-image: linear-gradient(var(--rz-vb-tint), var(--rz-vb-tint));
color: var(--primary-text-color, #212121);
font-size: var(--ha-font-size-m, 14px);
line-height: 1.43;
}
.body {
display: flex;
align-items: flex-start;
gap: var(--ha-space-3, 12px);
min-inline-size: 0;
}
.icon {
flex: none;
inline-size: 24px;
block-size: 24px;
margin-block: -2px;
display: var(--rz-vb-icon, block);
color: var(--rz-vb-mark);
fill: currentColor;
}
.message {
margin: 0;
min-inline-size: 0;
overflow-wrap: break-word;
hyphens: var(--rz-vb-hyphens, manual);
text-wrap: pretty;
}
.action {
justify-self: var(--rz-vb-action-align, end);
min-block-size: 40px;
margin-inline-start: var(--rz-vb-action-indent, 0);
padding: var(--rz-vb-action-padding, 0 var(--ha-space-4, 16px));
border: 1px solid currentColor;
border-radius: var(--ha-border-radius-pill, 9999px);
background: transparent;
color: inherit;
font: inherit;
font-weight: var(--ha-font-weight-medium, 500);
white-space: var(--rz-vb-action-wrap, nowrap);
cursor: pointer;
-webkit-tap-highlight-color: transparent;
}
.action:hover {
background: color-mix(in srgb, currentColor 8%, transparent);
}
.action:active {
background: color-mix(in srgb, currentColor 16%, transparent);
}
.action[aria-disabled="true"] {
cursor: progress;
}
.action:focus-visible {
outline: 2px solid currentColor;
outline-offset: 2px;
}
@container rz-version-banner (inline-size < 400px) {
.stuck {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 340px) {
.banner {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 180px) {
.banner {
--rz-vb-margin: var(--ha-space-1, 4px);
--rz-vb-padding: var(--ha-space-2, 8px);
--rz-vb-icon: none;
--rz-vb-hyphens: auto;
--rz-vb-action-align: stretch;
--rz-vb-action-indent: 0px;
--rz-vb-action-padding: 0 var(--ha-space-2, 8px);
--rz-vb-action-wrap: normal;
}
}
@media (forced-colors: active) {
.icon {
color: CanvasText;
}
}`}};customElements.get(ic)||customElements.define(ic,cu);function lu(e,t){return t.preview||!e?P:j`<rz-version-banner-r3
    .hass=${e}
    .domain=${t.domain}
    .version=${t.version}
    .name=${t.name}
  ></rz-version-banner-r3>`}function X(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var uu,du=t((()=>{uu=(e,t,n)=>{e.dispatchEvent(new CustomEvent(t,{detail:n,bubbles:!0,composed:!0}))}})),ed=/* @__PURE__ */ n({BadegewaesserAustriaCardEditor:()=>Z}),td,nd,rd,Z,id=t((()=>{R(),ua(),du(),td=[{name:`device`,required:!0,selector:{device:{filter:{integration:us}}}},{name:`name`,selector:{text:{}}},{name:`show_photo`,selector:{boolean:{}}},{name:`show_map`,selector:{boolean:{}}},{name:`show_season_track`,selector:{boolean:{}}},{name:`show_readings`,selector:{boolean:{}}},{name:`show_attribution`,selector:{boolean:{}}}],nd=/* @__PURE__ */ new Set([`show_photo`,`show_map`]),rd=td.filter(e=>!nd.has(e.name)),Z=class extends L{constructor(...e){super(...e),this._computeLabel=e=>H(`editor.${e.name}`,tc(this.hass)),this._computeHelper=e=>{let t=`editor.${e.name}_helper`,n=H(t,tc(this.hass));return n===t?void 0:n},this._valueChanged=e=>{let t=ri(e.detail.value);this._config=t,uu(this,`config-changed`,{config:t})}}setConfig(e){this._config=e}render(){return!this.hass||!this._config?P:j`
      <ha-form
        .hass=${this.hass}
        .data=${ni(this._config)}
        .schema=${this._hasPhoto()?td:rd}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_hasPhoto(){let e=V(this.hass,this._config);return e?Object.values(this.hass?.entities??{}).some(t=>t.device_id===e&&t.platform===`badegewaesser_austria`&&t.translation_key===`photo`):!1}},X([z({attribute:!1})],Z.prototype,`hass`,void 0),X([B()],Z.prototype,`_config`,void 0),Z=X([tr(`badegewaesser-austria-card-editor`)],Z)}));R(),ei(),oi(),ua(),rc();var Q={temperature:`water_temperature`,quality:`water_quality`,eColi:`e_coli`,enterococci:`enterococci`,secchi:`secchi_depth`,lastSample:`last_sample`,closed:`closed`,season:`bathing_season`,photo:ds},ad={excellent:{icon:`mdi:star`,count:3},good:{icon:`mdi:star`,count:2},sufficient:{icon:`mdi:star`,count:1},poor:{icon:`mdi:minus`,count:1}},od={temperature:`mdi:thermometer-water`,secchi:`mdi:eye-outline`,e_coli:`mdi:bacteria`,enterococci:`mdi:bacteria-outline`},sd=.2,cd=.2,ld={up:`mdi:arrow-up`,down:`mdi:arrow-down`,steady:`mdi:arrow-right`};function ud(e,t,n){let r=e.at(-1),i=r?t(r):null;if(!r||i==null)return null;let a=e.slice(0,-1).filter(e=>t(e)!=null).at(-1);if(!a)return null;let o=Math.round((i-(t(a)??i))*1e3)/1e3;return{direction:n(r,a,o)?`steady`:o>0?`up`:`down`,delta:o}}var dd=e=>ud(e,e=>e.secchi_depth,(e,t,n)=>Math.abs(n)<sd);function ef(e,t){let n=e=>e[`${t}_below_limit`]===!0;return ud(e,e=>e[t],(e,r,i)=>{if(n(e)&&n(r))return!0;let a=Math.max(e[t]??0,r[t]??0);return Math.abs(i)<=cd*a})}function tf(e){let t=e?.attributes.latitude,n=e?.attributes.longitude;if(typeof t==`number`&&typeof n==`number`&&Number.isFinite(t)&&Number.isFinite(n)&&t!==0&&n!==0&&!(Math.abs(t)>90||Math.abs(n)>180))return{latitude:t,longitude:n}}function nf(e){let t=tf(e);if(!t)return;let n=t.latitude.toFixed(6),r=t.longitude.toFixed(6);return`https://www.openstreetmap.org/?mlat=${n}&mlon=${r}#map=16/${n}/${r}`}function rf(e){let t=e?.config?.components;return Array.isArray(t)&&t.includes(`map_tiles`)}var af=13;function of(e){return{type:`map`,entities:[{entity:e,label_mode:`icon`}],theme_mode:`auto`,hours_to_show:0,default_zoom:af}}function sf(e,t,n,r){if(!e.device&&!e.entity)return H(`error.no_device`,r);if(!e.device&&e.entity){let n=t.entities?.[e.entity];if(!n||!t.states[e.entity])return H(`error.entity_missing`,r,{entity:e.entity});if(n.platform!==`badegewaesser_austria`)return H(`error.not_this_integration`,r,{entity:e.entity})}if(Object.keys(n).length===0)return H(`error.device_missing`,r)}var $=class extends L{constructor(...e){super(...e),this.preview=!1,this._hoveredPoint=null,this._trackHover=null,this._trackPinned=null,this._photoTip=!1,this._photoTipHovered=!1,this._photoTipPinned=!1,this._showMap=!1,this._mapFailed=!1,this._mapLoading=!1,this._mapWheel={handleEvent:e=>{e.ctrlKey||e.stopPropagation()},capture:!0,passive:!0}}static{this.styles=[ti,ls]}static async getConfigElement(){return await Promise.resolve().then(()=>(id(),ed)),document.createElement(`badegewaesser-austria-card-editor`)}static getStubConfig(e){return{device:Object.values(e.entities??{}).find(e=>e.platform===`badegewaesser_austria`&&e.device_id)?.device_id??``}}setConfig(e){if(!e)throw Error(H(`error.no_device`,void 0));this._config=ni(e)}getCardSize(){let e=this._config??ni({}),t=1;return this._showsPhoto()&&(t+=4),e.show_season_track&&(t+=1),e.show_readings&&(t+=3),t}_showsPhoto(){let e=this._config??ni({}),t=this.hass?this._siteEntities()?.[Q.photo]:void 0;return e.show_photo&&(!this.hass||G(t))}getGridOptions(){return{columns:12,min_columns:6,rows:`auto`,min_rows:this._showsPhoto()?4:2}}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>{let t=Math.round(e[0]?.contentRect.width??0);t>0&&t!==this._width&&(this._width=t)}),this._resizeObserver.observe(this))}disconnectedCallback(){this._resizeObserver?.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}willUpdate(e){let t=this._mapCard;if(t&&(e.has(`hass`)&&this.hass&&(t.hass=this.hass),e.has(`_config`))){let e=this._siteEntities()?.[Q.temperature]?.entity_id;e&&e!==this._mapEntityId&&(t.setConfig?.(of(e)),this._mapEntityId=e)}}_siteEntities(){let e=this.hass,t=V(e,this._config);if(!e||!t)return;let n={};for(let r of Object.values(e.entities??{}))r.device_id===t&&r.platform===`badegewaesser_austria`&&r.translation_key&&(n[r.translation_key]=e.states[r.entity_id]);return n}_deviceName(){let e=V(this.hass,this._config),t=e?this.hass?.devices?.[e]:void 0;return t?.name_by_user??t?.name}render(){let e=this._config,t=this.hass;if(!e||!t)return P;let n=tc(t),r=this._siteEntities()??{},i=sf(e,t,r,n);if(i)return this._renderAlert(i);let a=e.name??this._deviceName()??``;if(Object.values(r).every(e=>!e||e.state===`unavailable`))return this._renderAlert(H(`card.unreachable_detail`,n),{heading:H(`card.unreachable`,n),title:a});let o=r[Q.temperature],s=r[Q.closed],c=r[Q.season],l=o?.attributes.season_samples??[],u=c?.state===`on`,d=s?.state===`on`,f=r[Q.photo],p=e.show_photo?this._photoUrl(f):void 0,m=p!==void 0&&this._photoFailed!==p,h=this._renderMapLink(a,nf(o),n),g=m&&e.show_map&&!this._mapFailed&&tf(o)!==void 0&&rf(t)?o?.entity_id:void 0;return j`
      <ha-card>
        ${this._renderVersionBanner()}
        ${m?this._renderHero(p,f,a,h,g,o,l,n):P}
        ${d?this._renderClosure(s,n):P}
        <div class="body">
          ${m?P:this._renderHeader(a,h,o,l,n)}
          ${e.show_season_track?this._renderSeason(o,r,l,u,n,m):P}
          ${e.show_readings?this._renderReadings(r,l,n):P}
          ${e.show_attribution?j`<p class="attribution">${H(`card.attribution`,n)}</p>`:P}
        </div>
      </ha-card>
    `}_renderAlert(e,t){return t?j`
      <ha-card>
        ${this._renderVersionBanner()}
        <div class="body">
          ${t.title?j`<div class="heading"><h2 class="title">${t.title}</h2></div>`:P}
          <ha-alert class="unreachable" alert-type="warning" .title=${t.heading}
            >${e}</ha-alert
          >
        </div>
      </ha-card>
    `:j`
        <ha-card>
          ${this._renderVersionBanner()}
          <div class="body"><ha-alert alert-type="error">${e}</ha-alert></div>
        </ha-card>
      `}_renderVersionBanner(){return lu(this.hass,{domain:us,version:si,name:`Badegewässer Austria`,preview:this.preview})}_renderClosure(e,t){let n=e?.attributes.closure_reason;return j`
      <div class="closure">
        <ha-icon icon="mdi:close-octagon" aria-hidden="true"></ha-icon>
        <span>${H(`card.closed`,t)}</span>
        ${typeof n==`string`&&n?j`<span class="closure-reason">${n}</span>`:P}
      </div>
    `}_renderHero(e,t,n,r,i,a,o,s){let c=t?.attributes.attribution,l=typeof c==`string`?c:``,u=V(this.hass,this._config),d=u?this.hass?.devices?.[u]?.model:void 0,f=q(K(a),s),p=a?.attributes.unit_of_measurement,m=o.at(-1),h=this._showMap&&i!==void 0,g=[`hero`,i?`has-map`:``,h?`is-map`:``].filter(Boolean).join(` `);return j`
      <div class=${g}>
        <div class="hero-photo" ?inert=${h}>
          <img
            class="hero-img"
            src=${e}
            alt=${H(`card.photo_alt`,s,{name:n})}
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
                icon=${od.temperature}
                aria-hidden="true"
              ></ha-icon
              ><span class="hero-value">${f??`—`}</span>${f!==null&&typeof p==`string`?j`<span class="hero-unit">${p}</span>`:P}
            </p>
            ${m?j`<p class="hero-sampled">
                  ${H(`card.sampled_on`,s,{date:J(/* @__PURE__ */ new Date(`${m.date}T00:00:00Z`),s)})}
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
    `}_renderMapToggle(e,t,n){let r=H(t?`card.show_photo`:`card.show_map`,n);return j`<button
      type="button"
      class="map-toggle"
      aria-label=${r}
      title=${r}
      @click=${()=>this._toggleMap(e)}
    >
      <ha-icon icon=${t?`mdi:image-outline`:`mdi:map-outline`} aria-hidden="true"></ha-icon>
    </button>`}_toggleMap(e){this._showMap=!this._showMap,this._photoTipHovered=!1,this._photoTipPinned=!1,this._photoTip=!1,this._showMap&&this._createMap(e)}async _createMap(e){if(!(this._mapCard||this._mapLoading)){this._mapLoading=!0;try{let t=await window.loadCardHelpers?.();if(!t)throw Error(`window.loadCardHelpers is not available`);let n=t.createCardElement(of(e));n.layout=`grid`,this.hass&&(n.hass=this.hass),n.classList.add(`hero-map-card`),this._mapEntityId=e,this._mapCard=n}catch(e){console.warn(`badegewaesser-austria-card: the map could not be created`,e),this._mapFailed=!0,this._showMap=!1}finally{this._mapLoading=!1}}}_renderPhotoCredit(e,t,n){let r=()=>{this._photoTip=this._photoTipHovered||this._photoTipPinned},i=()=>{this._photoTipHovered=!1,this._photoTipPinned=!1,r()};return j`
      <div
        class="photo-info"
        ?hidden=${n}
        @pointerenter=${()=>{this._photoTipHovered=!0,r()}}
        @pointerleave=${()=>{this._photoTipHovered=!1,r()}}
      >
        <button
          type="button"
          class="photo-info-button"
          aria-label=${H(`card.photo_credit`,t)}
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
          <span class="photo-tip-source">${H(`card.photo_source`,t)}</span>
        </div>
      </div>
    `}_photoUrl(e){let t=e?.attributes.entity_picture;if(e&&G(e)&&typeof t==`string`)return this._photo?.state!==e.state&&(this._photo={state:e.state,url:t}),this._photo.url}_onPhotoError(e){let t=this._siteEntities()?.[Q.photo]?.attributes.entity_picture;typeof t==`string`&&t!==e?(this._photo=void 0,this.requestUpdate()):this._photoFailed=e}_renderMapLink(e,t,n){if(!t)return P;let r=H(`card.map_link`,n,{name:e});return j`<a
      class="map-link"
      href=${t}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${r}
      title=${r}
      ><ha-icon icon="mdi:map-marker" aria-hidden="true"></ha-icon
    ></a>`}_renderTrend(e,t){return e?j`<ha-icon
        class="tile-trend"
        icon=${ld[e.direction]}
        aria-hidden="true"
      ></ha-icon
      ><span class="visually-hidden"
        >${H(`card.tile_trend_${e.direction}`,t)}</span
      >`:P}_renderHeader(e,t,n,r,i){let a=q(K(n),i),o=n?.attributes.unit_of_measurement,s=r.at(-1);return j`
      <div class="header">
        <div class="heading"><h2 class="title">${e}</h2>${t}</div>
        <p class="reading">
          <ha-icon
            class="reading-icon"
            icon=${od.temperature}
            aria-hidden="true"
          ></ha-icon
          ><span class=${a===null?`temperature is-missing`:`temperature`}
            >${a??`—`}</span
          >${a!==null&&typeof o==`string`?j`<span class="unit">${o}</span>`:P}
        </p>
        <div class="meta">
          ${this._renderPlace()}
          ${s?j`<p class="sampled">
                ${H(`card.sampled_on`,i,{date:J(/* @__PURE__ */ new Date(`${s.date}T00:00:00Z`),i)})}
              </p>`:P}
        </div>
      </div>
    `}_renderPlace(){let e=V(this.hass,this._config),t=e?this.hass?.devices?.[e]?.model:void 0;return t?j`<p class="place">${t}</p>`:P}_renderSeason(e,t,n,r,i,a=!1){let o=e?.attributes.unit_of_measurement,s=n.at(-1),c=s?/* @__PURE__ */ new Date(`${s.date}T00:00:00Z`):null,l={samples:n,now:/* @__PURE__ */ new Date,inSeason:r,language:i,formatDate:e=>J(e,i),hovered:this._hoveredPoint,onHover:e=>{this._hoveredPoint=e},formatLabel:e=>`${q(e,i)??``}°`,axisWidth:this._width?this._width-48:void 0,formatTemperature:e=>q(e,i)===null?H(`card.not_measured`,i):`${q(e,i)} ${typeof o==`string`?o:`°C`}`,...this._trackMetric(this._trackHover??this._trackPinned,t,i)};return j`
      <div class="season">
        ${a&&c?j`<div class="reading-block hero-fallback">
              <p class="sampled">
                ${H(`card.sampled_on`,i,{date:J(c,i)})}
              </p>
            </div>`:P}
        ${cs(l)}
        ${n.length===0?j`<p class="season-status">${H(`card.no_samples`,i)}</p>`:P}
        <p class="visually-hidden">${os(l)}</p>
      </div>
    `}_trackMetric(e,t,n){if(!e)return{};let r=t[e]?.attributes.unit_of_measurement,i=typeof r==`string`?` ${r}`:``,a=H(`card.not_measured`,n);if(e===Q.secchi)return{read:e=>e.secchi_depth,formatLabel:e=>`${q(e,n)??``}${i}`,formatTemperature:e=>e===null?a:`${q(e,n,2)??``}${i}`};let o=(t,r)=>nc(t,r[`${e}_below_limit`]===!0,n);return{read:t=>t[e],formatLabel:(e,t)=>o(e,t)??``,formatTemperature:(e,t)=>{let n=o(e,t);return n===null?a:`${n}${i}`}}}_tileClass(e){return(this._trackHover??this._trackPinned)===e?`tile is-trackable is-tracked`:`tile is-trackable`}_pinTrack(e){this._trackPinned=this._trackPinned===e?null:e}_renderReadings(e,t,n){let r=e[Q.quality],i=e[Q.secchi],a=r?.attributes.rating_year,o=G(r),s=r?.state??``,c=o?ad[s]:void 0,l=i?.attributes.unit_of_measurement,u=G(i)?dd(t):null;return j`
      <dl class="tiles">
        <div class="tile">
          <dt>
            ${H(`card.water_quality`,n)}${c?j`<span class=${`quality-symbol is-${s}`} aria-hidden="true"
                  >${Array.from({length:c.count},()=>j`<ha-icon icon=${c.icon}></ha-icon>`)}</span
                >`:P}
          </dt>
          <dd class="tile-value">
            ${H(o?`quality.${s}`:`card.no_rating`,n)}
          </dd>
          ${typeof a==`number`?j`<dd class="tile-detail">
                ${H(`card.rating_year`,n,{year:a})}
              </dd>`:P}
        </div>
        <div
          class=${this._tileClass(Q.secchi)}
          @pointerenter=${()=>{this._trackHover=Q.secchi}}
          @pointerleave=${()=>{this._trackHover=null}}
          @click=${()=>this._pinTrack(Q.secchi)}
        >
          <dt>${H(`card.secchi_depth`,n)}</dt>
          <dd class="tile-value">
            ${this._renderReadingIcon(od.secchi)}${q(K(i),n,2)??`—`}${this._renderTail(G(i)&&typeof l==`string`?l:void 0,u,n)}
          </dd>
        </div>
        ${this._renderCount(Q.eColi,e[Q.eColi],ef(t,`e_coli`),n)}
        ${this._renderCount(Q.enterococci,e[Q.enterococci],ef(t,`enterococci`),n)}
      </dl>
    `}_renderTail(e,t,n){return e===void 0&&!t?P:j`<span class="tile-tail"
      >${e===void 0?P:j`<span class="unit">${e}</span>`}${this._renderTrend(t,n)}</span
    >`}_renderReadingIcon(e){return j`<ha-icon class="tile-icon" icon=${e} aria-hidden="true"></ha-icon>`}_renderCount(e,t,n,r){let i=t?.attributes.below_detection_limit===!0,a=nc(K(t),i,r),o=t?.attributes.unit_of_measurement,s=a===null?null:n;return j`
      <div
        class=${this._tileClass(e)}
        @pointerenter=${()=>{this._trackHover=e}}
        @pointerleave=${()=>{this._trackHover=null}}
        @click=${()=>this._pinTrack(e)}
      >
        <dt>${H(`card.${e}`,r)}</dt>
        <dd class="tile-value">
          ${this._renderReadingIcon(od[e])}${a??`—`}${this._renderTail(a!==null&&typeof o==`string`?o:void 0,s,r)}
        </dd>
        ${i?j`<dd class="tile-detail">${H(`card.below_limit`,r)}</dd>`:P}
      </div>
    `}};X([z({attribute:!1})],$.prototype,`hass`,void 0),X([z({reflect:!0})],$.prototype,`layout`,void 0),X([z({type:Boolean})],$.prototype,`preview`,void 0),X([B()],$.prototype,`_config`,void 0),X([B()],$.prototype,`_hoveredPoint`,void 0),X([B()],$.prototype,`_trackHover`,void 0),X([B()],$.prototype,`_trackPinned`,void 0),X([B()],$.prototype,`_photoTip`,void 0),X([B()],$.prototype,`_photoFailed`,void 0),X([B()],$.prototype,`_width`,void 0),X([B()],$.prototype,`_showMap`,void 0),X([B()],$.prototype,`_mapCard`,void 0),X([B()],$.prototype,`_mapFailed`,void 0),$=X([tr(ci)],$);var cf=window;cf.customCards=cf.customCards??[],cf.customCards.push({type:ci,name:`Badegewässer Austria`,description:`Wasserqualität und Temperatur eines österreichischen Badegewässers`,preview:!0,documentationURL:`https://github.com/rolandzeiner/badegewaesser-austria`,getEntitySuggestion:(e,t)=>{let n=e.entities?.[t];return n?.platform!==`badegewaesser_austria`||!n.device_id?null:{config:{type:`custom:${ci}`,device:n.device_id}}}});export{$ as BadegewaesserAustriaCard,ef as countTrend,of as mapCardConfig,dd as secchiTrend,rf as servesMapTiles,nf as siteMapUrl,tf as sitePosition};