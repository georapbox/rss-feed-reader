let e;function t(e){return new URL(n+(e=s.i?.[e]||e),import.meta.url).toString()}var o,i="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},n="./",r={},a={},s=i.parcelRequire3ec4;null==s&&((s=function(e){if(e in r)return r[e].exports;if(e in a){var t=a[e];delete a[e];var o={id:e,exports:{}};return r[e]=o,t.call(o.exports,o,o.exports),o.exports}var i=Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}).register=function(e,t){a[e]=t},i.parcelRequire3ec4=s),s.register,Object.assign(s.i??={},{fWGb9:"bootstrap.4c0979d5.css","3ME5X":"main.4cafa451.css"});var l="clipboard-copy",d="success",c="error",h=document.createElement("template"),u=`
  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }
`;h.innerHTML=`
  <style>${u}</style>
  <button type="button" part="button">
    <slot name="copy">Copy</slot>
    <slot name="success" hidden>Copied!</slot>
    <slot name="error" hidden>Error</slot>
  </button>
`,(class e extends HTMLElement{#e=void 0;#t=null;#o=null;#i=null;#n=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(h.content.cloneNode(!0)),this.shadowRoot&&(this.#t=this.shadowRoot.querySelector("button"),this.#o=this.shadowRoot.querySelector('slot[name="copy"]'),this.#i=this.shadowRoot.querySelector('slot[name="success"]'),this.#n=this.shadowRoot.querySelector('slot[name="error"]'))}static get observedAttributes(){return["disabled"]}attributeChangedCallback(e,t,o){"disabled"===e&&t!==o&&this.#t&&(this.#t.disabled=this.disabled,this.#t.setAttribute("aria-disabled",this.disabled.toString()),this.#t.part.contains("button")&&this.#t.part.toggle("button--disabled",this.disabled))}connectedCallback(){this.#r("value"),this.#r("from"),this.#r("disabled"),this.#r("feedbackDuration"),this.#t?.addEventListener("click",this.#a)}disconnectedCallback(){this.#t?.removeEventListener("click",this.#a),this.#s()}get value(){return this.getAttribute("value")||""}set value(e){this.setAttribute("value",null!=e?e.toString():e)}get from(){return this.getAttribute("from")||""}set from(e){this.setAttribute("from",null!=e?e.toString():e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get feedbackDuration(){return Number(this.getAttribute("feedback-duration"))||1e3}set feedbackDuration(e){this.setAttribute("feedback-duration",null!=e?e.toString():e)}async #l(){if(!(!this.value&&!this.from))try{let e="";if(this.value)e=this.value;else if(this.from){let t="getRootNode"in Element.prototype?this.#t?.getRootNode({composed:!0}):this.#t?.ownerDocument;if(!t||!(t instanceof Document||t instanceof ShadowRoot))return;let o=t.querySelector(this.from);if(!o)return;e=o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement?o.value:o instanceof HTMLAnchorElement&&o.hasAttribute("href")?o.href:o.textContent||""}await navigator.clipboard.writeText(e),this.#d(d),this.dispatchEvent(new CustomEvent(`${l}-success`,{bubbles:!0,composed:!0,detail:{value:e}}))}catch(e){this.#d(c),this.dispatchEvent(new CustomEvent(`${l}-error`,{bubbles:!0,composed:!0,detail:{error:e}}))}}#a=e=>{e.preventDefault(),this.disabled||this.#e||this.#l()};#d(e){this.#o&&(this.#o.hidden=!0),this.#i&&(this.#i.hidden=e!==d),this.#n&&(this.#n.hidden=e!==c),this.#t?.part.remove("button--success"),this.#t?.part.remove("button--error"),this.#t?.part.add(`button--${e}`),this.#e&&clearTimeout(this.#e),this.#e=setTimeout(()=>{this.#o&&(this.#o.hidden=!1),this.#i&&(this.#i.hidden=!0),this.#n&&(this.#n.hidden=!0),this.#t?.part.remove(`button--${e}`),this.#e=void 0},this.feedbackDuration)}#s(){this.#e&&clearTimeout(this.#e),this.#e=void 0,this.#o&&(this.#o.hidden=!1),this.#i&&(this.#i.hidden=!0),this.#n&&(this.#n.hidden=!0),this.#t?.part.remove("button--success"),this.#t?.part.remove("button--error")}#r(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static defineCustomElement(t=l){"u">typeof window&&!window.customElements.get(t)&&window.customElements.define(t,e)}}).defineCustomElement();var p=`
  :host {
    display: inline-block;
  }
`,m=document.createElement("template");m.innerHTML=`
  <style>${p}</style>
  <slot name="button"><button type="button" part="button"><slot name="button-content">Share</slot></button></slot>
`,(class e extends HTMLElement{#e;#t;#r=[];constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open",delegatesFocus:!0}).appendChild(m.content.cloneNode(!0)),this.#e=this.shadowRoot?.querySelector('slot[name="button"]')||null,this.#t=this.#d()}static get observedAttributes(){return["disabled"]}attributeChangedCallback(e,t,o){"disabled"===e&&t!==o&&this.#t&&(this.#t.toggleAttribute("disabled",this.disabled),this.#t.setAttribute("aria-disabled",this.disabled.toString()),this.#t.part&&this.#t.part.contains("button")&&this.#t.part.toggle("button--disabled",this.disabled))}connectedCallback(){this.#i("shareUrl"),this.#i("shareTitle"),this.#i("shareText"),this.#i("shareFiles"),this.#i("disabled"),this.#e?.addEventListener("slotchange",this.#s),this.#t?.addEventListener("click",this.#o)}disconnectedCallback(){this.#e?.removeEventListener("slotchange",this.#s),this.#t?.removeEventListener("click",this.#o)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get shareUrl(){return this.getAttribute("share-url")||""}set shareUrl(e){this.setAttribute("share-url",e)}get shareTitle(){return this.getAttribute("share-title")||""}set shareTitle(e){this.setAttribute("share-title",e)}get shareText(){return this.getAttribute("share-text")||""}set shareText(e){this.setAttribute("share-text",e)}get shareFiles(){return this.#r}set shareFiles(e){Array.isArray(e)&&e.length>0&&(this.#r=e)}async share(){if(!this.disabled)try{let e={};this.shareUrl&&(e.url=this.shareUrl),this.shareTitle&&(e.title=this.shareTitle),this.shareText&&(e.text=this.shareText),Array.isArray(this.shareFiles)&&this.shareFiles.length>0&&navigator.canShare&&navigator.canShare({files:this.shareFiles})&&(e.files=this.shareFiles),await navigator.share(e),this.dispatchEvent(new CustomEvent("web-share:success",{bubbles:!0,composed:!0,detail:{shareData:e}}))}catch(e){if(e instanceof Error&&"AbortError"===e.name)return void this.dispatchEvent(new CustomEvent("web-share:abort",{bubbles:!0,composed:!0,detail:{error:e}}));this.dispatchEvent(new CustomEvent("web-share:error",{bubbles:!0,composed:!0,detail:{error:e}}))}}#o=e=>{e.preventDefault(),this.disabled||this.share()};#s=e=>{e.target&&"button"===e.target.name&&(this.#t?.removeEventListener("click",this.#o),this.#t=this.#d(),this.#t&&(this.#t.addEventListener("click",this.#o),"BUTTON"===this.#t.nodeName||this.#t.hasAttribute("role")||this.#t.setAttribute("role","button")))};#d(){return this.#e&&this.#e.assignedElements({flatten:!0}).find(e=>"BUTTON"===e.nodeName||"button"===e.getAttribute("slot"))||null}#i(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static defineCustomElement(t="web-share"){"u">typeof window&&!window.customElements.get(t)&&window.customElements.define(t,e)}}).defineCustomElement();var f=new Map([["aac","audio/aac"],["abw","application/x-abiword"],["arc","application/x-freearc"],["avif","image/avif"],["avi","video/x-msvideo"],["azw","application/vnd.amazon.ebook"],["bin","application/octet-stream"],["bmp","image/bmp"],["bz","application/x-bzip"],["bz2","application/x-bzip2"],["cda","application/x-cdf"],["csh","application/x-csh"],["css","text/css"],["csv","text/csv"],["doc","application/msword"],["docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document"],["eot","application/vnd.ms-fontobject"],["epub","application/epub+zip"],["gz","application/gzip"],["gif","image/gif"],["heic","image/heic"],["heif","image/heif"],["htm","text/html"],["html","text/html"],["ico","image/vnd.microsoft.icon"],["ics","text/calendar"],["jar","application/java-archive"],["jpeg","image/jpeg"],["jpg","image/jpeg"],["jxl","image/jxl"],["js","text/javascript"],["json","application/json"],["jsonld","application/ld+json"],["markdown","text/markdown"],["md","text/markdown"],["mid","audio/midi"],["midi","audio/midi"],["mjs","text/javascript"],["mp3","audio/mpeg"],["mp4","video/mp4"],["mpeg","video/mpeg"],["mpkg","application/vnd.apple.installer+xml"],["odp","application/vnd.oasis.opendocument.presentation"],["ods","application/vnd.oasis.opendocument.spreadsheet"],["odt","application/vnd.oasis.opendocument.text"],["oga","audio/ogg"],["ogv","video/ogg"],["ogx","application/ogg"],["opus","audio/opus"],["otf","font/otf"],["png","image/png"],["pdf","application/pdf"],["php","application/x-httpd-php"],["ppt","application/vnd.ms-powerpoint"],["pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation"],["rar","application/vnd.rar"],["rtf","application/rtf"],["sh","application/x-sh"],["svg","image/svg+xml"],["swf","application/x-shockwave-flash"],["tar","application/x-tar"],["tif","image/tiff"],["tiff","image/tiff"],["ts","video/mp2t"],["ttf","font/ttf"],["txt","text/plain"],["vsd","application/vnd.visio"],["wav","audio/wav"],["weba","audio/webm"],["webm","video/webm"],["webp","image/webp"],["woff","font/woff"],["woff2","font/woff2"],["xhtml","application/xhtml+xml"],["xls","application/vnd.ms-excel"],["xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],["xml","application/xml"],["xul","application/vnd.mozilla.xul+xml"],["zip","application/zip"],["7z","application/x-7z-compressed"],["mkv","video/x-matroska"],["mov","video/quicktime"],["msg","application/vnd.ms-outlook"]]),g=[".DS_Store","Thumbs.db"],b=(e,t)=>{let o=(e=>{let{name:t}=e;if(t&&-1!==t.lastIndexOf(".")&&!e.type){let o=(t.split(".").pop()||"").toLowerCase(),i=f.get(o);i&&Object.defineProperty(e,"type",{value:i,writable:!1,configurable:!1,enumerable:!0})}return e})(e);if("string"!=typeof o.path){let{webkitRelativePath:i}=e;Object.defineProperty(o,"path",{value:"string"==typeof t?t:i||e.name,writable:!1,configurable:!1,enumerable:!0})}return o},v=async e=>await new Promise((t,o)=>{e.readEntries(t,o)}),y=async e=>{let t=[],o=await v(e);for(;o.length>0;)t.push(...o),o=await v(e);return t},w=e=>new Promise((t,o)=>{e.file(o=>t(b(o,e.fullPath)),o)}),E=async e=>{let t=[],o=[];for(let t of e){if("file"!==t.kind)continue;let e=t.getAsEntry?t.getAsEntry():t.webkitGetAsEntry();o.push(e)}for(;o.length>0;){let e=o.shift();if(e)if(e.isFile){let o=await w(e);-1===g.indexOf(o.name)&&t.push(o)}else e.isDirectory&&o.push(...await y(e.createReader()))}return t},x=async e=>{let t=[];for(let o of e)-1===g.indexOf(o.name)&&t.push(b(o));return t},S=async e=>e.dataTransfer?e.dataTransfer.items?await E(e.dataTransfer.items):await x(e.dataTransfer.files):await x(e.target.files),C=String.raw,A=String.raw,k=document.createElement("template"),L=C`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  :host {
    --dropzone-border-width: 2px;
    --dropzone-border-style: dashed;
    --dropzone-border-radius: 0.25rem;
    --dropzone-border-color: #6c757d;
    --dropzone-border-color-dragover: #0d6efd;
    --dropzone-border-color-hover: var(--dropzone-border-color-dragover);
    --dropzone-background-color: #ffffff;
    --dropzone-background-color-dragover: #f4f4f5;
    --dropzone-background-color-hover: var(--dropzone-background-color-dragover);
    --dropzone-body-color: #3f3f46;
    --dropzone-body-color-dragover: var(--dropzone-body-color);
    --dropzone-body-color-hover: var(--dropzone-body-color-dragover);
    --dropzone-focus-shadow-rgb: 49, 132, 253;
    --dropzone-focus-box-shadow: 0 0 0 0.25rem rgba(var(--dropzone-focus-shadow-rgb), 0.5);
    --transition-duration: 0.2s; /* for backwards compatibility */
    --dropzone-transition-duration: var(--transition-duration);

    display: block;
  }

  :host(:not([no-style])) .dropzone {
    border: var(--dropzone-border-width) var(--dropzone-border-style) var(--dropzone-border-color);
    border-radius: var(--dropzone-border-radius);
    padding: 3rem 1rem;
    overflow: hidden;
    background-color: var(--dropzone-background-color);
    color: var(--dropzone-body-color);
    text-align: center;
    cursor: pointer;
    transition:
      border var(--dropzone-transition-duration) ease-in-out,
      background-color var(--dropzone-transition-duration) ease-in-out,
      color var(--dropzone-transition-duration) ease-in-out,
      box-shadow var(--dropzone-transition-duration) ease-in-out;
  }

  :host(:not([no-style])[disabled]) .dropzone {
    opacity: 0.8;
    cursor: not-allowed;
    user-select: none;
  }

  :host(:not([no-style]):not([disabled])) .dropzone--dragover {
    border-color: var(--dropzone-border-color-dragover);
    background-color: var(--dropzone-background-color-dragover);
    color: var(--dropzone-body-color-dragover);
  }

  :host(:not([no-style]):not([disabled])) .dropzone:focus-visible {
    outline: none;
    box-shadow: var(--dropzone-focus-box-shadow);
  }

  @media (hover: hover) {
    :host(:not([no-style]):not([disabled])) .dropzone:not(.dropzone--dragover):hover {
      border-color: var(--dropzone-border-color-hover);
      background-color: var(--dropzone-background-color-hover);
      color: var(--dropzone-body-color-hover);
    }
  }
`;k.innerHTML=A`
  <style>
    ${L}
  </style>

  <input type="file" id="file-input" hidden />

  <div part="dropzone" class="dropzone" id="dropzone" tabindex="0" role="button" aria-disabled="false">
    <slot><span>Drag 'n' drop files here, or click to select files</span></slot>
  </div>
`,(class e extends HTMLElement{static ERROR_CODES={FILE_DIALOG_OPEN_FAILED:"FILE_DIALOG_OPEN_FAILED",FILE_INPUT_CHANGE_FAILED:"FILE_INPUT_CHANGE_FAILED",DROP_EVENT_PROCESSING_FAILED:"DROP_EVENT_PROCESSING_FAILED",UNKNOWN_ERROR:"UNKNOWN_ERROR"};static REJECTION_CODES={TOO_MANY_FILES:"TOO_MANY_FILES",FILE_TOO_LARGE:"FILE_TOO_LARGE",FILE_TOO_SMALL:"FILE_TOO_SMALL",INVALID_MIME_TYPE:"INVALID_MIME_TYPE"};#t=null;#e=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open",delegatesFocus:!0}).appendChild(k.content.cloneNode(!0)),this.shadowRoot&&(this.#t=this.shadowRoot.getElementById("file-input"),this.#e=this.shadowRoot.getElementById("dropzone"))}static get observedAttributes(){return["accept","disabled","multiple"]}attributeChangedCallback(e,t,o){"accept"===e&&t!==o&&this.#t&&(this.#t.accept=this.accept),"disabled"===e&&t!==o&&this.#t&&(this.#t.disabled=this.disabled,this.disabled?(this.#e?.removeAttribute("tabindex"),this.#e?.setAttribute("aria-disabled","true")):(this.#e?.setAttribute("tabindex","0"),this.#e?.setAttribute("aria-disabled","false"))),"multiple"===e&&t!==o&&this.#t&&(this.#t.multiple=this.multiple)}connectedCallback(){this.#o("accept"),this.#o("disabled"),this.#o("maxFiles"),this.#o("maxSize"),this.#o("minSize"),this.#o("multiple"),this.#o("autoFocus"),this.#o("noStyle"),this.#t?.addEventListener("change",this.#r),this.#e?.addEventListener("dragenter",this.#i),this.#e?.addEventListener("dragover",this.#a),this.#e?.addEventListener("dragleave",this.#s),this.#e?.addEventListener("drop",this.#l),this.#e?.addEventListener("click",this.#c),this.#e?.addEventListener("keyup",this.#h),this.autoFocus&&this.#e?.focus()}disconnectedCallback(){this.#t?.removeEventListener("change",this.#r),this.#e?.removeEventListener("dragenter",this.#i),this.#e?.removeEventListener("dragover",this.#a),this.#e?.removeEventListener("dragleave",this.#s),this.#e?.removeEventListener("drop",this.#l),this.#e?.removeEventListener("click",this.#c),this.#e?.removeEventListener("keyup",this.#h)}get accept(){return this.getAttribute("accept")||""}set accept(e){this.setAttribute("accept",null!=e?e.toString():e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get maxFiles(){let e=Number(this.getAttribute("max-files"))||0;return e<=0?1/0:Math.floor(Math.abs(e))}set maxFiles(e){this.setAttribute("max-files",null!=e?e.toString():e)}get maxSize(){let e=this.getAttribute("max-size");if(null===e)return 1/0;let t=Number(e);return Number.isNaN(t)?1/0:t}set maxSize(e){this.setAttribute("max-size",null!=e?e.toString():e)}get minSize(){let e=this.getAttribute("min-size");if(null===e)return 0;let t=Number(e);return Number.isNaN(t)?0:t}set minSize(e){this.setAttribute("min-size",null!=e?e.toString():e)}get multiple(){return this.hasAttribute("multiple")}set multiple(e){this.toggleAttribute("multiple",!!e)}get autoFocus(){return this.hasAttribute("auto-focus")}set autoFocus(e){this.toggleAttribute("auto-focus",!!e)}get noStyle(){return this.hasAttribute("no-style")}set noStyle(e){this.toggleAttribute("no-style",!!e)}#n(e,t,{cancelable:o=!1}={}){let i={bubbles:!0,composed:!0,cancelable:o},n=void 0===t?new Event(e,i):new CustomEvent(e,{...i,detail:t});return this.dispatchEvent(n)}#r=async t=>{try{this.#u(await S(t))}catch(t){this.#n("dropzone-error",{code:e.ERROR_CODES.FILE_INPUT_CHANGE_FAILED,error:t})}};#i=()=>{this.disabled||this.#n("dropzone-dragenter")};#a=e=>{if(e.preventDefault(),this.disabled){e.dataTransfer.dropEffect="none";return}e.dataTransfer.dropEffect="copy",this.#e&&(this.#e.classList.add("dropzone--dragover"),this.#e.part.add("dropzone--dragover")),this.#n("dropzone-dragover")};#s=()=>{this.disabled||(this.#e&&(this.#e.classList.remove("dropzone--dragover"),this.#e.part.remove("dropzone--dragover")),this.#n("dropzone-dragleave"))};#l=async t=>{if(!this.disabled){t.preventDefault(),this.#e&&(this.#e.classList.remove("dropzone--dragover"),this.#e.part.remove("dropzone--dragover"));try{this.#u(await S(t))}catch(t){this.#n("dropzone-error",{code:e.ERROR_CODES.DROP_EVENT_PROCESSING_FAILED,error:t})}}};#c=()=>{this.disabled||this.openFileDialog()};#h=e=>{this.disabled||(" "===e.key||"Enter"===e.key)&&this.openFileDialog()};#u(t){if(!Array.isArray(t)||!t.length)return;let o=[],i=[],n=t.length;if(!this.multiple&&n>1)for(let o of t)i.push({file:o,errors:[{code:e.REJECTION_CODES.TOO_MANY_FILES,message:"Too many files selected. Only 1 file is allowed."}]});else if(this.multiple&&n>this.maxFiles)for(let o of t)i.push({file:o,errors:[{code:e.REJECTION_CODES.TOO_MANY_FILES,message:`Too many files selected. Only ${this.maxFiles} ${this.maxFiles>1?"files are":"file is"} allowed.`}]});else for(let n of t){let t=function(e,t=""){if(!t)return!0;let o=[...new Set(t.split(",").map(e=>e.trim()).filter(Boolean))],i=e.type,n=i.replace(/\/.*$/,"");for(let t of o)if("."===t.charAt(0)){if(-1!==e.name.toLowerCase().indexOf(t.toLowerCase(),e.name.length-t.length))return!0}else if(/\/\*$/.test(t)){if(n===t.replace(/\/.*$/,""))return!0}else if(i===t)return!0;return!1}(n,this.accept),r=n.size>this.maxSize,a=n.size<this.minSize;if(!t||r||a){let o=[];t||o.push({code:e.REJECTION_CODES.INVALID_MIME_TYPE,message:`File type "${n.type}" is not accepted.`}),r&&o.push({code:e.REJECTION_CODES.FILE_TOO_LARGE,message:`File size ${n.size} exceeds the maximum size of ${this.maxSize}.`}),a&&o.push({code:e.REJECTION_CODES.FILE_TOO_SMALL,message:`File size ${n.size} is smaller than the minimum size of ${this.minSize}.`}),i.push({file:n,errors:o})}else o.push(n)}this.#n("dropzone-drop",{acceptedFiles:o,rejectedFiles:i}),o.length>0&&this.#n("dropzone-drop-accepted",{acceptedFiles:o}),i.length>0&&this.#n("dropzone-drop-rejected",{rejectedFiles:i}),this.#t&&(this.#t.value=this.#t.defaultValue)}openFileDialog(){if(!(this.disabled||!this.#t)){if("showPicker"in HTMLInputElement.prototype&&"function"==typeof this.#t.showPicker){try{this.#t.showPicker()}catch(t){this.#n("dropzone-error",{code:e.ERROR_CODES.FILE_DIALOG_OPEN_FAILED,error:t})}return}this.#t.click()}}#o(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(t="files-dropzone"){let o=globalThis.customElements;!o||o.get(t)||o.define(t,e)}}).define();var T=`
  :host {
    box-sizing: border-box;
    display: inline-block;
    scroll-margin: 2px;
    cursor: pointer;
  }

  :host(:focus-visible) {
    outline: 2px solid currentColor;
  }

  :host([disabled]) {
    opacity: 0.7;
    cursor: not-allowed;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  .tab {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    width: 100%;
    padding: 0.375rem 0.75rem;
    white-space: nowrap;
  }

  :host([selected]) .label {
    text-decoration: underline 0.125em;
    text-underline-offset: 0.25em;
  }

  .close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.25rem;
    font-size: inherit;
    cursor: pointer;
  }
`,D=document.createElement("template");D.innerHTML=`
  <style>${T}</style>

  <div part="base" class="tab">
    <span part="label" class="label">
      <slot></slot>
    </span>
  </div>
`;var _="Press Delete to close this tab.",R=document.createElement("template");R.innerHTML=`
  <span part="close" class="close">
    <slot name="close-icon">
      <svg part="close-icon" aria-hidden="true" width="0.875em" height="0.875em" viewBox="0 0 16 16" fill="currentColor">
        <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
      </svg>
    </slot>
  </span>
`;var O=class extends HTMLElement{#i=!1;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(D.content.cloneNode(!0))}static get observedAttributes(){return["selected","disabled","closable"]}attributeChangedCallback(e,t,o){"selected"===e&&t!==o&&(this.setAttribute("aria-selected",this.selected.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0")),"disabled"===e&&t!==o&&(this.setAttribute("aria-disabled",this.disabled.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0")),("closable"===e||"disabled"===e)&&t!==o&&this.#a()}connectedCallback(){this.#s("selected"),this.#s("disabled"),this.#s("closable"),this.setAttribute("slot","tab"),this.setAttribute("role","tab"),this.setAttribute("aria-selected",this.selected.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0"),this.#a(),this.addEventListener("keydown",this.#e)}disconnectedCallback(){this.removeEventListener("keydown",this.#e)}get selected(){return this.hasAttribute("selected")}set selected(e){this.toggleAttribute("selected",!!e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get closable(){return this.hasAttribute("closable")}set closable(e){this.toggleAttribute("closable",!!e)}#a(){let e=this.shadowRoot?.querySelector('[part~="close"]')??null;if(this.closable&&!this.disabled){if(this.setAttribute("aria-keyshortcuts","Delete"),this.hasAttribute("aria-description")||(this.setAttribute("aria-description",_),this.#i=!0),!e){let e=R.content.querySelector('[part~="close"]')?.cloneNode(!0);e&&(e.addEventListener("click",this.#c),this.shadowRoot?.querySelector('[part~="base"]')?.appendChild(e))}}else this.removeAttribute("aria-keyshortcuts"),this.#i&&(this.getAttribute("aria-description")===_&&this.removeAttribute("aria-description"),this.#i=!1),e&&(e.removeEventListener("click",this.#c),e.remove())}#c=e=>{e.stopPropagation(),this.#o()};#e=e=>{"Delete"!==e.key||!this.closable||this.disabled||e.target!==this||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),this.#o())};#o(){let e=new CustomEvent("tab-close",{bubbles:!0,composed:!0,detail:{tab:this}});this.dispatchEvent(e)}#s(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}},M=`
  :host {
    box-sizing: border-box;
    display: block;
  }

  :host(:focus-visible) {
    outline: 2px solid currentColor;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }
`,I=document.createElement("template");I.innerHTML=`
  <style>${M}</style>

  <div part="base">
    <slot></slot>
  </div>
`;var z=class extends HTMLElement{#i=!1;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(I.content.cloneNode(!0))}connectedCallback(){this.setAttribute("slot","panel"),this.setAttribute("role","tabpanel"),this.#i||(this.hidden=!0,this.#i=!0)}},F=`
  :host {
    box-sizing: border-box;
    display: block;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  .tab-group {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .tablist {
    display: flex;
    min-width: 0;
    padding: 0.25rem;
    overflow-x: auto;
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    .tablist {
      scroll-behavior: auto;
    }
  }

  .panels {
    padding: 1rem 0;
  }

  /* placement="bottom" */
  :host([placement="bottom"]) .tablist {
    order: 1;
  }

  /* placement="start" and placement="end" */
  :host([placement="start"]) .tab-group,
  :host([placement="end"]) .tab-group {
    flex-direction: row;
  }

  :host([placement="start"]) .tablist,
  :host([placement="end"]) .tablist {
    flex-direction: column;
    align-items: flex-start;
  }

  :host([placement="start"]) .panels,
  :host([placement="end"]) .panels {
    flex: 1;
    padding: 0 1rem;
  }

  /* placement="end" */
  :host([placement="end"]) .tablist {
    order: 1;
  }
`,N=document.createElement("template");N.innerHTML=`
  <style>${F}</style>

  <div part="base" class="tab-group">
    <div part="tablist" class="tablist" role="tablist" tabindex="-1">
      <slot name="tab"></slot>
    </div>

    <div part="panels" class="panels">
      <slot name="panel"></slot>
    </div>
  </div>
`,(class extends HTMLElement{#i=!1;#a=null;#c=null;#e=null;#o=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(N.content.cloneNode(!0)),this.#a=e.querySelector('slot[name="tab"]'),this.#c=e.querySelector('slot[name="panel"]'),this.#e=e.querySelector('[part~="tablist"]')}static get observedAttributes(){return["placement","tablist-label"]}attributeChangedCallback(e,t,o){t!==o&&("placement"===e&&this.#p(),"tablist-label"===e&&(null===o?this.#e?.removeAttribute("aria-label"):this.#e?.setAttribute("aria-label",o)))}get placement(){let e=this.getAttribute("placement");return"top"===e||"bottom"===e||"start"===e||"end"===e?e:"top"}set placement(e){null!=e&&this.setAttribute("placement",e)}get activation(){return"manual"===this.getAttribute("activation")?"manual":"auto"}set activation(e){this.setAttribute("activation",e||"auto")}get noTabCycling(){return this.hasAttribute("no-tab-cycling")}set noTabCycling(e){this.toggleAttribute("no-tab-cycling",!!e)}get tablistLabel(){return this.getAttribute("tablist-label")}set tablistLabel(e){null==e?this.removeAttribute("tablist-label"):this.setAttribute("tablist-label",e)}connectedCallback(){this.#r("placement"),this.#r("activation"),this.#r("noTabCycling"),this.#r("tablistLabel"),this.#a?.addEventListener("slotchange",this.#n),this.#c?.addEventListener("slotchange",this.#n),this.#e?.addEventListener("click",this.#m),this.#e?.addEventListener("keydown",this.#f),this.addEventListener("tab-close",this.#g),this.#b(),this.#p()}disconnectedCallback(){this.#a?.removeEventListener("slotchange",this.#n),this.#c?.removeEventListener("slotchange",this.#n),this.#e?.removeEventListener("click",this.#m),this.#e?.removeEventListener("keydown",this.#f),this.removeEventListener("tab-close",this.#g)}#s(){return CSS.supports("selector(:dir(rtl))")?this.matches(":dir(rtl)")?"rtl":"ltr":"rtl"===getComputedStyle(this).direction?"rtl":"ltr"}#b(){this.hidden=0===this.#t().length}#v(){let e=this.#t();this.#b(),e.forEach(e=>{let t=e.nextElementSibling;if(!(t instanceof z)){e.ariaControlsElements=[];return}e.ariaControlsElements=[t],t.ariaLabelledByElements=[e]})}#y(){return Array.from(this.children).filter(e=>e instanceof z)}#t(){return Array.from(this.children).filter(e=>e instanceof O)}#w(e){if(!(e instanceof O)||e.parentElement!==this)return null;let t=e.nextElementSibling;return t instanceof z?t:null}#E(){return this.#t().find(e=>!e.disabled)||null}#x(){let e=this.#t();for(let t=e.length-1;t>=0;t--)if(!e[t].disabled)return e[t];return null}#h(){let e=this.#t(),t=this.#u(),o=-1===t?e.length:t;for(let t=1;t<=e.length;t++){let i=o-t;if(this.noTabCycling&&i<0)break;let n=e[(i+e.length)%e.length];if(!n.disabled)return n}return null}#d(){let e=this.#t(),t=this.#u();for(let o=1;o<=e.length;o++){let i=t+o;if(this.noTabCycling&&i>=e.length)break;let n=e[i%e.length];if(!n.disabled)return n}return null}#u(){let e=this.#t();return"manual"===this.activation?e.findIndex(e=>e.matches(":focus")):e.findIndex(e=>e.selected)}#S(){let e=this.#t(),t=this.#y();e.forEach(e=>e.selected=!1),t.forEach(e=>e.hidden=!0)}#p(){let e="start"===this.placement||"end"===this.placement;this.#e?.setAttribute("aria-orientation",e?"vertical":"horizontal")}#C(e){this.#S(),e&&(e.selected=!0);let t=this.#w(e);t&&(t.hidden=!1),this.#o=e}#l(e,{focus:t=!0}={}){t&&e.focus({preventScroll:!0}),requestAnimationFrame(()=>{e.scrollIntoView({inline:"nearest",block:"nearest"})})}#n=e=>{this.#v();let t=this.#t(),o=t.find(e=>e.selected&&!e.disabled)??t.find(e=>!e.disabled)??null,i=this.#o;this.#C(o),this.#i&&this.#A(o,i),"tab"===e.currentTarget.name&&(this.#i=!0)};#f=e=>{let t;if(!(e.target instanceof O)||e.target.parentElement!==this||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if("Enter"===e.key||" "===e.key){this.selectTab(e.target),e.preventDefault();return}let o=this.placement,i="top"===o||"bottom"===o?"horizontal":"vertical";if(("horizontal"!==i||"ArrowUp"!==e.key&&"ArrowDown"!==e.key)&&("vertical"!==i||"ArrowLeft"!==e.key&&"ArrowRight"!==e.key)){switch(e.key){case"ArrowLeft":t="ltr"===this.#s()?this.#h():this.#d();break;case"ArrowRight":t="ltr"===this.#s()?this.#d():this.#h();break;case"ArrowUp":t=this.#h();break;case"ArrowDown":t=this.#d();break;case"Home":t=this.#E();break;case"End":t=this.#x();break;default:return}t&&("manual"===this.activation?this.#l(t):this.selectTab(t)),e.preventDefault()}};#m=e=>{let t=e.composedPath().find(e=>e instanceof O);t?.parentElement===this&&this.selectTab(t)};#g=e=>{let{tab:t}=e.detail;if(!(t instanceof O)||t.parentElement!==this)return;let o=t===this.#o,i=t.matches(":focus"),n=this.#w(t),r=this.#t(),a=r.indexOf(t),s=r.slice(a+1).find(e=>!e.disabled),l=r.slice(0,a).reverse().find(e=>!e.disabled),d=s??l??null;t.remove(),n?.remove(),d&&(o?this.selectTab(d):i&&this.#l(d))};#A(e,t){if(e===t)return;let o=new CustomEvent("tab-change",{bubbles:!0,composed:!0,detail:{currentTab:e,previousTab:t}});this.dispatchEvent(o)}#r(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}selectTab(e,t={}){if(!e||e.disabled||e.selected||!this.#t().includes(e))return;let o=this.#o;this.#C(e),this.#l(e,t),this.#A(e,o)}selectTabByIndex(e,t){let o=this.#t()[e];o&&this.selectTab(o,t)}static define(e={}){let{prefix:t="",registry:o=globalThis.customElements}=e,i=(e,i)=>{let n=`${t?`${t}-`:""}${e}`;o.get(n)||o.define(n,i)};i("tab-trigger",O),i("tab-panel",z),i("tab-group",this)}}).define();var B=["top-start","top-center","top-end","center-start","center","center-end","bottom-start","bottom-center","bottom-end"],P=`
  :host {
    --modal-width: 32rem;
    --modal-height: fit-content;
    --modal-border-color: initial;
    --modal-border-style: solid;
    --modal-border-width: initial;
    --modal-border-radius: 0;
    --modal-box-shadow: none;
    --modal-background-color: canvas;
    --modal-color: canvastext;

    --modal-header-spacing: 1rem;
    --modal-footer-spacing: 1rem;
    --modal-header-background-color: transparent;
    --modal-header-color: initial;

    --modal-body-spacing: 1rem;
    --modal-body-background-color: transparent;
    --modal-body-color: initial;
    --modal-footer-background-color: transparent;
    --modal-footer-color: initial;

    --modal-close-padding: 0.4375rem;
    --modal-close-border: none;
    --modal-close-border-radius: 0;
    --modal-close-background-color: transparent;
    --modal-close-color: inherit;
    --modal-close-font-size: 1rem;

    --modal-backdrop-background: rgba(0, 0, 0, 0.5);
    --modal-backdrop-filter: none;

    display: contents;
    box-sizing: border-box;
  }

  :host *,
  :host *:after,
  :host *:before {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* Dialog */
  .dialog {
    --dialog-placement-margin: calc((2em + 6px) / 2);

    width: var(--modal-width);
    height: var(--modal-height);
    padding: 0;
    border-color: var(--modal-border-color);
    border-style: var(--modal-border-style);
    border-width: var(--modal-border-width);
    border-radius: var(--modal-border-radius);
    box-shadow: var(--modal-box-shadow);
    background-color: var(--modal-background-color);
    color: var(--modal-color);
  }

  .dialog[open] {
    display: flex;
  }

  :host([fullscreen]) .dialog {
    max-width: 100%;
    max-height: 100%;
    width: 100%;
    height: 100%;
  }

  .dialog::backdrop {
    background: var(--modal-backdrop-background, rgba(0, 0, 0, 0.5));
    backdrop-filter: var(--modal-backdrop-filter, none);
    opacity: 0;
  }

  .dialog[open]::backdrop {
    opacity: 1;
  }

  /* Dialog placement */
  :host(:not([fullscreen])) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="top-start"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-center"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-end"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center-start"]) .dialog {
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center"]) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="center-end"]) .dialog {
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-start"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-center"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-end"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  /* Dialog animations */
  @media (prefers-reduced-motion: no-preference) {
    .dialog:not(.dialog--no-animations),
    .dialog:not(.dialog--no-animations)::backdrop {
      transition-duration: 0.3s;
      transition-behavior: allow-discrete;
    }

    .dialog:not(.dialog--no-animations) {
      transition-property: transform, opacity, display, overlay;
    }

    .dialog:not(.dialog--no-animations)::backdrop {
      transition-property: opacity, display, overlay;
    }

    /* 1. IS-OPEN STATE */
    .dialog[open]:not(.dialog--no-animations) {
      transform: scale(1);
      opacity: 1;
    }

    /* 2. EXIT STATE */
    .dialog:not(.dialog--no-animations) {
      transform: scale(0.95);
      opacity: 0;
    }

    /* 0. BEFORE-OPEN STATE */
    @starting-style {
      .dialog[open]:not(.dialog--no-animations) {
        transform: scale(0.95);
        opacity: 0;
      }

      .dialog[open]:not(.dialog--no-animations)::backdrop {
        opacity: 0;
      }
    }
  }

  /* Dialog panel, header, body, footer */
  .dialog__panel {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--modal-header-spacing);
    column-gap: 0.5rem;
    background-color: var(--modal-header-background-color);
    color: var(--modal-header-color);
  }

  :host([no-close-button]) .dialog__header {
    column-gap: 0;
  }

  .dialog__title {
    display: block;
    flex: 1 1 auto;
    padding: 0;
    margin: 0;
  }

  .dialog__body {
    display: block;
    flex: 1 1 auto;
    padding: var(--modal-body-spacing);
    overflow: auto;
    background-color: var(--modal-body-background-color);
    color: var(--modal-body-color);
  }

  .dialog__footer {
    flex: 0 0 auto;
    text-align: end;
    padding: var(--modal-footer-spacing);
    background-color: var(--modal-footer-background-color);
    color: var(--modal-footer-color);
  }

  .dialog__close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--modal-close-padding);
    border: var(--modal-close-border);
    border-radius: var(--modal-close-border-radius);
    background-color: var(--modal-close-background-color);
    color: var(--modal-close-color);
    font-size: var(--modal-close-font-size);
  }

  .dialog__close:not(:disabled) {
    cursor: pointer;
  }

  .dialog__close:disabled {
    cursor: not-allowed;
  }

  /*
   * Dialog scroll containment
   * https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog
   */
  :host(:not([no-scroll-containment])) .dialog,
  :host(:not([no-scroll-containment])) .dialog__body {
    overscroll-behavior: contain;
  }

  :host(:not([no-scroll-containment])) .dialog::backdrop {
    overflow: hidden;
    overscroll-behavior: contain;
  }
`,j=document.createElement("template");j.innerHTML=`
  <style>${P}</style>

  <dialog part="base" class="dialog" closedby="any" aria-labelledby="title">
    <div part="panel" class="dialog__panel">
      <header part="header" class="dialog__header">
        <slot name="title" part="title" class="dialog__title" id="title"></slot>

        <form method="dialog">
          <button type="submit" part="close" class="dialog__close" aria-label="Close">
            <slot name="close">
              <svg part="close-icon" xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
              </svg>
            </slot>
          </button>
        </form>
      </header>

      <slot part="body" class="dialog__body"></slot>

      <footer part="footer" class="dialog__footer" hidden>
        <slot name="footer"></slot>
      </footer>
    </div>
  </dialog>
`,(class e extends HTMLElement{static CLOSE_REQUEST_REASONS={CLOSE_BUTTON:"close-button",INVOKER:"invoker",NATIVE:"native",PROGRAMMATIC:"programmatic"};#n=null;#a=null;#s=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(j.content.cloneNode(!0)),this.#n=e.querySelector("dialog"),this.#a=e.querySelector('form[method="dialog"]'),this.#s=e.querySelector('slot[name="footer"]')}static get observedAttributes(){return["open","no-header","no-animations","no-close-button","close-label","closed-by"]}attributeChangedCallback(e,t,o){if(null!==this.#n){if("open"===e&&t!==o&&(this.open?(this.#n.classList.toggle("dialog--no-animations",this.noAnimations),this.#n.showModal(),this.#t("modal-open")):this.#n.close()),"closed-by"===e&&t!==o&&this.#n.setAttribute("closedby",this.closedBy),"no-header"===e&&t!==o){let e=this.#n.querySelector(".dialog__header");null!==e&&(e.hidden=this.noHeader)}if("no-animations"===e&&t!==o&&this.#n.classList.toggle("dialog--no-animations",this.noAnimations),"no-close-button"===e&&t!==o){let e=this.#n.querySelector(".dialog__close");null!==e&&(e.hidden=this.noCloseButton)}"close-label"===e&&t!==o&&this.#h()}}connectedCallback(){this.#e("open"),this.#e("closedBy"),this.#e("noHeader"),this.#e("noAnimations"),this.#e("noCloseButton"),this.#e("fullscreen"),this.#e("noScrollContainment"),this.#e("placement"),this.#e("closeLabel"),this.#n?.addEventListener("close",this.#c),this.#n?.addEventListener("cancel",this.#o),this.#a?.addEventListener("submit",this.#r),this.#s?.addEventListener("slotchange",this.#l),this.addEventListener("command",this.#i)}disconnectedCallback(){this.#n?.removeEventListener("close",this.#c),this.#n?.removeEventListener("cancel",this.#o),this.#a?.removeEventListener("submit",this.#r),this.#s?.removeEventListener("slotchange",this.#l),this.removeEventListener("command",this.#i)}get open(){return this.hasAttribute("open")}set open(e){this.toggleAttribute("open",!!e)}get closedBy(){let e=this.getAttribute("closed-by");return"any"===e||"closerequest"===e||"none"===e?e:"any"}set closedBy(e){null==e?this.removeAttribute("closed-by"):this.setAttribute("closed-by",e)}get noHeader(){return this.hasAttribute("no-header")}set noHeader(e){this.toggleAttribute("no-header",!!e)}get noAnimations(){return this.hasAttribute("no-animations")}set noAnimations(e){this.toggleAttribute("no-animations",!!e)}get noCloseButton(){return this.hasAttribute("no-close-button")}set noCloseButton(e){this.toggleAttribute("no-close-button",!!e)}get fullscreen(){return this.hasAttribute("fullscreen")}set fullscreen(e){this.toggleAttribute("fullscreen",!!e)}get noScrollContainment(){return this.hasAttribute("no-scroll-containment")}set noScrollContainment(e){this.toggleAttribute("no-scroll-containment",!!e)}get placement(){let e=this.getAttribute("placement");return B.find(t=>t===e)??"center"}set placement(e){this.setAttribute("placement",null!=e?e.toString():e)}get closeLabel(){return this.getAttribute("close-label")||"Close"}set closeLabel(e){this.setAttribute("close-label",null!=e?e.toString():e)}#h(){let e=this.#n?.querySelector(".dialog__close");e&&e.setAttribute("aria-label",this.closeLabel)}#c=()=>{!this.#n||this.#n.open||(this.open=!1,this.#t("modal-close"))};#o=t=>{this.#t("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.NATIVE},{cancelable:!0})||t.preventDefault()};#r=t=>{this.#t("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.CLOSE_BUTTON},{cancelable:!0})||t.preventDefault()};#i=t=>{if("--modal-open"===t.command)return void this.show();"--modal-close"===t.command&&this.open&&this.#t("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.INVOKER},{cancelable:!0})&&this.hide()};#l=()=>{let e=this.#n?.querySelector(".dialog__footer")||null;e&&(e.hidden=!this.#s?.assignedElements().length)};#t(e,t,{cancelable:o=!1}={}){let i={bubbles:!0,composed:!0,cancelable:o},n=void 0===t?new Event(e,i):new CustomEvent(e,{...i,detail:t});return this.dispatchEvent(n)}#e(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}show(){this.open||(this.open=!0)}hide(){this.open&&(this.open=!1)}requestClose(){this.open&&this.#t("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.PROGRAMMATIC},{cancelable:!0})&&this.hide()}static define(e={}){let{prefix:t="",registry:o=globalThis.customElements}=e;if(!o)return;let i=t?`${t}-modal-element`:"modal-element";o.get(i)||o.define(i,this)}}).define(),function(){if("undefined"!=typeof document&&!("adoptedStyleSheets"in document)){var e="ShadyCSS"in window&&!ShadyCSS.nativeShadow,t=document.implementation.createHTMLDocument(""),o=new WeakMap,i="object"==typeof DOMException?Error:DOMException,n=Object.defineProperty,r=Array.prototype.forEach,a=/@import.+?;?$/gm,s=CSSStyleSheet.prototype;s.replace=function(){return Promise.reject(new i("Can't call replace on non-constructed CSSStyleSheets."))},s.replaceSync=function(){throw new i("Failed to execute 'replaceSync' on 'CSSStyleSheet': Can't call replaceSync on non-constructed CSSStyleSheets.")};var l=new WeakMap,d=new WeakMap,c=new WeakMap,h=new WeakMap,u=L.prototype;u.replace=function(e){try{return this.replaceSync(e),Promise.resolve(this)}catch(e){return Promise.reject(e)}},u.replaceSync=function(e){if(k(this),"string"==typeof e){var t,o,i=this;l.get(i).textContent=((o=(t=e).replace(a,""))!==t&&console.warn("@import rules are not allowed here. See https://github.com/WICG/construct-stylesheets/issues/119#issuecomment-588352418"),o.trim()),h.set(i,[]),d.get(i).forEach(function(e){e.isConnected()&&A(i,C(i,e))})}},n(u,"cssRules",{configurable:!0,enumerable:!0,get:function(){return k(this),l.get(this).sheet.cssRules}}),n(u,"media",{configurable:!0,enumerable:!0,get:function(){return k(this),l.get(this).sheet.media}}),["addRule","deleteRule","insertRule","removeRule"].forEach(function(e){u[e]=function(){var t=this;k(t);var o=arguments;h.get(t).push({method:e,args:o}),d.get(t).forEach(function(i){if(i.isConnected()){var n=C(t,i).sheet;n[e].apply(n,o)}});var i=l.get(t).sheet;return i[e].apply(i,o)}}),n(L,Symbol.hasInstance,{configurable:!0,value:x});var p={childList:!0,subtree:!0},m=new WeakMap,f=new WeakMap,g=new WeakMap,b=new WeakMap;if(M.prototype={isConnected:function(){var e,t=f.get(this);return t instanceof Document?"loading"!==t.readyState:"isConnected"in(e=t.host)?e.isConnected:document.contains(e)},connect:function(){var e=R(this);b.get(this).observe(e,p),g.get(this).length>0&&O(this),_(e,function(e){T(e).connect()})},disconnect:function(){b.get(this).disconnect()},update:function(e){var t,o,i,n=this,r=f.get(n)===document?"Document":"ShadowRoot";if(!Array.isArray(e))throw TypeError("Failed to set the 'adoptedStyleSheets' property on "+r+": Iterator getter is not callable.");if(!e.every(x))throw TypeError("Failed to set the 'adoptedStyleSheets' property on "+r+": Failed to convert value to 'CSSStyleSheet'");if(e.some(S))throw TypeError("Failed to set the 'adoptedStyleSheets' property on "+r+": Can't adopt non-constructed stylesheets");n.sheets=e;var a=g.get(n),s=(t=e).filter(function(e,o){return t.indexOf(e)===o});(o=a,i=s,o.filter(function(e){return -1===i.indexOf(e)})).forEach(function(e){var t,o,i;(t=C(e,n)).parentNode.removeChild(t),o=e,i=n,c.get(o).delete(i),d.set(o,d.get(o).filter(function(e){return e!==i}))}),g.set(n,s),n.isConnected()&&s.length>0&&O(n)}},window.CSSStyleSheet=L,D(Document),"ShadowRoot"in window){D(ShadowRoot);var v=Element.prototype,y=v.attachShadow;v.attachShadow=function(e){var t=y.call(this,e);return"closed"===e.mode&&o.set(this,t),t}}var w=T(document);w.isConnected()?w.connect():document.addEventListener("DOMContentLoaded",w.connect.bind(w))}function E(e){return e.shadowRoot||o.get(e)}function x(e){return"object"==typeof e&&(u.isPrototypeOf(e)||s.isPrototypeOf(e))}function S(e){return"object"==typeof e&&s.isPrototypeOf(e)}function C(e,t){return c.get(e).get(t)}function A(e,t){requestAnimationFrame(function(){t.textContent=l.get(e).textContent,h.get(e).forEach(function(e){return t.sheet[e.method].apply(t.sheet,e.args)})})}function k(e){if(!l.has(e))throw TypeError("Illegal invocation")}function L(){var e=document.createElement("style");t.body.appendChild(e),l.set(this,e),d.set(this,[]),c.set(this,new WeakMap),h.set(this,[])}function T(e){var t=m.get(e);return t||(t=new M(e),m.set(e,t)),t}function D(e){n(e.prototype,"adoptedStyleSheets",{configurable:!0,enumerable:!0,get:function(){return T(this).sheets},set:function(e){T(this).update(e)}})}function _(e,t){for(var o=document.createNodeIterator(e,NodeFilter.SHOW_ELEMENT,function(e){return E(e)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT},null,!1),i=void 0;i=o.nextNode();)t(E(i))}function R(e){var t=f.get(e);return t instanceof Document?t.body:t}function O(e){var t=document.createDocumentFragment(),o=g.get(e),i=b.get(e),n=R(e);i.disconnect(),o.forEach(function(o){var i;t.appendChild(C(o,e)||(i=document.createElement("style"),c.get(o).set(e,i),d.get(o).push(e),i))}),n.insertBefore(t,null),i.observe(n,p),o.forEach(function(t){A(t,C(t,e))})}function M(t){var o=this;o.sheets=[],f.set(o,t),g.set(o,[]),b.set(o,new MutationObserver(function(t,i){if(!document)return void i.disconnect();t.forEach(function(t){e||r.call(t.addedNodes,function(e){e instanceof Element&&_(e,function(e){T(e).connect()})}),r.call(t.removedNodes,function(t){t instanceof Element&&(t instanceof HTMLStyleElement&&g.get(o).some(function(e){return C(e,o)})&&O(o),e||_(t,function(e){T(e).disconnect()}))})})}))}}();var H={};H=t("fWGb9");const q=[H,t("3ME5X")],V=[];for(let e=0;e<q.length;e+=1)V.push(new CSSStyleSheet);function U(e){return new Promise(function(t,o){e.oncomplete=e.onsuccess=function(){return t(e.result)},e.onabort=e.onerror=function(){return o(e.error)}})}function $(){var e,t,o;return e$||(e="keyval",o=function(){if(t)return t;var o=indexedDB.open("keyval-store");return o.onupgradeneeded=function(){return o.result.createObjectStore(e)},(t=U(o)).then(function(e){e.onclose=function(){return t=void 0}},function(){}),t},e$=function(t,i){return o().then(function(o){return i(o.transaction(e,t).objectStore(e))})}),e$}!async function(){let e=await Promise.all(q.map(async e=>(await fetch(e)).text()));for(let t=0;t<e.length;t+=1)await V[t].replace(e[t]);document.body.style.visibility="visible"}();const Y="rss-reader/feeds",X=async e=>{try{return{value:await function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:$();return t("readonly",function(t){return U(t.get(e))})}(e),error:void 0}}catch(e){return{value:void 0,error:e}}},W=async(e,t)=>{try{return await function(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:$();return o("readwrite",function(o){return o.put(t,e),U(o.transaction)})}(e,t),{error:void 0}}catch(e){return{error:e}}},G=async()=>X(Y),K=async(e,t=!0)=>{if(!Array.isArray(e))return;let{error:o}=await W(Y,e);return!o&&t&&document.dispatchEvent(new CustomEvent("feeds-updated",{bubbles:!0,detail:{action:"set",feeds:e}})),{error:o}},J=async(e,t=!0)=>{let{value:o=[]}=await G(),i=o.find(t=>t.url===e.url),n="";i?(i.url=e.url,i.title=e.title,n="update"):(o.push(e),n="create");let{error:r}=await W(Y,o);return!r&&t&&document.dispatchEvent(new CustomEvent("feeds-updated",{bubbles:!0,detail:{action:n,feed:e}})),{error:r}},Z=async(e,t=!0)=>{let{value:o=[]}=await G(),i=o.filter(t=>t.url!==e),{error:n}=await W(Y,i);return!n&&t&&(0===i.length&&await function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:$();return t("readwrite",function(t){return t.delete(e),U(t.transaction)})}(Y),document.dispatchEvent(new CustomEvent("feeds-updated",{bubbles:!0,detail:{action:"delete",feed:{url:e}}}))),{error:n}},Q=e=>{try{return new URL(e),!0}catch{return!1}},ee=`
  :host {
    --input-height: 2.625rem;
    display: block;
  }
`,et=document.createElement("template");et.innerHTML=`
  <style>${ee}</style>

  <form name="addFeedForm" autocomplete="off" class="d-flex">
    <div class="form-group" style="flex: 1;">
      <label for="feedUrl" class="visually-hidden">Enter a feed URL in XML format</label>
      <input id="feedUrl" type="url" name="feed-url" class="form-control" style="height: var(--input-height);" placeholder="Enter a feed URL in XML format" autocapitalize="off" autocorrect="off" required>
    </div>
    <div class="ms-2">
      <input type="submit" value="Add feed" class="btn btn-primary" style="height: var(--input-height);">
    </div>
  </form>
`;class eo extends HTMLElement{#k=null;constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(et.content.cloneNode(!0))),this.shadowRoot.adoptedStyleSheets=V,this.#k=this.shadowRoot.querySelector('form[name="addFeedForm"]')}connectedCallback(){this.#k.addEventListener("submit",this.#L)}disconnectedCallback(){this.#k.addEventListener("submit",this.#L)}async #L(e){e.preventDefault();let t=e.target["feed-url"],o=t.value.trim(),{value:i=[]}=await G(),n=!!i.find(e=>e.url===o),r=Q(o);!n&&r&&await J({url:o,title:""}),t.value=""}}function ei(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),o.push.apply(o,i)}return o}function en(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?ei(Object(o),!0).forEach(function(t){var i,n,r;i=e,n=t,r=o[t],n in i?Object.defineProperty(i,n,{value:r,enumerable:!0,configurable:!0,writable:!0}):i[n]=r}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):ei(Object(o)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))})}return e}function er(e){return(er="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function ea(){return(ea=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e}).apply(this,arguments)}function es(e){if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(e)}window.customElements.get("add-feed")||window.customElements.define("add-feed",eo);var el=es(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),ed=es(/Edge/i),ec=es(/firefox/i),eh=es(/safari/i)&&!es(/chrome/i)&&!es(/android/i),eu=es(/iP(ad|od|hone)/i),ep=es(/chrome/i)&&es(/android/i),em={capture:!1,passive:!1};function ef(e,t,o){e.addEventListener(t,o,!el&&em)}function eg(e,t,o){e.removeEventListener(t,o,!el&&em)}function eb(e,t){if(t){if(">"===t[0]&&(t=t.substring(1)),e)try{if(e.matches)return e.matches(t);if(e.msMatchesSelector)return e.msMatchesSelector(t);if(e.webkitMatchesSelector)return e.webkitMatchesSelector(t)}catch(e){}return!1}}function ev(e){return e.host&&e!==document&&e.host.nodeType?e.host:e.parentNode}function ey(e,t,o,i){if(e){o=o||document;do{if(null!=t&&(">"===t[0]?e.parentNode===o&&eb(e,t):eb(e,t))||i&&e===o)return e;if(e===o)break}while(e=ev(e))}return null}var ew=/\s+/g;function eE(e,t,o){if(e&&t)if(e.classList)e.classList[o?"add":"remove"](t);else{var i=(" "+e.className+" ").replace(ew," ").replace(" "+t+" "," ");e.className=(i+(o?" "+t:"")).replace(ew," ")}}function ex(e,t,o){var i=e&&e.style;if(i)if(void 0===o)return document.defaultView&&document.defaultView.getComputedStyle?o=document.defaultView.getComputedStyle(e,""):e.currentStyle&&(o=e.currentStyle),void 0===t?o:o[t];else t in i||-1!==t.indexOf("webkit")||(t="-webkit-"+t),i[t]=o+("string"==typeof o?"":"px")}function eS(e,t){var o="";if("string"==typeof e)o=e;else do{var i=ex(e,"transform");i&&"none"!==i&&(o=i+" "+o)}while(!t&&(e=e.parentNode))var n=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return n&&new n(o)}function eC(e,t,o){if(e){var i=e.getElementsByTagName(t),n=0,r=i.length;if(o)for(;n<r;n++)o(i[n],n);return i}return[]}function eA(){var e=document.scrollingElement;return e||document.documentElement}function ek(e,t,o,i,n){if(e.getBoundingClientRect||e===window){if(e!==window&&e.parentNode&&e!==eA()?(a=(r=e.getBoundingClientRect()).top,s=r.left,l=r.bottom,d=r.right,c=r.height,h=r.width):(a=0,s=0,l=window.innerHeight,d=window.innerWidth,c=window.innerHeight,h=window.innerWidth),(t||o)&&e!==window&&(n=n||e.parentNode,!el))do if(n&&n.getBoundingClientRect&&("none"!==ex(n,"transform")||o&&"static"!==ex(n,"position"))){var r,a,s,l,d,c,h,u=n.getBoundingClientRect();a-=u.top+parseInt(ex(n,"border-top-width")),s-=u.left+parseInt(ex(n,"border-left-width")),l=a+r.height,d=s+r.width;break}while(n=n.parentNode)if(i&&e!==window){var p=eS(n||e),m=p&&p.a,f=p&&p.d;p&&(a/=f,s/=m,h/=m,c/=f,l=a+c,d=s+h)}return{top:a,left:s,bottom:l,right:d,width:h,height:c}}}function eL(e,t,o){for(var i=eO(e,!0),n=ek(e)[t];i;){var r=ek(i)[o];if(!("top"===o||"left"===o?n>=r:n<=r))return i;if(i===eA())break;i=eO(i,!1)}return!1}function eT(e,t,o,i){for(var n=0,r=0,a=e.children;r<a.length;){if("none"!==a[r].style.display&&a[r]!==tT.ghost&&(i||a[r]!==tT.dragged)&&ey(a[r],o.draggable,e,!1)){if(n===t)return a[r];n++}r++}return null}function eD(e,t){for(var o=e.lastElementChild;o&&(o===tT.ghost||"none"===ex(o,"display")||t&&!eb(o,t));)o=o.previousElementSibling;return o||null}function e_(e,t){var o=0;if(!e||!e.parentNode)return -1;for(;e=e.previousElementSibling;)"TEMPLATE"!==e.nodeName.toUpperCase()&&e!==tT.clone&&(!t||eb(e,t))&&o++;return o}function eR(e){var t=0,o=0,i=eA();if(e)do{var n=eS(e),r=n.a,a=n.d;t+=e.scrollLeft*r,o+=e.scrollTop*a}while(e!==i&&(e=e.parentNode))return[t,o]}function eO(e,t){if(!e||!e.getBoundingClientRect)return eA();var o=e,i=!1;do if(o.clientWidth<o.scrollWidth||o.clientHeight<o.scrollHeight){var n=ex(o);if(o.clientWidth<o.scrollWidth&&("auto"==n.overflowX||"scroll"==n.overflowX)||o.clientHeight<o.scrollHeight&&("auto"==n.overflowY||"scroll"==n.overflowY)){if(!o.getBoundingClientRect||o===document.body)return eA();if(i||t)return o;i=!0}}while(o=o.parentNode)return eA()}function eM(e,t){return Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.height)===Math.round(t.height)&&Math.round(e.width)===Math.round(t.width)}function eI(e,t){return function(){if(!eY){var o=arguments;1===o.length?e.call(this,o[0]):e.apply(this,o),eY=setTimeout(function(){eY=void 0},t)}}}function ez(e,t,o){e.scrollLeft+=t,e.scrollTop+=o}function eF(e){var t=window.Polymer,o=window.jQuery||window.Zepto;return t&&t.dom?t.dom(e).cloneNode(!0):o?o(e).clone(!0)[0]:e.cloneNode(!0)}function eN(e,t,o){var i={};return Array.from(e.children).forEach(function(n){if(ey(n,t.draggable,e,!1)&&!n.animated&&n!==o){var r,a,s,l,d=ek(n);i.left=Math.min(null!=(r=i.left)?r:1/0,d.left),i.top=Math.min(null!=(a=i.top)?a:1/0,d.top),i.right=Math.max(null!=(s=i.right)?s:-1/0,d.right),i.bottom=Math.max(null!=(l=i.bottom)?l:-1/0,d.bottom)}}),i.width=i.right-i.left,i.height=i.bottom-i.top,i.x=i.left,i.y=i.top,i}var eB="Sortable"+new Date().getTime(),eP=[],ej={initializeByDefault:!0},eH={mount:function(e){for(var t in ej)!ej.hasOwnProperty(t)||t in e||(e[t]=ej[t]);eP.forEach(function(t){if(t.pluginName===e.pluginName)throw"Sortable: Cannot mount plugin ".concat(e.pluginName," more than once")}),eP.push(e)},pluginEvent:function(e,t,o){var i=this;this.eventCanceled=!1,o.cancel=function(){i.eventCanceled=!0};var n=e+"Global";eP.forEach(function(i){t[i.pluginName]&&(t[i.pluginName][n]&&t[i.pluginName][n](en({sortable:t},o)),t.options[i.pluginName]&&t[i.pluginName][e]&&t[i.pluginName][e](en({sortable:t},o)))})},initializePlugins:function(e,t,o,i){for(var n in eP.forEach(function(i){var n=i.pluginName;if(e.options[n]||i.initializeByDefault){var r=new i(e,t,e.options);r.sortable=e,r.options=e.options,e[n]=r,ea(o,r.defaults)}}),e.options)if(e.options.hasOwnProperty(n)){var r=this.modifyOption(e,n,e.options[n]);void 0!==r&&(e.options[n]=r)}},getEventProperties:function(e,t){var o={};return eP.forEach(function(i){"function"==typeof i.eventProperties&&ea(o,i.eventProperties.call(t[i.pluginName],e))}),o},modifyOption:function(e,t,o){var i;return eP.forEach(function(n){e[n.pluginName]&&n.optionListeners&&"function"==typeof n.optionListeners[t]&&(i=n.optionListeners[t].call(e[n.pluginName],o))}),i}},eq=["evt"],eV=function(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=o.evt,n=function(e,t){if(null==e)return{};var o,i,n=function(e,t){if(null==e)return{};var o,i,n={},r=Object.keys(e);for(i=0;i<r.length;i++)o=r[i],t.indexOf(o)>=0||(n[o]=e[o]);return n}(e,t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(i=0;i<r.length;i++)o=r[i],!(t.indexOf(o)>=0)&&Object.prototype.propertyIsEnumerable.call(e,o)&&(n[o]=e[o])}return n}(o,eq);eH.pluginEvent.bind(tT)(e,t,en({dragEl:eX,parentEl:eW,ghostEl:eG,rootEl:eK,nextEl:eJ,lastDownEl:eZ,cloneEl:eQ,cloneHidden:e0,dragStarted:ti,putSortable:e8,activeSortable:tT.active,originalEvent:i,oldIndex:e1,oldDraggableIndex:e2,newIndex:e5,newDraggableIndex:e3,hideGhostForTarget:tC,unhideGhostForTarget:tA,cloneNowHidden:function(){e0=!0},cloneNowShown:function(){e0=!1},dispatchSortableEvent:function(e){eU({sortable:t,name:e,originalEvent:i})}},n))};function eU(e){!function(e){var t=e.sortable,o=e.rootEl,i=e.name,n=e.targetEl,r=e.cloneEl,a=e.toEl,s=e.fromEl,l=e.oldIndex,d=e.newIndex,c=e.oldDraggableIndex,h=e.newDraggableIndex,u=e.originalEvent,p=e.putSortable,m=e.extraEventProperties;if(t=t||o&&o[eB]){var f,g=t.options,b="on"+i.charAt(0).toUpperCase()+i.substr(1);!window.CustomEvent||el||ed?(f=document.createEvent("Event")).initEvent(i,!0,!0):f=new CustomEvent(i,{bubbles:!0,cancelable:!0}),f.to=a||o,f.from=s||o,f.item=n||o,f.clone=r,f.oldIndex=l,f.newIndex=d,f.oldDraggableIndex=c,f.newDraggableIndex=h,f.originalEvent=u,f.pullMode=p?p.lastPutMode:void 0;var v=en(en({},m),eH.getEventProperties(i,t));for(var y in v)f[y]=v[y];o&&o.dispatchEvent(f),g[b]&&g[b].call(t,f)}}(en({putSortable:e8,cloneEl:eQ,targetEl:eX,rootEl:eK,oldIndex:e1,oldDraggableIndex:e2,newIndex:e5,newDraggableIndex:e3},e))}var e$,eY,eX,eW,eG,eK,eJ,eZ,eQ,e0,e1,e5,e2,e3,e4,e8,e6,e7,e9,te,tt,to,ti,tn,tr,ta,ts,tl=!1,td=!1,tc=[],th=!1,tu=!1,tp=[],tm=!1,tf=[],tg="undefined"!=typeof document,tb=ed||el?"cssFloat":"float",tv=tg&&!ep&&!eu&&"draggable"in document.createElement("div"),ty=function(){if(tg){if(el)return!1;var e=document.createElement("x");return e.style.cssText="pointer-events:auto","auto"===e.style.pointerEvents}}(),tw=function(e,t){var o=ex(e),i=parseInt(o.width)-parseInt(o.paddingLeft)-parseInt(o.paddingRight)-parseInt(o.borderLeftWidth)-parseInt(o.borderRightWidth),n=eT(e,0,t),r=eT(e,1,t),a=n&&ex(n),s=r&&ex(r),l=a&&parseInt(a.marginLeft)+parseInt(a.marginRight)+ek(n).width,d=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+ek(r).width;if("flex"===o.display)return"column"===o.flexDirection||"column-reverse"===o.flexDirection?"vertical":"horizontal";if("grid"===o.display)return o.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(n&&a.float&&"none"!==a.float){var c="left"===a.float?"left":"right";return r&&("both"===s.clear||s.clear===c)?"vertical":"horizontal"}return n&&("block"===a.display||"flex"===a.display||"table"===a.display||"grid"===a.display||l>=i&&"none"===o[tb]||r&&"none"===o[tb]&&l+d>i)?"vertical":"horizontal"},tE=function(e,t,o){var i=o?e.left:e.top,n=o?e.right:e.bottom,r=o?e.width:e.height,a=o?t.left:t.top,s=o?t.right:t.bottom,l=o?t.width:t.height;return i===a||n===s||i+r/2===a+l/2},tx=function(e,t){var o;return tc.some(function(i){var n=i[eB].options.emptyInsertThreshold;if(!(!n||eD(i))){var r=ek(i),a=e>=r.left-n&&e<=r.right+n,s=t>=r.top-n&&t<=r.bottom+n;if(a&&s)return o=i}}),o},tS=function(e){function t(e,o){return function(i,n,r,a){var s=i.options.group.name&&n.options.group.name&&i.options.group.name===n.options.group.name;if(null==e&&(o||s))return!0;if(null==e||!1===e)return!1;if(o&&"clone"===e)return e;if("function"==typeof e)return t(e(i,n,r,a),o)(i,n,r,a);var l=(o?i:n).options.group.name;return!0===e||"string"==typeof e&&e===l||e.join&&e.indexOf(l)>-1}}var o={},i=e.group;i&&"object"==er(i)||(i={name:i}),o.name=i.name,o.checkPull=t(i.pull,!0),o.checkPut=t(i.put),o.revertClone=i.revertClone,e.group=o},tC=function(){!ty&&eG&&ex(eG,"display","none")},tA=function(){!ty&&eG&&ex(eG,"display","")};tg&&!ep&&document.addEventListener("click",function(e){if(td)return e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.stopImmediatePropagation&&e.stopImmediatePropagation(),td=!1,!1},!0);var tk=function(e){if(eX){var t=tx((e=e.touches?e.touches[0]:e).clientX,e.clientY);if(t){var o={};for(var i in e)e.hasOwnProperty(i)&&(o[i]=e[i]);o.target=o.rootEl=t,o.preventDefault=void 0,o.stopPropagation=void 0,t[eB]._onDragOver(o)}}},tL=function(e){eX&&eX.parentNode[eB]._isOutsideThisEl(e.target)};function tT(e,t){if(!(e&&e.nodeType&&1===e.nodeType))throw"Sortable: `el` must be an HTMLElement, not ".concat(({}).toString.call(e));this.el=e,this.options=t=ea({},t),e[eB]=this;var o,i,n={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(e.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return tw(e,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(e,t){e.setData("Text",t.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:!1!==tT.supportPointer&&"PointerEvent"in window&&(!eh||eu),emptyInsertThreshold:5};for(var r in eH.initializePlugins(this,e,n),n)r in t||(t[r]=n[r]);for(var a in tS(t),this)"_"===a.charAt(0)&&"function"==typeof this[a]&&(this[a]=this[a].bind(this));this.nativeDraggable=!t.forceFallback&&tv,this.nativeDraggable&&(this.options.touchStartThreshold=1),t.supportPointer?ef(e,"pointerdown",this._onTapStart):(ef(e,"mousedown",this._onTapStart),ef(e,"touchstart",this._onTapStart)),this.nativeDraggable&&(ef(e,"dragover",this),ef(e,"dragenter",this)),tc.push(this.el),t.store&&t.store.get&&this.sort(t.store.get(this)||[]),ea(this,(i=[],{captureAnimationState:function(){i=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(e){if("none"!==ex(e,"display")&&e!==tT.ghost){i.push({target:e,rect:ek(e)});var t=en({},i[i.length-1].rect);if(e.thisAnimationDuration){var o=eS(e,!0);o&&(t.top-=o.f,t.left-=o.e)}e.fromRect=t}})},addAnimationState:function(e){i.push(e)},removeAnimationState:function(e){i.splice(function(e,t){for(var o in e)if(e.hasOwnProperty(o)){for(var i in t)if(t.hasOwnProperty(i)&&t[i]===e[o][i])return Number(o)}return -1}(i,{target:e}),1)},animateAll:function(e){var t=this;if(!this.options.animation){clearTimeout(o),"function"==typeof e&&e();return}var n=!1,r=0;i.forEach(function(e){var o,i,a,s,l=0,d=e.target,c=d.fromRect,h=ek(d),u=d.prevFromRect,p=d.prevToRect,m=e.rect,f=eS(d,!0);f&&(h.top-=f.f,h.left-=f.e),d.toRect=h,d.thisAnimationDuration&&eM(u,h)&&!eM(c,h)&&(m.top-h.top)/(m.left-h.left)==(c.top-h.top)/(c.left-h.left)&&(o=m,i=u,a=p,s=t.options,l=Math.sqrt(Math.pow(i.top-o.top,2)+Math.pow(i.left-o.left,2))/Math.sqrt(Math.pow(i.top-a.top,2)+Math.pow(i.left-a.left,2))*s.animation),eM(h,c)||(d.prevFromRect=c,d.prevToRect=h,l||(l=t.options.animation),t.animate(d,m,h,l)),l&&(n=!0,r=Math.max(r,l),clearTimeout(d.animationResetTimer),d.animationResetTimer=setTimeout(function(){d.animationTime=0,d.prevFromRect=null,d.fromRect=null,d.prevToRect=null,d.thisAnimationDuration=null},l),d.thisAnimationDuration=l)}),clearTimeout(o),n?o=setTimeout(function(){"function"==typeof e&&e()},r):"function"==typeof e&&e(),i=[]},animate:function(e,t,o,i){if(i){ex(e,"transition",""),ex(e,"transform","");var n=eS(this.el),r=n&&n.a,a=n&&n.d,s=(t.left-o.left)/(r||1),l=(t.top-o.top)/(a||1);e.animatingX=!!s,e.animatingY=!!l,ex(e,"transform","translate3d("+s+"px,"+l+"px,0)"),this.forRepaintDummy=e.offsetWidth,ex(e,"transition","transform "+i+"ms"+(this.options.easing?" "+this.options.easing:"")),ex(e,"transform","translate3d(0,0,0)"),"number"==typeof e.animated&&clearTimeout(e.animated),e.animated=setTimeout(function(){ex(e,"transition",""),ex(e,"transform",""),e.animated=!1,e.animatingX=!1,e.animatingY=!1},i)}}}))}function tD(e,t,o,i,n,r,a,s){var l,d,c=e[eB],h=c.options.onMove;return!window.CustomEvent||el||ed?(l=document.createEvent("Event")).initEvent("move",!0,!0):l=new CustomEvent("move",{bubbles:!0,cancelable:!0}),l.to=t,l.from=e,l.dragged=o,l.draggedRect=i,l.related=n||t,l.relatedRect=r||ek(t),l.willInsertAfter=s,l.originalEvent=a,e.dispatchEvent(l),h&&(d=h.call(c,l,a)),d}function t_(e){e.draggable=!1}function tR(){tm=!1}function tO(e){return setTimeout(e,0)}function tM(e){return clearTimeout(e)}tT.prototype={constructor:tT,_isOutsideThisEl:function(e){this.el.contains(e)||e===this.el||(tn=null)},_getDirection:function(e,t){return"function"==typeof this.options.direction?this.options.direction.call(this,e,t,eX):this.options.direction},_onTapStart:function(e){if(e.cancelable){var t=this,o=this.el,i=this.options,n=i.preventOnFilter,r=e.type,a=e.touches&&e.touches[0]||e.pointerType&&"touch"===e.pointerType&&e,s=(a||e).target,l=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||s,d=i.filter;if(function(e){tf.length=0;for(var t=e.getElementsByTagName("input"),o=t.length;o--;){var i=t[o];i.checked&&tf.push(i)}}(o),!(eX||/mousedown|pointerdown/.test(r)&&0!==e.button||i.disabled||l.isContentEditable||!this.nativeDraggable&&eh&&s&&"SELECT"===s.tagName.toUpperCase()||(s=ey(s,i.draggable,o,!1))&&s.animated)&&eZ!==s){if(e1=e_(s),e2=e_(s,i.draggable),"function"==typeof d){if(d.call(this,e,s,this)){eU({sortable:t,rootEl:l,name:"filter",targetEl:s,toEl:o,fromEl:o}),eV("filter",t,{evt:e}),n&&e.preventDefault();return}}else if(d&&(d=d.split(",").some(function(i){if(i=ey(l,i.trim(),o,!1))return eU({sortable:t,rootEl:i,name:"filter",targetEl:s,fromEl:o,toEl:o}),eV("filter",t,{evt:e}),!0}))){n&&e.preventDefault();return}(!i.handle||ey(l,i.handle,o,!1))&&this._prepareDragStart(e,a,s)}}},_prepareDragStart:function(e,t,o){var i,n=this,r=n.el,a=n.options,s=r.ownerDocument;if(o&&!eX&&o.parentNode===r){var l=ek(o);if(eK=r,eW=(eX=o).parentNode,eJ=eX.nextSibling,eZ=o,e4=a.group,tT.dragged=eX,tt=(e6={target:eX,clientX:(t||e).clientX,clientY:(t||e).clientY}).clientX-l.left,to=e6.clientY-l.top,this._lastX=(t||e).clientX,this._lastY=(t||e).clientY,eX.style["will-change"]="all",i=function(){if(eV("delayEnded",n,{evt:e}),tT.eventCanceled)return void n._onDrop();n._disableDelayedDragEvents(),!ec&&n.nativeDraggable&&(eX.draggable=!0),n._triggerDragStart(e,t),eU({sortable:n,name:"choose",originalEvent:e}),eE(eX,a.chosenClass,!0)},a.ignore.split(",").forEach(function(e){eC(eX,e.trim(),t_)}),ef(s,"dragover",tk),ef(s,"mousemove",tk),ef(s,"touchmove",tk),a.supportPointer?(ef(s,"pointerup",n._onDrop),this.nativeDraggable||ef(s,"pointercancel",n._onDrop)):(ef(s,"mouseup",n._onDrop),ef(s,"touchend",n._onDrop),ef(s,"touchcancel",n._onDrop)),ec&&this.nativeDraggable&&(this.options.touchStartThreshold=4,eX.draggable=!0),eV("delayStart",this,{evt:e}),!a.delay||a.delayOnTouchOnly&&!t||this.nativeDraggable&&(ed||el))i();else{if(tT.eventCanceled)return void this._onDrop();a.supportPointer?(ef(s,"pointerup",n._disableDelayedDrag),ef(s,"pointercancel",n._disableDelayedDrag)):(ef(s,"mouseup",n._disableDelayedDrag),ef(s,"touchend",n._disableDelayedDrag),ef(s,"touchcancel",n._disableDelayedDrag)),ef(s,"mousemove",n._delayedDragTouchMoveHandler),ef(s,"touchmove",n._delayedDragTouchMoveHandler),a.supportPointer&&ef(s,"pointermove",n._delayedDragTouchMoveHandler),n._dragStartTimer=setTimeout(i,a.delay)}}},_delayedDragTouchMoveHandler:function(e){var t=e.touches?e.touches[0]:e;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){eX&&t_(eX),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var e=this.el.ownerDocument;eg(e,"mouseup",this._disableDelayedDrag),eg(e,"touchend",this._disableDelayedDrag),eg(e,"touchcancel",this._disableDelayedDrag),eg(e,"pointerup",this._disableDelayedDrag),eg(e,"pointercancel",this._disableDelayedDrag),eg(e,"mousemove",this._delayedDragTouchMoveHandler),eg(e,"touchmove",this._delayedDragTouchMoveHandler),eg(e,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(e,t){t=t||"touch"==e.pointerType&&e,!this.nativeDraggable||t?this.options.supportPointer?ef(document,"pointermove",this._onTouchMove):t?ef(document,"touchmove",this._onTouchMove):ef(document,"mousemove",this._onTouchMove):(ef(eX,"dragend",this),ef(eK,"dragstart",this._onDragStart));try{document.selection?tO(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch(e){}},_dragStarted:function(e,t){if(tl=!1,eK&&eX){eV("dragStarted",this,{evt:t}),this.nativeDraggable&&ef(document,"dragover",tL);var o=this.options;e||eE(eX,o.dragClass,!1),eE(eX,o.ghostClass,!0),tT.active=this,e&&this._appendGhost(),eU({sortable:this,name:"start",originalEvent:t})}else this._nulling()},_emulateDragOver:function(){if(e7){this._lastX=e7.clientX,this._lastY=e7.clientY,tC();for(var e=document.elementFromPoint(e7.clientX,e7.clientY),t=e;e&&e.shadowRoot&&(e=e.shadowRoot.elementFromPoint(e7.clientX,e7.clientY))!==t;)t=e;if(eX.parentNode[eB]._isOutsideThisEl(e),t)do{if(t[eB]&&t[eB]._onDragOver({clientX:e7.clientX,clientY:e7.clientY,target:e,rootEl:t})&&!this.options.dragoverBubble)break;e=t}while(t=ev(t))tA()}},_onTouchMove:function(e){if(e6){var t=this.options,o=t.fallbackTolerance,i=t.fallbackOffset,n=e.touches?e.touches[0]:e,r=eG&&eS(eG,!0),a=eG&&r&&r.a,s=eG&&r&&r.d,l=eu&&ts&&eR(ts),d=(n.clientX-e6.clientX+i.x)/(a||1)+(l?l[0]-tp[0]:0)/(a||1),c=(n.clientY-e6.clientY+i.y)/(s||1)+(l?l[1]-tp[1]:0)/(s||1);if(!tT.active&&!tl){if(o&&Math.max(Math.abs(n.clientX-this._lastX),Math.abs(n.clientY-this._lastY))<o)return;this._onDragStart(e,!0)}if(eG){r?(r.e+=d-(e9||0),r.f+=c-(te||0)):r={a:1,b:0,c:0,d:1,e:d,f:c};var h="matrix(".concat(r.a,",").concat(r.b,",").concat(r.c,",").concat(r.d,",").concat(r.e,",").concat(r.f,")");ex(eG,"webkitTransform",h),ex(eG,"mozTransform",h),ex(eG,"msTransform",h),ex(eG,"transform",h),e9=d,te=c,e7=n}e.cancelable&&e.preventDefault()}},_appendGhost:function(){if(!eG){var e=this.options.fallbackOnBody?document.body:eK,t=ek(eX,!0,eu,!0,e),o=this.options;if(eu){for(ts=e;"static"===ex(ts,"position")&&"none"===ex(ts,"transform")&&ts!==document;)ts=ts.parentNode;ts!==document.body&&ts!==document.documentElement?(ts===document&&(ts=eA()),t.top+=ts.scrollTop,t.left+=ts.scrollLeft):ts=eA(),tp=eR(ts)}eE(eG=eX.cloneNode(!0),o.ghostClass,!1),eE(eG,o.fallbackClass,!0),eE(eG,o.dragClass,!0),ex(eG,"transition",""),ex(eG,"transform",""),ex(eG,"box-sizing","border-box"),ex(eG,"margin",0),ex(eG,"top",t.top),ex(eG,"left",t.left),ex(eG,"width",t.width),ex(eG,"height",t.height),ex(eG,"opacity","0.8"),ex(eG,"position",eu?"absolute":"fixed"),ex(eG,"zIndex","100000"),ex(eG,"pointerEvents","none"),tT.ghost=eG,e.appendChild(eG),ex(eG,"transform-origin",tt/parseInt(eG.style.width)*100+"% "+to/parseInt(eG.style.height)*100+"%")}},_onDragStart:function(e,t){var o=this,i=e.dataTransfer,n=o.options;if(eV("dragStart",this,{evt:e}),tT.eventCanceled)return void this._onDrop();eV("setupClone",this),tT.eventCanceled||((eQ=eF(eX)).removeAttribute("id"),eQ.draggable=!1,eQ.style["will-change"]="",this._hideClone(),eE(eQ,this.options.chosenClass,!1),tT.clone=eQ),o.cloneId=tO(function(){eV("clone",o),tT.eventCanceled||(o.options.removeCloneOnHide||eK.insertBefore(eQ,eX),o._hideClone(),eU({sortable:o,name:"clone"}))}),t||eE(eX,n.dragClass,!0),t?(td=!0,o._loopId=setInterval(o._emulateDragOver,50)):(eg(document,"mouseup",o._onDrop),eg(document,"touchend",o._onDrop),eg(document,"touchcancel",o._onDrop),i&&(i.effectAllowed="move",n.setData&&n.setData.call(o,i,eX)),ef(document,"drop",o),ex(eX,"transform","translateZ(0)")),tl=!0,o._dragStartId=tO(o._dragStarted.bind(o,t,e)),ef(document,"selectstart",o),ti=!0,window.getSelection().removeAllRanges(),eh&&ex(document.body,"user-select","none")},_onDragOver:function(e){var t,o,i,n,r=this.el,a=e.target,s=this.options,l=s.group,d=tT.active,c=e4===l,h=s.sort,u=e8||d,p=this,m=!1;if(!tm){if(void 0!==e.preventDefault&&e.cancelable&&e.preventDefault(),a=ey(a,s.draggable,r,!0),P("dragOver"),tT.eventCanceled)return m;if(eX.contains(e.target)||a.animated&&a.animatingX&&a.animatingY||p._ignoreWhileAnimating===a)return H(!1);if(td=!1,d&&!s.disabled&&(c?h||(i=eW!==eK):e8===this||(this.lastPutMode=e4.checkPull(this,d,eX,e))&&l.checkPut(this,d,eX,e))){if(n="vertical"===this._getDirection(e,a),t=ek(eX),P("dragOverValid"),tT.eventCanceled)return m;if(i)return eW=eK,j(),this._hideClone(),P("revert"),tT.eventCanceled||(eJ?eK.insertBefore(eX,eJ):eK.appendChild(eX)),H(!0);var f=eD(r,s.draggable);if(!f||(b=e,v=n,y=this,w=ek(eD(y.el,y.options.draggable)),E=eN(y.el,y.options,eG),(v?b.clientX>E.right+10||b.clientY>w.bottom&&b.clientX>w.left:b.clientY>E.bottom+10||b.clientX>w.right&&b.clientY>w.top)&&!f.animated)){if(f===eX)return H(!1);if(f&&r===e.target&&(a=f),a&&(o=ek(a)),!1!==tD(eK,r,eX,t,a,o,e,!!a))return j(),f&&f.nextSibling?r.insertBefore(eX,f.nextSibling):r.appendChild(eX),eW=r,q(),H(!0)}else if(f&&(x=e,S=n,C=this,A=ek(eT(C.el,0,C.options,!0)),k=eN(C.el,C.options,eG),S?x.clientX<k.left-10||x.clientY<A.top&&x.clientX<A.right:x.clientY<k.top-10||x.clientY<A.bottom&&x.clientX<A.left)){var g=eT(r,0,s,!0);if(g===eX)return H(!1);if(o=ek(a=g),!1!==tD(eK,r,eX,t,a,o,e,!1))return j(),r.insertBefore(eX,g),eW=r,q(),H(!0)}else if(a.parentNode===r){o=ek(a);var b,v,y,w,E,x,S,C,A,k,L,T,D=0,_=eX.parentNode!==r,R=!tE(eX.animated&&eX.toRect||t,a.animated&&a.toRect||o,n),O=n?"top":"left",M=eL(a,"top","top")||eL(eX,"top","top"),I=M?M.scrollTop:void 0;if(tn!==a&&(T=o[O],th=!1,tu=!R&&s.invertSwap||_),0!==(D=function(e,t,o,i,n,r,a,s){var l,d=i?e.clientY:e.clientX,c=i?o.height:o.width,h=i?o.top:o.left,u=i?o.bottom:o.right,p=!1;if(!a){if(s&&ta<c*n){if(!th&&(1===tr?d>h+c*r/2:d<u-c*r/2)&&(th=!0),th)p=!0;else if(1===tr?d<h+ta:d>u-ta)return-tr}else if(d>h+c*(1-n)/2&&d<u-c*(1-n)/2){return l=t,e_(eX)<e_(l)?1:-1}}return(p=p||a)&&(d<h+c*r/2||d>u-c*r/2)?d>h+c/2?1:-1:0}(e,a,o,n,R?1:s.swapThreshold,null==s.invertedSwapThreshold?s.swapThreshold:s.invertedSwapThreshold,tu,tn===a))){var z=e_(eX);do z-=D,L=eW.children[z];while(L&&("none"===ex(L,"display")||L===eG))}if(0===D||L===a)return H(!1);tn=a,tr=D;var F=a.nextElementSibling,N=!1,B=tD(eK,r,eX,t,a,o,e,N=1===D);if(!1!==B)return(1===B||-1===B)&&(N=1===B),tm=!0,setTimeout(tR,30),j(),N&&!F?r.appendChild(eX):a.parentNode.insertBefore(eX,N?F:a),M&&ez(M,0,I-M.scrollTop),eW=eX.parentNode,void 0===T||tu||(ta=Math.abs(T-ek(a)[O])),q(),H(!0)}if(r.contains(eX))return H(!1)}return!1}function P(s,l){eV(s,p,en({evt:e,isOwner:c,axis:n?"vertical":"horizontal",revert:i,dragRect:t,targetRect:o,canSort:h,fromSortable:u,target:a,completed:H,onMove:function(o,i){return tD(eK,r,eX,t,o,ek(o),e,i)},changed:q},l))}function j(){P("dragOverAnimationCapture"),p.captureAnimationState(),p!==u&&u.captureAnimationState()}function H(t){return P("dragOverCompleted",{insertion:t}),t&&(c?d._hideClone():d._showClone(p),p!==u&&(eE(eX,e8?e8.options.ghostClass:d.options.ghostClass,!1),eE(eX,s.ghostClass,!0)),e8!==p&&p!==tT.active?e8=p:p===tT.active&&e8&&(e8=null),u===p&&(p._ignoreWhileAnimating=a),p.animateAll(function(){P("dragOverAnimationComplete"),p._ignoreWhileAnimating=null}),p!==u&&(u.animateAll(),u._ignoreWhileAnimating=null)),(a!==eX||eX.animated)&&(a!==r||a.animated)||(tn=null),s.dragoverBubble||e.rootEl||a===document||(eX.parentNode[eB]._isOutsideThisEl(e.target),t||tk(e)),!s.dragoverBubble&&e.stopPropagation&&e.stopPropagation(),m=!0}function q(){e5=e_(eX),e3=e_(eX,s.draggable),eU({sortable:p,name:"change",toEl:r,newIndex:e5,newDraggableIndex:e3,originalEvent:e})}},_ignoreWhileAnimating:null,_offMoveEvents:function(){eg(document,"mousemove",this._onTouchMove),eg(document,"touchmove",this._onTouchMove),eg(document,"pointermove",this._onTouchMove),eg(document,"dragover",tk),eg(document,"mousemove",tk),eg(document,"touchmove",tk)},_offUpEvents:function(){var e=this.el.ownerDocument;eg(e,"mouseup",this._onDrop),eg(e,"touchend",this._onDrop),eg(e,"pointerup",this._onDrop),eg(e,"pointercancel",this._onDrop),eg(e,"touchcancel",this._onDrop),eg(document,"selectstart",this)},_onDrop:function(e){var t=this.el,o=this.options;if(e5=e_(eX),e3=e_(eX,o.draggable),eV("drop",this,{evt:e}),eW=eX&&eX.parentNode,e5=e_(eX),e3=e_(eX,o.draggable),tT.eventCanceled)return void this._nulling();tl=!1,tu=!1,th=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),tM(this.cloneId),tM(this._dragStartId),this.nativeDraggable&&(eg(document,"drop",this),eg(t,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),eh&&ex(document.body,"user-select",""),ex(eX,"transform",""),e&&(ti&&(e.cancelable&&e.preventDefault(),o.dropBubble||e.stopPropagation()),eG&&eG.parentNode&&eG.parentNode.removeChild(eG),(eK===eW||e8&&"clone"!==e8.lastPutMode)&&eQ&&eQ.parentNode&&eQ.parentNode.removeChild(eQ),eX&&(this.nativeDraggable&&eg(eX,"dragend",this),t_(eX),eX.style["will-change"]="",ti&&!tl&&eE(eX,e8?e8.options.ghostClass:this.options.ghostClass,!1),eE(eX,this.options.chosenClass,!1),eU({sortable:this,name:"unchoose",toEl:eW,newIndex:null,newDraggableIndex:null,originalEvent:e}),eK!==eW?(e5>=0&&(eU({rootEl:eW,name:"add",toEl:eW,fromEl:eK,originalEvent:e}),eU({sortable:this,name:"remove",toEl:eW,originalEvent:e}),eU({rootEl:eW,name:"sort",toEl:eW,fromEl:eK,originalEvent:e}),eU({sortable:this,name:"sort",toEl:eW,originalEvent:e})),e8&&e8.save()):e5!==e1&&e5>=0&&(eU({sortable:this,name:"update",toEl:eW,originalEvent:e}),eU({sortable:this,name:"sort",toEl:eW,originalEvent:e})),tT.active&&((null==e5||-1===e5)&&(e5=e1,e3=e2),eU({sortable:this,name:"end",toEl:eW,originalEvent:e}),this.save()))),this._nulling()},_nulling:function(){eV("nulling",this),eK=eX=eW=eG=eJ=eQ=eZ=e0=e6=e7=ti=e5=e3=e1=e2=tn=tr=e8=e4=tT.dragged=tT.ghost=tT.clone=tT.active=null,tf.forEach(function(e){e.checked=!0}),tf.length=e9=te=0},handleEvent:function(e){switch(e.type){case"drop":case"dragend":this._onDrop(e);break;case"dragenter":case"dragover":var t;eX&&(this._onDragOver(e),(t=e).dataTransfer&&(t.dataTransfer.dropEffect="move"),t.cancelable&&t.preventDefault());break;case"selectstart":e.preventDefault()}},toArray:function(){for(var e,t=[],o=this.el.children,i=0,n=o.length,r=this.options;i<n;i++)ey(e=o[i],r.draggable,this.el,!1)&&t.push(e.getAttribute(r.dataIdAttr)||function(e){for(var t=e.tagName+e.className+e.src+e.href+e.textContent,o=t.length,i=0;o--;)i+=t.charCodeAt(o);return i.toString(36)}(e));return t},sort:function(e,t){var o={},i=this.el;this.toArray().forEach(function(e,t){var n=i.children[t];ey(n,this.options.draggable,i,!1)&&(o[e]=n)},this),t&&this.captureAnimationState(),e.forEach(function(e){o[e]&&(i.removeChild(o[e]),i.appendChild(o[e]))}),t&&this.animateAll()},save:function(){var e=this.options.store;e&&e.set&&e.set(this)},closest:function(e,t){return ey(e,t||this.options.draggable,this.el,!1)},option:function(e,t){var o=this.options;if(void 0===t)return o[e];var i=eH.modifyOption(this,e,t);void 0!==i?o[e]=i:o[e]=t,"group"===e&&tS(o)},destroy:function(){eV("destroy",this);var e=this.el;e[eB]=null,eg(e,"mousedown",this._onTapStart),eg(e,"touchstart",this._onTapStart),eg(e,"pointerdown",this._onTapStart),this.nativeDraggable&&(eg(e,"dragover",this),eg(e,"dragenter",this)),Array.prototype.forEach.call(e.querySelectorAll("[draggable]"),function(e){e.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),tc.splice(tc.indexOf(this.el),1),this.el=null},_hideClone:function(){!e0&&(eV("hideClone",this),tT.eventCanceled||(ex(eQ,"display","none"),this.options.removeCloneOnHide&&eQ.parentNode&&eQ.parentNode.removeChild(eQ),e0=!0))},_showClone:function(e){if("clone"!==e.lastPutMode)return void this._hideClone();if(e0){if(eV("showClone",this),tT.eventCanceled)return;eX.parentNode!=eK||this.options.group.revertClone?eJ?eK.insertBefore(eQ,eJ):eK.appendChild(eQ):eK.insertBefore(eQ,eX),this.options.group.revertClone&&this.animate(eX,eQ),ex(eQ,"display",""),e0=!1}}},tg&&ef(document,"touchmove",function(e){(tT.active||tl)&&e.cancelable&&e.preventDefault()}),tT.utils={on:ef,off:eg,css:ex,find:eC,is:function(e,t){return!!ey(e,t,e,!1)},extend:function(e,t){if(e&&t)for(var o in t)t.hasOwnProperty(o)&&(e[o]=t[o]);return e},throttle:eI,closest:ey,toggleClass:eE,clone:eF,index:e_,nextTick:tO,cancelNextTick:tM,detectDirection:tw,getChild:eT,expando:eB},tT.get=function(e){return e[eB]},tT.mount=function(){for(var e=arguments.length,t=Array(e),o=0;o<e;o++)t[o]=arguments[o];t[0].constructor===Array&&(t=t[0]),t.forEach(function(e){if(!e.prototype||!e.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat(({}).toString.call(e));e.utils&&(tT.utils=en(en({},tT.utils),e.utils)),eH.mount(e)})},tT.create=function(e,t){return new tT(e,t)},tT.version="1.15.6";var tI,tz,tF,tN=[];eI(function(e,t,o,i){if(t.scroll){var n,r=(e.touches?e.touches[0]:e).clientX,a=(e.touches?e.touches[0]:e).clientY,s=t.scrollSensitivity,l=t.scrollSpeed,d=eA();tz!==o&&(tz=o,tN.forEach(function(e){clearInterval(e.pid)}),tN=[],tI=t.scroll,n=t.scrollFn,!0===tI&&(tI=eO(o,!0)));var c=0,h=tI;do{var u=h,p=ek(u),m=p.top,f=p.bottom,g=p.left,b=p.right,v=p.width,y=p.height,w=void 0,E=void 0,x=u.scrollWidth,S=u.scrollHeight,C=ex(u),A=u.scrollLeft,k=u.scrollTop;u===d?(w=v<x&&("auto"===C.overflowX||"scroll"===C.overflowX||"visible"===C.overflowX),E=y<S&&("auto"===C.overflowY||"scroll"===C.overflowY||"visible"===C.overflowY)):(w=v<x&&("auto"===C.overflowX||"scroll"===C.overflowX),E=y<S&&("auto"===C.overflowY||"scroll"===C.overflowY));var L=w&&(Math.abs(b-r)<=s&&A+v<x)-(Math.abs(g-r)<=s&&!!A),T=E&&(Math.abs(f-a)<=s&&k+y<S)-(Math.abs(m-a)<=s&&!!k);if(!tN[c])for(var D=0;D<=c;D++)tN[D]||(tN[D]={});(tN[c].vx!=L||tN[c].vy!=T||tN[c].el!==u)&&(tN[c].el=u,tN[c].vx=L,tN[c].vy=T,clearInterval(tN[c].pid),(0!=L||0!=T)&&(tN[c].pid=setInterval((function(){i&&0===this.layer&&tT.active._onTouchMove(tF);var t=tN[this.layer].vy?tN[this.layer].vy*l:0,o=tN[this.layer].vx?tN[this.layer].vx*l:0;("function"!=typeof n||"continue"===n.call(tT.dragged.parentNode[eB],o,t,e,tF,tN[this.layer].el))&&ez(tN[this.layer].el,o,t)}).bind({layer:c}),24))),c++}while(t.bubbleScroll&&h!==d&&(h=eO(h,!1)))}},30);var tB=function(e){var t=e.originalEvent,o=e.putSortable,i=e.dragEl,n=e.activeSortable,r=e.dispatchSortableEvent,a=e.hideGhostForTarget,s=e.unhideGhostForTarget;if(t){var l=o||n;a();var d=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:t,c=document.elementFromPoint(d.clientX,d.clientY);s(),l&&!l.el.contains(c)&&(r("spill"),this.onSpill({dragEl:i,putSortable:o}))}};function tP(){}function tj(){}tP.prototype={startIndex:null,dragStart:function(e){var t=e.oldDraggableIndex;this.startIndex=t},onSpill:function(e){var t=e.dragEl,o=e.putSortable;this.sortable.captureAnimationState(),o&&o.captureAnimationState();var i=eT(this.sortable.el,this.startIndex,this.options);i?this.sortable.el.insertBefore(t,i):this.sortable.el.appendChild(t),this.sortable.animateAll(),o&&o.animateAll()},drop:tB},ea(tP,{pluginName:"revertOnSpill"}),tj.prototype={onSpill:function(e){var t=e.dragEl,o=e.putSortable||this.sortable;o.captureAnimationState(),t.parentNode&&t.parentNode.removeChild(t),o.animateAll()},drop:tB},ea(tj,{pluginName:"removeOnSpill"});const tH=`
  :host {
    display: block;
  }

  files-dropzone {
    --dropzone-border-color: var(--bs-gray-500);
    --dropzone-border-color-dragover: var(--primary-color);
    --dropzone-body-color: var(--body-color);
    --dropzone-background-color: var(--bs-gray-100);
    --dropzone-background-color-dragover: var(--bs-gray-200);
    --dropzone-focus-box-shadow: var(--focus-ring);

    @media (prefers-color-scheme: dark) {
      --dropzone-border-color: var(--bs-gray-600);
      --dropzone-background-color: var(--bs-gray-800);
      --dropzone-background-color-dragover: var(--bs-gray-700);
    }
  }

  tab-trigger:focus-visible {
    outline: 0;
    transition: box-shadow 0.15s ease-in-out;
    box-shadow: var(--focus-ring) inset;
  }

  tab-group::part(tablist) {
    display: flex;
    padding: 0;
    scrollbar-width: none;
  }

  tab-trigger {
    flex: 1;
    text-align: center;
    border-bottom: 3px solid transparent;
  }

  tab-trigger[selected] {
    border-color: var(--primary-color);
    color: var(--body-color);
  }

  tab-trigger::part(base) {
    display: inline-flex;
    justify-content: center;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }

  tab-trigger[selected]::part(label) {
    text-decoration: none;
  }

  textarea {
    min-height: 5.875rem !important;
  }
`,tq=document.createElement("template");tq.innerHTML=`
  <style>${tH}</style>

  <tab-group tablist-label="Import feeds method">
    <tab-trigger>From file</tab-trigger>
    <tab-panel>
      <div class="px-3 my-1">
        <files-dropzone accept="application/json">
          Drag 'n' drop a file, or click to select file to import
          <br />
          <small><em>(Only JSON files are allowed)</em></small>
        </files-dropzone>
      </div>
    </tab-panel>

    <tab-trigger>From text</tab-trigger>
    <tab-panel>
      <form name="import-form" class="px-3 my-1">
        <textarea class="form-control mb-3" id="import-data" name="import-data" cols="42" placeholder="Enter the JSON data to import" required></textarea>
        <button type="submit" class="btn btn-primary w-100">Submit</button>
      </form>
    </tab-panel>
  </tab-group>
`;class tV extends HTMLElement{#T=null;#D=null;constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(tq.content.cloneNode(!0))),this.#T=this.shadowRoot.querySelector("files-dropzone"),this.#D=this.shadowRoot.querySelector('form[name="import-form"]'),this.shadowRoot.adoptedStyleSheets=V}connectedCallback(){this.#T.addEventListener("dropzone-drop-accepted",this.#_),this.#D.addEventListener("submit",this.#R)}disconnectedCallback(){this.#T.removeEventListener("dropzone-drop-accepted",this.#_),this.#D.removeEventListener("submit",this.#R)}#_=e=>{let{acceptedFiles:t=[]}=e.detail,o=t[0];if(!o)return;let i=new FileReader;i.readAsText(o,"utf-8"),i.onload=this.#O};async #M(e){if(!Array.isArray(e)||0===e.length)return alert("Invalid file or no feeds found.");let{value:t=[]}=await G();for(let o of e){let e=!!t.find(e=>e.url===o.url),{url:i,title:n}=o,r=Q(i);!e&&r&&await J({url:i,title:n})}this.dispatchEvent(new Event("feeds-imported",{bubbles:!0,composed:!0}))}#O=async e=>{try{let{result:t}=e.target;this.#M(JSON.parse(t))}catch{alert("The file is not valid.")}};#R=async e=>{e.preventDefault();let t=new FormData(e.target).get("import-data");try{this.#M(JSON.parse(t))}catch{alert("The data is not valid.")}}}window.customElements.get("import-feeds")||window.customElements.define("import-feeds",tV);const tU=(e,t)=>{let o="";try{o=JSON.stringify(e,null,t)}catch(e){console.error(e)}return o},t$=`
  :host {
    display: block;
  }

  #exportCode {
    display: block;
    overflow-y: auto;
    max-height: 200px;
    font-size: 0.75rem;
  }

  clipboard-copy::part(button) {
    background-color: transparent;
    border: 0;
    border-radius: 0.25rem;
    padding: 0.25rem 0.5rem;
    color: currentColor;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.5;
    transition: color 0.15s ease-in-out 0s, background-color 0.15s ease-in-out 0s, border-color 0.15s ease-in-out 0s, box-shadow 0.15s ease-in-out 0s;
  }

  clipboard-copy::part(button):focus {
    outline: 0;
    box-shadow: var(--focus-ring);
  }

  clipboard-copy span {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
  }
`,tY=document.createElement("template");tY.innerHTML=`
  <style>${t$}</style>

  <div class="d-flex justify-content-end">
    <clipboard-copy feedback-duration="1500">
      <span slot="copy">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
          <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
        </svg>
        Copy
      </span>
      <span slot="success">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard-check" viewBox="0 0 16 16" aria-hidden="true">
          <path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
          <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
          <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
        </svg>
        Copied
      </span>
    </clipboard-copy>

    <web-share class="${!("object"==typeof o?"share"in navigator&&"canShare"in navigator&&navigator.canShare(o):"share"in navigator)?"d-none":""}">
      <button slot="button" class="btn btn-sm btn-default d-flex align-items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="ionicon" viewBox="0 0 512 512" width="18" height="18" aria-hidden="true">
          <circle cx="128" cy="256" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
          <circle cx="384" cy="112" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
          <circle cx="384" cy="400" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
          <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M169.83 279.53l172.34 96.94M342.17 135.53l-172.34 96.94"/>
        </svg>
        <span class="label">Share</span>
      </button>
    </web-share>
  </div>

  <div class="card mt-2 mb-3">
    <div class="card-body">
      <pre class="m-0"><code id="exportCode"></code></pre>
    </div>
  </div>

  <button type="button" class="btn btn-primary d-inline-flex align-items-center justify-content-center gap-1 w-100" id="downloadButton">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
      <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
    </svg>
    Download
  </button>
`;class tX extends HTMLElement{#I=[];#z=null;#F=null;#N=null;#B=null;constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(tY.content.cloneNode(!0))),this.#z=this.shadowRoot.getElementById("exportCode"),this.#F=this.shadowRoot.querySelector("clipboard-copy"),this.#N=this.shadowRoot.querySelector("web-share"),this.#B=this.shadowRoot.getElementById("downloadButton"),this.shadowRoot.adoptedStyleSheets=V}static get observedAttributes(){return["visible"]}attributeChangedCallback(e,t,o){if("visible"===e&&t!==o){let e=tU(this.feeds,2);this.#z.textContent=e,this.#F.value=e,this.#N.shareText=e}}connectedCallback(){this.#B.addEventListener("click",this.#P)}disconnectedCallback(){this.#B.removeEventListener("click",this.#P)}get feeds(){return this.#I}set feeds(e){this.#I=e||[]}get visible(){return this.hasAttribute("visible")}set visible(e){this.toggleAttribute("visible",!!e)}#j(e){let t=new Blob([tU(e,2)],{type:"application/json"}),o=URL.createObjectURL(t),i=document.createElement("a");i.href=o,i.download="rss-feeds-export.json",i.click(),URL.revokeObjectURL(o)}#P=()=>{this.#j(this.feeds)}}window.customElements.get("export-feeds")||window.customElements.define("export-feeds",tX);const tW=`
  :host {
    display: block;
    --list-item-height: 4rem;
  }

  .actions-container {
    display: flex;
    position: sticky;
    top: 0;
    margin-bottom: 0.5rem;
    padding: 0.5rem 0;
    z-index: 1;
    background-color: var(--body-bg);
  }

  .sort-handler {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 45px;
    height: var(--list-item-height);
    cursor: grab;
  }

  .sort-handler[hidden] ~ .link {
    padding-inline: 1rem;
  }

  clipboard-copy::part(button) {
    padding: 0;
    background: none;
    border: none;
    cursor: pointer;
  }

  clipboard-copy::part(button):focus-visible {
    outline: 0;
    box-shadow: var(--focus-ring);
    border-radius: var(--bs-border-radius);
  }

  clipboard-copy::part(button),
  .delete-button {
    width: 45px;
    height: var(--list-item-height);
  }

  .link-content {
    line-height: 1.2;
  }

  #noFeedsDisclaimer {
    max-width: 550px;
    margin: 2rem auto 0 auto;
  }

  #importDialog {
    --modal-body-spacing: 0;
  }
`,tG=document.createElement("template");tG.innerHTML=`
  <style>${tW}</style>

  <div id="feedsContainer" class="d-none">
    <div class="actions-container">
      <div class="input-group me-2 position-relative">
        <span class="input-group-text">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
          </svg>
        </span>

        <label for="searchInput" class="visually-hidden">Search feeds...</label>
        <input type="text" id="searchInput" class="form-control rounded-end" placeholder="Search feeds..." autocapitalize="off" autocomplete="off" style="padding-right: 38px;" />

        <button type="button" class="btn btn-default btn-sm h-100 position-absolute top-0 end-0 d-flex align-items-center justify-content-center d-none" id="searchClearBtn" style="width: 38px; z-index: 5;" aria-label="Clear search">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
          </svg>
        </button>
      </div>

      <div class="btn-group">
        <button type="button" id="editBtn" class="reorder-button btn btn-outline-primary btn-sm d-flex align-items-center gap-1" aria-label="Edit feeds">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="18" height="18" aria-hidden="true">
            <path d="M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
            <path d="M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z" fill="currentColor"/>
          </svg>
          <span class="d-none d-sm-block">Edit</span>
        </button>

        <button type="button" id="importBtn" class="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-1" aria-label="Import feeds">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512" width="20" height="20" style="transform: rotate(180deg);" aria-hidden="true">
            <path d="M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M176 272l80 80 80-80M256 48v288"/>
          </svg>
          <span class="d-none d-sm-block">Import</span>
        </button>

        <button type="button" id="exportBtn" class="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-1" aria-label="Export feeds">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512" width="20" height="20" aria-hidden="true">
            <path d="M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M176 272l80 80 80-80M256 48v288"/>
          </svg>
          <span class="d-none d-sm-block">Export</span>
        </button>
      </div>
    </div>

    <ul class="list-group" id="feedsList"></ul>
  </div>

  <div id="noFeedsDisclaimer" class="text-center d-none">
    <p>
      There are no feeds to display. Add a feed by entering a feed URL in the input above or by importing feeds using the button below.
    </p>

    <p>
      <button type="button" id="importAltBtn" class="btn btn-outline-primary d-inline-flex align-items-center justify-content-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512" width="18" height="18" style="transform: rotate(180deg);" aria-hidden="true">
          <path d="M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
          <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M176 272l80 80 80-80M256 48v288"/>
        </svg>
        Import feeds
      </button>
    </p>
  </div>

  <modal-element id="importDialog">
    <h2 slot="title" class="h5 m-0">Import feeds</h2>
    <import-feeds></import-feeds>
  </modal-element>

  <modal-element id="exportDialog">
    <h2 slot="title" class="h5 m-0">Export feeds</h2>
    <export-feeds></export-feeds>
  </modal-element>
`;class tK extends HTMLElement{#H=!1;#q=null;#V=null;#U=null;#$=null;#Y=null;#X=null;#W=null;#G=null;#K=null;#J=null;#Z=null;#Q=null;#ee=null;constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(tG.content.cloneNode(!0))),this.shadowRoot.adoptedStyleSheets=V,this.#q=this.shadowRoot.getElementById("feedsContainer"),this.#V=this.shadowRoot.getElementById("feedsList"),this.#U=this.shadowRoot.getElementById("editBtn"),this.#$=this.shadowRoot.getElementById("importBtn"),this.#Y=this.shadowRoot.getElementById("importAltBtn"),this.#X=this.shadowRoot.getElementById("exportBtn"),this.#W=this.shadowRoot.getElementById("searchInput"),this.#G=this.shadowRoot.getElementById("searchClearBtn"),this.#K=this.shadowRoot.getElementById("importDialog"),this.#J=this.shadowRoot.getElementById("exportDialog"),this.#Z=this.shadowRoot.querySelector("import-feeds"),this.#Q=this.shadowRoot.querySelector("export-feeds"),this.#ee=this.shadowRoot.getElementById("noFeedsDisclaimer")}async connectedCallback(){let{value:e=[]}=await G();e.forEach(e=>this.#et(e)),this.#eo(),this.#V.addEventListener("click",this.#ei),this.#U.addEventListener("click",this.#en),this.#Y.addEventListener("click",this.#er),this.#$.addEventListener("click",this.#er),this.#X.addEventListener("click",this.#ea),this.#W.addEventListener("input",this.#es),this.#G.addEventListener("click",this.#el),this.#K.addEventListener("modal-open",this.#ed),this.#J.addEventListener("modal-open",this.#ec),this.#J.addEventListener("modal-close",this.#eh),this.addEventListener("feeds-imported",this.#eu),document.addEventListener("feeds-updated",this.#ep),new tT(this.#V,{animation:150,handle:".sort-handler",onEnd:async e=>{let t=Array.prototype.map.call(e.to.querySelectorAll("li"),e=>({url:e.getAttribute("data-url"),title:e.getAttribute("data-title")||""}));await K(t,!1)}})}disconnectedCallback(){this.#V.removeEventListener("click",this.#ei),this.#U.removeEventListener("click",this.#en),this.#$.removeEventListener("click",this.#er),this.#Y.removeEventListener("click",this.#er),this.#X.removeEventListener("click",this.#ea),this.#W.removeEventListener("input",this.#es),this.#G.removeEventListener("click",this.#el),this.#K.removeEventListener("modal-open",this.#ed),this.#J.removeEventListener("modal-open",this.#ec),this.#J.removeEventListener("modal-close",this.#eh),this.removeEventListener("feeds-imported",this.#eu),document.removeEventListener("feeds-updated",this.#ep)}#em=(e="")=>{let t=this.#V.querySelectorAll("[data-url]");0!==t.length&&t.forEach(t=>{let o=(t.getAttribute("data-url")||"").toLowerCase(),i=(t.getAttribute("data-title")||"").toLowerCase(),n=e.trim().toLowerCase();t.hidden=!(o.includes(n)||i.includes(n))})};#ef=((e,t=0,o=!1)=>{let i=null;if("function"!=typeof e)throw TypeError("Expected a function for first argument");return(...n)=>{clearTimeout(i),o&&!i&&e(...n),i=setTimeout(()=>{i=null,o||e(...n)},t)}})(this.#em,250);#es=e=>{let t=e.target.value;return this.#G.classList.toggle("d-none",!t),this.#ef(t)};#el=()=>{this.#W.value="",this.#W.dispatchEvent(new Event("input"))};#en=e=>{this.#H=!this.#H,e.currentTarget.classList.toggle("active"),this.shadowRoot.querySelectorAll(".sort-handler, .delete-button, clipboard-copy").forEach(e=>{e.hidden=!e.hidden})};#er=()=>{this.#K.open=!0};#ea=()=>{this.#J.open=!0};#ed=()=>{try{this.#Z.shadowRoot.querySelector("tab-group").selectTabByIndex(0),this.#Z.shadowRoot.querySelector("textarea").value=""}catch{}};#ec=async()=>{let{value:e=[]}=await G();this.#Q.feeds=e,this.#Q.setAttribute("visible","")};#eh=()=>{this.#Q.removeAttribute("visible")};#eu=()=>{this.#K.open=!1};#ep=e=>{if("delete"===e.detail.action&&this.#eg(e.detail.feed),"create"===e.detail.action&&(this.#et(e.detail.feed),this.#W.value&&(this.#W.value="",this.#em(""))),"update"===e.detail.action){let{url:t,title:o}=e.detail.feed,i=this.#V.querySelector(`[data-url="${t}"]`);if(i){let e=i.querySelector(".link-content");i.setAttribute("data-title",o||""),e&&(e.innerHTML=o?`${o}<br><small class="text-muted">${t}</small>`:t)}}};#ei=e=>{let t=e.target,o=t.closest("button.delete-button"),i=t.closest("a.link");if(!i&&!o)return;let n=t.closest("li").getAttribute("data-url");o&&window.confirm(`Are you sure you want to delete feed "${n}"?`)&&Z(n),i&&(e.preventDefault(),document.querySelector("feed-reader").feedUrl=n)};#et(e){let{url:t,title:o}=e,i=document.createElement("a");i.className="link text-decoration-none d-flex align-items-center h-100",i.style.flex="1",i.style.minWidth=0,i.style.color="inherit",i.href=t;let n=document.createElement("div");n.className="text-truncate link-content",n.innerHTML=o?`${o}<br><small class="text-muted">${t}</small>`:t;let r=document.createElement("clipboard-copy");r.setAttribute("value",t),r.hidden=this.#H,r.innerHTML=`
      <span slot="copy" class="opacity-75">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
          <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
        </svg>
        <span class="visually-hidden">Copy</span>
      </span>
      <span slot="success">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-clipboard-check" viewBox="0 0 16 16" aria-hidden="true">
          <path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
          <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
          <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
        </svg>
        <span class="visually-hidden">Copied</span>
      </span>
      <span slot="error">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-clipboard-x" viewBox="0 0 16 16" aria-hidden="true">
          <path fill-rule="evenodd" d="M6.146 7.146a.5.5 0 0 1 .708 0L8 8.293l1.146-1.147a.5.5 0 1 1 .708.708L8.707 9l1.147 1.146a.5.5 0 0 1-.708.708L8 9.707l-1.146 1.147a.5.5 0 0 1-.708-.708L7.293 9 6.146 7.854a.5.5 0 0 1 0-.708"/>
          <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
          <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
        </svg>
        <span class="visually-hidden">Error copying</span>
      </span>
    `;let a=document.createElement("button");a.type="button",a.hidden=!this.#H,a.className="delete-button btn btn-default text-danger p-0",a.style.lineHeight="1",a.setAttribute("aria-label","Delete feed"),a.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5Zm-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5ZM4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z"/>
      </svg>
    `;let s=document.createElement("li");s.className="list-group-item p-0 d-flex justify-content-between align-items-center",s.style.height="var(--list-item-height)",s.setAttribute("data-url",t||""),s.setAttribute("data-title",o||"");let l=document.createElement("div");l.hidden=!this.#H,l.className="sort-handler text-primary",l.setAttribute("aria-label","Reorder feed"),l.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24" aria-hidden="true">
        <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M96 256h320M96 176h320M96 336h320"/>
      </svg>
    `,i.appendChild(n),s.appendChild(l),s.appendChild(i),s.appendChild(r),s.appendChild(a),this.#V.appendChild(s),this.#eo()}#eg(e){let t=this.#V.querySelector(`[data-url="${e.url}"]`);t&&t.remove(),this.#eo()}async #eo(){let{value:e=[]}=await G();this.#q.classList.toggle("d-none",0===e.length),this.#ee.classList.toggle("d-none",e.length>0)}}window.customElements.get("feeds-list")||window.customElements.define("feeds-list",tK);const tJ=new Map,tZ=async(e,t={})=>{let o=tJ.get(e);if(o)return o;let i=await fetch("https://api.rss2json.com/v1/api.json?rss_url="+e,t);if(!i.ok)throw Error("Error fetching data");let n=await i.json();return tJ.set(e,n),n},tQ=`
  :host {
    display: block;
  }

  img[src=""] {
    display: none !important;
  }

  .thumbnail {
    display: block;
    object-fit: cover;
    min-width: 90px;
    width: 90px;
  }

  @media (min-width: 500px) {
    .thumbnail {
      min-width: 120px;
      width: 120px;
    }
  }

  .feed-description-viewer img,
  .feed-description-viewer video {
    max-width: 100%;
    height: auto;
  }

  details summary {
    transition: margin 0.1s ease-out;
  }

  details[open] summary {
    margin-bottom: 0.75rem;
  }

  details:not([open]):not(.card details):last-child summary {
    margin-bottom: 1rem;
  }

  #spinner,
  #error {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    width: 100%;
    height: 100%;
    padding: 1rem;
    text-align: center;
    color: var(--body-color);
  }

  #feedsReaderModal {
    --modal-border-radius: 0;
    --body-max-width: 75rem;
  }

  @supports (color: rgb(from white r g b)) {
    #feedsReaderModal {
      --modal-background-color: rgb(from var(--body-bg) r g b / 0.75);
    }
  }

  #feedsReaderModal::part(header) {
    gap: 1rem;
    width: 100%;
    max-width: var(--body-max-width);
    margin: 0 auto;
    justify-content: space-between;
  }

  #feedsReaderModal::part(title) {
    min-width: 0;
  }

  #feedsReaderModal .modal-body {
    position: relative;
    max-width: var(--body-max-width);
    margin: 0 auto;
    min-height: 100%;
  }

  #feedsViewer {
    padding: 0 1rem;
  }

  @media screen and (max-width: 1200px) {
    #feedsViewer {
      padding: 0;
    }
  }

  @media (prefers-color-scheme: dark) {
    #feedsReaderModal::part(header) {
      border-color: var(--bs-gray-700);
    }
  }
`,t0=document.createElement("template");t0.innerHTML=`
  <style>${tQ}</style>

  <modal-element fullscreen no-animations closed-by="closerequest" id="feedsReaderModal">
    <h2 slot="title" id="feedTitle" class="h5 mb-0 text-truncate">

    </h2>

    <div class="modal-body">
      <div id="spinner" class="d-none">
        <span class="spinner-border" aria-hidden="true"></span>
        <span role="status">Please wait...</span>
      </div>

      <div id="error" class="d-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" viewBox="0 0 16 16">
          <path d="m9.97 4.88.953 3.811C10.159 8.878 9.14 9 8 9c-1.14 0-2.158-.122-2.923-.309L6.03 4.88C6.635 4.957 7.3 5 8 5s1.365-.043 1.97-.12zm-.245-.978L8.97.88C8.718-.13 7.282-.13 7.03.88L6.275 3.9C6.8 3.965 7.382 4 8 4c.618 0 1.2-.036 1.725-.098zm4.396 8.613a.5.5 0 0 1 .037.96l-6 2a.5.5 0 0 1-.316 0l-6-2a.5.5 0 0 1 .037-.96l2.391-.598.565-2.257c.862.212 1.964.339 3.165.339s2.303-.127 3.165-.339l.565 2.257 2.391.598z"/>
        </svg>
        There was an error while fetching the feed.
      </div>

      <div id="feedsViewer"></div>
    </div>
  </modal-element>
`;class t1 extends HTMLElement{#eb=null;#ev=null;#ey=null;#ew=null;#eE=null;constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(t0.content.cloneNode(!0))),this.#eb=this.shadowRoot.getElementById("spinner"),this.#ev=this.shadowRoot.querySelector("modal-element"),this.#ey=this.#ev.querySelector("#feedTitle"),this.#ew=this.shadowRoot.getElementById("feedsViewer"),this.#eE=this.shadowRoot.getElementById("error"),this.shadowRoot.adoptedStyleSheets=V}static get observedAttributes(){return["feed-url"]}attributeChangedCallback(e){"feed-url"===e&&(this.feedUrl?this.#ex(this.feedUrl):this.#eS())}connectedCallback(){this.#ev.addEventListener("modal-close",this.#eC)}disconnectedCallback(){this.#ev.removeEventListener("modal-close",this.#eC)}get feedUrl(){return this.getAttribute("feed-url")}set feedUrl(e){e?this.setAttribute("feed-url",e):this.removeAttribute("feed-url")}#ex(e){this.#ev.open=!0,this.#eA(e)}#eS(){this.#ev.open=!1}#eC=()=>{e&&e.abort(),this.#ek(),this.feedUrl=null};#ek(){this.#ew.querySelectorAll(".card").forEach(e=>e.remove()),this.#ey.innerHTML="",this.#eb.classList.add("d-none"),this.#eE.classList.add("d-none")}async #eA(t){this.#eb.classList.remove("d-none"),e=new AbortController;try{let o=await tZ(t,{signal:e.signal}),{value:i=[]}=await G(),n=i.find(e=>e.url===t);n&&!n.title&&await J({url:t,title:o.feed.title||""}),this.#ey.textContent=o.feed.title||t,o.items.forEach(e=>{this.#ew.insertAdjacentHTML("beforeend",this.#eL(e))})}catch(e){"AbortError"!==e.name&&(console.error(e),this.#ey.textContent="",this.#eE.classList.remove("d-none"))}finally{this.#eb.classList.add("d-none")}}#eL(e){let{link:t,title:o,description:i,author:n,pubDate:r,thumbnail:a}=e,s="";try{s=new Intl.DateTimeFormat("en-US",{dateStyle:"medium"}).format(new Date(r))}catch{s="-"}return`
      <div class="card mb-3">
        <div class="card-body">
          <a href="${t}" target="_blank" rel="noreferrer noopener" class="d-flex justify-content-between gap-3 text-decoration-none" style="color: inherit;">
            <div style="min-width: 0;">
              <h5 class="card-title h6">${o}</h5>
              <p class="text-muted text-truncate"><small>${s} ${n?`&bull; ${n}`:""}</small></p>
            </div>

            <img src="${a}" alt="${o}" width="120" height="70" class="thumbnail rounded" loading="lazy" />
          </a>

          <details>
            <summary>Read more...</summary>
            <div class="feed-description-viewer">
              ${i}
            </div>
          </details>
        </div>
      </div>
    `}}window.customElements.get("feed-reader")||window.customElements.define("feed-reader",t1),document.adoptedStyleSheets=V;
//# sourceMappingURL=rss-feed-reader.68f130d4.js.map
