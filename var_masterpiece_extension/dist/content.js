(()=>{var k={getAllOptions:"getAllOptions",displayVarDump:"displayVarDump",openOptionsPage:"openOptionsPage"};function oe(s){if(!s)return null;try{let e=s.trim();return globalThis.varDumpParser.parse(e)}catch{return null}}function ne(){let s="",e=window.getSelection();if(!e)return s;let t=e.rangeCount;if(t){let r=document.createElement("div");for(let i=0;i<t;++i)r.appendChild(e.getRangeAt(i).cloneContents());s=r.innerHTML}return s}function ae(s){let e=s.indexOf("array"),t=s.indexOf("object"),r=s.lastIndexOf("]"),i=s.lastIndexOf("}"),o=0,n=s.length;return e>-1&&t>-1?o=Math.min(e,t):e>-1?o=e:t>-1&&(o=t),r>-1&&i>-1?n=Math.max(r,i)+1:r>-1?n=r+1:i>-1&&(n=i+1),s.slice(o,n)}function He(){if(!document.body)return null;let s=document.body.innerHTML;if(!s)return null;let e=s.trim();return e.startsWith("object")||e.startsWith("array")?e:null}function le(){return oe(He())}function ce(){return oe(ae(ne()))}function he(){return ae(ne())}var j=globalThis,I=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,de=Symbol(),pe=new WeakMap,L=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(I&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&pe.set(t,e))}return e}toString(){return this.cssText}},ue=s=>new L(typeof s=="string"?s:s+"",void 0,de);var fe=(s,e)=>{if(I)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),i=j.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=t.cssText,s.appendChild(r)}},W=I?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return ue(t)})(s):s;var{is:Ne,defineProperty:De,getOwnPropertyDescriptor:je,getOwnPropertyNames:Le,getOwnPropertySymbols:Ie,getPrototypeOf:Ve}=Object,V=globalThis,me=V.trustedTypes,ze=me?me.emptyScript:"",Be=V.reactiveElementPolyfillSupport,M=(s,e)=>s,q={toAttribute(s,e){switch(e){case Boolean:s=s?ze:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},$e=(s,e)=>!Ne(s,e),ge={attribute:!0,type:String,converter:q,reflect:!1,useDefault:!1,hasChanged:$e};Symbol.metadata??=Symbol("metadata"),V.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ge){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&De(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){let{get:i,set:o}=je(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);o?.call(this,n),this.requestUpdate(e,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ge}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let e=Ve(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let t=this.properties,r=[...Le(t),...Ie(t)];for(let i of r)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let i of r)t.unshift(W(i))}else e!==void 0&&t.push(W(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return fe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:q).toAttribute(t,r.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:q;this._$Em=i;let l=n.fromAttribute(t,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,r,i=!1,o){if(e!==void 0){let n=this.constructor;if(i===!1&&(o=this[e]),r??=n.getPropertyOptions(e),!((r.hasChanged??$e)(o,t)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:o},n){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:n}=o,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[M("elementProperties")]=new Map,$[M("finalized")]=new Map,Be?.({ReactiveElement:$}),(V.reactiveElementVersions??=[]).push("2.1.2");var ee=globalThis,ye=s=>s,z=ee.trustedTypes,be=z?z.createPolicy("lit-html",{createHTML:s=>s}):void 0,we="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,Ee="?"+y,Fe=`<${Ee}>`,A=document,U=()=>A.createComment(""),R=s=>s===null||typeof s!="object"&&typeof s!="function",te=Array.isArray,Ke=s=>te(s)||typeof s?.[Symbol.iterator]=="function",Y=`[ 	
\f\r]`,T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_e=/-->/g,ve=/>/g,_=RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ae=/'/g,xe=/"/g,Ce=/^(?:script|style|textarea|title)$/i,se=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),d=se(1),lt=se(2),ct=se(3),x=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Se=new WeakMap,v=A.createTreeWalker(A,129);function Pe(s,e){if(!te(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return be!==void 0?be.createHTML(e):e}var We=(s,e)=>{let t=s.length-1,r=[],i,o=e===2?"<svg>":e===3?"<math>":"",n=T;for(let l=0;l<t;l++){let a=s[l],p,u,c=-1,m=0;for(;m<a.length&&(n.lastIndex=m,u=n.exec(a),u!==null);)m=n.lastIndex,n===T?u[1]==="!--"?n=_e:u[1]!==void 0?n=ve:u[2]!==void 0?(Ce.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=_):u[3]!==void 0&&(n=_):n===_?u[0]===">"?(n=i??T,c=-1):u[1]===void 0?c=-2:(c=n.lastIndex-u[2].length,p=u[1],n=u[3]===void 0?_:u[3]==='"'?xe:Ae):n===xe||n===Ae?n=_:n===_e||n===ve?n=T:(n=_,i=void 0);let g=n===_&&s[l+1].startsWith("/>")?" ":"";o+=n===T?a+Fe:c>=0?(r.push(p),a.slice(0,c)+we+a.slice(c)+y+g):a+y+(c===-2?l:g)}return[Pe(s,o+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},H=class s{constructor({strings:e,_$litType$:t},r){let i;this.parts=[];let o=0,n=0,l=e.length-1,a=this.parts,[p,u]=We(e,t);if(this.el=s.createElement(p,r),v.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=v.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(we)){let m=u[n++],g=i.getAttribute(c).split(y),S=/([.?@])?(.*)/.exec(m);a.push({type:1,index:o,name:S[2],strings:g,ctor:S[1]==="."?Z:S[1]==="?"?G:S[1]==="@"?Q:E}),i.removeAttribute(c)}else c.startsWith(y)&&(a.push({type:6,index:o}),i.removeAttribute(c));if(Ce.test(i.tagName)){let c=i.textContent.split(y),m=c.length-1;if(m>0){i.textContent=z?z.emptyScript:"";for(let g=0;g<m;g++)i.append(c[g],U()),v.nextNode(),a.push({type:2,index:++o});i.append(c[m],U())}}}else if(i.nodeType===8)if(i.data===Ee)a.push({type:2,index:o});else{let c=-1;for(;(c=i.data.indexOf(y,c+1))!==-1;)a.push({type:7,index:o}),c+=y.length-1}o++}}static createElement(e,t){let r=A.createElement("template");return r.innerHTML=e,r}};function w(s,e,t=s,r){if(e===x)return e;let i=r!==void 0?t._$Co?.[r]:t._$Cl,o=R(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(s),i._$AT(s,t,r)),r!==void 0?(t._$Co??=[])[r]=i:t._$Cl=i),i!==void 0&&(e=w(s,i._$AS(s,e.values),i,r)),e}var J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??A).importNode(t,!0);v.currentNode=i;let o=v.nextNode(),n=0,l=0,a=r[0];for(;a!==void 0;){if(n===a.index){let p;a.type===2?p=new N(o,o.nextSibling,this,e):a.type===1?p=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(p=new X(o,this,e)),this._$AV.push(p),a=r[++l]}n!==a?.index&&(o=v.nextNode(),n++)}return v.currentNode=A,i}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},N=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=w(this,e,t),R(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==x&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ke(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&R(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,i=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=H.createElement(Pe(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new J(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=Se.get(e.strings);return t===void 0&&Se.set(e.strings,t=new H(e)),t}k(e){te(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,i=0;for(let o of e)i===t.length?t.push(r=new s(this.O(U()),this.O(U()),this,this.options)):r=t[i],r._$AI(o),i++;i<t.length&&(this._$AR(r&&r._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=ye(e).nextSibling;ye(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,o){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=h}_$AI(e,t=this,r,i){let o=this.strings,n=!1;if(o===void 0)e=w(this,e,t,0),n=!R(e)||e!==this._$AH&&e!==x,n&&(this._$AH=e);else{let l=e,a,p;for(e=o[0],a=0;a<o.length-1;a++)p=w(this,l[r+a],t,a),p===x&&(p=this._$AH[a]),n||=!R(p)||p!==this._$AH[a],p===h?e=h:e!==h&&(e+=(p??"")+o[a+1]),this._$AH[a]=p}n&&!i&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Z=class extends E{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},G=class extends E{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Q=class extends E{constructor(e,t,r,i,o){super(e,t,r,i,o),this.type=5}_$AI(e,t=this){if((e=w(this,e,t,0)??h)===x)return;let r=this._$AH,i=e===h&&r!==h||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==h&&(r===h||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},X=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){w(this,e)}};var qe=ee.litHtmlPolyfillSupport;qe?.(H,N),(ee.litHtmlVersions??=[]).push("3.3.3");var B=(s,e,t)=>{let r=t?.renderBefore??e,i=r._$litPart$;if(i===void 0){let o=t?.renderBefore??null;r._$litPart$=i=new N(e.insertBefore(U(),o),o,void 0,t??{})}return i._$AI(s),i};var re=globalThis,C=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=B(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};C._$litElement$=!0,C.finalized=!0,re.litElementHydrateSupport?.({LitElement:C});var Ye=re.litElementPolyfillSupport;Ye?.({LitElement:C});(re.litElementVersions??=[]).push("4.2.2");var Je=()=>chrome.runtime.getURL("images/angle-arrow-down.svg"),F;function Oe(s){return typeof s!="string"||!s.includes("&")?s:(F||(F=document.createElement("textarea")),F.innerHTML=s,F.value)}var ke=`
  .vd-tree {
    display: block;
    font-family: monospace;
    font-size: 14px;
    line-height: 1.5;
    color: #000;
    white-space: normal;
  }

  .vd-tree ul {
    margin: 2px 0 2px 24px;
    padding: 0;
    list-style: none;
  }

  .vd-tree ul.root {
    margin-left: 0;
  }

  .vd-tree li {
    position: relative;
    margin: 1px 0;
  }

  .toggle-btn {
    position: absolute;
    top: 3px;
    left: -20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: transform 0.2s ease;
  }

  .toggle-btn.closed {
    transform: rotate(-90deg);
  }

  .toggle-btn img {
    width: 12px;
    height: 12px;
    display: block;
  }

  .node-line {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }

  .key {
    font-weight: bold;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .object-name {
    font-weight: bold;
  }

  .null {
    color: var(--vd-null, red);
  }

  .recursion {
    color: red;
  }

  .undefined {
    color: gray;
  }

  .bool {
    color: var(--vd-bool, purple);
  }

  .int {
    color: var(--vd-int, blue);
  }

  .float {
    color: var(--vd-float, orange);
  }

  .string {
    color: var(--vd-string, green);
    white-space: pre-wrap;
    word-break: break-word;
  }

  .array {
    color: var(--vd-array, inherit);
  }

  .object {
    color: var(--vd-object, inherit);
  }

  .resource {
    color: saddlebrown;
  }

  .node-header {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
  }
`;function K(s,e){if(!(!s||s.type!=="object"&&s.type!=="array")){e.add(s);for(let t of s.values??[])K(t.value,e)}}function Ze(s){switch(s.type){case"object":{let e=(s.className?.namespace??[]).join("\\")+(s.className?.class??""),t=s.properties===1?"property":"properties";return d`<span class="node-header"><span class="object-name">${e}</span><span class="object">(object) [Object ID #${s.referenceId}] [${s.properties} ${t}]</span></span>`}case"array":{let e=s.count===1?"element":"elements";return d`<span class="node-header"><span class="array">(array) [${s.count} ${e}]</span></span>`}case"integer":return d`<span class="int">(integer) ${s.value}</span>`;case"float":return d`<span class="float">(float) ${s.value}</span>`;case"boolean":return d`<span class="bool">(boolean) ${s.value}</span>`;case"string":return d`<span class="string">(string) "${Oe(s.value)}"</span>`;case"null":return d`<span class="null">(null) NULL</span>`;case"resource":return d`<span class="resource">(resource) ${s.value}</span>`;case"recursion":return d`<span class="recursion">*${s.value}*</span>`;default:return d`<span class="undefined">${s.value}</span>`}}function Me(s,e,t,r,i){if(!s)return h;let o=s.type==="object"||s.type==="array",n=o&&t.has(s);return d`
    <li>
      ${o?d`<button
            type="button"
            class="toggle-btn ${n?"closed":""}"
            aria-expanded=${String(!n)}
            aria-label=${n?"Expand":"Collapse"}
            @click=${()=>r(s)}
          ><img src=${i} alt="" /></button>`:h}
      <div class="node-line">
        ${e!==null?d`<span class="key">${Oe(String(e))}:</span>`:h}
        ${Ze(s)}
      </div>
      ${o&&!n?d`<ul>${(s.values??[]).map(l=>Me(l.value,l.key,t,r,i))}</ul>`:h}
    </li>
  `}function Te(s,e,t){let r=Je();return d`
    <div class="vd-tree">
      <ul class="root">${(s??[]).map(i=>Me(i,null,e,t,r))}</ul>
    </div>
  `}var D=s=>chrome.runtime.getURL(`images/${s}`),Ge=`
  :host {
    all: initial;
    font-family: monospace;
    color: #000;
  }

  .modal {
    position: fixed;
    top: 10%;
    left: 10%;
    width: 80%;
    max-height: 80%;
    display: flex;
    flex-direction: column;
    background-color: #fff;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
    border-radius: 4px;
    box-sizing: border-box;
    z-index: 2147483647;
    overflow: hidden;
  }

  .modal.full-screen {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
  }

  .header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #bc2d09;
    color: #fff;
    padding: 0 20px;
    height: 40px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 14px;
  }

  .header-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .header-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px;
    border: none;
    border-radius: 3px;
    background: transparent;
    color: #fff;
    font: inherit;
    cursor: pointer;
  }

  .header-btn:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }

  .icon {
    width: 15px;
    height: 15px;
    display: block;
  }

  .rotate180 {
    transform: rotate(180deg);
  }

  .body {
    flex: 1;
    overflow: auto;
    padding: 28px 36px 28px 48px;
  }

  .failed-message {
    padding: 10px 14px;
    margin-bottom: 16px;
    background-color: #bc2d09;
    border-radius: 3px;
    color: #fff;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 14px;
    line-height: 1.4;
  }

  .failed-message a {
    color: #fff;
    text-decoration: underline;
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: monospace;
    font-size: 14px;
  }

  ${ke}
`;function Qe(s){let e=[];for(let t of["int","float","string","bool","array","object","null"])s?.[t]&&e.push(`--vd-${t}: ${s[t]}`);return e.join("; ")}function Ue({dumps:s=null,rawSelection:e="",colors:t={},cascade:r=!1}){let i=document.createElement("div");i.setAttribute("data-var-masterpiece","");let o=i.attachShadow({mode:"open"}),n=!1,l=new Set,a=()=>{window.removeEventListener("keydown",p),i.remove()},p=f=>{f.key==="Escape"&&a()},u=()=>{l.size!==0&&(l=new Set,O())},c=()=>{let f=new Set;for(let b of s??[])K(b,f);l=f,O()},m=f=>{let b=new Set(l);if(b.has(f))b.delete(f);else if(b.add(f),r)for(let Re of f.values??[])K(Re.value,b);l=b,O()},g=()=>{n=!n,O()},S=()=>{chrome.runtime.sendMessage({action:k.openOptionsPage})},O=()=>{let f=Array.isArray(s);B(d`
        <style>${Ge}</style>
        <div
          class="modal ${n?"full-screen":""}"
          style=${Qe(t)}
          role="dialog"
          aria-label="var_masterpiece viewer"
        >
          <div class="header">
            <div class="header-group">
              ${f?d`
                    <button
                      type="button"
                      class="header-btn"
                      @click=${u}
                    >
                      <img
                        class="icon"
                        src=${D("chevron-sign-down.svg")}
                        alt=""
                      />
                      Expand All
                    </button>
                    <button
                      type="button"
                      class="header-btn"
                      @click=${c}
                    >
                      <img
                        class="icon rotate180"
                        src=${D("chevron-sign-down.svg")}
                        alt=""
                      />
                      Collapse All
                    </button>
                  `:""}
            </div>

            <div class="header-group">
              ${f?d`
                    <button
                      type="button"
                      class="header-btn"
                      title="Toggle fullscreen"
                      aria-label="Toggle fullscreen"
                      @click=${g}
                    >
                      <img class="icon" src=${D("expand.svg")} alt="" />
                    </button>
                    <button
                      type="button"
                      class="header-btn"
                      title="Settings"
                      aria-label="Settings"
                      @click=${S}
                    >
                      <img class="icon" src=${D("gear.svg")} alt="" />
                    </button>
                  `:""}
              <button
                type="button"
                class="header-btn"
                title="Close"
                aria-label="Close"
                @click=${a}
              >
                <img class="icon" src=${D("close.svg")} alt="" />
              </button>
            </div>
          </div>

          <div class="body">
            ${f?Te(s,l,m):d`
                  <div class="failed-message">
                    We were not able to parse this var_dump. If this is a valid
                    var_dump, please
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
        </div>
      `,o)};return window.addEventListener("keydown",p),O(),document.body.appendChild(i),{close:a,host:i}}var P={colors:{},autorun:!1,cascade:!1};function ie(s,e=""){Ue({dumps:s,rawSelection:e,colors:P.colors??{},cascade:P.cascade===!0||P.cascade==="true"})}function Xe(){let s=le();Array.isArray(s)&&ie(s)}function et(){let s=ce();Array.isArray(s)?ie(s):ie(null,he())}chrome.runtime.sendMessage({action:k.getAllOptions},s=>{s&&(P=s),(P.autorun===!0||P.autorun==="true")&&Xe()});chrome.runtime.onMessage.addListener(s=>{s.action===k.displayVarDump&&et()});})();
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
