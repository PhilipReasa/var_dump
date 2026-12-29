(()=>{var R={getAllOptions:"getAllOptions",displayVarDump:"displayVarDump",openOptionsPage:"openOptionsPage"},ie=[{key:"intColor",cssKey:"int",label:"Int"},{key:"floatColor",cssKey:"float",label:"Float"},{key:"stringColor",cssKey:"string",label:"String"},{key:"boolColor",cssKey:"bool",label:"Bool"},{key:"arrayColor",cssKey:"array",label:"Array"},{key:"objectColor",cssKey:"object",label:"Object"},{key:"nullColor",cssKey:"null",label:"Null"}];function W(o,e=!0){return o==null?e:o==="false"?!1:o==="true"||!!o}function ae(o){if(!o)return null;try{let e=o.trim();return globalThis.varDumpParser.parse(e)}catch{return null}}function le(){let o="",e=window.getSelection();if(!e)return o;let t=e.rangeCount;if(t){let r=document.implementation.createHTMLDocument("").createElement("div");for(let s=0;s<t;++s)r.appendChild(e.getRangeAt(s).cloneContents());o=r.innerHTML}return o}function ce(o){let e=o.indexOf("array("),t=o.indexOf("object("),r=o.lastIndexOf("}"),s=0,n=o.length;return e>-1&&t>-1?s=Math.min(e,t):e>-1?s=e:t>-1&&(s=t),r>-1&&(n=r+1),o.slice(s,n)}function Ge(){if(!document.body)return null;let o=document.body.firstChild;for(;o&&o.nodeType===3&&!o.textContent.trim();)o=o.nextSibling;if(!o||o.nodeType!==3)return null;let e=o.textContent.trimStart();if(!e.startsWith("object(")&&!e.startsWith("array("))return null;let t=document.body.innerHTML;return t?t.trim():null}function de(){return ae(Ge())}function pe(){return ae(ce(le()))}function he(){return ce(le())}var U=globalThis,N=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ue=Symbol(),fe=new WeakMap,j=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(N&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=fe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&fe.set(t,e))}return e}toString(){return this.cssText}},ge=o=>new j(typeof o=="string"?o:o+"",void 0,ue);var be=(o,e)=>{if(N)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),s=U.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=t.cssText,o.appendChild(r)}},q=N?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return ge(t)})(o):o;var{is:Ye,defineProperty:Je,getOwnPropertyDescriptor:Ze,getOwnPropertyNames:Qe,getOwnPropertySymbols:Xe,getPrototypeOf:et}=Object,D=globalThis,me=D.trustedTypes,tt=me?me.emptyScript:"",ot=D.reactiveElementPolyfillSupport,M=(o,e)=>o,G={toAttribute(o,e){switch(e){case Boolean:o=o?tt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},xe=(o,e)=>!Ye(o,e),ye={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:xe};Symbol.metadata??=Symbol("metadata"),D.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ye){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(e,r,t);s!==void 0&&Je(this.prototype,e,s)}}static getPropertyDescriptor(e,t,r){let{get:s,set:n}=Ze(this.prototype,e)??{get(){return this[t]},set(i){this[t]=i}};return{get:s,set(i){let d=s?.call(this);n?.call(this,i),this.requestUpdate(e,d,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ye}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let e=et(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let t=this.properties,r=[...Qe(t),...Xe(t)];for(let s of r)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,s]of t)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let s=this._$Eu(t,r);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let s of r)t.unshift(q(s))}else e!==void 0&&t.push(q(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return be(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,r);if(s!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:G).toAttribute(t,r.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,t){let r=this.constructor,s=r._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let n=r.getPropertyOptions(s),i=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:G;this._$Em=s;let d=i.fromAttribute(t,n.type);this[s]=d??this._$Ej?.get(s)??d,this._$Em=null}}requestUpdate(e,t,r,s=!1,n){if(e!==void 0){let i=this.constructor;if(s===!1&&(n=this[e]),r??=i.getPropertyOptions(e),!((r.hasChanged??xe)(n,t)||r.useDefault&&r.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(i._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:s,wrapped:n},i){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,i??t??this[e]),n!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,n]of r){let{wrapped:i}=n,d=this[s];i!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,n,d)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[M("elementProperties")]=new Map,y[M("finalized")]=new Map,ot?.({ReactiveElement:y}),(D.reactiveElementVersions??=[]).push("2.1.2");var te=globalThis,$e=o=>o,z=te.trustedTypes,ve=z?z.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ee="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,Ce="?"+x,rt=`<${Ce}>`,_=document,O=()=>_.createComment(""),L=o=>o===null||typeof o!="object"&&typeof o!="function",oe=Array.isArray,st=o=>oe(o)||typeof o?.[Symbol.iterator]=="function",Y=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_e=/-->/g,Ae=/>/g,$=RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),we=/'/g,ke=/"/g,Me=/^(?:script|style|textarea|title)$/i,re=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),l=re(1),_t=re(2),At=re(3),A=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Se=new WeakMap,v=_.createTreeWalker(_,129);function Pe(o,e){if(!oe(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return ve!==void 0?ve.createHTML(e):e}var nt=(o,e)=>{let t=o.length-1,r=[],s,n=e===2?"<svg>":e===3?"<math>":"",i=P;for(let d=0;d<t;d++){let a=o[d],p,f,c=-1,g=0;for(;g<a.length&&(i.lastIndex=g,f=i.exec(a),f!==null);)g=i.lastIndex,i===P?f[1]==="!--"?i=_e:f[1]!==void 0?i=Ae:f[2]!==void 0?(Me.test(f[2])&&(s=RegExp("</"+f[2],"g")),i=$):f[3]!==void 0&&(i=$):i===$?f[0]===">"?(i=s??P,c=-1):f[1]===void 0?c=-2:(c=i.lastIndex-f[2].length,p=f[1],i=f[3]===void 0?$:f[3]==='"'?ke:we):i===ke||i===we?i=$:i===_e||i===Ae?i=P:(i=$,s=void 0);let b=i===$&&o[d+1].startsWith("/>")?" ":"";n+=i===P?a+rt:c>=0?(r.push(p),a.slice(0,c)+Ee+a.slice(c)+x+b):a+x+(c===-2?d:b)}return[Pe(o,n+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},T=class o{constructor({strings:e,_$litType$:t},r){let s;this.parts=[];let n=0,i=0,d=e.length-1,a=this.parts,[p,f]=nt(e,t);if(this.el=o.createElement(p,r),v.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(s=v.nextNode())!==null&&a.length<d;){if(s.nodeType===1){if(s.hasAttributes())for(let c of s.getAttributeNames())if(c.endsWith(Ee)){let g=f[i++],b=s.getAttribute(c).split(x),w=/([.?@])?(.*)/.exec(g);a.push({type:1,index:n,name:w[2],strings:b,ctor:w[1]==="."?Z:w[1]==="?"?Q:w[1]==="@"?X:S}),s.removeAttribute(c)}else c.startsWith(x)&&(a.push({type:6,index:n}),s.removeAttribute(c));if(Me.test(s.tagName)){let c=s.textContent.split(x),g=c.length-1;if(g>0){s.textContent=z?z.emptyScript:"";for(let b=0;b<g;b++)s.append(c[b],O()),v.nextNode(),a.push({type:2,index:++n});s.append(c[g],O())}}}else if(s.nodeType===8)if(s.data===Ce)a.push({type:2,index:n});else{let c=-1;for(;(c=s.data.indexOf(x,c+1))!==-1;)a.push({type:7,index:n}),c+=x.length-1}n++}}static createElement(e,t){let r=_.createElement("template");return r.innerHTML=e,r}};function k(o,e,t=o,r){if(e===A)return e;let s=r!==void 0?t._$Co?.[r]:t._$Cl,n=L(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(o),s._$AT(o,t,r)),r!==void 0?(t._$Co??=[])[r]=s:t._$Cl=s),s!==void 0&&(e=k(o,s._$AS(o,e.values),s,r)),e}var J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,s=(e?.creationScope??_).importNode(t,!0);v.currentNode=s;let n=v.nextNode(),i=0,d=0,a=r[0];for(;a!==void 0;){if(i===a.index){let p;a.type===2?p=new H(n,n.nextSibling,this,e):a.type===1?p=new a.ctor(n,a.name,a.strings,this,e):a.type===6&&(p=new ee(n,this,e)),this._$AV.push(p),a=r[++d]}i!==a?.index&&(n=v.nextNode(),i++)}return v.currentNode=_,s}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},H=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),L(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==A&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):st(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T(_.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=T.createElement(Pe(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(t);else{let n=new J(s,this),i=n.u(this.options);n.p(t),this.T(i),this._$AH=n}}_$AC(e){let t=Se.get(e.strings);return t===void 0&&Se.set(e.strings,t=new T(e)),t}k(e){oe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,s=0;for(let n of e)s===t.length?t.push(r=new o(this.O(O()),this.O(O()),this,this.options)):r=t[s],r._$AI(n),s++;s<t.length&&(this._$AR(r&&r._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=$e(e).nextSibling;$e(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,s,n){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=h}_$AI(e,t=this,r,s){let n=this.strings,i=!1;if(n===void 0)e=k(this,e,t,0),i=!L(e)||e!==this._$AH&&e!==A,i&&(this._$AH=e);else{let d=e,a,p;for(e=n[0],a=0;a<n.length-1;a++)p=k(this,d[r+a],t,a),p===A&&(p=this._$AH[a]),i||=!L(p)||p!==this._$AH[a],p===h?e=h:e!==h&&(e+=(p??"")+n[a+1]),this._$AH[a]=p}i&&!s&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Z=class extends S{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Q=class extends S{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},X=class extends S{constructor(e,t,r,s,n){super(e,t,r,s,n),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??h)===A)return;let r=this._$AH,s=e===h&&r!==h||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,n=e!==h&&(r===h||s);s&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ee=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var it=te.litHtmlPolyfillSupport;it?.(T,H),(te.litHtmlVersions??=[]).push("3.3.3");var B=(o,e,t)=>{let r=t?.renderBefore??e,s=r._$litPart$;if(s===void 0){let n=t?.renderBefore??null;r._$litPart$=s=new H(e.insertBefore(O(),n),n,void 0,t??{})}return s._$AI(o),s};var se=globalThis,E=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=B(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};E._$litElement$=!0,E.finalized=!0,se.litElementHydrateSupport?.({LitElement:E});var at=se.litElementPolyfillSupport;at?.({LitElement:E});(se.litElementVersions??=[]).push("4.2.2");var Oe=()=>l`
  <svg
    class="brand-mark"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vm-frame-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f2d98b" />
        <stop offset="48%" stop-color="#c08d34" />
        <stop offset="100%" stop-color="#704a10" />
      </linearGradient>
      <radialGradient id="vm-canvas-g" cx="45%" cy="40%" r="72%">
        <stop offset="0%" stop-color="#fffdf9" />
        <stop offset="100%" stop-color="#ece3d2" />
      </radialGradient>
    </defs>
    <path
      d="M18,21 L32,8 L46,21"
      fill="none"
      stroke="#8a775f"
      stroke-width="2.1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle
      cx="32"
      cy="8"
      r="3.1"
      fill="#c89a3d"
      stroke="#5e3e0c"
      stroke-width="1.2"
    />
    <circle cx="31.2" cy="7.2" r="0.9" fill="#fff0bd" fill-opacity="0.8" />
    <rect
      x="8.5"
      y="21"
      width="48"
      height="39"
      rx="3"
      fill="#1c1917"
      fill-opacity="0.18"
    />
    <rect
      x="6.5"
      y="19"
      width="51"
      height="39"
      rx="3"
      fill="url(#vm-frame-g)"
      stroke="#5c3d0c"
      stroke-width="1.4"
    />
    <polygon
      points="6.5,19 57.5,19 50.5,25 13.5,25"
      fill="#fff0bd"
      fill-opacity="0.45"
    />
    <polygon
      points="6.5,58 57.5,58 50.5,52 13.5,52"
      fill="#4f3309"
      fill-opacity="0.38"
    />
    <polygon
      points="6.5,19 13.5,25 13.5,52 6.5,58"
      fill="#f7dfa0"
      fill-opacity="0.22"
    />
    <polygon
      points="57.5,19 50.5,25 50.5,52 57.5,58"
      fill="#4a3008"
      fill-opacity="0.26"
    />
    <rect x="12.5" y="25" width="39" height="27" fill="#5c3d10" />
    <rect x="13.5" y="26" width="37" height="25" fill="url(#vm-canvas-g)" />
    <path
      d="M15,44 Q28,40 49,45 L49,50 L15,50 Z"
      fill="#e6dac4"
      fill-opacity="0.6"
    />
    <g transform="translate(8,12) scale(0.75)">
      <polygon points="22,23 42,23 48,31 32,47 16,31" fill="#b91c1c" />
      <polygon points="22,23 42,23 38,31 26,31" fill="#ef4444" />
      <path
        d="M23,24.5 L40.5,24.5"
        stroke="#ff968a"
        stroke-width="2.6"
        stroke-linecap="round"
        opacity="0.8"
      />
      <polygon points="16,31 22,23 26,31" fill="#f05252" />
      <polygon points="42,23 48,31 38,31" fill="#991b1b" />
      <polygon points="16,31 26,31 32,47" fill="#c82828" />
      <polygon points="26,31 38,31 32,47" fill="#dc2626" />
      <polygon points="38,31 48,31 32,47" fill="#7f1d1d" />
      <path
        d="M19,32.5 L30.5,44"
        stroke="#f87171"
        stroke-width="1.6"
        stroke-linecap="round"
        opacity="0.45"
      />
      <path
        d="M35.5,32.5 L32.5,43"
        stroke="#fca5a5"
        stroke-width="1.3"
        stroke-linecap="round"
        opacity="0.5"
      />
      <path
        d="M23.5,26.2 L28.5,25.5"
        stroke="#fff5f2"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </g>
  </svg>
`,Le=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M6.25 4.25l3.75 3.75-3.75 3.75" />
  </svg>
`,Te=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 6.25L8 3.25l3 3" />
    <path d="M5 9.75L8 12.75l3-3" />
  </svg>
`,He=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 2.75L8 5.75l3-3" />
    <path d="M5 13.25L8 10.25l3 3" />
    <path d="M3.5 8h9" stroke-opacity="0.45" />
  </svg>
`,Re=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M9.5 2.75h3.75V6.5" />
    <path d="M6.5 13.25H2.75V9.5" />
    <path d="M13.25 2.75L9.25 6.75" />
    <path d="M2.75 13.25l4-4" />
  </svg>
`,Ue=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M13.25 6.5H9.5V2.75" />
    <path d="M2.75 9.5H6.5v3.75" />
    <path d="M9.5 6.5l3.75-3.75" />
    <path d="M6.5 9.5l-3.75 3.75" />
  </svg>
`,je=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="2.1" />
    <path
      d="M13.1 9.6a1.1 1.1 0 0 0 .22 1.21l.04.04a1.33 1.33 0 1 1-1.88 1.88l-.04-.04a1.1 1.1 0 0 0-1.21-.22 1.1 1.1 0 0 0-.67 1.01v.11a1.33 1.33 0 1 1-2.67 0v-.06a1.1 1.1 0 0 0-.72-1.01 1.1 1.1 0 0 0-1.21.22l-.04.04a1.33 1.33 0 1 1-1.88-1.88l.04-.04a1.1 1.1 0 0 0 .22-1.21 1.1 1.1 0 0 0-1.01-.67H2.5a1.33 1.33 0 1 1 0-2.67h.06a1.1 1.1 0 0 0 1.01-.72 1.1 1.1 0 0 0-.22-1.21l-.04-.04a1.33 1.33 0 1 1 1.88-1.88l.04.04a1.1 1.1 0 0 0 1.21.22h.05a1.1 1.1 0 0 0 .67-1.01V2.5a1.33 1.33 0 1 1 2.67 0v.06a1.1 1.1 0 0 0 .67 1.01 1.1 1.1 0 0 0 1.21-.22l.04-.04a1.33 1.33 0 1 1 1.88 1.88l-.04.04a1.1 1.1 0 0 0-.22 1.21v.05a1.1 1.1 0 0 0 1.01.67h.11a1.33 1.33 0 1 1 0 2.67h-.06a1.1 1.1 0 0 0-1.01.67z"
    />
  </svg>
`,Ne=()=>l`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M4.25 4.25l7.5 7.5" />
    <path d="M11.75 4.25l-7.5 7.5" />
  </svg>
`;var I;function De(o){return typeof o!="string"||!o.includes("&")?o:(I||(I=document.createElement("textarea")),I.innerHTML=o,I.value)}var ze=`
  .vd-tree {
    display: block;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
      "Liberation Mono", monospace;
    font-size: 13px;
    line-height: 1.65;
    color: #1c1917;
    white-space: normal;
  }

  .vd-tree ul {
    margin: 3px 0 6px 6px;
    padding: 0 0 0 24px;
    list-style: none;
    border-left: 1px solid #e9e4db;
  }

  .vd-tree ul.root {
    margin: 0;
    padding: 0;
    border-left: none;
  }

  .vd-tree ul.root > li + li {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px dashed #e7e2d9;
  }

  .vd-tree ul.root > li + li > .toggle-btn {
    top: 20px;
  }

  .vd-tree li {
    position: relative;
    margin: 1px 0;
  }

  .toggle-btn {
    position: absolute;
    top: 4px;
    left: -20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 17px;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: #78716c;
    cursor: pointer;
    transform: rotate(90deg);
    transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.12s ease, color 0.12s ease;
  }

  .toggle-btn:hover {
    background-color: #efebe3;
    color: #1c1917;
  }

  .toggle-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .toggle-btn.closed {
    transform: rotate(0deg);
  }

  .toggle-btn .icon {
    width: 13px;
    height: 13px;
    display: block;
  }

  .node-line {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    padding: 1.5px 8px;
    margin-left: -8px;
    border-radius: 5px;
    transition: background-color 0.12s ease;
  }

  .node-line:hover {
    background-color: #faf8f4;
  }

  .key {
    font-weight: 600;
    color: #292524;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .key-colon {
    color: #a8a29e;
    font-weight: 400;
    margin-left: 1px;
  }

  .type-badge {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid var(--badge-border, #e7e2d9);
    background-color: var(--badge-bg, #f7f5f0);
    color: var(--badge-color, #78716c);
    line-height: 1.35;
    display: inline-block;
    vertical-align: 1px;
    margin-right: 3px;
  }

  .ref-badge {
    font-weight: 700;
    color: #9a3412;
    margin-right: 3px;
  }

  .node-header > .ref-badge {
    margin-right: -3px;
  }

  .meta {
    font-size: 12px;
    color: #78716c;
  }

  .object-name {
    font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
    font-size: 14.5px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #1c1917;
  }

  .null {
    color: var(--vd-null, #b42318);
    font-weight: 600;
    --badge-color: #b42318;
    --badge-bg: #fef3f2;
    --badge-border: #fecdca;
  }

  .recursion {
    color: #b42318;
    font-style: italic;
  }

  .undefined {
    color: #78716c;
  }

  .bool {
    color: var(--vd-bool, #6d3b8a);
    font-weight: 600;
    --badge-color: #6d3b8a;
    --badge-bg: #f6f1fa;
    --badge-border: #e4d4f0;
  }

  .int {
    color: var(--vd-int, #22449b);
    font-weight: 500;
    --badge-color: #22449b;
    --badge-bg: #eef3fc;
    --badge-border: #d3dff5;
  }

  .float {
    color: var(--vd-float, #b8531b);
    font-weight: 500;
    --badge-color: #b8531b;
    --badge-bg: #fdf3ec;
    --badge-border: #f5dcc9;
  }

  .string {
    color: var(--vd-string, #1b6b4d);
    white-space: pre-wrap;
    word-break: break-word;
    --badge-color: #1b6b4d;
    --badge-bg: #eef7f3;
    --badge-border: #cbe5d9;
  }

  .array {
    color: var(--vd-array, #44403c);
  }

  .object {
    color: var(--vd-object, #44403c);
    --badge-color: #9a3412;
    --badge-bg: #fdf4ef;
    --badge-border: #f2d8c9;
  }

  .resource {
    color: #7c4a1d;
    --badge-color: #7c4a1d;
    --badge-bg: #f9f3eb;
    --badge-border: #e8d9c5;
  }

  .node-header {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
  }
`;function V(o,e){if(!(!o||o.type!=="object"&&o.type!=="array")){e.add(o);for(let t of o.values??[])V(t.value,e)}}function lt(o){let e=o.reference?l`<span class="ref-badge" title="PHP reference">&amp;</span>`:h;switch(o.type){case"object":{let t=(o.className?.namespace??[]).join("\\")+(o.className?.class??""),r=o.properties===1?"property":"properties";return l`<span class="node-header">${e}<span class="object-name">${t}</span><span class="object"><span class="type-badge">object</span><span class="meta">#${o.referenceId} · ${o.properties} ${r}</span></span></span>`}case"array":{let t=o.count===1?"element":"elements";return l`<span class="node-header">${e}<span class="array"><span class="type-badge">array</span><span class="meta">${o.count} ${t}</span></span></span>`}case"integer":return l`<span class="int">${e}<span class="type-badge">int</span>${o.value}</span>`;case"float":return l`<span class="float">${e}<span class="type-badge">float</span>${o.value}</span>`;case"boolean":return l`<span class="bool">${e}<span class="type-badge">bool</span>${o.value}</span>`;case"string":return l`<span class="string">${e}<span class="type-badge">str</span>"${De(o.value)}"</span>`;case"null":return l`<span class="null">${e}<span class="type-badge">null</span>NULL</span>`;case"resource":return l`<span class="resource">${e}<span class="type-badge">res</span>${o.value}</span>`;case"recursion":return l`<span class="recursion">*${o.value}*</span>`;default:return l`<span class="undefined">${o.value}</span>`}}function Be(o,e,t,r){if(!o)return h;let s=o.type==="object"||o.type==="array",n=s&&Array.isArray(o.values)&&o.values.length>0,i=s&&t.has(o);return l`
    <li>
      ${s?l`<button
            type="button"
            class="toggle-btn ${i?"closed":""}"
            aria-expanded=${String(!i)}
            aria-label=${i?"Expand":"Collapse"}
            @click=${()=>r(o)}
          >${Le()}</button>`:h}
      <div class="node-line">
        ${e!==null?l`<span class="key">${De(String(e))}<span class="key-colon">:</span></span>`:h}
        ${lt(o)}
      </div>
      ${n&&!i?l`<ul>${o.values.map(d=>Be(d.value,d.key,t,r))}</ul>`:h}
    </li>
  `}function Ie(o,e,t){return l`
    <div class="vd-tree">
      <ul class="root">${(o??[]).map(r=>Be(r,null,e,t))}</ul>
    </div>
  `}var ct=`
  :host {
    all: initial;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    color: #1c1917;
  }

  @keyframes vm-backdrop-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes vm-modal-in {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.985);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 48px 36px 36px;
    background-color: rgba(28, 25, 23, 0.42);
    backdrop-filter: blur(4px);
    box-sizing: border-box;
    animation: vm-backdrop-in 160ms ease-out;
  }

  .backdrop.full-screen {
    padding: 0;
    background-color: transparent;
    backdrop-filter: none;
  }

  .modal {
    position: relative;
    width: min(1060px, 100%);
    max-height: 100%;
    display: flex;
    flex-direction: column;
    background-color: #fff;
    border: 1px solid #e5e0d7;
    border-radius: 14px;
    box-shadow:
      0 32px 72px -16px rgba(28, 25, 23, 0.34),
      0 10px 24px -8px rgba(28, 25, 23, 0.12),
      0 0 0 1px rgba(255, 255, 255, 0.6) inset;
    box-sizing: border-box;
    overflow: hidden;
    animation: vm-modal-in 210ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .modal::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2.5px;
    background: linear-gradient(90deg, #b83214 0%, #d95f32 55%, #b83214 100%);
    pointer-events: none;
    z-index: 2;
  }

  .modal.full-screen {
    width: 100%;
    height: 100%;
    max-height: 100%;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .backdrop,
    .modal {
      animation: none;
    }
  }

  .header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background-color: #faf9f6;
    border-bottom: 1px solid #e9e4db;
    color: #44403c;
    padding: 2px 14px 0 18px;
    height: 52px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 12.5px;
  }

  .header-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-right: 10px;
    color: #1c1917;
    user-select: none;
  }

  .brand-mark {
    width: 26px;
    height: 26px;
    display: block;
    flex-shrink: 0;
  }

  .wordmark {
    font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
    font-size: 15.5px;
    letter-spacing: -0.015em;
    color: #1c1917;
    line-height: 1;
  }

  .wordmark-var {
    font-weight: 700;
  }

  .wordmark-masterpiece {
    font-style: italic;
    font-weight: 400;
    color: #b83214;
  }

  .segmented {
    display: inline-flex;
    align-items: center;
    height: 30px;
    padding: 2px;
    border-radius: 8px;
    background-color: #f1ede4;
    border: 1px solid #e5dfd3;
    box-sizing: border-box;
  }

  .segmented-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 24px;
    padding: 0;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: #57534e;
    cursor: pointer;
    transition: background-color 0.14s ease, color 0.14s ease,
      box-shadow 0.14s ease;
  }

  .segmented-btn:hover {
    background-color: #fff;
    color: #1c1917;
    box-shadow: 0 1px 2px rgba(28, 25, 23, 0.08);
  }

  .segmented-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .segmented-divider {
    width: 1px;
    height: 14px;
    background-color: #dcd5c7;
    margin: 0 1px;
  }

  .divider {
    width: 1px;
    height: 18px;
    background-color: #e2dcd1;
    margin: 0 4px;
  }

  .header-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 30px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: #57534e;
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.14s ease, color 0.14s ease,
      border-color 0.14s ease;
  }

  .header-btn.icon-only {
    width: 30px;
    padding: 0;
  }

  .header-btn:hover {
    background-color: #efebe3;
    border-color: #e5dfd3;
    color: #1c1917;
  }

  .header-btn.close-btn:hover {
    background-color: #fef2f2;
    border-color: #fecaca;
    color: #b42318;
  }

  .header-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .icon {
    width: 15px;
    height: 15px;
    display: block;
    flex-shrink: 0;
  }

  .body {
    flex: 1;
    overflow: auto;
    padding: 24px 28px 28px 42px;
    scrollbar-width: thin;
    scrollbar-color: #d6d0c4 transparent;
  }

  .body::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  .body::-webkit-scrollbar-thumb {
    background-color: #d6d0c4;
    border-radius: 999px;
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .body::-webkit-scrollbar-thumb:hover {
    background-color: #a8a29e;
  }

  .footer {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 32px;
    background-color: #faf9f6;
    border-top: 1px solid #efebe3;
    font-size: 11px;
    color: #78716c;
    letter-spacing: 0.01em;
  }

  .kbd {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    padding: 1px 5px;
    border-radius: 4px;
    background-color: #fff;
    border: 1px solid #dcd6ca;
    color: #57534e;
    margin-right: 4px;
  }

  .failed-message {
    padding: 13px 16px;
    margin-bottom: 16px;
    background-color: #fef3f2;
    border: 1px solid #fecdca;
    border-radius: 8px;
    color: #912018;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 13px;
    line-height: 1.5;
  }

  .failed-message a {
    color: #912018;
    font-weight: 600;
    text-decoration: underline;
  }

  pre {
    margin: 0;
    padding: 16px;
    background-color: #faf9f6;
    border: 1px solid #e9e4db;
    border-radius: 8px;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
      monospace;
    font-size: 13px;
    line-height: 1.55;
    color: #44403c;
  }

  ${ze}
`;function dt(o){let e=[];for(let{cssKey:t}of ie)o?.[t]&&e.push(`--vd-${t}: ${o[t]}`);return e.join("; ")}function pt(o,e){return o?`${e>1?`${e} var_dumps`:"var_dump"} made into a masterpiece in `:"Unparsed selection"}function ht(o){return o<10?`${o.toFixed(1)}ms`:`${Math.round(o)}ms`}function Ve({dumps:o=null,rawSelection:e="",parseMs:t=0,colors:r={},cascade:s=!1,onOpenOptions:n}){let i=performance.now(),d=document.createElement("div");d.setAttribute("data-var-masterpiece","");let a=d.attachShadow({mode:"open"}),p=!1,f=new Set,c=()=>{window.removeEventListener("keydown",g),d.remove()},g=u=>{u.key==="Escape"&&c()},b=u=>{u.target===u.currentTarget&&c()},w=()=>{f.size!==0&&(f=new Set,C())},Fe=()=>{let u=new Set;for(let m of o??[])V(m,u);f=u,C()},Ke=u=>{let m=new Set(f);if(m.has(u))m.delete(u);else if(m.add(u),s)for(let K of u.values??[])V(K.value,m);f=m,C()},We=()=>{p=!p,C()},C=()=>{let u=Array.isArray(o),m=u?o.length:0,K=pt(u,m);B(l`
        <style>${ct}</style>
        <div
          class="backdrop ${p?"full-screen":""}"
          @click=${b}
        >
          <div
            class="modal ${p?"full-screen":""}"
            style=${dt(r)}
            role="dialog"
            aria-label="var_masterpiece viewer"
          >
            <div class="header">
              <div class="header-group">
                <span class="brand">
                  ${Oe()}
                  <span class="wordmark"
                    ><span class="wordmark-var">var_</span
                    ><span class="wordmark-masterpiece">masterpiece</span></span
                  >
                </span>
              </div>

              <div class="header-group">
                ${u?l`
                      <div
                        class="segmented"
                        role="group"
                        aria-label="Tree expansion"
                      >
                        <button
                          type="button"
                          class="segmented-btn"
                          title="Expand all"
                          aria-label="Expand all"
                          @click=${w}
                        >
                          ${Te()}
                        </button>
                        <span
                          class="segmented-divider"
                          aria-hidden="true"
                        ></span>
                        <button
                          type="button"
                          class="segmented-btn"
                          title="Collapse all"
                          aria-label="Collapse all"
                          @click=${Fe}
                        >
                          ${He()}
                        </button>
                      </div>
                      <span class="divider" aria-hidden="true"></span>
                      <button
                        type="button"
                        class="header-btn icon-only"
                        title=${p?"Exit fullscreen":"Fullscreen"}
                        aria-label="Toggle fullscreen"
                        @click=${We}
                      >
                        ${p?Ue():Re()}
                      </button>
                      ${n?l`
                            <button
                              type="button"
                              class="header-btn icon-only"
                              title="Settings"
                              aria-label="Settings"
                              @click=${n}
                            >
                              ${je()}
                            </button>
                          `:""}
                    `:""}
                <button
                  type="button"
                  class="header-btn icon-only close-btn"
                  title="Close (Esc)"
                  aria-label="Close"
                  @click=${c}
                >
                  ${Ne()}
                </button>
              </div>
            </div>

            <div class="body">
              ${u?Ie(o,f,Ke):l`
                    <div class="failed-message">
                      We were not able to parse this var_dump. If this is a
                      valid var_dump, please
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/PhilipReasa/var_dump/issues"
                        >notify us</a
                      >
                      so we can get this fixed!
                    </div>
                    <pre>${e}</pre>
                  `}
            </div>

            <div class="footer">
              <span class="footer-label">${K}<span class="footer-duration"></span></span>
              <span><span class="kbd">Esc</span>to close</span>
            </div>
          </div>
        </div>
      `,a)};window.addEventListener("keydown",g),C(),document.body.appendChild(d);let qe=t+(performance.now()-i);if(Array.isArray(o)){let u=a.querySelector(".footer-duration");u&&(u.textContent=ht(qe))}return{close:c,host:d}}var F={colors:{},autorun:!1,cascade:!1};function ne(o,e="",t=0){Ve({dumps:o,rawSelection:e,parseMs:t,colors:F.colors??{},cascade:W(F.cascade,!1),onOpenOptions:()=>chrome.runtime.sendMessage({action:R.openOptionsPage})})}function ft(){let o=performance.now(),e=de(),t=performance.now()-o;Array.isArray(e)&&ne(e,"",t)}function ut(){let o=performance.now(),e=pe(),t=performance.now()-o;Array.isArray(e)?ne(e,"",t):ne(null,he(),t)}chrome.runtime.sendMessage({action:R.getAllOptions},o=>{o&&(F=o),W(F.autorun,!1)&&ft()});chrome.runtime.onMessage.addListener(o=>{o.action===R.displayVarDump&&ut()});})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
