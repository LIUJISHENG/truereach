function Gt(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function Jf(t,e,n,r){function i(o){return o instanceof n?o:new n(function(s){s(o)})}return new(n||(n=Promise))(function(o,s){function a(f){try{l(r.next(f))}catch(c){s(c)}}function u(f){try{l(r.throw(f))}catch(c){s(c)}}function l(f){f.done?o(f.value):i(f.value).then(a,u)}l((r=r.apply(t,[])).next())})}function eh(t,e){var n={label:0,sent:function(){if(o[0]&1)throw o[1];return o[1]},trys:[],ops:[]},r,i,o,s;return s={next:a(0),throw:a(1),return:a(2)},typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(l){return function(f){return u([l,f])}}function u(l){if(r)throw new TypeError("Generator is already executing.");for(;n;)try{if(r=1,i&&(o=l[0]&2?i.return:l[0]?i.throw||((o=i.return)&&o.call(i),0):i.next)&&!(o=o.call(i,l[1])).done)return o;switch(i=0,o&&(l=[l[0]&2,o.value]),l[0]){case 0:case 1:o=l;break;case 4:return n.label++,{value:l[1],done:!1};case 5:n.label++,i=l[1],l=[0];continue;case 7:l=n.ops.pop(),n.trys.pop();continue;default:if(o=n.trys,!(o=o.length>0&&o[o.length-1])&&(l[0]===6||l[0]===2)){n=0;continue}if(l[0]===3&&(!o||l[1]>o[0]&&l[1]<o[3])){n.label=l[1];break}if(l[0]===6&&n.label<o[1]){n.label=o[1],o=l;break}if(o&&n.label<o[2]){n.label=o[2],n.ops.push(l);break}o[2]&&n.ops.pop(),n.trys.pop();continue}l=e.call(t,n)}catch(f){l=[6,f],i=0}finally{r=o=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function pa(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),i,o=[],s;try{for(;(e===void 0||e-- >0)&&!(i=r.next()).done;)o.push(i.value)}catch(a){s={error:a}}finally{try{i&&!i.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return o}function _a(t,e,n){if(arguments.length===2)for(var r=0,i=e.length,o;r<i;r++)(o||!(r in e))&&(o||(o=Array.prototype.slice.call(e,0,r)),o[r]=e[r]);return t.concat(o||Array.prototype.slice.call(e))}function th(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Rs={exports:{}},Gi={exports:{}},Wr={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=n;function n(r){return r&&typeof r.length=="number"&&r.length>=0&&r.length%1===0}t.exports=e.default})(Wr,Wr.exports);var ct={},Cs={exports:{}},xs={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(n){return function(){for(var r=[],i=arguments.length;i--;)r[i]=arguments[i];var o=r.pop();return n.call(this,r,o)}},t.exports=e.default})(xs,xs.exports);var hn={};Object.defineProperty(hn,"__esModule",{value:!0});hn.fallback=nh;hn.wrap=rh;var Fp=hn.hasQueueMicrotask=typeof queueMicrotask=="function"&&queueMicrotask,Bp=hn.hasSetImmediate=typeof setImmediate=="function"&&setImmediate,Dp=hn.hasNextTick=typeof process=="object"&&typeof process.nextTick=="function";function nh(t){setTimeout(t,0)}function rh(t){return function(e){for(var n=[],r=arguments.length-1;r-- >0;)n[r]=arguments[r+1];return t(function(){return e.apply(void 0,n)})}}var Nr;Fp?Nr=queueMicrotask:Bp?Nr=setImmediate:Dp?Nr=process.nextTick:Nr=nh;hn.default=rh(Nr);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var n=xs.exports,r=a(n),i=hn,o=a(i),s=ct;function a(c){return c&&c.__esModule?c:{default:c}}function u(c){return(0,s.isAsync)(c)?function(){for(var h=[],d=arguments.length;d--;)h[d]=arguments[d];var p=h.pop(),_=c.apply(this,h);return l(_,p)}:(0,r.default)(function(h,d){var p;try{p=c.apply(this,h)}catch(_){return d(_)}if(p&&typeof p.then=="function")return l(p,d);d(null,p)})}function l(c,h){return c.then(function(d){f(h,null,d)},function(d){f(h,d&&d.message?d:new Error(d))})}function f(c,h,d){try{c(h,d)}catch(p){(0,o.default)(function(_){throw _},p)}}t.exports=e.default})(Cs,Cs.exports);Object.defineProperty(ct,"__esModule",{value:!0});ct.isAsyncIterable=ct.isAsyncGenerator=ct.isAsync=void 0;var Lp=Cs.exports,wp=Up(Lp);function Up(t){return t&&t.__esModule?t:{default:t}}function ih(t){return t[Symbol.toStringTag]==="AsyncFunction"}function kp(t){return t[Symbol.toStringTag]==="AsyncGenerator"}function zp(t){return typeof t[Symbol.asyncIterator]=="function"}function Vp(t){if(typeof t!="function")throw new Error("expected a function");return ih(t)?(0,wp.default)(t):t}ct.default=Vp;ct.isAsync=ih;ct.isAsyncGenerator=kp;ct.isAsyncIterable=zp;var Tn={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=n;function n(r,i){if(i===void 0&&(i=r.length),!i)throw new Error("arity is undefined");function o(){for(var s=this,a=[],u=arguments.length;u--;)a[u]=arguments[u];return typeof a[i-1]=="function"?r.apply(this,a):new Promise(function(l,f){a[i-1]=function(c){for(var h=[],d=arguments.length-1;d-- >0;)h[d]=arguments[d+1];if(c)return f(c);l(h.length>1?h:h[0])},r.apply(s,a)})}return o}t.exports=e.default})(Tn,Tn.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=Wr.exports,r=u(n),i=ct,o=u(i),s=Tn.exports,a=u(s);function u(l){return l&&l.__esModule?l:{default:l}}e.default=(0,a.default)(function(l,f,c){var h=(0,r.default)(f)?[]:{};l(f,function(d,p,_){(0,o.default)(d)(function(g){for(var A,T=[],x=arguments.length-1;x-- >0;)T[x]=arguments[x+1];T.length<2&&(A=T,T=A[0]),h[p]=T,_(g)})},function(d){return c(d,h)})},3),t.exports=e.default})(Gi,Gi.exports);var bs={exports:{}},Ki={exports:{}},Is={exports:{}},jr={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=n;function n(r){function i(){for(var o=[],s=arguments.length;s--;)o[s]=arguments[s];if(r!==null){var a=r;r=null,a.apply(this,o)}}return Object.assign(i,r),i}t.exports=e.default})(jr,jr.exports);var Os={exports:{}},Ms={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(n){return n[Symbol.iterator]&&n[Symbol.iterator]()},t.exports=e.default})(Ms,Ms.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=f;var n=Wr.exports,r=s(n),i=Ms.exports,o=s(i);function s(c){return c&&c.__esModule?c:{default:c}}function a(c){var h=-1,d=c.length;return function(){return++h<d?{value:c[h],key:h}:null}}function u(c){var h=-1;return function(){var p=c.next();return p.done?null:(h++,{value:p.value,key:h})}}function l(c){var h=c?Object.keys(c):[],d=-1,p=h.length;return function _(){var g=h[++d];return g==="__proto__"?_():d<p?{value:c[g],key:g}:null}}function f(c){if((0,r.default)(c))return a(c);var h=(0,o.default)(c);return h?u(h):l(c)}t.exports=e.default})(Os,Os.exports);var $r={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=n;function n(r){return function(){for(var i=[],o=arguments.length;o--;)i[o]=arguments[o];if(r===null)throw new Error("Callback was already called.");var s=r;r=null,s.apply(this,i)}}t.exports=e.default})($r,$r.exports);var Ps={exports:{}},Yr={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n={};e.default=n,t.exports=e.default})(Yr,Yr.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=o;var n=Yr.exports,r=i(n);function i(s){return s&&s.__esModule?s:{default:s}}function o(s,a,u,l){var f=!1,c=!1,h=!1,d=0,p=0;function _(){d>=a||h||f||(h=!0,s.next().then(function(T){var x=T.value,P=T.done;if(!(c||f)){if(h=!1,P){f=!0,d<=0&&l(null);return}d++,u(x,p,g),p++,_()}}).catch(A))}function g(T,x){if(d-=1,!c){if(T)return A(T);if(T===!1){f=!0,c=!0;return}if(x===r.default||f&&d<=0)return f=!0,l(null);_()}}function A(T){c||(h=!1,f=!0,l(T))}_()}t.exports=e.default})(Ps,Ps.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=jr.exports,r=d(n),i=Os.exports,o=d(i),s=$r.exports,a=d(s),u=ct,l=Ps.exports,f=d(l),c=Yr.exports,h=d(c);function d(p){return p&&p.__esModule?p:{default:p}}e.default=function(p){return function(_,g,A){if(A=(0,r.default)(A),p<=0)throw new RangeError("concurrency limit cannot be less than 1");if(!_)return A(null);if((0,u.isAsyncGenerator)(_))return(0,f.default)(_,p,g,A);if((0,u.isAsyncIterable)(_))return(0,f.default)(_[Symbol.asyncIterator](),p,g,A);var T=(0,o.default)(_),x=!1,P=!1,B=0,D=!1;function k(K,H){if(!P)if(B-=1,K)x=!0,A(K);else if(K===!1)x=!0,P=!0;else{if(H===h.default||x&&B<=0)return x=!0,A(null);D||z()}}function z(){for(D=!0;B<p&&!x;){var K=T();if(K===null){x=!0,B<=0&&A(null);return}B+=1,g(K.value,K.key,(0,a.default)(k))}D=!1}z()}},t.exports=e.default})(Is,Is.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=Is.exports,r=u(n),i=ct,o=u(i),s=Tn.exports,a=u(s);function u(f){return f&&f.__esModule?f:{default:f}}function l(f,c,h,d){return(0,r.default)(c)(f,(0,o.default)(h),d)}e.default=(0,a.default)(l,4),t.exports=e.default})(Ki,Ki.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=Ki.exports,r=s(n),i=Tn.exports,o=s(i);function s(u){return u&&u.__esModule?u:{default:u}}function a(u,l,f){return(0,r.default)(u,1,l,f)}e.default=(0,o.default)(a,3),t.exports=e.default})(bs,bs.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=a;var n=Gi.exports,r=s(n),i=bs.exports,o=s(i);function s(u){return u&&u.__esModule?u:{default:u}}function a(u,l){return(0,r.default)(o.default,u,l)}t.exports=e.default})(Rs,Rs.exports);var Co=th(Rs.exports),Lt=(function(){function t(){this.args=[],this.tasks=[]}return t.prototype.call=function(){for(var e=arguments,n=[],r=0;r<arguments.length;r++)n[r]=e[r];return this.args=n,Co(this.tasks)},t.prototype.tap=function(e,n){var r=this;this.tasks.push(function(i){n.apply(void 0,_a([],pa(r.args),!1)),i(null,e)})},t})(),lu={exports:{}},Ns={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=Wr.exports,r=g(n),i=Yr.exports,o=g(i),s=Ki.exports,a=g(s),u=jr.exports,l=g(u),f=$r.exports,c=g(f),h=ct,d=g(h),p=Tn.exports,_=g(p);function g(P){return P&&P.__esModule?P:{default:P}}function A(P,B,D){D=(0,l.default)(D);var k=0,z=0,K=P.length,H=!1;K===0&&D(null);function w(v,C){v===!1&&(H=!0),H!==!0&&(v?D(v):(++z===K||C===o.default)&&D(null))}for(;k<K;k++)B(P[k],k,(0,c.default)(w))}function T(P,B,D){return(0,a.default)(P,1/0,B,D)}function x(P,B,D){var k=(0,r.default)(P)?A:T;return k(P,(0,d.default)(B),D)}e.default=(0,_.default)(x,3),t.exports=e.default})(Ns,Ns.exports);(function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default=a;var n=Ns.exports,r=s(n),i=Gi.exports,o=s(i);function s(u){return u&&u.__esModule?u:{default:u}}function a(u,l){return(0,o.default)(r.default,u,l)}t.exports=e.default})(lu,lu.exports);var Fs={exports:{}};(function(t,e){Object.defineProperty(e,"__esModule",{value:!0});var n=jr.exports,r=f(n),i=$r.exports,o=f(i),s=ct,a=f(s),u=Tn.exports,l=f(u);function f(h){return h&&h.__esModule?h:{default:h}}function c(h,d){if(d=(0,r.default)(d),!Array.isArray(h))return d(new Error("First argument to waterfall must be an array of functions"));if(!h.length)return d();var p=0;function _(A){var T=(0,a.default)(h[p++]);T.apply(void 0,A.concat([(0,o.default)(g)]))}function g(A){for(var T=[],x=arguments.length-1;x-- >0;)T[x]=arguments[x+1];if(A!==!1){if(A||p===h.length)return d.apply(void 0,[A].concat(T));_(T)}}_([])}e.default=(0,l.default)(c),t.exports=e.default})(Fs,Fs.exports);var Hp=th(Fs.exports),cu=(function(){function t(){this.tasks=[]}return t.prototype.call=function(){return Co(this.tasks)},t.prototype.tap=function(e,n){this.tasks.push(function(r){var i=n();r(i,e)})},t})(),Vo=(function(){function t(){this.args=[],this.tasks=[]}return t.prototype.promise=function(){for(var e=arguments,n=[],r=0;r<arguments.length;r++)n[r]=e[r];return this.args=n,Co(this.tasks)},t.prototype.tapPromise=function(e,n){var r=this;this.tasks.push(function(i){return Jf(r,void 0,void 0,function(){return eh(this,function(o){switch(o.label){case 0:return[4,n.apply(void 0,_a([],pa(this.args),!1))];case 1:return o.sent(),i(null,e),[2]}})})})},t})(),Xp=(function(){function t(){this.args=[],this.tasks=[]}return t.prototype.promise=function(){for(var e=arguments,n=[],r=0;r<arguments.length;r++)n[r]=e[r];return this.args=n,Co(this.tasks)},t.prototype.tapPromise=function(e,n){var r=this;this.tasks.push(function(i){return Jf(r,void 0,void 0,function(){var o;return eh(this,function(s){switch(s.label){case 0:return[4,n.apply(void 0,_a([],pa(this.args),!1))];case 1:return o=s.sent(),i(o,e),[2]}})})})},t})(),Wp=(function(){function t(){this.tasks=[]}return t.prototype.promise=function(){return Hp(this.tasks)},t.prototype.tapPromise=function(e,n){this.tasks.length===0?this.tasks.push(function(r){n().then(function(i){r(null,i)})}):this.tasks.push(function(r,i){n(r).then(function(o){i(null,o)})})},t})(),Li={REGISTERED_PROTOCOLS:{}},jp=Object.defineProperty,$p=Object.defineProperties,Yp=Object.getOwnPropertyDescriptors,fu=Object.getOwnPropertySymbols,Zp=Object.prototype.hasOwnProperty,Gp=Object.prototype.propertyIsEnumerable,hu=(t,e,n)=>e in t?jp(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,va=(t,e)=>{for(var n in e||(e={}))Zp.call(e,n)&&hu(t,n,e[n]);if(fu)for(var n of fu(e))Gp.call(e,n)&&hu(t,n,e[n]);return t},ga=(t,e)=>$p(t,Yp(e)),ma=t=>Li.REGISTERED_PROTOCOLS[t.substring(0,t.indexOf("://"))],Kp=class extends Error{constructor(t,e,n,r){super(`AJAXError: ${e} (${t}): ${n}`),this.status=t,this.statusText=e,this.url=n,this.body=r}};function oh(t,e){const n=new XMLHttpRequest,r=Array.isArray(t.url)?t.url[0]:t.url;n.open(t.method||"GET",r,!0),t.type==="arrayBuffer"&&(n.responseType="arraybuffer");for(const i in t.headers)t.headers.hasOwnProperty(i)&&n.setRequestHeader(i,t.headers[i]);return t.type==="json"&&(n.responseType="text",n.setRequestHeader("Accept","application/json")),n.withCredentials=t.credentials==="include",n.onerror=()=>{e(new Error(n.statusText))},n.onload=()=>{if((n.status>=200&&n.status<300||n.status===0)&&n.response!==null){let i=n.response;if(t.type==="json")try{i=JSON.parse(n.response)}catch(o){return e(o)}e(null,i,n.getResponseHeader("Cache-Control"),n.getResponseHeader("Expires"),n)}else{const i=new Blob([n.response],{type:n.getResponseHeader("Content-Type")});e(new Kp(n.status,n.statusText,r.toString(),i))}},n.cancel=n.abort,n.send(t.body),n}function qp(t){return new Promise((e,n)=>{oh(t,(r,i,o,s,a)=>{r?n({err:r,data:null,xhr:a}):e({err:null,data:i,cacheControl:o,expires:s,xhr:a})})})}function Ea(t,e){return oh(t,e)}var Qp=(t,e)=>(ma(t.url)||Ea)(ga(va({},t),{type:"json"}),e),ya=(t,e)=>(ma(t.url)||Ea)(ga(va({},t),{type:"arrayBuffer"}),e),Jp=(t,e)=>Ea(ga(va({},t),{method:"GET"}),e),du="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVQYV2NgAAIAAAUAAarVyFEAAAAASUVORK5CYII=";function sh(t,e){const n=new window.Image,r=window.URL||window.webkitURL;n.crossOrigin="anonymous",n.onload=()=>{e(null,n),r.revokeObjectURL(n.src),n.onload=null,window.requestAnimationFrame(()=>{n.src=du})},n.onerror=()=>e(new Error("Could not load image. Please make sure to use a supported image type such as PNG or JPEG. Note that SVGs are not supported."));const i=new Blob([new Uint8Array(t)],{type:"image/png"});n.src=t.byteLength?r.createObjectURL(i):du}function ah(t,e){const n=new Blob([new Uint8Array(t)],{type:"image/png"});createImageBitmap(n).then(r=>{e(null,r)}).catch(r=>{e(new Error(`Could not load image because of ${r.message}. Please make sure to use a supported image type such as PNG or JPEG. Note that SVGs are not supported.`))})}var Bs=(t,e,n)=>{const r=(i,o)=>{if(i)e(i);else if(o){const s=typeof createImageBitmap=="function",a=n?n(o):o;s?ah(a,e):sh(a,e)}};return t.type==="json"?Qp(t,r):ya(t,r)},e_=(t,e)=>{typeof createImageBitmap=="function"?ah(t,e):sh(t,e)},Aa=(t=>(t.CENTER="center",t.TOP="top",t["TOP-LEFT"]="top-left",t["TOP-RIGHT"]="top-right",t.BOTTOM="bottom",t["BOTTOM-LEFT"]="bottom-left",t["BOTTOM-RIGHT"]="bottom-right",t["BOTTOM-CENTER"]="bottom-center",t.LEFT="left",t.RIGHT="right",t))(Aa||{}),qi={center:"translate(-50%,-50%)",top:"translate(-50%,0)","top-left":"translate(0,0)","top-right":"translate(-100%,0)",bottom:"translate(-50%,-100%)","bottom-left":"translate(0,-100%)","bottom-right":"translate(-100%,-100%)","bottom-center":"translate(-50%,-100%)",left:"translate(0,-50%)",right:"translate(-100%,-50%)"};function uh(t,e,n){const r=t.classList;for(const i in qi)qi.hasOwnProperty(i)&&r.remove(`l7-${n}-anchor-${i}`);r.add(`l7-${n}-anchor-${e}`)}var pu={white:[255,255,255],black:[0,0,0],red:[255,0,0],green:[0,128,0],blue:[0,0,255],yellow:[255,255,0],cyan:[0,255,255],magenta:[255,0,255],gray:[128,128,128],grey:[128,128,128],silver:[192,192,192],maroon:[128,0,0],olive:[128,128,0],lime:[0,255,0],aqua:[0,255,255],teal:[0,128,128],navy:[0,0,128],fuchsia:[255,0,255],purple:[128,0,128],orange:[255,165,0],pink:[255,192,203],aliceblue:[240,248,255],antiquewhite:[250,235,215],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],blanchedalmond:[255,235,205],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],greenyellow:[173,255,47],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],limegreen:[50,205,50],linen:[250,240,230],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],oldlace:[253,245,230],olivedrab:[107,142,35],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],plum:[221,160,221],powderblue:[176,224,230],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],thistle:[216,191,216],tomato:[255,99,71],transparent:[0,0,0],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],whitesmoke:[245,245,245],yellowgreen:[154,205,50]};function t_(t){let e=0,n=0,r=0,i=1;if(t.length===4)e=parseInt(t[1]+t[1],16),n=parseInt(t[2]+t[2],16),r=parseInt(t[3]+t[3],16);else if(t.length===5)e=parseInt(t[1]+t[1],16),n=parseInt(t[2]+t[2],16),r=parseInt(t[3]+t[3],16),i=parseInt(t[4]+t[4],16)/255;else if(t.length===7)e=parseInt(t.slice(1,3),16),n=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);else if(t.length===9)e=parseInt(t.slice(1,3),16),n=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16),i=parseInt(t.slice(7,9),16)/255;else return null;return isNaN(e)||isNaN(n)||isNaN(r)?null:{r:e,g:n,b:r,opacity:i}}function n_(t){const e=t.match(/rgba?\s*\(\s*(\d+(?:\.\d+)?%?)\s*[,\s]\s*(\d+(?:\.\d+)?%?)\s*[,\s]\s*(\d+(?:\.\d+)?%?)\s*(?:[,/]\s*(\d*\.?\d+%?))?\s*\)/i);if(!e)return null;const n=Ho(e[1]),r=Ho(e[2]),i=Ho(e[3]);let o=1;return e[4]!==void 0&&(o=lh(e[4])),n===null||r===null||i===null?null:{r:n,g:r,b:i,opacity:o}}function r_(t){const e=t.match(/hsla?\s*\(\s*(\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)%\s*[,\s]\s*(\d+(?:\.\d+)?)%\s*(?:[,/]\s*(\d*\.?\d+%?))?\s*\)/i);if(!e)return null;const n=parseFloat(e[1]),r=parseFloat(e[2])/100,i=parseFloat(e[3])/100;let o=1;e[4]!==void 0&&(o=lh(e[4]));const{r:s,g:a,b:u}=i_(n,r,i);return{r:s,g:a,b:u,opacity:o}}function Ho(t){if(t.endsWith("%")){const n=parseFloat(t);return isNaN(n)?null:Math.round(n/100*255)}const e=parseFloat(t);return isNaN(e)?null:Math.min(255,Math.max(0,Math.round(e)))}function lh(t){return t.endsWith("%")?parseFloat(t)/100:parseFloat(t)}function i_(t,e,n){if(t=(t%360+360)%360,e===0)return{r:Math.round(n*255),g:Math.round(n*255),b:Math.round(n*255)};const r=(s,a,u)=>(u<0&&(u+=1),u>1&&(u-=1),u<1/6?s+(a-s)*6*u:u<1/2?a:u<2/3?s+(a-s)*(2/3-u)*6:s),i=n<.5?n*(1+e):n+e-n*e,o=2*n-i;return{r:Math.round(r(o,i,t/360+1/3)*255),g:Math.round(r(o,i,t/360)*255),b:Math.round(r(o,i,t/360-1/3)*255)}}function ch(t){if(!t||typeof t!="string")return null;const e=t.trim().toLowerCase();if(e.startsWith("#"))return t_(e);if(e.startsWith("rgb"))return n_(e);if(e.startsWith("hsl"))return r_(e);if(pu[e]){const[n,r,i]=pu[e];return{r:n,g:r,b:i,opacity:e==="transparent"?0:1}}return null}function _u(t,e,n){return{r:Math.round(t.r+(e.r-t.r)*n),g:Math.round(t.g+(e.g-t.g)*n),b:Math.round(t.b+(e.b-t.b)*n),opacity:t.opacity+(e.opacity-t.opacity)*n}}function Xo(t){return t.opacity===1?`rgb(${t.r}, ${t.g}, ${t.b})`:`rgba(${t.r}, ${t.g}, ${t.b}, ${t.opacity})`}function o_(t){if(!t||t.length===0)return()=>"rgb(0, 0, 0)";const e=t.map(r=>ch(r));if(e.length===1){const r=e[0]||{r:0,g:0,b:0,opacity:1};return()=>Xo(r)}if(e.length===2){const r=e[0]||{r:0,g:0,b:0,opacity:1},i=e[1]||{r:0,g:0,b:0,opacity:1};return o=>(o=Math.max(0,Math.min(1,o)),Xo(_u(r,i,o)))}const n=e.length-1;return r=>{r=Math.max(0,Math.min(1,r));const i=r*n,o=Math.min(Math.floor(i),n-1),s=i-o,a=e[o]||{r:0,g:0,b:0,opacity:1},u=e[o+1]||{r:0,g:0,b:0,opacity:1};return Xo(_u(a,u,s))}}var fr=new Map,vu=1e3;function Ce(t){const e=fr.get(t);if(e!==void 0)return e;const n=ch(t),r=[0,0,0,0];if(n!=null&&(r[0]=n.r/255,r[1]=n.g/255,r[2]=n.b/255,r[3]=n.opacity),fr.size>=vu){const i=fr.keys(),o=Math.floor(vu/2);for(let s=0;s<o;s++){const a=i.next().value;a&&fr.delete(a)}}return fr.set(t,r.slice()),r}function yn(t){const e=t&&t[0],n=t&&t[1],r=t&&t[2];return e+n*256+r*65536-1}function qn(t){return[t+1&255,t+1>>8&255,t+1>>8>>8&255]}function s_(t){let e=window.document.createElement("canvas"),n=e.getContext("2d");e.width=256,e.height=1;let r=null;const i=n.createLinearGradient(0,0,256,1),o=t.positions[0],s=t.positions[t.positions.length-1];for(let a=0;a<t.colors.length;++a){const u=(t.positions[a]-o)/(s-o);i.addColorStop(u,t.colors[a])}return n.fillStyle=i,n.fillRect(0,0,256,1),r=new Uint8ClampedArray(n.getImageData(0,0,256,1).data),e=null,n=null,{data:r,width:256,height:1}}function a_(t,e){let n=window.document.createElement("canvas"),r=n.getContext("2d");n.width=256,n.height=1;const i=r.createLinearGradient(0,0,256,1),o=e[1]-e[0];for(let u=0;u<t.colors.length;++u){const l=Math.max((t.positions[u]-e[0])/o,0);i.addColorStop(l,t.colors[u])}r.fillStyle=i,r.fillRect(0,0,256,1);const s=r.getImageData(0,0,256,1).data,a=Ta(r,s);return n=null,r=null,a}function u_(t){let e=window.document.createElement("canvas"),n=e.getContext("2d");e.width=256,e.height=1;const r=n.createImageData(256,1);return r.data.fill(0),t.positions.forEach((i,o)=>{const s=Ce(t.colors[o]);r.data[i*4+0]=s[0]*255,r.data[i*4+1]=s[1]*255,r.data[i*4+2]=s[2]*255,r.data[i*4+3]=s[3]*255}),e=null,n=null,r}function l_(t){let e=window.document.createElement("canvas"),n=e.getContext("2d");n.globalAlpha=1,e.width=256,e.height=1;const r=256/t.colors.length;for(let s=0;s<t.colors.length;s++)n.beginPath(),n.lineWidth=2,n.strokeStyle=t.colors[s],n.moveTo(s*r,0),n.lineTo((s+1)*r,0),n.stroke();const i=n.getImageData(0,0,256,1).data,o=Ta(n,i);return e=null,n=null,o}function c_(t,e){let n=window.document.createElement("canvas"),r=n.getContext("2d");r.globalAlpha=1,n.width=256,n.height=1;const i=e[1]-e[0];t.positions.length-t.colors.length!==1&&console.warn("positions 的数字个数应当比 colors 的样式多一个,poisitions 的首尾值一般为数据的最大最新值");for(let a=0;a<t.colors.length;a++)r.beginPath(),r.lineWidth=2,r.strokeStyle=t.colors[a],r.moveTo((t.positions[a]-e[0])/i*255,0),r.lineTo((t.positions[a+1]-e[0])/i*255,0),r.stroke();const o=r.getImageData(0,0,256,1).data,s=Ta(r,o);return n=null,r=null,s}function Ta(t,e){const n=t.createImageData(256,1);for(let r=0;r<n.data.length;r+=4)n.data[r+0]=e[r+0],n.data[r+1]=e[r+1],n.data[r+2]=e[r+2],n.data[r+3]=e[r+3];return n}function Sa(t){switch(t==null?void 0:t.type){case"cat":return[0,255];default:return[0,1]}}var f_=t=>t==null,h_=t=>typeof t=="string",d_=t=>typeof t=="number"&&!isNaN(t),p_=t=>typeof t=="boolean",__=t=>typeof t=="function",fh=t=>typeof t=="object"&&t!==null,v_=t=>typeof t>"u",Qi=t=>ArrayBuffer.isView(t)&&!(t instanceof DataView),an=t=>{if(!fh(t))return!1;const e=Object.getPrototypeOf(t);return e===null||e===Object.prototype},g_=(t,e,n)=>Math.min(Math.max(t,e),n),m_=t=>[...new Set(t)],E_=(t,...e)=>{const n=new Set(e);for(let r=t.length-1;r>=0;r--)n.has(t[r])&&t.splice(r,1);return t},y_=t=>t&&t.charAt(0).toUpperCase()+t.slice(1),A_=t=>t&&t.replace(/^[_.\- ]+/,"").replace(/[_.\- ]+(\w|$)/g,(e,n)=>n.toUpperCase()).replace(/[A-Z]/g,(e,n)=>n===0?e.toLowerCase():e),T_=0,S_=(t="")=>`${t}${++T_}`,R_=(t,e,n)=>{if(!t)return n;const r=Array.isArray(e)?e:e.replace(/\[(\d+)\]/g,".$1").split(".").filter(Boolean);let i=t;for(const o of r){if(i==null)return n;i=i[o]}return i===void 0?n:i},Un=t=>{if(typeof structuredClone=="function")try{return structuredClone(t)}catch{}if(t===null||typeof t!="object")return t;if(Array.isArray(t))return t.map(e=>Un(e));if(t instanceof Date)return new Date(t);if(t instanceof RegExp)return new RegExp(t.source,t.flags);if(t instanceof Map){const e=new Map;return t.forEach((n,r)=>e.set(Un(r),Un(n))),e}if(t instanceof Set){const e=new Set;return t.forEach(n=>e.add(Un(n))),e}if(Qi(t))return t.slice();if(t instanceof ArrayBuffer)return t.slice(0);if(t instanceof DataView)return new DataView(t.buffer.slice(0),t.byteOffset,t.byteLength);if(an(t)){const e={};for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=Un(t[n]));return e}return t},wi=(t,e)=>{if(Object.is(t,e))return!0;if(typeof t!="object"||typeof e!="object")return!1;if(t===null||e===null)return t===e;if(Array.isArray(t)!==Array.isArray(e))return!1;if(Array.isArray(t)&&Array.isArray(e))return t.length!==e.length?!1:t.every((i,o)=>wi(i,e[o]));if(t instanceof Date&&e instanceof Date)return t.getTime()===e.getTime();if(t instanceof RegExp&&e instanceof RegExp)return t.source===e.source&&t.flags===e.flags;if(t instanceof Map&&e instanceof Map){if(t.size!==e.size)return!1;for(const[i,o]of t)if(!e.has(i)||!wi(o,e.get(i)))return!1;return!0}if(t instanceof Set&&e instanceof Set){if(t.size!==e.size)return!1;for(const i of t)if(!e.has(i))return!1;return!0}if(Qi(t)&&Qi(e)){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(t[i]!==e[i])return!1;return!0}const n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(const i of n)if(!Object.prototype.hasOwnProperty.call(e,i)||!wi(t[i],e[i]))return!1;return!0},Ds=(t,...e)=>{const n=e.filter(i=>i!=null);if(!n.length)return t;const r=n.shift();if(an(t)&&an(r))for(const i in r)i==="__proto__"||i==="constructor"||i==="prototype"||(an(r[i])?(i in t||Object.assign(t,{[i]:{}}),Ds(t[i],r[i])):Object.assign(t,{[i]:r[i]}));return Ds(t,...n)},hh=(t,e,n)=>{const r=Array.isArray(e)?e:[e];for(const i of r)if(an(t)&&an(i))for(const o in i){if(o==="__proto__"||o==="constructor"||o==="prototype")continue;const s=t[o],a=i[o],u=n(s,a,o,t,i);u!==void 0?t[o]=u:an(a)?(o in t||(t[o]={}),hh(t[o],a,n)):t[o]=a}return t},C_=(t,e=0)=>{let n=null,r=null,i=null,o;const s=()=>{r&&(o=t.apply(i,r),r=null,i=null),n=null},a=function(...u){return r=u,i=this,n&&clearTimeout(n),n=setTimeout(s,e),o};return a.cancel=()=>{n&&(clearTimeout(n),n=null),r=null,i=null},a.flush=()=>(n&&r&&(o=t.apply(i,r)),a.cancel(),o),a},x_=(t,e=0)=>{let n=null,r=null,i=null,o=0,s;const a=()=>{r&&(s=t.apply(i,r),r=null,i=null)},u=function(...l){const f=Date.now(),c=f-o;return r=l,i=this,c>=e?(o=f,a()):n||(n=setTimeout(()=>{o=Date.now(),n=null,a()},e-c)),s};return u.cancel=()=>{n&&(clearTimeout(n),n=null),r=null,i=null,o=0},u.flush=()=>(a(),u.cancel(),s),u},b_=t=>{if(!t)return[void 0,void 0];let e,n,r=!1;for(const i of t)i==null||Number.isNaN(i)||(r?(i<e&&(e=i),i>n&&(n=i)):(e=i,n=i,r=!0));return[e,n]},Le={isNil:f_,merge:Ds,throttle:x_,isString:h_,debounce:C_,pull:E_,isTypedArray:Qi,isPlainObject:an,isNumber:d_,isBoolean:p_,isEqual:wi,cloneDeep:Un,uniq:m_,clamp:g_,upperFirst:y_,get:R_,mergeWith:hh,isFunction:__,isObject:fh,isUndefined:v_,camelCase:A_,uniqueId:S_,extent:b_},{pull:I_}=Le;function O_(t){let e=t;return typeof t=="string"&&(e=window.document.getElementById(t)),e}function Ra(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function Ca(t){return Ra(t).split(/\s+/)}function M_(t){var e;const n=(e=document==null?void 0:document.documentElement)==null?void 0:e.style;if(!n)return t[0];for(const r in t)if(t[r]&&t[r]in n)return t[r];return t[0]}function P_(t,e,n){const r=window.document.createElement(t);return e&&(r.className=e||""),n&&n.appendChild(r),r}function N_(t){const e=t.parentNode;e&&e.removeChild(t)}function Ls(t,e){if(t.classList!==void 0){const n=Ca(e);for(let r=0,i=n.length;r<i;r++)t.classList.add(n[r])}else if(!xa(t,e)){const n=xo(t);ba(t,(n?n+" ":"")+e)}}function ws(t,e){t.classList!==void 0?Ca(e).forEach(r=>{t.classList.remove(r)}):ba(t,Ra((" "+xo(t)+" ").replace(" "+e+" "," ")))}function xa(t,e){if(t.classList!==void 0)return t.classList.contains(e);const n=xo(t);return n.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(n)}function ba(t,e){t instanceof HTMLElement?t.className=e:t.className.baseVal=e}function F_(t,e,n){n===void 0?xa(t,e)?ws(t,e):Ls(t,e):n?Ls(t,e):ws(t,e)}function xo(t){return t instanceof SVGElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function B_(t){for(;t&&t.firstChild;)t.removeChild(t.firstChild)}var D_=M_(["transform","WebkitTransform"]);function L_(t,e){t.style[D_]=e}function w_(){if(typeof Event=="function")window.dispatchEvent(new Event("resize"));else{const t=window.document.createEvent("UIEvents");t.initUIEvent("resize",!0,!1,window,0),window.dispatchEvent(t)}}function U_(t){const e=["padding: "+(t.height/2-8)+"px "+t.width/2+"px;","line-height: "+t.height+"px;","background-image: url("+t.toDataURL()+");"];console.log(`%c
`,e.join(""))}function dh(){var t;const e=window.document.querySelector('meta[name="viewport"]');if(!e)return 1;const r=((t=e.content)==null?void 0:t.split(",")).find(i=>{const[o]=i.split("=");return o==="initial-scale"});return r?r.split("=")[1]*1:1}var k_=dh()<1?1:window.devicePixelRatio;function z_(t,e){t.setAttribute("style",`${t.style.cssText}${e}`)}function Us(t){return t.split(";").map(e=>e.trim()).filter(e=>e)}function V_(t,e){var n;const r=Us((n=t.getAttribute("style"))!=null?n:""),i=Us(e),o=I_(r,...i);t.setAttribute("style",o.join(";"))}function H_(t){return Object.entries(t).map(([e,n])=>`${e}: ${n}`).join(";")}function X_(t,e){return{left:t.left-e.left,top:t.top-e.top,right:e.left+e.width-t.left-t.width,bottom:e.top+e.height-t.top-t.height}}function W_(t,e){t.checked=e,e?t.setAttribute("checked","true"):t.removeAttribute("checked")}function j_(t){t.innerHTML=""}function $_(t){t.setAttribute("draggable","false")}function Y_(t,e){if(typeof e=="string"){const n=document.createElement("div");for(n.innerHTML=e;n.firstChild;)t.append(n.firstChild)}else Array.isArray(e)?t.append(...e):t.append(e)}function Z_(t,e){var n;const r=Array.isArray(e)?e:[e];let i=t;for(;i instanceof Element&&i!==window.document.body;){if(r.find(o=>i==null?void 0:i.matches(o)))return i;i=(n=i==null?void 0:i.parentElement)!=null?n:null}}const G_=Object.freeze(Object.defineProperty({__proto__:null,DPR:k_,addClass:Ls,addStyle:z_,appendElementType:Y_,clearChildren:j_,create:P_,css2Style:H_,empty:B_,findParentElement:Z_,getClass:xo,getContainer:O_,getDiffRect:X_,getStyleList:Us,getViewPortScale:dh,hasClass:xa,printCanvas:U_,remove:N_,removeClass:ws,removeStyle:V_,setChecked:W_,setClass:ba,setTransform:L_,setUnDraggable:$_,splitWords:Ca,toggleClass:F_,triggerResize:w_,trim:Ra},Symbol.toStringTag,{value:"Module"}));function K_(t){return typeof ImageBitmap<"u"&&t instanceof ImageBitmap}var Ji=navigator==null?void 0:navigator.userAgent;Ji.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);Ji.indexOf("Android")>-1||Ji.indexOf("Adr")>-1;function q_(){const t=Ji,e=["Android","iPhone","SymbianOS","Windows Phone","iPad","iPod"];let n=!0;for(const r of e)if(t.indexOf(r)>0){n=!1;break}return n}function Q_(t,e){t.forEach(n=>{e[n]&&(e[n]=e[n].bind(e))})}function Zr(t,e,n){n===void 0&&(n={});var r={type:"Feature"};return(n.id===0||n.id)&&(r.id=n.id),n.bbox&&(r.bbox=n.bbox),r.properties=e||{},r.geometry=t,r}function Ia(t,e,n){n===void 0&&(n={});for(var r=0,i=t;r<i.length;r++){var o=i[r];if(o.length<4)throw new Error("Each LinearRing of a Polygon must have 4 or more Positions.");for(var s=0;s<o[o.length-1].length;s++)if(o[o.length-1][s]!==o[0][s])throw new Error("First and last Position are not equivalent.")}var a={type:"Polygon",coordinates:t};return Zr(a,e,n)}function J_(t,e,n){if(n===void 0&&(n={}),t.length<2)throw new Error("coordinates must be an array of two or more positions");var r={type:"LineString",coordinates:t};return Zr(r,e,n)}function e0(t,e){e===void 0&&(e={});var n={type:"FeatureCollection"};return e.id&&(n.id=e.id),e.bbox&&(n.bbox=e.bbox),n.features=t,n}function t0(t,e,n){n===void 0&&(n={});var r={type:"MultiPolygon",coordinates:t};return Zr(r,e,n)}function ph(t,e,n){if(t!==null)for(var r,i,o,s,a,u,l,f=0,c=0,h,d=t.type,p=d==="FeatureCollection",_=d==="Feature",g=p?t.features.length:1,A=0;A<g;A++){l=p?t.features[A].geometry:_?t.geometry:t,h=l?l.type==="GeometryCollection":!1,a=h?l.geometries.length:1;for(var T=0;T<a;T++){var x=0,P=0;if(s=h?l.geometries[T]:l,s!==null){u=s.coordinates;var B=s.type;switch(f=0,B){case null:break;case"Point":if(e(u,c,A,x,P)===!1)return!1;c++,x++;break;case"LineString":case"MultiPoint":for(r=0;r<u.length;r++){if(e(u[r],c,A,x,P)===!1)return!1;c++,B==="MultiPoint"&&x++}B==="LineString"&&x++;break;case"Polygon":case"MultiLineString":for(r=0;r<u.length;r++){for(i=0;i<u[r].length-f;i++){if(e(u[r][i],c,A,x,P)===!1)return!1;c++}B==="MultiLineString"&&x++,B==="Polygon"&&P++}B==="Polygon"&&x++;break;case"MultiPolygon":for(r=0;r<u.length;r++){for(P=0,i=0;i<u[r].length;i++){for(o=0;o<u[r][i].length-f;o++){if(e(u[r][i][o],c,A,x,P)===!1)return!1;c++}P++}x++}break;case"GeometryCollection":for(r=0;r<s.geometries.length;r++)if(ph(s.geometries[r],e)===!1)return!1;break;default:throw new Error("Unknown Geometry Type")}}}}}function n0(t,e){var n,r,i,o,s,a,u,l,f,c,h=0,d=t.type==="FeatureCollection",p=t.type==="Feature",_=d?t.features.length:1;for(n=0;n<_;n++){for(a=d?t.features[n].geometry:p?t.geometry:t,l=d?t.features[n].properties:p?t.properties:{},f=d?t.features[n].bbox:p?t.bbox:void 0,c=d?t.features[n].id:p?t.id:void 0,u=a?a.type==="GeometryCollection":!1,s=u?a.geometries.length:1,i=0;i<s;i++){if(o=u?a.geometries[i]:a,o===null){if(e(null,h,l,f,c)===!1)return!1;continue}switch(o.type){case"Point":case"LineString":case"MultiPoint":case"Polygon":case"MultiLineString":case"MultiPolygon":{if(e(o,h,l,f,c)===!1)return!1;break}case"GeometryCollection":{for(r=0;r<o.geometries.length;r++)if(e(o.geometries[r],h,l,f,c)===!1)return!1;break}default:throw new Error("Unknown Geometry Type")}}h++}}function _h(t,e){n0(t,function(n,r,i,o,s){var a=n===null?null:n.type;switch(a){case null:case"Point":case"LineString":case"Polygon":return e(Zr(n,i,{bbox:o,id:s}),r,0)===!1?!1:void 0}var u;switch(a){case"MultiPoint":u="Point";break;case"MultiLineString":u="LineString";break;case"MultiPolygon":u="Polygon";break}for(var l=0;l<n.coordinates.length;l++){var f=n.coordinates[l],c={type:u,coordinates:f};if(e(Zr(c,i),r,l)===!1)return!1}})}function ks(t){var e=[1/0,1/0,-1/0,-1/0];return ph(t,function(n){e[0]>n[0]&&(e[0]=n[0]),e[1]>n[1]&&(e[1]=n[1]),e[2]<n[0]&&(e[2]=n[0]),e[3]<n[1]&&(e[3]=n[1])}),e}ks.default=ks;function Wo(t){return typeof t=="number"}function ke(t){return t-Math.fround(t)}var gu=2*Math.PI*6378137/2;function r0(t,e){const[n,r,i,o]=e;return t.lng>n&&t.lng<=i&&t.lat>r&&t.lat<=o}function i0(t){const e=[1/0,1/0,-1/0,-1/0];return t.forEach(n=>{const{coordinates:r}=n;vh(e,r)}),e}function vh(t,e){return Array.isArray(e[0])?e.forEach(n=>{vh(t,n)}):(t[0]>e[0]&&(t[0]=e[0]),t[1]>e[1]&&(t[1]=e[1]),t[2]<e[0]&&(t[2]=e[0]),t[3]<e[1]&&(t[3]=e[1])),t}function Ui(t,e=!0,n={enable:!0,decimal:1}){t=a0(t,e);const r=t[0],i=t[1];let o=r*gu/180,s=Math.log(Math.tan((90+i)*Math.PI/360))/(Math.PI/180);return s=s*gu/180,n.enable&&(o=Number(o.toFixed(n.decimal)),s=Number(s.toFixed(n.decimal))),t.length===3?[o,s,t[2]]:[o,s]}function o0(t){if(t==null)throw new Error("lng is required");return(t>180||t<-180)&&(t=t%360,t>180&&(t=-360+t),t<-180&&(t=360+t),t===0&&(t=0)),t}function s0(t){if(t==null)throw new Error("lat is required");return(t>90||t<-90)&&(t=t%180,t>90&&(t=-180+t),t<-90&&(t=180+t),t===0&&(t=0)),t}function a0(t,e){if(e===!1)return t;const n=o0(t[0]);let r=s0(t[1]);return r>85&&(r=85),r<-85&&(r=-85),t.length===3?[n,r,t[2]]:[n,r]}function At(t){const e=85.0511287798,n=Math.max(Math.min(e,t[1]),-e),r=256<<20;let i=Math.PI/180,o=t[0]*i,s=n*i;s=Math.log(Math.tan(Math.PI/4+s/2));const a=.5/Math.PI,u=.5,l=-.5/Math.PI;return i=.5,o=r*(a*o+u),s=r*(l*s+i),[Math.floor(o),Math.floor(s)]}function jo(t,e){const n=85.0511287798,r=Math.PI/180,i=6378137;return e=Math.max(Math.min(n,e),-n),t*=r,e*=r,e=Math.log(Math.tan(Math.PI/4+e/2)),[t*i,e*i]}function bo(t,e){const n=Math.abs(t[1][1]-t[0][1])*e,r=Math.abs(t[1][0]-t[0][0])*e;return[[t[0][0]-r,t[0][1]-n],[t[1][0]+r,t[1][1]+n]]}function Oa(t,e){return t[0][0]<=e[0][0]&&t[0][1]<=e[0][1]&&t[1][0]>=e[1][0]&&t[1][1]>=e[1][1]}function eo(t){return[[t[0],t[1]],[t[2],t[3]]]}function u0(t){const e=l0(t,[0,0]);return[t[0]/e,t[1]/e]}function l0(t,e){return Math.sqrt(Math.pow(t[0]-e[0],2)+Math.pow(t[1]-e[1],2))}function cn(t){if(Wo(t[0]))return t;if(Wo(t[0][0]))throw new Error("当前数据不支持标注");if(Wo(t[0][0][0])){const e=t;let n=0,r=0,i=0;return e.forEach(o=>{o.forEach(s=>{n+=s[0],r+=s[1],i++})}),[n/i,r/i,0]}else throw new Error("当前数据不支持标注")}function c0(t){let e=t[0],n=t[1],r=t[0],i=t[1],o=0,s=0,a=0;for(let u=0;u<t.length;u+=2){const l=t[u],f=t[u+1];l&&f&&(e=Math.max(l,e),n=Math.max(f,n),r=Math.min(l,r),i=Math.min(f,i),o+=l,s+=f,a++)}return{center:[o/a,s/a],radius:Math.sqrt(Math.pow(e-r,2)+Math.pow(n-i,2))/2}}function f0(t){return ks(e0([J_(t)]))}function h0(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{const e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}var d0=class{constructor(t=50,e){this.limit=t,this.destroy=e||this.defaultDestroy,this.order=[],this.clear()}clear(){this.order.forEach(t=>{this.delete(t)}),this.cache={},this.order=[]}get(t){const e=this.cache[t];return e&&(this.deleteOrder(t),this.appendOrder(t)),e}set(t,e){this.cache[t]?(this.delete(t),this.cache[t]=e,this.appendOrder(t)):(Object.keys(this.cache).length===this.limit&&this.delete(this.order[0]),this.cache[t]=e,this.appendOrder(t))}delete(t){const e=this.cache[t];e&&(this.deleteCache(t),this.deleteOrder(t),this.destroy(e,t))}deleteCache(t){delete this.cache[t]}deleteOrder(t){const e=this.order.findIndex(n=>n===t);e>=0&&this.order.splice(e,1)}appendOrder(t){this.order.push(t)}defaultDestroy(t,e){return null}};function p0(t){if(t.length===0)throw new Error("max requires at least one data point");let e=t[0];for(let n=1;n<t.length;n++)t[n]>e&&(e=t[n]);return e*1}function _0(t){if(t.length===0)throw new Error("min requires at least one data point");let e=t[0];for(let n=1;n<t.length;n++)t[n]<e&&(e=t[n]);return e*1}function gh(t){if(t.length===0)return 0;let e=t[0]*1;for(let n=1;n<t.length;n++)e+=t[n]*1;return e}function v0(t){if(t.length===0)throw new Error("mean requires at least one data point");return gh(t)/t.length}function g0(t){if(t.length===0)throw new Error("mean requires at least one data point");if(t.length<3)return t[0];t.sort();let e=t[0],n=NaN,r=0,i=1;for(let o=1;o<t.length+1;o++)t[o]!==e?(i>r&&(r=i,n=e),i=1,e=t[o]):i++;return n*1}function m0(t){return t.length}var mh={min:_0,max:p0,mean:v0,sum:gh,mode:g0,count:m0};function Eh(t,e){return t.map(n=>n[e])}function E0(t,e){e===void 0&&(e={});var n=Number(t[0]),r=Number(t[1]),i=Number(t[2]),o=Number(t[3]);if(t.length===6)throw new Error("@turf/bbox-polygon does not support BBox with 6 positions");var s=[n,r],a=[n,o],u=[i,o],l=[i,r];return Ia([[s,l,u,a,s]],e.properties,{bbox:t,id:e.id})}var $o={exports:{}},mu;function y0(){return mu||(mu=1,(function(t){var e=Object.prototype.hasOwnProperty,n="~";function r(){}Object.create&&(r.prototype=Object.create(null),new r().__proto__||(n=!1));function i(u,l,f){this.fn=u,this.context=l,this.once=f||!1}function o(u,l,f,c,h){if(typeof f!="function")throw new TypeError("The listener must be a function");var d=new i(f,c||u,h),p=n?n+l:l;return u._events[p]?u._events[p].fn?u._events[p]=[u._events[p],d]:u._events[p].push(d):(u._events[p]=d,u._eventsCount++),u}function s(u,l){--u._eventsCount===0?u._events=new r:delete u._events[l]}function a(){this._events=new r,this._eventsCount=0}a.prototype.eventNames=function(){var l=[],f,c;if(this._eventsCount===0)return l;for(c in f=this._events)e.call(f,c)&&l.push(n?c.slice(1):c);return Object.getOwnPropertySymbols?l.concat(Object.getOwnPropertySymbols(f)):l},a.prototype.listeners=function(l){var f=n?n+l:l,c=this._events[f];if(!c)return[];if(c.fn)return[c.fn];for(var h=0,d=c.length,p=new Array(d);h<d;h++)p[h]=c[h].fn;return p},a.prototype.listenerCount=function(l){var f=n?n+l:l,c=this._events[f];return c?c.fn?1:c.length:0},a.prototype.emit=function(l,f,c,h,d,p){var _=n?n+l:l;if(!this._events[_])return!1;var g=this._events[_],A=arguments.length,T,x;if(g.fn){switch(g.once&&this.removeListener(l,g.fn,void 0,!0),A){case 1:return g.fn.call(g.context),!0;case 2:return g.fn.call(g.context,f),!0;case 3:return g.fn.call(g.context,f,c),!0;case 4:return g.fn.call(g.context,f,c,h),!0;case 5:return g.fn.call(g.context,f,c,h,d),!0;case 6:return g.fn.call(g.context,f,c,h,d,p),!0}for(x=1,T=new Array(A-1);x<A;x++)T[x-1]=arguments[x];g.fn.apply(g.context,T)}else{var P=g.length,B;for(x=0;x<P;x++)switch(g[x].once&&this.removeListener(l,g[x].fn,void 0,!0),A){case 1:g[x].fn.call(g[x].context);break;case 2:g[x].fn.call(g[x].context,f);break;case 3:g[x].fn.call(g[x].context,f,c);break;case 4:g[x].fn.call(g[x].context,f,c,h);break;default:if(!T)for(B=1,T=new Array(A-1);B<A;B++)T[B-1]=arguments[B];g[x].fn.apply(g[x].context,T)}}return!0},a.prototype.on=function(l,f,c){return o(this,l,f,c,!1)},a.prototype.once=function(l,f,c){return o(this,l,f,c,!0)},a.prototype.removeListener=function(l,f,c,h){var d=n?n+l:l;if(!this._events[d])return this;if(!f)return s(this,d),this;var p=this._events[d];if(p.fn)p.fn===f&&(!h||p.once)&&(!c||p.context===c)&&s(this,d);else{for(var _=0,g=[],A=p.length;_<A;_++)(p[_].fn!==f||h&&!p[_].once||c&&p[_].context!==c)&&g.push(p[_]);g.length?this._events[d]=g.length===1?g[0]:g:s(this,d)}return this},a.prototype.removeAllListeners=function(l){var f;return l?(f=n?n+l:l,this._events[f]&&s(this,f)):(this._events=new r,this._eventsCount=0),this},a.prototype.off=a.prototype.removeListener,a.prototype.addListener=a.prototype.on,a.prefixed=n,a.EventEmitter=a,t.exports=a})($o)),$o.exports}var ot=y0();const Ma=Gt(ot);var kr=(t=>(t.Realtime="realtime",t.Overlap="overlap",t.Replace="replace",t))(kr||{}),mt=(t=>(t.Loading="Loading",t.Loaded="Loaded",t.Failure="Failure",t.Cancelled="Cancelled",t))(mt||{}),yh=0,Eu=1,Io=2;function A0(t){t.forEach(e=>{e.isCurrent&&(e.isVisible=e.isLoaded)})}function T0(t){t.forEach(e=>{e.properties.state=yh}),t.forEach(e=>{e.isCurrent&&!Ah(e)&&Pa(e)}),t.forEach(e=>{e.isVisible=!!(e.properties.state&Io)})}function S0(t){t.forEach(n=>{n.properties.state=yh}),t.forEach(n=>{n.isCurrent&&Ah(n)}),t.slice().sort((n,r)=>n.z-r.z).forEach(n=>{n.isVisible=!!(n.properties.state&Io),n.children.length&&(n.isVisible||n.properties.state&Eu)?n.children.forEach(r=>{r.properties.state=Eu}):n.isCurrent&&Pa(n)})}function Ah(t){for(;t;){if(t.isLoaded)return t.properties.state|=Io,!0;t=t.parent}return!1}function Pa(t){t.children.forEach(e=>{e.isLoaded?e.properties.state|=Io:Pa(e)})}var Th=[-1/0,-1/0,1/0,1/0],R0=.2,C0=5,x0={[kr.Realtime]:A0,[kr.Overlap]:T0,[kr.Replace]:S0},b0=()=>{};function zs(t,e,n){const r=Math.floor((t+180)/360*Math.pow(2,n)),i=Math.floor((1-Math.log(Math.tan(e*Math.PI/180)+1/Math.cos(e*Math.PI/180))/Math.PI)/2*Math.pow(2,n));return[r,i]}function yu(t,e,n){const r=t/Math.pow(2,n)*360-180,i=Math.PI-2*Math.PI*e/Math.pow(2,n),o=180/Math.PI*Math.atan(.5*(Math.exp(i)-Math.exp(-i)));return[r,o]}var Sh=(t,e,n)=>{const[r,i]=yu(t,e,n),[o,s]=yu(t+1,e+1,n);return[r,s,o,i]};function I0({zoom:t,latLonBounds:e,maxZoom:n=1/0,minZoom:r=0,zoomOffset:i=0,extent:o=Th}){let s=Math.ceil(t)+i;if(Number.isFinite(r)&&s<r)return[];Number.isFinite(n)&&s>n&&(s=n);const[a,u,l,f]=e,c=[Math.max(a,o[0]),Math.max(u,o[1]),Math.min(l,o[2]),Math.min(f,o[3])],h=[],[d,p]=zs(c[0],c[1],s),[_,g]=zs(c[2],c[3],s);for(let P=d;P<=_;P++)for(let B=g;B<=p;B++)h.push({x:P,y:B,z:s});const A=(_+d)/2,T=(p+g)/2,x=(P,B)=>Math.abs(P-A)+Math.abs(B-T);return h.sort((P,B)=>x(P.x,P.y)-x(B.x,B.y)),h}var O0=(t,e,n,r=!0)=>{const i=Math.pow(2,n),o=i-1,s=i;let a=t;const u=e;return r&&(a<0?a=a+s:a>o&&(a=a%s)),{warpX:a,warpY:u}},M0=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),P0=class extends ot.EventEmitter{constructor(t){super(),this.tileSize=256,this.isVisible=!1,this.isCurrent=!1,this.isVisibleChange=!1,this.loadedLayers=0,this.isLayerLoaded=!1,this.isLoad=!1,this.isChildLoad=!1,this.parent=null,this.children=[],this.data=null,this.properties={},this.loadDataId=0,this._bounds=null,this._bboxPolygon=null;const{x:e,y:n,z:r,tileSize:i,warp:o=!0}=t;this.x=e,this.y=n,this.z=r,this.warp=o||!0,this.tileSize=i}get isLoading(){return this.loadStatus===mt.Loading}get isLoaded(){return this.loadStatus===mt.Loaded}get isFailure(){return this.loadStatus===mt.Failure}setTileLayerLoaded(){this.isLayerLoaded=!0}get isCancelled(){return this.loadStatus===mt.Cancelled}get isDone(){return[mt.Loaded,mt.Cancelled,mt.Failure].includes(this.loadStatus)}get bounds(){return this._bounds||(this._bounds=Sh(this.x,this.y,this.z)),this._bounds}get bboxPolygon(){if(!this._bboxPolygon){const[t,e,n,r]=this.bounds,i=[(n-t)/2,(r-e)/2];this._bboxPolygon=E0(this.bounds,{properties:{key:this.key,id:this.key,bbox:this.bounds,center:i,meta:`
      ${this.key}
      `}})}return this._bboxPolygon}get key(){return`${this.x}_${this.y}_${this.z}`}layerLoad(){this.loadedLayers++,this.emit("layerLoaded")}loadData(t){return M0(this,arguments,function*({getData:e,onLoad:n,onError:r}){this.loadDataId++;const i=this.loadDataId;this.isLoading&&this.abortLoad(),this.abortController=new AbortController,this.loadStatus=mt.Loading;let o=null,s;try{const{x:a,y:u,z:l,bounds:f,tileSize:c,warp:h}=this,{warpX:d,warpY:p}=O0(a,u,l,h),{signal:_}=this.abortController;o=yield e({x:d,y:p,z:l,bounds:f,tileSize:c,signal:_,warp:h},this)}catch(a){s=a}if(i===this.loadDataId&&!(this.isCancelled&&!o)){if(s||!o){this.loadStatus=mt.Failure,r(s,this);return}this.loadStatus=mt.Loaded,this.data=o,n(this)}})}reloadData(t){this.isLoading&&this.abortLoad(),this.loadData(t)}abortLoad(){this.isLoaded||this.isCancelled||(this.loadStatus=mt.Cancelled,this.abortController.abort(),this.xhrCancel&&this.xhrCancel())}},N0=(t,e)=>{const n=eo(t),r=bo(n,e),i=360*3-180,o=85.0511287798065;return[Math.max(r[0][0],-i),Math.max(r[0][1],-o),Math.min(r[1][0],i),Math.min(r[1][1],o)]},F0=(t,e)=>{const n=eo(t),r=eo(e);return Oa(n,r)},B0=Object.defineProperty,D0=Object.defineProperties,L0=Object.getOwnPropertyDescriptors,Au=Object.getOwnPropertySymbols,w0=Object.prototype.hasOwnProperty,U0=Object.prototype.propertyIsEnumerable,Tu=(t,e,n)=>e in t?B0(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Su=(t,e)=>{for(var n in e||(e={}))w0.call(e,n)&&Tu(t,n,e[n]);if(Au)for(var n of Au(e))U0.call(e,n)&&Tu(t,n,e[n]);return t},k0=(t,e)=>D0(t,L0(e)),{throttle:z0}=Le,V0=class extends Ma{constructor(t){super(),this.sortedTilesCache=[],this.tilesCacheDirty=!0,this.currentTiles=[],this.currentTilesKeySet=new Set,this.cacheTiles=new Map,this.throttleUpdate=z0((e,n)=>{this.update(e,n)},16),this.onTileLoad=e=>{this.emit("tile-loaded",e),this.updateTileVisible(),this.loadFinished()},this.onTileError=(e,n)=>{this.emit("tile-error",{error:e,tile:n}),this.updateTileVisible(),this.loadFinished()},this.onTileUnload=e=>{this.emit("tile-unload",e),this.loadFinished()},this.options={tileSize:256,minZoom:0,maxZoom:1/0,zoomOffset:0,extent:Th,getTileData:b0,warp:!0,updateStrategy:kr.Replace},this.updateOptions(t)}get isLoaded(){return this.currentTiles.every(t=>t.isDone)}get tiles(){return this.tilesCacheDirty&&(this.sortedTilesCache=Array.from(this.cacheTiles.values()).sort((t,e)=>t.z-e.z),this.tilesCacheDirty=!1),this.sortedTilesCache}updateOptions(t){const e=t.minZoom===void 0?this.options.minZoom:Math.ceil(t.minZoom),n=t.maxZoom===void 0?this.options.maxZoom:Math.floor(t.maxZoom);this.options=k0(Su(Su({},this.options),t),{minZoom:e,maxZoom:n})}update(t,e){const n=Math.max(0,Math.ceil(t));if(this.lastViewStates&&this.lastViewStates.zoom===n&&F0(this.lastViewStates.latLonBoundsBuffer,e))return;const r=N0(e,R0);this.lastViewStates={zoom:n,latLonBounds:e,latLonBoundsBuffer:r},this.currentZoom=n;let i=!1;const o=this.getTileIndices(n,r).filter(s=>this.options.warp||s.x>=0&&s.x<Math.pow(2,n));this.emit("tiles-load-start"),this.currentTiles=o.map(({x:s,y:a,z:u})=>{let l=this.getTile(s,a,u);return l?(((l==null?void 0:l.isFailure)||(l==null?void 0:l.isCancelled))&&l.loadData({getData:this.options.getTileData,onLoad:this.onTileLoad,onError:this.onTileError}),l):(l=this.createTile(s,a,u),i=!0,l)}),this.currentTilesKeySet=new Set(this.currentTiles.map(s=>s.key)),i&&(this.tilesCacheDirty=!0,this.resizeCacheTiles()),this.updateTileVisible(),this.pruneRequests()}reloadAll(){for(const[t,e]of this.cacheTiles){if(!this.currentTilesKeySet.has(e.key)){this.cacheTiles.delete(t),this.onTileUnload(e);return}this.onTileUnload(e),e.loadData({getData:this.options.getTileData,onLoad:this.onTileLoad,onError:this.onTileError})}}reloadTileById(t,e,n){const r=this.cacheTiles.get(`${e},${n},${t}`);r&&(this.onTileUnload(r),r.loadData({getData:this.options.getTileData,onLoad:this.onTileLoad,onError:this.onTileError}))}reloadTileByLnglat(t,e,n){const r=this.getTileByLngLat(t,e,n);r&&this.reloadTileById(r.z,r.x,r.y)}reloadTileByExtent(t,e){this.getTileIndices(e,t).forEach(r=>{this.reloadTileById(r.z,r.x,r.y)})}pruneRequests(){const t=[];for(const e of this.cacheTiles.values())e.isLoading&&!e.isCurrent&&!e.isVisible&&t.push(e);for(;t.length>0;)t.shift().abortLoad()}getTileByLngLat(t,e,n){const{zoomOffset:r}=this.options,i=Math.ceil(n)+r,o=zs(t,e,i);return this.tiles.filter(a=>a.key===`${o[0]}_${o[1]}_${i}`)[0]}getTileExtent(t,e){return this.getTileIndices(e,t)}getTileByZXY(t,e,n){return this.tiles.filter(i=>i.key===`${e}_${n}_${t}`)[0]}clear(){for(const t of this.cacheTiles.values())t.isLoading?t.abortLoad():this.onTileUnload(t);this.lastViewStates=void 0,this.cacheTiles.clear(),this.currentTiles=[],this.currentTilesKeySet.clear(),this.sortedTilesCache=[],this.tilesCacheDirty=!0}destroy(){this.clear(),this.removeAllListeners()}updateTileVisible(){const t=this.options.updateStrategy;let e=!1;const n=[],r=new Map;for(const i of this.cacheTiles.values())r.set(i.key,i.isVisible),i.isCurrent=!1,i.isVisible=!1,n.push(i);for(const i of this.currentTiles)i.isCurrent=!0,i.isVisible=!0;typeof t=="function"?t(n):x0[t](n);for(const i of n)i.isVisible!==r.get(i.key)?(i.isVisibleChange=!0,e=!0):i.isVisibleChange=!1;e&&this.emit("tile-update")}getTileIndices(t,e){const{tileSize:n,extent:r,zoomOffset:i}=this.options,o=Math.floor(this.options.maxZoom),s=Math.ceil(this.options.minZoom);return I0({maxZoom:o,minZoom:s,zoomOffset:i,zoom:t,latLonBounds:e,extent:r})}getTileId(t,e,n){return`${t},${e},${n}`}loadFinished(){const t=!this.currentTiles.some(e=>!e.isDone);return t&&this.emit("tiles-load-finished"),t}getTile(t,e,n){const r=this.getTileId(t,e,n);return this.cacheTiles.get(r)}createTile(t,e,n){const r=this.getTileId(t,e,n),i=new P0({x:t,y:e,z:n,tileSize:this.options.tileSize,warp:this.options.warp});return this.cacheTiles.set(r,i),this.tilesCacheDirty=!0,i.loadData({getData:this.options.getTileData,onLoad:this.onTileLoad,onError:this.onTileError}),i}resizeCacheTiles(){const t=C0*this.currentTiles.length;if(this.cacheTiles.size>t){for(const[n,r]of this.cacheTiles)if(!r.isVisible&&!this.currentTilesKeySet.has(r.key)&&(this.cacheTiles.delete(n),this.onTileUnload(r)),this.cacheTiles.size<=t)break}this.rebuildTileTree()}rebuildTileTree(){for(const t of this.cacheTiles.values())t.parent=null,t.children.length=0;for(const t of this.cacheTiles.values()){const e=this.getNearestAncestor(t.x,t.y,t.z);t.parent=e,e!=null&&e.children&&e.children.push(t)}}getNearestAncestor(t,e,n){for(;n>this.options.minZoom;){t=Math.floor(t/2),e=Math.floor(e/2),n=n-1;const r=this.getTile(t,e,n);if(r)return r}return null}};function Rh(t){const e=[];let n=/\{([a-z])-([a-z])\}/.exec(t);if(n){const r=n[1].charCodeAt(0),i=n[2].charCodeAt(0);let o;for(o=r;o<=i;++o)e.push(t.replace(n[0],String.fromCharCode(o)));return e}if(n=/\{(\d+)-(\d+)\}/.exec(t),n){const r=parseInt(n[2],10);for(let i=parseInt(n[1],10);i<=r;i++)e.push(t.replace(n[0],i.toString()));return e}return e.push(t),e}function jn(t,e){if(!t||!t.length)throw new Error("url is not allowed to be empty");const{x:n,y:r,z:i}=e,o=Rh(t),s=Math.abs(n+r)%o.length;return(ma(o[s])?`${o[s]}/{z}/{x}/{y}`:o[s]).replace(/\{x\}/g,n.toString()).replace(/\{y\}/g,r.toString()).replace(/\{z\}/g,i.toString()).replace(/\{bbox\}/g,Sh(n,r,i).join(",")).replace(/\{-y\}/g,(Math.pow(2,i)-r-1).toString())}function H0(t,e){const{x:n,y:r,z:i,layer:o,version:s="1.0.0",style:a="default",format:u,service:l="WMTS",tileMatrixset:f}=e,c=Rh(t),h=Math.abs(n+r)%c.length;return`${c[h]}&SERVICE=${l}&REQUEST=GetTile&VERSION=${s}&LAYER=${o}&STYLE=${a}&TILEMATRIXSET=${f}&FORMAT=${u}&TILECOL=${n}&TILEROW=${r}&TILEMATRIX=${i}`}const oe={...G_};Object.defineProperty(oe,"DPR",{enumerable:!0,configurable:!0,get(){return typeof window>"u"?1:window.devicePixelRatio||1}});function hr(t,e){return t??e}var Ch={},xh={},Ru=t=>xh[t],dt=(t,e)=>{xh[t]=e},X0=t=>Ch[t],rr=(t,e)=>{Ch[t]=e},ki={exports:{}},W0=ki.exports,Cu;function j0(){return Cu||(Cu=1,(function(t,e){(function(n,r){t.exports=r()})(W0,(function(){function n(H,w,v,C,I,$){if(!(I-C<=v)){var S=C+I>>1;r(H,w,S,C,I,$%2),n(H,w,v,C,S-1,$+1),n(H,w,v,S+1,I,$+1)}}function r(H,w,v,C,I,$){for(;I>C;){if(I-C>600){var S=I-C+1,O=v-C+1,M=Math.log(S),U=.5*Math.exp(2*M/3),L=.5*Math.sqrt(M*U*(S-U)/S)*(O-S/2<0?-1:1),X=Math.max(C,Math.floor(v-O*U/S+L)),j=Math.min(I,Math.floor(v+(S-O)*U/S+L));r(H,w,v,X,j,$)}var G=w[2*v+$],te=C,J=I;for(i(H,w,C,v),w[2*I+$]>G&&i(H,w,C,I);te<J;){for(i(H,w,te,J),te++,J--;w[2*te+$]<G;)te++;for(;w[2*J+$]>G;)J--}w[2*C+$]===G?i(H,w,C,J):(J++,i(H,w,J,I)),J<=v&&(C=J+1),v<=J&&(I=J-1)}}function i(H,w,v,C){o(H,v,C),o(w,2*v,2*C),o(w,2*v+1,2*C+1)}function o(H,w,v){var C=H[w];H[w]=H[v],H[v]=C}function s(H,w,v,C,I,$,S){for(var O=[0,H.length-1,0],M=[],U,L;O.length;){var X=O.pop(),j=O.pop(),G=O.pop();if(j-G<=S){for(var te=G;te<=j;te++)U=w[2*te],L=w[2*te+1],U>=v&&U<=I&&L>=C&&L<=$&&M.push(H[te]);continue}var J=Math.floor((G+j)/2);U=w[2*J],L=w[2*J+1],U>=v&&U<=I&&L>=C&&L<=$&&M.push(H[J]);var le=(X+1)%2;(X===0?v<=U:C<=L)&&(O.push(G),O.push(J-1),O.push(le)),(X===0?I>=U:$>=L)&&(O.push(J+1),O.push(j),O.push(le))}return M}function a(H,w,v,C,I,$){for(var S=[0,H.length-1,0],O=[],M=I*I;S.length;){var U=S.pop(),L=S.pop(),X=S.pop();if(L-X<=$){for(var j=X;j<=L;j++)u(w[2*j],w[2*j+1],v,C)<=M&&O.push(H[j]);continue}var G=Math.floor((X+L)/2),te=w[2*G],J=w[2*G+1];u(te,J,v,C)<=M&&O.push(H[G]);var le=(U+1)%2;(U===0?v-I<=te:C-I<=J)&&(S.push(X),S.push(G-1),S.push(le)),(U===0?v+I>=te:C+I>=J)&&(S.push(G+1),S.push(L),S.push(le))}return O}function u(H,w,v,C){var I=H-v,$=w-C;return I*I+$*$}var l=function(H){return H[0]},f=function(H){return H[1]},c=function(w,v,C,I,$){v===void 0&&(v=l),C===void 0&&(C=f),I===void 0&&(I=64),$===void 0&&($=Float64Array),this.nodeSize=I,this.points=w;for(var S=w.length<65536?Uint16Array:Uint32Array,O=this.ids=new S(w.length),M=this.coords=new $(w.length*2),U=0;U<w.length;U++)O[U]=U,M[2*U]=v(w[U]),M[2*U+1]=C(w[U]);n(O,M,I,0,O.length-1,0)};c.prototype.range=function(w,v,C,I){return s(this.ids,this.coords,w,v,C,I,this.nodeSize)},c.prototype.within=function(w,v,C){return a(this.ids,this.coords,w,v,C,this.nodeSize)};var h={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:function(H){return H}},d=Math.fround||(function(H){return(function(w){return H[0]=+w,H[0]})})(new Float32Array(1)),p=function(w){this.options=k(Object.create(h),w),this.trees=new Array(this.options.maxZoom+1)};p.prototype.load=function(w){var v=this.options,C=v.log,I=v.minZoom,$=v.maxZoom,S=v.nodeSize;C&&console.time("total time");var O="prepare "+w.length+" points";C&&console.time(O),this.points=w;for(var M=[],U=0;U<w.length;U++)w[U].geometry&&M.push(g(w[U],U));this.trees[$+1]=new c(M,z,K,S,Float32Array),C&&console.timeEnd(O);for(var L=$;L>=I;L--){var X=+Date.now();M=this._cluster(M,L),this.trees[L]=new c(M,z,K,S,Float32Array),C&&console.log("z%d: %d clusters in %dms",L,M.length,+Date.now()-X)}return C&&console.timeEnd("total time"),this},p.prototype.getClusters=function(w,v){var C=((w[0]+180)%360+360)%360-180,I=Math.max(-90,Math.min(90,w[1])),$=w[2]===180?180:((w[2]+180)%360+360)%360-180,S=Math.max(-90,Math.min(90,w[3]));if(w[2]-w[0]>=360)C=-180,$=180;else if(C>$){var O=this.getClusters([C,I,180,S],v),M=this.getClusters([-180,I,$,S],v);return O.concat(M)}for(var U=this.trees[this._limitZoom(v)],L=U.range(x(C),P(S),x($),P(I)),X=[],j=0,G=L;j<G.length;j+=1){var te=G[j],J=U.points[te];X.push(J.numPoints?A(J):this.points[J.index])}return X},p.prototype.getChildren=function(w){var v=this._getOriginId(w),C=this._getOriginZoom(w),I="No cluster with the specified id.",$=this.trees[C];if(!$)throw new Error(I);var S=$.points[v];if(!S)throw new Error(I);for(var O=this.options.radius/(this.options.extent*Math.pow(2,C-1)),M=$.within(S.x,S.y,O),U=[],L=0,X=M;L<X.length;L+=1){var j=X[L],G=$.points[j];G.parentId===w&&U.push(G.numPoints?A(G):this.points[G.index])}if(U.length===0)throw new Error(I);return U},p.prototype.getLeaves=function(w,v,C){v=v||10,C=C||0;var I=[];return this._appendLeaves(I,w,v,C,0),I},p.prototype.getTile=function(w,v,C){var I=this.trees[this._limitZoom(w)],$=Math.pow(2,w),S=this.options,O=S.extent,M=S.radius,U=M/O,L=(C-U)/$,X=(C+1+U)/$,j={features:[]};return this._addTileFeatures(I.range((v-U)/$,L,(v+1+U)/$,X),I.points,v,C,$,j),v===0&&this._addTileFeatures(I.range(1-U/$,L,1,X),I.points,$,C,$,j),v===$-1&&this._addTileFeatures(I.range(0,L,U/$,X),I.points,-1,C,$,j),j.features.length?j:null},p.prototype.getClusterExpansionZoom=function(w){for(var v=this._getOriginZoom(w)-1;v<=this.options.maxZoom;){var C=this.getChildren(w);if(v++,C.length!==1)break;w=C[0].properties.cluster_id}return v},p.prototype._appendLeaves=function(w,v,C,I,$){for(var S=this.getChildren(v),O=0,M=S;O<M.length;O+=1){var U=M[O],L=U.properties;if(L&&L.cluster?$+L.point_count<=I?$+=L.point_count:$=this._appendLeaves(w,L.cluster_id,C,I,$):$<I?$++:w.push(U),w.length===C)break}return $},p.prototype._addTileFeatures=function(w,v,C,I,$,S){for(var O=0,M=w;O<M.length;O+=1){var U=M[O],L=v[U],X=L.numPoints,j=void 0,G=void 0,te=void 0;if(X)j=T(L),G=L.x,te=L.y;else{var J=this.points[L.index];j=J.properties,G=x(J.geometry.coordinates[0]),te=P(J.geometry.coordinates[1])}var le={type:1,geometry:[[Math.round(this.options.extent*(G*$-C)),Math.round(this.options.extent*(te*$-I))]],tags:j},ue=void 0;X?ue=L.id:this.options.generateId?ue=L.index:this.points[L.index].id&&(ue=this.points[L.index].id),ue!==void 0&&(le.id=ue),S.features.push(le)}},p.prototype._limitZoom=function(w){return Math.max(this.options.minZoom,Math.min(Math.floor(+w),this.options.maxZoom+1))},p.prototype._cluster=function(w,v){for(var C=[],I=this.options,$=I.radius,S=I.extent,O=I.reduce,M=I.minPoints,U=$/(S*Math.pow(2,v)),L=0;L<w.length;L++){var X=w[L];if(!(X.zoom<=v)){X.zoom=v;for(var j=this.trees[v+1],G=j.within(X.x,X.y,U),te=X.numPoints||1,J=te,le=0,ue=G;le<ue.length;le+=1){var fe=ue[le],ve=j.points[fe];ve.zoom>v&&(J+=ve.numPoints||1)}if(J>te&&J>=M){for(var he=X.x*te,ft=X.y*te,Ge=O&&te>1?this._map(X,!0):null,pt=(L<<5)+(v+1)+this.points.length,_t=0,me=G;_t<me.length;_t+=1){var _e=me[_t],tt=j.points[_e];if(!(tt.zoom<=v)){tt.zoom=v;var bn=tt.numPoints||1;he+=tt.x*bn,ft+=tt.y*bn,tt.parentId=pt,O&&(Ge||(Ge=this._map(X,!0)),O(Ge,this._map(tt)))}}X.parentId=pt,C.push(_(he/J,ft/J,pt,J,Ge))}else if(C.push(X),J>1)for(var In=0,dn=G;In<dn.length;In+=1){var Ke=dn[In],ar=j.points[Ke];ar.zoom<=v||(ar.zoom=v,C.push(ar))}}}return C},p.prototype._getOriginId=function(w){return w-this.points.length>>5},p.prototype._getOriginZoom=function(w){return(w-this.points.length)%32},p.prototype._map=function(w,v){if(w.numPoints)return v?k({},w.properties):w.properties;var C=this.points[w.index].properties,I=this.options.map(C);return v&&I===C?k({},I):I};function _(H,w,v,C,I){return{x:d(H),y:d(w),zoom:1/0,id:v,parentId:-1,numPoints:C,properties:I}}function g(H,w){var v=H.geometry.coordinates,C=v[0],I=v[1];return{x:d(x(C)),y:d(P(I)),zoom:1/0,index:w,parentId:-1}}function A(H){return{type:"Feature",id:H.id,properties:T(H),geometry:{type:"Point",coordinates:[B(H.x),D(H.y)]}}}function T(H){var w=H.numPoints,v=w>=1e4?Math.round(w/1e3)+"k":w>=1e3?Math.round(w/100)/10+"k":w;return k(k({},H.properties),{cluster:!0,cluster_id:H.id,point_count:w,point_count_abbreviated:v})}function x(H){return H/360+.5}function P(H){var w=Math.sin(H*Math.PI/180),v=.5-.25*Math.log((1+w)/(1-w))/Math.PI;return v<0?0:v>1?1:v}function B(H){return(H-.5)*360}function D(H){var w=(180-H*360)*Math.PI/180;return 360*Math.atan(Math.exp(w))/Math.PI-90}function k(H,w){for(var v in w)H[v]=w[v];return H}function z(H){return H.x}function K(H){return H.y}return p}))})(ki)),ki.exports}var $0=j0();const Y0=Gt($0);var Z0=Object.defineProperty,xu=Object.getOwnPropertySymbols,G0=Object.prototype.hasOwnProperty,K0=Object.prototype.propertyIsEnumerable,bu=(t,e,n)=>e in t?Z0(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,bh=(t,e)=>{for(var n in e||(e={}))G0.call(e,n)&&bu(t,n,e[n]);if(xu)for(var n of xu(e))K0.call(e,n)&&bu(t,n,e[n]);return t};function Ih(t,e){const{radius:n=40,maxZoom:r=18,minZoom:i=0,zoom:o=2}=e;if(t.pointIndex){const u=t.pointIndex.getClusters(t.extent,Math.floor(o));return t.dataArray=q0(u),t}const s=new Y0({radius:n,minZoom:i,maxZoom:r}),a={features:[]};return a.features=t.dataArray.map(u=>({type:"Feature",geometry:{type:"Point",coordinates:u.coordinates},properties:bh({},u)})),s.load(a.features),s}function q0(t){return t.map((e,n)=>bh({coordinates:e.geometry.coordinates,_id:n+1},e.properties))}function Q0(t){if(t.length===0)throw new Error("max requires at least one data point");let e=t[0];for(let n=1;n<t.length;n++)t[n]>e&&(e=t[n]);return e}function J0(t){if(t.length===0)throw new Error("min requires at least one data point");let e=t[0];for(let n=1;n<t.length;n++)t[n]<e&&(e=t[n]);return e}function Oh(t){if(t.length===0)return 0;let e=t[0],n=0,r;for(let i=1;i<t.length;i++)r=e+t[i]*1,Math.abs(e)>=Math.abs(t[i])?n+=e-r+t[i]:n+=t[i]-r+e,e=r;return e+n*1}function ev(t){if(t.length===0)throw new Error("mean requires at least one data point");return Oh(t)/t.length}var tv={min:J0,max:Q0,mean:ev,sum:Oh},Yo,Iu;function nv(){if(Iu)return Yo;Iu=1,Yo=t;function t(r,i){var o=r&&r.type,s;if(o==="FeatureCollection")for(s=0;s<r.features.length;s++)t(r.features[s],i);else if(o==="GeometryCollection")for(s=0;s<r.geometries.length;s++)t(r.geometries[s],i);else if(o==="Feature")t(r.geometry,i);else if(o==="Polygon")e(r.coordinates,i);else if(o==="MultiPolygon")for(s=0;s<r.coordinates.length;s++)e(r.coordinates[s],i);return r}function e(r,i){if(r.length!==0){n(r[0],i);for(var o=1;o<r.length;o++)n(r[o],!i)}}function n(r,i){for(var o=0,s=0,a=0,u=r.length,l=u-1;a<u;l=a++){var f=(r[a][0]-r[l][0])*(r[l][1]+r[a][1]),c=o+f;s+=Math.abs(o)>=Math.abs(f)?o-c+f:f-c+o,o=c}o+s>=0!=!!i&&r.reverse()}return Yo}var rv=nv();const iv=Gt(rv);function ov(t,e){return t.map(n=>n[e]*1)}function Mh(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":!1}function Vs(t){const e=Object.isFrozen(t)?Le.cloneDeep(t):t;return iv(e,!0),e}function ir(t,e){return t||[[e[0],e[3]],[e[2],e[3]],[e[2],e[1]],[e[0],e[1]]]}var sv=Object.defineProperty,Ou=Object.getOwnPropertySymbols,av=Object.prototype.hasOwnProperty,uv=Object.prototype.propertyIsEnumerable,Mu=(t,e,n)=>e in t?sv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,dr=(t,e)=>{for(var n in e||(e={}))av.call(e,n)&&Mu(t,n,e[n]);if(Ou)for(var n of Ou(e))uv.call(e,n)&&Mu(t,n,e[n]);return t},Pu=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),{cloneDeep:lv,isFunction:Nu,isString:cv,mergeWith:fv}=Le;function hv(t,e){if(Array.isArray(e))return e}var dv=class extends ot.EventEmitter{constructor(t,e){super(),this.type="source",this.isTile=!1,this.inited=!1,this.hooks={init:new Lt},this.parser={type:"geojson"},this.transforms=[],this.cluster=!1,this.clusterOptions={enable:!1,radius:40,maxZoom:20,zoom:-99,method:"count"},this.invalidExtent=!1,this.dataArrayChanged=!1,this.cfg={autoRender:!0},this.originData=t,this.initCfg(e),this.init().then(()=>{this.inited=!0,this.emit("update",{type:"inited"})})}getSourceCfg(){return this.cfg}getClusters(t){return this.clusterIndex.getClusters(this.caculClusterExtent(2),t)}getClustersLeaves(t){return this.clusterIndex.getLeaves(t,1/0)}getParserType(){return this.parser.type}updateClusterData(t){const{method:e="sum",field:n}=this.clusterOptions;let r=this.clusterIndex.getClusters(this.caculClusterExtent(2),Math.floor(t));this.clusterOptions.zoom=t,r.forEach(i=>{i.id||(i.properties.point_count=1)}),(n||Nu(e))&&(r=r.map(i=>{const o=i.id;if(o){const a=this.clusterIndex.getLeaves(o,1/0).map(l=>l.properties);let u;if(cv(e)&&n){const l=ov(a,n);u=tv[e](l)}Nu(e)&&(u=e(a)),i.properties.stat=u}else i.properties.point_count=1;return i})),this.data=Ru("geojson")({type:"FeatureCollection",features:r}),this.executeTrans()}getFeatureById(t){const{type:e="geojson",geometry:n}=this.parser;if(e==="geojson"&&!this.cluster){const r=t<this.originData.features.length?this.originData.features[t]:"null",i=lv(r);if(i!=null&&i.properties&&(this.transforms.length!==0||this.dataArrayChanged)){const o=this.data.dataArray.find(s=>s._id===t);i.properties=o}return i}else return e==="json"&&n?this.data.dataArray.find(r=>r._id===t):t<this.data.dataArray.length?this.data.dataArray[t]:"null"}updateFeaturePropertiesById(t,e){this.data.dataArray=this.data.dataArray.map(n=>n._id===t?dr(dr({},n),e):n),this.dataArrayChanged=!0,this.emit("update",{type:"update"})}getFeatureId(t,e){const n=this.data.dataArray.find(r=>r[t]===e);return n==null?void 0:n._id}setData(t,e){this.originData=t,this.dataArrayChanged=!1,this.initCfg(e),this.init().then(()=>{this.emit("update",{type:"update"})})}reloadAllTile(){var t;(t=this.tileset)==null||t.reloadAll()}reloadTilebyId(t,e,n){var r;(r=this.tileset)==null||r.reloadTileById(t,e,n)}reloadTileByLnglat(t,e,n){var r;(r=this.tileset)==null||r.reloadTileByLnglat(t,e,n)}getTileExtent(t,e){var n;return(n=this.tileset)==null?void 0:n.getTileExtent(t,e)}getTileByZXY(t,e,n){var r;return(r=this.tileset)==null?void 0:r.getTileByZXY(t,e,n)}reloadTileByExtent(t,e){var n;(n=this.tileset)==null||n.reloadTileByExtent(t,e)}destroy(){var t;this.removeAllListeners(),this.originData=null,this.clusterIndex=null,this.data=null,(t=this.tileset)==null||t.destroy()}processData(){return Pu(this,null,function*(){return new Promise((t,e)=>{try{this.excuteParser(),this.initCluster(),this.executeTrans(),t({})}catch(n){e(n)}})})}initCfg(t){t&&(this.cfg=fv(this.cfg,t,hv));const e=this.cfg;e&&(e.parser&&(this.parser=e.parser),e.transforms&&(this.transforms=e.transforms),this.cluster=e.cluster||!1,e.clusterOptions&&(this.cluster=!0,this.clusterOptions=dr(dr({},this.clusterOptions),e.clusterOptions)))}init(){return Pu(this,null,function*(){this.inited=!1,yield this.processData(),this.inited=!0})}excuteParser(){const t=this.parser,e=t.type||"geojson",n=Ru(e);this.data=n(this.originData,t),this.tileset=this.initTileset(),!t.cancelExtent&&(this.extent=i0(this.data.dataArray),this.setCenter(this.extent),this.invalidExtent=this.extent[0]===this.extent[2]||this.extent[1]===this.extent[3])}setCenter(t){this.center=[(t[0]+t[2])/2,(t[1]+t[3])/2],(isNaN(this.center[0])||isNaN(this.center[1]))&&(this.center=[108.92361111111111,34.54083333333333])}initTileset(){const{tilesetOptions:t}=this.data;return t?(this.isTile=!0,this.tileset?(this.tileset.updateOptions(t),this.tileset):new V0(dr({},t))):void 0}executeTrans(){this.transforms.forEach(e=>{const{type:n}=e,r=X0(n)(this.data,e);Object.assign(this.data,r)})}initCluster(){if(!this.cluster)return;const t=this.clusterOptions||{};this.clusterIndex=Ih(this.data,t)}caculClusterExtent(t){let e=[[-1/0,-1/0],[1/0,1/0]];return this.invalidExtent||(e=bo(eo(this.extent),t)),e[0].concat(e[1])}};function pv(t){const e=_v(t);if(e.length===0)return[];const n=e[0],r=[];for(let i=1;i<e.length;i++){const o=e[i];if(o.length===0)continue;const s={};for(let a=0;a<n.length;a++){const u=n[a],l=a<o.length?o[a]:"";s[u]=l}r.push(s)}return r}function _v(t){const e=[];let n=[],r="",i=!1,o=0;const s=t.replace(/\r\n/g,`
`).replace(/\r/g,`
`);for(;o<s.length;){const a=s[o],u=s[o+1];if(i)if(a==='"')if(u==='"'){r+='"',o+=2;continue}else{i=!1,o++;continue}else{r+=a,o++;continue}else if(a==='"'){i=!0,o++;continue}else if(a===","){n.push(r.trim()),r="",o++;continue}else if(a===`
`){n.push(r.trim()),n.some(l=>l!=="")&&e.push(n),n=[],r="",o++;continue}else{r+=a,o++;continue}}return(r!==""||n.length>0)&&(n.push(r.trim()),n.some(a=>a!=="")&&e.push(n)),e}function Ph(t){if(Array.isArray(t))return t;if(t.type==="Feature"){if(t.geometry!==null)return t.geometry.coordinates}else if(t.coordinates)return t.coordinates;throw new Error("coords must be GeoJSON Feature, Geometry Object or an Array")}function Fu(t){return t.type==="Feature"?t.geometry:t}var vv=Object.defineProperty,gv=Object.defineProperties,mv=Object.getOwnPropertyDescriptors,Bu=Object.getOwnPropertySymbols,Ev=Object.prototype.hasOwnProperty,yv=Object.prototype.propertyIsEnumerable,Du=(t,e,n)=>e in t?vv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Lu=(t,e)=>{for(var n in e||(e={}))Ev.call(e,n)&&Du(t,n,e[n]);if(Bu)for(var n of Bu(e))yv.call(e,n)&&Du(t,n,e[n]);return t},wu=(t,e)=>gv(t,mv(e));function Nh(t,e){const{x:n,y:r,x1:i,y1:o,coordinates:s,geometry:a}=e,u=[];if(!Array.isArray(t))return{dataArray:[]};if(a)return t.filter(l=>l[a]&&l[a].type&&l[a].coordinates&&l[a].coordinates.length>0).forEach((l,f)=>{const c=Vs(l[a]);_h(c,h=>{const d=Ph(h),p=wu(Lu({},l),{_id:f,coordinates:d});u.push(p)})}),{dataArray:u};for(let l=0;l<t.length;l++){const f=t[l];let c=[];if(s){let d="Polygon";Array.isArray(s[0])||(d="Point"),Array.isArray(s[0])&&!Array.isArray(s[0][0])&&(d="LineString"),c=Vs({type:d,coordinates:f[s]}).coordinates}else if(n&&r&&i&&o){const d=[parseFloat(f[n]),parseFloat(f[r])],p=[parseFloat(f[i]),parseFloat(f[o])];c=[d,p]}else n&&r&&(c=[parseFloat(f[n]),parseFloat(f[r])]);const h=wu(Lu({},f),{_id:l,coordinates:c});u.push(h)}return{dataArray:u}}function Av(t,e){const n=pv(t);return Nh(n,e)}var Tv=Object.defineProperty,Sv=Object.defineProperties,Rv=Object.getOwnPropertyDescriptors,Uu=Object.getOwnPropertySymbols,Cv=Object.prototype.hasOwnProperty,xv=Object.prototype.propertyIsEnumerable,ku=(t,e,n)=>e in t?Tv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,bv=(t,e)=>{for(var n in e||(e={}))Cv.call(e,n)&&ku(t,n,e[n]);if(Uu)for(var n of Uu(e))xv.call(e,n)&&ku(t,n,e[n]);return t},Iv=(t,e)=>Sv(t,Rv(e));function Ov(t){const e=t.toString();let n=5381,r=e.length;for(;r;)n=n*33^e.charCodeAt(--r);return n>>>0}function Mv(t,e){return e===void 0?null:isNaN(t.properties[e]*1)?t.properties&&t.properties[e]?Ov(t.properties[e]+"")%1000019:null:t.properties[e]*1}function Pv(t,e){const n=[],r={};return t.features?(t.features=t.features.filter(i=>{const o=i.geometry;return i!=null&&o&&o.type&&o.coordinates&&o.coordinates.length>0}),t=Vs(t),t.features.length===0?{dataArray:[],featureKeys:r}:(_h(t,(i,o)=>{let s=Mv(i,e==null?void 0:e.featureId);s===null&&(s=o);const a=s,u=Ph(i),l=Iv(bv({},i.properties),{coordinates:u,_id:a});n.push(l)}),{dataArray:n,featureKeys:r})):(t.features=[],{dataArray:[]})}function Hs(t,e,n,r){for(var i=r,o=n-e>>1,s=n-e,a,u=t[e],l=t[e+1],f=t[n],c=t[n+1],h=e+3;h<n;h+=3){var d=Nv(t[h],t[h+1],u,l,f,c);if(d>i)a=h,i=d;else if(d===i){var p=Math.abs(h-o);p<s&&(a=h,s=p)}}i>r&&(a-e>3&&Hs(t,e,a,r),t[a+2]=i,n-a>3&&Hs(t,a,n,r))}function Nv(t,e,n,r,i,o){var s=i-n,a=o-r;if(s!==0||a!==0){var u=((t-n)*s+(e-r)*a)/(s*s+a*a);u>1?(n=i,r=o):u>0&&(n+=s*u,r+=a*u)}return s=t-n,a=e-r,s*s+a*a}function Gr(t,e,n,r){var i={id:typeof t>"u"?null:t,type:e,geometry:n,tags:r,minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};return Fv(i),i}function Fv(t){var e=t.geometry,n=t.type;if(n==="Point"||n==="MultiPoint"||n==="LineString")Zo(t,e);else if(n==="Polygon"||n==="MultiLineString")for(var r=0;r<e.length;r++)Zo(t,e[r]);else if(n==="MultiPolygon")for(r=0;r<e.length;r++)for(var i=0;i<e[r].length;i++)Zo(t,e[r][i])}function Zo(t,e){for(var n=0;n<e.length;n+=3)t.minX=Math.min(t.minX,e[n]),t.minY=Math.min(t.minY,e[n+1]),t.maxX=Math.max(t.maxX,e[n]),t.maxY=Math.max(t.maxY,e[n+1])}function Bv(t,e){var n=[];if(t.type==="FeatureCollection")for(var r=0;r<t.features.length;r++)zi(n,t.features[r],e,r);else t.type==="Feature"?zi(n,t,e):zi(n,{geometry:t},e);return n}function zi(t,e,n,r){if(e.geometry){var i=e.geometry.coordinates,o=e.geometry.type,s=Math.pow(n.tolerance/((1<<n.maxZoom)*n.extent),2),a=[],u=e.id;if(n.promoteId?u=e.properties[n.promoteId]:n.generateId&&(u=r||0),o==="Point")zu(i,a);else if(o==="MultiPoint")for(var l=0;l<i.length;l++)zu(i[l],a);else if(o==="LineString")Xs(i,a,s,!1);else if(o==="MultiLineString")if(n.lineMetrics){for(l=0;l<i.length;l++)a=[],Xs(i[l],a,s,!1),t.push(Gr(u,"LineString",a,e.properties));return}else Go(i,a,s,!1);else if(o==="Polygon")Go(i,a,s,!0);else if(o==="MultiPolygon")for(l=0;l<i.length;l++){var f=[];Go(i[l],f,s,!0),a.push(f)}else if(o==="GeometryCollection"){for(l=0;l<e.geometry.geometries.length;l++)zi(t,{id:u,geometry:e.geometry.geometries[l],properties:e.properties},n,r);return}else throw new Error("Input data is not a valid GeoJSON object.");t.push(Gr(u,o,a,e.properties))}}function zu(t,e){e.push(Fh(t[0])),e.push(Bh(t[1])),e.push(0)}function Xs(t,e,n,r){for(var i,o,s=0,a=0;a<t.length;a++){var u=Fh(t[a][0]),l=Bh(t[a][1]);e.push(u),e.push(l),e.push(0),a>0&&(r?s+=(i*l-u*o)/2:s+=Math.sqrt(Math.pow(u-i,2)+Math.pow(l-o,2))),i=u,o=l}var f=e.length-3;e[2]=1,Hs(e,0,f,n),e[f+2]=1,e.size=Math.abs(s),e.start=0,e.end=e.size}function Go(t,e,n,r){for(var i=0;i<t.length;i++){var o=[];Xs(t[i],o,n,r),e.push(o)}}function Fh(t){return t/360+.5}function Bh(t){var e=Math.sin(t*Math.PI/180),n=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return n<0?0:n>1?1:n}function Xt(t,e,n,r,i,o,s,a){if(n/=e,r/=e,o>=n&&s<r)return t;if(s<n||o>=r)return null;for(var u=[],l=0;l<t.length;l++){var f=t[l],c=f.geometry,h=f.type,d=i===0?f.minX:f.minY,p=i===0?f.maxX:f.maxY;if(d>=n&&p<r){u.push(f);continue}else if(p<n||d>=r)continue;var _=[];if(h==="Point"||h==="MultiPoint")Dv(c,_,n,r,i);else if(h==="LineString")Dh(c,_,n,r,i,!1,a.lineMetrics);else if(h==="MultiLineString")Ko(c,_,n,r,i,!1);else if(h==="Polygon")Ko(c,_,n,r,i,!0);else if(h==="MultiPolygon")for(var g=0;g<c.length;g++){var A=[];Ko(c[g],A,n,r,i,!0),A.length&&_.push(A)}if(_.length){if(a.lineMetrics&&h==="LineString"){for(g=0;g<_.length;g++)u.push(Gr(f.id,h,_[g],f.tags));continue}(h==="LineString"||h==="MultiLineString")&&(_.length===1?(h="LineString",_=_[0]):h="MultiLineString"),(h==="Point"||h==="MultiPoint")&&(h=_.length===3?"Point":"MultiPoint"),u.push(Gr(f.id,h,_,f.tags))}}return u.length?u:null}function Dv(t,e,n,r,i){for(var o=0;o<t.length;o+=3){var s=t[o+i];s>=n&&s<=r&&(e.push(t[o]),e.push(t[o+1]),e.push(t[o+2]))}}function Dh(t,e,n,r,i,o,s){for(var a=Vu(t),u=i===0?Lv:wv,l=t.start,f,c,h=0;h<t.length-3;h+=3){var d=t[h],p=t[h+1],_=t[h+2],g=t[h+3],A=t[h+4],T=i===0?d:p,x=i===0?g:A,P=!1;s&&(f=Math.sqrt(Math.pow(d-g,2)+Math.pow(p-A,2))),T<n?x>n&&(c=u(a,d,p,g,A,n),s&&(a.start=l+f*c)):T>r?x<r&&(c=u(a,d,p,g,A,r),s&&(a.start=l+f*c)):qo(a,d,p,_),x<n&&T>=n&&(c=u(a,d,p,g,A,n),P=!0),x>r&&T<=r&&(c=u(a,d,p,g,A,r),P=!0),!o&&P&&(s&&(a.end=l+f*c),e.push(a),a=Vu(t)),s&&(l+=f)}var B=t.length-3;d=t[B],p=t[B+1],_=t[B+2],T=i===0?d:p,T>=n&&T<=r&&qo(a,d,p,_),B=a.length-3,o&&B>=3&&(a[B]!==a[0]||a[B+1]!==a[1])&&qo(a,a[0],a[1],a[2]),a.length&&e.push(a)}function Vu(t){var e=[];return e.size=t.size,e.start=t.start,e.end=t.end,e}function Ko(t,e,n,r,i,o){for(var s=0;s<t.length;s++)Dh(t[s],e,n,r,i,o,!1)}function qo(t,e,n,r){t.push(e),t.push(n),t.push(r)}function Lv(t,e,n,r,i,o){var s=(o-e)/(r-e);return t.push(o),t.push(n+(i-n)*s),t.push(1),s}function wv(t,e,n,r,i,o){var s=(o-n)/(i-n);return t.push(e+(r-e)*s),t.push(o),t.push(1),s}function Uv(t,e){var n=e.buffer/e.extent,r=t,i=Xt(t,1,-1-n,n,0,-1,2,e),o=Xt(t,1,1-n,2+n,0,-1,2,e);return(i||o)&&(r=Xt(t,1,-n,1+n,0,-1,2,e)||[],i&&(r=Hu(i,1).concat(r)),o&&(r=r.concat(Hu(o,-1)))),r}function Hu(t,e){for(var n=[],r=0;r<t.length;r++){var i=t[r],o=i.type,s;if(o==="Point"||o==="MultiPoint"||o==="LineString")s=Qo(i.geometry,e);else if(o==="MultiLineString"||o==="Polygon"){s=[];for(var a=0;a<i.geometry.length;a++)s.push(Qo(i.geometry[a],e))}else if(o==="MultiPolygon")for(s=[],a=0;a<i.geometry.length;a++){for(var u=[],l=0;l<i.geometry[a].length;l++)u.push(Qo(i.geometry[a][l],e));s.push(u)}n.push(Gr(i.id,o,s,i.tags))}return n}function Qo(t,e){var n=[];n.size=t.size,t.start!==void 0&&(n.start=t.start,n.end=t.end);for(var r=0;r<t.length;r+=3)n.push(t[r]+e,t[r+1],t[r+2]);return n}function Xu(t,e){if(t.transformed)return t;var n=1<<t.z,r=t.x,i=t.y,o,s,a;for(o=0;o<t.features.length;o++){var u=t.features[o],l=u.geometry,f=u.type;if(u.geometry=[],f===1)for(s=0;s<l.length;s+=2)u.geometry.push(Wu(l[s],l[s+1],e,n,r,i));else for(s=0;s<l.length;s++){var c=[];for(a=0;a<l[s].length;a+=2)c.push(Wu(l[s][a],l[s][a+1],e,n,r,i));u.geometry.push(c)}}return t.transformed=!0,t}function Wu(t,e,n,r,i,o){return[Math.round(n*(t*r-i)),Math.round(n*(e*r-o))]}function kv(t,e,n,r,i){for(var o=e===i.maxZoom?0:i.tolerance/((1<<e)*i.extent),s={features:[],numPoints:0,numSimplified:0,numFeatures:0,source:null,x:n,y:r,z:e,transformed:!1,minX:2,minY:1,maxX:-1,maxY:0},a=0;a<t.length;a++){s.numFeatures++,zv(s,t[a],o,i);var u=t[a].minX,l=t[a].minY,f=t[a].maxX,c=t[a].maxY;u<s.minX&&(s.minX=u),l<s.minY&&(s.minY=l),f>s.maxX&&(s.maxX=f),c>s.maxY&&(s.maxY=c)}return s}function zv(t,e,n,r){var i=e.geometry,o=e.type,s=[];if(o==="Point"||o==="MultiPoint")for(var a=0;a<i.length;a+=3)s.push(i[a]),s.push(i[a+1]),t.numPoints++,t.numSimplified++;else if(o==="LineString")Jo(s,i,t,n,!1,!1);else if(o==="MultiLineString"||o==="Polygon")for(a=0;a<i.length;a++)Jo(s,i[a],t,n,o==="Polygon",a===0);else if(o==="MultiPolygon")for(var u=0;u<i.length;u++){var l=i[u];for(a=0;a<l.length;a++)Jo(s,l[a],t,n,!0,a===0)}if(s.length){var f=e.tags||null;if(o==="LineString"&&r.lineMetrics){f={};for(var c in e.tags)f[c]=e.tags[c];f.mapbox_clip_start=i.start/i.size,f.mapbox_clip_end=i.end/i.size}var h={geometry:s,type:o==="Polygon"||o==="MultiPolygon"?3:o==="LineString"||o==="MultiLineString"?2:1,tags:f};e.id!==null&&(h.id=e.id),t.features.push(h)}}function Jo(t,e,n,r,i,o){var s=r*r;if(r>0&&e.size<(i?s:r)){n.numPoints+=e.length/3;return}for(var a=[],u=0;u<e.length;u+=3)(r===0||e[u+2]>s)&&(n.numSimplified++,a.push(e[u]),a.push(e[u+1])),n.numPoints++;i&&Vv(a,o),t.push(a)}function Vv(t,e){for(var n=0,r=0,i=t.length,o=i-2;r<i;o=r,r+=2)n+=(t[r]-t[o])*(t[r+1]+t[o+1]);if(n>0===e)for(r=0,i=t.length;r<i/2;r+=2){var s=t[r],a=t[r+1];t[r]=t[i-2-r],t[r+1]=t[i-1-r],t[i-2-r]=s,t[i-1-r]=a}}function Hv(t,e){return new Oo(t,e)}function Oo(t,e){e=this.options=Xv(Object.create(this.options),e);var n=e.debug;if(n&&console.time("preprocess data"),e.maxZoom<0||e.maxZoom>24)throw new Error("maxZoom should be in the 0-24 range");if(e.promoteId&&e.generateId)throw new Error("promoteId and generateId cannot be used together.");var r=Bv(t,e);this.tiles={},this.tileCoords=[],n&&(console.timeEnd("preprocess data"),console.log("index: maxZoom: %d, maxPoints: %d",e.indexMaxZoom,e.indexMaxPoints),console.time("generate tiles"),this.stats={},this.total=0),r=Uv(r,e),r.length&&this.splitTile(r,0,0,0),n&&(r.length&&console.log("features: %d, points: %d",this.tiles[0].numFeatures,this.tiles[0].numPoints),console.timeEnd("generate tiles"),console.log("tiles generated:",this.total,JSON.stringify(this.stats)))}Oo.prototype.options={maxZoom:14,indexMaxZoom:5,indexMaxPoints:1e5,tolerance:3,extent:4096,buffer:64,lineMetrics:!1,promoteId:null,generateId:!1,debug:0};Oo.prototype.splitTile=function(t,e,n,r,i,o,s){for(var a=[t,e,n,r],u=this.options,l=u.debug;a.length;){r=a.pop(),n=a.pop(),e=a.pop(),t=a.pop();var f=1<<e,c=Ws(e,n,r),h=this.tiles[c];if(!h&&(l>1&&console.time("creation"),h=this.tiles[c]=kv(t,e,n,r,u),this.tileCoords.push({z:e,x:n,y:r}),l)){l>1&&(console.log("tile z%d-%d-%d (features: %d, points: %d, simplified: %d)",e,n,r,h.numFeatures,h.numPoints,h.numSimplified),console.timeEnd("creation"));var d="z"+e;this.stats[d]=(this.stats[d]||0)+1,this.total++}if(h.source=t,i){if(e===u.maxZoom||e===i)continue;var p=1<<i-e;if(n!==Math.floor(o/p)||r!==Math.floor(s/p))continue}else if(e===u.indexMaxZoom||h.numPoints<=u.indexMaxPoints)continue;if(h.source=null,t.length!==0){l>1&&console.time("clipping");var _=.5*u.buffer/u.extent,g=.5-_,A=.5+_,T=1+_,x,P,B,D,k,z;x=P=B=D=null,k=Xt(t,f,n-_,n+A,0,h.minX,h.maxX,u),z=Xt(t,f,n+g,n+T,0,h.minX,h.maxX,u),t=null,k&&(x=Xt(k,f,r-_,r+A,1,h.minY,h.maxY,u),P=Xt(k,f,r+g,r+T,1,h.minY,h.maxY,u),k=null),z&&(B=Xt(z,f,r-_,r+A,1,h.minY,h.maxY,u),D=Xt(z,f,r+g,r+T,1,h.minY,h.maxY,u),z=null),l>1&&console.timeEnd("clipping"),a.push(x||[],e+1,n*2,r*2),a.push(P||[],e+1,n*2,r*2+1),a.push(B||[],e+1,n*2+1,r*2),a.push(D||[],e+1,n*2+1,r*2+1)}}};Oo.prototype.getTile=function(t,e,n){var r=this.options,i=r.extent,o=r.debug;if(t<0||t>24)return null;var s=1<<t;e=(e%s+s)%s;var a=Ws(t,e,n);if(this.tiles[a])return Xu(this.tiles[a],i);o>1&&console.log("drilling down to z%d-%d-%d",t,e,n);for(var u=t,l=e,f=n,c;!c&&u>0;)u--,l=Math.floor(l/2),f=Math.floor(f/2),c=this.tiles[Ws(u,l,f)];return!c||!c.source?null:(o>1&&console.log("found parent tile z%d-%d-%d",u,l,f),o>1&&console.time("drilling down"),this.splitTile(c.source,u,l,f,t,e,n),o>1&&console.timeEnd("drilling down"),this.tiles[a]?Xu(this.tiles[a],i):null)};function Ws(t,e,n){return((1<<t)*n+e)*32+t}function Xv(t,e){for(var n in e)t[n]=e[n];return t}var Fr=class{constructor(e,n,r,i){this.vectorLayerCache={},this.x=n,this.y=r,this.z=i,this.vectorTile=e}getTileData(e){return!e||!this.vectorTile.layers[e]?[]:this.vectorLayerCache[e]?this.vectorLayerCache[e]:this.vectorTile.layers[e].features}getFeatureById(){throw new Error("Method not implemented.")}},Wv=Object.defineProperty,jv=Object.defineProperties,$v=Object.getOwnPropertyDescriptors,ju=Object.getOwnPropertySymbols,Yv=Object.prototype.hasOwnProperty,Zv=Object.prototype.propertyIsEnumerable,$u=(t,e,n)=>e in t?Wv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,to=(t,e)=>{for(var n in e||(e={}))Yv.call(e,n)&&$u(t,n,e[n]);if(ju)for(var n of ju(e))Zv.call(e,n)&&$u(t,n,e[n]);return t},Gv=(t,e)=>jv(t,$v(e)),Kv=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),qv={tileSize:256,minZoom:0,maxZoom:1/0,zoomOffset:0};function Qv(t){let e=0;for(let n=0,r=t.length,i=r-1,o,s;n<r;i=n++)o=t[n],s=t[i],e+=(s.x-o.x)*(o.y+s.y);return e}function Jv(t){const e=t.length;if(e<=1)return[t];const n=[];let r,i;for(let o=0;o<e;o++){const s=Qv(t[o]);s!==0&&(i===void 0&&(i=s<0),i===s<0?(r&&n.push(r),r=[t[o]]):r.push(t[o]))}return r&&n.push(r),n}var eg=["Unknown","Point","LineString","Polygon"];function tg(t,e,n,r,i){let o=i.geometry;const s=i.type,a=i.tags,u=i.id,l=t*Math.pow(2,r),f=t*e,c=t*n;let h=eg[s],d,p;function _(A){for(let T=0;T<A.length;T++){const x=A[T];if(x[3])break;const P=180-(x[1]+c)*360/l,B=(x[0]+f)*360/l-180,D=360/Math.PI*Math.atan(Math.exp(P*Math.PI/180))-90;A[T]=[B,D,0,1]}}switch(s){case 1:const A=[];for(d=0;d<o.length;d++)A[d]=o[d][0];o=A,_(o);break;case 2:for(d=0;d<o.length;d++)_(o[d]);break;case 3:for(o=Jv(o),d=0;d<o.length;d++)for(p=0;p<o[d].length;p++)_(o[d][p]);break}return o.length===1?o=o[0]:h="Multi"+h,{type:"Feature",geometry:{type:h,coordinates:o},properties:a,id:u,relativeOrigin:[0,0],coord:""}}var ng=(t,e,n,r)=>Kv(void 0,null,function*(){return new Promise(i=>{const o=e.getTile(t.z,t.x,t.y),a={layers:{defaultLayer:{features:o?o.features.map(l=>tg(r,n.x,n.y,n.z,l)):[]}}},u=new Fr(a,t.x,t.y,t.z);i(u)})});function rg(t){const e={maxZoom:14,indexMaxZoom:5,indexMaxPoints:1e5,tolerance:3,extent:4096,buffer:64,lineMetrics:!1,promoteId:null,generateId:!0,debug:0};return t===void 0||typeof t.geojsonvtOptions>"u"?e:to(to({},e),t.geojsonvtOptions)}function ig(t,e){const n=rg(e),r=n.extent||4096,i=Hv(t,n),o=(a,u)=>ng(u,i,a,r),s=Gv(to(to({},qv),e),{getTileData:o});return{data:t,dataArray:[],tilesetOptions:s,isTile:!0}}var og=Object.defineProperty,sg=Object.defineProperties,ag=Object.getOwnPropertyDescriptors,Yu=Object.getOwnPropertySymbols,ug=Object.prototype.hasOwnProperty,lg=Object.prototype.propertyIsEnumerable,Zu=(t,e,n)=>e in t?og(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Gu=(t,e)=>{for(var n in e||(e={}))ug.call(e,n)&&Zu(t,n,e[n]);if(Yu)for(var n of Yu(e))lg.call(e,n)&&Zu(t,n,e[n]);return t},Ku=(t,e)=>sg(t,ag(e));function Lh(t,e){const{extent:n=[121.168,30.2828,121.384,30.4219],coordinates:r,requestParameters:i={}}=e,o=new Promise(u=>{t instanceof HTMLImageElement||K_(t)?u([t]):cg(t,i,l=>{u(l)})}),s=ir(r,n);return{originData:t,images:o,_id:1,dataArray:[{_id:0,coordinates:s}]}}function cg(t,e,n){const r=[];if(typeof t=="string")Bs(Ku(Gu({},e),{url:t}),(i,o)=>{o&&(r.push(o),n(r))});else{const i=t.length;let o=0;t.forEach(s=>{Bs(Ku(Gu({},e),{url:s}),(a,u)=>{o++,u&&r.push(u),o===i&&n(r)})})}return Lh}var fg=Object.defineProperty,hg=Object.defineProperties,dg=Object.getOwnPropertyDescriptors,qu=Object.getOwnPropertySymbols,pg=Object.prototype.hasOwnProperty,_g=Object.prototype.propertyIsEnumerable,Qu=(t,e,n)=>e in t?fg(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,wh=(t,e)=>{for(var n in e||(e={}))pg.call(e,n)&&Qu(t,n,e[n]);if(qu)for(var n of qu(e))_g.call(e,n)&&Qu(t,n,e[n]);return t},Uh=(t,e)=>hg(t,dg(e)),vg=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),gg=(t,e,n,r)=>vg(void 0,null,function*(){const i={x:e.x,y:e.y,z:e.z},o=jn(t,i);return new Promise(s=>{r?r(i,(a,u)=>{if(a||!u){const l={layers:{defaultLayer:{features:[]}}},f=new Fr(l,e.x,e.y,e.z);s(f)}else{const l={layers:{defaultLayer:{features:u.features}}},f=new Fr(l,e.x,e.y,e.z);s(f)}}):Jp(Uh(wh({},n),{url:o}),(a,u)=>{if(a||!u){const l={layers:{defaultLayer:{features:[]}}},f=new Fr(l,e.x,e.y,e.z);s(f)}else{const f={layers:{defaultLayer:{features:JSON.parse(u)}}},c=new Fr(f,e.x,e.y,e.z);s(c)}})})});function mg(t,e){const n=(i,o)=>gg(t,o,e==null?void 0:e.requestParameters,e.getCustomData),r=Uh(wh({},e),{getTileData:n});return{dataArray:[],tilesetOptions:r,isTile:!0}}var pr={},es,Ju;function Eg(){if(Ju)return es;Ju=1,es=t;function t(e,n){this.x=e,this.y=n}return t.prototype={clone:function(){return new t(this.x,this.y)},add:function(e){return this.clone()._add(e)},sub:function(e){return this.clone()._sub(e)},multByPoint:function(e){return this.clone()._multByPoint(e)},divByPoint:function(e){return this.clone()._divByPoint(e)},mult:function(e){return this.clone()._mult(e)},div:function(e){return this.clone()._div(e)},rotate:function(e){return this.clone()._rotate(e)},rotateAround:function(e,n){return this.clone()._rotateAround(e,n)},matMult:function(e){return this.clone()._matMult(e)},unit:function(){return this.clone()._unit()},perp:function(){return this.clone()._perp()},round:function(){return this.clone()._round()},mag:function(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals:function(e){return this.x===e.x&&this.y===e.y},dist:function(e){return Math.sqrt(this.distSqr(e))},distSqr:function(e){var n=e.x-this.x,r=e.y-this.y;return n*n+r*r},angle:function(){return Math.atan2(this.y,this.x)},angleTo:function(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith:function(e){return this.angleWithSep(e.x,e.y)},angleWithSep:function(e,n){return Math.atan2(this.x*n-this.y*e,this.x*e+this.y*n)},_matMult:function(e){var n=e[0]*this.x+e[1]*this.y,r=e[2]*this.x+e[3]*this.y;return this.x=n,this.y=r,this},_add:function(e){return this.x+=e.x,this.y+=e.y,this},_sub:function(e){return this.x-=e.x,this.y-=e.y,this},_mult:function(e){return this.x*=e,this.y*=e,this},_div:function(e){return this.x/=e,this.y/=e,this},_multByPoint:function(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint:function(e){return this.x/=e.x,this.y/=e.y,this},_unit:function(){return this._div(this.mag()),this},_perp:function(){var e=this.y;return this.y=this.x,this.x=-e,this},_rotate:function(e){var n=Math.cos(e),r=Math.sin(e),i=n*this.x-r*this.y,o=r*this.x+n*this.y;return this.x=i,this.y=o,this},_rotateAround:function(e,n){var r=Math.cos(e),i=Math.sin(e),o=n.x+r*(this.x-n.x)-i*(this.y-n.y),s=n.y+i*(this.x-n.x)+r*(this.y-n.y);return this.x=o,this.y=s,this},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}},t.convert=function(e){return e instanceof t?e:Array.isArray(e)?new t(e[0],e[1]):e},es}var ts,el;function kh(){if(el)return ts;el=1;var t=Eg();ts=e;function e(s,a,u,l,f){this.properties={},this.extent=u,this.type=0,this._pbf=s,this._geometry=-1,this._keys=l,this._values=f,s.readFields(n,this,a)}function n(s,a,u){s==1?a.id=u.readVarint():s==2?r(u,a):s==3?a.type=u.readVarint():s==4&&(a._geometry=u.pos)}function r(s,a){for(var u=s.readVarint()+s.pos;s.pos<u;){var l=a._keys[s.readVarint()],f=a._values[s.readVarint()];a.properties[l]=f}}e.types=["Unknown","Point","LineString","Polygon"],e.prototype.loadGeometry=function(){var s=this._pbf;s.pos=this._geometry;for(var a=s.readVarint()+s.pos,u=1,l=0,f=0,c=0,h=[],d;s.pos<a;){if(l<=0){var p=s.readVarint();u=p&7,l=p>>3}if(l--,u===1||u===2)f+=s.readSVarint(),c+=s.readSVarint(),u===1&&(d&&h.push(d),d=[]),d.push(new t(f,c));else if(u===7)d&&d.push(d[0].clone());else throw new Error("unknown command "+u)}return d&&h.push(d),h},e.prototype.bbox=function(){var s=this._pbf;s.pos=this._geometry;for(var a=s.readVarint()+s.pos,u=1,l=0,f=0,c=0,h=1/0,d=-1/0,p=1/0,_=-1/0;s.pos<a;){if(l<=0){var g=s.readVarint();u=g&7,l=g>>3}if(l--,u===1||u===2)f+=s.readSVarint(),c+=s.readSVarint(),f<h&&(h=f),f>d&&(d=f),c<p&&(p=c),c>_&&(_=c);else if(u!==7)throw new Error("unknown command "+u)}return[h,p,d,_]},e.prototype.toGeoJSON=function(s,a,u){var l=this.extent*Math.pow(2,u),f=this.extent*s,c=this.extent*a,h=this.loadGeometry(),d=e.types[this.type],p,_;function g(x){for(var P=0;P<x.length;P++){var B=x[P],D=180-(B.y+c)*360/l;x[P]=[(B.x+f)*360/l-180,360/Math.PI*Math.atan(Math.exp(D*Math.PI/180))-90]}}switch(this.type){case 1:var A=[];for(p=0;p<h.length;p++)A[p]=h[p][0];h=A,g(h);break;case 2:for(p=0;p<h.length;p++)g(h[p]);break;case 3:for(h=i(h),p=0;p<h.length;p++)for(_=0;_<h[p].length;_++)g(h[p][_]);break}h.length===1?h=h[0]:d="Multi"+d;var T={type:"Feature",geometry:{type:d,coordinates:h},properties:this.properties};return"id"in this&&(T.id=this.id),T};function i(s){var a=s.length;if(a<=1)return[s];for(var u=[],l,f,c=0;c<a;c++){var h=o(s[c]);h!==0&&(f===void 0&&(f=h<0),f===h<0?(l&&u.push(l),l=[s[c]]):l.push(s[c]))}return l&&u.push(l),u}function o(s){for(var a=0,u=0,l=s.length,f=l-1,c,h;u<l;f=u++)c=s[u],h=s[f],a+=(h.x-c.x)*(c.y+h.y);return a}return ts}var ns,tl;function zh(){if(tl)return ns;tl=1;var t=kh();ns=e;function e(i,o){this.version=1,this.name=null,this.extent=4096,this.length=0,this._pbf=i,this._keys=[],this._values=[],this._features=[],i.readFields(n,this,o),this.length=this._features.length}function n(i,o,s){i===15?o.version=s.readVarint():i===1?o.name=s.readString():i===5?o.extent=s.readVarint():i===2?o._features.push(s.pos):i===3?o._keys.push(s.readString()):i===4&&o._values.push(r(s))}function r(i){for(var o=null,s=i.readVarint()+i.pos;i.pos<s;){var a=i.readVarint()>>3;o=a===1?i.readString():a===2?i.readFloat():a===3?i.readDouble():a===4?i.readVarint64():a===5?i.readVarint():a===6?i.readSVarint():a===7?i.readBoolean():null}return o}return e.prototype.feature=function(i){if(i<0||i>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[i];var o=this._pbf.readVarint()+this._pbf.pos;return new t(this._pbf,o,this.extent,this._keys,this._values)},ns}var rs,nl;function yg(){if(nl)return rs;nl=1;var t=zh();rs=e;function e(r,i){this.layers=r.readFields(n,{},i)}function n(r,i,o){if(r===3){var s=new t(o,o.readVarint()+o.pos);s.length&&(i[s.name]=s)}}return rs}var rl;function Ag(){return rl||(rl=1,pr.VectorTile=yg(),pr.VectorTileFeature=kh(),pr.VectorTileLayer=zh()),pr}var Tg=Ag(),gi={};/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */var il;function Sg(){return il||(il=1,gi.read=function(t,e,n,r,i){var o,s,a=i*8-r-1,u=(1<<a)-1,l=u>>1,f=-7,c=n?i-1:0,h=n?-1:1,d=t[e+c];for(c+=h,o=d&(1<<-f)-1,d>>=-f,f+=a;f>0;o=o*256+t[e+c],c+=h,f-=8);for(s=o&(1<<-f)-1,o>>=-f,f+=r;f>0;s=s*256+t[e+c],c+=h,f-=8);if(o===0)o=1-l;else{if(o===u)return s?NaN:(d?-1:1)*(1/0);s=s+Math.pow(2,r),o=o-l}return(d?-1:1)*s*Math.pow(2,o-r)},gi.write=function(t,e,n,r,i,o){var s,a,u,l=o*8-i-1,f=(1<<l)-1,c=f>>1,h=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,d=r?0:o-1,p=r?1:-1,_=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(a=isNaN(e)?1:0,s=f):(s=Math.floor(Math.log(e)/Math.LN2),e*(u=Math.pow(2,-s))<1&&(s--,u*=2),s+c>=1?e+=h/u:e+=h*Math.pow(2,1-c),e*u>=2&&(s++,u/=2),s+c>=f?(a=0,s=f):s+c>=1?(a=(e*u-1)*Math.pow(2,i),s=s+c):(a=e*Math.pow(2,c-1)*Math.pow(2,i),s=0));i>=8;t[n+d]=a&255,d+=p,a/=256,i-=8);for(s=s<<i|a,l+=i;l>0;t[n+d]=s&255,d+=p,s/=256,l-=8);t[n+d-p]|=_*128}),gi}var is,ol;function Rg(){if(ol)return is;ol=1,is=e;var t=Sg();function e(v){this.buf=ArrayBuffer.isView&&ArrayBuffer.isView(v)?v:new Uint8Array(v||0),this.pos=0,this.type=0,this.length=this.buf.length}e.Varint=0,e.Fixed64=1,e.Bytes=2,e.Fixed32=5;var n=65536*65536,r=1/n,i=12,o=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");e.prototype={destroy:function(){this.buf=null},readFields:function(v,C,I){for(I=I||this.length;this.pos<I;){var $=this.readVarint(),S=$>>3,O=this.pos;this.type=$&7,v(S,C,this),this.pos===O&&this.skip($)}return C},readMessage:function(v,C){return this.readFields(v,C,this.readVarint()+this.pos)},readFixed32:function(){var v=D(this.buf,this.pos);return this.pos+=4,v},readSFixed32:function(){var v=z(this.buf,this.pos);return this.pos+=4,v},readFixed64:function(){var v=D(this.buf,this.pos)+D(this.buf,this.pos+4)*n;return this.pos+=8,v},readSFixed64:function(){var v=D(this.buf,this.pos)+z(this.buf,this.pos+4)*n;return this.pos+=8,v},readFloat:function(){var v=t.read(this.buf,this.pos,!0,23,4);return this.pos+=4,v},readDouble:function(){var v=t.read(this.buf,this.pos,!0,52,8);return this.pos+=8,v},readVarint:function(v){var C=this.buf,I,$;return $=C[this.pos++],I=$&127,$<128||($=C[this.pos++],I|=($&127)<<7,$<128)||($=C[this.pos++],I|=($&127)<<14,$<128)||($=C[this.pos++],I|=($&127)<<21,$<128)?I:($=C[this.pos],I|=($&15)<<28,s(I,v,this))},readVarint64:function(){return this.readVarint(!0)},readSVarint:function(){var v=this.readVarint();return v%2===1?(v+1)/-2:v/2},readBoolean:function(){return!!this.readVarint()},readString:function(){var v=this.readVarint()+this.pos,C=this.pos;return this.pos=v,v-C>=i&&o?H(this.buf,C,v):K(this.buf,C,v)},readBytes:function(){var v=this.readVarint()+this.pos,C=this.buf.subarray(this.pos,v);return this.pos=v,C},readPackedVarint:function(v,C){if(this.type!==e.Bytes)return v.push(this.readVarint(C));var I=a(this);for(v=v||[];this.pos<I;)v.push(this.readVarint(C));return v},readPackedSVarint:function(v){if(this.type!==e.Bytes)return v.push(this.readSVarint());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readSVarint());return v},readPackedBoolean:function(v){if(this.type!==e.Bytes)return v.push(this.readBoolean());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readBoolean());return v},readPackedFloat:function(v){if(this.type!==e.Bytes)return v.push(this.readFloat());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readFloat());return v},readPackedDouble:function(v){if(this.type!==e.Bytes)return v.push(this.readDouble());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readDouble());return v},readPackedFixed32:function(v){if(this.type!==e.Bytes)return v.push(this.readFixed32());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readFixed32());return v},readPackedSFixed32:function(v){if(this.type!==e.Bytes)return v.push(this.readSFixed32());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readSFixed32());return v},readPackedFixed64:function(v){if(this.type!==e.Bytes)return v.push(this.readFixed64());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readFixed64());return v},readPackedSFixed64:function(v){if(this.type!==e.Bytes)return v.push(this.readSFixed64());var C=a(this);for(v=v||[];this.pos<C;)v.push(this.readSFixed64());return v},skip:function(v){var C=v&7;if(C===e.Varint)for(;this.buf[this.pos++]>127;);else if(C===e.Bytes)this.pos=this.readVarint()+this.pos;else if(C===e.Fixed32)this.pos+=4;else if(C===e.Fixed64)this.pos+=8;else throw new Error("Unimplemented type: "+C)},writeTag:function(v,C){this.writeVarint(v<<3|C)},realloc:function(v){for(var C=this.length||16;C<this.pos+v;)C*=2;if(C!==this.length){var I=new Uint8Array(C);I.set(this.buf),this.buf=I,this.length=C}},finish:function(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)},writeFixed32:function(v){this.realloc(4),k(this.buf,v,this.pos),this.pos+=4},writeSFixed32:function(v){this.realloc(4),k(this.buf,v,this.pos),this.pos+=4},writeFixed64:function(v){this.realloc(8),k(this.buf,v&-1,this.pos),k(this.buf,Math.floor(v*r),this.pos+4),this.pos+=8},writeSFixed64:function(v){this.realloc(8),k(this.buf,v&-1,this.pos),k(this.buf,Math.floor(v*r),this.pos+4),this.pos+=8},writeVarint:function(v){if(v=+v||0,v>268435455||v<0){l(v,this);return}this.realloc(4),this.buf[this.pos++]=v&127|(v>127?128:0),!(v<=127)&&(this.buf[this.pos++]=(v>>>=7)&127|(v>127?128:0),!(v<=127)&&(this.buf[this.pos++]=(v>>>=7)&127|(v>127?128:0),!(v<=127)&&(this.buf[this.pos++]=v>>>7&127)))},writeSVarint:function(v){this.writeVarint(v<0?-v*2-1:v*2)},writeBoolean:function(v){this.writeVarint(!!v)},writeString:function(v){v=String(v),this.realloc(v.length*4),this.pos++;var C=this.pos;this.pos=w(this.buf,v,this.pos);var I=this.pos-C;I>=128&&h(C,I,this),this.pos=C-1,this.writeVarint(I),this.pos+=I},writeFloat:function(v){this.realloc(4),t.write(this.buf,v,this.pos,!0,23,4),this.pos+=4},writeDouble:function(v){this.realloc(8),t.write(this.buf,v,this.pos,!0,52,8),this.pos+=8},writeBytes:function(v){var C=v.length;this.writeVarint(C),this.realloc(C);for(var I=0;I<C;I++)this.buf[this.pos++]=v[I]},writeRawMessage:function(v,C){this.pos++;var I=this.pos;v(C,this);var $=this.pos-I;$>=128&&h(I,$,this),this.pos=I-1,this.writeVarint($),this.pos+=$},writeMessage:function(v,C,I){this.writeTag(v,e.Bytes),this.writeRawMessage(C,I)},writePackedVarint:function(v,C){C.length&&this.writeMessage(v,d,C)},writePackedSVarint:function(v,C){C.length&&this.writeMessage(v,p,C)},writePackedBoolean:function(v,C){C.length&&this.writeMessage(v,A,C)},writePackedFloat:function(v,C){C.length&&this.writeMessage(v,_,C)},writePackedDouble:function(v,C){C.length&&this.writeMessage(v,g,C)},writePackedFixed32:function(v,C){C.length&&this.writeMessage(v,T,C)},writePackedSFixed32:function(v,C){C.length&&this.writeMessage(v,x,C)},writePackedFixed64:function(v,C){C.length&&this.writeMessage(v,P,C)},writePackedSFixed64:function(v,C){C.length&&this.writeMessage(v,B,C)},writeBytesField:function(v,C){this.writeTag(v,e.Bytes),this.writeBytes(C)},writeFixed32Field:function(v,C){this.writeTag(v,e.Fixed32),this.writeFixed32(C)},writeSFixed32Field:function(v,C){this.writeTag(v,e.Fixed32),this.writeSFixed32(C)},writeFixed64Field:function(v,C){this.writeTag(v,e.Fixed64),this.writeFixed64(C)},writeSFixed64Field:function(v,C){this.writeTag(v,e.Fixed64),this.writeSFixed64(C)},writeVarintField:function(v,C){this.writeTag(v,e.Varint),this.writeVarint(C)},writeSVarintField:function(v,C){this.writeTag(v,e.Varint),this.writeSVarint(C)},writeStringField:function(v,C){this.writeTag(v,e.Bytes),this.writeString(C)},writeFloatField:function(v,C){this.writeTag(v,e.Fixed32),this.writeFloat(C)},writeDoubleField:function(v,C){this.writeTag(v,e.Fixed64),this.writeDouble(C)},writeBooleanField:function(v,C){this.writeVarintField(v,!!C)}};function s(v,C,I){var $=I.buf,S,O;if(O=$[I.pos++],S=(O&112)>>4,O<128||(O=$[I.pos++],S|=(O&127)<<3,O<128)||(O=$[I.pos++],S|=(O&127)<<10,O<128)||(O=$[I.pos++],S|=(O&127)<<17,O<128)||(O=$[I.pos++],S|=(O&127)<<24,O<128)||(O=$[I.pos++],S|=(O&1)<<31,O<128))return u(v,S,C);throw new Error("Expected varint not more than 10 bytes")}function a(v){return v.type===e.Bytes?v.readVarint()+v.pos:v.pos+1}function u(v,C,I){return I?C*4294967296+(v>>>0):(C>>>0)*4294967296+(v>>>0)}function l(v,C){var I,$;if(v>=0?(I=v%4294967296|0,$=v/4294967296|0):(I=~(-v%4294967296),$=~(-v/4294967296),I^4294967295?I=I+1|0:(I=0,$=$+1|0)),v>=18446744073709552e3||v<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");C.realloc(10),f(I,$,C),c($,C)}function f(v,C,I){I.buf[I.pos++]=v&127|128,v>>>=7,I.buf[I.pos++]=v&127|128,v>>>=7,I.buf[I.pos++]=v&127|128,v>>>=7,I.buf[I.pos++]=v&127|128,v>>>=7,I.buf[I.pos]=v&127}function c(v,C){var I=(v&7)<<4;C.buf[C.pos++]|=I|((v>>>=3)?128:0),v&&(C.buf[C.pos++]=v&127|((v>>>=7)?128:0),v&&(C.buf[C.pos++]=v&127|((v>>>=7)?128:0),v&&(C.buf[C.pos++]=v&127|((v>>>=7)?128:0),v&&(C.buf[C.pos++]=v&127|((v>>>=7)?128:0),v&&(C.buf[C.pos++]=v&127)))))}function h(v,C,I){var $=C<=16383?1:C<=2097151?2:C<=268435455?3:Math.floor(Math.log(C)/(Math.LN2*7));I.realloc($);for(var S=I.pos-1;S>=v;S--)I.buf[S+$]=I.buf[S]}function d(v,C){for(var I=0;I<v.length;I++)C.writeVarint(v[I])}function p(v,C){for(var I=0;I<v.length;I++)C.writeSVarint(v[I])}function _(v,C){for(var I=0;I<v.length;I++)C.writeFloat(v[I])}function g(v,C){for(var I=0;I<v.length;I++)C.writeDouble(v[I])}function A(v,C){for(var I=0;I<v.length;I++)C.writeBoolean(v[I])}function T(v,C){for(var I=0;I<v.length;I++)C.writeFixed32(v[I])}function x(v,C){for(var I=0;I<v.length;I++)C.writeSFixed32(v[I])}function P(v,C){for(var I=0;I<v.length;I++)C.writeFixed64(v[I])}function B(v,C){for(var I=0;I<v.length;I++)C.writeSFixed64(v[I])}function D(v,C){return(v[C]|v[C+1]<<8|v[C+2]<<16)+v[C+3]*16777216}function k(v,C,I){v[I]=C,v[I+1]=C>>>8,v[I+2]=C>>>16,v[I+3]=C>>>24}function z(v,C){return(v[C]|v[C+1]<<8|v[C+2]<<16)+(v[C+3]<<24)}function K(v,C,I){for(var $="",S=C;S<I;){var O=v[S],M=null,U=O>239?4:O>223?3:O>191?2:1;if(S+U>I)break;var L,X,j;U===1?O<128&&(M=O):U===2?(L=v[S+1],(L&192)===128&&(M=(O&31)<<6|L&63,M<=127&&(M=null))):U===3?(L=v[S+1],X=v[S+2],(L&192)===128&&(X&192)===128&&(M=(O&15)<<12|(L&63)<<6|X&63,(M<=2047||M>=55296&&M<=57343)&&(M=null))):U===4&&(L=v[S+1],X=v[S+2],j=v[S+3],(L&192)===128&&(X&192)===128&&(j&192)===128&&(M=(O&15)<<18|(L&63)<<12|(X&63)<<6|j&63,(M<=65535||M>=1114112)&&(M=null))),M===null?(M=65533,U=1):M>65535&&(M-=65536,$+=String.fromCharCode(M>>>10&1023|55296),M=56320|M&1023),$+=String.fromCharCode(M),S+=U}return $}function H(v,C,I){return o.decode(v.subarray(C,I))}function w(v,C,I){for(var $=0,S,O;$<C.length;$++){if(S=C.charCodeAt($),S>55295&&S<57344)if(O)if(S<56320){v[I++]=239,v[I++]=191,v[I++]=189,O=S;continue}else S=O-55296<<10|S-56320|65536,O=null;else{S>56319||$+1===C.length?(v[I++]=239,v[I++]=191,v[I++]=189):O=S;continue}else O&&(v[I++]=239,v[I++]=191,v[I++]=189,O=null);S<128?v[I++]=S:(S<2048?v[I++]=S>>6|192:(S<65536?v[I++]=S>>12|224:(v[I++]=S>>18|240,v[I++]=S>>12&63|128),v[I++]=S>>6&63|128),v[I++]=S&63|128)}return I}return is}var Cg=Rg();const xg=Gt(Cg);var bg=Object.defineProperty,Ig=Object.defineProperties,Og=Object.getOwnPropertyDescriptors,sl=Object.getOwnPropertySymbols,Mg=Object.prototype.hasOwnProperty,Pg=Object.prototype.propertyIsEnumerable,al=(t,e,n)=>e in t?bg(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,ul=(t,e)=>{for(var n in e||(e={}))Mg.call(e,n)&&al(t,n,e[n]);if(sl)for(var n of sl(e))Pg.call(e,n)&&al(t,n,e[n]);return t},Ng=(t,e)=>Ig(t,Og(e)),ll=class{constructor(t,e,n,r){this.vectorLayerCache={},this.x=e,this.y=n,this.z=r,this.vectorTile=new Tg.VectorTile(new xg(t))}getTileData(t){if(!t||!this.vectorTile.layers[t])return[];if(this.vectorLayerCache[t])return this.vectorLayerCache[t];const e=this.vectorTile.layers[t];if(Array.isArray(e.features))return this.vectorLayerCache[t]=e.features,e.features;const n=[];for(let r=0;r<e.length;r++){const o=e.feature(r).toGeoJSON(this.x,this.y,this.z);n.push(Ng(ul({},o),{properties:ul({id:o.id},o.properties)}))}return this.vectorLayerCache[t]=n,n}getFeatureById(){throw new Error("Method not implemented.")}},Fg=Object.defineProperty,Bg=Object.defineProperties,Dg=Object.getOwnPropertyDescriptors,cl=Object.getOwnPropertySymbols,Lg=Object.prototype.hasOwnProperty,wg=Object.prototype.propertyIsEnumerable,fl=(t,e,n)=>e in t?Fg(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,js=(t,e)=>{for(var n in e||(e={}))Lg.call(e,n)&&fl(t,n,e[n]);if(cl)for(var n of cl(e))wg.call(e,n)&&fl(t,n,e[n]);return t},Vh=(t,e)=>Bg(t,Dg(e)),Ug=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),kg={tileSize:256,minZoom:0,maxZoom:1/0,zoomOffset:0,warp:!0},zg=(t,e,n,r,i)=>Ug(void 0,null,function*(){const o=jn(t,e);return new Promise(s=>{if(i)i({x:n.x,y:n.y,z:n.z},(a,u)=>{if(a||!u)s(void 0);else{const l=new ll(u,n.x,n.y,n.z);s(l)}});else{const a=ya(Vh(js({},r),{url:o}),(u,l)=>{if(u||!l)s(void 0);else{const f=new ll(l,n.x,n.y,n.z);s(f)}});n.xhrCancel=()=>a.cancel()}})});function Vg(t,e){const n=Array.isArray(t)?t[0]:t,r=(o,s)=>zg(n,o,s,e==null?void 0:e.requestParameters,e==null?void 0:e.getCustomData),i=Vh(js(js({},kg),e),{getTileData:r});return{data:n,dataArray:[],tilesetOptions:i,isTile:!0}}function Hg(t,e,n){switch(t){case"+":return e+n;case"-":return e-n;case"*":return e*n;case"/":return e/n;case"%":return e%n;case"^":return Math.pow(e,n);case"abs":return Math.abs(e);case"floor":return Math.floor(e);case"round":return Math.round(e);case"ceil":return Math.ceil(e);case"sin":return Math.sin(e);case"cos":return Math.cos(e);case"atan":return n===-1?Math.atan(e):Math.atan2(e,n);case"min":return Math.min(e,n);case"max":return Math.max(e,n);case"log10":return Math.log(e);case"log2":return Math.log2(e);default:return console.warn("Calculate symbol err! Return default 0"),0}}function kn(t){if(typeof t=="number")return()=>t;if(!Array.isArray(t))return()=>0;if(t.length===2&&t[0]==="band"&&typeof t[1]=="number"){const i=t[1];return(o,s)=>{var a,u;try{return(u=(a=o[i])==null?void 0:a[s])!=null?u:0}catch{return 0}}}const e=t[0];if(["abs","floor","round","ceil","sin","cos","log10","log2"].includes(e)){const i=kn(t[1]),s={abs:Math.abs,floor:Math.floor,round:Math.round,ceil:Math.ceil,sin:Math.sin,cos:Math.cos,log10:Math.log,log2:Math.log2}[e]||(a=>a);return(a,u)=>s(i(a,u))}if(e==="atan"){const i=kn(t[1]),o=t[2]!==void 0&&t[2]!==-1?kn(t[2]):null;return(s,a)=>{const u=i(s,a);return o?Math.atan2(u,o(s,a)):Math.atan(u)}}const n=kn(t[1]),r=kn(t[2]);return(i,o)=>{const s=n(i,o),a=r(i,o);return Hg(e,s,a)}}function zr(t,e){const{width:n,height:r}=e[0],i=e.map(u=>u.rasterData),o=n*r,s=kn(t),a=new Float32Array(o);for(let u=0;u<o;u++)a[u]=s(i,u);return a}var Xg={nd:{type:"operation",expression:["/",["-",["band",1],["band",0]],["+",["band",1],["band",0]]]},rgb:{type:"function",method:Wg}};function Wg(t,e){const n=t[0].rasterData,r=t[1].rasterData,i=t[2].rasterData,o=n.length,s=new Uint8Array(o*3),[a,u]=(e==null?void 0:e.countCut)||[2,98],l=(e==null?void 0:e.RMinMax)||$n(n,a,u),f=(e==null?void 0:e.GMinMax)||$n(r,a,u),c=(e==null?void 0:e.BMinMax)||$n(i,a,u);for(let h=0;h<o;h++){const d=h*3;s[d]=Math.max(0,n[h]-l[0]),s[d+1]=Math.max(0,r[h]-f[0]),s[d+2]=Math.max(0,i[h]-c[0])}return{rasterData:s,rMinMax:l,gMinMax:f,bMinMax:c}}function no(t,e,n=0,r=t.length-1){if(n===r)return t[n];const i=jg(t,n,r);return e===i?t[e]:e<i?no(t,e,n,i-1):no(t,e,i+1,r)}function jg(t,e,n){const r=t[n];let i=e;for(let o=e;o<n;o++)t[o]<=r&&([t[i],t[o]]=[t[o],t[i]],i++);return[t[i],t[n]]=[t[n],t[i]],i}function $n(t,e,n){const r=t.length,i=Math.ceil(r*e/100),o=Math.ceil(r*n/100),s=Array.from(t),a=no(s,i),u=no(s,o);return[a,u]}var $g=Object.defineProperty,Yg=Object.defineProperties,Zg=Object.getOwnPropertyDescriptors,hl=Object.getOwnPropertySymbols,Gg=Object.prototype.hasOwnProperty,Kg=Object.prototype.propertyIsEnumerable,dl=(t,e,n)=>e in t?$g(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,qg=(t,e)=>{for(var n in e||(e={}))Gg.call(e,n)&&dl(t,n,e[n]);if(hl)for(var n of hl(e))Kg.call(e,n)&&dl(t,n,e[n]);return t},Qg=(t,e)=>Yg(t,Zg(e)),Hh=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())});function Na(t,e,n){return Hh(this,null,function*(){if(t.length===0)return{rasterData:[0],width:1,heigh:1};const r=yield Promise.all(t.map(({data:u,bands:l=[0]})=>e(u,l))),i=[];r.forEach(u=>{Array.isArray(u)?i.push(...u):i.push(u)});const{width:o,height:s}=i[0];let a;switch(typeof n){case"function":a=n(i);break;case"object":Array.isArray(n)?a={rasterData:zr(n,i)}:a=Jg(n,i);break;default:a={rasterData:i[0].rasterData}}return Qg(qg({},a),{width:o,height:s})})}function Jg(t,e){const n=Xg[t.type];if(n.type==="function")return n.method(e,t==null?void 0:t.options);if(n.type==="operation")return t.type==="rgb"?em(n.expression,e):{rasterData:zr(n.expression,e)}}function em(t,e){t.r===void 0&&console.warn("Channel R lost in Operation! Use band[0] to fill!"),t.g===void 0&&console.warn("Channel G lost in Operation! Use band[0] to fill!"),t.b===void 0&&console.warn("Channel B lost in Operation! Use band[0] to fill!");const n=zr(t.r||["band",0],e),r=zr(t.g||["band",0],e),i=zr(t.b||["band",0],e);return[n,r,i]}function $s(t,e,n,r){return Hh(this,null,function*(){const i=yield Na(t,e,n);r(null,{data:i})})}function tm(t,e){const{extent:n=[121.168,30.2828,121.384,30.4219],coordinates:r,width:i,height:o,min:s,max:a,format:u,operation:l}=e;let f,c,h;if(u===void 0||Mh(t))f=Array.from(t),c=i,h=o;else{const _=Array.isArray(t)?t:[t];f=Na(_,u,l)}const d=ir(r,n);return{_id:1,dataArray:[{_id:1,data:f,width:c,height:h,min:s,max:a,coordinates:d}]}}function Qn(t){"@babel/helpers - typeof";return Qn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Qn(t)}function Xh(t,e){if(Qn(t)!="object"&&typeof t!="function"||!t)return t;for(var n,r,i=Xh.call,o=typeof Symbol<"u"&&(n=t[Symbol.toPrimitive])!=null,s=o?1:2;s--;)if((o||typeof(n=e==="string"==!s?t.valueOf:t.toString)=="function")&&(Qn(r=o?i.call(n,t,e||"default"):i.call(n,t))!="object"&&typeof r!="function"||!r))return r;throw new TypeError(o?"@@toPrimitive must return a primitive value.":"Cannot convert object to primitive value")}function Wh(t){var e=Xh(t,"string");return Qn(e)=="symbol"?e:e+""}function m(t,e,n){return(e=Wh(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function pl(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(t,i).enumerable})),n.push.apply(n,r)}return n}function W(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?pl(Object(n),!0).forEach(function(r){m(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):pl(Object(n)).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(n,r))})}return t}let ri=(function(t){return t.Normal="normal",t.PostProcessing="post-processing",t})({}),y=(function(t){return t[t.DEPTH_BUFFER_BIT=256]="DEPTH_BUFFER_BIT",t[t.STENCIL_BUFFER_BIT=1024]="STENCIL_BUFFER_BIT",t[t.COLOR_BUFFER_BIT=16384]="COLOR_BUFFER_BIT",t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ZERO=0]="ZERO",t[t.ONE=1]="ONE",t[t.SRC_COLOR=768]="SRC_COLOR",t[t.ONE_MINUS_SRC_COLOR=769]="ONE_MINUS_SRC_COLOR",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.DST_ALPHA=772]="DST_ALPHA",t[t.ONE_MINUS_DST_ALPHA=773]="ONE_MINUS_DST_ALPHA",t[t.DST_COLOR=774]="DST_COLOR",t[t.ONE_MINUS_DST_COLOR=775]="ONE_MINUS_DST_COLOR",t[t.SRC_ALPHA_SATURATE=776]="SRC_ALPHA_SATURATE",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.BLEND_EQUATION=32777]="BLEND_EQUATION",t[t.BLEND_EQUATION_RGB=32777]="BLEND_EQUATION_RGB",t[t.BLEND_EQUATION_ALPHA=34877]="BLEND_EQUATION_ALPHA",t[t.FUNC_SUBTRACT=32778]="FUNC_SUBTRACT",t[t.FUNC_REVERSE_SUBTRACT=32779]="FUNC_REVERSE_SUBTRACT",t[t.MAX_EXT=32776]="MAX_EXT",t[t.MIN_EXT=32775]="MIN_EXT",t[t.BLEND_DST_RGB=32968]="BLEND_DST_RGB",t[t.BLEND_SRC_RGB=32969]="BLEND_SRC_RGB",t[t.BLEND_DST_ALPHA=32970]="BLEND_DST_ALPHA",t[t.BLEND_SRC_ALPHA=32971]="BLEND_SRC_ALPHA",t[t.CONSTANT_COLOR=32769]="CONSTANT_COLOR",t[t.ONE_MINUS_CONSTANT_COLOR=32770]="ONE_MINUS_CONSTANT_COLOR",t[t.CONSTANT_ALPHA=32771]="CONSTANT_ALPHA",t[t.ONE_MINUS_CONSTANT_ALPHA=32772]="ONE_MINUS_CONSTANT_ALPHA",t[t.BLEND_COLOR=32773]="BLEND_COLOR",t[t.ARRAY_BUFFER=34962]="ARRAY_BUFFER",t[t.ELEMENT_ARRAY_BUFFER=34963]="ELEMENT_ARRAY_BUFFER",t[t.ARRAY_BUFFER_BINDING=34964]="ARRAY_BUFFER_BINDING",t[t.ELEMENT_ARRAY_BUFFER_BINDING=34965]="ELEMENT_ARRAY_BUFFER_BINDING",t[t.STREAM_DRAW=35040]="STREAM_DRAW",t[t.STATIC_DRAW=35044]="STATIC_DRAW",t[t.DYNAMIC_DRAW=35048]="DYNAMIC_DRAW",t[t.BUFFER_SIZE=34660]="BUFFER_SIZE",t[t.BUFFER_USAGE=34661]="BUFFER_USAGE",t[t.CURRENT_VERTEX_ATTRIB=34342]="CURRENT_VERTEX_ATTRIB",t[t.FRONT=1028]="FRONT",t[t.BACK=1029]="BACK",t[t.FRONT_AND_BACK=1032]="FRONT_AND_BACK",t[t.CULL_FACE=2884]="CULL_FACE",t[t.BLEND=3042]="BLEND",t[t.DITHER=3024]="DITHER",t[t.STENCIL_TEST=2960]="STENCIL_TEST",t[t.DEPTH_TEST=2929]="DEPTH_TEST",t[t.SCISSOR_TEST=3089]="SCISSOR_TEST",t[t.POLYGON_OFFSET_FILL=32823]="POLYGON_OFFSET_FILL",t[t.SAMPLE_ALPHA_TO_COVERAGE=32926]="SAMPLE_ALPHA_TO_COVERAGE",t[t.SAMPLE_COVERAGE=32928]="SAMPLE_COVERAGE",t[t.NO_ERROR=0]="NO_ERROR",t[t.INVALID_ENUM=1280]="INVALID_ENUM",t[t.INVALID_VALUE=1281]="INVALID_VALUE",t[t.INVALID_OPERATION=1282]="INVALID_OPERATION",t[t.OUT_OF_MEMORY=1285]="OUT_OF_MEMORY",t[t.CW=2304]="CW",t[t.CCW=2305]="CCW",t[t.LINE_WIDTH=2849]="LINE_WIDTH",t[t.ALIASED_POINT_SIZE_RANGE=33901]="ALIASED_POINT_SIZE_RANGE",t[t.ALIASED_LINE_WIDTH_RANGE=33902]="ALIASED_LINE_WIDTH_RANGE",t[t.CULL_FACE_MODE=2885]="CULL_FACE_MODE",t[t.FRONT_FACE=2886]="FRONT_FACE",t[t.DEPTH_RANGE=2928]="DEPTH_RANGE",t[t.DEPTH_WRITEMASK=2930]="DEPTH_WRITEMASK",t[t.DEPTH_CLEAR_VALUE=2931]="DEPTH_CLEAR_VALUE",t[t.DEPTH_FUNC=2932]="DEPTH_FUNC",t[t.STENCIL_CLEAR_VALUE=2961]="STENCIL_CLEAR_VALUE",t[t.STENCIL_FUNC=2962]="STENCIL_FUNC",t[t.STENCIL_FAIL=2964]="STENCIL_FAIL",t[t.STENCIL_PASS_DEPTH_FAIL=2965]="STENCIL_PASS_DEPTH_FAIL",t[t.STENCIL_PASS_DEPTH_PASS=2966]="STENCIL_PASS_DEPTH_PASS",t[t.STENCIL_REF=2967]="STENCIL_REF",t[t.STENCIL_VALUE_MASK=2963]="STENCIL_VALUE_MASK",t[t.STENCIL_WRITEMASK=2968]="STENCIL_WRITEMASK",t[t.STENCIL_BACK_FUNC=34816]="STENCIL_BACK_FUNC",t[t.STENCIL_BACK_FAIL=34817]="STENCIL_BACK_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_FAIL=34818]="STENCIL_BACK_PASS_DEPTH_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_PASS=34819]="STENCIL_BACK_PASS_DEPTH_PASS",t[t.STENCIL_BACK_REF=36003]="STENCIL_BACK_REF",t[t.STENCIL_BACK_VALUE_MASK=36004]="STENCIL_BACK_VALUE_MASK",t[t.STENCIL_BACK_WRITEMASK=36005]="STENCIL_BACK_WRITEMASK",t[t.VIEWPORT=2978]="VIEWPORT",t[t.SCISSOR_BOX=3088]="SCISSOR_BOX",t[t.COLOR_CLEAR_VALUE=3106]="COLOR_CLEAR_VALUE",t[t.COLOR_WRITEMASK=3107]="COLOR_WRITEMASK",t[t.UNPACK_ALIGNMENT=3317]="UNPACK_ALIGNMENT",t[t.PACK_ALIGNMENT=3333]="PACK_ALIGNMENT",t[t.MAX_TEXTURE_SIZE=3379]="MAX_TEXTURE_SIZE",t[t.MAX_VIEWPORT_DIMS=3386]="MAX_VIEWPORT_DIMS",t[t.SUBPIXEL_BITS=3408]="SUBPIXEL_BITS",t[t.RED_BITS=3410]="RED_BITS",t[t.GREEN_BITS=3411]="GREEN_BITS",t[t.BLUE_BITS=3412]="BLUE_BITS",t[t.ALPHA_BITS=3413]="ALPHA_BITS",t[t.DEPTH_BITS=3414]="DEPTH_BITS",t[t.STENCIL_BITS=3415]="STENCIL_BITS",t[t.POLYGON_OFFSET_UNITS=10752]="POLYGON_OFFSET_UNITS",t[t.POLYGON_OFFSET_FACTOR=32824]="POLYGON_OFFSET_FACTOR",t[t.TEXTURE_BINDING_2D=32873]="TEXTURE_BINDING_2D",t[t.SAMPLE_BUFFERS=32936]="SAMPLE_BUFFERS",t[t.SAMPLES=32937]="SAMPLES",t[t.SAMPLE_COVERAGE_VALUE=32938]="SAMPLE_COVERAGE_VALUE",t[t.SAMPLE_COVERAGE_INVERT=32939]="SAMPLE_COVERAGE_INVERT",t[t.COMPRESSED_TEXTURE_FORMATS=34467]="COMPRESSED_TEXTURE_FORMATS",t[t.DONT_CARE=4352]="DONT_CARE",t[t.FASTEST=4353]="FASTEST",t[t.NICEST=4354]="NICEST",t[t.GENERATE_MIPMAP_HINT=33170]="GENERATE_MIPMAP_HINT",t[t.BYTE=5120]="BYTE",t[t.UNSIGNED_BYTE=5121]="UNSIGNED_BYTE",t[t.SHORT=5122]="SHORT",t[t.UNSIGNED_SHORT=5123]="UNSIGNED_SHORT",t[t.INT=5124]="INT",t[t.UNSIGNED_INT=5125]="UNSIGNED_INT",t[t.FLOAT=5126]="FLOAT",t[t.DEPTH_COMPONENT=6402]="DEPTH_COMPONENT",t[t.ALPHA=6406]="ALPHA",t[t.RGB=6407]="RGB",t[t.RGBA=6408]="RGBA",t[t.LUMINANCE=6409]="LUMINANCE",t[t.LUMINANCE_ALPHA=6410]="LUMINANCE_ALPHA",t[t.RED=6403]="RED",t[t.UNSIGNED_SHORT_4_4_4_4=32819]="UNSIGNED_SHORT_4_4_4_4",t[t.UNSIGNED_SHORT_5_5_5_1=32820]="UNSIGNED_SHORT_5_5_5_1",t[t.UNSIGNED_SHORT_5_6_5=33635]="UNSIGNED_SHORT_5_6_5",t[t.FRAGMENT_SHADER=35632]="FRAGMENT_SHADER",t[t.VERTEX_SHADER=35633]="VERTEX_SHADER",t[t.MAX_VERTEX_ATTRIBS=34921]="MAX_VERTEX_ATTRIBS",t[t.MAX_VERTEX_UNIFORM_VECTORS=36347]="MAX_VERTEX_UNIFORM_VECTORS",t[t.MAX_VARYING_VECTORS=36348]="MAX_VARYING_VECTORS",t[t.MAX_COMBINED_TEXTURE_IMAGE_UNITS=35661]="MAX_COMBINED_TEXTURE_IMAGE_UNITS",t[t.MAX_VERTEX_TEXTURE_IMAGE_UNITS=35660]="MAX_VERTEX_TEXTURE_IMAGE_UNITS",t[t.MAX_TEXTURE_IMAGE_UNITS=34930]="MAX_TEXTURE_IMAGE_UNITS",t[t.MAX_FRAGMENT_UNIFORM_VECTORS=36349]="MAX_FRAGMENT_UNIFORM_VECTORS",t[t.SHADER_TYPE=35663]="SHADER_TYPE",t[t.DELETE_STATUS=35712]="DELETE_STATUS",t[t.LINK_STATUS=35714]="LINK_STATUS",t[t.VALIDATE_STATUS=35715]="VALIDATE_STATUS",t[t.ATTACHED_SHADERS=35717]="ATTACHED_SHADERS",t[t.ACTIVE_UNIFORMS=35718]="ACTIVE_UNIFORMS",t[t.ACTIVE_ATTRIBUTES=35721]="ACTIVE_ATTRIBUTES",t[t.SHADING_LANGUAGE_VERSION=35724]="SHADING_LANGUAGE_VERSION",t[t.CURRENT_PROGRAM=35725]="CURRENT_PROGRAM",t[t.NEVER=512]="NEVER",t[t.LESS=513]="LESS",t[t.EQUAL=514]="EQUAL",t[t.LEQUAL=515]="LEQUAL",t[t.GREATER=516]="GREATER",t[t.NOTEQUAL=517]="NOTEQUAL",t[t.GEQUAL=518]="GEQUAL",t[t.ALWAYS=519]="ALWAYS",t[t.KEEP=7680]="KEEP",t[t.REPLACE=7681]="REPLACE",t[t.INCR=7682]="INCR",t[t.DECR=7683]="DECR",t[t.INVERT=5386]="INVERT",t[t.INCR_WRAP=34055]="INCR_WRAP",t[t.DECR_WRAP=34056]="DECR_WRAP",t[t.VENDOR=7936]="VENDOR",t[t.RENDERER=7937]="RENDERER",t[t.VERSION=7938]="VERSION",t[t.NEAREST=9728]="NEAREST",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.TEXTURE_2D=3553]="TEXTURE_2D",t[t.TEXTURE=5890]="TEXTURE",t[t.TEXTURE_CUBE_MAP=34067]="TEXTURE_CUBE_MAP",t[t.TEXTURE_BINDING_CUBE_MAP=34068]="TEXTURE_BINDING_CUBE_MAP",t[t.TEXTURE_CUBE_MAP_POSITIVE_X=34069]="TEXTURE_CUBE_MAP_POSITIVE_X",t[t.TEXTURE_CUBE_MAP_NEGATIVE_X=34070]="TEXTURE_CUBE_MAP_NEGATIVE_X",t[t.TEXTURE_CUBE_MAP_POSITIVE_Y=34071]="TEXTURE_CUBE_MAP_POSITIVE_Y",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Y=34072]="TEXTURE_CUBE_MAP_NEGATIVE_Y",t[t.TEXTURE_CUBE_MAP_POSITIVE_Z=34073]="TEXTURE_CUBE_MAP_POSITIVE_Z",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Z=34074]="TEXTURE_CUBE_MAP_NEGATIVE_Z",t[t.MAX_CUBE_MAP_TEXTURE_SIZE=34076]="MAX_CUBE_MAP_TEXTURE_SIZE",t[t.TEXTURE0=33984]="TEXTURE0",t[t.TEXTURE1=33985]="TEXTURE1",t[t.TEXTURE2=33986]="TEXTURE2",t[t.TEXTURE3=33987]="TEXTURE3",t[t.TEXTURE4=33988]="TEXTURE4",t[t.TEXTURE5=33989]="TEXTURE5",t[t.TEXTURE6=33990]="TEXTURE6",t[t.TEXTURE7=33991]="TEXTURE7",t[t.TEXTURE8=33992]="TEXTURE8",t[t.TEXTURE9=33993]="TEXTURE9",t[t.TEXTURE10=33994]="TEXTURE10",t[t.TEXTURE11=33995]="TEXTURE11",t[t.TEXTURE12=33996]="TEXTURE12",t[t.TEXTURE13=33997]="TEXTURE13",t[t.TEXTURE14=33998]="TEXTURE14",t[t.TEXTURE15=33999]="TEXTURE15",t[t.TEXTURE16=34e3]="TEXTURE16",t[t.TEXTURE17=34001]="TEXTURE17",t[t.TEXTURE18=34002]="TEXTURE18",t[t.TEXTURE19=34003]="TEXTURE19",t[t.TEXTURE20=34004]="TEXTURE20",t[t.TEXTURE21=34005]="TEXTURE21",t[t.TEXTURE22=34006]="TEXTURE22",t[t.TEXTURE23=34007]="TEXTURE23",t[t.TEXTURE24=34008]="TEXTURE24",t[t.TEXTURE25=34009]="TEXTURE25",t[t.TEXTURE26=34010]="TEXTURE26",t[t.TEXTURE27=34011]="TEXTURE27",t[t.TEXTURE28=34012]="TEXTURE28",t[t.TEXTURE29=34013]="TEXTURE29",t[t.TEXTURE30=34014]="TEXTURE30",t[t.TEXTURE31=34015]="TEXTURE31",t[t.ACTIVE_TEXTURE=34016]="ACTIVE_TEXTURE",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.FLOAT_VEC2=35664]="FLOAT_VEC2",t[t.FLOAT_VEC3=35665]="FLOAT_VEC3",t[t.FLOAT_VEC4=35666]="FLOAT_VEC4",t[t.INT_VEC2=35667]="INT_VEC2",t[t.INT_VEC3=35668]="INT_VEC3",t[t.INT_VEC4=35669]="INT_VEC4",t[t.BOOL=35670]="BOOL",t[t.BOOL_VEC2=35671]="BOOL_VEC2",t[t.BOOL_VEC3=35672]="BOOL_VEC3",t[t.BOOL_VEC4=35673]="BOOL_VEC4",t[t.FLOAT_MAT2=35674]="FLOAT_MAT2",t[t.FLOAT_MAT3=35675]="FLOAT_MAT3",t[t.FLOAT_MAT4=35676]="FLOAT_MAT4",t[t.SAMPLER_2D=35678]="SAMPLER_2D",t[t.SAMPLER_CUBE=35680]="SAMPLER_CUBE",t[t.VERTEX_ATTRIB_ARRAY_ENABLED=34338]="VERTEX_ATTRIB_ARRAY_ENABLED",t[t.VERTEX_ATTRIB_ARRAY_SIZE=34339]="VERTEX_ATTRIB_ARRAY_SIZE",t[t.VERTEX_ATTRIB_ARRAY_STRIDE=34340]="VERTEX_ATTRIB_ARRAY_STRIDE",t[t.VERTEX_ATTRIB_ARRAY_TYPE=34341]="VERTEX_ATTRIB_ARRAY_TYPE",t[t.VERTEX_ATTRIB_ARRAY_NORMALIZED=34922]="VERTEX_ATTRIB_ARRAY_NORMALIZED",t[t.VERTEX_ATTRIB_ARRAY_POINTER=34373]="VERTEX_ATTRIB_ARRAY_POINTER",t[t.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING=34975]="VERTEX_ATTRIB_ARRAY_BUFFER_BINDING",t[t.COMPILE_STATUS=35713]="COMPILE_STATUS",t[t.LOW_FLOAT=36336]="LOW_FLOAT",t[t.MEDIUM_FLOAT=36337]="MEDIUM_FLOAT",t[t.HIGH_FLOAT=36338]="HIGH_FLOAT",t[t.LOW_INT=36339]="LOW_INT",t[t.MEDIUM_INT=36340]="MEDIUM_INT",t[t.HIGH_INT=36341]="HIGH_INT",t[t.FRAMEBUFFER=36160]="FRAMEBUFFER",t[t.RENDERBUFFER=36161]="RENDERBUFFER",t[t.RGBA4=32854]="RGBA4",t[t.RGB5_A1=32855]="RGB5_A1",t[t.RGB565=36194]="RGB565",t[t.DEPTH_COMPONENT16=33189]="DEPTH_COMPONENT16",t[t.STENCIL_INDEX=6401]="STENCIL_INDEX",t[t.STENCIL_INDEX8=36168]="STENCIL_INDEX8",t[t.DEPTH_STENCIL=34041]="DEPTH_STENCIL",t[t.RENDERBUFFER_WIDTH=36162]="RENDERBUFFER_WIDTH",t[t.RENDERBUFFER_HEIGHT=36163]="RENDERBUFFER_HEIGHT",t[t.RENDERBUFFER_INTERNAL_FORMAT=36164]="RENDERBUFFER_INTERNAL_FORMAT",t[t.RENDERBUFFER_RED_SIZE=36176]="RENDERBUFFER_RED_SIZE",t[t.RENDERBUFFER_GREEN_SIZE=36177]="RENDERBUFFER_GREEN_SIZE",t[t.RENDERBUFFER_BLUE_SIZE=36178]="RENDERBUFFER_BLUE_SIZE",t[t.RENDERBUFFER_ALPHA_SIZE=36179]="RENDERBUFFER_ALPHA_SIZE",t[t.RENDERBUFFER_DEPTH_SIZE=36180]="RENDERBUFFER_DEPTH_SIZE",t[t.RENDERBUFFER_STENCIL_SIZE=36181]="RENDERBUFFER_STENCIL_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE=36048]="FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME=36049]="FRAMEBUFFER_ATTACHMENT_OBJECT_NAME",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL=36050]="FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE=36051]="FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE",t[t.COLOR_ATTACHMENT0=36064]="COLOR_ATTACHMENT0",t[t.DEPTH_ATTACHMENT=36096]="DEPTH_ATTACHMENT",t[t.STENCIL_ATTACHMENT=36128]="STENCIL_ATTACHMENT",t[t.DEPTH_STENCIL_ATTACHMENT=33306]="DEPTH_STENCIL_ATTACHMENT",t[t.NONE=0]="NONE",t[t.FRAMEBUFFER_COMPLETE=36053]="FRAMEBUFFER_COMPLETE",t[t.FRAMEBUFFER_INCOMPLETE_ATTACHMENT=36054]="FRAMEBUFFER_INCOMPLETE_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT=36055]="FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_DIMENSIONS=36057]="FRAMEBUFFER_INCOMPLETE_DIMENSIONS",t[t.FRAMEBUFFER_UNSUPPORTED=36061]="FRAMEBUFFER_UNSUPPORTED",t[t.FRAMEBUFFER_BINDING=36006]="FRAMEBUFFER_BINDING",t[t.RENDERBUFFER_BINDING=36007]="RENDERBUFFER_BINDING",t[t.MAX_RENDERBUFFER_SIZE=34024]="MAX_RENDERBUFFER_SIZE",t[t.INVALID_FRAMEBUFFER_OPERATION=1286]="INVALID_FRAMEBUFFER_OPERATION",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL",t[t.UNPACK_PREMULTIPLY_ALPHA_WEBGL=37441]="UNPACK_PREMULTIPLY_ALPHA_WEBGL",t[t.CONTEXT_LOST_WEBGL=37442]="CONTEXT_LOST_WEBGL",t[t.UNPACK_COLORSPACE_CONVERSION_WEBGL=37443]="UNPACK_COLORSPACE_CONVERSION_WEBGL",t[t.BROWSER_DEFAULT_WEBGL=37444]="BROWSER_DEFAULT_WEBGL",t})({});const nm=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`,{camelCase:rm,isNil:im,upperFirst:om}=Le;class Kt{constructor(){m(this,"shaderModuleService",void 0),m(this,"rendererService",void 0),m(this,"config",void 0),m(this,"quad",nm),m(this,"enabled",!0),m(this,"renderToScreen",!1),m(this,"model",void 0),m(this,"name",void 0),m(this,"optionsToUpdate",{})}getName(){return this.name}setName(e){this.name=e}getType(){return ri.PostProcessing}init(e,n){this.config=n,this.rendererService=e.getContainer().rendererService,this.shaderModuleService=e.getContainer().shaderModuleService;const{createAttribute:r,createBuffer:i,createModel:o}=this.rendererService,{vs:s,fs:a,uniforms:u}=this.setupShaders();this.model=o({vs:s,fs:a,attributes:{a_Position:r({buffer:i({data:[-4,-4,4,-4,0,4],type:y.FLOAT}),size:2})},uniforms:W(W({u_Texture:null},u),this.config&&this.convertOptionsToUniforms(this.config)),depth:{enable:!1},count:3,blend:{enable:this.getName()==="copy"}})}render(e,n){const r=e.multiPassRenderer.getPostProcessor(),{useFramebuffer:i,getViewportSize:o,clear:s}=this.rendererService,{width:a,height:u}=o();i(this.renderToScreen?null:r.getWriteFBO(),()=>{s({framebuffer:r.getWriteFBO(),color:[0,0,0,0],depth:1,stencil:0});const l=W({u_BloomFinal:0,u_Texture:r.getReadFBO(),u_ViewportSize:[a,u]},this.convertOptionsToUniforms(this.optionsToUpdate));n&&(l.u_BloomFinal=1,l.u_Texture2=n),this.model.draw({uniforms:l})})}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}setRenderToScreen(e){this.renderToScreen=e}updateOptions(e){this.optionsToUpdate=W(W({},this.optionsToUpdate),e)}setupShaders(){throw new Error("Method not implemented.")}convertOptionsToUniforms(e){const n={};return Object.keys(e).forEach(r=>{im(e[r])||(n[`u_${om(rm(r))}`]=e[r])}),n}}function sm(t){let e=0;switch(t){case"vec2":case"ivec2":e=2;break;case"vec3":case"ivec3":e=3;break;case"vec4":case"ivec4":case"mat2":e=4;break;case"mat3":e=9;break;case"mat4":e=16;break}return e}const am=/uniform\s+(bool|float|int|vec2|vec3|vec4|ivec2|ivec3|ivec4|mat2|mat3|mat4|sampler2D|samplerCube)\s+([\s\S]*?);/g;function _l(t,e=!1){const n={};return t=t.replace(am,(r,i,o)=>{const s=o.split(":"),a=s[0].trim();let u="";switch(s.length>1&&(u=s[1].trim()),i){case"bool":u=u==="true";break;case"float":case"int":u=Number(u);break;case"vec2":case"vec3":case"vec4":case"ivec2":case"ivec3":case"ivec4":case"mat2":case"mat3":case"mat4":u?u=u.replace("[","").replace("]","").split(",").reduce((l,f)=>(l.push(Number(f.trim())),l),[]):u=new Array(sm(i)).fill(0);break}return n[a]=u,`${e?"uniform ":""}${i} ${a};
`}),{content:t,uniforms:n}}function os(t){let{content:e,uniforms:n}=_l(t,!0);return e=e.replace(/(\s*uniform\s*.*\s*){((?:\s*.*\s*)*?)};/g,(r,i,o)=>{o=o.trim().replace(/^.*$/gm,u=>`uniform ${u}`);const{content:s,uniforms:a}=_l(o);return Object.assign(n,a),`${i}{
${s}
};`}),{content:e,uniforms:n}}const _n={ProjectionMatrix:"u_ProjectionMatrix",ViewMatrix:"u_ViewMatrix",ViewProjectionMatrix:"u_ViewProjectionMatrix",Zoom:"u_Zoom",ZoomScale:"u_ZoomScale",FocalDistance:"u_FocalDistance",CameraPosition:"u_CameraPosition"};let ro=(function(t){return t.TOPRIGHT="topright",t.TOPLEFT="topleft",t.BOTTOMRIGHT="bottomright",t.BOTTOMLEFT="bottomleft",t.TOPCENTER="topcenter",t.BOTTOMCENTER="bottomcenter",t.LEFTCENTER="leftcenter",t.RIGHTCENTER="rightcenter",t.LEFTTOP="lefttop",t.RIGHTTOP="righttop",t.LEFTBOTTOM="leftbottom",t.RIGHTBOTTOM="rightbottom",t})({}),io=(function(t){return t[t.LNGLAT=1]="LNGLAT",t[t.LNGLAT_OFFSET=2]="LNGLAT_OFFSET",t[t.VECTOR_TILE=3]="VECTOR_TILE",t[t.IDENTITY=4]="IDENTITY",t[t.METER_OFFSET=5]="METER_OFFSET",t})({});const Pn={CoordinateSystem:"u_CoordinateSystem",ViewportCenter:"u_ViewportCenter",ViewportCenterProjection:"u_ViewportCenterProjection",PixelsPerDegree:"u_PixelsPerDegree",PixelsPerDegree2:"u_PixelsPerDegree2",PixelsPerMeter:"u_PixelsPerMeter"};var Xe={LayerInitStart:"layerInitStart",LayerInitEnd:"layerInitEnd",SourceInitStart:"sourceInitStart",SourceInitEnd:"sourceInitEnd",ScaleInitStart:"scaleInitStart",ScaleInitEnd:"scaleInitEnd",MappingStart:"mappingStart",MappingEnd:"mappingEnd",BuildModelStart:"buildModelStart",BuildModelEnd:"buildModelEnd"};let $e=(function(t){return t.Hover="hover",t.Click="click",t.DblClick="dblclick",t.Select="select",t.Active="active",t.Drag="drag",t.Press="press",t})({}),nn=(function(t){return t.normal="normal",t.additive="additive",t.subtractive="subtractive",t.min="min",t.max="max",t.none="none",t})({}),mn=(function(t){return t.MULTIPLE="MULTIPLE",t.SINGLE="SINGLE",t})({}),Mo=(function(t){return t.AND="and",t.OR="or",t})({}),Ze=(function(t){return t.INIT="init",t.UPDATE="update",t})({}),Ae=(function(t){return t.LINEAR="linear",t.SEQUENTIAL="sequential",t.POWER="power",t.LOG="log",t.IDENTITY="identity",t.TIME="time",t.QUANTILE="quantile",t.QUANTIZE="quantize",t.THRESHOLD="threshold",t.CAT="cat",t.DIVERGING="diverging",t.CUSTOM="threshold",t})({}),Nn=(function(t){return t.CONSTANT="constant",t.VARIABLE="variable",t})({}),re=(function(t){return t[t.Attribute=0]="Attribute",t[t.InstancedAttribute=1]="InstancedAttribute",t[t.Uniform=2]="Uniform",t})({});const vl=["mapload","mapchange","mapAfterFrameChange"];var mi={exports:{}},gl;function um(){if(gl)return mi.exports;gl=1,mi.exports=e,mi.exports.default=e;var t=1e20;function e(s,a,u,l,f,c){this.fontSize=s||24,this.buffer=a===void 0?3:a,this.cutoff=l||.25,this.fontFamily=f||"sans-serif",this.fontWeight=c||"normal",this.radius=u||8;var h=this.size=this.fontSize+this.buffer*2,d=h+this.buffer*2;this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=h,this.ctx=this.canvas.getContext("2d"),this.ctx.font=this.fontWeight+" "+this.fontSize+"px "+this.fontFamily,this.ctx.textAlign="left",this.ctx.fillStyle="black",this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d),this.useMetrics=this.ctx.measureText("A").actualBoundingBoxLeft!==void 0,this.middle=Math.round(h/2*(navigator.userAgent.indexOf("Gecko/")>=0?1.2:1))}function n(s,a,u,l,f,c,h){c.fill(t,0,a*u),h.fill(0,0,a*u);for(var d=(a-l)/2,p=0;p<f;p++)for(var _=0;_<l;_++){var g=(p+d)*a+_+d,A=s.data[4*(p*l+_)+3]/255;if(A===1)c[g]=0,h[g]=t;else if(A===0)c[g]=t,h[g]=0;else{var T=Math.max(0,.5-A),x=Math.max(0,A-.5);c[g]=T*T,h[g]=x*x}}}function r(s,a,u,l,f,c,h){for(var d=0;d<a*u;d++){var p=Math.sqrt(l[d])-Math.sqrt(f[d]);s[d]=Math.round(255-255*(p/c+h))}}e.prototype._draw=function(s,a){var u=this.ctx.measureText(s),l=u.width,f=2*this.buffer,c,h,d,p,_,g,A,T;a&&this.useMetrics?(_=Math.floor(u.actualBoundingBoxAscent),T=this.buffer+Math.ceil(u.actualBoundingBoxAscent),g=this.buffer,A=this.buffer,h=Math.min(this.size,Math.ceil(u.actualBoundingBoxRight-u.actualBoundingBoxLeft)),p=Math.min(this.size-g,Math.ceil(u.actualBoundingBoxAscent+u.actualBoundingBoxDescent)),c=h+f,d=p+f,this.ctx.textBaseline="alphabetic"):(c=h=this.size,d=p=this.size,_=19*this.fontSize/24,g=A=0,T=this.middle,this.ctx.textBaseline="middle");var x;h&&p&&(this.ctx.clearRect(A,g,h,p),this.ctx.fillText(s,this.buffer,T),x=this.ctx.getImageData(A,g,h,p));var P=new Uint8ClampedArray(c*d);return n(x,c,d,h,p,this.gridOuter,this.gridInner),i(this.gridOuter,c,d,this.f,this.v,this.z),i(this.gridInner,c,d,this.f,this.v,this.z),r(P,c,d,this.gridOuter,this.gridInner,this.radius,this.cutoff),{data:P,metrics:{width:h,height:p,sdfWidth:c,sdfHeight:d,top:_,left:0,advance:l}}},e.prototype.draw=function(s){return this._draw(s,!1).data},e.prototype.drawWithMetrics=function(s){return this._draw(s,!0)};function i(s,a,u,l,f,c){for(var h=0;h<a;h++)o(s,h,a,u,l,f,c);for(var d=0;d<u;d++)o(s,d*a,1,a,l,f,c)}function o(s,a,u,l,f,c,h){var d,p,_,g;for(c[0]=0,h[0]=-t,h[1]=t,d=0;d<l;d++)f[d]=s[a+d*u];for(d=1,p=0,_=0;d<l;d++){do g=c[p],_=(f[d]-f[g]+d*d-g*g)/(d-g)/2;while(_<=h[p]&&--p>-1);p++,c[p]=d,h[p]=_,h[p+1]=t}for(d=0,p=0;d<l;d++){for(;h[p+1]<d;)p++;g=c[p],s[a+d*u]=f[g]+(d-g)*(d-g)}}return mi.exports}var lm=um();const cm=Gt(lm),_r=30;function fm({characterSet:t,getFontWidth:e,fontHeight:n,buffer:r,maxCanvasWidth:i,mapping:o={},xOffset:s=0,yOffset:a=0}){let u=0,l=s;Array.from(t).forEach((c,h)=>{if(!o[c]){const d=e(c,h);l+_r>i&&(l=0,u++),o[c]={x:l,y:a+u*_r,width:_r,height:_r,advance:d},l+=_r}});const f=n+r*2;return{mapping:o,xOffset:l,yOffset:a+u*f,canvasHeight:jh(a+(u+1)*f)}}function hm(t,e,n){let r=0,i=0,o=0,s=[];const a={};for(const l of t)if(!a[l.id]){const{size:f}=l;r+f+e>n&&(ml(a,s,i),r=0,i=o+i+e,o=0,s=[]),s.push({icon:l,xOffset:r}),r=r+f+e,o=Math.max(o,f)}s.length>0&&ml(a,s,i);const u=jh(o+i+e);return{mapping:a,canvasHeight:u}}function ml(t,e,n){for(const r of e){const{icon:i,xOffset:o}=r;t[i.id]=W(W({},i),{},{x:o,y:n,image:i.image,width:i.width,height:i.height})}}function jh(t){return Math.pow(2,Math.ceil(Math.log2(t)))}const dm=Tm(),pm="sans-serif",_m="normal",vm=24,gm=3,mm=.25,Em=8,El=1024,ym=1,yl=1,Am=3;function Tm(){const t=[];for(let e=32;e<128;e++)t.push(String.fromCharCode(e));return t}function Al(t,e,n,r){t.font=`${r} ${n}px ${e}`,t.fillStyle="black",t.textBaseline="middle"}function Tl(t,e){for(let n=0;n<t.length;n++)e.data[4*n+3]=t[n]}function Sl(t){return String.fromCharCode(parseInt(t.replace("&#x","").replace(";",""),16))}class Sm extends ot.EventEmitter{constructor(...e){super(...e),m(this,"fontAtlas",void 0),m(this,"iconFontMap",void 0),m(this,"iconFontGlyphs",{}),m(this,"fontOptions",void 0),m(this,"key",void 0),m(this,"cache",new d0(Am))}get scale(){return yl}get canvas(){const e=this.cache.get(this.key);return e&&e.data}get mapping(){const e=this.cache.get(this.key);return e&&e.mapping||{}}getCanvasByKey(e){const n=this.cache.get(e);return n&&n.data}getMappingByKey(e){const n=this.cache.get(e);return n&&n.mapping||{}}init(){this.cache.clear(),this.fontOptions={fontFamily:pm,fontWeight:_m,characterSet:dm,fontSize:vm,buffer:gm,sdf:!0,cutoff:mm,radius:Em,iconfont:!1},this.key="",this.iconFontMap=new Map}addIconGlyphs(e){e.forEach(n=>{this.iconFontGlyphs[n.name]=n.unicode})}addIconFont(e,n){this.iconFontMap.set(e,n)}getIconFontKey(e){return this.iconFontMap.get(e)||e}getGlyph(e){return this.iconFontGlyphs[e]?String.fromCharCode(parseInt(this.iconFontGlyphs[e],16)):""}setFontOptions(e){this.fontOptions=W(W({},this.fontOptions),e),this.key=this.getKey();const n=this.getNewChars(this.key,this.fontOptions.characterSet),r=this.cache.get(this.key);if(r&&n.length===0)return;const i=this.generateFontAtlas(this.key,n,r);this.fontAtlas=i,this.cache.set(this.key,i)}addFontFace(e,n){const r=document.createElement("style");r.type="text/css",r.innerText=`
        @font-face{
            font-family: '${e}';
            src: url('${n}') format('woff2'),
            url('${n}') format('woff'),
            url('${n}') format('truetype');
        }`,r.onload=()=>{if(document.fonts)try{document.fonts.load(`24px ${e}`,"L7text"),document.fonts.ready.then(()=>{this.emit("fontloaded",{fontFamily:e})})}catch(i){console.warn("当前环境不支持 document.fonts !"),console.warn("当前环境不支持 iconfont !"),console.warn(i)}},document.getElementsByTagName("head")[0].appendChild(r)}destroy(){this.cache.clear(),this.iconFontMap.clear()}generateFontAtlas(e,n,r){const{fontFamily:i,fontWeight:o,fontSize:s,buffer:a,sdf:u,radius:l,cutoff:f,iconfont:c}=this.fontOptions;let h=r&&r.data;h||(h=window.document.createElement("canvas"),h.width=El);const d=h.getContext("2d",{willReadFrequently:!0});Al(d,i,s,o);const{mapping:p,canvasHeight:_,xOffset:g,yOffset:A}=fm(W({getFontWidth:x=>d.measureText(c?Sl(x):x).width,fontHeight:s*yl,buffer:a,characterSet:n,maxCanvasWidth:El},r&&{mapping:r.mapping,xOffset:r.xOffset,yOffset:r.yOffset})),T=d.getImageData(0,0,h.width,h.height);if(h.height=_,d.putImageData(T,0,0),Al(d,i,s,o),u){const x=new cm(s,a,l,f,i,o),P=d.getImageData(0,0,x.size,x.size);for(const B of n){if(c){const D=Sl(B),k=x.draw(D);Tl(k,P)}else Tl(x.draw(B),P);d.putImageData(P,p[B].x,p[B].y)}}else for(const x of n)d.fillText(x,p[x].x,p[x].y+s*ym);return{xOffset:g,yOffset:A,mapping:p,data:h,width:h.width,height:h.height}}getKey(){const{fontFamily:e,fontWeight:n}=this.fontOptions;return`${e}_${n}`}getNewChars(e,n){const r=this.cache.get(e);if(!r)return n;const i=[],o=r.mapping,s=new Set(Object.keys(o));return new Set(n).forEach(u=>{s.has(u)||i.push(u)}),i}}function Rl(t,e,n,r,i,o,s){try{var a=t[o](s),u=a.value}catch(l){return void n(l)}a.done?e(u):Promise.resolve(u).then(r,i)}function Y(t){return function(){var e=this,n=arguments;return new Promise(function(r,i){var o=t.apply(e,n);function s(u){Rl(o,r,i,s,a,"next",u)}function a(u){Rl(o,r,i,s,a,"throw",u)}s(void 0)})}}const Rm=3,Cl=1024,vr=64;class Cm extends ot.EventEmitter{constructor(...e){super(...e),m(this,"canvasHeight",128),m(this,"texture",void 0),m(this,"canvas",void 0),m(this,"iconData",void 0),m(this,"iconMap",void 0),m(this,"ctx",void 0),m(this,"loadingImageCount",0)}isLoading(){return this.loadingImageCount===0}init(){this.iconData=[],this.iconMap={},this.canvas=window.document.createElement("canvas"),this.canvas.width=128,this.canvas.height=128,this.ctx=this.canvas.getContext("2d")}addImage(e,n){var r=this;return Y(function*(){let i=new Image;r.loadingImageCount++,r.hasImage(e)?console.warn("Image Id already exists"):r.iconData.push({id:e,size:vr}),r.updateIconMap(),i=yield r.loadImage(n);const o=r.iconData.find(s=>s.id===e);o&&(o.image=i,o.width=i.width,o.height=i.height),r.update()})()}addImageMini(e,n,r){const i=r.getSceneConfig().canvas;let o=i.createImage();if(this.loadingImageCount++,this.hasImage(e))throw new Error("Image Id already exists");this.iconData.push({id:e,size:vr}),this.updateIconMap(),this.loadImageMini(n,i).then(s=>{o=s;const a=this.iconData.find(u=>u.id===e);a&&(a.image=o,a.width=o.width,a.height=o.height),this.update()})}getTexture(){return this.texture}getIconMap(){return this.iconMap}getCanvas(){return this.canvas}hasImage(e){return this.iconMap.hasOwnProperty(e)}removeImage(e){this.hasImage(e)&&(this.iconData=this.iconData.filter(n=>n.id!==e),delete this.iconMap[e],this.update())}destroy(){this.removeAllListeners("imageUpdate"),this.iconData=[],this.iconMap={}}loadImage(e){return new Promise((n,r)=>{if(e instanceof HTMLImageElement){n(e);return}const i=new Image;i.crossOrigin="anonymous",i.onload=()=>{n(i)},i.onerror=()=>{r(new Error("Could not load image at "+e))},i.src=e instanceof File?URL.createObjectURL(e):e})}update(){this.updateIconMap(),this.updateIconAtlas(),this.loadingImageCount--,this.loadingImageCount===0&&this.emit("imageUpdate")}updateIconAtlas(){this.canvas.width=Cl,this.canvas.height=this.canvasHeight,Object.keys(this.iconMap).forEach(e=>{const{x:n,y:r,image:i,width:o=64,height:s=64}=this.iconMap[e],u=Math.max(o,s)/vr,l=s/u,f=o/u;i&&this.ctx.drawImage(i,n+(vr-f)/2,r+(vr-l)/2,f,l)})}updateIconMap(){const{mapping:e,canvasHeight:n}=hm(this.iconData,Rm,Cl);this.iconMap=e,this.canvasHeight=n}loadImageMini(e,n){return new Promise((r,i)=>{const o=n.createImage();o.crossOrigin="anonymous",o.onload=()=>{r(o)},o.onerror=()=>{i(new Error("Could not load image at "+e))},o.src=e})}}var qe=1e-6,Rt=typeof Float32Array<"u"?Float32Array:Array;function Fa(){var t=new Rt(16);return Rt!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function xm(t,e,n,r,i,o,s,a,u,l,f,c,h,d,p,_){var g=new Rt(16);return g[0]=t,g[1]=e,g[2]=n,g[3]=r,g[4]=i,g[5]=o,g[6]=s,g[7]=a,g[8]=u,g[9]=l,g[10]=f,g[11]=c,g[12]=h,g[13]=d,g[14]=p,g[15]=_,g}function $h(t,e){var n=e[0],r=e[1],i=e[2],o=e[3],s=e[4],a=e[5],u=e[6],l=e[7],f=e[8],c=e[9],h=e[10],d=e[11],p=e[12],_=e[13],g=e[14],A=e[15],T=n*a-r*s,x=n*u-i*s,P=n*l-o*s,B=r*u-i*a,D=r*l-o*a,k=i*l-o*u,z=f*_-c*p,K=f*g-h*p,H=f*A-d*p,w=c*g-h*_,v=c*A-d*_,C=h*A-d*g,I=T*C-x*v+P*w+B*H-D*K+k*z;return I?(I=1/I,t[0]=(a*C-u*v+l*w)*I,t[1]=(i*v-r*C-o*w)*I,t[2]=(_*k-g*D+A*B)*I,t[3]=(h*D-c*k-d*B)*I,t[4]=(u*H-s*C-l*K)*I,t[5]=(n*C-i*H+o*K)*I,t[6]=(g*P-p*k-A*x)*I,t[7]=(f*k-h*P+d*x)*I,t[8]=(s*v-a*H+l*z)*I,t[9]=(r*H-n*v-o*z)*I,t[10]=(p*D-_*P+A*T)*I,t[11]=(c*P-f*D-d*T)*I,t[12]=(a*K-s*w-u*z)*I,t[13]=(n*w-r*K+i*z)*I,t[14]=(_*x-p*B-g*T)*I,t[15]=(f*B-c*x+h*T)*I,t):null}function Yn(t,e,n){var r=e[0],i=e[1],o=e[2],s=e[3],a=e[4],u=e[5],l=e[6],f=e[7],c=e[8],h=e[9],d=e[10],p=e[11],_=e[12],g=e[13],A=e[14],T=e[15],x=n[0],P=n[1],B=n[2],D=n[3];return t[0]=x*r+P*a+B*c+D*_,t[1]=x*i+P*u+B*h+D*g,t[2]=x*o+P*l+B*d+D*A,t[3]=x*s+P*f+B*p+D*T,x=n[4],P=n[5],B=n[6],D=n[7],t[4]=x*r+P*a+B*c+D*_,t[5]=x*i+P*u+B*h+D*g,t[6]=x*o+P*l+B*d+D*A,t[7]=x*s+P*f+B*p+D*T,x=n[8],P=n[9],B=n[10],D=n[11],t[8]=x*r+P*a+B*c+D*_,t[9]=x*i+P*u+B*h+D*g,t[10]=x*o+P*l+B*d+D*A,t[11]=x*s+P*f+B*p+D*T,x=n[12],P=n[13],B=n[14],D=n[15],t[12]=x*r+P*a+B*c+D*_,t[13]=x*i+P*u+B*h+D*g,t[14]=x*o+P*l+B*d+D*A,t[15]=x*s+P*f+B*p+D*T,t}function oo(t,e,n){var r=n[0],i=n[1],o=n[2],s,a,u,l,f,c,h,d,p,_,g,A;return e===t?(t[12]=e[0]*r+e[4]*i+e[8]*o+e[12],t[13]=e[1]*r+e[5]*i+e[9]*o+e[13],t[14]=e[2]*r+e[6]*i+e[10]*o+e[14],t[15]=e[3]*r+e[7]*i+e[11]*o+e[15]):(s=e[0],a=e[1],u=e[2],l=e[3],f=e[4],c=e[5],h=e[6],d=e[7],p=e[8],_=e[9],g=e[10],A=e[11],t[0]=s,t[1]=a,t[2]=u,t[3]=l,t[4]=f,t[5]=c,t[6]=h,t[7]=d,t[8]=p,t[9]=_,t[10]=g,t[11]=A,t[12]=s*r+f*i+p*o+e[12],t[13]=a*r+c*i+_*o+e[13],t[14]=u*r+h*i+g*o+e[14],t[15]=l*r+d*i+A*o+e[15]),t}function so(t,e,n){var r=n[0],i=n[1],o=n[2];return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*o,t[9]=e[9]*o,t[10]=e[10]*o,t[11]=e[11]*o,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function Ba(t,e,n){var r=Math.sin(n),i=Math.cos(n),o=e[4],s=e[5],a=e[6],u=e[7],l=e[8],f=e[9],c=e[10],h=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=o*i+l*r,t[5]=s*i+f*r,t[6]=a*i+c*r,t[7]=u*i+h*r,t[8]=l*i-o*r,t[9]=f*i-s*r,t[10]=c*i-a*r,t[11]=h*i-u*r,t}function Yh(t,e,n){var r=Math.sin(n),i=Math.cos(n),o=e[0],s=e[1],a=e[2],u=e[3],l=e[8],f=e[9],c=e[10],h=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=o*i-l*r,t[1]=s*i-f*r,t[2]=a*i-c*r,t[3]=u*i-h*r,t[8]=o*r+l*i,t[9]=s*r+f*i,t[10]=a*r+c*i,t[11]=u*r+h*i,t}function Zh(t,e,n){var r=Math.sin(n),i=Math.cos(n),o=e[0],s=e[1],a=e[2],u=e[3],l=e[4],f=e[5],c=e[6],h=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=o*i+l*r,t[1]=s*i+f*r,t[2]=a*i+c*r,t[3]=u*i+h*r,t[4]=l*i-o*r,t[5]=f*i-s*r,t[6]=c*i-a*r,t[7]=h*i-u*r,t}function bm(t,e,n,r,i){var o=1/Math.tan(e/2);if(t[0]=o/n,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=o,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){var s=1/(r-i);t[10]=(i+r)*s,t[14]=2*i*r*s}else t[10]=-1,t[14]=-2*r;return t}var Im=bm;function xl(t,e){var n=t[0],r=t[1],i=t[2],o=t[3],s=t[4],a=t[5],u=t[6],l=t[7],f=t[8],c=t[9],h=t[10],d=t[11],p=t[12],_=t[13],g=t[14],A=t[15],T=e[0],x=e[1],P=e[2],B=e[3],D=e[4],k=e[5],z=e[6],K=e[7],H=e[8],w=e[9],v=e[10],C=e[11],I=e[12],$=e[13],S=e[14],O=e[15];return Math.abs(n-T)<=qe*Math.max(1,Math.abs(n),Math.abs(T))&&Math.abs(r-x)<=qe*Math.max(1,Math.abs(r),Math.abs(x))&&Math.abs(i-P)<=qe*Math.max(1,Math.abs(i),Math.abs(P))&&Math.abs(o-B)<=qe*Math.max(1,Math.abs(o),Math.abs(B))&&Math.abs(s-D)<=qe*Math.max(1,Math.abs(s),Math.abs(D))&&Math.abs(a-k)<=qe*Math.max(1,Math.abs(a),Math.abs(k))&&Math.abs(u-z)<=qe*Math.max(1,Math.abs(u),Math.abs(z))&&Math.abs(l-K)<=qe*Math.max(1,Math.abs(l),Math.abs(K))&&Math.abs(f-H)<=qe*Math.max(1,Math.abs(f),Math.abs(H))&&Math.abs(c-w)<=qe*Math.max(1,Math.abs(c),Math.abs(w))&&Math.abs(h-v)<=qe*Math.max(1,Math.abs(h),Math.abs(v))&&Math.abs(d-C)<=qe*Math.max(1,Math.abs(d),Math.abs(C))&&Math.abs(p-I)<=qe*Math.max(1,Math.abs(p),Math.abs(I))&&Math.abs(_-$)<=qe*Math.max(1,Math.abs(_),Math.abs($))&&Math.abs(g-S)<=qe*Math.max(1,Math.abs(g),Math.abs(S))&&Math.abs(A-O)<=qe*Math.max(1,Math.abs(A),Math.abs(O))}function Br(){var t=new Rt(3);return Rt!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function Ot(t,e,n){var r=new Rt(3);return r[0]=t,r[1]=e,r[2]=n,r}function Om(t,e,n){return t[0]=e[0]-n[0],t[1]=e[1]-n[1],t[2]=e[2]-n[2],t}function Mm(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Dr(t,e){var n=e[0],r=e[1],i=e[2],o=n*n+r*r+i*i;return o>0&&(o=1/Math.sqrt(o)),t[0]=e[0]*o,t[1]=e[1]*o,t[2]=e[2]*o,t}function Pm(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Nm(t,e,n){var r=e[0],i=e[1],o=e[2],s=n[0],a=n[1],u=n[2];return t[0]=i*u-o*a,t[1]=o*s-r*u,t[2]=r*a-i*s,t}function Ei(t,e,n){var r=e[0],i=e[1],o=e[2],s=n[3]*r+n[7]*i+n[11]*o+n[15];return s=s||1,t[0]=(n[0]*r+n[4]*i+n[8]*o+n[12])/s,t[1]=(n[1]*r+n[5]*i+n[9]*o+n[13])/s,t[2]=(n[2]*r+n[6]*i+n[10]*o+n[14])/s,t}function bl(t,e){var n=t[0],r=t[1],i=t[2],o=e[0],s=e[1],a=e[2],u=Math.sqrt((n*n+r*r+i*i)*(o*o+s*s+a*a)),l=u&&Pm(t,e)/u;return Math.acos(Math.min(Math.max(l,-1),1))}var Il=Om;(function(){var t=Br();return function(e,n,r,i,o,s){var a,u;for(n||(n=3),r||(r=0),i?u=Math.min(i*n+r,e.length):u=e.length,a=r;a<u;a+=n)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],o(t,t,s),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2];return e}})();function Gh(){var t=new Rt(4);return Rt!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function Fm(t,e,n,r){var i=new Rt(4);return i[0]=t,i[1]=e,i[2]=n,i[3]=r,i}function Bm(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t}function Da(t,e,n){var r=e[0],i=e[1],o=e[2],s=e[3];return t[0]=n[0]*r+n[4]*i+n[8]*o+n[12]*s,t[1]=n[1]*r+n[5]*i+n[9]*o+n[13]*s,t[2]=n[2]*r+n[6]*i+n[10]*o+n[14]*s,t[3]=n[3]*r+n[7]*i+n[11]*o+n[15]*s,t}(function(){var t=Gh();return function(e,n,r,i,o,s){var a,u;for(n||(n=4),r||(r=0),i?u=Math.min(i*n+r,e.length):u=e.length,a=r;a<u;a+=n)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],t[3]=e[a+3],o(t,t,s),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2],e[a+3]=t[3];return e}})();function at(){var t=new Rt(2);return Rt!=Float32Array&&(t[0]=0,t[1]=0),t}function Ys(t,e){var n=new Rt(2);return n[0]=t,n[1]=e,n}function ss(t,e){return t[0]=e[0],t[1]=e[1],t}function Dm(t,e,n){return t[0]=e,t[1]=n,t}function rn(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t}function Zs(t,e,n){return t[0]=e[0]-n[0],t[1]=e[1]-n[1],t}function Lm(t,e){return t[0]=-e[0],t[1]=-e[1],t}function ao(t,e){var n=e[0],r=e[1],i=n*n+r*r;return i>0&&(i=1/Math.sqrt(i)),t[0]=e[0]*i,t[1]=e[1]*i,t}function Gs(t,e){return t[0]*e[0]+t[1]*e[1]}function wm(t,e,n,r){var i=e[0],o=e[1];return t[0]=i+r*(n[0]-i),t[1]=o+r*(n[1]-o),t}var Kh=Zs;(function(){var t=at();return function(e,n,r,i,o,s){var a,u;for(n||(n=2),r||(r=0),i?u=Math.min(i*n+r,e.length):u=e.length,a=r;a<u;a+=n)t[0]=e[a],t[1]=e[a+1],o(t,t,s),e[a]=t[0],e[a+1]=t[1];return e}})();class Um{constructor(){m(this,"viewport",void 0),m(this,"overridedViewProjectionMatrix",void 0),m(this,"viewMatrixInverse",void 0),m(this,"cameraPosition",void 0)}init(){}update(e){this.viewport=e,this.viewMatrixInverse=Fa(),$h(this.viewMatrixInverse,e.getViewMatrix()),this.cameraPosition=[this.viewMatrixInverse[12],this.viewMatrixInverse[13],this.viewMatrixInverse[14]]}getProjectionMatrix(){return this.viewport.getProjectionMatrix()}getModelMatrix(){return this.viewport.getModelMatrix()}getViewMatrix(){return this.viewport.getViewMatrix()}getViewMatrixUncentered(){return this.viewport.getViewMatrixUncentered()}getViewProjectionMatrixUncentered(){return this.viewport.getViewProjectionMatrixUncentered()}getViewProjectionMatrix(){return this.overridedViewProjectionMatrix||this.viewport.getViewProjectionMatrix()}getZoom(){return this.viewport.getZoom()}getZoomScale(){return this.viewport.getZoomScale()}getCenter(){const[e,n]=this.viewport.getCenter();return[e,n]}getFocalDistance(){return this.viewport.getFocalDistance()}getCameraPosition(){return this.cameraPosition}projectFlat(e,n){return this.viewport.projectFlat(e,n)}setViewProjectionMatrix(e){this.overridedViewProjectionMatrix=e}}const km={topleft:"column",topright:"column",bottomright:"column",bottomleft:"column",leftcenter:"column",rightcenter:"column",topcenter:"row",bottomcenter:"row",lefttop:"row",righttop:"row",leftbottom:"row",rightbottom:"row"};class zm{constructor(){m(this,"container",void 0),m(this,"controlCorners",void 0),m(this,"controlContainer",void 0),m(this,"scene",void 0),m(this,"mapsService",void 0),m(this,"controls",[]),m(this,"unAddControls",[])}init(e,n){this.container=e.container,this.scene=n,this.mapsService=n.mapService,this.initControlPos()}addControl(e,n){n.mapService.map?(e.addTo(this.scene),this.controls.push(e)):this.unAddControls.push(e)}getControlByName(e){return this.controls.find(n=>n.controlOption.name===e)}removeControl(e){const n=this.controls.indexOf(e);return n>-1&&this.controls.splice(n,1),e.remove(),this}addControls(){this.unAddControls.forEach(e=>{e.addTo(this.scene),this.controls.push(e)}),this.unAddControls=[]}destroy(){for(const e of this.controls)e.remove();this.controls=[],this.clearControlPos()}initControlPos(){const e=this.controlCorners={},n="l7-",r=this.controlContainer=oe.create("div",n+"control-container",this.container);function i(s=[]){const a=s.map(u=>n+u).join(" ");e[s.filter(u=>!["row","column"].includes(u)).join("")]=oe.create("div",a,r)}function o(s){return[...s.replace(/^(top|bottom|left|right|center)/,"$1-").split("-"),km[s]]}Object.values(ro).forEach(s=>{i(o(s))}),this.checkCornerOverlap()}clearControlPos(){for(const e in this.controlCorners)this.controlCorners[e]&&oe.remove(this.controlCorners[e]);this.controlContainer&&oe.remove(this.controlContainer)}checkCornerOverlap(){const e=window.MutationObserver;if(e)for(const n of Object.keys(this.controlCorners)){const r=n.match(/^(top|bottom)(left|right)$/);if(r){const[,i,o]=r,s=this.controlCorners[`${i}${o}`];new e(([{target:u}])=>{s&&(s.style[i]=u.clientHeight+"px")}).observe(this.controlCorners[`${o}${i}`],{childList:!0,attributes:!0})}}}}class Vm{constructor(){m(this,"container",void 0),m(this,"scene",void 0),m(this,"mapsService",void 0),m(this,"markers",[]),m(this,"markerLayers",[]),m(this,"unAddMarkers",[]),m(this,"unAddMarkerLayers",[]),m(this,"eventRegistered",!1),m(this,"updateMarkers",()=>{this.markers.forEach(e=>{e&&typeof e.update=="function"&&e.update()})})}addMarkerLayer(e){this.mapsService.map&&this.mapsService.getMarkerContainer()?(this.markerLayers.push(e),e.addTo(this.scene)):this.unAddMarkerLayers.push(e)}removeMarkerLayer(e){e.destroy(),this.markerLayers.indexOf(e);const n=this.markerLayers.indexOf(e);n>-1&&this.markerLayers.splice(n,1)}addMarker(e){this.mapsService.map&&this.mapsService.getMarkerContainer()?(this.markers.push(e),e.addTo(this.scene),this.registerCameraEvents()):this.unAddMarkers.push(e)}addMarkers(){this.unAddMarkers.forEach(e=>{e.addTo(this.scene),this.markers.push(e)}),this.unAddMarkers=[],this.markers.length>0&&this.registerCameraEvents()}addMarkerLayers(){this.unAddMarkerLayers.forEach(e=>{this.markerLayers.push(e),e.addTo(this.scene)}),this.unAddMarkerLayers=[]}removeMarker(e){e.remove(),this.markers.indexOf(e);const n=this.markers.indexOf(e);n>-1&&this.markers.splice(n,1),this.markers.length===0&&this.unregisterCameraEvents()}removeAllMarkers(){this.destroy()}init(e){this.scene=e,this.mapsService=e.mapService}registerCameraEvents(){this.eventRegistered||!this.mapsService||(this.mapsService.on("camerachange",this.updateMarkers),this.mapsService.on("viewchange",this.updateMarkers),this.eventRegistered=!0)}unregisterCameraEvents(){!this.eventRegistered||!this.mapsService||(this.mapsService.off("camerachange",this.updateMarkers),this.mapsService.off("viewchange",this.updateMarkers),this.eventRegistered=!1)}destroy(){this.unregisterCameraEvents(),this.markers.forEach(e=>{e.remove()}),this.markers=[],this.markerLayers.forEach(e=>{e.destroy()}),this.markerLayers=[]}removeMakerLayerMarker(e){e.destroy()}}class Hm{constructor(){m(this,"scene",void 0),m(this,"mapsService",void 0),m(this,"popups",[]),m(this,"unAddPopups",[])}get isMarkerReady(){return this.mapsService.map&&this.mapsService.getMarkerContainer()}removePopup(e){e!=null&&e.isOpen()&&e.remove();const n=this.popups.indexOf(e);n>-1&&this.popups.splice(n,1);const r=this.unAddPopups.indexOf(e);r>-1&&this.unAddPopups.splice(r,1)}destroy(){this.popups.forEach(e=>e.remove())}addPopup(e){e&&e.getOptions().autoClose&&[...this.popups,...this.unAddPopups].forEach(n=>{n.getOptions().autoClose&&this.removePopup(n)}),this.isMarkerReady?(e.addTo(this.scene),this.popups.push(e)):this.unAddPopups.push(e),e.on("close",()=>{this.removePopup(e)})}initPopup(){this.unAddPopups.length&&this.unAddPopups.forEach(e=>{this.addPopup(e),this.unAddPopups=[]})}init(e){this.scene=e,this.mapsService=e.mapService}}const Xm={MapToken:"您正在使用 Demo 测试 Token, 生产环境务必自行注册 Token 确保服务稳定 高德地图申请地址 https://lbs.amap.com/api/javascript-api/guide/abc/prepare  Mapbox地图申请地址 https://docs.mapbox.com/help/glossary/access-token/",SDK:"请确认引入了mapbox-gl api且在L7之前引入"},{merge:Wm}=Le,jm={id:"map",logoPosition:"bottomleft",logoVisible:!0,antialias:!0,stencil:!0,preserveDrawingBuffer:!1,pickBufferScale:1,fitBoundsOptions:{animate:!1}},$m={colors:["rgb(103,0,31)","rgb(178,24,43)","rgb(214,96,77)","rgb(244,165,130)","rgb(253,219,199)","rgb(247,247,247)","rgb(209,229,240)","rgb(146,197,222)","rgb(67,147,195)","rgb(33,102,172)","rgb(5,48,97)"],size:10,shape:"circle",scales:{},shape2d:["circle","triangle","square","pentagon","hexagon","octogon","hexagram","rhombus","vesica"],shape3d:["cylinder","triangleColumn","hexagonColumn","squareColumn"],minZoom:-1,maxZoom:24,visible:!0,autoFit:!1,pickingBuffer:0,enablePropagation:!1,zIndex:0,blend:"normal",maskLayers:[],enableMask:!0,maskOperation:Mo.AND,pickedFeatureID:-1,enableMultiPassRenderer:!1,enablePicking:!0,active:!1,activeColor:"#2f54eb",enableHighlight:!1,enableSelect:!1,highlightColor:"#2f54eb",activeMix:0,selectColor:"blue",selectMix:0,enableLighting:!1,animateOption:{enable:!1,interval:.2,duration:4,trailLength:.15},forward:!0};class Ym{constructor(){m(this,"sceneConfigCache",{}),m(this,"layerConfigCache",{}),m(this,"layerAttributeConfigCache",{})}getSceneConfig(e){return this.sceneConfigCache[e]}getSceneWarninfo(e){return Xm[e]}setSceneConfig(e,n){this.sceneConfigCache[e]=W(W({},jm),n)}getLayerConfig(e){return this.layerConfigCache[e]}setLayerConfig(e,n,r){this.layerConfigCache[n]=W({},Wm({},this.sceneConfigCache[e],$m,r))}getAttributeConfig(e){return this.layerAttributeConfigCache[e]}setAttributeConfig(e,n){this.layerAttributeConfigCache[e]=W(W({},this.layerAttributeConfigCache[e]),n)}clean(){this.sceneConfigCache={},this.layerConfigCache={}}}const as=Math.PI/180,Zm=512,Ol=4003e4;function Ml({latitude:t=0,zoom:e=0,scale:n,highPrecision:r=!1,flipY:i=!1}){n=n!==void 0?n:Math.pow(2,e);const o={},s=Zm*n,a=Math.cos(t*as),u=s/360,l=u/a,f=s/Ol/a;if(o.pixelsPerMeter=[f,-f,f],o.metersPerPixel=[1/f,-1/f,1/f],o.pixelsPerDegree=[u,-l,f],o.degreesPerPixel=[1/u,-1/l,1/f],r){const c=as*Math.tan(t*as)/a,h=u*c/2,d=s/Ol*c,p=d/l*f;o.pixelsPerDegree2=[0,-h,d],o.pixelsPerMeter2=[p,0,p],i&&(o.pixelsPerDegree2[1]=-o.pixelsPerDegree2[1],o.pixelsPerMeter2[1]=-o.pixelsPerMeter2[1])}return i&&(o.pixelsPerMeter[1]=-o.pixelsPerMeter[1],o.metersPerPixel[1]=-o.metersPerPixel[1],o.pixelsPerDegree[1]=-o.pixelsPerDegree[1],o.degreesPerPixel[1]=-o.degreesPerPixel[1]),o}const Gm=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0];class Km{constructor(e){m(this,"needRefresh",!0),m(this,"coordinateSystem",void 0),m(this,"viewportCenter",void 0),m(this,"viewportCenterProjection",void 0),m(this,"pixelsPerDegree",void 0),m(this,"pixelsPerDegree2",void 0),m(this,"pixelsPerMeter",void 0),this.cameraService=e}refresh(e,n=!1){const r=this.cameraService.getZoom(),i=e||this.cameraService.getCenter(),{pixelsPerMeter:o,pixelsPerDegree:s}=Ml({latitude:i[1],zoom:r});this.viewportCenter=i,this.viewportCenterProjection=[0,0,0,0],this.pixelsPerMeter=o,this.pixelsPerDegree=s,this.pixelsPerDegree2=[0,0,0],this.coordinateSystem===io.LNGLAT?this.cameraService.setViewProjectionMatrix(void 0):this.coordinateSystem===io.LNGLAT_OFFSET&&this.calculateLnglatOffset(i,r,void 0,void 0,n),this.needRefresh=!1}getCoordinateSystem(){return this.coordinateSystem}setCoordinateSystem(e){this.coordinateSystem=e}getViewportCenter(){return this.viewportCenter}setViewportCenter(e){this.refresh(e,!0)}getViewportCenterProjection(){return this.viewportCenterProjection}getPixelsPerDegree(){return this.pixelsPerDegree}getPixelsPerDegree2(){return this.pixelsPerDegree2}getPixelsPerMeter(){return this.pixelsPerMeter}calculateLnglatOffset(e,n,r,i,o=!1){const{pixelsPerMeter:s,pixelsPerDegree:a,pixelsPerDegree2:u}=Ml({latitude:e[1],zoom:n,scale:r,flipY:i,highPrecision:!0});let l=this.cameraService.getViewMatrix();const f=this.cameraService.getProjectionMatrix();let c=Yn([],f,l);const h=o?e:[Math.fround(e[0]),Math.fround(e[1])],d=this.cameraService.projectFlat(h,Math.pow(2,n));this.viewportCenterProjection=Da([],[d[0],d[1],0,1],c),l=this.cameraService.getViewMatrixUncentered()||l,c=Yn([],f,l),c=Yn([],c,Gm),this.cameraService.setViewProjectionMatrix(c),this.pixelsPerMeter=s,this.pixelsPerDegree=a,this.pixelsPerDegree2=u}}class qm extends ot.EventEmitter{constructor(...e){super(...e),m(this,"renderMap",new Map),m(this,"enable",!1),m(this,"renderEnable",!1),m(this,"cacheLogs",{})}setEnable(e){this.enable=!!e}log(e,n){if(!this.enable)return;const r=e.split(".");let i=null;r.forEach((o,s)=>{i!==null?(i[o]||(i[o]={}),s!==r.length-1&&(i=i[o])):(this.cacheLogs[o]||(this.cacheLogs[o]={}),s!==r.length-1&&(i=this.cacheLogs[o])),s===r.length-1&&(i[o]=W(W({time:Date.now()},i[o]),n))})}getLog(e){switch(typeof e){case"string":return this.cacheLogs[e];case"object":return e.map(n=>this.cacheLogs[n]).filter(n=>n!==void 0);case"undefined":return this.cacheLogs}}removeLog(e){delete this.cacheLogs[e]}generateRenderUid(){return this.renderEnable?h0():""}renderDebug(e){this.renderEnable=e}renderStart(e){if(!this.renderEnable||!this.enable)return;const n=this.renderMap.get(e)||{};this.renderMap.set(e,W(W({},n),{},{renderUid:e,renderStart:Date.now()}))}renderEnd(e){if(!this.renderEnable||!this.enable)return;const n=this.renderMap.get(e);if(n){const r=n.renderStart,i=Date.now();this.emit("renderEnd",W(W({},n),{},{renderEnd:i,renderDuration:i-r})),this.renderMap.delete(e)}}destroy(){this.cacheLogs=null,this.renderMap.clear()}}var us={exports:{}};/*! Hammer.JS - v2.0.10 - 2026-11-26
 * https://hammerjs.github.io/
 *
 * Copyright (c) 2026 Hammer.js contributors;
 * Licensed under the MIT license */var Pl;function Qm(){return Pl||(Pl=1,(function(t){(function(e,n,r,i){var o=["","webkit","Moz","MS","ms","o"],s=n&&n.createElement?n.createElement("div"):{style:{}},a="function",u=Math.round,l=Math.abs,f=Date.now;function c(E,R,N){return setTimeout(x(E,N),R)}function h(E,R,N){return Array.isArray(E)?(d(E,N[R],N),!0):!1}function d(E,R,N){var V;if(E)if(E.forEach)E.forEach(R,N);else if(E.length!==i)for(V=0;V<E.length;)R.call(N,E[V],V,E),V++;else for(V in E)E.hasOwnProperty(V)&&R.call(N,E[V],V,E)}function p(E,R,N){var V="DEPRECATED METHOD: "+R+`
`+N+` AT 
`;return function(){var q=new Error("get-stack-trace"),se=q&&q.stack?q.stack.replace(/^[^\(]+?[\n$]/gm,"").replace(/^\s+at\s+/gm,"").replace(/^Object.<anonymous>\s*\(/gm,"{anonymous}()@"):"Unknown Stack Trace",Ee=e.console&&(e.console.warn||e.console.log);return Ee&&Ee.call(e.console,V,se),E.apply(this,arguments)}}var _;typeof Object.assign!="function"?_=function(R){if(R===i||R===null)throw new TypeError("Cannot convert undefined or null to object");for(var N=Object(R),V=1;V<arguments.length;V++){var q=arguments[V];if(q!==i&&q!==null)for(var se in q)q.hasOwnProperty(se)&&(N[se]=q[se])}return N}:_=Object.assign;var g=p(function(R,N,V){for(var q=Object.keys(N),se=0;se<q.length;)(!V||V&&R[q[se]]===i)&&(R[q[se]]=N[q[se]]),se++;return R},"extend","Use `assign`."),A=p(function(R,N){return g(R,N,!0)},"merge","Use `assign`.");function T(E,R,N){var V=R.prototype,q;q=E.prototype=Object.create(V),q.constructor=E,q._super=V,N&&_(q,N)}function x(E,R){return function(){return E.apply(R,arguments)}}function P(E,R){return typeof E==a?E.apply(R&&R[0]||i,R):E}function B(E,R){return E===i?R:E}function D(E,R,N){d(H(R),function(V){E.addEventListener(V,N,!1)})}function k(E,R,N){d(H(R),function(V){E.removeEventListener(V,N,!1)})}function z(E,R){for(;E;){if(E==R)return!0;E=E.parentNode}return!1}function K(E,R){return E.indexOf(R)>-1}function H(E){var R=E.trim();return R?R.split(/\s+/g):[]}function w(E,R,N){if(E.indexOf&&!N)return E.indexOf(R);for(var V=0;V<E.length;){if(N&&E[V][N]==R||!N&&E[V]===R)return V;V++}return-1}function v(E){return Array.prototype.slice.call(E,0)}function C(E,R,N){for(var V=[],q=[],se=0;se<E.length;){var Ee=E[se][R];w(q,Ee)<0&&V.push(E[se]),q[se]=Ee,se++}return V=V.sort(function(We,ze){return We[R]>ze[R]?1:We[R]<ze[R]?-1:0}),V}function I(E,R){if(!E)return i;for(var N,V,q=R[0].toUpperCase()+R.slice(1),se=0;se<o.length;){if(N=o[se],V=N?N+q:R,V in E)return V;se++}return i}var $=1;function S(){return $++}function O(E){var R=E.ownerDocument||E;return R.defaultView||R.parentWindow||e}var M=/mobile|tablet|ip(ad|hone|od)|android/i,U="ontouchstart"in e,L=I(e,"PointerEvent")!==i,X=U&&typeof navigator<"u"&&M.test(navigator.userAgent),j="touch",G="pen",te="mouse",J="kinect",le=25,ue=1,fe=2,ve=4,he=8,ft=1,Ge=2,pt=4,_t=8,me=16,_e=Ge|pt,tt=_t|me,bn=_e|tt,In=["x","y"],dn=["clientX","clientY"];function Ke(E,R){var N=this;this.manager=E,this.callback=R,this.element=E.element,this.target=E.options.inputTarget,this.domHandler=function(V){E.element&&P(E.options.enable,[E])&&N.handler(V)},this.init()}Ke.prototype={constructor:Ke,handler:function(){},init:function(){this.evEl&&D(this.element,this.evEl,this.domHandler),this.evTarget&&D(this.target,this.evTarget,this.domHandler),this.evWin&&D(O(this.element),this.evWin,this.domHandler)},destroy:function(){this.evEl&&k(this.element,this.evEl,this.domHandler),this.evTarget&&k(this.target,this.evTarget,this.domHandler),this.evWin&&k(O(this.element),this.evWin,this.domHandler)}};function ar(E){var R,N=E.options.inputClass;return N?R=N:L?R=Bo:X?R=li:U?R=Do:R=ui,new R(E,ap)}function ap(E,R,N){var V=N.pointers.length,q=N.changedPointers.length,se=R&ue&&V-q===0,Ee=R&(ve|he)&&V-q===0;N.isFirst=!!se,N.isFinal=!!Ee,se&&(E.session.stopped&&d(E.recognizers,function(De){De.reset(),De.state=On}),E.session={}),N.eventType=R,up(E,N),E.emit("hammer.input",N),E.recognize(N),E.element&&(E.session.prevInput=N)}function up(E,R){var N=E.session,V=R.pointers,q=V.length;N.firstInput||(N.firstInput=Ya(R)),q>1&&!N.firstMultiple?N.firstMultiple=Ya(R):q===1&&(N.firstMultiple=!1);var se=N.firstInput,Ee=N.firstMultiple,De=Ee?Ee.center:se.center,We=R.center=Za(V);R.timeStamp=f(),R.deltaTime=R.timeStamp-se.timeStamp,R.angle=Fo(De,We),R.distance=ai(De,We),lp(N,R),R.offsetDirection=Ka(R.deltaX,R.deltaY);var ze=Ga(R.deltaTime,R.deltaX,R.deltaY);R.overallVelocityX=ze.x,R.overallVelocityY=ze.y,R.overallVelocity=l(ze.x)>l(ze.y)?ze.x:ze.y,R.scale=Ee?hp(Ee.pointers,V):1,R.rotation=Ee?fp(Ee.pointers,V):0,R.maxPointers=N.prevInput?R.pointers.length>N.prevInput.maxPointers?R.pointers.length:N.prevInput.maxPointers:R.pointers.length,cp(N,R);var Dt=E.element;z(R.srcEvent.target,Dt)&&(Dt=R.srcEvent.target),R.target=Dt}function lp(E,R){var N=R.center,V=E.offsetDelta||{},q=E.prevDelta||{},se=E.prevInput||{};(R.eventType===ue||se.eventType===ve)&&(q=E.prevDelta={x:se.deltaX||0,y:se.deltaY||0},V=E.offsetDelta={x:N.x,y:N.y}),R.deltaX=q.x+(N.x-V.x),R.deltaY=q.y+(N.y-V.y)}function cp(E,R){var N=E.lastInterval||R,V=R.timeStamp-N.timeStamp,q,se,Ee,De;if(R.eventType!=he&&(V>le||N.velocity===i)){var We=R.deltaX-N.deltaX,ze=R.deltaY-N.deltaY,Dt=Ga(V,We,ze);se=Dt.x,Ee=Dt.y,q=l(Dt.x)>l(Dt.y)?Dt.x:Dt.y,De=Ka(We,ze),E.lastInterval=R}else q=N.velocity,se=N.velocityX,Ee=N.velocityY,De=N.direction;R.velocity=q,R.velocityX=se,R.velocityY=Ee,R.direction=De}function Ya(E){for(var R=[],N=0;N<E.pointers.length;)R[N]={clientX:u(E.pointers[N].clientX),clientY:u(E.pointers[N].clientY)},N++;return{timeStamp:f(),pointers:R,center:Za(R),deltaX:E.deltaX,deltaY:E.deltaY}}function Za(E){var R=E.length;if(R===1)return{x:u(E[0].clientX),y:u(E[0].clientY)};for(var N=0,V=0,q=0;q<R;)N+=E[q].clientX,V+=E[q].clientY,q++;return{x:u(N/R),y:u(V/R)}}function Ga(E,R,N){return{x:R/E||0,y:N/E||0}}function Ka(E,R){return E===0&&R===0?ft:l(E)>=l(R)?E<0?Ge:pt:R<0?_t:me}function ai(E,R,N){N||(N=In);var V=R[N[0]]-E[N[0]],q=R[N[1]]-E[N[1]];return Math.sqrt(V*V+q*q)}function Fo(E,R,N){N||(N=In);var V=R[N[0]]-E[N[0]],q=R[N[1]]-E[N[1]];return Math.atan2(q,V)*180/Math.PI}function fp(E,R){return Fo(R[1],R[0],dn)-Fo(E[1],E[0],dn)}function hp(E,R){var N=ai(E[0],E[1],dn);return N?ai(R[0],R[1],dn)/N:1}var dp={mousedown:ue,mousemove:fe,mouseup:ve},pp="mousedown",_p="mousemove mouseup";function ui(){this.evEl=pp,this.evWin=_p,this.pressed=!1,Ke.apply(this,arguments)}T(ui,Ke,{handler:function(R){var N=dp[R.type];N&ue&&R.button===0&&(this.pressed=!0),N&fe&&R.which!==1&&!(R.buttons&1)&&(N=ve),this.pressed&&(N&ve&&(this.pressed=!1),this.callback(this.manager,N,{pointers:[R],changedPointers:[R],pointerType:te,srcEvent:R}))}});var vp={pointerdown:ue,pointermove:fe,pointerup:ve,pointercancel:he,pointerout:he},gp={2:j,3:G,4:te,5:J},qa="pointerdown",Qa="pointermove pointerup pointercancel";e.MSPointerEvent&&!e.PointerEvent&&(qa="MSPointerDown",Qa="MSPointerMove MSPointerUp MSPointerCancel");function Bo(){this.evEl=qa,this.evWin=Qa,Ke.apply(this,arguments),this.store=this.manager.session.pointerEvents=[]}T(Bo,Ke,{handler:function(R){var N=this.store,V=!1,q=R.type.toLowerCase().replace("ms",""),se=vp[q],Ee=gp[R.pointerType]||R.pointerType,De=Ee==j,We=w(N,R.pointerId,"pointerId");if(se&ue&&(R.button===0||De)?We<0&&(N.push(R),We=N.length-1):se&(ve|he)?V=!0:se&fe&&Ee===te&&R.buttons===0&&(se=ve,V=!0),!(We<0)){N[We]=R;var ze=N.slice();V&&N.splice(We,1),this.callback(this.manager,se,{pointers:ze,changedPointers:[R],pointerType:Ee,srcEvent:R})}},destroy:function(){this.store.length=0,Ke.prototype.destroy.call(this)}});var mp={touchstart:ue,touchmove:fe,touchend:ve,touchcancel:he},Ep="touchstart",yp="touchstart touchmove touchend touchcancel";function Ja(){this.evTarget=Ep,this.evWin=yp,this.started=!1,Ke.apply(this,arguments)}T(Ja,Ke,{handler:function(R){var N=mp[R.type];if(N===ue&&(this.started=!0),!!this.started){var V=Ap.call(this,R,N);N&(ve|he)&&V[0].length-V[1].length===0&&(this.started=!1),this.callback(this.manager,N,{pointers:V[0],changedPointers:V[1],pointerType:j,srcEvent:R})}}});function Ap(E,R){var N=v(E.touches),V=v(E.changedTouches);return R&(ve|he)&&(N=C(N.concat(V),"identifier")),[N,V]}var Tp={touchstart:ue,touchmove:fe,touchend:ve,touchcancel:he},Sp="touchstart touchmove touchend touchcancel";function li(){this.evTarget=Sp,this.targetIds={},Ke.apply(this,arguments)}T(li,Ke,{handler:function(R){var N=Tp[R.type],V=Rp.call(this,R,N);V&&this.callback(this.manager,N,{pointers:V[0],changedPointers:V[1],pointerType:j,srcEvent:R})}});function Rp(E,R){var N=v(E.touches),V=this.targetIds;if(R&(ue|fe)&&N.length===1)return V[N[0].identifier]=!0,[N,N];var q,se,Ee=v(E.changedTouches),De=[],We=this.target;if(se=N.filter(function(ze){return z(ze.target,We)||V[ze.identifier]}),R===ue)for(q=0;q<se.length;)V[se[q].identifier]=!0,q++;for(q=0;q<Ee.length;)V[Ee[q].identifier]&&De.push(Ee[q]),R&(ve|he)&&delete V[Ee[q].identifier],q++;if(De.length)return[C(se.concat(De),"identifier"),De]}var Cp=2500,eu=25;function Do(){Ke.apply(this,arguments);var E=x(this.handler,this);this.touch=new li(this.manager,E),this.mouse=new ui(this.manager,E),this.primaryTouch=null,this.lastTouches=[]}T(Do,Ke,{handler:function(R,N,V){var q=V.pointerType==j,se=V.pointerType==te;if(!(se&&V.srcEvent&&V.srcEvent.sourceCapabilities&&V.srcEvent.sourceCapabilities.firesTouchEvents)){if(q)xp.call(this,N,V);else if(se&&bp.call(this,V))return;this.callback(R,N,V)}},init:function(){this.touch&&(this.touch.target=this.target,this.touch.init()),this.mouse&&(this.mouse.target=this.target,this.mouse.init())},destroy:function(){this.touch.destroy(),this.mouse.destroy()}});function xp(E,R){E&ue?(this.primaryTouch=R.changedPointers[0].identifier,tu.call(this,R)):E&(ve|he)&&tu.call(this,R)}function tu(E){var R=E.changedPointers[0];if(R.identifier===this.primaryTouch){var N={x:R.clientX,y:R.clientY};this.lastTouches.push(N);var V=this.lastTouches,q=function(){var se=V.indexOf(N);se>-1&&V.splice(se,1)};setTimeout(q,Cp)}}function bp(E){for(var R=E.srcEvent.clientX,N=E.srcEvent.clientY,V=0;V<this.lastTouches.length;V++){var q=this.lastTouches[V],se=Math.abs(R-q.x),Ee=Math.abs(N-q.y);if(se<=eu&&Ee<=eu)return!0}return!1}var nu=I(s.style,"touchAction"),ru=nu!==i,iu="compute",ou="auto",Lo="manipulation",pn="none",ur="pan-x",lr="pan-y",ci=Op();function fi(E,R){this.manager=E,this.set(R)}fi.prototype={constructor:fi,set:function(E){E=E.toLowerCase().trim(),E==iu&&(E=this.compute()),ru&&this.manager.element&&this.manager.element.style&&ci[E]&&(this.manager.element.style[nu]=E),this.actions=E},update:function(){this.set(this.manager.options.touchAction)},compute:function(){var E=[];return d(this.manager.recognizers,function(R){P(R.options.enable,[R])&&(E=E.concat(R.getTouchAction()))}),Ip(E.join(" "))},preventDefaults:function(E){var R=E.srcEvent,N=E.offsetDirection;if(this.manager.session.prevented){R.cancelable!==!1&&R.preventDefault();return}var V=this.actions,q=K(V,pn)&&!ci[pn],se=K(V,lr)&&!ci[lr],Ee=K(V,ur)&&!ci[ur];if(q){var De=E.pointers.length===1,We=E.distance<2,ze=E.deltaTime<250;if(De&&We&&ze)return}if(!(Ee&&se)&&(q||se&&N&_e||Ee&&N&tt))return this.preventSrc(R)},preventSrc:function(E){E.cancelable!==!1&&(this.manager.session.prevented=!0,E.preventDefault())}};function Ip(E){if(K(E,pn))return pn;var R=K(E,ur),N=K(E,lr);return R&&N?pn:R||N?R?ur:lr:K(E,Lo)?Lo:ou}function Op(){if(!ru)return!1;var E={},R=e.CSS&&e.CSS.supports;return["auto","manipulation","pan-y","pan-x","pan-x pan-y","none"].forEach(function(N){E[N]=R?e.CSS.supports("touch-action",N):!0}),E}var On=1,vt=2,Mn=4,qt=8,zt=qt,cr=16,xt=32;function Bt(E){this.options=_({},this.defaults,E||{}),this.id=S(),this.manager=null,this.options.enable=B(this.options.enable,!0),this.state=On,this.simultaneous={},this.requireFail=[]}Bt.prototype={constructor:Bt,defaults:{},set:function(E){return _(this.options,E),this.manager&&this.manager.touchAction.update(),this},recognizeWith:function(E){if(h(E,"recognizeWith",this))return this;var R=this.simultaneous;return E=hi(E,this),E&&!R[E.id]&&(R[E.id]=E,E.recognizeWith(this)),this},dropRecognizeWith:function(E){return h(E,"dropRecognizeWith",this)?this:(E=hi(E,this),E&&delete this.simultaneous[E.id],this)},requireFailure:function(E){if(h(E,"requireFailure",this))return this;var R=this.requireFail;return E=hi(E,this),E&&w(R,E)===-1&&(R.push(E),E.requireFailure(this)),this},dropRequireFailure:function(E){if(h(E,"dropRequireFailure",this))return this;if(E=hi(E,this),E){var R=w(this.requireFail,E);R>-1&&this.requireFail.splice(R,1)}return this},hasRequireFailures:function(){return this.requireFail.length>0},canRecognizeWith:function(E){return!!this.simultaneous[E.id]},emit:function(E){var R=this,N=this.state;function V(q){R.manager.emit(q,E)}N<qt&&V(R.options.event+su(N)),V(R.options.event),E.additionalEvent&&V(E.additionalEvent),N>=qt&&V(R.options.event+su(N))},tryEmit:function(E){if(this.canEmit())return this.emit(E);this.state=xt},canEmit:function(){for(var E=0;E<this.requireFail.length;){if(!(this.requireFail[E].state&(xt|On)))return!1;E++}return!0},recognize:function(E){var R=_({},E);if(!P(this.options.enable,[this,R])){this.reset(),this.state=xt;return}this.state&(zt|cr|xt)&&(this.state=On),this.state=this.process(R),this.state&(vt|Mn|qt|cr)&&this.tryEmit(R)},process:function(E){},getTouchAction:function(){},reset:function(){}};function su(E){return E&cr?"cancel":E&qt?"end":E&Mn?"move":E&vt?"start":""}function au(E){return E==me?"down":E==_t?"up":E==Ge?"left":E==pt?"right":""}function hi(E,R){var N=R.manager;return N?N.get(E):E}function bt(){Bt.apply(this,arguments)}T(bt,Bt,{defaults:{pointers:1},attrTest:function(E){var R=this.options.pointers;return R===0||E.pointers.length===R},process:function(E){var R=this.state,N=E.eventType,V=R&(vt|Mn),q=this.attrTest(E);return V&&(N&he||!q)?R|cr:N&he?xt:V||q?N&ve?R|qt:R&vt?R|Mn:vt:xt}});function di(){bt.apply(this,arguments),this.pX=null,this.pY=null}T(di,bt,{defaults:{event:"pan",threshold:10,pointers:1,direction:bn},getTouchAction:function(){var E=this.options.direction,R=[];return E&_e&&R.push(lr),E&tt&&R.push(ur),R},directionTest:function(E){var R=this.options;if(!(R.direction&bn))return!1;var N=!0,V=E.distance,q=E.direction,se=E.deltaX,Ee=E.deltaY;return q&R.direction||(R.direction&_e?(q=se===0?ft:se<0?Ge:pt,N=se!=this.pX,V=Math.abs(E.deltaX)):(q=Ee===0?ft:Ee<0?_t:me,N=Ee!=this.pY,V=Math.abs(E.deltaY))),E.direction=q,N&&V>R.threshold&&q&R.direction},attrTest:function(E){return bt.prototype.attrTest.call(this,E)&&(this.state&vt||!(this.state&vt)&&this.directionTest(E))},emit:function(E){this.pX=E.deltaX,this.pY=E.deltaY;var R=au(E.direction);R&&(E.additionalEvent=this.options.event+R),this._super.emit.call(this,E)},reset:function(){this.pX=null,this.pY=null}});function wo(){bt.apply(this,arguments)}T(wo,bt,{defaults:{event:"pinch",threshold:0,pointers:2},getTouchAction:function(){return[pn]},attrTest:function(E){return this._super.attrTest.call(this,E)&&(Math.abs(E.scale-1)>this.options.threshold||this.state&vt)},emit:function(E){if(E.scale!==1){var R=E.scale<1?"in":"out";E.additionalEvent=this.options.event+R}this._super.emit.call(this,E)}});function Uo(){Bt.apply(this,arguments),this._timer=null,this._input=null}T(Uo,Bt,{defaults:{event:"press",pointers:1,time:251,threshold:9},getTouchAction:function(){return[ou]},process:function(E){var R=this.options,N=E.pointers.length===R.pointers,V=E.distance<R.threshold,q=E.deltaTime>R.time;if(this._input=E,!V||!N||E.eventType&he||E.eventType&ve&&!q)this.reset();else if(E.eventType&ue)this.reset(),this._timer=c(function(){this.state=zt,this.tryEmit()},R.time,this);else if(E.eventType&ve)return this.reset(),zt;return xt},reset:function(){clearTimeout(this._timer)},emit:function(E){this.state===zt&&(E&&E.eventType&ve?this.manager.emit(this.options.event+"up",E):(this._input.timeStamp=f(),this.manager.emit(this.options.event,this._input)))}});function ko(){bt.apply(this,arguments)}T(ko,bt,{defaults:{event:"rotate",threshold:0,pointers:2},getTouchAction:function(){return[pn]},attrTest:function(E){return this._super.attrTest.call(this,E)&&(Math.abs(E.rotation)>this.options.threshold||this.state&vt)}});function zo(){bt.apply(this,arguments)}T(zo,bt,{defaults:{event:"swipe",threshold:10,velocity:.3,direction:_e|tt,pointers:1},getTouchAction:function(){return di.prototype.getTouchAction.call(this)},attrTest:function(E){var R=this.options.direction,N;return R&_e&&R&tt?N=E.overallVelocity:R&_e?N=E.overallVelocityX:R&tt&&(N=E.overallVelocityY),this._super.attrTest.call(this,E)&&R&E.offsetDirection&&E.distance>this.options.threshold&&E.maxPointers==this.options.pointers&&l(N)>this.options.velocity&&E.eventType&ve},emit:function(E){var R=au(E.offsetDirection);R&&this.manager.emit(this.options.event+R,E),this.manager.emit(this.options.event,E)}});function pi(){Bt.apply(this,arguments),this.pTime=!1,this.pCenter=!1,this._timer=null,this._input=null,this.count=0}T(pi,Bt,{defaults:{event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10},getTouchAction:function(){return[Lo]},process:function(E){var R=this.options,N=E.pointers.length===R.pointers,V=E.distance<R.threshold,q=E.deltaTime<R.time;if(this.reset(),E.eventType&ue&&this.count===0)return this.failTimeout();if(V&&q&&N){if(E.eventType!=ve)return this.failTimeout();var se=this.pTime?E.timeStamp-this.pTime<R.interval:!0,Ee=!this.pCenter||ai(this.pCenter,E.center)<R.posThreshold;this.pTime=E.timeStamp,this.pCenter=E.center,!Ee||!se?this.count=1:this.count+=1,this._input=E;var De=this.count%R.taps;if(De===0)return this.hasRequireFailures()?(this._timer=c(function(){this.state=zt,this.tryEmit()},R.interval,this),vt):zt}return xt},failTimeout:function(){return this._timer=c(function(){this.state=xt},this.options.interval,this),xt},reset:function(){clearTimeout(this._timer)},emit:function(){this.state==zt&&(this._input.tapCount=this.count,this.manager.emit(this.options.event,this._input))}});function Qt(E,R){return R=_({},R),R.recognizers=B(R.recognizers,Qt.defaults.preset),new _i(E,R)}Qt.VERSION="2.0.10",Qt.defaults={domEvents:!1,touchAction:iu,enable:!0,inputTarget:null,inputClass:null,preset:[[ko,{enable:!1}],[wo,{enable:!1},["rotate"]],[zo,{direction:_e}],[di,{direction:_e},["swipe"]],[pi],[pi,{event:"doubletap",taps:2},["tap"]],[Uo]],cssProps:{userSelect:"none",touchSelect:"none",touchCallout:"none",contentZooming:"none",userDrag:"none",tapHighlightColor:"rgba(0,0,0,0)"}};var Mp=1,uu=2;function _i(E,R){this.options=_({},Qt.defaults,R||{}),this.options.inputTarget=this.options.inputTarget||E,this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=E,this.input=ar(this),this.touchAction=new fi(this,this.options.touchAction),vi(this,!0),d(this.options.recognizers,function(N){var V=this.add(new N[0](N[1]));N[2]&&V.recognizeWith(N[2]),N[3]&&V.requireFailure(N[3])},this)}_i.prototype={constructor:_i,set:function(E){return E.cssProps&&this.element&&vi(this,!1),_(this.options,E),E.cssProps&&this.element&&vi(this,!0),E.touchAction&&this.touchAction.update(),E.inputTarget&&(this.input.destroy(),this.input.target=E.inputTarget,this.input.init()),E.enable!==i&&!P(this.options.enable,[this])&&(this.stop(!0),d(this.recognizers,function(R){R.reset(),R.state=On})),this},stop:function(E){this.session.stopped=E?uu:Mp},recognize:function(E){var R=this.session;if(!(R.stopped||!this.element)){this.touchAction.preventDefaults(E);var N,V=this.recognizers,q=R.curRecognizer;(!q||q&&q.state&zt)&&(q=R.curRecognizer=null);for(var se=0;se<V.length;)N=V[se],R.stopped!==uu&&(!q||N==q||N.canRecognizeWith(q))?N.recognize(E):N.reset(),!q&&N.state&(vt|Mn|qt)&&(q=R.curRecognizer=N),se++}},get:function(E){if(E instanceof Bt)return E;for(var R=this.recognizers,N=0;N<R.length;N++)if(R[N].options.event==E)return R[N];return null},add:function(E){if(h(E,"add",this))return this;var R=this.get(E.options.event);return R&&this.remove(R),this.recognizers.push(E),E.manager=this,this.touchAction.update(),E},remove:function(E){if(h(E,"remove",this))return this;if(E=this.get(E),E){var R=this.recognizers,N=w(R,E);N!==-1&&(R.splice(N,1),E.reset(),E.manager=null,this.touchAction.update())}return this},on:function(E,R){if(E!==i&&R!==i){var N=this.handlers;return d(H(E),function(V){N[V]=N[V]||[],N[V].push(R)}),this}},off:function(E,R){if(E!==i){var N=this.handlers;return d(H(E),function(V){if(!R)delete N[V];else if(N[V]){var q=w(N[V],R);q>-1&&N[V].splice(q,1)}}),this}},emit:function(E,R){this.options.domEvents&&(R.type=E,R.preventDefault=function(){R.srcEvent.preventDefault()},Pp(E,R));var N=this.handlers[E]&&this.handlers[E].slice();if(!(!N||!N.length)){R.type=E,R.preventDefault=function(){R.srcEvent.preventDefault()};for(var V=0;V<N.length;)N[V](R),V++}},destroy:function(){this.element&&vi(this,!1),this.stop(!0),d(this.recognizers,function(E){E.reset()}),this.handlers={},this.session={},this.input&&this.input.destroy(),this.input=null,this.element=null,this.options.inputTarget=null}};function vi(E,R){var N=E.element;if(N.style){var V;d(E.options.cssProps,function(q,se){V=I(N.style,se),V&&(R?(E.oldCssProps[V]=N.style[V],N.style[V]=q):N.style[V]=E.oldCssProps[V]||"")}),R||(E.oldCssProps={})}}function Pp(E,R){var N=n.createEvent("Event");N.initEvent(E,!0,!0),N.gesture=R,R.target.dispatchEvent(N)}_(Qt,{INPUT_START:ue,INPUT_MOVE:fe,INPUT_END:ve,INPUT_CANCEL:he,STATE_POSSIBLE:On,STATE_BEGAN:vt,STATE_CHANGED:Mn,STATE_ENDED:qt,STATE_RECOGNIZED:zt,STATE_CANCELLED:cr,STATE_FAILED:xt,DIRECTION_NONE:ft,DIRECTION_LEFT:Ge,DIRECTION_RIGHT:pt,DIRECTION_UP:_t,DIRECTION_DOWN:me,DIRECTION_HORIZONTAL:_e,DIRECTION_VERTICAL:tt,DIRECTION_ALL:bn,Manager:_i,Input:Ke,TouchAction:fi,TouchInput:li,MouseInput:ui,PointerEventInput:Bo,TouchMouseInput:Do,SingleTouchInput:Ja,Recognizer:Bt,AttrRecognizer:bt,Tap:pi,Pan:di,Swipe:zo,Pinch:wo,Rotate:ko,Press:Uo,on:D,off:k,each:d,merge:A,extend:g,assign:_,inherit:T,bindFn:x,prefixed:I});var Np=typeof e<"u"?e:typeof self<"u"?self:{};Np.Hammer=Qt,t.exports?t.exports=Qt:e[r]=Qt})(typeof window<"u"?window:{},typeof document<"u"?document:{},"Hammer")})(us)),us.exports}var Jm=Qm();const gr=Gt(Jm),eE={panstart:"dragstart",panmove:"dragging",panend:"dragend",pancancel:"dragcancel"};class tE extends Ma{get mapService(){return this.container.mapService}constructor(e){super(),m(this,"indragging",!1),m(this,"hammertime",void 0),m(this,"lastClickTime",0),m(this,"lastClickXY",[-1,-1]),m(this,"clickTimer",void 0),m(this,"$containter",void 0),m(this,"onDrag",n=>{const r=this.interactionEvent(n);r.type=eE[r.type],r.type==="dragging"?this.indragging=!0:this.indragging=!1,this.emit($e.Drag,r)}),m(this,"onHammer",n=>{n.srcEvent.stopPropagation();const r=this.interactionEvent(n);this.emit($e.Hover,r)}),m(this,"onTouch",n=>{const r=n.touches[0];this.onHover({clientX:r.clientX,clientY:r.clientY,type:"touchstart"})}),m(this,"onTouchEnd",n=>{if(n.changedTouches.length>0){const r=n.changedTouches[0];this.onHover({clientX:r.clientX,clientY:r.clientY,type:"touchend"})}}),m(this,"onTouchMove",n=>{const r=n.changedTouches[0];this.onHover({clientX:r.clientX,clientY:r.clientY,type:"touchmove"})}),m(this,"onHover",n=>{const{clientX:r,clientY:i}=n;let o=r,s=i;const a=n.type,u=this.mapService.getMapContainer();if(u){const{top:f,left:c}=u.getBoundingClientRect();o=o-c-u.clientLeft,s=s-f-u.clientTop}const l=this.mapService.containerToLngLat([o,s]);if(a==="click"){this.isDoubleTap(o,s,l);return}if(a==="touch"){this.isDoubleTap(o,s,l);return}a!=="click"&&a!=="dblclick"&&this.emit($e.Hover,{x:o,y:s,lngLat:l,type:a,target:n})}),this.container=e}init(){this.addEventListenerOnMap(),this.$containter=this.mapService.getMapContainer()}destroy(){this.hammertime&&this.hammertime.destroy(),this.removeEventListenerOnMap(),this.off($e.Hover)}triggerHover({x:e,y:n}){this.emit($e.Hover,{x:e,y:n})}triggerSelect(e){this.emit($e.Select,{featureId:e})}triggerActive(e){this.emit($e.Active,{featureId:e})}addEventListenerOnMap(){const e=this.mapService.getMapContainer();if(e){const n=new gr.Manager(e);n.add(new gr.Tap({event:"dblclick",taps:2})),n.add(new gr.Tap({event:"click"})),n.add(new gr.Pan({threshold:0,pointers:0})),n.add(new gr.Press({})),n.on("dblclick click",this.onHammer),n.on("panstart panmove panend pancancel",this.onDrag),e.addEventListener("touchstart",this.onTouch),e.addEventListener("touchend",this.onTouchEnd),e.addEventListener("mousemove",this.onHover),e.addEventListener("touchmove",this.onTouchMove),e.addEventListener("mousedown",this.onHover,!0),e.addEventListener("mouseup",this.onHover),e.addEventListener("contextmenu",this.onHover),this.hammertime=n}}removeEventListenerOnMap(){const e=this.mapService.getMapContainer();e&&(e.removeEventListener("mousemove",this.onHover),this.hammertime.off("dblclick click",this.onHammer),this.hammertime.off("panstart panmove panend pancancel",this.onDrag),e.removeEventListener("touchstart",this.onTouch),e.removeEventListener("touchend",this.onTouchEnd),e.removeEventListener("mousedown",this.onHover),e.removeEventListener("mouseup",this.onHover),e.removeEventListener("contextmenu",this.onHover))}interactionEvent(e){const{type:n,pointerType:r}=e;let i,o;r==="touch"?(o=Math.floor(e.pointers[0].clientY),i=Math.floor(e.pointers[0].clientX)):(o=Math.floor(e.srcEvent.y),i=Math.floor(e.srcEvent.x));const s=this.mapService.getMapContainer();if(s){const{top:u,left:l}=s.getBoundingClientRect();i-=l,o-=u}const a=this.mapService.containerToLngLat([i,o]);return{x:i,y:o,lngLat:a,type:n,target:e.srcEvent}}isDoubleTap(e,n,r){const i=new Date().getTime();let o="click";i-this.lastClickTime<400&&Math.abs(this.lastClickXY[0]-e)<10&&Math.abs(this.lastClickXY[1]-n)<10?(this.lastClickTime=0,this.lastClickXY=[-1,-1],this.clickTimer&&clearTimeout(this.clickTimer),o="dblclick",this.emit($e.Hover,{x:e,y:n,lngLat:r,type:o})):(this.lastClickTime=i,this.lastClickXY=[e,n],this.clickTimer=setTimeout(()=>{o="click",this.emit($e.Hover,{x:e,y:n,lngLat:r,type:o})},400))}}let nE=0;function rE(t){let e=t;if(typeof t=="string"&&(e=document.getElementById(t)),e){const n=document.createElement("div");return n.style.cssText+=`
      position: absolute;
      z-index:2;
      height: 100%;
      width: 100%;
      pointer-events: none;
    `,n.id=`l7-scene-${nE++}`,n.classList.add("l7-scene"),e.appendChild(n),n}return null}function iE(t){var e;let n=!0;if((t==null||(e=t.target)===null||e===void 0?void 0:e.target)instanceof HTMLElement){var r;let o=t==null||(r=t.target)===null||r===void 0?void 0:r.target;for(;o;){var i;const s=Array.from(o.classList);if(s.includes("l7-marker")||s.includes("l7-popup")){n=!1;break}o=(i=o)===null||i===void 0?void 0:i.parentElement}}return n}let Kr=(function(t){return t[t.SAMPLED=0]="SAMPLED",t[t.RENDER_TARGET=1]="RENDER_TARGET",t})({});class oE{constructor(e){var n=this;m(this,"pickedColors",void 0),m(this,"pickedTileLayers",[]),m(this,"pickingFBO",void 0),m(this,"width",0),m(this,"height",0),m(this,"alreadyInPicking",!1),m(this,"pickBufferScale",1),m(this,"pickFromPickingFBO",(function(){var r=Y(function*(i,{x:o,y:s,lngLat:a,type:u,target:l}){var f;let c=!1;const{readPixels:h,readPixelsAsync:d,getViewportSize:p,queryVerdorInfo:_}=n.rendererService,{width:g,height:A}=p(),{enableHighlight:T,enableSelect:x}=i.getLayerConfig(),P=o*oe.DPR,B=s*oe.DPR;if(P>g-1*oe.DPR||P<0||B>A-1*oe.DPR||B<0)return!1;let D;if(_()==="WebGPU"?D=yield d({x:Math.floor(P/n.pickBufferScale),y:Math.floor((A-(s+1)*oe.DPR)/n.pickBufferScale),width:1,height:1,data:new Uint8Array(4),framebuffer:n.pickingFBO}):D=h({x:Math.floor(P/n.pickBufferScale),y:Math.floor((A-(s+1)*oe.DPR)/n.pickBufferScale),width:1,height:1,data:new Uint8Array(4),framebuffer:n.pickingFBO}),n.pickedColors=D,D[0]!==0||D[1]!==0||D[2]!==0){const z=yn(D),K=i.layerPickService.getFeatureById(z);z!==i.getCurrentPickId()&&u==="mousemove"&&(u="mouseenter");const H={x:o,y:s,type:u,lngLat:a,featureId:z,feature:K,target:l};K&&(c=!0,i.setCurrentPickId(z),n.triggerHoverOnLayer(i,H))}else{const z={x:o,y:s,lngLat:a,type:i.getCurrentPickId()!==null&&u==="mousemove"?"mouseout":"un"+u,featureId:null,target:l,feature:null};n.triggerHoverOnLayer(i,W(W({},z),{},{type:"unpick"})),n.triggerHoverOnLayer(i,z),i.setCurrentPickId(null)}if(T&&i.layerPickService.highlightPickedFeature(D),x&&u==="click"&&((f=D)===null||f===void 0?void 0:f.toString())!==[0,0,0,0].toString()){const z=yn(D);i.getCurrentSelectedId()===null||z!==i.getCurrentSelectedId()?(i.layerPickService.selectFeature(D),i.setCurrentSelectedId(z)):(i.layerPickService.selectFeature(new Uint8Array([0,0,0,0])),i.setCurrentSelectedId(null))}return c});return function(i,o){return r.apply(this,arguments)}})()),this.container=e}get mapService(){return this.container.mapService}get rendererService(){return this.container.rendererService}get configService(){return this.container.globalConfigService}get interactionService(){return this.container.interactionService}get layerService(){return this.container.layerService}init(e){const{createTexture2D:n,createFramebuffer:r,getViewportSize:i}=this.rendererService;let{width:o,height:s}=i();this.pickBufferScale=this.configService.getSceneConfig(e).pickBufferScale||1,o=Math.round(o/this.pickBufferScale),s=Math.round(s/this.pickBufferScale);const a=n({width:o,height:s,usage:Kr.RENDER_TARGET,label:"Picking Texture"});this.pickingFBO=r({color:a,depth:!0,width:o,height:s}),this.interactionService.on($e.Hover,this.pickingAllLayer.bind(this))}boxPickLayer(e,n,r){var i=this;return Y(function*(){const{useFramebufferAsync:o,clear:s}=i.rendererService;i.resizePickingFBO(),e.hooks.beforePickingEncode.call(),yield o(i.pickingFBO,Y(function*(){s({framebuffer:i.pickingFBO,color:[0,0,0,0],stencil:0,depth:1}),e.renderModels({ispick:!0})})),e.hooks.afterPickingEncode.call();const a=yield i.pickBox(e,n);r(a)})()}pickBox(e,n){var r=this;return Y(function*(){const[i,o,s,a]=n.map(A=>{const T=A<0?0:A;return Math.floor(T*oe.DPR/r.pickBufferScale)}),{readPixelsAsync:u,getViewportSize:l}=r.rendererService,{width:f,height:c}=l();if(i>(f-1)*oe.DPR/r.pickBufferScale||s<0||o>(c-1)*oe.DPR/r.pickBufferScale||a<0)return[];const h=Math.min(f/r.pickBufferScale,s)-i,d=Math.min(c/r.pickBufferScale,a)-o,p=yield u({x:i,y:Math.floor(c/r.pickBufferScale-(a+1)),width:h,height:d,data:new Uint8Array(h*d*4),framebuffer:r.pickingFBO}),_=[],g={};for(let A=0;A<p.length/4;A=A+1){const T=p.slice(A*4,A*4+4),x=yn(T);if(x!==-1&&!g[x]){const P=e.layerPickService.getFeatureById(x);_.push(W(W({},P),{},{pickedFeatureIdx:x})),g[x]=!0}}return _})()}handleCursor(e,n){const{cursor:r="",cursorEnabled:i}=e.getLayerConfig();if(i){const s=this.mapService.getType()==="amap"?this.mapService.getMapContainer():this.mapService.getMarkerContainer(),a=s==null?void 0:s.style.getPropertyValue("cursor");n==="unmousemove"&&a!==""?s==null||s.style.setProperty("cursor",""):n==="mousemove"&&(s==null||s.style.setProperty("cursor",r))}}destroy(){this.pickingFBO.destroy(),this.pickingFBO=null}pickingAllLayer(e){var n=this;return Y(function*(){!n.layerService.needPick(e.type)||!n.isPickingAllLayer()||(n.alreadyInPicking=!0,yield n.pickingLayers(e),n.layerService.renderLayers(),n.alreadyInPicking=!1)})()}isPickingAllLayer(){return!(this.alreadyInPicking||this.layerService.alreadyInRendering||this.interactionService.indragging||!this.layerService.getShaderPickStat())}resizePickingFBO(){const{getViewportSize:e}=this.rendererService,{width:n,height:r}=e();(this.width!==n||this.height!==r)&&(this.pickingFBO.resize({width:Math.round(n/this.pickBufferScale),height:Math.round(r/this.pickBufferScale)}),this.width=n,this.height=r)}pickingLayers(e){var n=this;return Y(function*(){const{clear:r,useFramebufferAsync:i}=n.rendererService;n.resizePickingFBO();const o=n.layerService.getRenderList();for(const s of o.filter(a=>a.needPick(e.type)).reverse()){yield i(n.pickingFBO,Y(function*(){r({framebuffer:n.pickingFBO,color:[0,0,0,0],stencil:0,depth:1}),s.layerPickService.pickRender(e)}));const a=yield n.pickFromPickingFBO(s,e);if(n.layerService.pickedLayerId=a?+s.id:-1,a&&!s.getLayerConfig().enablePropagation)break}})()}triggerHoverOnLayer(e,n){iE(n)&&(this.handleCursor(e,n.type),e.emit(n.type,n))}}class sE{constructor(e=!0){m(this,"autoStart",void 0),m(this,"startTime",0),m(this,"oldTime",0),m(this,"running",!1),m(this,"elapsedTime",0),this.autoStart=e}start(){this.startTime=(typeof performance>"u"?Date:performance).now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=(typeof performance>"u"?Date:performance).now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const{throttle:Nl}=Le;class aE extends ot.EventEmitter{get renderService(){return this.container.rendererService}get mapService(){return this.container.mapService}get debugService(){return this.container.debugService}constructor(e){super(),m(this,"pickedLayerId",-1),m(this,"clock",new sE),m(this,"alreadyInRendering",!1),m(this,"layers",[]),m(this,"layerList",[]),m(this,"layerRenderID",void 0),m(this,"sceneInited",!1),m(this,"animateInstanceCount",0),m(this,"shaderPicking",!0),m(this,"enableRender",!0),m(this,"reRender",Nl(()=>{this.renderLayers()},32)),m(this,"throttleRenderLayers",Nl(()=>{this.renderLayers()},16)),this.container=e}needPick(e){return this.updateLayerRenderList(),this.layerList.some(n=>n.needPick(e))}add(e){this.layers.push(e),this.sceneInited&&e.init().then(()=>{this.renderLayers()})}addMask(e){this.sceneInited&&e.init().then(()=>{this.renderLayers()})}initLayers(){var e=this;return Y(function*(){e.sceneInited=!0,e.layers.forEach((function(){var n=Y(function*(r){r.startInit||(yield r.init(),e.updateLayerRenderList())});return function(r){return n.apply(this,arguments)}})())})()}getSceneInited(){return this.sceneInited}getRenderList(){return this.layerList}getLayers(){return this.layers}getLayer(e){return this.layers.find(n=>n.id===e)}getLayerByName(e){return this.layers.find(n=>n.name===e)}remove(e,n){var r=this;return Y(function*(){if(n){n.layerChildren||(n.layerChildren=[]);const i=n.layerChildren.findIndex(o=>o.id===e.id);i>-1&&n.layerChildren.splice(i,1)}else{const i=r.layers.findIndex(o=>o.id===e.id);i>-1&&r.layers.splice(i,1)}e.destroy(),r.reRender(),r.emit("layerChange",r.layers)})()}removeAllLayers(){var e=this;return Y(function*(){e.destroy(),e.reRender()})()}setEnableRender(e){this.enableRender=e}renderLayers(){var e=this;return Y(function*(){if(e.alreadyInRendering||!e.enableRender)return;e.updateLayerRenderList();const n=e.debugService.generateRenderUid();e.debugService.renderStart(n),e.alreadyInRendering=!0,e.clear();for(const r of e.layerList)r.prerender();e.renderService.beginFrame();for(const r of e.layerList){const{enableMask:i}=r.getLayerConfig();r.masks.filter(o=>o.inited).length>0&&i&&e.renderMask(r.masks),r.getLayerConfig().enableMultiPassRenderer?yield r.renderMultiPass():r.render()}e.renderService.endFrame(),e.debugService.renderEnd(n),e.alreadyInRendering=!1})()}renderMask(e){let n=0;this.renderService.clear({stencil:0,depth:1,framebuffer:null});const r=e.length>1?mn.MULTIPLE:mn.SINGLE;for(const i of e)i.render({isStencil:!0,stencilType:r,stencilIndex:n++})}beforeRenderData(e){var n=this;return Y(function*(){(yield e.hooks.beforeRenderData.promise())&&n.renderLayers()})()}renderTileLayerMask(e){let n=0;const{enableMask:r=!0}=e.getLayerConfig();let i=e.tileMask?1:0;const o=e.masks.filter(a=>a.inited);i=i+(r?o.length:1);const s=i>1?mn.MULTIPLE:mn.SINGLE;if((e.tileMask||o.length&&r)&&this.renderService.clear({stencil:0,depth:1,framebuffer:null}),o.length&&r)for(const a of o)a.render({isStencil:!0,stencilType:s,stencilIndex:n++});e.tileMask&&e.tileMask.render({isStencil:!0,stencilType:s,stencilIndex:n++,stencilOperation:Mo.OR})}renderTileLayer(e){var n=this;return Y(function*(){n.renderTileLayerMask(e),e.getLayerConfig().enableMultiPassRenderer?yield e.renderMultiPass():yield e.render()})()}updateLayerRenderList(){this.layerList=[],this.layers.filter(e=>e.inited).filter(e=>e.isVisible()).sort((e,n)=>e.zIndex-n.zIndex).forEach(e=>{this.layerList.push(e)})}destroy(){this.layers.forEach(e=>{e.destroy()}),this.layers=[],this.layerList=[],this.emit("layerChange",this.layers)}startAnimate(){this.animateInstanceCount++===0&&(this.clock.start(),this.runRender())}stopAnimate(){--this.animateInstanceCount===0&&(this.stopRender(),this.clock.stop())}getOESTextureFloat(){return this.renderService.extensionObject.OES_texture_float}enableShaderPick(){this.shaderPicking=!0}disableShaderPick(){this.shaderPicking=!1}getShaderPickStat(){return this.shaderPicking}clear(){const e=Ce(this.mapService.bgColor);this.renderService.clear({color:e,depth:1,stencil:0,framebuffer:null})}runRender(){this.renderLayers(),this.layerRenderID=window.requestAnimationFrame(this.runRender.bind(this))}stopRender(){window.cancelAnimationFrame(this.layerRenderID)}}function uE(t,e){if(t==null)return{};var n={};for(var r in t)if({}.hasOwnProperty.call(t,r)){if(e.indexOf(r)!==-1)continue;n[r]=t[r]}return n}function Ut(t,e){if(t==null)return{};var n,r,i=uE(t,e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);for(r=0;r<o.length;r++)n=o[r],e.indexOf(n)===-1&&{}.propertyIsEnumerable.call(t,n)&&(i[n]=t[n])}return i}const{isNil:lE}=Le;class cE{constructor(e){m(this,"name",void 0),m(this,"type",void 0),m(this,"scale",void 0),m(this,"descriptor",void 0),m(this,"featureBufferLayout",[]),m(this,"needRescale",!1),m(this,"needRemapping",!1),m(this,"needRegenerateVertices",!1),m(this,"featureRange",{startIndex:0,endIndex:1/0}),m(this,"vertexAttribute",void 0),m(this,"defaultCallback",n=>{if(n.length===0){var r;return((r=this.scale)===null||r===void 0?void 0:r.defaultValues)||[]}return n.map((i,o)=>{var s;return((s=this.scale)===null||s===void 0?void 0:s.scalers[o].func)(i)})}),this.setProps(e)}setProps(e){Object.assign(this,e)}mapping(e){var n;if((n=this.scale)!==null&&n!==void 0&&n.callback){var r;const i=(r=this.scale)===null||r===void 0?void 0:r.callback(...e);if(!lE(i))return[i]}return this.defaultCallback(e)}resetDescriptor(){this.descriptor&&(this.descriptor.buffer.data=[])}}const fE=["buffer","update","name"],hE=["buffer","update","name"],dE={[y.FLOAT]:4,[y.UNSIGNED_BYTE]:1,[y.UNSIGNED_SHORT]:2};class pE{constructor(e){m(this,"attributesAndIndices",void 0),m(this,"attributes",[]),m(this,"triangulation",void 0),m(this,"featureLayout",{sizePerElement:0,elements:[]}),this.rendererService=e}registerStyleAttribute(e){let n=this.getLayerStyleAttribute(e.name||"");return n?n.setProps(e):(n=new cE(e),this.attributes.push(n)),n}unRegisterStyleAttribute(e){const n=this.attributes.findIndex(r=>r.name===e);n>-1&&this.attributes.splice(n,1)}updateScaleAttribute(e){this.attributes.forEach(n=>{var r;const i=n.name,o=(r=n.scale)===null||r===void 0?void 0:r.field;(e[i]||o&&e[o])&&(n.needRescale=!0,n.needRemapping=!0,n.needRegenerateVertices=!0)})}updateStyleAttribute(e,n,r){let i=this.getLayerStyleAttribute(e);i||(i=this.registerStyleAttribute(W(W({},n),{},{name:e})));const{scale:o}=n;o&&i&&(i.scale=o,i.needRescale=!0,i.needRemapping=!0,i.needRegenerateVertices=!0,r&&r.featureRange&&(i.featureRange=r.featureRange))}getLayerStyleAttributes(){return this.attributes}getLayerStyleAttribute(e){return this.attributes.find(n=>n.name===e)}getLayerAttributeScale(e){var n;const r=this.getLayerStyleAttribute(e),i=r==null||(n=r.scale)===null||n===void 0?void 0:n.scalers;return i&&i[0]?i[0].func:null}updateAttributeByFeatureRange(e,n,r=0,i,o){const s=this.attributes.find(a=>a.name===e);if(s&&s.descriptor){const{descriptor:a}=s,{update:u,buffer:l,size:f=0}=a,c=dE[l.type||y.FLOAT];if(u){const{elements:h,sizePerElement:d}=this.featureLayout,p=h.slice(r,i);if(!p.length)return;const{offset:_}=p[0],g=_*f*c,A=p.map(({featureIdx:T,vertices:x,normals:P},B)=>{const D=x.length/d,k=[];for(let z=0;z<D;z++){const K=P?P.slice(z*3,z*3+3):[];k.push(...u(n[T],T,x.slice(z*d,z*d+d),B,K))}return k}).flat();s.vertexAttribute.updateBuffer({data:A,offset:g}),o==null||o.emit(`legend:${e}`,o.getLegend(e))}}}createAttributesAndIndices(e,n,r,i){this.featureLayout={sizePerElement:0,elements:[]},n&&(this.triangulation=n);const o=this.attributes.map(_=>(_.resetDescriptor(),_.descriptor));let s=0,a=0;const u=[];let l=3;e.forEach((_,g)=>{const{indices:A,vertices:T,normals:x,size:P,indexes:B,count:D}=this.triangulation(_,r);typeof D=="number"&&(a+=D),A.forEach(z=>{u.push(z+s)}),l=P;const k=T.length/P;this.featureLayout.sizePerElement=l,this.featureLayout.elements.push({featureIdx:g,vertices:T,normals:x,offset:s}),s+=k;for(let z=0;z<k;z++){const K=(x==null?void 0:x.slice(z*3,z*3+3))||[],H=T.slice(z*P,z*P+P);let w=0;B&&B[z]!==void 0&&(w=B[z]),o.forEach((v,C)=>{v&&v.update&&v.buffer.data.push(...v.update(_,g,H,z,K,w))})}});const{createAttribute:f,createBuffer:c,createElements:h}=this.rendererService,d={};o.forEach((_,g)=>{if(_){const{buffer:A,update:T,name:x}=_,P=Ut(_,fE),B=f(W({buffer:c(A)},P));d[_.name||""]=B,this.attributes[g].vertexAttribute=B}});const p=h({data:u,type:y.UNSIGNED_INT,count:u.length});return this.attributesAndIndices={attributes:d,elements:p,count:a},Object.values(this.attributes).filter(_=>_.scale).forEach(_=>{const g=_.name;i==null||i.emit(`legend:${g}`,i.getLegend(g))}),this.attributesAndIndices}createAttributes(e,n){this.featureLayout={sizePerElement:0,elements:[]},n&&(this.triangulation=n);const r=this.attributes.map(l=>(l.resetDescriptor(),l.descriptor));let i=0,o=3;e.forEach((l,f)=>{const{indices:c,vertices:h,normals:d,size:p,indexes:_}=this.triangulation(l);c.forEach(A=>{}),o=p;const g=h.length/p;this.featureLayout.sizePerElement=o,this.featureLayout.elements.push({featureIdx:f,vertices:h,normals:d,offset:i}),i+=g;for(let A=0;A<g;A++){const T=(d==null?void 0:d.slice(A*3,A*3+3))||[],x=h.slice(A*p,A*p+p);let P=0;_&&_[A]!==void 0&&(P=_[A]),r.forEach((B,D)=>{B&&B.update&&B.buffer.data.push(...B.update(l,f,x,A,T,P))})}});const{createAttribute:s,createBuffer:a}=this.rendererService,u={};return r.forEach((l,f)=>{if(l){const{buffer:c,update:h,name:d}=l,p=Ut(l,hE),_=s(W({buffer:a(c)},p));u[l.name||""]=_,this.attributes[f].vertexAttribute=_}}),{attributes:u}}clearAllAttributes(){var e;this.attributes.forEach(n=>{n.vertexAttribute&&n.vertexAttribute.destroy()}),(e=this.attributesAndIndices)===null||e===void 0||e.elements.destroy(),this.attributes=[]}}let _E=class extends ot.EventEmitter{get iconService(){return this.container.iconService}get fontService(){return this.container.fontService}get controlService(){return this.container.controlService}get configService(){return this.container.globalConfigService}get map(){return this.container.mapService}get coordinateSystemService(){return this.container.coordinateSystemService}get rendererService(){return this.container.rendererService}get layerService(){return this.container.layerService}get debugService(){return this.container.debugService}get cameraService(){return this.container.cameraService}get interactionService(){return this.container.interactionService}get pickingService(){return this.container.pickingService}get shaderModuleService(){return this.container.shaderModuleService}get markerService(){return this.container.markerService}get popupService(){return this.container.popupService}constructor(e){super(),m(this,"destroyed",!1),m(this,"loaded",!1),m(this,"id",void 0),m(this,"inited",!1),m(this,"rendering",!1),m(this,"$container",void 0),m(this,"canvas",void 0),m(this,"markerContainer",void 0),m(this,"resizeDetector",void 0),m(this,"hooks",void 0),m(this,"handleWindowResized",n=>{this.emit("resize"),this.$container&&(this.initContainer(),this.coordinateSystemService.needRefresh=!0,this.render())}),m(this,"handleDPRChange",()=>{this.handleWindowResized([])}),m(this,"handleMapCameraChanged",n=>{this.cameraService.update(n),this.render()}),this.container=e,this.hooks={init:new Vo},this.id=e.id}init(e){var n=this;this.inited||this.rendering||(this.destroyed=!1,this.configService.setSceneConfig(this.id,e),this.shaderModuleService.registerBuiltinModules(),this.iconService.init(),this.iconService.on("imageUpdate",()=>this.render()),this.fontService.init(),this.hooks.init.tapPromise("initMap",Y(function*(){n.destroyed||(n.debugService.log("map.mapInitStart",{type:n.map.version}),yield new Promise((r,i)=>{n.map.onCameraChanged(s=>{n.destroyed||(n.cameraService.init(),n.cameraService.update(s),r())});const o=n.map.init();typeof(o==null?void 0:o.catch)=="function"&&o.catch(i)}),!n.destroyed&&(n.map.onCameraChanged(n.handleMapCameraChanged),n.map.addMarkerContainer(),n.markerService.addMarkers(),n.markerService.addMarkerLayers(),n.popupService.initPopup(),n.interactionService.init(),n.interactionService.on($e.Drag,n.addSceneEvent.bind(n)),n.interactionService.on($e.Hover,n.addSceneEvent.bind(n)),n.interactionService.on($e.Click,n.addSceneEvent.bind(n)),n.interactionService.on($e.DblClick,n.addSceneEvent.bind(n))))})),this.hooks.init.tapPromise("initRenderer",Y(function*(){var r;if(n.destroyed)return;const i=((r=n.map)===null||r===void 0?void 0:r.getOverlayContainer())||void 0;if(i?n.$container=i:n.$container=rE(n.configService.getSceneConfig(n.id).id||""),n.$container){const{canvas:a}=e;if(n.canvas=a||oe.create("canvas","",n.$container),n.setCanvas(),yield n.rendererService.init(n.canvas,n.configService.getSceneConfig(n.id),e.gl),n.destroyed){var o;(o=n.$container)===null||o===void 0||o.removeChild(n.canvas),n.canvas=null,n.rendererService.destroy();return}if(n.registerContextLost(),n.initContainer(),n.resizeDetector=new ResizeObserver(n.handleWindowResized),n.resizeDetector.observe(n.$container),window.matchMedia){var s;(s=window.matchMedia("screen and (-webkit-min-device-pixel-ratio: 1.5)"))===null||s===void 0||s.addListener(n.handleDPRChange)}}else console.error("容器 id 不存在");n.pickingService.init(n.id)})),this.render())}registerContextLost(){const e=this.rendererService.getCanvas();e&&e.addEventListener("webglcontextlost",()=>this.emit("webglcontextlost"))}addLayer(e){this.layerService.sceneService=this,this.layerService.add(e)}addMask(e){this.layerService.sceneService=this,this.layerService.addMask(e)}render(){var e=this;return Y(function*(){if(!(e.rendering||e.destroyed)){if(e.rendering=!0,e.inited)yield e.layerService.initLayers(),yield e.layerService.renderLayers();else{if(yield e.hooks.init.promise(),e.destroyed)return;yield e.layerService.initLayers(),e.layerService.renderLayers(),e.controlService.addControls(),e.loaded=!0,e.emit("loaded"),e.inited=!0}e.rendering=!1}})()}addFontFace(e,n){this.fontService.addFontFace(e,n)}getSceneContainer(){return this.$container}exportPng(e){var n=this;return Y(function*(){var r;const i=(r=n.$container)===null||r===void 0?void 0:r.getElementsByTagName("canvas")[0];return yield n.render(),e==="jpg"?i==null?void 0:i.toDataURL("image/jpeg"):i==null?void 0:i.toDataURL("image/png")})()}getSceneConfig(){return this.configService.getSceneConfig(this.id)}getPointSizeRange(){return this.rendererService.getPointSizeRange()}addMarkerContainer(){const e=this.$container.parentElement;e!==null&&(this.markerContainer=oe.create("div","l7-marker-container",e))}getMarkerContainer(){return this.markerContainer}destroy(){var e;if(!this.inited){if(this.destroyed=!0,this.hooks.init=new Vo,this.iconService.destroy(),this.fontService.destroy(),this.controlService.destroy(),this.markerService.destroy(),this.popupService.destroy(),this.removeAllListeners(),this.map&&this.map.destroy(),this.$container){var n;this.canvas&&this.$container.contains(this.canvas)&&this.$container.removeChild(this.canvas),(n=this.$container)===null||n===void 0||(n=n.parentNode)===null||n===void 0||n.removeChild(this.$container)}this.emit("destroy");return}this.resizeDetector.disconnect(),this.pickingService.destroy(),this.layerService.destroy(),this.interactionService.destroy(),this.controlService.destroy(),this.markerService.destroy(),this.fontService.destroy(),this.iconService.destroy(),this.removeAllListeners(),this.inited=!1,this.loaded=!1,this.destroyed=!0,this.hooks.init=new Vo,this.map.destroy(),setTimeout(()=>{var r;(r=this.$container)===null||r===void 0||r.removeChild(this.canvas),this.canvas=null,this.rendererService.destroy()}),(e=this.$container)===null||e===void 0||(e=e.parentNode)===null||e===void 0||e.removeChild(this.$container),this.emit("destroy")}initContainer(){var e,n;const r=oe.DPR,i=((e=this.$container)===null||e===void 0?void 0:e.clientWidth)||400,o=((n=this.$container)===null||n===void 0?void 0:n.clientHeight)||300,s=this.canvas;s&&(s.width=i*r,s.height=o*r),this.rendererService.viewport({x:0,y:0,width:r*i,height:r*o})}setCanvas(){var e,n;const r=oe.DPR,i=((e=this.$container)===null||e===void 0?void 0:e.clientWidth)||400,o=((n=this.$container)===null||n===void 0?void 0:n.clientHeight)||300,s=this.canvas;s.width=i*r,s.height=o*r,s.style.width="100%",s.style.height="100%"}addSceneEvent(e){this.emit(e.type,e)}};const{uniq:vE}=Le,Fl=`#define PI (3.14159265359)
`,gE=`#define ambientRatio (0.5)
#define diffuseRatio (0.3)
#define specularRatio (0.2)

float calc_lighting(vec4 pos) {
  vec3 worldPos = vec3(pos * u_ModelMatrix);

  vec3 worldNormal = a_Normal;
  // //cal light weight
  vec3 viewDir = normalize(u_CameraPosition - worldPos);

  vec3 lightDir = normalize(vec3(1, -10.5, 12));

  vec3 halfDir = normalize(viewDir + lightDir);
  // //lambert
  float lambert = dot(worldNormal, lightDir);
  //specular
  float specular = pow(max(0.0, dot(worldNormal, halfDir)), 32.0);
  //sum to light weight
  float lightWeight = ambientRatio + diffuseRatio * lambert + specularRatio * specular;

  return lightWeight;
}
`,mE=`#define SHIFT_RIGHT17 (1.0 / 131072.0)
#define SHIFT_RIGHT18 (1.0 / 262144.0)
#define SHIFT_RIGHT19 (1.0 / 524288.0)
#define SHIFT_RIGHT20 (1.0 / 1048576.0)
#define SHIFT_RIGHT21 (1.0 / 2097152.0)
#define SHIFT_RIGHT22 (1.0 / 4194304.0)
#define SHIFT_RIGHT23 (1.0 / 8388608.0)
#define SHIFT_RIGHT24 (1.0 / 16777216.0)

#define SHIFT_LEFT17 (131072.0)
#define SHIFT_LEFT18 (262144.0)
#define SHIFT_LEFT19 (524288.0)
#define SHIFT_LEFT20 (1048576.0)
#define SHIFT_LEFT21 (2097152.0)
#define SHIFT_LEFT22 (4194304.0)
#define SHIFT_LEFT23 (8388608.0)
#define SHIFT_LEFT24 (16777216.0)

vec2 unpack_float(float packedValue) {
  int packedIntValue = int(packedValue);
  int v0 = packedIntValue / 256;
  return vec2(v0, packedIntValue - v0 * 256);
}

vec4 decode_color(vec2 encodedColor) {
  return vec4(unpack_float(encodedColor[0]) / 255.0, unpack_float(encodedColor[1]) / 255.0);
}
`,EE=`// Blinn-Phong model
// apply lighting in vertex shader instead of fragment shader
// @see https://learnopengl.com/Advanced-Lighting/Advanced-Lighting
uniform float u_Ambient : 1.0;
uniform float u_Diffuse : 1.0;
uniform float u_Specular : 1.0;
uniform int u_NumOfDirectionalLights : 1;
uniform int u_NumOfSpotLights : 0;

#define SHININESS 32.0
#define MAX_NUM_OF_DIRECTIONAL_LIGHTS 3
#define MAX_NUM_OF_SPOT_LIGHTS 3

struct DirectionalLight {
  vec3 direction;
  vec3 ambient;
  vec3 diffuse;
  vec3 specular;
};

struct SpotLight {
  vec3 position;
  vec3 direction;
  vec3 ambient;
  vec3 diffuse;
  vec3 specular;
  float constant;
  float linear;
  float quadratic;
  float angle;
  float blur;
  float exponent;
};

uniform DirectionalLight u_DirectionalLights[MAX_NUM_OF_DIRECTIONAL_LIGHTS];
uniform SpotLight u_SpotLights[MAX_NUM_OF_SPOT_LIGHTS];

vec3 calc_directional_light(DirectionalLight light, vec3 normal, vec3 viewDir) {
  vec3 lightDir = normalize(light.direction);
  // diffuse shading
  float diff = max(dot(normal, lightDir), 0.0);
  // Blinn-Phong specular shading
  vec3 halfwayDir = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfwayDir), 0.0), SHININESS);

  vec3 ambient = light.ambient * u_Ambient;
  vec3 diffuse = light.diffuse * diff * u_Diffuse;
  vec3 specular = light.specular * spec * u_Specular;

  return ambient + diffuse + specular;
}


vec3 calc_lighting(vec3 position, vec3 normal, vec3 viewDir) {
  vec3 weight = vec3(0.0);
  for (int i = 0; i < MAX_NUM_OF_DIRECTIONAL_LIGHTS; i++) {
    if (i >= u_NumOfDirectionalLights) {
      break;
    }
    weight += calc_directional_light(u_DirectionalLights[i], normal, viewDir);
  }
  return weight;
}
`,yE=`in vec4 v_PickingResult;

#pragma include "picking_uniforms"

#define PICKING_NONE (0.0)
#define PICKING_ENCODE (1.0)
#define PICKING_HIGHLIGHT (2.0)
#define COLOR_SCALE (1.0 / 255.0)

#define HIGHLIGHT (1.0)
#define SELECT (2.0)

/*
 * Returns highlight color if this item is selected.
 */
vec4 filterHighlightColor(vec4 color, float weight) {
  float activeType = v_PickingResult.a;
  if (activeType > 0.0) {
    vec4 highLightColor = activeType > 1.5 ? u_SelectColor : u_HighlightColor;
    highLightColor = highLightColor * COLOR_SCALE;
    float highLightAlpha = highLightColor.a;
    float highLightRatio = highLightAlpha / (highLightAlpha + color.a * (1.0 - highLightAlpha));
    vec3 resultRGB = mix(color.rgb, highLightColor.rgb, highLightRatio);
    return vec4(mix(resultRGB * weight, color.rgb, u_activeMix), color.a);
  } else {
    return color;
  }

}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 filterPickingColor(vec4 color) {
  vec3 pickingColor = v_PickingResult.rgb;
  if (u_PickingStage == PICKING_ENCODE && length(pickingColor) < 0.001) {
    discard;
  }
  return u_PickingStage == PICKING_ENCODE
    ? vec4(pickingColor, step(0.001, color.a))
    : color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 filterColor(vec4 color) {
  // 过滤多余的 shader 计算
  // return color;
  if (u_shaderPick < 0.5) {
    return color; // 暂时去除 直接取消计算在选中时拖拽地图会有问题
  } else {
    return filterPickingColor(filterHighlightColor(color, 1.0));
  }

}

vec4 filterColorAlpha(vec4 color, float alpha) {
  // 过滤多余的 shader 计算
  // return color;
  if (u_shaderPick < 0.5) {
    return color; // 暂时去除 直接取消计算在选中时拖拽地图会有问题
  } else {
    return filterPickingColor(filterHighlightColor(color, alpha));
  }
}

`,AE=`layout(location = ATTRIBUTE_LOCATION_PICKING_COLOR) in vec3 a_PickingColor;
out vec4 v_PickingResult;

#pragma include "picking_uniforms"

#define PICKING_NONE 0.0
#define PICKING_ENCODE 1.0
#define PICKING_HIGHLIGHT 2.0
#define COLOR_SCALE 1. / 255.

#define NORMAL 0.0
#define HIGHLIGHT 1.0
#define SELECT 2.0

bool isVertexPicked(vec3 vertexColor) {
  return distance(vertexColor,u_PickingColor.rgb) < 0.01;
}

// 判断当前点是否已经被 select 选中
bool isVertexSelected(vec3 vertexColor) {
  return distance(vertexColor,u_CurrentSelectedId.rgb) < 0.01;
}

void setPickingColor(vec3 pickingColor) {
  if(u_shaderPick < 0.5) {
    return;
  }
  // compares only in highlight stage

  if(u_PickingStage == PICKING_HIGHLIGHT) {
    if(isVertexPicked(pickingColor)) {
       v_PickingResult = vec4(pickingColor.rgb * COLOR_SCALE,HIGHLIGHT);
       return;
    }
    if(isVertexSelected(pickingColor)) {
     v_PickingResult = vec4(u_CurrentSelectedId.rgb * COLOR_SCALE,SELECT);
      return;
    }

  } else {
      v_PickingResult= vec4(pickingColor.rgb * COLOR_SCALE,NORMAL);
      return;
  }

  // // v_PickingResult.a = float((u_PickingStage == PICKING_HIGHLIGHT) && (isVertexPicked(pickingColor) || isVertexPicked(u_CurrentSelectedId)));

  // // Stores the picking color so that the fragment shader can render it during picking
  // v_PickingResult.rgb = pickingColor * COLOR_SCALE;
}

float setPickingSize(float x) {
   return u_PickingStage == PICKING_ENCODE ? x + u_PickingBuffer : x;
}

float setPickingOrder(float z) {
   bool selected = bool(v_PickingResult.a);
   return selected ? z + 1. : 0.;
}
`,Bl=`layout(std140) uniform PickingUniforms {
  vec4 u_HighlightColor;
  vec4 u_SelectColor;
  vec3 u_PickingColor;
  float u_PickingStage;
  vec3 u_CurrentSelectedId;
  float u_PickingThreshold;
  float u_PickingBuffer;
  float u_shaderPick;
  float u_activeMix;
};
`,TE=`#define E (2.718281828459045)
vec2 ProjectFlat(vec2 lnglat) {
  float maxs = 85.0511287798;
  float lat = max(min(maxs, lnglat.y), -maxs);
  float scale = 268435456.0;
  float d = PI / 180.0;
  float x = lnglat.x * d;
  float y = lat * d;
  y = log(tan(PI / 4.0 + y / 2.0));

  float a = 0.5 / PI,
    b = 0.5,
    c = -0.5 / PI;
  d = 0.5;
  x = scale * (a * x + b);
  y = scale * (c * y + d);
  return vec2(x, y);
}

vec2 unProjectFlat(vec2 px) {
  float a = 0.5 / PI;
  float b = 0.5;
  float c = -0.5 / PI;
  float d = 0.5;
  float scale = 268435456.0;
  float x = (px.x / scale - b) / a;
  float y = (px.y / scale - d) / c;
  y = (atan(pow(E, y)) - PI / 4.0) * 2.0;
  d = PI / 180.0;
  float lat = y / d;
  float lng = x / d;
  return vec2(lng, lat);
}

float pixelDistance(vec2 from, vec2 to) {
  vec2 a1 = ProjectFlat(from);
  vec2 b1 = ProjectFlat(to);
  return distance(a1, b1);
}

// gaode2.0
vec2 customProject(vec2 lnglat) {
  // 经纬度 => 平面坐标
  float t = lnglat.x;
  float e = lnglat.y;
  float Sm = 180.0 / PI;
  float Tm = 6378137.0;
  float Rm = PI / 180.0;
  float r = 85.0511287798;
  e = max(min(r, e), -r);
  t *= Rm;
  e *= Rm;
  e = log(tan(PI / 4.0 + e / 2.0));
  return vec2(t * Tm, e * Tm);
}

vec2 unProjCustomCoord(vec2 point) {
  // 平面坐标 => 经纬度
  float Sm = 57.29577951308232; //180 / Math.PI
  float Tm = 6378137.0;
  float t = point.x;
  float e = point.y;
  return vec2(t / Tm * Sm, (2.0 * atan(exp(e / Tm)) - PI / 2.0) * Sm);
}

float customPixelDistance(vec2 from, vec2 to) {
  vec2 a1 = ProjectFlat(from);
  vec2 b1 = ProjectFlat(to);
  return distance(a1, b1);
}
`,Dl=`#define TILE_SIZE (512.0)
#define PI (3.1415926536)
#define WORLD_SCALE (TILE_SIZE / (PI * 2.0))
#define EARTH_CIRCUMFERENCE (40.03e6)

#define COORDINATE_SYSTEM_LNGLAT (1.0) // mapbox
#define COORDINATE_SYSTEM_LNGLAT_OFFSET (2.0) // mapbox offset
#define COORDINATE_SYSTEM_VECTOR_TILE (3.0)
#define COORDINATE_SYSTEM_IDENTITY (4.0)
#define COORDINATE_SYSTEM_METER_OFFSET (5.0)

#pragma include "scene_uniforms"

const vec2 ZERO_64_XY_LOW = vec2(0.0, 0.0);

// web mercator coords -> world coords
vec2 project_mercator(vec2 lnglat) {
  float x = lnglat.x;
  return vec2(radians(x) + PI, PI - log(tan(PI * 0.25 + radians(lnglat.y) * 0.5)));
}

float project_scale(float meters) {
  return meters * u_PixelsPerMeter.z;
}

// offset coords -> world coords
vec4 project_offset(vec4 offset) {
  float dy = offset.y;
  dy = clamp(dy, -1.0, 1.0);
  vec3 pixels_per_unit = u_PixelsPerDegree + u_PixelsPerDegree2 * dy;
  return vec4(offset.xyz * pixels_per_unit, offset.w);
}

// Keep fp64 low parts in explicit branches so GLSL compilers do not fold them
// back into large lng/lat arithmetic where sub-ULP values can be rounded away.
vec4 project_offset_with_low(vec4 offset, vec2 offset64xyLow) {
  float dy = offset.y;
  dy = clamp(dy, -1.0, 1.0);
  vec3 pixels_per_unit = u_PixelsPerDegree + u_PixelsPerDegree2 * dy;
  vec4 projected = vec4(offset.xyz * pixels_per_unit, offset.w);

  if (offset64xyLow.x != 0.0) {
    projected.x += offset64xyLow.x * pixels_per_unit.x;
  }
  if (offset64xyLow.y != 0.0) {
    projected.y += offset64xyLow.y * pixels_per_unit.y;
  }

  return projected;
}

vec3 project_normal(vec3 normal) {
  vec4 normal_modelspace = u_ModelMatrix * vec4(normal, 0.0);
  return normalize(normal_modelspace.xyz * u_PixelsPerMeter);
}

vec3 project_offset_normal(vec3 vector) {
  if (
    u_CoordinateSystem < COORDINATE_SYSTEM_LNGLAT + 0.01 &&
      u_CoordinateSystem > COORDINATE_SYSTEM_LNGLAT - 0.01 ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // normals generated by the polygon tesselator are in lnglat offsets instead of meters
    return normalize(vector * u_PixelsPerDegree);
  }
  return project_normal(vector);
}

vec4 project_position(vec4 position, vec2 position64xyLow) {
  // 检查是否使用了图层相对坐标转换
  bool usingRelativeCoords = abs(u_RelativeOrigin.x) > 0.0001 || abs(u_RelativeOrigin.y) > 0.0001;

  if (usingRelativeCoords) {
    // 相对坐标系的特殊处理：CPU侧已确保ViewportCenter=RelativeOrigin
    // 在高缩放级别时直接使用相对坐标，避免精度问题

    if (u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
      // 高缩放级别：直接使用相对坐标作为偏移
      // 由于ViewportCenter已被设置为RelativeOrigin，可以直接使用position
      float X = position.x;
      float Y = position.y;
      return project_offset_with_low(vec4(X, Y, position.z, position.w), position64xyLow);
    } else {
      // 低缩放级别：转换为绝对坐标后使用墨卡托投影
      vec2 absolutePos = position.xy + u_RelativeOrigin.xy;
      return vec4(
        project_mercator(absolutePos) * WORLD_SCALE * u_ZoomScale,
        project_scale(position.z),
        position.w
      );
    }
  }

  // 处理普通坐标系（非相对坐标）
  vec4 absolutePosition = position;
  vec2 absolutePosition64xyLow = position64xyLow;

  if (u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
    // 在偏移坐标系下
    vec2 center = u_ViewportCenter;
    float X = absolutePosition.x - center.x;
    float Y = absolutePosition.y - center.y;
    return project_offset_with_low(
      vec4(X, Y, absolutePosition.z, absolutePosition.w),
      absolutePosition64xyLow
    );
  }
  if (
    u_CoordinateSystem < COORDINATE_SYSTEM_LNGLAT + 0.01 &&
    u_CoordinateSystem > COORDINATE_SYSTEM_LNGLAT - 0.01
  ) {
    // 在经纬度坐标系下使用墨卡托投影
    return vec4(
      project_mercator(absolutePosition.xy) * WORLD_SCALE * u_ZoomScale,
      project_scale(absolutePosition.z),
      absolutePosition.w
    );
  }

  return absolutePosition;
}

vec4 project_position(vec4 position) {
  return project_position(position, ZERO_64_XY_LOW);
}

vec2 project_pixel_size_to_clipspace(vec2 pixels) {
  vec2 offset = pixels / u_ViewportSize * u_DevicePixelRatio * 2.0;
  return offset * u_FocalDistance;
}

// 适配纹理贴图的等像素大小
float project_pixel_texture(float pixel) {
  // mapbox zoom > 12
  if (u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
    return pixel * pow(0.5, u_Zoom) * u_FocalDistance;
  }

  return pixel * 2.0 * u_FocalDistance;
}

// 在不论什么底图下需要统一处理的时候使用
float project_float_pixel(float pixel) {
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // mapbox 坐标系下，为了和 Web 墨卡托坐标系统一，zoom 默认减1
    return pixel * pow(2.0, 19.0 - u_Zoom) * u_FocalDistance;
  }

  return pixel * u_FocalDistance;
}

// Project meter into the unit of pixel which used in the camera world space
float project_float_meter(float meter) {
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // Since the zoom level uniform is updated by mapservice and it's alread been subtracted by 1
    // Not sure if we are supposed to do that again
    return meter;
  } else {
    return project_float_pixel(meter);
  }

  // TODO: change the following code to make adaptations for amap
  // return u_FocalDistance * TILE_SIZE * pow(2.0, u_Zoom) * meter / EARTH_CIRCUMFERENCE;

}

float project_pixel(float pixel) {
  return pixel * u_FocalDistance;
}

vec2 project_pixel(vec2 pixel) {
  return pixel * -1.0 * u_FocalDistance;
}

vec3 project_pixel(vec3 pixel) {
  return pixel * -1.0 * u_FocalDistance;
}

vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_METER_OFFSET ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // Needs to be divided with project_uCommonUnitsPerMeter
    position.w *= u_PixelsPerMeter.z;
  }

  return viewProjectionMatrix * position + center;
}

// Projects from common space coordinates to clip space
vec4 project_common_position_to_clipspace(vec4 position) {
  return project_common_position_to_clipspace(
    position,
    u_ViewProjectionMatrix,
    u_ViewportCenterProjection
  );
}

vec4 unproject_clipspace_to_position(vec4 clipspacePos, mat4 u_InverseViewProjectionMatrix) {
  vec4 pos = u_InverseViewProjectionMatrix * (clipspacePos - u_ViewportCenterProjection);

  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_METER_OFFSET ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // Needs to be divided with project_uCommonUnitsPerMeter
    pos.w = pos.w / u_PixelsPerMeter.z;
  }
  return pos;
}

bool isEqual(float a, float b) {
  return a < b + 0.001 && a > b - 0.001;
}
`,SE=`vec2 rotate_matrix(vec2 v, float a) {
  float b = a / 180.0 * 3.1415926535897932384626433832795;
  float s = sin(b);
  float c = cos(b);
  mat2 m = mat2(c, s, -s, c);
  return m * v;
}
`,Ll=`layout(std140) uniform SceneUniforms {
  mat4 u_ViewMatrix;
  mat4 u_ProjectionMatrix;
  mat4 u_ViewProjectionMatrix;
  mat4 u_ModelMatrix;
  vec4 u_ViewportCenterProjection;
  vec3 u_PixelsPerDegree;
  float u_Zoom;
  vec3 u_PixelsPerDegree2;
  float u_ZoomScale;
  vec3 u_PixelsPerMeter;
  float u_CoordinateSystem;
  vec3 u_CameraPosition;
  float u_DevicePixelRatio;
  vec2 u_ViewportCenter;
  vec2 u_ViewportSize;
  float u_FocalDistance;
  vec2 u_RelativeOrigin;
  float u_Reserved3;
};
`,RE=`/**
 * 2D signed distance field functions
 * @see http://www.iquilezles.org/www/articles/distfunctions2d/distfunctions2d.htm
 */

float ndot(vec2 a, vec2 b) {
  return a.x * b.x - a.y * b.y;
}

float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

float sdEquilateralTriangle(vec2 p) {
  float k = sqrt(3.0);
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, vec2(0))) + min(max(d.x, d.y), 0.0);
}

float sdPentagon(vec2 p, float r) {
  vec3 k = vec3(0.809016994, 0.587785252, 0.726542528);
  p.x = abs(p.x);
  p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
  p -= 2.0 * min(dot(vec2(k.x, k.y), p), 0.0) * vec2(k.x, k.y);
  p -= vec2(clamp(p.x, -r * k.z, r * k.z), r);
  return length(p) * sign(p.y);
}

float sdHexagon(vec2 p, float r) {
  vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float sdOctogon(vec2 p, float r) {
  vec3 k = vec3(-0.9238795325, 0.3826834323, 0.4142135623);
  p = abs(p);
  p -= 2.0 * min(dot(vec2(k.x, k.y), p), 0.0) * vec2(k.x, k.y);
  p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float sdHexagram(vec2 p, float r) {
  vec4 k = vec4(-0.5, 0.8660254038, 0.5773502692, 1.7320508076);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= 2.0 * min(dot(k.yx, p), 0.0) * k.yx;
  p -= vec2(clamp(p.x, r * k.z, r * k.w), r);
  return length(p) * sign(p.y);
}

float sdRhombus(vec2 p, vec2 b) {
  vec2 q = abs(p);
  float h = clamp((-2.0 * ndot(q, b) + ndot(b, b)) / dot(b, b), -1.0, 1.0);
  float d = length(q - 0.5 * b * vec2(1.0 - h, 1.0 + h));
  return d * sign(q.x * b.y + q.y * b.x - b.x * b.y);
}

float sdVesica(vec2 p, float r, float d) {
  p = abs(p);
  float b = sqrt(r * r - d * d); // can delay this sqrt
  return (p.y - b) * d > p.x * b
    ? length(p - vec2(0.0, b))
    : length(p - vec2(-d, 0.0)) - r;
}
`,wl=/precision\s+(high|low|medium)p\s+float/,Ul=`#ifdef GL_FRAGMENT_PRECISION_HIGH
 precision highp float;
 #else
 precision mediump float;
#endif
`,CE=/#pragma include (["^+"]?["[a-zA-Z_0-9](.*)"]*?)/g,xE=/void\s+main\s*\([^)]*\)\s*\{\n?/;class bE{constructor(){m(this,"moduleCache",{}),m(this,"rawContentCache",{})}registerBuiltinModules(){this.destroy(),this.registerModule("common",{vs:Fl,fs:Fl}),this.registerModule("decode",{vs:mE,fs:""}),this.registerModule("scene_uniforms",{vs:Ll,fs:Ll}),this.registerModule("picking_uniforms",{vs:Bl,fs:Bl}),this.registerModule("projection",{vs:Dl,fs:Dl}),this.registerModule("project",{vs:TE,fs:""}),this.registerModule("sdf_2d",{vs:"",fs:RE}),this.registerModule("lighting",{vs:EE,fs:""}),this.registerModule("light",{vs:gE,fs:""}),this.registerModule("picking",{vs:AE,fs:yE}),this.registerModule("rotation_2d",{vs:SE,fs:""})}registerModule(e,n){n.vs=n.vs.replace(/\r\n/g,`
`),n.fs=n.fs.replace(/\r\n/g,`
`);const{vs:r,fs:i,uniforms:o,defines:s,inject:a}=n,{content:u,uniforms:l}=os(r),{content:f,uniforms:c}=os(i);this.rawContentCache[e]={fs:f,defines:s,inject:a,uniforms:W(W(W({},l),c),o),vs:u}}getModule(e){let n=this.rawContentCache[e].vs,r=this.rawContentCache[e].fs;const{defines:i={},inject:o={}}=this.rawContentCache[e];let s={};o["vs:#decl"]&&(n=o["vs:#decl"]+n,s=os(o["vs:#decl"]).uniforms),o["vs:#main-start"]&&(n=n.replace(xE,_=>_+o["vs:#main-start"])),o["fs:#decl"]&&(r=o["fs:#decl"]+r),n=IE(i)+n;const{content:u,includeList:l}=this.processModule(n,[],"vs"),{content:f,includeList:c}=this.processModule(r,[],"fs"),h=vE(l.concat(c).concat(e)).reduce((_,g)=>W(W({},_),this.rawContentCache[g].uniforms),W({},s)),d=(wl.test(f)?"":Ul)+u,p=(wl.test(f)?"":Ul)+f;return this.moduleCache[e]={vs:d.trim(),fs:p.trim(),uniforms:h},this.moduleCache[e]}destroy(){this.moduleCache={},this.rawContentCache={}}processModule(e,n,r){return{content:e.replace(CE,(o,s)=>{const u=s.split(" ")[0].replace(/"/g,"");if(n.indexOf(u)>-1)return"";const l=this.rawContentCache[u][r];n.push(u);const{content:f}=this.processModule(l,n,r);return f}),includeList:n}}}function IE(t){return Object.keys(t).reduce((n,r)=>n+`#define ${r.toUpperCase()} ${t[r]}
`,`
`)}class La{constructor(){m(this,"shaderModuleService",void 0),m(this,"rendererService",void 0),m(this,"cameraService",void 0),m(this,"mapService",void 0),m(this,"interactionService",void 0),m(this,"layerService",void 0),m(this,"config",void 0)}getName(){return""}getType(){return ri.Normal}init(e,n){this.config=n,this.rendererService=e.getContainer().rendererService,this.cameraService=e.getContainer().cameraService,this.mapService=e.getContainer().mapService,this.interactionService=e.getContainer().interactionService,this.layerService=e.getContainer().layerService,this.shaderModuleService=e.getContainer().shaderModuleService}render(e){}}class OE extends La{getName(){return"clear"}init(e,n){super.init(e,n)}render(){this.rendererService.clear({color:[0,0,0,0],depth:1,framebuffer:null})}}class ME{constructor(e){m(this,"passes",[]),m(this,"layer",void 0),m(this,"renderFlag",void 0),m(this,"width",0),m(this,"height",0),this.postProcessor=e}setLayer(e){this.layer=e}setRenderFlag(e){this.renderFlag=e}getRenderFlag(){return this.renderFlag}getPostProcessor(){return this.postProcessor}render(){var e=this;return Y(function*(){for(const n of e.passes)yield n.render(e.layer);yield e.postProcessor.render(e.layer)})()}resize(e,n){(this.width!==e||this.height!==n)&&(this.postProcessor.resize(e,n),this.width=e,this.height=n)}add(e,n){e.getType()===ri.PostProcessing?this.postProcessor.add(e,this.layer,n):(e.init(this.layer,n),this.passes.push(e))}insert(e,n,r){e.init(this.layer,n),this.passes.splice(r,0,e)}destroy(){this.passes.length=0}}class PE extends La{constructor(...e){var n;super(...e),n=this,m(this,"pickingFBO",void 0),m(this,"layer",void 0),m(this,"width",0),m(this,"height",0),m(this,"alreadyInRendering",!1),m(this,"pickFromPickingFBO",({x:r,y:i,lngLat:o,type:s})=>{if(!this.layer.isVisible()||!this.layer.needPick(s))return;const{getViewportSize:a,readPixelsAsync:u,useFramebuffer:l}=this.rendererService,{width:f,height:c}=a(),{enableHighlight:h,enableSelect:d}=this.layer.getLayerConfig(),p=r*oe.DPR,_=i*oe.DPR;if(p>f||p<0||_>c||_<0)return;let g;l(this.pickingFBO,Y(function*(){var A;if(g=yield u({x:Math.round(p),y:Math.round(c-(i+1)*oe.DPR),width:1,height:1,data:new Uint8Array(4),framebuffer:n.pickingFBO}),g[0]!==0||g[1]!==0||g[2]!==0){const T=yn(g),x=n.layer.getSource().getFeatureById(T),P={x:r,y:i,type:s,lngLat:o,featureId:T,feature:x};x&&(n.layer.setCurrentPickId(T),n.triggerHoverOnLayer(P))}else{const T={x:r,y:i,lngLat:o,type:n.layer.getCurrentPickId()===null?"un"+s:"mouseout",featureId:null,feature:null};n.triggerHoverOnLayer(W(W({},T),{},{type:"unpick"})),n.triggerHoverOnLayer(T),n.layer.setCurrentPickId(null)}h&&n.highlightPickedFeature(g),d&&s==="click"&&((A=g)===null||A===void 0?void 0:A.toString())!==[0,0,0,0].toString()&&n.selectFeature(g)}))})}getType(){return ri.Normal}getName(){return"pixelPicking"}init(e,n){super.init(e,n),this.layer=e;const{createTexture2D:r,createFramebuffer:i,getViewportSize:o}=this.rendererService,{width:s,height:a}=o(),u=r({width:s,height:a,wrapS:y.CLAMP_TO_EDGE,wrapT:y.CLAMP_TO_EDGE,label:"Picking Texture"});this.pickingFBO=i({color:u}),this.interactionService.on($e.Hover,this.pickFromPickingFBO),this.interactionService.on($e.Select,this.selectFeatureHandle.bind(this)),this.interactionService.on($e.Active,this.highlightFeatureHandle.bind(this))}render(e){if(this.alreadyInRendering)return;const{getViewportSize:n,useFramebuffer:r,clear:i}=this.rendererService,{width:o,height:s}=n();this.alreadyInRendering=!0,(this.width!==o||this.height!==s)&&(this.pickingFBO.resize({width:o,height:s}),this.width=o,this.height=s),r(this.pickingFBO,()=>{i({framebuffer:this.pickingFBO,color:[0,0,0,0],stencil:0,depth:1});const a=this.layer.multiPassRenderer.getRenderFlag();this.layer.multiPassRenderer.setRenderFlag(!1),e.hooks.beforePickingEncode.call(),e.render(),e.hooks.afterPickingEncode.call(),this.layer.multiPassRenderer.setRenderFlag(a),this.alreadyInRendering=!1})}triggerHoverOnLayer(e){this.layer.emit(e.type,e)}highlightPickedFeature(e){const[n,r,i]=e;this.layer.hooks.beforeHighlight.call([n,r,i]),this.layerService.renderLayers()}selectFeature(e){const[n,r,i]=e;this.layer.hooks.beforeSelect.call([n,r,i]),this.layerService.renderLayers()}selectFeatureHandle({featureId:e}){const n=qn(e);this.selectFeature(new Uint8Array(n))}highlightFeatureHandle({featureId:e}){const n=qn(e);this.highlightPickedFeature(new Uint8Array(n))}}class NE{constructor(e){m(this,"passes",[]),m(this,"readFBO",void 0),m(this,"writeFBO",void 0),this.rendererService=e,this.init()}getReadFBO(){return this.readFBO}getWriteFBO(){return this.writeFBO}getCurrentFBOTex(){const{getViewportSize:e,createTexture2D:n}=this.rendererService,{width:r,height:i}=e();return n({x:0,y:0,width:r,height:i,copy:!0})}getReadFBOTex(){var e=this;const{useFramebuffer:n}=this.rendererService;return new Promise(r=>{n(this.readFBO,Y(function*(){r(e.getCurrentFBOTex())}))})}renderBloomPass(e,n){var r=this;return Y(function*(){const i=yield r.getReadFBOTex();let o=0;for(;o<4;)yield n.render(e,i),r.swap(),o++})()}render(e){var n=this;return Y(function*(){for(let r=0;r<n.passes.length;r++){const i=n.passes[r];i.setRenderToScreen(n.isLastEnabledPass(r)),i.getName()==="bloom"?yield n.renderBloomPass(e,i):(yield i.render(e),r!==n.passes.length-1&&n.swap())}})()}resize(e,n){this.readFBO.resize({width:e,height:n}),this.writeFBO.resize({width:e,height:n})}add(e,n,r){e.init(n,r),this.passes.push(e)}insert(e,n,r,i){e.init(r,i),this.passes.splice(n,0,e)}getPostProcessingPassByName(e){return this.passes.find(n=>n.getName()===e)}init(){const{createFramebuffer:e,createTexture2D:n}=this.rendererService;this.readFBO=e({color:n({width:1,height:1,wrapS:y.CLAMP_TO_EDGE,wrapT:y.CLAMP_TO_EDGE,usage:Kr.RENDER_TARGET})}),this.writeFBO=e({color:n({width:1,height:1,wrapS:y.CLAMP_TO_EDGE,wrapT:y.CLAMP_TO_EDGE,usage:Kr.RENDER_TARGET})})}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].isEnabled())return!1;return!0}swap(){const e=this.readFBO;this.readFBO=this.writeFBO,this.writeFBO=e}}class FE extends La{getType(){return ri.Normal}getName(){return"render"}init(e,n){super.init(e,n)}render(e){const{useFramebuffer:n,clear:r}=this.rendererService,i=e.multiPassRenderer.getPostProcessor().getReadFBO();n(i,()=>{r({color:[0,0,0,0],depth:1,stencil:0,framebuffer:i}),e.multiPassRenderer.setRenderFlag(!1),e.models.forEach(o=>{o.draw({uniforms:e.layerModel.getUninforms()})}),e.multiPassRenderer.setRenderFlag(!0)})}}const BE=`varying vec2 v_UV;

uniform float u_BloomFinal: 0.0;
uniform sampler2D u_Texture;
uniform sampler2D u_Texture2;

uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform float u_radius: 5.0;
uniform float u_intensity: 0.3;
uniform float u_baseRadio: 0.5;

// https://github.com/Jam3/glsl-fast-gaussian-blur/blob/master/9.glsl
vec4 blur9(sampler2D image, vec2 uv, vec2 resolution, vec2 direction) {
  vec4 color = vec4(0.0);
  vec2 off1 = vec2(1.3846153846) * direction;
  vec2 off2 = vec2(3.2307692308) * direction;
  color += texture2D(image, uv) * 0.2270270270;
  color += texture2D(image, uv + (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv - (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv + (off2 / resolution)) * 0.0702702703;
  color += texture2D(image, uv - (off2 / resolution)) * 0.0702702703;
  return color;
}

float luminance(vec4 color) {
  return  0.2125 * color.r + 0.7154 * color.g + 0.0721 * color.b;
}

void main() {
  // vec4 baseColor = texture2D(u_Texture, v_UV);

  float r = sqrt(u_radius);

  vec4 c1 = blur9(u_Texture, v_UV, u_ViewportSize, vec2(u_radius, 0.0));
  // c1 *= luminance(c1);
  vec4 c2 = blur9(u_Texture, v_UV, u_ViewportSize, vec2(0.0, u_radius));
  // c2 *= luminance(c2);
  vec4 c3 = blur9(u_Texture, v_UV, u_ViewportSize, vec2(r, r));
  // c3 *= luminance(c3);
  vec4 c4 = blur9(u_Texture, v_UV, u_ViewportSize, vec2(r, -r));
  // c4 *= luminance(c4);
  vec4 inbloomColor = (c1 + c2 + c3 + c4) * 0.25;

  // float lum = luminance(inbloomColor);
  // inbloomColor.rgb *= lum;

  if(u_BloomFinal > 0.0) {
    vec4 baseColor = texture2D(u_Texture2, v_UV);
    float baselum = luminance(baseColor);
    gl_FragColor = mix(inbloomColor, baseColor, u_baseRadio);
    if(baselum <= 0.2) {
      gl_FragColor = inbloomColor * u_intensity;
    }
  } else {
    gl_FragColor = inbloomColor;
  }
}`,DE=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`,{isNil:ls}=Le;class LE extends Kt{setupShaders(){this.shaderModuleService.registerModule("blur-pass",{vs:DE,fs:BE});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("blur-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}convertOptionsToUniforms(e){const n={};return ls(e.bloomRadius)||(n.u_radius=e.bloomRadius),ls(e.bloomIntensity)||(n.u_intensity=e.bloomIntensity),ls(e.bloomBaseRadio)||(n.u_baseRadio=e.bloomBaseRadio),n}}const wE=`varying vec2 v_UV;

uniform sampler2D u_Texture;

uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform vec2 u_BlurDir: [1.0, 0.0];

// https://github.com/Jam3/glsl-fast-gaussian-blur/blob/master/9.glsl
vec4 blur9(sampler2D image, vec2 uv, vec2 resolution, vec2 direction) {
  vec4 color = vec4(0.0);
  vec2 off1 = vec2(1.3846153846) * direction;
  vec2 off2 = vec2(3.2307692308) * direction;
  color += texture2D(image, uv) * 0.2270270270;
  color += texture2D(image, uv + (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv - (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv + (off2 / resolution)) * 0.0702702703;
  color += texture2D(image, uv - (off2 / resolution)) * 0.0702702703;
  return color;
}

void main() {
  gl_FragColor = blur9(u_Texture, v_UV, u_ViewportSize, u_BlurDir);
}`,UE=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`,{isNil:kE}=Le;class zE extends Kt{setupShaders(){this.shaderModuleService.registerModule("blur-pass",{vs:UE,fs:wE});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("blur-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}convertOptionsToUniforms(e){const n={};return kE(e.blurRadius)||(n.u_BlurDir=[e.blurRadius,0]),n}}const VE=`varying vec2 v_UV;

uniform sampler2D u_Texture;

uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform vec2 u_BlurDir: [1.0, 0.0];

// https://github.com/Jam3/glsl-fast-gaussian-blur/blob/master/9.glsl
vec4 blur9(sampler2D image, vec2 uv, vec2 resolution, vec2 direction) {
  vec4 color = vec4(0.0);
  vec2 off1 = vec2(1.3846153846) * direction;
  vec2 off2 = vec2(3.2307692308) * direction;
  color += texture2D(image, uv) * 0.2270270270;
  color += texture2D(image, uv + (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv - (off1 / resolution)) * 0.3162162162;
  color += texture2D(image, uv + (off2 / resolution)) * 0.0702702703;
  color += texture2D(image, uv - (off2 / resolution)) * 0.0702702703;
  return color;
}

void main() {
  gl_FragColor = blur9(u_Texture, v_UV, u_ViewportSize, u_BlurDir);
}`,HE=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`,{isNil:XE}=Le;class WE extends Kt{setupShaders(){this.shaderModuleService.registerModule("blur-pass",{vs:HE,fs:VE});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("blur-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}convertOptionsToUniforms(e){const n={};return XE(e.blurRadius)||(n.u_BlurDir=[0,e.blurRadius]),n}}const jE=`varying vec2 v_UV;

uniform sampler2D u_Texture;
uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform vec2 u_Center : [0.5, 0.5];
uniform float u_Angle : 0;
uniform float u_Size : 8;

#pragma include "common"

float scale = PI / u_Size;

float pattern(float u_Angle, vec2 texSize, vec2 texCoord) {
  float s = sin(u_Angle), c = cos(u_Angle);
  vec2 tex = texCoord * texSize - u_Center * texSize;
  vec2 point = vec2(
    c * tex.x - s * tex.y,
    s * tex.x + c * tex.y
  ) * scale;
  return (sin(point.x) * sin(point.y)) * 4.0;
}

// https://github.com/evanw/glfx.js/blob/master/src/filters/fun/colorhalftone.js
vec4 colorHalftone_filterColor(vec4 color, vec2 texSize, vec2 texCoord) {
  vec3 cmy = 1.0 - color.rgb;
  float k = min(cmy.x, min(cmy.y, cmy.z));
  cmy = (cmy - k) / (1.0 - k);
  cmy = clamp(
    cmy * 10.0 - 3.0 + vec3(
      pattern(u_Angle + 0.26179, texSize, texCoord),
      pattern(u_Angle + 1.30899, texSize, texCoord),
      pattern(u_Angle, texSize, texCoord)
    ),
    0.0,
    1.0
  );
  k = clamp(k * 10.0 - 5.0 + pattern(u_Angle + 0.78539, texSize, texCoord), 0.0, 1.0);
  return vec4(1.0 - cmy - k, color.a);
}

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
  gl_FragColor = colorHalftone_filterColor(gl_FragColor, u_ViewportSize, v_UV);
}`,$E=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`;class YE extends Kt{setupShaders(){this.shaderModuleService.registerModule("colorhalftone-pass",{vs:$E,fs:jE});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("colorhalftone-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}}const ZE=`varying vec2 v_UV;

uniform sampler2D u_Texture;

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
}
`,GE=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`;class KE extends Kt{setupShaders(){return this.shaderModuleService.registerModule("copy-pass",{vs:GE,fs:ZE}),this.shaderModuleService.getModule("copy-pass")}}const qE=`varying vec2 v_UV;

uniform sampler2D u_Texture;
uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform vec2 u_Center : [0.5, 0.5];
uniform float u_Scale : 10;

// https://github.com/evanw/glfx.js/blob/master/src/filters/fun/hexagonalpixelate.js
vec4 hexagonalPixelate_sampleColor(sampler2D texture, vec2 texSize, vec2 texCoord) {
  vec2 tex = (texCoord * texSize - u_Center * texSize) / u_Scale;
  tex.y /= 0.866025404;
  tex.x -= tex.y * 0.5;
  vec2 a;
  if (tex.x + tex.y - floor(tex.x) - floor(tex.y) < 1.0) {
    a = vec2(floor(tex.x), floor(tex.y));
  }
  else a = vec2(ceil(tex.x), ceil(tex.y));
  vec2 b = vec2(ceil(tex.x), floor(tex.y));
  vec2 c = vec2(floor(tex.x), ceil(tex.y));
  vec3 TEX = vec3(tex.x, tex.y, 1.0 - tex.x - tex.y);
  vec3 A = vec3(a.x, a.y, 1.0 - a.x - a.y);
  vec3 B = vec3(b.x, b.y, 1.0 - b.x - b.y);
  vec3 C = vec3(c.x, c.y, 1.0 - c.x - c.y);
  float alen = length(TEX - A);
  float blen = length(TEX - B);
  float clen = length(TEX - C);
  vec2 choice;
  if (alen < blen) {
    if (alen < clen) choice = a;
    else choice = c;
  } else {
    if (blen < clen) choice = b;
    else choice = c;
  }
  choice.x += choice.y * 0.5;
  choice.y *= 0.866025404;
  choice *= u_Scale / texSize;
  return texture2D(texture, choice + u_Center);
}

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
  gl_FragColor = hexagonalPixelate_sampleColor(u_Texture, u_ViewportSize, v_UV);
}`,QE=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`;class JE extends Kt{setupShaders(){this.shaderModuleService.registerModule("hexagonalpixelate-pass",{vs:QE,fs:qE});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("hexagonalpixelate-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}}const e1=`varying vec2 v_UV;

uniform sampler2D u_Texture;
uniform vec2 u_ViewportSize: [1.0, 1.0];
uniform float u_Strength : 0.6;

vec4 ink_sampleColor(sampler2D texture, vec2 texSize, vec2 texCoord) {
  vec2 dx = vec2(1.0 / texSize.x, 0.0);
  vec2 dy = vec2(0.0, 1.0 / texSize.y);
  vec4 color = texture2D(texture, texCoord);
  float bigTotal = 0.0;
  float smallTotal = 0.0;
  vec3 bigAverage = vec3(0.0);
  vec3 smallAverage = vec3(0.0);
  for (float x = -2.0; x <= 2.0; x += 1.0) {
    for (float y = -2.0; y <= 2.0; y += 1.0) {
      vec3 sample = texture2D(texture, texCoord + dx * x + dy * y).rgb;
      bigAverage += sample;
      bigTotal += 1.0;
      if (abs(x) + abs(y) < 2.0) {
        smallAverage += sample;
        smallTotal += 1.0;
      }
    }
  }
  vec3 edge = max(vec3(0.0), bigAverage / bigTotal - smallAverage / smallTotal);
  float power = u_Strength * u_Strength * u_Strength * u_Strength * u_Strength;
  return vec4(color.rgb - dot(edge, edge) * power * 100000.0, color.a);
}

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
  gl_FragColor = ink_sampleColor(u_Texture, u_ViewportSize, v_UV);
}`,t1=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`;class n1 extends Kt{setupShaders(){this.shaderModuleService.registerModule("ink-pass",{vs:t1,fs:e1});const{vs:e,fs:n,uniforms:r}=this.shaderModuleService.getModule("ink-pass"),{width:i,height:o}=this.rendererService.getViewportSize();return{vs:e,fs:n,uniforms:W(W({},r),{},{u_ViewportSize:[i,o]})}}}const r1=`varying vec2 v_UV;

uniform sampler2D u_Texture;
uniform float u_Amount : 0.5;

float rand(vec2 co) {
  return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
}

// https://github.com/evanw/glfx.js/blob/master/src/filters/adjust/noise.js
vec4 noise_filterColor(vec4 color, vec2 texCoord) {
  float diff = (rand(texCoord) - 0.5) * u_Amount;
  color.r += diff;
  color.g += diff;
  color.b += diff;
  return color;
}

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
  gl_FragColor = noise_filterColor(gl_FragColor, v_UV);
}`,i1=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`;class o1 extends Kt{setupShaders(){return this.shaderModuleService.registerModule("noise-pass",{vs:i1,fs:r1}),this.shaderModuleService.getModule("noise-pass")}}const s1=`attribute vec2 a_Position;

varying vec2 v_UV;

void main() {
  v_UV = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0.0, 1.0);
}
`,a1=`varying vec2 v_UV;

uniform sampler2D u_Texture;

uniform float u_Amount : 0.5;

// https://github.com/evanw/glfx.js/blob/master/src/filters/adjust/sepia.js
vec4 sepia_filterColor(vec4 color) {
  float r = color.r;
  float g = color.g;
  float b = color.b;
  color.r =
    min(1.0, (r * (1.0 - (0.607 * u_Amount))) + (g * (0.769 * u_Amount)) + (b * (0.189 * u_Amount)));
  color.g = min(1.0, (r * 0.349 * u_Amount) + (g * (1.0 - (0.314 * u_Amount))) + (b * 0.168 * u_Amount));
  color.b = min(1.0, (r * 0.272 * u_Amount) + (g * 0.534 * u_Amount) + (b * (1.0 - (0.869 * u_Amount))));
  return color;
}

void main() {
  gl_FragColor = vec4(texture2D(u_Texture, v_UV));
  gl_FragColor = sepia_filterColor(gl_FragColor);
}`;class u1 extends Kt{setupShaders(){return this.shaderModuleService.registerModule("sepia-pass",{vs:s1,fs:a1}),this.shaderModuleService.getModule("sepia-pass")}}const qh=new Ym;let l1=0;function c1(){const t=new bE,e=new qm,n=new Um,r=new Km(n),i=new Sm,o=new Cm,s=new Vm,a=new Hm,u=new zm,l={id:`${l1++}`,globalConfigService:qh,shaderModuleService:t,debugService:e,cameraService:n,coordinateSystemService:r,fontService:i,iconService:o,markerService:s,popupService:a,controlService:u,customRenderService:{}},f=new aE(l);l.layerService=f;const c=new _E(l);l.sceneService=c;const h=new tE(l);l.interactionService=h;const d=new oE(l);l.pickingService=d;const p={clear:new OE,pixelPicking:new PE,render:new FE};l.normalPassFactory=g=>p[g];const _={copy:new KE,bloom:new LE,blurH:new zE,blurV:new WE,noise:new o1,sepia:new u1,colorHalftone:new YE,hexagonalPixelate:new JE,ink:new n1};return l.postProcessingPass=_,l.postProcessingPassFactory=g=>_[g],l}function Vr(t){const e=W({},t);return e.postProcessor=new NE(e.rendererService),e.multiPassRenderer=new ME(e.postProcessor),e.styleAttributeService=new pE(e.rendererService),e}const yi=["loaded","fontloaded","maploaded","resize","destroy","dragstart","dragging","dragend","dragcancel"];let Ye=(function(t){return t.IMAGE="image",t.CUSTOMIMAGE="customImage",t.ARRAYBUFFER="arraybuffer",t.RGB="rgb",t.TERRAINRGB="terrainRGB",t.CUSTOMRGB="customRGB",t.CUSTOMARRAYBUFFER="customArrayBuffer",t.CUSTOMTERRAINRGB="customTerrainRGB",t})({});var Qh=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),f1=(t,e,n,r)=>Qh(void 0,null,function*(){return new Promise((i,o)=>{e({x:t.x,y:t.y,z:t.z},(s,a)=>{if(s||a.length===0){o(s);return}a&&$s([{data:a,bands:[0]}],n,r,(u,l)=>{u?o(u):l&&i(l)})})})}),h1=(t,e)=>Qh(void 0,null,function*(){return new Promise((n,r)=>{e({x:t.x,y:t.y,z:t.z},(i,o)=>{if(i||!o){r(i);return}o instanceof ArrayBuffer?e_(o,(s,a)=>{s&&r(s),n(a)}):o instanceof HTMLImageElement?n(o):r(i)})})});function d1(t,e){return Array.isArray(t)?typeof t[0]=="string"?t.map(n=>jn(n,e)):t.map(n=>({url:jn(n.url,e),bands:n.bands||[0]})):jn(t,e)}function p1(t){return typeof t=="string"?[{url:t,bands:[0]}]:typeof t[0]=="string"?t.map(e=>({url:e,bands:[0]})):t}function kl(t,e){t.xhrCancel=()=>{e.map(n=>{n.abort()})}}var _1=Object.defineProperty,v1=Object.defineProperties,g1=Object.getOwnPropertyDescriptors,zl=Object.getOwnPropertySymbols,m1=Object.prototype.hasOwnProperty,E1=Object.prototype.propertyIsEnumerable,Vl=(t,e,n)=>e in t?_1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Hl=(t,e)=>{for(var n in e||(e={}))m1.call(e,n)&&Vl(t,n,e[n]);if(zl)for(var n of zl(e))E1.call(e,n)&&Vl(t,n,e[n]);return t},Xl=(t,e)=>v1(t,g1(e)),Ks=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),y1=(t,e,n,r,i)=>Ks(void 0,null,function*(){const o=p1(e.url);if(o.length>1){const{rasterFiles:s,xhrList:a,errList:u}=yield A1(o,e);if(kl(t,a),u.length>0){n(u,null);return}$s(s,r,i,n)}else{const s=ya(e,(a,u)=>{if(a)n(a);else if(u){const l=[{data:u,bands:o[0].bands}];$s(l,r,i,n)}});kl(t,[s])}});function A1(t,e){return Ks(this,null,function*(){const n=t.map(a=>Ks(this,null,function*(){const u=Xl(Hl({},e),{url:a.url}),{err:l,data:f,xhr:c}=yield qp(Xl(Hl({},u),{type:"arrayBuffer"}));return{err:l,data:f,xhr:c,bands:a.bands}})),r=yield Promise.all(n),i=[],o=[],s=[];for(const a of r)a.err&&(Array.isArray(a.err)?s.push(...a.err):s.push(a.err)),o.push(a.xhr),i.push({data:a.data,bands:a.bands});return{rasterFiles:i,xhrList:o,errList:s}})}var T1=Object.defineProperty,S1=Object.defineProperties,R1=Object.getOwnPropertyDescriptors,Wl=Object.getOwnPropertySymbols,C1=Object.prototype.hasOwnProperty,x1=Object.prototype.propertyIsEnumerable,jl=(t,e,n)=>e in t?T1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Vi=(t,e)=>{for(var n in e||(e={}))C1.call(e,n)&&jl(t,n,e[n]);if(Wl)for(var n of Wl(e))x1.call(e,n)&&jl(t,n,e[n]);return t},Jh=(t,e)=>S1(t,R1(e)),ed=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),b1=(t,e,n,r)=>ed(void 0,null,function*(){const{format:i=td,operation:o,requestParameters:s={}}=r,a=Jh(Vi({},s),{url:d1(t,e)});return new Promise((u,l)=>{y1(n,a,(f,c)=>{f?l(f):c&&u(c)},i,o)})}),$l=(t,e,n,r)=>ed(void 0,null,function*(){let i;const o=Array.isArray(t)?t[0]:t;return r.wmtsOptions?i=((r==null?void 0:r.getURLFromTemplate)||H0)(o,Vi(Vi({},e),r.wmtsOptions)):i=((r==null?void 0:r.getURLFromTemplate)||jn)(o,e),new Promise((s,a)=>{var u;const l=Bs(Jh(Vi({},r==null?void 0:r.requestParameters),{url:i,type:((u=r==null?void 0:r.requestParameters)==null?void 0:u.type)||"arrayBuffer"}),(f,c)=>{f?a(f):c&&s(c)},r.transformResponse);n.xhrCancel=()=>l.cancel()})}),td=()=>({rasterData:new Uint8Array([0]),width:1,height:1}),I1=Object.defineProperty,O1=Object.defineProperties,M1=Object.getOwnPropertyDescriptors,Yl=Object.getOwnPropertySymbols,P1=Object.prototype.hasOwnProperty,N1=Object.prototype.propertyIsEnumerable,Zl=(t,e,n)=>e in t?I1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Gl=(t,e)=>{for(var n in e||(e={}))P1.call(e,n)&&Zl(t,n,e[n]);if(Yl)for(var n of Yl(e))N1.call(e,n)&&Zl(t,n,e[n]);return t},F1=(t,e)=>O1(t,M1(e)),B1={tileSize:256,minZoom:0,maxZoom:1/0,zoomOffset:0,warp:!0};Ye.ARRAYBUFFER,Ye.RGB;function D1(t){return!!(Array.isArray(t)&&t.length===0||!Array.isArray(t)&&typeof t!="string")}function L1(t,e={}){if(D1(t))throw new Error("tile server url is error");const{extent:n=[1/0,1/0,-1/0,-1/0],coordinates:r}=e;let i=(e==null?void 0:e.dataType)||Ye.IMAGE;i===Ye.RGB&&(i=Ye.ARRAYBUFFER);const o=(u,l)=>{switch(i){case Ye.IMAGE:return $l(t,u,l,e);case Ye.CUSTOMIMAGE:case Ye.CUSTOMTERRAINRGB:return h1(l,e==null?void 0:e.getCustomData);case Ye.ARRAYBUFFER:return b1(t,u,l,e);case Ye.CUSTOMARRAYBUFFER:case Ye.CUSTOMRGB:return f1(l,e==null?void 0:e.getCustomData,(e==null?void 0:e.format)||td,e==null?void 0:e.operation);default:return $l(t,u,l,e)}},s=F1(Gl(Gl({},B1),e),{getTileData:o}),a=ir(r,n);return{data:t,dataArray:[{_id:1,coordinates:a}],tilesetOptions:s,isTile:!0}}var w1=Object.defineProperty,U1=Object.defineProperties,k1=Object.getOwnPropertyDescriptors,uo=Object.getOwnPropertySymbols,nd=Object.prototype.hasOwnProperty,rd=Object.prototype.propertyIsEnumerable,Kl=(t,e,n)=>e in t?w1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,z1=(t,e)=>{for(var n in e||(e={}))nd.call(e,n)&&Kl(t,n,e[n]);if(uo)for(var n of uo(e))rd.call(e,n)&&Kl(t,n,e[n]);return t},V1=(t,e)=>U1(t,k1(e)),H1=(t,e)=>{var n={};for(var r in t)nd.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&uo)for(var r of uo(t))e.indexOf(r)<0&&rd.call(t,r)&&(n[r]=t[r]);return n};function X1(t,e){const n=e,{extent:r=[121.168,30.2828,121.384,30.4219],coordinates:i,width:o,height:s}=n,a=H1(n,["extent","coordinates","width","height"]);t.length<2&&console.warn("RGB解析需要2个波段的数据");const[u,l]=a.bands||[0,1],f=[t[u],t[l]],c=[];for(let p=0;p<f[0].length;p++)c.push((f[1][p]-f[0][p])/(f[1][p]+f[0][p]));const h=ir(i,r);return{_id:1,dataArray:[V1(z1({_id:1,data:c,width:o,height:s},a),{coordinates:h})]}}var W1=Object.defineProperty,j1=Object.defineProperties,$1=Object.getOwnPropertyDescriptors,lo=Object.getOwnPropertySymbols,id=Object.prototype.hasOwnProperty,od=Object.prototype.propertyIsEnumerable,ql=(t,e,n)=>e in t?W1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Y1=(t,e)=>{for(var n in e||(e={}))id.call(e,n)&&ql(t,n,e[n]);if(lo)for(var n of lo(e))od.call(e,n)&&ql(t,n,e[n]);return t},Z1=(t,e)=>j1(t,$1(e)),G1=(t,e)=>{var n={};for(var r in t)id.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&lo)for(var r of lo(t))e.indexOf(r)<0&&od.call(t,r)&&(n[r]=t[r]);return n};function K1(t,e){const n=e,{extent:r,coordinates:i,width:o,height:s}=n,a=G1(n,["extent","coordinates","width","height"]);t.length<3&&console.warn("RGB解析需要三个波段的数据");const[u,l,f]=a.bands||[0,1,2],c=[t[u],t[l],t[f]],h=[],[d,p]=(a==null?void 0:a.countCut)||[2,98],_=(a==null?void 0:a.RMinMax)||$n(c[0],d,p),g=(a==null?void 0:a.GMinMax)||$n(c[1],d,p),A=(a==null?void 0:a.BMinMax)||$n(c[2],d,p);for(let P=0;P<c[0].length;P++)h.push(Math.max(0,c[0][P]-_[0])),h.push(Math.max(0,c[1][P]-g[0])),h.push(Math.max(0,c[2][P]-A[0]));const T=ir(i,r);return{_id:1,dataArray:[Z1(Y1({_id:1,data:h,width:o,height:s,rMinMax:_,gMinMax:g,bMinMax:A},a),{coordinates:T})]}}var q1=Object.defineProperty,Q1=Object.defineProperties,J1=Object.getOwnPropertyDescriptors,co=Object.getOwnPropertySymbols,sd=Object.prototype.hasOwnProperty,ad=Object.prototype.propertyIsEnumerable,Ql=(t,e,n)=>e in t?q1(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,ey=(t,e)=>{for(var n in e||(e={}))sd.call(e,n)&&Ql(t,n,e[n]);if(co)for(var n of co(e))ad.call(e,n)&&Ql(t,n,e[n]);return t},ty=(t,e)=>Q1(t,J1(e)),ny=(t,e)=>{var n={};for(var r in t)sd.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&co)for(var r of co(t))e.indexOf(r)<0&&ad.call(t,r)&&(n[r]=t[r]);return n};function ry(t,e){const n=e,{extent:r,coordinates:i,min:o,max:s,width:a,height:u,format:l,operation:f}=n,c=ny(n,["extent","coordinates","min","max","width","height","format","operation"]);let h;if(l===void 0||Mh(t))h=Array.from(t);else{const _=Array.isArray(t)?t:[t];h=Na(_,l,f)}const d=ir(i,r);return{_id:1,dataArray:[ty(ey({_id:1,data:h,width:a,height:u},c),{min:o,max:s,coordinates:d})]}}var iy=Object.defineProperty,oy=Object.defineProperties,sy=Object.getOwnPropertyDescriptors,Jl=Object.getOwnPropertySymbols,ay=Object.prototype.hasOwnProperty,uy=Object.prototype.propertyIsEnumerable,ec=(t,e,n)=>e in t?iy(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,tc=(t,e)=>{for(var n in e||(e={}))ay.call(e,n)&&ec(t,n,e[n]);if(Jl)for(var n of Jl(e))uy.call(e,n)&&ec(t,n,e[n]);return t},ly=(t,e)=>oy(t,sy(e)),cy=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),fy={tileSize:256,minZoom:0,maxZoom:1/0,zoomOffset:0},hy=t=>cy(void 0,null,function*(){return new Promise(e=>{const[n,r,i,o]=t.bounds,s={layers:{testTile:{features:[{type:"Feature",properties:{key:t.x+"/"+t.y+"/"+t.z,x:(n+i)/2,y:(r+o)/2},geometry:{type:"LineString",coordinates:[[i,o],[i,r],[n,r],[n,r]]}}]}}};e(s)})});function dy(t,e){const n=i=>hy(i),r=ly(tc(tc({},fy),e),{getTileData:n});return{data:t,dataArray:[],tilesetOptions:r,isTile:!0}}function py(t,e){const{callback:n}=e;return n&&(t.dataArray=t.dataArray.filter(n)),t}var _y=Object.defineProperty,vy=Object.defineProperties,gy=Object.getOwnPropertyDescriptors,nc=Object.getOwnPropertySymbols,Ey=Object.prototype.hasOwnProperty,yy=Object.prototype.propertyIsEnumerable,rc=(t,e,n)=>e in t?_y(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,ic=(t,e)=>{for(var n in e||(e={}))Ey.call(e,n)&&rc(t,n,e[n]);if(nc)for(var n of nc(e))yy.call(e,n)&&rc(t,n,e[n]);return t},oc=(t,e)=>vy(t,gy(e)),Ay=6378e3,sc=Math.sqrt(2);function Ty(t,e){const n=t.dataArray,{size:r=10,method:i="sum"}=e,o=r/(2*Math.PI*Ay)*(256<<20)/2,s=n.map(l=>{const[f,c]=At(l.coordinates);return oc(ic({},l),{screenCoords:[f,c]})}),a={};for(const l of s){const[f,c]=l.screenCoords;if(!Number.isFinite(f)||!Number.isFinite(c))continue;const h=Math.floor(f/o),d=Math.floor(c/o),p=`${h}-${d}`;a[p]||(a[p]={count:0,points:[]}),a[p].count+=1,a[p].points.push(l)}const u=Object.entries(a).map(([l,f],c)=>{const[h,d]=l.split("-").map(Number),p={};if(e.field&&i){const A=Eh(f.points,e.field);p[i]=mh[i](A)}const _=(h+.5)*o,g=(d+.5)*o;return oc(ic({},p),{[e.method||"sum"]:p[i],count:f.count,rawData:f.points,coordinates:[_,g],_id:c})});return{yOffset:o/sc,xOffset:o/sc,radius:o,type:"grid",dataArray:u}}var ac=Math.PI/3;function Sy(){let t=1,e=t*2*Math.sin(ac),n=t*1.5,r=s=>s[0],i=s=>s[1];const o=s=>{const a=new Map;for(let u=0;u<s.length;u++){const l=s[u];let f=r(l,u,s),c=i(l,u,s);if(isNaN(f)||isNaN(c))continue;const h=Math.round(c=c/n),d=Math.round(f=f/e-(h&1)/2),p=c-h;if(Math.abs(p)*3>1){const A=f-d,T=d+(f<d?-1:1)/2,x=h+(c<h?-1:1),P=f-T,B=c-x;if(A*A+p*p>P*P+B*B){const D=T+(h&1?1:-1)/2,k=x,z=`${D}-${k}`;let K=a.get(z);K?K.push(l):(K=Object.assign([l],{x:(D+(k&1)/2)*e,y:k*n}),a.set(z,K));continue}}const _=`${d}-${h}`;let g=a.get(_);g?g.push(l):(g=Object.assign([l],{x:(d+(h&1)/2)*e,y:h*n}),a.set(_,g))}return Array.from(a.values())};return o.radius=s=>(t=s,e=t*2*Math.sin(ac),n=t*1.5,o),o.x=s=>(r=s,o),o.y=s=>(i=s,o),o}var Ry=Object.defineProperty,Cy=Object.defineProperties,xy=Object.getOwnPropertyDescriptors,uc=Object.getOwnPropertySymbols,by=Object.prototype.hasOwnProperty,Iy=Object.prototype.propertyIsEnumerable,lc=(t,e,n)=>e in t?Ry(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Oy=(t,e)=>{for(var n in e||(e={}))by.call(e,n)&&lc(t,n,e[n]);if(uc)for(var n of uc(e))Iy.call(e,n)&&lc(t,n,e[n]);return t},My=(t,e)=>Cy(t,xy(e)),Py=6378e3;function Ny(t,e){const n=t.dataArray,{size:r=10,method:i="sum"}=e,o=r/(2*Math.PI*Py)*(256<<20)/2,s=n.map(f=>{const[c,h]=At(f.coordinates);return My(Oy({},f),{coordinates:[c,h]})});return{dataArray:Sy().radius(o).x(f=>f.coordinates[0]).y(f=>f.coordinates[1])(s).map((f,c)=>{if(e.field&&i){const h=Eh(f,e.field);f[i]=mh[i](h)}return{[e.method]:f[i],count:f.length,rawData:f,coordinates:[f.x,f.y],_id:c}}),radius:o,xOffset:o,yOffset:o,type:"hexagon"}}var Fy=Object.defineProperty,cc=Object.getOwnPropertySymbols,By=Object.prototype.hasOwnProperty,Dy=Object.prototype.propertyIsEnumerable,fc=(t,e,n)=>e in t?Fy(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,hc=(t,e)=>{for(var n in e||(e={}))By.call(e,n)&&fc(t,n,e[n]);if(cc)for(var n of cc(e))Dy.call(e,n)&&fc(t,n,e[n]);return t};function Ly(t,e){const{sourceField:n,targetField:r,data:i}=e,o={};return i.forEach(s=>{o[s[n]]=s}),t.dataArray=t.dataArray.map(s=>{const a=s[r];return hc(hc({},s),o[a])}),t}function wy(t,e){const{callback:n}=e;return n&&(t.dataArray=t.dataArray.map(n)),t}var Uy=Object.defineProperty,ky=Object.defineProperties,zy=Object.getOwnPropertyDescriptors,dc=Object.getOwnPropertySymbols,Vy=Object.prototype.hasOwnProperty,Hy=Object.prototype.propertyIsEnumerable,pc=(t,e,n)=>e in t?Uy(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Xy=(t,e)=>{for(var n in e||(e={}))Vy.call(e,n)&&pc(t,n,e[n]);if(dc)for(var n of dc(e))Hy.call(e,n)&&pc(t,n,e[n]);return t},Wy=(t,e)=>ky(t,zy(e));function jy(t){let e=1/0,n=-1/0,r=1/0,i=-1/0;t.forEach(a=>{const u=a.coordinates;if(!u)return;const l=f=>{if(typeof f[0]=="number"&&typeof f[1]=="number"){const[c,h]=f;e=Math.min(e,c),n=Math.max(n,c),r=Math.min(r,h),i=Math.max(i,h)}else Array.isArray(f[0])&&f.forEach(l)};l(u)});const o=(e+n)/2,s=(r+i)/2;return[o,s]}function $y(t,e){const[n,r]=e;return t.map(i=>{if(!i.coordinates)return i;const o=s=>{if(typeof s[0]=="number"&&typeof s[1]=="number"){const a=Number((s[0]-n).toPrecision(15)),u=Number((s[1]-r).toPrecision(15));return[a,u,...s.slice(2)||[]]}else if(Array.isArray(s[0]))return s.map(o);return s};return Wy(Xy({},i),{coordinates:o(i.coordinates)})})}function Yy(t,e={}){const{enableRelativeCoordinates:n=!1,relativeOrigin:r}=e;if(!n)return{dataArray:t,relativeOrigin:[0,0],originalExtent:[0,0,0,0]};let i=1/0,o=-1/0,s=1/0,a=-1/0;t.forEach(c=>{const h=c.coordinates;if(!h)return;const d=p=>{if(typeof p[0]=="number"&&typeof p[1]=="number"){const[_,g]=p;i=Math.min(i,_),o=Math.max(o,_),s=Math.min(s,g),a=Math.max(a,g)}else Array.isArray(p[0])&&p.forEach(d)};d(h)});const u=[i,s,o,a],l=r||jy(t);return{dataArray:$y(t,l),relativeOrigin:l,originalExtent:u}}dt("rasterTile",L1);dt("mvt",Vg);dt("geojsonvt",ig);dt("testTile",dy);dt("geojson",Pv);dt("jsonTile",mg);dt("image",Lh);dt("csv",Av);dt("json",Nh);dt("raster",tm);dt("rasterRgb",ry);dt("rgb",K1);dt("ndi",X1);rr("cluster",Ih);rr("filter",py);rr("join",Ly);rr("map",wy);rr("grid",Ty);rr("hexagon",Ny);var Zy=dv;class ux extends ot.EventEmitter{getMarkerLayerContainerSize(){}constructor(e){super(),m(this,"markerOption",void 0),m(this,"popup",void 0),m(this,"mapsService",void 0),m(this,"lngLat",void 0),m(this,"scene",void 0),m(this,"added",!1),m(this,"preLngLat",{lng:0,lat:0}),m(this,"visible",!0),m(this,"onMarkerDragStart",n=>{const r=this.mapsService.getContainer();if(!r)return;this.mapsService.setMapStatus({dragEnable:!1,zoomEnable:!1});const{left:i,top:o}=r.getClientRects()[0],{x:s,y:a}=n;this.preLngLat=this.mapsService.containerToLngLat([s-i,a-o]),this.mapsService.on("mousemove",this.onMarkerDragMove),document.addEventListener("mouseup",this.onMarkerDragEnd),this.emit("dragstart",this.lngLat)}),m(this,"onMarkerDragMove",n=>{const r=n.lngLat||n.lnglat,{lng:i,lat:o}=this.preLngLat,{lng:s,lat:a}=r,u={lng:this.lngLat.lng+s-i,lat:this.lngLat.lat+a-o};this.setLnglat(u),this.preLngLat=r,this.emit("dragging",u)}),m(this,"onMarkerDragEnd",()=>{this.mapsService.setMapStatus({dragEnable:!0,zoomEnable:!0}),this.mapsService.off("mousemove",this.onMarkerDragMove),document.removeEventListener("mouseup",this.onMarkerDragEnd),this.emit("dragend",this.lngLat)}),m(this,"eventHandle",n=>{this.polyfillEvent(n),this.emit(n.type,{target:n,data:this.markerOption.extData,lngLat:this.lngLat})}),m(this,"touchStartTime",void 0),this.markerOption=W(W({},this.getDefault()),e),Q_(["update","onMove","onMapClick","updatePositionWhenZoom"],this),this.init()}getDefault(){return{element:void 0,anchor:Aa.BOTTOM,offsets:[0,0],color:"#5B8FF9",draggable:!1,overflowHide:!0}}addTo(e){this.scene=e,this.mapsService=e.mapService;const{element:n}=this.markerOption;return this.mapsService.getMarkerContainer().appendChild(n),this.registerMarkerEvent(n),this.update(),this.updateDraggable(),this.added=!0,this.emit("added"),this}remove(){this.mapsService,this.unRegisterMarkerEvent(),this.removeAllListeners();const{element:e}=this.markerOption;return e&&oe.remove(e),this.popup&&this.popup.remove(),this}hide(){const{element:e}=this.markerOption;return e&&(e.style.display="none"),this.visible=!1,this}show(){const{element:e}=this.markerOption;return e&&(e.style.display="block"),this.visible=!0,this.update(),this}setLnglat(e){return this.lngLat=e,Array.isArray(e)&&(this.lngLat={lng:e[0],lat:e[1]}),this.popup&&this.popup.setLnglat(this.lngLat),this.update(),this}getLnglat(){return this.lngLat}getElement(){return this.markerOption.element}setElement(e){if(!this.added)return this.once("added",()=>{this.setElement(e)}),this;const{element:n}=this.markerOption;return n&&oe.remove(n),this.markerOption.element=e,this.init(),this.mapsService.getMarkerContainer().appendChild(e),this.registerMarkerEvent(e),this.updateDraggable(),this.update(),this}openPopup(){if(!this.added)return this.once("added",()=>{this.openPopup()}),this;const e=this.popup;return e?(e.isOpen()||e.addTo(this.scene),this):this}closePopup(){this.added||this.once("added",()=>{this.closePopup()});const e=this.popup;return e&&e.remove(),this}setPopup(e){return this.popup=e,this.lngLat&&this.popup.setLnglat(this.lngLat),this}togglePopup(){const e=this.popup;if(e)e.isOpen()?e.remove():e.addTo(this.scene);else return this;return this}getPopup(){return this.popup}getOffset(){return this.markerOption.offsets}setDraggable(e){this.markerOption.draggable=e,this.updateDraggable()}getDraggable(){return this.markerOption.draggable}getExtData(){return this.markerOption.extData}setExtData(e){this.markerOption.extData=e}update(){if(!this.mapsService)return;const{element:e,anchor:n}=this.markerOption;this.updatePosition(),oe.setTransform(e,`${qi[n]}`)}updatePositionWhenZoom(e){if(!this.mapsService)return;const{element:n,offsets:r}=this.markerOption,{lng:i,lat:o}=this.lngLat;if(this.visible&&n){n.style.display="block",n.style.whiteSpace="nowrap";const{containerHeight:s,containerWidth:a,bounds:u}=this.getMarkerLayerContainerSize()||this.getCurrentContainerSize();if(!u)return;const l=e.map,f=e.center,c=e.zoom,h=l.DE(this.lngLat,c,f);if(h.x=Math.round(h.x+r[0]),h.y=Math.round(h.y-r[1]),Math.abs(u[0][0])>180||Math.abs(u[1][0])>180){if(h.x>a){const d=this.mapsService.lngLatToContainer([i-360,o]);h.x=d.x}if(h.x<0){const d=this.mapsService.lngLatToContainer([i+360,o]);h.x=d.x}}(h.x>a||h.x<0||h.y>s||h.y<0)&&(n.style.display="none"),n.style.left=h.x+"px",n.style.top=h.y+"px",n.style.transition="left 0.25s cubic-bezier(0,0,0.25,1), top 0.25s cubic-bezier(0,0,0.25,1)"}}onMapClick(e){const{element:n}=this.markerOption;this.popup&&n&&this.togglePopup()}getCurrentContainerSize(){const e=this.mapsService.getContainer();return{containerHeight:(e==null?void 0:e.scrollHeight)||0,containerWidth:(e==null?void 0:e.scrollWidth)||0,bounds:this.mapsService.getBounds()}}updateDraggable(){const{element:e}=this.markerOption;e==null||e.removeEventListener("mousedown",this.onMarkerDragStart),this.mapsService.off("mousemove",this.onMarkerDragMove),document.removeEventListener("mouseup",this.onMarkerDragEnd),this.markerOption.draggable&&(e==null||e.addEventListener("mousedown",this.onMarkerDragStart))}updatePosition(){if(!this.mapsService)return;const{element:e,offsets:n}=this.markerOption,{lng:r,lat:i}=this.lngLat,o=this.mapsService.lngLatToContainer([r,i]);if(!this.visible){e&&(e.style.display="none");return}if(e){e.style.display="block",e.style.whiteSpace="nowrap";const{containerHeight:s,containerWidth:a,bounds:u}=this.getMarkerLayerContainerSize()||this.getCurrentContainerSize();if(!u)return;if(Math.abs(u[0][0])>180||Math.abs(u[1][0])>180){if(o.x>a){const l=this.mapsService.lngLatToContainer([r-360,i]);o.x=l.x}if(o.x<0){const l=this.mapsService.lngLatToContainer([r+360,i]);o.x=l.x}}this.markerOption.overflowHide&&(o.x>a||o.x<0||o.y>s||o.y<0)&&(e.style.display="none"),e.style.left=o.x+n[0]+"px",e.style.top=o.y-n[1]+"px"}}init(){let{element:e}=this.markerOption;const{color:n,anchor:r}=this.markerOption;if(!e){e=oe.create("div"),this.markerOption.element=e;const i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttributeNS(null,"display","block"),i.setAttributeNS(null,"height","48px"),i.setAttributeNS(null,"width","48px"),i.setAttributeNS(null,"viewBox","0 0 1024 1024");const o=document.createElementNS("http://www.w3.org/2000/svg","path");o.setAttributeNS(null,"d","M512 490.666667C453.12 490.666667 405.333333 442.88 405.333333 384 405.333333 325.12 453.12 277.333333 512 277.333333 570.88 277.333333 618.666667 325.12 618.666667 384 618.666667 442.88 570.88 490.666667 512 490.666667M512 85.333333C346.88 85.333333 213.333333 218.88 213.333333 384 213.333333 608 512 938.666667 512 938.666667 512 938.666667 810.666667 608 810.666667 384 810.666667 218.88 677.12 85.333333 512 85.333333Z"),o.setAttributeNS(null,"fill",n),i.appendChild(o),e.appendChild(i)}oe.addClass(e,"l7-marker"),Object.keys(this.markerOption.style||{}).forEach(i=>{var o,s;const a=((o=this.markerOption)===null||o===void 0?void 0:o.style)&&((s=this.markerOption)===null||s===void 0?void 0:s.style[i]);e&&(e.style[i]=a)}),uh(e,r,"marker")}registerMarkerEvent(e){e.addEventListener("click",this.onMapClick),e.addEventListener("mousemove",this.eventHandle),e.addEventListener("click",this.eventHandle),e.addEventListener("mousedown",this.eventHandle),e.addEventListener("mouseup",this.eventHandle),e.addEventListener("dblclick",this.eventHandle),e.addEventListener("contextmenu",this.eventHandle),e.addEventListener("mouseover",this.eventHandle),e.addEventListener("mouseout",this.eventHandle),e.addEventListener("touchstart",this.eventHandle),e.addEventListener("touchend",this.eventHandle)}unRegisterMarkerEvent(){const e=this.getElement();e.removeEventListener("click",this.onMapClick),e.removeEventListener("mousemove",this.eventHandle),e.removeEventListener("click",this.eventHandle),e.removeEventListener("mousedown",this.eventHandle),e.removeEventListener("mouseup",this.eventHandle),e.removeEventListener("dblclick",this.eventHandle),e.removeEventListener("contextmenu",this.eventHandle),e.removeEventListener("mouseover",this.eventHandle),e.removeEventListener("mouseout",this.eventHandle),e.removeEventListener("touchstart",this.eventHandle),e.removeEventListener("touchend",this.eventHandle)}polyfillEvent(e){!this.mapsService||this.mapsService.getType()!=="amap"||q_()||(e.type==="touchstart"&&(this.touchStartTime=Date.now()),e.type==="touchend"&&Date.now()-this.touchStartTime<300&&this.emit("click",{target:e,data:this.markerOption.extData,lngLat:this.lngLat}))}}const Gy='<svg><symbol id="l7-icon-area1" viewBox="0 0 1024 1024"><path d="M796.444444 56.888889a113.777778 113.777778 0 0 1 43.064889 219.136l38.798223 466.261333a113.777778 113.777778 0 1 1-133.518223 145.237334H279.210667a113.777778 113.777778 0 1 1-60.302223-137.272889L697.856 227.555556A113.777778 113.777778 0 0 1 796.444444 56.888889z m56.888889 750.933333a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m-682.666666 0a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m577.592889-534.072889L269.198222 796.444444c4.152889 7.168 7.509333 14.791111 10.012445 22.812445h465.578666a114.119111 114.119111 0 0 1 65.479111-71.224889l-38.798222-466.261333a112.924444 112.924444 0 0 1-23.210666-7.964445zM796.444444 125.155556a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-area" viewBox="0 0 1024 1024"><path d="M796.444444 56.888889a113.777778 113.777778 0 0 1 43.008 219.136l38.855112 466.261333a113.777778 113.777778 0 0 1-16.497778 224.540445L853.333333 967.111111a113.777778 113.777778 0 0 1-108.544-79.644444H279.210667a113.834667 113.834667 0 0 1-100.067556 79.36L170.666667 967.111111a113.777778 113.777778 0 0 1-17.066667-226.304l30.492444-351.175111a113.777778 113.777778 0 0 1 34.986667-218.680889L227.555556 170.666667a113.777778 113.777778 0 0 1 99.896888 59.221333l355.84-71.395556a113.777778 113.777778 0 0 1 104.675556-101.262222L796.444444 56.888889z m56.888889 750.933333a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m-682.666666 0a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m526.051555-582.314666L340.650667 296.903111a113.891556 113.891556 0 0 1-88.462223 98.645333l-30.947555 355.84c27.477333 13.653333 48.64 38.115556 58.026667 67.754667h465.521777a114.119111 114.119111 0 0 1 65.536-71.168l-38.855111-466.261333a113.948444 113.948444 0 0 1-74.752-56.206222zM227.555556 238.933333a45.511111 45.511111 0 1 0 0 91.022223 45.511111 45.511111 0 0 0 0-91.022223z m568.888888-113.777777a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-delete" viewBox="0 0 1024 1024"><path d="M705.422222 85.333333a34.133333 34.133333 0 0 1 34.133334 34.133334V227.555556h136.533333a34.133333 34.133333 0 0 1 0 68.266666h-25.543111l-24.348445 610.076445a34.133333 34.133333 0 0 1-34.133333 32.768H231.936a34.133333 34.133333 0 0 1-34.076444-32.768L173.340444 295.822222H147.911111a34.133333 34.133333 0 1 1 0-68.266666H284.444444V119.466667a34.133333 34.133333 0 0 1 34.133334-34.133334h386.844444zM241.720889 295.822222l22.983111 574.577778h494.535111l23.04-574.577778H241.720889zM671.288889 153.6H352.711111V227.555556h318.577778V153.6z"  ></path></symbol><symbol id="l7-icon-color" viewBox="0 0 1024 1024"><path d="M512 56.888889c9.841778 0 19.626667 0.341333 29.354667 0.910222 69.176889 4.437333 119.068444 62.577778 124.302222 131.072l0.455111 9.386667c0.739556 44.600889 15.303111 84.935111 44.999111 114.631111 27.022222 27.022222 62.805333 41.528889 102.570667 44.430222l12.060444 0.568889c72.476444 1.194667 135.793778 52.451556 140.458667 124.757333 1.137778 18.261333 1.251556 36.807111 0.170667 55.637334-13.198222 233.585778-211.399111 424.220444-445.326223 428.714666L512 967.111111a455.111111 455.111111 0 0 1-455.054222-464.156444c4.551111-233.927111 195.185778-432.128 428.771555-445.326223C494.535111 57.116444 503.296 56.888889 512 56.888889z m0 68.266667a385.706667 385.706667 0 0 0-22.414222 0.625777C291.726222 136.988444 129.080889 305.948444 125.155556 504.263111c-4.152889 212.366222 163.100444 387.185778 372.508444 394.353778l13.425778 0.227555 8.533333-0.113777c198.371556-3.811556 367.331556-166.456889 378.538667-364.373334a396.174222 396.174222 0 0 0-0.170667-47.331555c-1.991111-31.232-29.127111-56.604444-67.128889-60.472889l-8.248889-0.455111-14.051555-0.682667c-56.547556-4.209778-107.406222-25.884444-145.806222-64.284444-38.855111-38.798222-60.416-90.225778-64.284445-145.749334l-0.910222-21.333333c-2.901333-38.001778-28.785778-66.048-60.302222-68.096A433.891556 433.891556 0 0 0 512 125.155556zM438.044444 682.666667a68.266667 68.266667 0 1 1 0 136.533333 68.266667 68.266667 0 0 1 0-136.533333z m-170.666666-227.555556a68.266667 68.266667 0 1 1 0 136.533333 68.266667 68.266667 0 0 1 0-136.533333z m142.222222-227.555555a68.266667 68.266667 0 1 1 0 136.533333 68.266667 68.266667 0 0 1 0-136.533333z"  ></path></symbol><symbol id="l7-icon-base-map" viewBox="0 0 1024 1024"><path d="M923.761778 115.029333A34.133333 34.133333 0 0 1 967.111111 147.911111v624.128a34.133333 34.133333 0 0 1-22.186667 32.028445l-278.755555 103.992888a34.133333 34.133333 0 0 1-23.665778 0.056889L381.724444 812.714667a34.133333 34.133333 0 0 0-23.665777 0.113777L102.968889 908.060444a34.133333 34.133333 0 0 1-45.738667-26.965333L56.888889 876.088889V251.960889a34.133333 34.133333 0 0 1 22.186667-32.028445l278.755555-103.992888a34.133333 34.133333 0 0 1 20.992-0.967112l266.183111 72.988445a34.133333 34.133333 0 0 0 18.204445 0zM403.911111 192.625778v555.576889l216.177778 79.075555V251.960889l-216.177778-59.335111z m-68.266667 4.380444L125.155556 275.569778v551.310222l210.432-78.506667V197.006222zM898.844444 192.853333l-210.545777 58.936889v575.089778l210.545777-78.563556V192.853333z"  ></path></symbol><symbol id="l7-icon-dot" viewBox="0 0 1024 1024"><path d="M341.333333 739.555556a113.777778 113.777778 0 0 1 8.533334 227.271111L341.333333 967.111111a113.777778 113.777778 0 0 1-8.533333-227.271111L341.333333 739.555556z m0 68.266666a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222zM910.222222 341.333333a113.777778 113.777778 0 0 1 8.533334 227.271111L910.222222 568.888889a113.777778 113.777778 0 0 1-8.533333-227.271111L910.222222 341.333333z m0 68.266667a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222zM227.555556 56.888889a113.777778 113.777778 0 0 1 8.533333 227.271111L227.555556 284.444444a113.777778 113.777778 0 0 1-8.533334-227.271111L227.555556 56.888889z m0 68.266667a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-display" viewBox="0 0 1024 1024"><path d="M512 170.666667c284.444444 0 455.111111 227.555556 455.111111 341.333333s-170.666667 341.333333-455.111111 341.333333-455.111111-227.555556-455.111111-341.333333 170.666667-341.333333 455.111111-341.333333z m0 68.266666C303.729778 238.933333 125.155556 401.237333 125.155556 512c0 110.762667 178.574222 273.066667 386.844444 273.066667s386.844444-162.304 386.844444-273.066667c0-110.762667-178.574222-273.066667-386.844444-273.066667zM512 341.333333a170.666667 170.666667 0 1 1 0 341.333334 170.666667 170.666667 0 0 1 0-341.333334z m0 68.266667a102.4 102.4 0 1 0 0 204.8 102.4 102.4 0 0 0 0-204.8z"  ></path></symbol><symbol id="l7-icon-enlarge" viewBox="0 0 1024 1024"><path d="M546.133333 147.911111l-0.056889 329.955556H876.088889a34.133333 34.133333 0 0 1 0 68.266666H546.076444v329.955556a34.133333 34.133333 0 0 1-68.266666 0V546.133333H147.911111a34.133333 34.133333 0 1 1 0-68.266666h329.898667V147.911111a34.133333 34.133333 0 0 1 68.266666 0z"  ></path></symbol><symbol id="l7-icon-export-picture" viewBox="0 0 1024 1024"><path d="M883.873684 161.684211a32.336842 32.336842 0 0 1 32.336842 32.336842v582.063158a32.336842 32.336842 0 0 1-32.336842 32.336842H86.231579a32.336842 32.336842 0 0 1-32.336842-32.336842V194.021053a32.336842 32.336842 0 0 1 32.336842-32.336842h797.642105z m-32.336842 64.673684H118.568421v517.389473h170.792421a32.175158 32.175158 0 0 1 0.431158-0.646736l3.772632-4.473264 330.320842-330.374736a32.336842 32.336842 0 0 1 38.588631-5.389474l4.473263 3.018105 184.589474 147.725474V226.357895z m-202.428631 248.131368L379.850105 743.747368H851.536842v-107.304421l-202.428631-161.953684zM323.368421 323.368421a107.789474 107.789474 0 1 1 0 215.578947 107.789474 107.789474 0 0 1 0-215.578947z m0 64.673684a43.115789 43.115789 0 1 0 0 86.231579 43.115789 43.115789 0 0 0 0-86.231579z"  ></path></symbol><symbol id="l7-icon-exit-fullscreen" viewBox="0 0 1024 1024"><path d="M841.955556 591.644444a34.133333 34.133333 0 0 1 5.518222 67.811556l-5.518222 0.455111h-133.745778l192 192.056889a34.133333 34.133333 0 0 1-38.343111 55.182222l-5.176889-2.958222-4.721778-3.982222L659.911111 708.266667V841.955556a34.133333 34.133333 0 0 1-28.615111 33.678222L625.777778 876.088889a34.133333 34.133333 0 0 1-33.678222-28.615111L591.644444 841.955556V625.777778a34.133333 34.133333 0 0 1 28.615112-33.678222L625.777778 591.644444h216.177778z m-443.733334 0a34.133333 34.133333 0 0 1 33.678222 28.615112L432.355556 625.777778v216.177778a34.133333 34.133333 0 0 1-67.811556 5.518222L364.088889 841.955556v-133.745778l-192.056889 192a34.133333 34.133333 0 0 1-52.224-43.52l3.982222-4.721778L315.847111 659.911111H182.044444a34.133333 34.133333 0 0 1-33.678222-28.615111L147.911111 625.777778a34.133333 34.133333 0 0 1 28.615111-33.678222L182.044444 591.644444H398.222222zM167.310222 119.808l4.721778 3.982222L364.088889 315.847111V182.044444a34.133333 34.133333 0 0 1 28.615111-33.678222L398.222222 147.911111a34.133333 34.133333 0 0 1 33.678222 28.615111L432.355556 182.044444V398.222222a34.133333 34.133333 0 0 1-28.615112 33.678222L398.222222 432.355556H182.044444a34.133333 34.133333 0 0 1-5.518222-67.811556L182.044444 364.088889h133.802667L123.790222 172.032a34.133333 34.133333 0 0 1 43.52-52.224z m732.899556 3.982222a34.133333 34.133333 0 0 1 3.982222 43.52l-3.982222 4.721778L708.266667 364.088889H841.955556a34.133333 34.133333 0 0 1 33.678222 28.615111L876.088889 398.222222a34.133333 34.133333 0 0 1-28.615111 33.678222L841.955556 432.355556H625.777778a34.133333 34.133333 0 0 1-33.678222-28.615112L591.644444 398.222222V182.044444a34.133333 34.133333 0 0 1 67.811556-5.518222l0.455111 5.518222v133.802667l192.056889-192.056889a34.133333 34.133333 0 0 1 48.241778 0z"  ></path></symbol><symbol id="l7-icon-line" viewBox="0 0 1024 1024"><path d="M853.333333 56.888889a113.777778 113.777778 0 0 1 8.533334 227.271111L853.333333 284.444444c-19.000889 0-36.864-4.664889-52.622222-12.856888l-529.123555 529.066666a113.777778 113.777778 0 0 1-92.387556 166.115556L170.666667 967.111111a113.777778 113.777778 0 0 1-8.533334-227.271111L170.666667 739.555556c19.000889 0 36.864 4.664889 52.622222 12.856888l529.123555-529.066666a113.777778 113.777778 0 0 1 92.387556-166.115556L853.333333 56.888889zM170.666667 807.822222a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m682.666666-682.666666a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-layer" viewBox="0 0 1024 1024"><path d="M767.089778 625.777778l180.167111 82.773333a34.133333 34.133333 0 0 1 4.892444 59.278222l-4.892444 2.730667-420.977778 193.422222a34.133333 34.133333 0 0 1-22.983111 1.991111l-5.575111-1.991111-420.977778-193.422222a34.133333 34.133333 0 0 1-4.892444-59.278222l4.892444-2.730667L256.853333 625.777778l81.749334 37.546666L172.771556 739.555556 512 895.374222 851.171556 739.555556l-165.831112-76.231112 81.749334-37.546666z m0-227.555556l180.167111 82.773334a34.133333 34.133333 0 0 1 4.892444 59.278222l-4.892444 2.730666-420.977778 193.422223a34.133333 34.133333 0 0 1-22.983111 1.991111l-5.575111-1.991111-420.977778-193.422223a34.133333 34.133333 0 0 1-4.892444-59.278222l4.892444-2.730666L256.853333 398.222222l81.749334 37.546667-165.831111 76.174222L512 667.818667l339.171556-155.875556-165.831112-76.174222L767.089778 398.222222zM497.720889 60.017778a34.133333 34.133333 0 0 1 28.558222 0l420.977778 193.422222a34.133333 34.133333 0 0 1 0 62.008889l-420.977778 193.422222a34.133333 34.133333 0 0 1-28.558222 0l-420.977778-193.422222a34.133333 34.133333 0 0 1 0-62.008889zM512 128.568889L172.771556 284.387556 512 440.263111l339.171556-155.875555L512 128.568889z"  ></path></symbol><symbol id="l7-icon-narrow" viewBox="0 0 1024 1024"><path d="M910.222222 512a34.133333 34.133333 0 0 1-34.133333 34.133333H147.911111a34.133333 34.133333 0 1 1 0-68.266666h728.177778a34.133333 34.133333 0 0 1 34.133333 34.133333z"  ></path></symbol><symbol id="l7-icon-fullscreen" viewBox="0 0 1024 1024"><path d="M645.176889 597.674667l4.721778 3.982222L841.955556 793.6l0.056888-133.688889a34.133333 34.133333 0 0 1 28.615112-33.678222L876.088889 625.777778a34.133333 34.133333 0 0 1 33.678222 28.615111L910.222222 659.911111v216.177778a34.133333 34.133333 0 0 1-28.615111 33.678222L876.088889 910.222222h-216.177778a34.133333 34.133333 0 0 1-5.518222-67.811555l5.518222-0.455111h133.745778l-192-192.056889a34.133333 34.133333 0 0 1 43.52-52.224z m-222.833778 3.982222a34.133333 34.133333 0 0 1 3.982222 43.52l-3.982222 4.721778L230.286222 841.955556H364.088889a34.133333 34.133333 0 0 1 33.678222 28.615111L398.222222 876.088889a34.133333 34.133333 0 0 1-28.615111 33.678222L364.088889 910.222222H147.911111a34.133333 34.133333 0 0 1-33.678222-28.615111L113.777778 876.088889v-216.177778a34.133333 34.133333 0 0 1 67.811555-5.518222l0.455111 5.518222-0.056888 133.745778 192.113777-192a34.133333 34.133333 0 0 1 48.241778 0zM364.088889 113.777778a34.133333 34.133333 0 0 1 5.518222 67.811555L364.088889 182.044444H230.343111l192 192.056889a34.133333 34.133333 0 0 1-43.52 52.224l-4.721778-3.982222-192.113777-192.056889L182.044444 364.088889a34.133333 34.133333 0 0 1-28.615111 33.678222L147.911111 398.222222a34.133333 34.133333 0 0 1-33.678222-28.615111L113.777778 364.088889V147.911111a34.133333 34.133333 0 0 1 28.615111-33.678222L147.911111 113.777778h216.177778z m512 0a34.133333 34.133333 0 0 1 33.678222 28.615111L910.222222 147.911111v216.177778a34.133333 34.133333 0 0 1-67.811555 5.518222L841.955556 364.088889l-0.056889-133.745778-192 192a34.133333 34.133333 0 0 1-52.224-43.52l3.982222-4.721778L793.6 182.044444H659.911111a34.133333 34.133333 0 0 1-33.678222-28.615111L625.777778 147.911111a34.133333 34.133333 0 0 1 28.615111-33.678222L659.911111 113.777778h216.177778z"  ></path></symbol><symbol id="l7-icon-hide" viewBox="0 0 1024 1024"><path d="M875.52 87.836444a34.133333 34.133333 0 0 1 7.281778 43.121778l-3.527111 5.006222-682.666667 796.444445a34.133333 34.133333 0 0 1-55.409778-39.367111l3.527111-5.006222 97.166223-113.379556C123.164444 697.969778 56.888889 582.940444 56.888889 512c0-113.777778 170.666667-341.333333 455.111111-341.333333a496.64 496.64 0 0 1 208.952889 45.112889l106.439111-124.188445a34.133333 34.133333 0 0 1 48.128-3.754667z m-38.684444 202.524445C921.031111 362.951111 967.111111 452.835556 967.111111 512c0 113.777778-170.666667 341.333333-455.111111 341.333333-50.631111 0-97.678222-7.224889-140.8-19.740444l50.232889-58.595556A417.393778 417.393778 0 0 0 512 785.066667c208.270222 0 386.844444-162.304 386.844444-273.066667 0-52.849778-40.675556-117.418667-105.813333-170.496l43.804445-51.2zM512 238.933333C303.729778 238.933333 125.155556 401.237333 125.155556 512c0 66.787556 64.853333 152.291556 162.133333 209.692444L377.173333 616.675556a170.666667 170.666667 0 0 1 217.713778-253.895112l78.620445-91.704888A432.924444 432.924444 0 0 0 512 238.933333z m166.684444 236.088889a170.666667 170.666667 0 0 1-177.664 207.303111l177.607112-207.303111zM512 409.6a102.4 102.4 0 0 0-88.746667 153.486222L548.864 416.426667A102.172444 102.172444 0 0 0 512 409.6z"  ></path></symbol><symbol id="l7-icon-rectangle" viewBox="0 0 1024 1024"><path d="M170.666667 56.888889a113.777778 113.777778 0 0 1 108.544 79.644444H853.333333a34.133333 34.133333 0 0 1 33.678223 28.615111L887.466667 170.666667v574.122666a113.777778 113.777778 0 1 1-142.677334 142.734223L170.666667 887.466667a34.133333 34.133333 0 0 1-33.678223-28.615111L136.533333 853.333333V279.210667A113.777778 113.777778 0 0 1 170.666667 56.888889z m682.666666 750.933333a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z m-34.133333-603.022222H279.210667a114.062222 114.062222 0 0 1-74.353778 74.410667L204.8 819.2h539.989333a114.062222 114.062222 0 0 1 74.410667-74.410667V204.8zM170.666667 125.155556a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-ranging" viewBox="0 0 1024 1024"><path d="M723.171556 50.403556l250.424888 250.424888a31.061333 31.061333 0 0 1 0 43.918223L344.746667 973.596444a31.061333 31.061333 0 0 1-43.918223 0L50.403556 723.171556a31.061333 31.061333 0 0 1 0-43.918223L679.253333 50.403556a31.061333 31.061333 0 0 1 43.918223 0z m-21.959112 74.524444l-39.765333 39.822222 98.986667 98.872889a34.133333 34.133333 0 0 1-44.088889 51.882667l-4.209778-3.640889-98.929778-98.929778-63.886222 63.886222 62.179556 62.122667a34.133333 34.133333 0 0 1-44.088889 51.882667L563.2 387.242667 501.077333 325.063111 437.191111 388.949333l98.986667 98.929778a34.133333 34.133333 0 0 1-44.088889 51.882667l-4.209778-3.640889-98.929778-98.929778-63.886222 63.886222L387.242667 563.2a34.133333 34.133333 0 0 1-44.088889 51.882667l-4.209778-3.584-62.122667-62.179556-63.886222 63.886222 98.986667 98.929778a34.133333 34.133333 0 0 1-44.088889 51.882667l-4.209778-3.640889-98.929778-98.929778-39.765333 39.822222 197.802667 197.745778 576.284444-576.284444-197.802667-197.745778z"  ></path></symbol><symbol id="l7-icon-reposition" viewBox="0 0 1024 1024"><path d="M512 56.888889a34.133333 34.133333 0 0 1 34.133333 34.133333v24.177778A398.336 398.336 0 0 1 908.856889 477.866667h24.177778a34.133333 34.133333 0 0 1 0 68.266666h-24.177778A398.336 398.336 0 0 1 546.133333 908.856889L546.133333 932.977778a34.133333 34.133333 0 0 1-68.266666 0v-24.177778A398.336 398.336 0 0 1 115.2 546.133333L91.022222 546.133333a34.133333 34.133333 0 1 1 0-68.266666h24.177778A398.336 398.336 0 0 1 477.866667 115.2V91.022222A34.133333 34.133333 0 0 1 512 56.888889z m34.190222 126.862222L546.133333 193.422222a34.133333 34.133333 0 1 1-68.266666 0v-9.671111A330.069333 330.069333 0 0 0 183.751111 477.866667h9.671111a34.133333 34.133333 0 1 1 0 68.266666l-9.671111 0.056889A330.069333 330.069333 0 0 0 477.866667 840.248889V830.577778a34.133333 34.133333 0 0 1 68.266666 0l0.056889 9.671111A330.069333 330.069333 0 0 0 840.248889 546.133333L830.577778 546.133333a34.133333 34.133333 0 0 1 0-68.266666h9.671111A330.069333 330.069333 0 0 0 546.133333 183.751111zM512 341.333333a170.666667 170.666667 0 1 1 0 341.333334 170.666667 170.666667 0 0 1 0-341.333334z m0 68.266667a102.4 102.4 0 1 0 0 204.8 102.4 102.4 0 0 0 0-204.8z"  ></path></symbol><symbol id="l7-icon-round" viewBox="0 0 1024 1024"><path d="M512 56.888889a455.111111 455.111111 0 0 1 391.395556 687.502222 113.777778 113.777778 0 0 1-159.061334 158.890667A455.111111 455.111111 0 0 1 120.604444 279.608889 113.777778 113.777778 0 0 1 279.608889 120.604444 452.835556 452.835556 0 0 1 512 56.888889z m0 68.266667a384.910222 384.910222 0 0 0-191.715556 50.744888A113.777778 113.777778 0 0 1 175.957333 320.284444a386.844444 386.844444 0 0 0 527.815111 527.758223 113.777778 113.777778 0 0 1 144.270223-144.440889A386.844444 386.844444 0 0 0 512 125.155556z m299.406222 640.739555a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222zM212.593778 167.082667a45.511111 45.511111 0 1 0 0 91.022222 45.511111 45.511111 0 0 0 0-91.022222z"  ></path></symbol><symbol id="l7-icon-guanbi" viewBox="0 0 1024 1024"><path d="M576 512l277.333333 277.333333-64 64-277.333333-277.333333L234.666667 853.333333 170.666667 789.333333l277.333333-277.333333L170.666667 234.666667 234.666667 170.666667l277.333333 277.333333L789.333333 170.666667 853.333333 234.666667 576 512z"  ></path></symbol></svg>';let cs=!1;function ud(){if(typeof document>"u"||cs)return;if(document.getElementById("__l7_iconfont_svg__")){cs=!0;return}const t=document.createElement("div");t.innerHTML=Gy;const e=t.getElementsByTagName("svg")[0];if(e){e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.style.width="0",e.style.height="0",e.style.overflow="hidden",e.id="__l7_iconfont_svg__";const n=document.body;n?n.insertBefore(e,n.firstChild):document.addEventListener("DOMContentLoaded",()=>{document.getElementById("__l7_iconfont_svg__")||document.body.insertBefore(e,document.body.firstChild)}),cs=!0}}ud();class qr extends Ma{constructor(e){super(),m(this,"controlOption",void 0),m(this,"container",void 0),m(this,"isShow",void 0),m(this,"sceneContainer",void 0),m(this,"scene",void 0),m(this,"mapsService",void 0),m(this,"renderService",void 0),m(this,"layerService",void 0),m(this,"controlService",void 0),m(this,"configService",void 0),qr.controlCount++,this.controlOption=W(W({},this.getDefault(e)),e||{})}getOptions(){return this.controlOption}setOptions(e){const n=this.getDefault(e);Object.entries(e).forEach(([r,i])=>{i===void 0&&(e[r]=n[r])}),"position"in e&&this.setPosition(e.position),"className"in e&&this.setClassName(e.className),"style"in e&&this.setStyle(e.style),this.controlOption=W(W({},this.controlOption),e)}addTo(e){this.mapsService=e.mapService,this.renderService=e.rendererService,this.layerService=e.layerService,this.controlService=e.controlService,this.configService=e.globalConfigService,this.scene=e.sceneService,this.sceneContainer=e,this.isShow=!0,this.container=this.onAdd(),oe.addClass(this.container,"l7-control");const{className:n,style:r}=this.controlOption;return n&&this.setClassName(n),r&&this.setStyle(r),this.insertContainer(),this.emit("add",this),this}remove(){if(!this.mapsService)return this;oe.remove(this.container),this.onRemove(),this.emit("remove",this)}onAdd(){return oe.create("div")}onRemove(){}show(){const e=this.container;oe.removeClass(e,"l7-control--hide"),this.isShow=!0,this.emit("show",this)}hide(){const e=this.container;oe.addClass(e,"l7-control--hide"),this.isShow=!1,this.emit("hide",this)}getDefault(e){return{position:ro.TOPRIGHT,name:`${qr.controlCount}`}}getContainer(){return this.container}getIsShow(){return this.isShow}_refocusOnMap(e){if(this.mapsService&&e&&e.screenX>0&&e.screenY>0){const n=this.mapsService.getContainer();n!==null&&n.focus()}}setPosition(e=ro.TOPLEFT){const n=this.controlService;return n&&n.removeControl(this),this.controlOption.position=e,n&&n.addControl(this,this.sceneContainer),this}setClassName(e){const n=this.container,{className:r}=this.controlOption;r&&oe.removeClass(n,r),e&&oe.addClass(n,e)}setStyle(e){const n=this.container;e?n.setAttribute("style",e):n.removeAttribute("style")}insertContainer(){const e=this.controlOption.position,n=this.container;if(e instanceof Element)e.appendChild(n);else{const r=this.controlService.controlCorners[e];["bottomleft","bottomright","righttop","rightbottom"].includes(e)?r.insertBefore(n,r.firstChild):r.appendChild(n)}}checkUpdateOption(e,n){return n.some(r=>r in e)}}m(qr,"controlCount",0);class Vn extends ot.EventEmitter{get buttonRect(){return this.button.getBoundingClientRect()}constructor(e,n){super(),m(this,"popperDOM",void 0),m(this,"contentDOM",void 0),m(this,"button",void 0),m(this,"option",void 0),m(this,"isShow",!1),m(this,"content",void 0),m(this,"timeout",null),m(this,"show",()=>this.isShow||!this.contentDOM.innerHTML?this:(this.resetPopperPosition(),oe.removeClass(this.popperDOM,"l7-popper-hide"),this.isShow=!0,this.option.unique&&Vn.conflictPopperList.forEach(r=>{r!==this&&r.isShow&&r.hide()}),this.emit("show"),window.addEventListener("pointerdown",this.onPopperUnClick),this)),m(this,"hide",()=>this.isShow?(oe.addClass(this.popperDOM,"l7-popper-hide"),this.isShow=!1,this.emit("hide"),window.removeEventListener("pointerdown",this.onPopperUnClick),this):this),m(this,"setHideTimeout",()=>{this.timeout||(this.timeout=window.setTimeout(()=>{this.isShow&&(this.hide(),this.timeout=null)},300))}),m(this,"clearHideTimeout",()=>{this.timeout&&(window.clearTimeout(this.timeout),this.timeout=null)}),m(this,"onBtnClick",()=>{this.isShow?this.hide():this.show()}),m(this,"onPopperUnClick",r=>{oe.findParentElement(r.target,[".l7-button-control",".l7-popper-content"])||this.hide()}),m(this,"onBtnMouseLeave",()=>{this.setHideTimeout()}),m(this,"onBtnMouseMove",()=>{this.clearHideTimeout(),!this.isShow&&this.show()}),this.button=e,this.option=n,this.init(),n.unique&&Vn.conflictPopperList.push(this)}getPopperDOM(){return this.popperDOM}getIsShow(){return this.isShow}getContent(){return this.content}setContent(e){typeof e=="string"?this.contentDOM.innerHTML=e:e instanceof HTMLElement&&(oe.clearChildren(this.contentDOM),this.contentDOM.appendChild(e)),this.content=e}init(){const{trigger:e}=this.option;this.popperDOM=this.createPopper(),e==="click"?this.button.addEventListener("click",this.onBtnClick):(this.button.addEventListener("mousemove",this.onBtnMouseMove),this.button.addEventListener("mouseleave",this.onBtnMouseLeave),this.popperDOM.addEventListener("mousemove",this.onBtnMouseMove),this.popperDOM.addEventListener("mouseleave",this.onBtnMouseLeave))}destroy(){if(this.button.removeEventListener("click",this.onBtnClick),this.button.removeEventListener("mousemove",this.onBtnMouseMove),this.button.removeEventListener("mousemove",this.onBtnMouseLeave),this.popperDOM.removeEventListener("mousemove",this.onBtnMouseMove),this.popperDOM.removeEventListener("mouseleave",this.onBtnMouseLeave),oe.remove(this.popperDOM),this.option.unique){const e=Vn.conflictPopperList.indexOf(this);e>-1&&Vn.conflictPopperList.splice(e,1)}}resetPopperPosition(){const e={},{container:n,offset:r=[0,0],placement:i}=this.option,[o,s]=r,a=this.button.getBoundingClientRect(),u=n.getBoundingClientRect(),{left:l,right:f,top:c,bottom:h}=oe.getDiffRect(a,u);let d=!1,p=!1;/^(left|right)/.test(i)?(i.includes("left")?e.right=`${a.width+f}px`:i.includes("right")&&(e.left=`${a.width+l}px`),i.includes("start")?e.top=`${c}px`:i.includes("end")?e.bottom=`${h}px`:(e.top=`${c+a.height/2}px`,p=!0,e.transform=`translate(${o}px, calc(${s}px - 50%))`)):/^(top|bottom)/.test(i)&&(i.includes("top")?e.bottom=`${a.height+h}px`:i.includes("bottom")&&(e.top=`${a.height+c}px`),i.includes("start")?e.left=`${l}px`:i.includes("end")?e.right=`${f}px`:(e.left=`${l+a.width/2}px`,d=!0,e.transform=`translate(calc(${o}px - 50%), ${s}px)`)),e.transform=`translate(calc(${o}px - ${d?"50%":"0%"}), calc(${s}px - ${p?"50%":"0%"})`;const _=i.split("-");_.length&&oe.addClass(this.popperDOM,_.map(g=>`l7-popper-${g}`).join(" ")),oe.addStyle(this.popperDOM,oe.css2Style(e))}createPopper(){const{container:e,className:n="",content:r}=this.option,i=oe.create("div",`l7-popper l7-popper-hide ${n}`),o=oe.create("div","l7-popper-content"),s=oe.create("div","l7-popper-arrow");return i.appendChild(o),i.appendChild(s),e.appendChild(i),this.popperDOM=i,this.contentDOM=o,r&&this.setContent(r),i}}m(Vn,"conflictPopperList",[]);const Ky=t=>{ud();const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.classList.add("l7-iconfont"),e.setAttribute("aria-hidden","true");const n=document.createElementNS("http://www.w3.org/2000/svg","use");return n.setAttributeNS("http://www.w3.org/1999/xlink","href",`#${t}`),e.appendChild(n),e},_c=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],Yt=(()=>{if(typeof document>"u")return!1;const t=_c[0],e={};for(const n of _c)if((n==null?void 0:n[1])in document){for(const[i,o]of n.entries())e[t[i]]=o;return e}return!1})(),vc={change:Yt.fullscreenchange,error:Yt.fullscreenerror};let Et={request(t=document.documentElement,e){return new Promise((n,r)=>{const i=()=>{Et.off("change",i),n()};Et.on("change",i);const o=t[Yt.requestFullscreen](e);o instanceof Promise&&o.then(i).catch(r)})},exit(){return new Promise((t,e)=>{if(!Et.isFullscreen){t();return}const n=()=>{Et.off("change",n),t()};Et.on("change",n);const r=document[Yt.exitFullscreen]();r instanceof Promise&&r.then(n).catch(e)})},toggle(t,e){return Et.isFullscreen?Et.exit():Et.request(t,e)},onchange(t){Et.on("change",t)},onerror(t){Et.on("error",t)},on(t,e){const n=vc[t];n&&document.addEventListener(n,e,!1)},off(t,e){const n=vc[t];n&&document.removeEventListener(n,e,!1)},raw:Yt};Object.defineProperties(Et,{isFullscreen:{get:()=>!!document[Yt.fullscreenElement]},element:{enumerable:!0,get:()=>{var t;return(t=document[Yt.fullscreenElement])!==null&&t!==void 0?t:void 0}},isEnabled:{enumerable:!0,get:()=>!!document[Yt.fullscreenEnabled]}});Yt||(Et={isEnabled:!1});class qy extends qr{getDefault(){return{position:ro.BOTTOMLEFT,name:"logo",href:"https://l7.antv.antgroup.com/",img:"https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*GRb1TKp4HcMAAAAAAAAAAAAAARQnAQ"}}onAdd(){const e=oe.create("div","l7-control-logo");return this.setLogoContent(e),e}onRemove(){return null}setOptions(e){super.setOptions(e),this.checkUpdateOption(e,["img","href"])&&(oe.clearChildren(this.container),this.setLogoContent(this.container))}setLogoContent(e){const{href:n,img:r}=this.controlOption,i=oe.create("img");if(i.setAttribute("src",r),i.setAttribute("aria-label","AntV logo"),oe.setUnDraggable(i),n){const o=oe.create("a","l7-control-logo-link");o.target="_blank",o.href=n,o.rel="noopener nofollow",o.setAttribute("rel","noopener nofollow"),o.appendChild(i),e.appendChild(o)}else e.appendChild(i)}}class Qy{constructor(){m(this,"mapService",void 0),m(this,"fontService",void 0)}apply(e,{styleAttributeService:n,mapService:r,fontService:i}){var o=this;this.mapService=r,this.fontService=i,e.hooks.init.tapPromise("DataMappingPlugin",Y(function*(){e.log(Xe.MappingStart,Ze.INIT),o.generateMaping(e,{styleAttributeService:n}),e.log(Xe.MappingEnd,Ze.INIT)})),e.hooks.beforeRenderData.tapPromise("DataMappingPlugin",(function(){var s=Y(function*(a){if(!a)return a;e.dataState.dataMappingNeedUpdate=!1,e.log(Xe.MappingStart,Ze.UPDATE);const u=o.generateMaping(e,{styleAttributeService:n});return e.log(Xe.MappingEnd,Ze.UPDATE),u});return function(a){return s.apply(this,arguments)}})()),e.hooks.beforeRender.tap("DataMappingPlugin",()=>{const s=e.getSource();if(e.layerModelNeedUpdate||!s||!s.inited)return;const a=n.getLayerStyleAttributes()||[],u=n.getLayerStyleAttribute("filter"),{dataArray:l}=s.data;if(Array.isArray(l)&&l.length===0)return;const f=a.filter(h=>h.needRemapping);let c=l;if(u!=null&&u.needRemapping&&u!==null&&u!==void 0&&u.scale&&(c=l.filter(h=>this.applyAttributeMapping(u,h)[0])),f.length){const h=this.mapping(e,f,c,e.getEncodedData());e.setEncodedData(h),e.emit("remapping",null)}})}generateMaping(e,{styleAttributeService:n}){const r=n.getLayerStyleAttributes()||[],i=n.getLayerStyleAttribute("filter"),{dataArray:o}=e.getSource().data,s=r.filter(c=>c.scale!==void 0).filter(c=>c.name!=="filter"),a=i==null?void 0:i.scale;let u=[];if(a)for(let c=0;c<o.length;c++){const h=o[c];this.applyAttributeMapping(i,h)[0]&&u.push(h)}else u=o;const l=e.processData(u),f=this.mapping(e,s,l,void 0);return r.forEach(c=>{c.needRemapping=!1}),this.adjustData2SimpleCoordinates(f),e.setEncodedData(f),e.emit("dataUpdate",null),!0}mapping(e,n,r,i){const o=n.filter(a=>a.scale!==void 0).filter(a=>a.name!=="filter"),s=r.map((a,u)=>{const l=i?i[u]:{},f=W({id:a._id,coordinates:a.coordinates},l);return o.forEach(c=>{let h=this.applyAttributeMapping(c,a);(c.name==="color"||c.name==="stroke")&&(h=h.map(d=>Ce(d))),f[c.name]=Array.isArray(h)&&h.length===1?h[0]:h,c.name==="shape"&&(f.shape=this.fontService.getIconFontKey(f[c.name]))}),f});return n.forEach(a=>{a.needRemapping=!1}),this.adjustData2SimpleCoordinates(s),s}adjustData2SimpleCoordinates(e){e.length>0&&this.mapService.version==="SIMPLE"&&e.map(n=>{n.simpleCoordinate||(n.coordinates=this.unProjectCoordinates(n.coordinates),n.simpleCoordinate=!0)})}unProjectCoordinates(e){if(typeof e[0]=="number")return this.mapService.simpleMapCoord.unproject(e);if(e[0]&&e[0][0]instanceof Array){const n=[];return e.map(r=>{const i=[];r.map(o=>{i.push(this.mapService.simpleMapCoord.unproject(o))}),n.push(i)}),n}else{const n=[];return e.map(r=>{n.push(this.mapService.simpleMapCoord.unproject(r))}),n}}applyAttributeMapping(e,n){var r;if(!e.scale)return[];const i=(e==null||(r=e.scale)===null||r===void 0?void 0:r.scalers)||[],o=[];return i.forEach(({field:a})=>{var u;(n.hasOwnProperty(a)||((u=e.scale)===null||u===void 0?void 0:u.type)==="variable")&&o.push(n[a])}),e.mapping?e.mapping(o):[]}getArrowPoints(e,n){const r=[n[0]-e[0],n[1]-e[1]],i=u0(r);return[e[0]+i[0]*1e-4,e[1]+i[1]*1e-4]}}class Jy{constructor(){m(this,"mapService",void 0)}apply(e){var n=this;this.mapService=e.getContainer().mapService,e.hooks.init.tapPromise("DataSourcePlugin",Y(function*(){e.log(Xe.SourceInitStart,Ze.INIT);let r=e.getSource();if(!r){const{data:i,options:o}=e.sourceOption||e.defaultSourceConfig;r=new Zy(i,o),e.setSource(r)}r.inited?(n.updateClusterData(e),e.log(Xe.SourceInitEnd,Ze.INIT)):yield new Promise(i=>{r.on("update",o=>{o.type==="inited"&&(n.updateClusterData(e),e.log(Xe.SourceInitEnd,Ze.INIT)),i(null)})})})),e.hooks.beforeRenderData.tapPromise("DataSourcePlugin",Y(function*(){const r=n.updateClusterData(e),i=e.dataState.dataSourceNeedUpdate;return e.dataState.dataSourceNeedUpdate=!1,r||i}))}updateClusterData(e){if(e.isTileLayer||e.tileLayer||!e.getSource())return!1;const n=e.getSource(),r=n.cluster,{zoom:i=0}=n.clusterOptions,o=this.mapService.getZoom()-1,s=e.dataState.dataSourceNeedUpdate;return r&&s&&n.updateClusterData(Math.floor(o)),r&&Math.abs(e.clusterZoom-o)>=1?(i!==Math.floor(o)&&n.updateClusterData(Math.floor(o)),e.clusterZoom=o,!0):!1}}function ld(t){let e,n=[];function r(i){return i??e}return r.invert=r,r.domain=r.range=i=>i?(n=i,i):n,r.unknown=i=>i?(e=i,i):e,r.copy=()=>ld().unknown(e),r}function cd(t,e,n=0,r=t.length){for(;n<r;){const i=n+r>>>1;t[i]<e?n=i+1:r=i}return n}function wa(t,e,n){if(t===e)return 0;const r=e-t,i=Math.pow(10,Math.floor(Math.log(r/n)/Math.LN10)),o=n/r*i;return o<=.15?i*10:o<=.35?i*5:o<=.75?i*2:i}function Ua(t,e,n){if(t===e)return 1;const r=e-t,i=Math.abs(r)/Math.max(1,n);let o=Math.pow(10,Math.floor(Math.log(i)/Math.LN10));const s=i/o;return s>=10?o*=10:s>=5?o*=5:s>=2&&(o*=2),r<0?-o:o}function or(t){const e=t.filter(n=>n!=null&&!Number.isNaN(n)&&typeof n=="number");return e.length===0?[0,1]:e.length===1?[e[0],e[0]]:e}function eA(){let t=[0,1],e=[0,1],n=!1;function r(i){const o=t[0],s=t[t.length-1],a=e[0],u=e[e.length-1];if(o===s)return(a+u)/2;let l=(i-o)/(s-o);return n&&(l=Math.max(0,Math.min(1,l))),a+l*(u-a)}return r.domain=function(i){return i===void 0?t.slice():(t=or(i),r)},r.range=function(i){return i===void 0?e.slice():(e=i.slice(),r)},r.invert=function(i){const o=t[0],s=t[t.length-1],a=e[0],u=e[e.length-1];return o+(i-a)/(u-a)*(s-o)},r.ticks=function(i=10){const o=t[0],s=t[t.length-1];if(o===s)return[o];const a=Ua(o,s,i),u=[];let l=Math.floor(o/a);const f=Math.ceil(s/a);for(;l<=f;)u.push(l*a),l++;return u},r.nice=function(i=10){const o=t[0],s=t[t.length-1];if(o===s)return r;const a=wa(o,s,i);return a>0&&(t=[Math.floor(o/a)*a,Math.ceil(s/a)*a]),r},r.clamp=function(i){return i===void 0?n:(n=i,r)},r}function tA(){let t=[0,1],e=[0,1],n=!1,r=1;function i(o){const s=t[0],a=t[t.length-1],u=e[0],l=e[e.length-1];if(s===a)return(u+l)/2;let f=(o-s)/(a-s);return n&&(f=Math.max(0,Math.min(1,f))),f=Math.pow(f,r),u+f*(l-u)}return i.domain=function(o){return o===void 0?t.slice():(t=or(o),i)},i.range=function(o){return o===void 0?e.slice():(e=o.slice(),i)},i.invert=function(o){const s=t[0],a=t[t.length-1],u=e[0],l=e[e.length-1];let f=(o-u)/(l-u);return f=Math.pow(f,1/r),s+f*(a-s)},i.ticks=function(o=10){const s=t[0],a=t[t.length-1];if(s===a)return[s];const u=Ua(s,a,o),l=[];let f=Math.floor(s/u);const c=Math.ceil(a/u);for(;f<=c;)l.push(f*u),f++;return l},i.nice=function(o=10){const s=t[0],a=t[t.length-1];if(s===a)return i;const u=wa(s,a,o);return u>0&&(t=[Math.floor(s/u)*u,Math.ceil(a/u)*u]),i},i.clamp=function(o){return o===void 0?n:(n=o,i)},i.exponent=function(o){return o===void 0?r:(r=o,i)},i}function Vt(t,e){return Math.log(t)/Math.log(e)}function gc(t,e){return Math.pow(e,t)}function nA(){let t=[1,10],e=[0,1],n=!1,r=10;function i(o){const s=t[0],a=t[t.length-1],u=e[0],l=e[e.length-1];if(s===a)return(u+l)/2;const f=Math.abs(s)||1,c=Math.abs(a)||1,h=Math.abs(o)||1;let d=(Vt(h,r)-Vt(f,r))/(Vt(c,r)-Vt(f,r));return n&&(d=Math.max(0,Math.min(1,d))),u+d*(l-u)}return i.domain=function(o){return o===void 0?t.slice():(t=or(o).map(a=>a<=0?1:a),i)},i.range=function(o){return o===void 0?e.slice():(e=o.slice(),i)},i.invert=function(o){const s=t[0],a=t[t.length-1],u=e[0],l=e[e.length-1],f=(o-u)/(l-u),c=Math.abs(s)||1,h=Math.abs(a)||1;return gc(Vt(c,r)+f*(Vt(h,r)-Vt(c,r)),r)},i.ticks=function(o=10){const s=t[0],a=t[t.length-1];if(s===a)return[s];const u=[],l=Math.floor(Vt(Math.abs(s)||1,r)),f=Math.ceil(Vt(Math.abs(a)||1,r));for(let c=l;c<=f;c++)u.push(gc(c,r));return u},i.nice=function(){return i},i.clamp=function(o){return o===void 0?n:(n=o,i)},i.base=function(o){return o===void 0?r:(r=o,i)},i}function qs(t){let e=[],n=t||[],r;const i=new Map;function o(s){let a=i.get(s);if(a===void 0){if(r!==void 0)return r;if(n.length===0)return;a=e.push(s)-1,i.set(s,a)}return n[a%n.length]}return o.domain=function(s){return s===void 0?e.slice():(e=[],i.clear(),s.forEach(a=>{i.has(a)||(i.set(a,e.length),e.push(a))}),o)},o.range=function(s){return s===void 0?n.slice():(n=s.slice(),o)},o.unknown=function(s){return r=s,o},o}function rA(){let t=[0,1],e=[0,1],n=1;function r(i){const o=t[0],s=t[t.length-1];if(o===s)return e[Math.floor(e.length/2)];const a=(i-o)/(s-o),u=Math.max(0,Math.min(n-1,Math.floor(a*n)));return e[u]}return r.domain=function(i){return i===void 0?t.slice():(t=or(i),r)},r.range=function(i){return i===void 0?e.slice():(e=i.slice(),n=Math.max(1,e.length),r)},r.invertExtent=function(i){const o=e.indexOf(i);if(o<0)return[NaN,NaN];const s=t[0],u=(t[t.length-1]-s)/n;return[s+o*u,s+(o+1)*u]},r}function iA(){let t=[],e=[0,1],n=[];function r(o){if(isNaN(o))return e[0];const s=cd(n,o);return e[s]}r.domain=function(o){return o===void 0?t.slice():(t=o.filter(s=>s!=null&&!isNaN(s)&&typeof s=="number").sort((s,a)=>s-a),i(),r)},r.range=function(o){return o===void 0?e.slice():(e=o.slice(),i(),r)},r.invertExtent=function(o){const s=e.indexOf(o);return s<0?[NaN,NaN]:(e.length,s>0?[n[s-1],n[s]]:[t[0],n[0]])},r.quantiles=function(){return n.slice()};function i(){const o=e.length,s=t.length;if(s===0||o===0){n=[];return}n=[];for(let a=1;a<o;a++){const u=a/o,l=(s-1)*u,f=Math.floor(l),c=Math.ceil(l),h=l-f;c>=s?n.push(t[s-1]):n.push(t[f]*(1-h)+t[c]*h)}}return r}function oA(){let t=[.5],e=[0,1];function n(r){const i=cd(t,r);return e[i]}return n.domain=function(r){return r===void 0?t.slice():(t=r.filter(i=>i!=null&&!isNaN(i)&&typeof i=="number"),t.length===0&&(t=[.5]),n)},n.range=function(r){return r===void 0?e.slice():(e=r.slice(),n)},n.invertExtent=function(r){const i=e.indexOf(r);return[i>0?t[i-1]:void 0,i<t.length?t[i]:void 0]},n}function sA(){let t=[0,1],e=i=>i,n=!1;function r(i){const o=t[0],s=t[t.length-1];if(o===s)return e(.5);let a=(i-o)/(s-o);return n&&(a=Math.max(0,Math.min(1,a))),e(a)}return r.domain=function(i){return i===void 0?t.slice():(t=or(i),r)},r.interpolator=function(i){return i===void 0?e:(e=i,r)},r.clamp=function(i){return i===void 0?n:(n=i,r)},r}function aA(){let t=[0,.5,1],e=i=>i,n=!1;function r(i){const o=t[0],s=t[1],a=t[2];let u;return i<s?o===s?e(.5):(u=(i-o)/(s-o),u=n?Math.max(0,u):u,e(.5-u*.5)):s===a?e(.5):(u=(i-s)/(a-s),u=n?Math.min(1,u):u,e(.5+u*.5))}return r.domain=function(i){if(i===void 0)return t.slice();const o=i.filter(s=>s!=null&&!isNaN(s)&&typeof s=="number");if(o.length>=3)t=[o[0],o[1],o[2]];else if(o.length===2){const s=(o[0]+o[1])/2;t=[o[0],s,o[1]]}else o.length===1?t=[o[1],o[0],o[0]+1]:t=[0,.5,1];return r},r.interpolator=function(i){return i===void 0?e:(e=i,r)},r.clamp=function(i){return i===void 0?n:(n=i,r)},r}function uA(){let t=[0,1],e=[0,1],n=!1;function r(i){const o=t[0],s=t[t.length-1],a=e[0],u=e[e.length-1];if(o===s)return(a+u)/2;let l=(i-o)/(s-o);return n&&(l=Math.max(0,Math.min(1,l))),a+l*(u-a)}return r.domain=function(i){return i===void 0?t.slice():(t=or(i),r)},r.range=function(i){return i===void 0?e.slice():(e=i.slice(),r)},r.invert=function(i){const o=t[0],s=t[t.length-1],a=e[0],u=e[e.length-1];return o+(i-a)/(u-a)*(s-o)},r.ticks=function(i=10){const o=t[0],s=t[t.length-1];if(o===s)return[o];const a=Ua(o,s,i),u=[];let l=Math.floor(o/a);const f=Math.ceil(s/a);for(;l<=f;)u.push(l*a),l++;return u},r.nice=function(i=10){const o=t[0],s=t[t.length-1];if(o===s)return r;const a=wa(o,s,i);return a>0&&(t=[Math.floor(o/a)*a,Math.ceil(s/a)*a]),r},r.clamp=function(i){return i===void 0?n:(n=i,r)},r}const{isNil:fs,isString:mc,uniq:lA,extent:Ec}=Le,cA=/^(?:(?!0000)[0-9]{4}([-/.]+)(?:(?:0?[1-9]|1[0-2])\1(?:0?[1-9]|1[0-9]|2[0-8])|(?:0?[13-9]|1[0-2])\1(?:29|30)|(?:0?[13578]|1[02])\1(?:31))|(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:0[48]|[2468][048]|[13579][26])00)([-/.]?)0?2\2(?:29))(\s+([01]|([01][0-9]|2[0-3])):([0-9]|[0-5][0-9]):([0-9]|[0-5][0-9]))?$/,fA={[Ae.LINEAR]:eA,[Ae.POWER]:tA,[Ae.LOG]:nA,[Ae.IDENTITY]:ld,[Ae.SEQUENTIAL]:sA,[Ae.TIME]:uA,[Ae.QUANTILE]:iA,[Ae.QUANTIZE]:rA,[Ae.THRESHOLD]:oA,[Ae.CAT]:qs,[Ae.DIVERGING]:aA};class hA{constructor(){m(this,"scaleOptions",{})}apply(e,{styleAttributeService:n}){var r=this;e.hooks.init.tapPromise("FeatureScalePlugin",Y(function*(){var i;e.log(Xe.ScaleInitStart,Ze.INIT),r.scaleOptions=e.getScaleOptions();const o=n.getLayerStyleAttributes(),s=(i=e.getSource())===null||i===void 0?void 0:i.data.dataArray;Array.isArray(s)&&s.length===0||(r.caculateScalesForAttributes(o||[],s),e.log(Xe.ScaleInitEnd,Ze.INIT))})),e.hooks.beforeRenderData.tapPromise("FeatureScalePlugin",(function(){var i=Y(function*(o){if(!o)return o;e.log(Xe.ScaleInitStart,Ze.UPDATE),r.scaleOptions=e.getScaleOptions();const s=n.getLayerStyleAttributes(),a=e.getSource().data.dataArray;return Array.isArray(a)&&a.length===0||(r.caculateScalesForAttributes(s||[],a),e.log(Xe.ScaleInitEnd,Ze.UPDATE),e.layerModelNeedUpdate=!0),!0});return function(o){return i.apply(this,arguments)}})()),e.hooks.beforeRender.tap("FeatureScalePlugin",()=>{if(e.layerModelNeedUpdate)return;this.scaleOptions=e.getScaleOptions();const i=n.getLayerStyleAttributes(),o=e.getSource().data.dataArray;if(!(Array.isArray(o)&&o.length===0)&&i){const s=i.filter(a=>a.needRescale);s.length&&this.caculateScalesForAttributes(s,o)}})}isNumber(e){return!isNaN(parseFloat(e))&&isFinite(e)}caculateScalesForAttributes(e,n){e.forEach(r=>{if(r.scale){const i=r.scale,o=r.scale.field;i.names=this.parseFields(fs(o)?[]:o);const s=[];i.names.forEach(a=>{var u;s.push(this.createScale(a,r.name,(u=r.scale)===null||u===void 0?void 0:u.values,n))}),s.some(a=>a.type===Nn.VARIABLE)?(i.type=Nn.VARIABLE,s.forEach(a=>{if(!i.callback&&i.values!=="text"){var u;switch((u=a.option)===null||u===void 0?void 0:u.type){case Ae.LOG:case Ae.LINEAR:case Ae.POWER:if(i.values&&i.values.length>2){const f=a.scale.ticks(i.values.length);a.scale.domain(f)}i.values?a.scale.range(i.values):a.scale.range(a.option.domain);break;case Ae.QUANTILE:case Ae.QUANTIZE:case Ae.THRESHOLD:a.scale.range(i.values);break;case Ae.IDENTITY:break;case Ae.CAT:i.values?a.scale.range(i.values):a.scale.range(a.option.domain);break;case Ae.DIVERGING:case Ae.SEQUENTIAL:a.scale.interpolator(o_(i.values));break}}if(i.values==="text"){var l;a.scale.range((l=a.option)===null||l===void 0?void 0:l.domain)}})):(i.type=Nn.CONSTANT,i.defaultValues=s.map((a,u)=>a.scale(i.names[u]))),i.scalers=s.map(a=>({field:a.field,func:a.scale,option:a.option})),r.needRescale=!1}})}parseFields(e){return Array.isArray(e)?e:mc(e)?e.split("*"):[e]}createScale(e,n,r,i){var o,s;const a=this.scaleOptions[n]&&((o=this.scaleOptions[n])===null||o===void 0?void 0:o.field)===e?this.scaleOptions[n]:this.scaleOptions[e],u={field:e,scale:void 0,type:Nn.VARIABLE,option:a};if(!i||!i.length)return a&&a.type?u.scale=this.createDefaultScale(a):(u.scale=qs([e]),u.type=Nn.CONSTANT),u;const l=(s=i.find(f=>!fs(f[e])))===null||s===void 0?void 0:s[e];if(this.isNumber(e)||fs(l)&&!a)u.scale=qs([e]),u.type=Nn.CONSTANT;else{let f=a&&a.type||this.getDefaultType(l);r==="text"&&(f=Ae.CAT),r===void 0&&(f=Ae.IDENTITY),n==="color"&&Array.isArray(r)&&r.length&&r.every(h=>mc(h))&&(f===Ae.LINEAR||f===Ae.POWER||f===Ae.LOG)&&(f=Ae.SEQUENTIAL);const c=this.createScaleConfig(f,e,a,i);u.scale=this.createDefaultScale(c),u.option=c}return u}getDefaultType(e){let n=Ae.LINEAR;return typeof e=="string"&&(n=cA.test(e)?Ae.TIME:Ae.CAT),n}createScaleConfig(e,n,r,i){const o=W(W({},r),{},{type:e});if(o!=null&&o.domain)return o;let s=[];if(e===Ae.QUANTILE){const a=new Map;i==null||i.forEach(u=>{a.set(u._id,u[n])}),s=Array.from(a.values())}else s=(i==null?void 0:i.map(a=>a[n]))||[];if(e===Ae.CAT||e===Ae.IDENTITY)o.domain=lA(s);else if(e===Ae.QUANTILE)o.domain=s;else if(e===Ae.DIVERGING){const a=Ec(s),u=(r==null?void 0:r.neutral)!==void 0?r==null?void 0:r.neutral:(a[0]+a[1])/2;o.domain=[a[0],u,a[1]]}else o.domain=Ec(s);return o}createDefaultScale({type:e,domain:n,unknown:r,clamp:i,nice:o}){const s=fA[e]();return n&&s.domain&&s.domain(n),r&&s.unknown(r),i!==void 0&&s.clamp&&s.clamp(i),o!==void 0&&s.nice&&s.nice(o),s}}class dA{apply(e){e.hooks.beforeRender.tap("LayerAnimateStylePlugin",()=>{e.animateStatus&&e.models.forEach(r=>{r.addUniforms(W({},e.layerModel.getAnimateUniforms()))})})}}let pA=class{apply(e){e.hooks.afterInit.tap("LayerMaskPlugin",()=>{const{maskLayers:n,enableMask:r}=e.getLayerConfig();!e.tileLayer&&n&&n.length>0&&e.updateLayerConfig({mask:r})})}};class _A{build(e){return Y(function*(){e.prepareBuildModel(),yield e.buildModels()})()}initLayerModel(e){var n=this;return Y(function*(){yield n.build(e),e.styleNeedUpdate=!1})()}prepareLayerModel(e){var n=this;return Y(function*(){yield n.build(e),e.styleNeedUpdate=!1})()}apply(e){var n=this;e.hooks.init.tapPromise("LayerModelPlugin",Y(function*(){if(e.getSource().isTile){e.prepareBuildModel();return}e.log(Xe.BuildModelStart,Ze.INIT),yield n.initLayerModel(e),e.log(Xe.BuildModelEnd,Ze.INIT)})),e.hooks.beforeRenderData.tapPromise("LayerModelPlugin",(function(){var r=Y(function*(i){return!i||e.getSource().isTile?!1:(e.log(Xe.BuildModelStart,Ze.UPDATE),yield n.prepareLayerModel(e),e.log(Xe.BuildModelEnd,Ze.UPDATE),!0)});return function(i){return r.apply(this,arguments)}})())}}class vA{apply(e){e.hooks.afterInit.tap("LayerStylePlugin",()=>{const{autoFit:n,fitBoundsOptions:r}=e.getLayerConfig();n&&e.fitBounds(r),e.styleNeedUpdate=!1})}}const gA=["type"],yc={directional:{lights:"u_DirectionalLights",num:"u_NumOfDirectionalLights"},spot:{lights:"u_SpotLights",num:"u_NumOfSpotLights"}},mA={type:"directional",direction:[1,10.5,12],ambient:[.2,.2,.2],diffuse:[.6,.6,.6],specular:[.1,.1,.1]},EA={direction:[0,0,0],ambient:[0,0,0],diffuse:[0,0,0],specular:[0,0,0]},yA={position:[0,0,0],direction:[0,0,0],ambient:[0,0,0],diffuse:[0,0,0],specular:[0,0,0],constant:1,linear:0,quadratic:0,angle:14,exponent:40,blur:5};function AA(t){const e={u_DirectionalLights:new Array(3).fill(W({},EA)),u_NumOfDirectionalLights:0,u_SpotLights:new Array(3).fill(W({},yA)),u_NumOfSpotLights:0};return(!t||!t.length)&&(t=[mA]),t.forEach(n=>{let{type:r="directional"}=n,i=Ut(n,gA);const o=yc[r].lights,s=yc[r].num,a=e[s];e[o][a]=W(W({},e[o][a]),i),e[s]++}),e}class TA{apply(e){e.hooks.beforeRender.tap("LightingPlugin",()=>{const{enableLighting:n}=e.getLayerConfig();n&&e.models.forEach(r=>r.addUniforms(W({},AA())))})}}function fd(t){return t.map(e=>(typeof e=="string"&&(e=[e,{}]),e))}function hd(t,e,n,r){const i=t.multiPassRenderer;return i.add(r("render")),fd(e).forEach(o=>{const[s,a]=o;i.add(n(s),a)}),i.add(n("copy")),i}class SA{constructor(){m(this,"enabled",void 0)}apply(e,{rendererService:n,postProcessingPassFactory:r,normalPassFactory:i}){e.hooks.init.tapPromise("MultiPassRendererPlugin",()=>{const{enableMultiPassRenderer:o,passes:s=[]}=e.getLayerConfig();this.enabled=!!o&&e.getLayerConfig().enableMultiPassRenderer!==!1,this.enabled&&(e.multiPassRenderer=hd(e,s,r,i),e.multiPassRenderer.setRenderFlag(!0))}),e.hooks.beforeRender.tap("MultiPassRendererPlugin",()=>{if(this.enabled){const{width:o,height:s}=n.getViewportSize();e.multiPassRenderer.resize(o,s)}})}}const jt={POSITION:0,POSITION_64LOW:1,COLOR:2,PICKING_COLOR:3,STROKE:4,OPACITY:5,OFFSETS:6,ROTATION:7,ANCHOR:8,MAX:9};function RA(t){switch(t){case"rotation":return{name:"Rotation",type:re.Attribute,descriptor:{name:"a_Rotation",shaderLocation:jt.ROTATION,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{rotation:n=0}=e;return Array.isArray(n)?[n[0]]:[n]}}};case"stroke":return{name:"stroke",type:re.Attribute,descriptor:{name:"a_Stroke",shaderLocation:jt.STROKE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:4,update:e=>{const{stroke:n=[1,1,1,1]}=e;return n}}};case"opacity":return{name:"opacity",type:re.Attribute,descriptor:{name:"a_Opacity",shaderLocation:jt.OPACITY,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{opacity:n=1}=e;return[n]}}};case"offsets":return{name:"offsets",type:re.Attribute,descriptor:{name:"a_Offsets",shaderLocation:jt.OFFSETS,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const{offsets:n}=e;return n}}};case"anchor":return{name:"anchor",type:re.Attribute,descriptor:{name:"a_Anchor",shaderLocation:jt.ANCHOR,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{anchor:n=0}=e;return[n]}}};default:return}}const{isNumber:CA}=Le,Fn={ENCODE:1,HIGHLIGHT:2};class xA{constructor(){m(this,"pickingUniformMap",void 0)}pickOption2Array(){const e=[];return this.pickingUniformMap.forEach(n=>{CA(n)?e.push(n):e.push(...n)}),e}updatePickOption(e,n){Object.keys(e).forEach(s=>{this.pickingUniformMap.set(s,e[s])});const r=n.getLayerConfig().pickingBuffer||0,i=Number(n.getShaderPickStat());this.pickingUniformMap.set("u_PickingBuffer",r),this.pickingUniformMap.set("u_shaderPick",i),n.getPickingUniformBuffer().subData({offset:0,data:this.pickOption2Array()})}apply(e,{styleAttributeService:n}){this.pickingUniformMap=new Map([["u_HighlightColor",[1,0,0,1]],["u_SelectColor",[1,0,0,1]],["u_PickingColor",[0,0,0]],["u_PickingStage",0],["u_CurrentSelectedId",[0,0,0]],["u_PickingThreshold",10],["u_PickingBuffer",0],["u_shaderPick",0],["u_activeMix",0]]),e.hooks.init.tapPromise("PixelPickingPlugin",()=>{const{enablePicking:r}=e.getLayerConfig();n.registerStyleAttribute({name:"pickingColor",type:re.Attribute,descriptor:{name:"a_PickingColor",shaderLocation:jt.PICKING_COLOR,buffer:{data:[],type:y.FLOAT},size:3,update:i=>{const{id:o}=i;return r?qn(o):[0,0,0]}}})}),e.hooks.beforePickingEncode.tap("PixelPickingPlugin",()=>{const{enablePicking:r}=e.getLayerConfig();r&&e.isVisible()&&(this.updatePickOption({u_PickingStage:Fn.ENCODE},e),e.models.forEach(i=>i.addUniforms({u_PickingStage:Fn.ENCODE})))}),e.hooks.afterPickingEncode.tap("PixelPickingPlugin",()=>{const{enablePicking:r}=e.getLayerConfig();r&&e.isVisible()&&(this.updatePickOption({u_PickingStage:Fn.HIGHLIGHT},e),e.models.forEach(i=>i.addUniforms({u_PickingStage:Fn.HIGHLIGHT})))}),e.hooks.beforeHighlight.tap("PixelPickingPlugin",r=>{const{highlightColor:i,activeMix:o=0}=e.getLayerConfig(),s=typeof i=="string"?Ce(i):i||[1,0,0,1];e.updateLayerConfig({pickedFeatureID:yn(new Uint8Array(r))});const a={u_PickingStage:Fn.HIGHLIGHT,u_PickingColor:r,u_HighlightColor:s.map(u=>u*255),u_activeMix:o};this.updatePickOption(a,e),e.models.forEach(u=>u.addUniforms(a))}),e.hooks.beforeSelect.tap("PixelPickingPlugin",r=>{const{selectColor:i,selectMix:o=0}=e.getLayerConfig(),s=typeof i=="string"?Ce(i):i||[1,0,0,1];e.updateLayerConfig({pickedFeatureID:yn(new Uint8Array(r))});const a={u_PickingStage:Fn.HIGHLIGHT,u_PickingColor:r,u_HighlightColor:s.map(u=>u*255),u_activeMix:o,u_CurrentSelectedId:r,u_SelectColor:s.map(u=>u*255)};this.updatePickOption(a,e),e.models.forEach(u=>u.addUniforms(a))})}}const bA=["mvt","geojsonvt","testTile"];function IA(t){const e=t.getSource();return bA.includes(e.parser.type)}class OA{apply(e,{styleAttributeService:n}){e.hooks.init.tapPromise("RegisterStyleAttributePlugin",()=>{IA(e)||this.registerBuiltinAttributes(n,e)})}registerBuiltinAttributes(e,n){if(n.type==="MaskLayer"){this.registerPositionAttribute(e);return}this.registerPositionAttribute(e),this.registerColorAttribute(e)}registerPositionAttribute(e){e.registerStyleAttribute({name:"position",type:re.Attribute,descriptor:{name:"a_Position",shaderLocation:jt.POSITION,buffer:{data:[],type:y.FLOAT},size:3,update:(n,r,i)=>i.length===2?[i[0],i[1],0]:[i[0],i[1],i[2]]}})}registerColorAttribute(e){e.registerStyleAttribute({name:"color",type:re.Attribute,descriptor:{name:"a_Color",shaderLocation:jt.COLOR,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:4,update:n=>{const{color:r}=n;return!r||!r.length?[1,1,1,1]:r}}})}}class MA{constructor(){m(this,"cameraService",void 0),m(this,"coordinateSystemService",void 0),m(this,"rendererService",void 0),m(this,"mapService",void 0),m(this,"layerService",void 0)}apply(e,{rendererService:n,mapService:r,layerService:i,coordinateSystemService:o,cameraService:s}){this.rendererService=n,this.mapService=r,this.layerService=i,this.coordinateSystemService=o,this.cameraService=s;let a;this.rendererService.uniformBuffers[0]||(a=this.rendererService.createBuffer({data:new Float32Array(96),isUBO:!0,label:"renderUniformBuffer"}),this.rendererService.uniformBuffers[0]=a),e.hooks.beforeRender.tap("ShaderUniformPlugin",()=>{const l=e.getRelativeOrigin&&e.getRelativeOrigin()||[0,0];this.coordinateSystemService.refresh(),l&&(Math.abs(l[0])>1e-4||Math.abs(l[1])>1e-4)&&this.coordinateSystemService.getCoordinateSystem()===2&&this.coordinateSystemService.setViewportCenter(l);const{width:c,height:h}=this.rendererService.getViewportSize(),{data:d,uniforms:p}=this.generateUBO(c,h,l);this.layerService.alreadyInRendering&&this.rendererService.uniformBuffers[0]&&this.rendererService.uniformBuffers[0].subData({offset:0,data:d}),this.rendererService.queryVerdorInfo()==="WebGL1"&&e.models.forEach(g=>{g.addUniforms(W(W({},p),{},{u_PickingBuffer:e.getLayerConfig().pickingBuffer||0,u_shaderPick:Number(e.getShaderPickStat())}))})})}generateUBO(e,n,r){const i=this.cameraService.getProjectionMatrix(),o=this.cameraService.getViewMatrix(),s=this.cameraService.getViewProjectionMatrix(),a=this.cameraService.getModelMatrix(),u=this.coordinateSystemService.getViewportCenterProjection(),l=this.coordinateSystemService.getPixelsPerDegree(),f=this.cameraService.getZoom(),c=this.coordinateSystemService.getPixelsPerDegree2(),h=this.cameraService.getZoomScale(),d=this.coordinateSystemService.getPixelsPerMeter(),p=this.coordinateSystemService.getCoordinateSystem(),_=this.cameraService.getCameraPosition(),g=window.devicePixelRatio,A=this.coordinateSystemService.getViewportCenter(),T=[e,n],x=this.cameraService.getFocalDistance(),P=r&&r.length>=2?[r[0],r[1]]:[0,0],B=[];return B.push(...o),B.push(...i),B.push(...s),B.push(...a),B.push(...u),B.push(...l),B.push(f),B.push(...c),B.push(h),B.push(...d),B.push(p),B.push(..._),B.push(g),B.push(...A),B.push(...T),B.push(x),B.push(0),B.push(...P),B.push(0),{data:B,uniforms:{[_n.ProjectionMatrix]:i,[_n.ViewMatrix]:o,[_n.ViewProjectionMatrix]:s,[_n.Zoom]:f,[_n.ZoomScale]:h,[_n.FocalDistance]:x,[_n.CameraPosition]:_,[Pn.CoordinateSystem]:p,[Pn.ViewportCenter]:A,[Pn.ViewportCenterProjection]:u,[Pn.PixelsPerDegree]:l,[Pn.PixelsPerDegree2]:c,[Pn.PixelsPerMeter]:d,u_ViewportSize:T,u_ModelMatrix:a,u_DevicePixelRatio:g,u_RelativeOrigin:P}}}}class PA{apply(e){e.hooks.beforeRender.tap("UpdateModelPlugin",()=>{e.layerModel&&e.layerModel.needUpdate().then(n=>{n&&e.renderLayers()})}),e.hooks.afterRender.tap("UpdateModelPlugin",()=>{e.layerModelNeedUpdate=!1})}}class NA{apply(e,{styleAttributeService:n}){e.hooks.init.tapPromise("UpdateStyleAttributePlugin",()=>{this.initStyleAttribute(e,{styleAttributeService:n})}),e.hooks.beforeRender.tap("UpdateStyleAttributePlugin",()=>{e.layerModelNeedUpdate||e.inited&&this.updateStyleAttribute(e,{styleAttributeService:n})})}updateStyleAttribute(e,{styleAttributeService:n}){const r=n.getLayerStyleAttributes()||[],i=n.getLayerStyleAttribute("filter");if(i&&i.needRegenerateVertices){e.layerModelNeedUpdate=!0,r.forEach(o=>o.needRegenerateVertices=!1);return}r.filter(o=>o.needRegenerateVertices).forEach(o=>{n.updateAttributeByFeatureRange(o.name,e.getEncodedData(),o.featureRange.startIndex,o.featureRange.endIndex,e),o.needRegenerateVertices=!1})}initStyleAttribute(e,{styleAttributeService:n}){(n.getLayerStyleAttributes()||[]).filter(i=>i.needRegenerateVertices).forEach(i=>{n.updateAttributeByFeatureRange(i.name,e.getEncodedData(),i.featureRange.startIndex,i.featureRange.endIndex),i.needRegenerateVertices=!1})}}function FA(){return[new Jy,new OA,new hA,new Qy,new vA,new pA,new NA,new PA,new SA,new MA,new dA,new TA,new xA,new _A]}const dd={[nn.additive]:{enable:!0,func:{srcRGB:y.ONE,dstRGB:y.ONE,srcAlpha:1,dstAlpha:1}},[nn.none]:{enable:!1},[nn.normal]:{enable:!0,func:{srcRGB:y.SRC_ALPHA,dstRGB:y.ONE_MINUS_SRC_ALPHA,srcAlpha:1,dstAlpha:1}},[nn.subtractive]:{enable:!0,func:{srcRGB:y.ONE,dstRGB:y.ONE,srcAlpha:y.ZERO,dstAlpha:y.ONE_MINUS_SRC_COLOR},equation:{rgb:y.FUNC_SUBTRACT,alpha:y.FUNC_SUBTRACT}},[nn.max]:{enable:!0,func:{srcRGB:y.ONE,dstRGB:y.ONE},equation:{rgb:y.MAX_EXT}},[nn.min]:{enable:!0,func:{srcRGB:y.ONE,dstRGB:y.ONE},equation:{rgb:y.MIN_EXT}}};class BA{constructor(e){m(this,"layer",void 0),this.layer=e}pickRender(e){const r=this.layer.getContainer().layerService,i=this.layer;if(i.tileLayer)return i.tileLayer.pickRender(e);i.hooks.beforePickingEncode.call(),r.renderTileLayerMask(i),i.renderModels({ispick:!0}),i.hooks.afterPickingEncode.call()}pick(e,n){var r=this;return Y(function*(){const o=r.layer.getContainer().pickingService;return e.type==="RasterLayer"?r.pickRasterLayer(e,n):(r.pickRender(n),o.pickFromPickingFBO(e,n))})()}pickRasterLayer(e,n,r){const i=this.layer.getContainer(),o=i.pickingService,s=i.mapService,a=this.layer.getOriginalExtent(),u=a[0]!==0||a[2]!==0?a:this.layer.getSource().extent,l=r0(n.lngLat,u),f={x:n.x,y:n.y,type:n.type,lngLat:n.lngLat,target:n,rasterValue:null},c=r||e;if(l){const h=this.readRasterValue(e,u,s,n.x,n.y);return f.rasterValue=h,o.triggerHoverOnLayer(c,f),!0}else return f.type=n.type==="mousemove"?"mouseout":"un"+n.type,o.triggerHoverOnLayer(c,W(W({},f),{},{type:"unpick"})),o.triggerHoverOnLayer(c,f),!1}readRasterValue(e,n,r,i,o){const s=e.getSource().data.dataArray[0],[a=0,u=0,l=10,f=-10]=n,c=r.lngLatToContainer([a,u]),h=r.lngLatToContainer([l,f]),d=h.x-c.x,p=c.y-h.y,_=[(i-c.x)/d,(o-h.y)/p],g=s.width||1,A=s.height||1,T=Math.floor(_[0]*g),x=Math.floor(_[1]*A),P=Math.max(0,x-1)*g+T;return s.data[P]}selectFeature(e){const n=this.layer,[r,i,o]=e;n.hooks.beforeSelect.call([r,i,o])}highlightPickedFeature(e){const[n,r,i]=e;this.layer.hooks.beforeHighlight.call([n,r,i])}getFeatureById(e){return this.layer.getSource().getFeatureById(e)}}class DA{constructor(e){m(this,"layer",void 0),m(this,"rendererService",void 0),m(this,"colorTexture",void 0),m(this,"key",void 0),this.layer=e;const n=this.layer.getContainer();this.rendererService=n.rendererService}getColorTexture(e,n){const r=this.getTextureKey(e,n);return this.key===r?this.colorTexture:(this.createColorTexture(e,n),this.key=r,this.colorTexture)}createColorTexture(e,n){const{createTexture2D:r}=this.rendererService,i=this.getColorRampBar(e,n),o=r({data:new Uint8Array(i.data),width:i.width,height:i.height,flipY:!1,unorm:!0});return this.colorTexture=o,o}setColorTexture(e,n,r){this.key=this.getTextureKey(n,r),this.colorTexture=e}destroy(){var e;(e=this.colorTexture)===null||e===void 0||e.destroy()}getColorRampBar(e,n){switch(e.type){case"cat":return u_(e);case"quantize":return l_(e);case"custom":return c_(e,n);case"linear":return a_(e,n);default:return s_(e)}}getTextureKey(e,n){var r;return`${e.colors.join("_")}_${e==null||(r=e.positions)===null||r===void 0?void 0:r.join("_")}_${e.type}_${n==null?void 0:n.join("_")}`}}const LA=["passes"],wA=["moduleName","vertexShader","fragmentShader","defines","inject","triangulation","styleOption","pickingEnabled"],{isEqual:hs,isFunction:Ac,isNumber:Tc,isObject:je,isPlainObject:UA,isUndefined:kA}=Le;let Sc=0;class sr extends ot.EventEmitter{get shaderModuleService(){return this.container.shaderModuleService}get cameraService(){return this.container.cameraService}get coordinateService(){return this.container.coordinateSystemService}get iconService(){return this.container.iconService}get fontService(){return this.container.fontService}get pickingService(){return this.container.pickingService}get rendererService(){return this.container.rendererService}get layerService(){return this.container.layerService}get debugService(){return this.container.debugService}get interactionService(){return this.container.interactionService}get mapService(){var e;return(e=this.container)===null||e===void 0?void 0:e.mapService}get normalPassFactory(){return this.container.normalPassFactory}constructor(e={}){super(),m(this,"id",`${Sc++}`),m(this,"name",`${Sc}`),m(this,"parent",void 0),m(this,"coordCenter",void 0),m(this,"type",void 0),m(this,"visible",!0),m(this,"zIndex",0),m(this,"minZoom",void 0),m(this,"maxZoom",void 0),m(this,"inited",!1),m(this,"layerModelNeedUpdate",!1),m(this,"pickedFeatureID",null),m(this,"selectedFeatureID",null),m(this,"styleNeedUpdate",!1),m(this,"rendering",void 0),m(this,"forceRender",!1),m(this,"clusterZoom",0),m(this,"layerType",void 0),m(this,"triangulation",void 0),m(this,"layerPickService",void 0),m(this,"textureService",void 0),m(this,"defaultSourceConfig",{data:[],options:{parser:{type:"json"}}}),m(this,"dataState",{dataSourceNeedUpdate:!1,dataMappingNeedUpdate:!1,filterNeedUpdate:!1,featureScaleNeedUpdate:!1,StyleAttrNeedUpdate:!1}),m(this,"hooks",{init:new Xp,afterInit:new cu,beforeRender:new cu,beforeRenderData:new Wp,afterRender:new Lt,beforePickingEncode:new Lt,afterPickingEncode:new Lt,beforeHighlight:new Lt,afterHighlight:new Lt,beforeSelect:new Lt,afterSelect:new Lt,beforeDestroy:new Lt,afterDestroy:new Lt}),m(this,"models",[]),m(this,"multiPassRenderer",void 0),m(this,"plugins",void 0),m(this,"startInit",!1),m(this,"sourceOption",void 0),m(this,"layerModel",void 0),m(this,"shapeOption",void 0),m(this,"tileLayer",void 0),m(this,"layerChildren",[]),m(this,"masks",[]),m(this,"configService",qh),m(this,"styleAttributeService",void 0),m(this,"layerSource",void 0),m(this,"postProcessingPassFactory",void 0),m(this,"animateOptions",{enable:!1}),m(this,"relativeOrigin",[0,0]),m(this,"originalExtent",[0,0,0,0]),m(this,"absoluteDataArray",[]),m(this,"container",void 0),m(this,"encodedData",void 0),m(this,"currentPickId",null),m(this,"rawConfig",void 0),m(this,"needUpdateConfig",void 0),m(this,"encodeStyleAttribute",{}),m(this,"enableShaderEncodeStyles",[]),m(this,"enableDataEncodeStyles",[]),m(this,"pendingStyleAttributes",[]),m(this,"scaleOptions",{}),m(this,"animateStartTime",0),m(this,"animateStatus",!1),m(this,"isDestroyed",!1),m(this,"uniformBuffers",[]),m(this,"encodeDataLength",0),m(this,"sourceEvent",()=>{this.dataState.dataSourceNeedUpdate=!0,this.processRelativeCoordinates();const n=this.getLayerConfig();n&&n.autoFit&&this.fitBounds(n.fitBoundsOptions),this.layerSource.getSourceCfg().autoRender&&setTimeout(()=>{this.reRender()},10)}),this.name=e.name||this.id,this.zIndex=e.zIndex||0,this.rawConfig=e,this.masks=e.maskLayers||[]}addMask(e){this.masks.push(e),this.updateLayerConfig({maskLayers:this.masks}),this.enableMask()}removeMask(e){const n=this.masks.indexOf(e);n>-1&&this.masks.splice(n,1),this.updateLayerConfig({maskLayers:this.masks})}disableMask(){this.updateLayerConfig({enableMask:!1})}enableMask(){this.updateLayerConfig({enableMask:!0})}addMaskLayer(e){this.masks.push(e)}removeMaskLayer(e){const n=this.masks.indexOf(e);n>-1&&this.masks.splice(n,1),e.destroy()}getAttribute(e){return this.styleAttributeService.getLayerStyleAttribute(e)}getLayerConfig(){return this.configService.getLayerConfig(this.id)}updateLayerConfig(e){if(Object.keys(e).map(n=>{n in this.rawConfig&&(this.rawConfig[n]=e[n])}),!this.startInit)this.needUpdateConfig=W(W({},this.needUpdateConfig),e);else{const n=this.container.id;this.configService.setLayerConfig(n,this.id,W(W(W({},this.configService.getLayerConfig(this.id)),this.needUpdateConfig),e)),this.needUpdateConfig={}}}setContainer(e){this.container=e}getContainer(){return this.container}addPlugin(e){return this.plugins.push(e),this}init(){var e=this;return Y(function*(){const n=e.container.id;e.startInit=!0,e.configService.setLayerConfig(n,e.id,e.rawConfig),e.layerType=e.rawConfig.layerType;const{enableMultiPassRenderer:r,passes:i}=e.getLayerConfig();r&&i!==null&&i!==void 0&&i.length&&i.length>0&&e.mapService.on("mapAfterFrameChange",()=>{e.renderLayers()}),e.postProcessingPassFactory=e.container.postProcessingPassFactory,e.styleAttributeService=e.container.styleAttributeService,r&&(e.multiPassRenderer=e.container.multiPassRenderer,e.multiPassRenderer.setLayer(e)),e.pendingStyleAttributes.forEach(({attributeName:o,attributeField:s,attributeValues:a,updateOptions:u})=>{e.styleAttributeService.updateStyleAttribute(o,{scale:W({field:s},e.splitValuesAndCallbackInAttribute(a,s?void 0:e.getLayerConfig()[o]))},u)}),e.pendingStyleAttributes=[],e.plugins=FA();for(const o of e.plugins)o.apply(e,e.container);e.layerPickService=new BA(e),e.textureService=new DA(e),e.log(Xe.LayerInitStart),yield e.hooks.init.promise(),e.log(Xe.LayerInitEnd),e.inited=!0,e.emit("inited",{target:e,type:"inited"}),e.emit("add",{target:e,type:"add"}),e.hooks.afterInit.call()})()}log(e,n="init"){var r;if(this.tileLayer||this.isTileLayer)return;const i=`${this.id}.${n}.${e}`,o={id:this.id,type:this.type};(r=this.debugService)===null||r===void 0||r.log(i,o)}updateModelData(e){e.attributes&&e.elements?this.models.map(n=>{n.updateAttributesAndElements(e.attributes,e.elements)}):console.warn("data error")}setLayerPickService(e){this.layerPickService=e}prepareBuildModel(){Object.keys(this.needUpdateConfig||{}).length!==0&&this.updateLayerConfig({});const{animateOption:e}=this.getLayerConfig();e!=null&&e.enable&&(this.layerService.startAnimate(),this.animateStatus=!0)}color(e,n,r){return this.updateStyleAttribute("color",e,n,r),this}texture(e,n,r){return this.updateStyleAttribute("texture",e,n,r),this}rotate(e,n,r){return this.updateStyleAttribute("rotate",e,n,r),this}size(e,n,r){return this.updateStyleAttribute("size",e,n,r),this}filter(e,n,r){const i=this.updateStyleAttribute("filter",e,n,r);return this.dataState.dataSourceNeedUpdate=i&&this.inited,this}shape(e,n,r){this.shapeOption={field:e,values:n};const i=this.updateStyleAttribute("shape",e,n,r);return this.dataState.dataSourceNeedUpdate=i&&this.inited,this}label(e,n,r){return this.pendingStyleAttributes.push({attributeName:"label",attributeField:e,attributeValues:n,updateOptions:r}),this}animate(e){let n={};return je(e)?(n.enable=!0,n=W(W({},n),e)):n.enable=e,this.updateLayerConfig({animateOption:n}),this}source(e,n){return(e==null?void 0:e.type)==="source"?(this.setSource(e),this):(this.sourceOption={data:e,options:n},this.clusterZoom=0,this)}setData(e,n){return this.inited?(this.dataUpdatelog(),this.layerSource.setData(e,n)):this.on("inited",()=>{this.dataUpdatelog(),this.layerSource.setData(e,n)}),this}dataUpdatelog(){this.log(Xe.SourceInitStart,Ze.UPDATE),this.layerSource.once("update",()=>{this.log(Xe.SourceInitEnd,Ze.UPDATE)})}style(e){const{passes:n}=e,r=Ut(e,LA);n&&fd(n).forEach(o=>{const s=this.multiPassRenderer.getPostProcessor().getPostProcessingPassByName(o[0]);s&&s.updateOptions(o[1])}),r.borderColor&&(r.stroke=r.borderColor),r.borderWidth&&(r.strokeWidth=r.borderWidth);const i=r;return Object.keys(r).forEach(o=>{const s=r[o];Array.isArray(s)&&s.length===2&&!Tc(s[0])&&!Tc(s[1])&&(i[o]={field:s[0],value:s[1]})}),this.encodeStyle(i),this.updateLayerConfig(i),this}encodeStyle(e){Object.keys(e).forEach(n=>{[...this.enableShaderEncodeStyles,...this.enableDataEncodeStyles].includes(n)&&UA(e[n])&&(e[n].field||e[n].value)&&!hs(this.encodeStyleAttribute[n],e[n])?(this.encodeStyleAttribute[n]=e[n],this.updateStyleAttribute(n,e[n].field,e[n].value),this.inited&&(this.dataState.dataMappingNeedUpdate=!0)):this.encodeStyleAttribute[n]&&(delete this.encodeStyleAttribute[n],this.dataState.dataSourceNeedUpdate=!0)})}scale(e,n){const r=W({},this.scaleOptions);if(je(e)?this.scaleOptions=W(W({},this.scaleOptions),e):this.scaleOptions[e]=n,this.styleAttributeService&&!hs(r,this.scaleOptions)){const i=je(e)?e:{[e]:n};this.styleAttributeService.updateScaleAttribute(i)}return this}renderLayers(){this.rendering=!0,this.layerService.reRender(),this.rendering=!1}prerender(){}render(e={}){return this.tileLayer?(this.tileLayer.render(),this):(this.layerService.beforeRenderData(this),this.encodeDataLength<=0&&!this.forceRender?this:(this.renderModels(e),this))}renderMultiPass(){var e=this;return Y(function*(){e.encodeDataLength<=0&&!e.forceRender||(e.multiPassRenderer&&e.multiPassRenderer.getRenderFlag()?yield e.multiPassRenderer.render():e.renderModels())})()}active(e){const n={};return n.enableHighlight=je(e)?!0:e,je(e)?(n.enableHighlight=!0,e.color&&(n.highlightColor=e.color),e.mix&&(n.activeMix=e.mix)):n.enableHighlight=!!e,this.updateLayerConfig(n),this}setActive(e,n){if(je(e)){const{x:r=0,y:i=0}=e;this.updateLayerConfig({highlightColor:je(n)?n.color:this.getLayerConfig().highlightColor,activeMix:je(n)?n.mix:this.getLayerConfig().activeMix}),this.pick({x:r,y:i})}else this.updateLayerConfig({pickedFeatureID:e,highlightColor:je(n)?n.color:this.getLayerConfig().highlightColor,activeMix:je(n)?n.mix:this.getLayerConfig().activeMix}),this.hooks.beforeHighlight.call(qn(e)).then(()=>{setTimeout(()=>{this.reRender()},1)})}select(e){const n={};return n.enableSelect=je(e)?!0:e,je(e)?(n.enableSelect=!0,e.color&&(n.selectColor=e.color),e.mix&&(n.selectMix=e.mix)):n.enableSelect=!!e,this.updateLayerConfig(n),this}setSelect(e,n){if(je(e)){const{x:r=0,y:i=0}=e;this.updateLayerConfig({selectColor:je(n)?n.color:this.getLayerConfig().selectColor,selectMix:je(n)?n.mix:this.getLayerConfig().selectMix}),this.pick({x:r,y:i})}else this.updateLayerConfig({pickedFeatureID:e,selectColor:je(n)?n.color:this.getLayerConfig().selectColor,selectMix:je(n)?n.mix:this.getLayerConfig().selectMix}),this.hooks.beforeSelect.call(qn(e)).then(()=>{setTimeout(()=>{this.reRender()},1)})}setBlend(e){return this.updateLayerConfig({blend:e}),this.reRender(),this}show(){return this.updateLayerConfig({visible:!0}),this.reRender(),this.emit("show"),this}hide(){return this.updateLayerConfig({visible:!1}),this.reRender(),this.emit("hide"),this}setIndex(e){return this.zIndex=e,this.layerService.updateLayerRenderList(),this.layerService.renderLayers(),this}setCurrentPickId(e){this.currentPickId=e}getCurrentPickId(){return this.currentPickId}setCurrentSelectedId(e){this.selectedFeatureID=e}getCurrentSelectedId(){return this.selectedFeatureID}isVisible(){const e=this.mapService.getZoom(),{visible:n,minZoom:r=-1/0,maxZoom:i=1/0}=this.getLayerConfig();return!!n&&e>=r&&e<i}setMultiPass(e,n){if(this.updateLayerConfig({enableMultiPassRenderer:e}),n&&this.updateLayerConfig({passes:n}),e){const{passes:r=[]}=this.getLayerConfig();this.multiPassRenderer=hd(this,r,this.postProcessingPassFactory,this.normalPassFactory),this.multiPassRenderer.setRenderFlag(!0);const{width:i,height:o}=this.rendererService.getViewportSize();this.multiPassRenderer.resize(i,o)}return this}setMinZoom(e){return this.updateLayerConfig({minZoom:e}),this}getMinZoom(){const{minZoom:e}=this.getLayerConfig();return e}getMaxZoom(){const{maxZoom:e}=this.getLayerConfig();return e}get(e){return this.getLayerConfig()[e]}setMaxZoom(e){return this.updateLayerConfig({maxZoom:e}),this}setAutoFit(e){return this.updateLayerConfig({autoFit:e}),this}fitBounds(e){if(!this.inited)return this.updateLayerConfig({autoFit:!0}),this;const r=this.getSource().extent;return r.some(o=>Math.abs(o)===1/0)?this:(this.mapService.fitBounds([[r[0],r[1]],[r[2],r[3]]],e),this)}destroy(e=!0){var n,r,i,o,s;if(this.isDestroyed)return;(n=this.layerModel)===null||n===void 0||n.uniformBuffers.forEach(u=>{u.destroy()}),this.layerChildren.map(u=>u.destroy(!1)),this.layerChildren=[];const{maskfence:a}=this.getLayerConfig();a&&(this.masks.map(u=>u.destroy(!1)),this.masks=[]),this.hooks.beforeDestroy.call(),this.layerSource.off("update",this.sourceEvent),(r=this.multiPassRenderer)===null||r===void 0||r.destroy(),this.textureService.destroy(),this.styleAttributeService.clearAllAttributes(),this.hooks.afterDestroy.call(),(i=this.layerModel)===null||i===void 0||i.clearModels(e),(o=this.tileLayer)===null||o===void 0||o.destroy(),this.models=[],(s=this.debugService)===null||s===void 0||s.removeLog(this.id),this.emit("remove",{target:this,type:"remove"}),this.emit("destroy",{target:this,type:"destroy"}),this.removeAllListeners(),this.isDestroyed=!0}clear(){this.styleAttributeService.clearAllAttributes()}clearModels(){var e;this.models.forEach(n=>n.destroy()),(e=this.layerModel)===null||e===void 0||e.clearModels(),this.models=[]}isDirty(){return!!(this.styleAttributeService.getLayerStyleAttributes()||[]).filter(e=>e.needRescale||e.needRemapping||e.needRegenerateVertices).length}setSource(e){if(this.layerSource&&this.layerSource.off("update",this.sourceEvent),this.layerSource=e,this.clusterZoom=0,this.inited&&this.layerSource.cluster){const n=this.mapService.getZoom();this.layerSource.updateClusterData(n)}this.layerSource.inited&&this.sourceEvent(),this.layerSource.on("update",({type:n})=>{if(this.coordCenter===void 0){const r=this.layerSource.center;this.coordCenter=r}if(n==="update"){if(this.tileLayer){this.tileLayer.reload();return}this.sourceEvent()}n==="inited"&&this.processRelativeCoordinates()})}getSource(){return this.layerSource}getScaleOptions(){return this.scaleOptions}setEncodedData(e){this.encodedData=e,this.encodeDataLength=e.length}getEncodedData(){return this.encodedData}getScale(e){return this.styleAttributeService.getLayerAttributeScale(e)}getLegend(e){var n,r,i;const o=this.styleAttributeService.getLayerStyleAttribute(e),s=(o==null||(n=o.scale)===null||n===void 0?void 0:n.scalers)||[];return{type:(r=s[0])===null||r===void 0||(r=r.option)===null||r===void 0?void 0:r.type,field:(i=s[0])===null||i===void 0?void 0:i.field,items:this.getLegendItems(e)}}getLegendItems(e){const n=this.styleAttributeService.getLayerAttributeScale(e);return n?n.invertExtent?n.range().map(i=>({value:n.invertExtent(i),[e]:i})):n.ticks?n.ticks().map(i=>({value:i,[e]:n(i)})):n!=null&&n.domain?n.domain().filter(i=>!kA(i)).map(i=>({value:i,[e]:n(i)})):[]:[]}pick({x:e,y:n}){this.interactionService.triggerHover({x:e,y:n})}boxSelect(e,n){this.pickingService.boxPickLayer(this,e,n)}buildLayerModel(e){var n=this;return Y(function*(){const{moduleName:r,vertexShader:i,fragmentShader:o,defines:s,inject:a,triangulation:u,styleOption:l,pickingEnabled:f=!0}=e,c=Ut(e,wA);n.shaderModuleService.registerModule(r,{vs:i,fs:o,defines:s,inject:a});const{vs:h,fs:d,uniforms:p}=n.shaderModuleService.getModule(r),{createModel:_}=n.rendererService;return new Promise(g=>{const{attributes:A,elements:T,count:x}=n.styleAttributeService.createAttributesAndIndices(n.encodedData,u,l,n),P=[...n.layerModel.uniformBuffers,...n.rendererService.uniformBuffers];f&&P.push(n.getPickingUniformBuffer());const B=W({attributes:A,uniforms:p,fs:d,vs:h,elements:T,blend:dd[nn.normal],uniformBuffers:P,textures:n.layerModel.textures},c);x&&(B.count=x);const D=_(B);g(D)})})()}createAttributes(e){const{triangulation:n}=e,{attributes:r}=this.styleAttributeService.createAttributes(this.encodedData,n);return r}getTime(){return this.layerService.clock.getDelta()}setAnimateStartTime(){this.animateStartTime=this.layerService.clock.getElapsedTime()}stopAnimate(){this.animateStatus&&(this.layerService.stopAnimate(),this.animateStatus=!1,this.updateLayerConfig({animateOption:{enable:!1}}))}getLayerAnimateTime(){return this.layerService.clock.getElapsedTime()-this.animateStartTime}needPick(e){const{enableHighlight:n=!0,enableSelect:r=!0}=this.getLayerConfig();let i=this.eventNames().indexOf(e)!==-1||this.eventNames().indexOf("un"+e)!==-1;return(e==="click"||e==="dblclick")&&r&&(i=!0),e==="mousemove"&&(n||this.eventNames().indexOf("mouseenter")!==-1||this.eventNames().indexOf("unmousemove")!==-1||this.eventNames().indexOf("mouseout")!==-1)&&(i=!0),this.isVisible()&&i}buildModels(){return Y(function*(){throw new Error("Method not implemented.")})()}rebuildModels(){var e=this;return Y(function*(){yield e.buildModels()})()}renderMulPass(e){return Y(function*(){yield e.render()})()}renderModels(e={}){return this.encodeDataLength<=0&&!this.forceRender?(this.clearModels(),this):(this.hooks.beforeRender.call(),this.models.forEach(n=>{n.draw({uniforms:this.layerModel.getUninforms(),blend:this.layerModel.getBlend(),stencil:this.layerModel.getStencil(e),textures:this.layerModel.textures},(e==null?void 0:e.ispick)||!1)}),this.hooks.afterRender.call(),this)}updateStyleAttribute(e,n,r,i){const o=this.configService.getAttributeConfig(this.id)||{};return hs(o[e],{field:n,values:r})?!1:(["color","size","texture","rotate","filter","label","shape"].indexOf(e)!==-1&&this.configService.setAttributeConfig(this.id,{[e]:{field:n,values:r}}),this.startInit?this.styleAttributeService.updateStyleAttribute(e,{scale:W({field:n},this.splitValuesAndCallbackInAttribute(r,this.getLayerConfig()[n]))},i):this.pendingStyleAttributes.push({attributeName:e,attributeField:n,attributeValues:r,updateOptions:i}),!0)}getLayerAttributeConfig(){return this.configService.getAttributeConfig(this.id)}getShaderPickStat(){return this.layerService.getShaderPickStat()}setEarthTime(e){console.warn("empty fn")}processData(e){return e}getModelType(){throw new Error("Method not implemented.")}getDefaultConfig(){return{}}processRelativeCoordinates(){const e=this.getLayerConfig();if(!(e==null?void 0:e.enableRelativeCoordinates)||!this.layerSource||!this.layerSource.data)return;this.absoluteDataArray=[...this.layerSource.data.dataArray];const r=Yy(this.layerSource.data.dataArray,{enableRelativeCoordinates:!0});this.layerSource.data.dataArray=r.dataArray,this.relativeOrigin=r.relativeOrigin,this.originalExtent=r.originalExtent}getAbsoluteData(){return this.absoluteDataArray}getRelativeOrigin(){return this.relativeOrigin}getOriginalExtent(){return this.originalExtent}initLayerModels(){var e=this;return Y(function*(){e.models.forEach(r=>r.destroy()),e.models=[],e.uniformBuffers.forEach(r=>{r.destroy()}),e.uniformBuffers=[];const n=e.rendererService.createBuffer({data:new Float32Array(20).fill(0),isUBO:!0,label:"pickingUniforms"});e.uniformBuffers.push(n),e.models=yield e.layerModel.initModels()})()}getPickingUniformBuffer(){return this.uniformBuffers[0]}reRender(){this.inited&&this.layerService.reRender()}splitValuesAndCallbackInAttribute(e){return{values:Ac(e)?void 0:e,callback:Ac(e)?e:void 0}}}function zA(t,e){return{enable:t,mask:255,func:{cmp:y.EQUAL,ref:e?1:0,mask:1}}}function Rc(t){return t.maskOperation===Mo.OR?{enable:!0,mask:255,func:{cmp:y.ALWAYS,ref:1,mask:255},opFront:{fail:y.KEEP,zfail:y.REPLACE,zpass:y.REPLACE}}:{enable:!0,mask:255,func:{cmp:t.stencilType===mn.SINGLE||t.stencilIndex===0?y.ALWAYS:y.LESS,ref:t.stencilType===mn.SINGLE?1:t.stencilIndex===0?2:1,mask:255},opFront:{fail:y.KEEP,zfail:y.REPLACE,zpass:y.REPLACE}}}const VA={opacity:1,stroke:[1,0,0,1],offsets:[0,0],rotation:0,extrusionBase:0,strokeOpacity:1,thetaOffset:.314,anchor:0},Ai={opacity:"float",stroke:"vec4",offsets:"vec2",textOffset:"vec2",rotation:"float",extrusionBase:"float",strokeOpacity:"float",thetaOffset:"float",anchor:"float"};var Ti={exports:{}},Cc;function HA(){if(Cc)return Ti.exports;Cc=1,Ti.exports=t,Ti.exports.default=t;function t(S,O,M){M=M||2;var U=O&&O.length,L=U?O[0]*M:S.length,X=e(S,0,L,M,!0),j=[];if(!X||X.next===X.prev)return j;var G,te,J,le,ue,fe,ve;if(U&&(X=u(S,O,X,M)),S.length>80*M){G=J=S[0],te=le=S[1];for(var he=M;he<L;he+=M)ue=S[he],fe=S[he+1],ue<G&&(G=ue),fe<te&&(te=fe),ue>J&&(J=ue),fe>le&&(le=fe);ve=Math.max(J-G,le-te),ve=ve!==0?32767/ve:0}return r(X,j,M,G,te,ve,0),j}function e(S,O,M,U,L){var X,j;if(L===$(S,O,M,U)>0)for(X=O;X<M;X+=U)j=v(X,S[X],S[X+1],j);else for(X=M-U;X>=O;X-=U)j=v(X,S[X],S[X+1],j);return j&&P(j,j.next)&&(C(j),j=j.next),j}function n(S,O){if(!S)return S;O||(O=S);var M=S,U;do if(U=!1,!M.steiner&&(P(M,M.next)||x(M.prev,M,M.next)===0)){if(C(M),M=O=M.prev,M===M.next)break;U=!0}else M=M.next;while(U||M!==O);return O}function r(S,O,M,U,L,X,j){if(S){!j&&X&&d(S,U,L,X);for(var G=S,te,J;S.prev!==S.next;){if(te=S.prev,J=S.next,X?o(S,U,L,X):i(S)){O.push(te.i/M|0),O.push(S.i/M|0),O.push(J.i/M|0),C(S),S=J.next,G=J.next;continue}if(S=J,S===G){j?j===1?(S=s(n(S),O,M),r(S,O,M,U,L,X,2)):j===2&&a(S,O,M,U,L,X):r(n(S),O,M,U,L,X,1);break}}}}function i(S){var O=S.prev,M=S,U=S.next;if(x(O,M,U)>=0)return!1;for(var L=O.x,X=M.x,j=U.x,G=O.y,te=M.y,J=U.y,le=L<X?L<j?L:j:X<j?X:j,ue=G<te?G<J?G:J:te<J?te:J,fe=L>X?L>j?L:j:X>j?X:j,ve=G>te?G>J?G:J:te>J?te:J,he=U.next;he!==O;){if(he.x>=le&&he.x<=fe&&he.y>=ue&&he.y<=ve&&A(L,G,X,te,j,J,he.x,he.y)&&x(he.prev,he,he.next)>=0)return!1;he=he.next}return!0}function o(S,O,M,U){var L=S.prev,X=S,j=S.next;if(x(L,X,j)>=0)return!1;for(var G=L.x,te=X.x,J=j.x,le=L.y,ue=X.y,fe=j.y,ve=G<te?G<J?G:J:te<J?te:J,he=le<ue?le<fe?le:fe:ue<fe?ue:fe,ft=G>te?G>J?G:J:te>J?te:J,Ge=le>ue?le>fe?le:fe:ue>fe?ue:fe,pt=_(ve,he,O,M,U),_t=_(ft,Ge,O,M,U),me=S.prevZ,_e=S.nextZ;me&&me.z>=pt&&_e&&_e.z<=_t;){if(me.x>=ve&&me.x<=ft&&me.y>=he&&me.y<=Ge&&me!==L&&me!==j&&A(G,le,te,ue,J,fe,me.x,me.y)&&x(me.prev,me,me.next)>=0||(me=me.prevZ,_e.x>=ve&&_e.x<=ft&&_e.y>=he&&_e.y<=Ge&&_e!==L&&_e!==j&&A(G,le,te,ue,J,fe,_e.x,_e.y)&&x(_e.prev,_e,_e.next)>=0))return!1;_e=_e.nextZ}for(;me&&me.z>=pt;){if(me.x>=ve&&me.x<=ft&&me.y>=he&&me.y<=Ge&&me!==L&&me!==j&&A(G,le,te,ue,J,fe,me.x,me.y)&&x(me.prev,me,me.next)>=0)return!1;me=me.prevZ}for(;_e&&_e.z<=_t;){if(_e.x>=ve&&_e.x<=ft&&_e.y>=he&&_e.y<=Ge&&_e!==L&&_e!==j&&A(G,le,te,ue,J,fe,_e.x,_e.y)&&x(_e.prev,_e,_e.next)>=0)return!1;_e=_e.nextZ}return!0}function s(S,O,M){var U=S;do{var L=U.prev,X=U.next.next;!P(L,X)&&B(L,U,U.next,X)&&K(L,X)&&K(X,L)&&(O.push(L.i/M|0),O.push(U.i/M|0),O.push(X.i/M|0),C(U),C(U.next),U=S=X),U=U.next}while(U!==S);return n(U)}function a(S,O,M,U,L,X){var j=S;do{for(var G=j.next.next;G!==j.prev;){if(j.i!==G.i&&T(j,G)){var te=w(j,G);j=n(j,j.next),te=n(te,te.next),r(j,O,M,U,L,X,0),r(te,O,M,U,L,X,0);return}G=G.next}j=j.next}while(j!==S)}function u(S,O,M,U){var L=[],X,j,G,te,J;for(X=0,j=O.length;X<j;X++)G=O[X]*U,te=X<j-1?O[X+1]*U:S.length,J=e(S,G,te,U,!1),J===J.next&&(J.steiner=!0),L.push(g(J));for(L.sort(l),X=0;X<L.length;X++)M=f(L[X],M);return M}function l(S,O){return S.x-O.x}function f(S,O){var M=c(S,O);if(!M)return O;var U=w(M,S);return n(U,U.next),n(M,M.next)}function c(S,O){var M=O,U=S.x,L=S.y,X=-1/0,j;do{if(L<=M.y&&L>=M.next.y&&M.next.y!==M.y){var G=M.x+(L-M.y)*(M.next.x-M.x)/(M.next.y-M.y);if(G<=U&&G>X&&(X=G,j=M.x<M.next.x?M:M.next,G===U))return j}M=M.next}while(M!==O);if(!j)return null;var te=j,J=j.x,le=j.y,ue=1/0,fe;M=j;do U>=M.x&&M.x>=J&&U!==M.x&&A(L<le?U:X,L,J,le,L<le?X:U,L,M.x,M.y)&&(fe=Math.abs(L-M.y)/(U-M.x),K(M,S)&&(fe<ue||fe===ue&&(M.x>j.x||M.x===j.x&&h(j,M)))&&(j=M,ue=fe)),M=M.next;while(M!==te);return j}function h(S,O){return x(S.prev,S,O.prev)<0&&x(O.next,S,S.next)<0}function d(S,O,M,U){var L=S;do L.z===0&&(L.z=_(L.x,L.y,O,M,U)),L.prevZ=L.prev,L.nextZ=L.next,L=L.next;while(L!==S);L.prevZ.nextZ=null,L.prevZ=null,p(L)}function p(S){var O,M,U,L,X,j,G,te,J=1;do{for(M=S,S=null,X=null,j=0;M;){for(j++,U=M,G=0,O=0;O<J&&(G++,U=U.nextZ,!!U);O++);for(te=J;G>0||te>0&&U;)G!==0&&(te===0||!U||M.z<=U.z)?(L=M,M=M.nextZ,G--):(L=U,U=U.nextZ,te--),X?X.nextZ=L:S=L,L.prevZ=X,X=L;M=U}X.nextZ=null,J*=2}while(j>1);return S}function _(S,O,M,U,L){return S=(S-M)*L|0,O=(O-U)*L|0,S=(S|S<<8)&16711935,S=(S|S<<4)&252645135,S=(S|S<<2)&858993459,S=(S|S<<1)&1431655765,O=(O|O<<8)&16711935,O=(O|O<<4)&252645135,O=(O|O<<2)&858993459,O=(O|O<<1)&1431655765,S|O<<1}function g(S){var O=S,M=S;do(O.x<M.x||O.x===M.x&&O.y<M.y)&&(M=O),O=O.next;while(O!==S);return M}function A(S,O,M,U,L,X,j,G){return(L-j)*(O-G)>=(S-j)*(X-G)&&(S-j)*(U-G)>=(M-j)*(O-G)&&(M-j)*(X-G)>=(L-j)*(U-G)}function T(S,O){return S.next.i!==O.i&&S.prev.i!==O.i&&!z(S,O)&&(K(S,O)&&K(O,S)&&H(S,O)&&(x(S.prev,S,O.prev)||x(S,O.prev,O))||P(S,O)&&x(S.prev,S,S.next)>0&&x(O.prev,O,O.next)>0)}function x(S,O,M){return(O.y-S.y)*(M.x-O.x)-(O.x-S.x)*(M.y-O.y)}function P(S,O){return S.x===O.x&&S.y===O.y}function B(S,O,M,U){var L=k(x(S,O,M)),X=k(x(S,O,U)),j=k(x(M,U,S)),G=k(x(M,U,O));return!!(L!==X&&j!==G||L===0&&D(S,M,O)||X===0&&D(S,U,O)||j===0&&D(M,S,U)||G===0&&D(M,O,U))}function D(S,O,M){return O.x<=Math.max(S.x,M.x)&&O.x>=Math.min(S.x,M.x)&&O.y<=Math.max(S.y,M.y)&&O.y>=Math.min(S.y,M.y)}function k(S){return S>0?1:S<0?-1:0}function z(S,O){var M=S;do{if(M.i!==S.i&&M.next.i!==S.i&&M.i!==O.i&&M.next.i!==O.i&&B(M,M.next,S,O))return!0;M=M.next}while(M!==S);return!1}function K(S,O){return x(S.prev,S,S.next)<0?x(S,O,S.next)>=0&&x(S,S.prev,O)>=0:x(S,O,S.prev)<0||x(S,S.next,O)<0}function H(S,O){var M=S,U=!1,L=(S.x+O.x)/2,X=(S.y+O.y)/2;do M.y>X!=M.next.y>X&&M.next.y!==M.y&&L<(M.next.x-M.x)*(X-M.y)/(M.next.y-M.y)+M.x&&(U=!U),M=M.next;while(M!==S);return U}function w(S,O){var M=new I(S.i,S.x,S.y),U=new I(O.i,O.x,O.y),L=S.next,X=O.prev;return S.next=O,O.prev=S,M.next=L,L.prev=M,U.next=M,M.prev=U,X.next=U,U.prev=X,U}function v(S,O,M,U){var L=new I(S,O,M);return U?(L.next=U.next,L.prev=U,U.next.prev=L,U.next=L):(L.prev=L,L.next=L),L}function C(S){S.next.prev=S.prev,S.prev.next=S.next,S.prevZ&&(S.prevZ.nextZ=S.nextZ),S.nextZ&&(S.nextZ.prevZ=S.prevZ)}function I(S,O,M){this.i=S,this.x=O,this.y=M,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}t.deviation=function(S,O,M,U){var L=O&&O.length,X=L?O[0]*M:S.length,j=Math.abs($(S,0,X,M));if(L)for(var G=0,te=O.length;G<te;G++){var J=O[G]*M,le=G<te-1?O[G+1]*M:S.length;j-=Math.abs($(S,J,le,M))}var ue=0;for(G=0;G<U.length;G+=3){var fe=U[G]*M,ve=U[G+1]*M,he=U[G+2]*M;ue+=Math.abs((S[fe]-S[he])*(S[ve+1]-S[fe+1])-(S[fe]-S[ve])*(S[he+1]-S[fe+1]))}return j===0&&ue===0?0:Math.abs((ue-j)/j)};function $(S,O,M,U){for(var L=0,X=O,j=M-U;X<M;X+=U)L+=(S[j]-S[X])*(S[X+1]+S[j+1]),j=X;return L}return t.flatten=function(S){for(var O=S[0][0].length,M={vertices:[],holes:[],dimensions:O},U=0,L=0;L<S.length;L++){for(var X=0;X<S[L].length;X++)for(var j=0;j<O;j++)M.vertices.push(S[L][X][j]);L>0&&(U+=S[L-1].length,M.holes.push(U))}return M},Ti.exports}var XA=HA();const Qr=Gt(XA);function xc(t){return Math.max(Math.ceil(t/4)*4,4)}function pd(t,e,n,r=!0){const i=n===3;if(r){t=t.slice();const s=[];for(let a=0;a<t.length;a+=n){s[0]=t[a],s[1]=t[a+1],i&&(s[2]=t[a+2]);const u=Ui(s,!0,{enable:!1,decimal:1});t[a]=u[0],t[a+1]=u[1],i&&(t[a+2]=u[2])}}return Qr(t,e,n)}function WA(t){if(typeof t=="number")return t;switch(t){case"center":return 0;case"top":return 1;case"top-right":return 2;case"right":return 3;case"bottom-right":return 4;case"bottom":return 5;case"bottom-left":return 6;case"left":return 7;case"top-left":return 8;case"bottom-center":return 9;default:return 0}}const _d="ATTRIBUTE_LOCATION_";class xe{get attributeLocation(){return W({},jt)}constructor(e){m(this,"triangulation",void 0),m(this,"uniformBuffers",[]),m(this,"textures",[]),m(this,"createTexture2D",void 0),m(this,"preStyleAttribute",{}),m(this,"encodeStyleAttribute",{}),m(this,"layer",void 0),m(this,"dataTexture",void 0),m(this,"DATA_TEXTURE_WIDTH",void 0),m(this,"dataTextureTest",void 0),m(this,"configService",void 0),m(this,"shaderModuleService",void 0),m(this,"rendererService",void 0),m(this,"iconService",void 0),m(this,"fontService",void 0),m(this,"styleAttributeService",void 0),m(this,"mapService",void 0),m(this,"cameraService",void 0),m(this,"layerService",void 0),m(this,"pickingService",void 0),m(this,"attributeUnifoms",void 0),m(this,"commonUnifoms",void 0),this.layer=e,this.configService=e.getContainer().globalConfigService,this.rendererService=e.getContainer().rendererService,this.pickingService=e.getContainer().pickingService,this.shaderModuleService=e.getContainer().shaderModuleService,this.styleAttributeService=e.getContainer().styleAttributeService,this.mapService=e.getContainer().mapService,this.iconService=e.getContainer().iconService,this.fontService=e.getContainer().fontService,this.cameraService=e.getContainer().cameraService,this.layerService=e.getContainer().layerService,this.registerStyleAttribute(),this.registerBuiltinAttributes(),this.startModelAnimate();const{createTexture2D:n}=this.rendererService;this.createTexture2D=n}getBlend(){const{blend:e="normal"}=this.layer.getLayerConfig();return dd[nn[e]]}getStencil(e){const{mask:n=!1,maskInside:r=!0,enableMask:i,maskOperation:o=Mo.AND}=this.layer.getLayerConfig();if(this.layer.type==="MaskLayer")return Rc({stencilType:mn.SINGLE});if(e.isStencil)return Rc(W(W({},e),{},{maskOperation:o}));const s=n||i&&this.layer.masks.length!==0||this.layer.tileMask!==void 0;return zA(s,r)}getDefaultStyle(){return{}}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());this.updateStyleUnifoms();const r=W(W({},n.uniformsOption),e.uniformsOption);return Object.keys(r).forEach(i=>{typeof r[i]=="boolean"&&(r[i]=r[i]?1:0)}),!this.rendererService.hasOwnProperty("device")&&this.textures&&this.textures.length===1&&(r.u_texture=this.textures[0]),r}getAnimateUniforms(){return{}}needUpdate(){return Y(function*(){return!1})()}buildModels(){return Y(function*(){throw new Error("Method not implemented.")})()}initModels(){return Y(function*(){throw new Error("Method not implemented.")})()}clearModels(e=!0){}getAttribute(){throw new Error("Method not implemented.")}prerender(){}render(e){throw new Error("Method not implemented.")}registerBuiltinAttributes(){throw new Error("Method not implemented.")}animateOption2Array(e){return[e.enable?0:1,e.duration||4,e.interval||.2,e.trailLength||.1]}startModelAnimate(){const{animateOption:e}=this.layer.getLayerConfig();e.enable&&this.layer.setAnimateStartTime()}getInject(){return jA(this.layer.enableShaderEncodeStyles,this.layer.encodeStyleAttribute)}getDefines(){const e=Object.keys(this.attributeLocation).reduce((n,r)=>{const i=_d+r;return n[i]=this.attributeLocation[r],n},{});return W({},e)}getStyleAttribute(){const e={};return this.layer.enableShaderEncodeStyles.forEach(n=>{if(!this.layer.encodeStyleAttribute[n]){const r=this.layer.getLayerConfig()[n];let i=typeof r>"u"?VA[n]:r;n==="stroke"&&(i=Ce(i)),n==="anchor"&&(i=WA(i)),e["u_"+n]=i}}),e}registerStyleAttribute(){Object.keys(this.layer.encodeStyleAttribute).forEach(e=>{const n=RA(e);n&&this.styleAttributeService.registerStyleAttribute(n)})}registerPosition64LowAttribute(e=!0){this.styleAttributeService.registerStyleAttribute({name:"position64Low",type:re.Attribute,descriptor:{name:"a_Position64Low",shaderLocation:this.attributeLocation.POSITION_64LOW,buffer:{data:[],type:y.FLOAT},size:2,update:(n,r,i)=>e?[ke(i[0]),ke(i[1])]:[0,0]}})}updateEncodeAttribute(e,n){this.encodeStyleAttribute[e]=n}initUniformsBuffer(){const e=this.getUniformsBufferInfo(this.getStyleAttribute()),n=this.getCommonUniformsInfo();e.uniformsLength!==0&&(this.attributeUnifoms=this.rendererService.createBuffer({data:new Float32Array(xc(e.uniformsLength)).fill(0),isUBO:!0,label:"layerModelAttributeUnifoms"}),this.uniformBuffers.push(this.attributeUnifoms)),n.uniformsLength!==0&&(this.commonUnifoms=this.rendererService.createBuffer({data:new Float32Array(xc(n.uniformsLength)).fill(0),isUBO:!0,label:"layerModelCommonUnifoms"}),this.uniformBuffers.push(this.commonUnifoms))}getUniformsBufferInfo(e){let n=0;const r=[];return Object.values(e).forEach(i=>{Array.isArray(i)?(r.push(...i),n+=i.length):typeof i=="number"?(r.push(i),n+=1):typeof i=="boolean"&&(r.push(Number(i)),n+=1)}),{uniformsOption:e,uniformsLength:n,uniformsArray:r}}getCommonUniformsInfo(){return{uniformsLength:0,uniformsArray:[],uniformsOption:{}}}updateStyleUnifoms(){var e,n;const{uniformsArray:r}=this.getUniformsBufferInfo(this.getStyleAttribute()),{uniformsArray:i}=this.getCommonUniformsInfo();(e=this.attributeUnifoms)===null||e===void 0||e.subData({offset:0,data:new Uint8Array(new Float32Array(r).buffer)}),(n=this.commonUnifoms)===null||n===void 0||n.subData({offset:0,data:new Uint8Array(new Float32Array(i).buffer)})}}function jA(t,e){const n=[];let r="";t.forEach(s=>{const a=s.replace(/([a-z])([A-Z])/g,"$1_$2").toUpperCase(),u=_d+a;e[s]?r+=`#define USE_ATTRIBUTE_${a} 0.0 
`:n.push(`  ${Ai[s]} u_${s};`),r+=`
#ifdef USE_ATTRIBUTE_${a}
layout(location = ${u}) in ${Ai[s]} a_${s.charAt(0).toUpperCase()+s.slice(1)};
#endif 
`});const i=n.length?`
layout(std140) uniform AttributeUniforms {
  ${n.join(`
`)}
};
`:"";r+=i;let o="";return t.forEach(s=>{const a=s.replace(/([a-z])([A-Z])/g,"$1_$2").toUpperCase();o+=`
  #ifdef USE_ATTRIBUTE_${a}
    ${Ai[s]} ${s} = a_${s.charAt(0).toUpperCase()+s.slice(1)};
  #else
    ${Ai[s]} ${s} = u_${s};
  #endif
  `}),{"vs:#decl":r,"fs:#decl":i,"vs:#main-start":o}}let bc=(function(t){return t.VERTICAL="vertical",t.HORIZONTAL="horizontal",t})({}),$A=(function(t){return t.NORMAL="normal",t.REPLACE="replace",t})({}),ka=(function(t){return t[t.pixel=0]="pixel",t[t.meter=1]="meter",t})({});const vd=100;function Ic(t){return t/180*Math.acos(-1)}function gd(t){const e=Ic(t[0])+Math.PI/2,n=Ic(t[1]),r=vd+Math.random()*.4,i=r*Math.cos(n)*Math.cos(e),o=r*Math.cos(n)*Math.sin(e),s=r*Math.sin(n);return[o,s,i]}const Oc=at();at();const gt=at(),mr=at(),Si=at();function Mc(t,e,n,r,i){rn(t,n,r),ao(t,t),e=Ys(-t[1],t[0]);const o=Ys(-n[1],n[0]);return[i/Gs(e,o),e]}function Er(t,e){return Dm(t,-e[1],e[0])}function Ri(t,e,n){return Kh(t,e,n),ao(t,t),t}function Pc(t,e){return t[0]===e[0]&&t[1]===e[1]}class YA{constructor(e={}){m(this,"complex",void 0),m(this,"join",void 0),m(this,"cap",void 0),m(this,"miterLimit",void 0),m(this,"thickness",void 0),m(this,"normal",void 0),m(this,"lastFlip",-1),m(this,"miter",Ys(0,0)),m(this,"started",!1),m(this,"dash",!1),m(this,"totalDistance",0),m(this,"currentIndex",0),this.join=e.join||"miter",this.cap=e.cap||"butt",this.miterLimit=e.miterLimit||10,this.thickness=e.thickness||1,this.dash=e.dash||!1,this.complex={positions:[],indices:[],normals:[],startIndex:0,indexes:[]}}simpleExtrude(e){const n=this.complex;if(e.length<=1)return n;this.lastFlip=-1,this.started=!1,this.normal=null,this.totalDistance=0;const r=e.length;let i=n.startIndex;for(let o=1;o<r;o++){const s=e[o-1],a=e[o],u=o<e.length-1?e[o+1]:null,l=this.simpleSegment(n,i,s,a,u);i+=l}if(this.dash)for(let o=0;o<n.positions.length/6;o++)n.positions[o*6+5]=this.totalDistance;return n.startIndex=n.positions.length/6,n}extrude(e){const n=this.complex;if(e.length<=1)return n;this.lastFlip=-1,this.started=!1,this.normal=null,this.totalDistance=0;const r=e.length;let i=n.startIndex;for(let o=1;o<r;o++){const s=e[o-1],a=e[o],u=o<e.length-1?e[o+1]:null,l=this.segment(n,i,s,a,u);i+=l}if(this.dash)for(let o=0;o<n.positions.length/6;o++)n.positions[o*6+5]=this.totalDistance;return n.startIndex=n.positions.length/6,n}simpleSegment(e,n,r,i,o){let s=0;const a=e.indices,u=e.positions,l=e.normals,f=At([i[0],i[1]]),c=At([r[0],r[1]]);Ri(gt,f,c);let h=0;if(this.dash&&(h=this.lineSegmentDistance(f,c),this.totalDistance+=h),this.normal||(this.normal=at(),Er(this.normal,gt)),this.started||(this.started=!0,this.extrusions(u,l,r,this.normal,this.thickness,this.totalDistance-h)),a.push(n+0,n+1,n+2),!o)Er(this.normal,gt),this.extrusions(u,l,i,this.normal,this.thickness,this.totalDistance),a.push(...this.lastFlip===1?[n,n+2,n+3]:[n+2,n+1,n+3]),s+=2;else{const d=At([o[0],o[1]]);Pc(f,d)&&rn(d,f,ao(d,Zs(d,f,c))),Ri(mr,d,f);const[p,_]=Mc(Si,at(),gt,mr,this.thickness);let g=Gs(Si,this.normal)<0?-1:1;this.extrusions(u,l,i,_,p,this.totalDistance),a.push(...this.lastFlip===1?[n,n+2,n+3]:[n+2,n+1,n+3]),g=-1,ss(this.normal,_),s+=2,this.lastFlip=g}return s}segment(e,n,r,i,o){let s=0;const a=e.indices,u=e.positions,l=e.normals,f=this.cap==="square",c=this.join==="bevel",h=At([i[0],i[1]]),d=At([r[0],r[1]]);Ri(gt,h,d);let p=0;if(this.dash&&(p=this.lineSegmentDistance(h,d),this.totalDistance+=p),this.normal||(this.normal=at(),Er(this.normal,gt)),!this.started)if(this.started=!0,f){const _=at(),g=at();rn(_,this.normal,gt),rn(g,this.normal,gt),l.push(g[0],g[1],0),l.push(_[0],_[1],0),u.push(r[0],r[1],r[2]|0,this.totalDistance-p,-this.thickness,r[2]|0),this.complex.indexes.push(this.currentIndex),u.push(r[0],r[1],r[2]|0,this.totalDistance-p,this.thickness,r[2]|0),this.complex.indexes.push(this.currentIndex),this.currentIndex++}else this.extrusions(u,l,r,this.normal,this.thickness,this.totalDistance-p);if(a.push(n+0,n+1,n+2),o){const _=At([o[0],o[1]]);Pc(h,_)&&rn(_,h,ao(_,Zs(_,h,d))),Ri(mr,_,h);const[g,A]=Mc(Si,at(),gt,mr,this.thickness);let T=Gs(Si,this.normal)<0?-1:1,x=c;!x&&this.join==="miter"&&g>this.miterLimit&&(x=!0),x?(l.push(this.normal[0],this.normal[1],0),l.push(A[0],A[1],0),u.push(i[0],i[1],i[2]|0,this.totalDistance,-this.thickness*T,i[2]|0),this.complex.indexes.push(this.currentIndex),u.push(i[0],i[1],i[2]|0,this.totalDistance,this.thickness*T,i[2]|0),this.complex.indexes.push(this.currentIndex),this.currentIndex++,a.push(...this.lastFlip!==-T?[n,n+2,n+3]:[n+2,n+1,n+3]),a.push(n+2,n+3,n+4),Er(Oc,mr),ss(this.normal,Oc),l.push(this.normal[0],this.normal[1],0),u.push(i[0],i[1],i[2]|0,this.totalDistance,-this.thickness*T,i[2]|0),this.complex.indexes.push(this.currentIndex),this.currentIndex++,s+=3):(this.extrusions(u,l,i,A,g,this.totalDistance),a.push(...this.lastFlip===1?[n,n+2,n+3]:[n+2,n+1,n+3]),T=-1,ss(this.normal,A),s+=2),this.lastFlip=T}else{if(Er(this.normal,gt),f){const _=at(),g=at();Kh(g,gt,this.normal),rn(_,gt,this.normal),l.push(g[0],g[1],0),l.push(_[0],_[1],0),u.push(i[0],i[1],i[2]|0,this.totalDistance,this.thickness,i[2]|0),this.complex.indexes.push(this.currentIndex),u.push(i[0],i[1],i[2]|0,this.totalDistance,this.thickness,i[2]|0),this.complex.indexes.push(this.currentIndex),this.currentIndex++}else this.extrusions(u,l,i,this.normal,this.thickness,this.totalDistance);a.push(...this.lastFlip===1?[n,n+2,n+3]:[n+2,n+1,n+3]),s+=2}return s}extrusions(e,n,r,i,o,s){n.push(i[0],i[1],0),n.push(i[0],i[1],0);const a=r[2]!==void 0?r[2]:0;e.push(r[0],r[1],a,s,-o,a),this.complex.indexes.push(this.currentIndex),e.push(r[0],r[1],a,s,o,a),this.complex.indexes.push(this.currentIndex),this.currentIndex++}lineSegmentDistance(e,n){const r=n[0]-e[0],i=n[1]-e[1];return Math.sqrt(r*r+i*i)}}let yr=(function(t){return t.CYLINDER="cylinder",t.SQUARECOLUMN="squareColumn",t.TRIANGLECOLUMN="triangleColumn",t.HEXAGONCOLUMN="hexagonColumn",t.PENTAGONCOLUMN="pentagonColumn",t})({}),Ar=(function(t){return t.CIRCLE="circle",t.SQUARE="square",t.TRIANGLE="triangle",t.HEXAGON="hexagon",t.PENTAGON="pentagon",t})({});function ii(t,e=0,n=Math.PI/4){const r=Math.PI*2/t,i=[];for(let s=0;s<t;s++)i.push(r*s+e*Math.PI/12);return i.map(s=>{const a=Math.sin(s+n),u=Math.cos(s+n);return[a,u,0]})}function Qs(){return ii(30)}function Nc(){return ii(4)}function Fc(){return ii(3)}function Bc(){return ii(6,0,0).map(e=>[e[0],-e[1],e[2]])}function Dc(){return ii(5)}const ds={[Ar.CIRCLE]:Qs,[Ar.HEXAGON]:Bc,[Ar.TRIANGLE]:Fc,[Ar.SQUARE]:Nc,[Ar.PENTAGON]:Dc,[yr.CYLINDER]:Qs,[yr.HEXAGONCOLUMN]:Bc,[yr.TRIANGLECOLUMN]:Fc,[yr.SQUARECOLUMN]:Nc,[yr.PENTAGONCOLUMN]:Dc};function md(t,e=!1){const n=t[0][0],r=t[0][t[0].length-1];n[0]===r[0]&&n[1]===r[1]&&(t[0]=t[0].slice(0,t[0].length-1));const i=t[0].length,o=Qr.flatten(t),{vertices:s,dimensions:a,holes:u}=o,l=[],f=[],c=[];for(let d=0;d<s.length/a;d++)l.push(s[d*a],s[d*a+1],1,-1,-1),c.push(0,0,1);const h=pd(s,u,a,e);f.push(...h);for(let d=0;d<i;d++){const p=o.vertices.slice(d*a,(d+1)*a);let _=o.vertices.slice((d+1)*a,(d+2)*a);_.length===0&&(_=o.vertices.slice(0,a));const g=l.length/5;l.push(p[0],p[1],1,0,0,_[0],_[1],1,.1,0,p[0],p[1],0,0,.8,_[0],_[1],0,.1,.8);const A=ZA([_[0],_[1],1],[p[0],p[1],0],[p[0],p[1],1],e);c.push(...A,...A,...A,...A),f.push(...[1,2,0,3,2,1].map(T=>T+g))}return{positions:l,index:f,normals:c}}function ZA(t,e,n,r=!1){const i=Br(),o=Br(),s=Br();r&&(t=Ui(t),e=Ui(e),n=Ui(n));const a=Ot(...t),u=Ot(...e),l=Ot(...n);Il(i,l,u),Il(o,a,u),Nm(s,i,o);const f=Br();return Dr(f,s),f}const Tr={},Lc=500;function Ed(t){return typeof t=="number"?String(t):Array.isArray(t)?typeof t[0]=="number"?t.slice(0,2).join(","):Ed(t[0]):""}function GA(t){const e=Ed(t);if(e&&Tr[e])return Tr[e].slice();const n=cn(t),r=Object.keys(Tr);if(r.length>=Lc){const i=Math.floor(Lc/2);for(let o=0;o<i;o++)delete Tr[r[o]]}return e&&(Tr[e]=n.slice()),n}const Ci={};function An(t){const e=GA(t.coordinates);return{vertices:[...e,...e,...e,...e],indices:[0,1,2,2,3,0],size:e.length}}function wc(t){const e=cn(t.coordinates),n=gd(e);return{vertices:[...n,...n,...n,...n],indices:[0,1,2,2,3,0],size:n.length}}function yd(t){const{shape:e}=t,{positions:n,index:r,normals:i}=eT(e,!1);return{vertices:n,indices:r,normals:i,size:5}}function Uc(t){const e=this,n=t.id;if(e!=null&&e.imageFilterMap&&!e.imageFilterMap[n])return{vertices:[],indices:[],size:3};const r=cn(t.coordinates);return{vertices:[...r],indices:[0],size:r.length}}function Js(t){const{coordinates:e}=t,n=new YA({dash:!0,join:"bevel"});let r=e;r[0]&&!Array.isArray(r[0][0])&&(r=[e]),r.forEach(o=>{n.extrude(o)});const i=n.complex;return{vertices:i.positions,indices:i.indices,normals:i.normals,indexes:i.indexes,size:6}}function KA(t){const{coordinates:e}=t,n=[];if(!Array.isArray(e[0]))return{vertices:[],indices:[],normals:[],size:6,count:0};const{results:r,totalDistance:i}=qA(e);return r.map(o=>{n.push(o[0],o[1],o[2],o[3],0,i)}),{vertices:n,indices:[],normals:[],size:6,count:r.length}}function kc(t,e){const n=e[0]-t[0],r=e[1]-t[1];return Math.sqrt(n*n+r*r)}function ps(t,e){return t.length<3&&t.push(0),e!==void 0&&t.push(e),t}function qA(t){let e=t;Array.isArray(e)&&Array.isArray(e[0])&&Array.isArray(e[0][0])&&(e=t.flat());let n=0;if(e.length<2)return{results:e,totalDistance:0};{const r=[],i=ps(e[0],n);r.push(i);for(let s=1;s<e.length-1;s++){const a=kc(At(e[s-1]),At(e[s]));n+=a;const u=ps(e[s],n);r.push(u),r.push(u)}const o=kc(At(e[e.length-2]),At(e[e.length-1]));return n+=o,r.push(ps(e[e.length-1],n)),{results:r,totalDistance:n}}}function oi(t){const{coordinates:e}=t,n=Qr.flatten(e),{vertices:r,dimensions:i,holes:o}=n;return{indices:pd(r,o,i),vertices:r,size:i}}function QA(t){const{indices:e,vertices:n,size:r}=oi(t);return{indices:e,vertices:JA(n),size:r+4}}function JA(t){const e=[],{center:n,radius:r}=c0(t);for(let i=0;i<t.length;i+=2){const o=t[i],s=t[i+1];e.push(o,s,0,...n,r)}return e}function Ad(t){const e=t.coordinates,{positions:n,index:r,normals:i}=md(e,!0);return{vertices:n,indices:r,normals:i,size:5}}function Po(t){const e=t.coordinates;return{vertices:[...e[0],0,0,0,...e[1],0,1,0,...e[2],0,1,1,...e[3],0,0,1],indices:[0,1,2,0,2,3],size:5}}function za(t,e){const{segmentNumber:n=30}=e,r=t.coordinates,i=[],o=[];for(let s=0;s<n;s++)i.push(s,1,s,r[0][0],r[0][1],r[1][0],r[1][1],s,-1,s,r[0][0],r[0][1],r[1][0],r[1][1]),s!==n-1&&o.push(...[0,1,2,1,3,2].map(a=>s*2+a));return{vertices:i,indices:o,size:7}}function eT(t,e=!1){if(Ci&&Ci[t])return Ci[t];const n=ds[t]?ds[t]():ds.cylinder(),r=md([n],e);return Ci[t]=r,r}function tT(t,e){return{type:t.type,field:"value",items:t.positions.map((n,r)=>({[e]:r>=t.colors.length?null:t.colors[r],value:n}))}}const nT=`uniform sampler2D u_texture;
layout(std140) uniform commonUniforms {
    float u_opacity:1.0;
    float u_brightness:1.0;
    float u_contrast:1.0;
    float u_saturation:1.0;
    float u_gamma:1.0;
};

in vec2 v_texCoord;
out vec4 outputColor;
vec3 setContrast(vec3 rgb, float contrast) {
  vec3 color = mix(vec3(0.5), rgb, contrast);
  color = clamp(color, 0.0, 1.0);
  return color;
}
vec3 setSaturation(vec3 rgb, float adjustment) {
  const vec3 grayVector = vec3(0.2125, 0.7154, 0.0721);
  vec3 intensity = vec3(dot(rgb, grayVector));
  vec3 color = mix(intensity, rgb, adjustment);
  color = clamp(color, 0.0, 1.0);
  return color;
}
void main() {
  vec4 color = texture(SAMPLER_2D(u_texture),vec2(v_texCoord.x,v_texCoord.y));
  //brightness
  color.rgb = mix(vec3(0.0, 0.0, 0.0), color.rgb, u_brightness);
  //contrast
  color.rgb = setContrast(color.rgb, u_contrast);
  // saturation
  color.rgb = setSaturation(color.rgb, u_saturation);
  // gamma
  color.rgb = pow(color.rgb, vec3(u_gamma));
  outputColor = color;
  outputColor.a *= u_opacity;
  if(outputColor.a < 0.01)
    discard;
}
`,rT=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniforms {
    float u_opacity:1.0;
    float u_brightness:1.0;
    float u_contrast:1.0;
    float u_saturation:1.0;
    float u_gamma:1.0;
};

out vec2 v_texCoord;
#pragma include "projection"

void main() {
  v_texCoord = a_Uv;
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, 0.0, 1.0));
}
`;let iT=class extends xe{constructor(...e){super(...e),m(this,"texture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getCommonUniformsInfo(){const{opacity:e,brightness:n,contrast:r,saturation:i,gamma:o}=this.layer.getLayerConfig(),s={u_opacity:hr(e,1),u_brightness:hr(n,1),u_contrast:hr(r,1),u_saturation:hr(i,1),u_gamma:hr(o,1)};return this.textures=[this.texture],this.getUniformsBufferInfo(s)}initModels(){var e=this;return Y(function*(){return yield e.loadTexture(),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy()}loadTexture(){var e=this;return Y(function*(){const{createTexture2D:n}=e.rendererService,i=yield e.layer.getSource().data.images;e.texture=n({data:i[0],width:i[0].width,height:i[0].height,mag:y.LINEAR,min:y.LINEAR})})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"rasterImage",vertexShader:rT,fragmentShader:nT,defines:e.getDefines(),triangulation:Po,primitive:y.TRIANGLES,blend:{enable:!0},depth:{enable:!1},pickingEnabled:!1})]})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_Uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[3],r[4]]}})}};const oT={image:iT};class sT extends sr{constructor(...e){super(...e),m(this,"type","ImageLayer")}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel=new oT[n](e),yield e.initLayerModels()})()}getDefaultConfig(){const e=this.getModelType();return{image:{}}[e]}getModelType(){return"image"}}const aT=`
#define Animate 0.0
#define LineTexture 1.0
uniform sampler2D u_texture;
layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float segmentNumber;
  float u_lineDir: 1.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_blur : 0.9;
  float u_line_type: 0.0;
  float u_time;
  float u_linearColor: 0.0;
};

in vec4 v_color;
in vec2 v_iconMapUV;
in vec4 v_lineData;
//dash
in vec4 v_dash_array;
in float v_distance_ratio;

out vec4 outputColor;
#pragma include "picking"

void main() {
  if(u_dash_array!=vec4(0.0)){
    float dashLength = mod(v_distance_ratio, v_dash_array.x + v_dash_array.y + v_dash_array.z + v_dash_array.w);
    if(!(dashLength < v_dash_array.x || (dashLength > (v_dash_array.x + v_dash_array.y) && dashLength <  v_dash_array.x + v_dash_array.y + v_dash_array.z))) {
      discard;
    };
  }
  float animateSpeed = 0.0; // 运动速度
  outputColor = v_color;
  if(u_animate.x == Animate && u_line_texture != LineTexture) {
      animateSpeed = u_time / u_animate.y;
      float alpha =1.0 - fract( mod(1.0- v_lineData.b, u_animate.z)* (1.0/ u_animate.z) + u_time / u_animate.y);
      alpha = (alpha + u_animate.w -1.0) / u_animate.w;
      // alpha = smoothstep(0., 1., alpha);
      alpha = clamp(alpha, 0.0, 1.0);
      outputColor.a *= alpha;
  }

  // 当存在贴图时在底色上贴上贴图
  if(u_line_texture == LineTexture) { // while load texture
    float arcRadio = smoothstep( 0.0, 1.0, (v_lineData.r / segmentNumber));
    // float arcRadio = smoothstep( 0.0, 1.0, d_distance_ratio);

    float count = v_lineData.g; // 贴图在弧线上重复的数量

    float time = 0.0;
    if(u_animate.x == Animate) {
      time = u_time / u_animate.y;
    }
    float redioCount = arcRadio * count;

    float u = fract(redioCount - time);
    float v = v_lineData.a; // 横向 v
    vec2 uv= v_iconMapUV / u_textSize + vec2(u, v) / u_textSize * 64.;

    vec4 pattern = texture(SAMPLER_2D(u_texture), uv);

    if(u_animate.x == Animate) {
      float currentPlane = floor(redioCount - time);
      float textureStep = floor(count * u_animate.z);
      float a = mod(currentPlane, textureStep);
      if(a < textureStep - 1.0) {
        pattern = vec4(0.0);
      }
    }

    if(u_textureBlend == 0.0) { // normal
      pattern.a = 0.0;
      outputColor = filterColor(outputColor + pattern);
    } else { // replace
        pattern.a *= v_color.a;
        if(outputColor.a <= 0.0) {
          pattern.a = 0.0;
        }
        outputColor = filterColor(pattern);
    }
    
  } else {
     outputColor = filterColor(outputColor);
  }
}`,uT=`#define Animate (0.0)
#define LineTexture (1.0)

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_INSTANCE) in vec4 a_Instance;
layout(location = ATTRIBUTE_LOCATION_INSTANCE_64LOW) in vec4 a_Instance64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_iconMapUV;

layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float segmentNumber;
  float u_lineDir: 1.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_blur : 0.9;
  float u_line_type: 0.0;
  float u_time;
  float u_linearColor: 0.0;
};

out vec4 v_color;
out vec2 v_iconMapUV;
out vec4 v_lineData;
//dash
out vec4 v_dash_array;
out float v_distance_ratio;

#pragma include "projection"
#pragma include "project"
#pragma include "picking"

float bezier3(vec3 arr, float t) {
  float ut = 1.0 - t;
  return (arr.x * ut + arr.y * t) * ut + (arr.y * ut + arr.z * t) * t;
}
vec2 midPoint(vec2 source, vec2 target, float arcThetaOffset) {
  vec2 center = target - source;
  float r = length(center);
  float theta = atan(center.y, center.x);
  float thetaOffset = arcThetaOffset;
  float r2 = r / 2.0 / cos(thetaOffset);
  float theta2 = theta + thetaOffset;
  vec2 mid = vec2(r2 * cos(theta2) + source.x, r2 * sin(theta2) + source.y);
  if (u_lineDir == 1.0) {
    // 正向
    return mid;
  } else {
    // 逆向
    // (mid + vmin)/2 = (s + t)/2
    vec2 vmid = source + target - mid;
    return vmid;
  }
  // return mid;
}
float getSegmentRatio(float index) {
  // dash: index / (segmentNumber - 1.);
  // normal: smoothstep(0.0, 1.0, index / (segmentNumber - 1.));
  return smoothstep(0.0, 1.0, index / (segmentNumber - 1.0));
  //  return index / (segmentNumber - 1.);
}
vec2 interpolate(vec2 source, vec2 target, float t, float arcThetaOffset) {
  // if the angularDist is PI, linear interpolation is applied. otherwise, use spherical interpolation
  vec2 mid = midPoint(source, target, arcThetaOffset);
  vec3 x = vec3(source.x, mid.x, target.x);
  vec3 y = vec3(source.y, mid.y, target.y);
  return vec2(bezier3(x, t), bezier3(y, t));
}
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
  vec2 offset = dir_screenspace * offset_direction * setPickingSize(a_Size) / 2.0;
  return offset;
}
vec2 getNormal(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
   dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
   return dir_screenspace.xy * sign(offset_direction);
}

void main() {
  //vs中计算渐变色
  if (u_linearColor == 1.0) {
    float d_segmentIndex = a_Position.x + 1.0; // 当前顶点在弧线中所处的分段位置
    v_color = mix(u_sourceColor, u_targetColor, d_segmentIndex / segmentNumber);
  } else {
    v_color = a_Color;
  }
  v_color.a = v_color.a * opacity;

  vec2 source_world = a_Instance.rg; // 起始点
  vec2 target_world = a_Instance.ba; // 终点

  float segmentIndex = a_Position.x;
  float segmentRatio = getSegmentRatio(segmentIndex);

  // 计算 dashArray 和 distanceRatio 输出到片元
  float total_Distance = pixelDistance(source_world, target_world) / 2.0 * PI;
  v_dash_array = pow(2.0, 20.0 - u_Zoom) * u_dash_array / total_Distance;
  v_distance_ratio = segmentIndex / segmentNumber;

  float indexDir = mix(-1.0, 1.0, step(segmentIndex, 0.0));
  float nextSegmentRatio = getSegmentRatio(segmentIndex + indexDir);
  float d_distance_ratio;

  if(u_animate.x == Animate) {
      d_distance_ratio = segmentIndex / segmentNumber;
      if(u_lineDir != 1.0) {
        d_distance_ratio = 1.0 - d_distance_ratio;
      }
  }

  v_lineData.b = d_distance_ratio;

  vec4 source = project_position(vec4(source_world, 0, 1.), a_Instance64Low.xy);
  vec4 target = project_position(vec4(target_world, 0, 1.), a_Instance64Low.zw);

  vec2 currPos = interpolate(source.xy, target.xy, segmentRatio, thetaOffset);
  vec2 nextPos = interpolate(source.xy, target.xy, nextSegmentRatio, thetaOffset);

  vec2 offset = project_pixel(
    getExtrusionOffset((nextPos.xy - currPos.xy) * indexDir, a_Position.y)
  );

  float d_segmentIndex = a_Position.x + 1.0; // 当前顶点在弧线中所处的分段位置
  v_lineData.r = d_segmentIndex;

  if(LineTexture == u_line_texture) { // 开启贴图模式
    float arcDistrance = length(source - target); // 起始点和终点的距离
    arcDistrance = project_pixel(arcDistrance);

    v_iconMapUV = a_iconMapUV;

    float pixelLen = project_pixel_texture(u_icon_step); // 贴图沿弧线方向的长度 - 随地图缩放改变
    float texCount = floor(arcDistrance / pixelLen); // 贴图在弧线上重复的数量
    v_lineData.g = texCount;

    float lineOffsetWidth = length(offset + offset * sign(a_Position.y)); // 线横向偏移的距离
    float linePixelSize = project_pixel(a_Size); // 定点位置偏移
    v_lineData.a = lineOffsetWidth / linePixelSize; // 线图层贴图部分的 v 坐标值
  }

  gl_Position = project_common_position_to_clipspace(vec4(currPos.xy + offset, 0, 1.0));

  setPickingColor(a_PickingColor);
}
`,lT={solid:0,dash:1};class cT extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas()}),this.layer.render();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.NEAREST,min:y.NEAREST,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128}),this.textures=[this.texture]})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,INSTANCE:10,INSTANCE_64LOW:11,UV:12,THETA_OFFSET:13})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,textureBlend:r="normal",lineType:i="solid",dashArray:o=[10,5],forward:s=!0,lineTexture:a=!1,iconStep:u=100,segmentNumber:l=30}=this.layer.getLayerConfig(),{animateOption:f}=this.layer.getLayerConfig();let c=o;i!=="dash"&&(c=[0,0]),c.length===2&&c.push(0,0);let h=0,d=[0,0,0,0],p=[0,0,0,0];if(e&&n&&(d=Ce(e),p=Ce(n),h=1),this.rendererService.getDirty()){var _;(_=this.texture)===null||_===void 0||_.bind()}const g={u_animate:this.animateOption2Array(f),u_dash_array:c,u_sourceColor:d,u_targetColor:p,u_textSize:[1024,this.iconService.canvasHeight||128],segmentNumber:l,u_lineDir:s?1:-1,u_icon_step:u,u_line_texture:a?1:0,u_textureBlend:r==="normal"?0:1,u_blur:.9,u_line_type:lT[i||"solid"],u_time:this.layer.getLayerAnimateTime()||0,u_linearColor:h};return this.getUniformsBufferInfo(g)}initModels(){var e=this;return Y(function*(){return e.updateTexture(),e.iconService.on("imageUpdate",e.updateTexture),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}getShaders(){return{frag:aT,vert:uT,type:""}}buildModels(){var e=this;return Y(function*(){e.initUniformsBuffer();const{segmentNumber:n=30}=e.layer.getLayerConfig(),{frag:r,vert:i,type:o}=e.getShaders();return[yield e.layer.buildLayerModel({moduleName:"lineArc2d"+o,vertexShader:i,fragmentShader:r,defines:e.getDefines(),inject:e.getInject(),triangulation:za,depth:{enable:!1},styleOption:{segmentNumber:n}})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"instance",type:re.Attribute,descriptor:{name:"a_Instance",shaderLocation:this.attributeLocation.INSTANCE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[r[3],r[4],r[5],r[6]]}}),this.styleAttributeService.registerStyleAttribute({name:"instance64Low",type:re.Attribute,descriptor:{name:"a_Instance64Low",shaderLocation:this.attributeLocation.INSTANCE_64LOW,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[ke(r[3]),ke(r[4]),ke(r[5]),ke(r[6])]}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_iconMapUV",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{texture:r}=e,{x:i,y:o}=n[r]||{x:0,y:0};return[i,o]}}}),this.styleAttributeService.registerStyleAttribute({name:"thetaOffset",type:re.Attribute,descriptor:{name:"a_ThetaOffset",shaderLocation:this.attributeLocation.THETA_OFFSET,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{thetaOffset:n=1}=e;return[n]}}})}}const fT=`#define LineTypeSolid 0.0
#define LineTypeDash 1.0
#define Animate 0.0
#define LineTexture 1.0

uniform sampler2D u_texture;

layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array: [10.0, 5., 0, 0];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_globel;
  float u_globel_radius;
  float u_global_height: 10;
  float segmentNumber;
  float u_line_type: 0.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_time;
  float u_linearColor: 0.0;
};

in vec4 v_color;
in vec4 v_dash_array;
in float v_segmentIndex;
in vec2 v_iconMapUV;
in vec4 v_line_data;

out vec4 outputColor;

#pragma include "picking"

void main() {
  float animateSpeed = 0.0; // 运动速度
  float d_distance_ratio = v_line_data.g; // 当前点位距离占线总长的比例
  outputColor = v_color;

  if(u_line_type == LineTypeDash) {
    float flag = 0.;
    float dashLength = mod(d_distance_ratio, v_dash_array.x + v_dash_array.y + v_dash_array.z + v_dash_array.w);
    if(dashLength < v_dash_array.x || (dashLength > (v_dash_array.x + v_dash_array.y) && dashLength <  v_dash_array.x + v_dash_array.y + v_dash_array.z)) {
      flag = 1.;
    }
    outputColor.a *=flag;
  }

  if(u_animate.x == Animate && u_line_texture != LineTexture) {
      animateSpeed = u_time / u_animate.y;
      float alpha =1.0 - fract( mod(1.0- d_distance_ratio, u_animate.z)* (1.0/ u_animate.z) + u_time / u_animate.y);

      alpha = (alpha + u_animate.w -1.0) / u_animate.w;
      // alpha = smoothstep(0., 1., alpha);
      alpha = clamp(alpha, 0.0, 1.0);
      outputColor.a *= alpha;

      // u_animate
      // x enable
      // y duration
      // z interval
      // w trailLength
  }

  if(u_line_texture == LineTexture && u_line_type != LineTypeDash) { // while load texture
    // float arcRadio = smoothstep( 0.0, 1.0, (v_segmentIndex / segmentNumber));
    float arcRadio = v_segmentIndex / (segmentNumber - 1.0);
    float count = v_line_data.b; // // 贴图在弧线上重复的数量

    float time = 0.0;
    if(u_animate.x == Animate) {
      time = u_time / u_animate.y;
    }
    float redioCount = arcRadio * count;

    float u = fract(redioCount - time);

    float v = v_line_data.a;  // 线图层贴图部分的 v 坐标值
    vec2 uv= v_iconMapUV / u_textSize + vec2(u, v) / u_textSize * 64.;
    vec4 pattern = texture(SAMPLER_2D(u_texture), uv);

    if(u_animate.x == Animate) {
      float currentPlane = floor(redioCount - time);
      float textureStep = floor(count * u_animate.z);
      float a = mod(currentPlane, textureStep);
      if(a < textureStep - 1.0) {
        pattern = vec4(0.0);
      }
    }

    if(u_textureBlend == 0.0) { // normal
      pattern.a = 0.0;
      outputColor = filterColor(outputColor + pattern);
    } else { // replace
        pattern.a *= v_color.a;
        if(outputColor.a <= 0.0) {
          pattern.a = 0.0;
          discard;
        } else {
          outputColor = filterColor(pattern);
        }
    }

  } else {
    outputColor = filterColor(outputColor);
  }
}
`,hT=`#define LineTypeSolid 0.0
#define LineTypeDash 1.0
#define Animate 0.0
#define LineTexture 1.0

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_INSTANCE) in vec4 a_Instance;
layout(location = ATTRIBUTE_LOCATION_INSTANCE_64LOW) in vec4 a_Instance64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_iconMapUV;


layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array: [10.0, 5., 0, 0];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_globel;
  float u_globel_radius;
  float u_global_height: 10;
  float segmentNumber;
  float u_line_type: 0.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_time;
  float u_linearColor: 0.0;
};
out vec4 v_color;
out vec4 v_dash_array;
out float v_segmentIndex;
out vec2 v_iconMapUV;
out vec4 v_line_data;

#pragma include "projection"
#pragma include "project"
#pragma include "picking"

float maps (float value, float start1, float stop1, float start2, float stop2) {
  return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
}

float getSegmentRatio(float index) {
  return smoothstep(0.0, 1.0, index / (segmentNumber - 1.0));
}

float paraboloid(vec2 source, vec2 target, float ratio) {
  vec2 x = mix(source, target, ratio);
  vec2 center = mix(source, target, 0.5);
  float dSourceCenter = distance(source, center);
  float dXCenter = distance(x, center);
  return (dSourceCenter + dXCenter) * (dSourceCenter - dXCenter);
}

vec3 getPos(vec2 source, vec2 target, float segmentRatio) {
  float vertex_height = paraboloid(source, target, segmentRatio);

  return vec3(
    mix(source, target, segmentRatio),
    sqrt(max(0.0, vertex_height))
  );
}
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);

  vec2 offset = dir_screenspace * offset_direction * setPickingSize(a_Size) / 2.0;

  return offset;
}
vec2 getNormal(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
  return dir_screenspace.xy * sign(offset_direction);
}

float torad(float deg) {
  return (deg / 180.0) * acos(-1.0);
}

vec3 lglt2xyz(vec2 lnglat) {
  float pi = 3.1415926;
  // + Math.PI/2 是为了对齐坐标
  float lng = torad(lnglat.x) + pi / 2.0;
  float lat = torad(lnglat.y);

  // 手动增加一些偏移，减轻面的冲突
  float radius = u_globel_radius;

  float z = radius * cos(lat) * cos(lng);
  float x = radius * cos(lat) * sin(lng);
  float y = radius * sin(lat);
  return vec3(x, y, z);
}

void main() {
  //vs中计算渐变色
  if(u_linearColor==1.0){
    float d_segmentIndex = a_Position.x + 1.0; // 当前顶点在弧线中所处的分段位置
    v_color = mix(u_sourceColor, u_targetColor, d_segmentIndex/segmentNumber);
  }
  else{
    v_color = a_Color;
  }
  v_color.a = v_color.a * opacity;
  vec2 source = project_position(vec4(a_Instance.rg, 0, 0), a_Instance64Low.xy).xy;
  vec2 target = project_position(vec4(a_Instance.ba, 0, 0), a_Instance64Low.zw).xy;
  float segmentIndex = a_Position.x;
  float segmentRatio = getSegmentRatio(segmentIndex);
  float indexDir = mix(-1.0, 1.0, step(segmentIndex, 0.0));

  float d_distance_ratio;
   if(u_line_type == LineTypeDash) {
    d_distance_ratio = segmentIndex / segmentNumber;
    float total_Distance = pixelDistance(source, target) / 2.0 * PI;
    v_dash_array = pow(2.0, 20.0 - u_Zoom) * u_dash_array / (total_Distance / segmentNumber * segmentIndex);
  }
    if(u_animate.x == Animate) {
      d_distance_ratio = segmentIndex / segmentNumber;
  }
  v_line_data.g = d_distance_ratio; // 当前点位距离占线总长的比例

  float nextSegmentRatio = getSegmentRatio(segmentIndex + indexDir);
  vec3 curr = getPos(source, target, segmentRatio);
  vec3 next = getPos(source, target, nextSegmentRatio);
  vec2 offset = getExtrusionOffset((next.xy - curr.xy) * indexDir, a_Position.y);
  // v_normal = getNormal((next.xy - curr.xy) * indexDir, a_Position.y);


  v_segmentIndex = a_Position.x;
  if(LineTexture == u_line_texture && u_line_type != LineTypeDash) { // 开启贴图模式

    float arcDistrance = length(source - target);
    float pixelLen =  project_pixel_texture(u_icon_step);
    v_line_data.b = floor(arcDistrance/pixelLen); // 贴图在弧线上重复的数量

    vec2 projectOffset = project_pixel(offset);
    float lineOffsetWidth = length(projectOffset + projectOffset * sign(a_Position.y)); // 线横向偏移的距离
    float linePixelSize = project_pixel(a_Size);  // 定点位置偏移，按地图等级缩放后的距离
    v_line_data.a = lineOffsetWidth/linePixelSize;  // 线图层贴图部分的 v 坐标值

    v_iconMapUV = a_iconMapUV;
  }


  gl_Position = project_common_position_to_clipspace(vec4(curr.xy + project_pixel(offset), curr.z * thetaOffset, 1.0));

  // 地球模式
  if(u_globel > 0.0) {
    vec3 startLngLat = lglt2xyz(a_Instance.rg);
    vec3 endLngLat = lglt2xyz(a_Instance.ba);
    float globalRadius = length(startLngLat);

    vec3 lineDir = normalize(endLngLat - startLngLat);
    vec3 midPointDir = normalize((startLngLat + endLngLat)/2.0);

    // 线的偏移
    vec3 lnglatOffset = cross(lineDir, midPointDir) * a_Position.y;
    // 计算起始点和终止点的距离
    float lnglatLength = length(a_Instance.rg - a_Instance.ba)/50.0;
    // 计算飞线各个节点相应的高度
    float lineHeight = u_global_height * (-4.0*segmentRatio*segmentRatio + 4.0 * segmentRatio) * lnglatLength;
    // 地球点位
    vec3 globalPoint = normalize(mix(startLngLat, endLngLat, segmentRatio)) * (globalRadius + lineHeight) + lnglatOffset * a_Size;

    gl_Position = u_ViewProjectionMatrix * vec4(globalPoint, 1.0);
  }


  setPickingColor(a_PickingColor);
}
`,dT={solid:0,dash:1};class zc extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas()}),this.layer.render();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.LINEAR,min:y.LINEAR,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128}),this.textures=[this.texture]})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,INSTANCE:10,INSTANCE_64LOW:11,UV:12,THETA_OFFSET:13})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,textureBlend:r="normal",lineType:i="solid",dashArray:o=[10,5],lineTexture:s=!1,iconStep:a=100,segmentNumber:u=30,globalArcHeight:l=10}=this.layer.getLayerConfig(),{animateOption:f}=this.layer.getLayerConfig();o.length===2&&o.push(0,0);let c=0,h=[0,0,0,0],d=[0,0,0,0];if(e&&n&&(h=Ce(e),d=Ce(n),c=1),this.rendererService.getDirty()){var p;(p=this.texture)===null||p===void 0||p.bind()}const _={u_animate:this.animateOption2Array(f),u_dash_array:o,u_sourceColor:h,u_targetColor:d,u_textSize:[1024,this.iconService.canvasHeight||128],u_globel:this.mapService.version==="GLOBEL"?1:0,u_globel_radius:vd,u_global_height:l,segmentNumber:u,u_line_type:dT[i]||0,u_icon_step:a,u_line_texture:s?1:0,u_textureBlend:r==="normal"?0:1,u_time:this.layer.getLayerAnimateTime()||0,u_linearColor:c};return this.getUniformsBufferInfo(_)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.updateTexture(),e.iconService.on("imageUpdate",e.updateTexture),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}getShaders(){return{frag:fT,vert:hT,type:""}}buildModels(){var e=this;return Y(function*(){const{segmentNumber:n=30}=e.layer.getLayerConfig(),{frag:r,vert:i,type:o}=e.getShaders();return[yield e.layer.buildLayerModel({moduleName:"lineArc3d"+o,vertexShader:i,fragmentShader:r,defines:e.getDefines(),inject:e.getInject(),triangulation:za,styleOption:{segmentNumber:n}})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"instance",type:re.Attribute,descriptor:{name:"a_Instance",shaderLocation:this.attributeLocation.INSTANCE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[r[3],r[4],r[5],r[6]]}}),this.styleAttributeService.registerStyleAttribute({name:"instance64Low",type:re.Attribute,descriptor:{name:"a_Instance64Low",shaderLocation:this.attributeLocation.INSTANCE_64LOW,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[ke(r[3]),ke(r[4]),ke(r[5]),ke(r[6])]}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_iconMapUV",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{texture:r}=e,{x:i,y:o}=n[r]||{x:0,y:0};return[i,o]}}}),this.styleAttributeService.registerStyleAttribute({name:"thetaOffset",type:re.Attribute,descriptor:{name:"a_ThetaOffset",shaderLocation:this.attributeLocation.THETA_OFFSET,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{thetaOffset:n=1}=e;return[n]}}})}}const Vc={circle:2,triangle:2,diamond:4,rect:2,classic:3,halfTriangle:2,none:0},ut=1/2;function pT(t,e){const{width:n=2,height:r=1}=e;return{vertices:[0,ut*t,1*t*n,-(r+ut)*t,1*t*n,(r-ut)*t,0,ut*t,1*t*n,-(r+ut)*t,1*t*n,(r-ut)*t],indices:[3,4,5],outLineIndices:[0,1,2],normals:[1*t,-2*t,1,-2*t,1.5*t,1,1*t,1.5*t,1,0,0,0,0,0,0,0,0,0],dimensions:2}}function _T(t,e){const{width:n=2,height:r=3}=e;return{vertices:[0,0,1*t*n,1*r,1*t*n,-1*r,0,0,1*t*n,1*r,1*t*n,-1*r],outLineIndices:[0,1,2],indices:[3,4,5],normals:[0,-1.5*t,1,2,1*t,1,-2,1*t,1,0,0,0,0,0,0,0,0,0],dimensions:2}}function vT(t,e){const{width:n=2,height:r=2}=e;return{vertices:[0,r/2,t*n*1,r/2,t*n*1,-r/2,0,-r/2,0,r/2,t*n*1,r/2,t*n*1,-r/2,0,-r/2],dimensions:2,indices:[4,5,6,4,6,7],outLineIndices:[0,1,2,0,2,3],normals:[0,-t,1,1,0,1,0,-t,1,-1,-0,1,0,0,0,0,0,0,0,0,0,0,0,0]}}function gT(t,e){const{width:n=2,height:r=3}=e;return{vertices:[0,0,1*n*t,.5*r,2*n*t,0,1*n*t,-.5*r,0,0,1*n*t,.5*r,2*n*t,0,1*n*t,-.5*r],dimensions:2,indices:[4,5,6,4,6,7],outLineIndices:[0,1,2,0,2,3],normals:[0,-t,1,1,0,1,0,-t,1,-1,-0,1,0,0,0,0,0,0,0,0,0,0,0,0]}}function mT(t,e){const{width:n=2,height:r=3}=e;return{vertices:[0,0,2*t*n,1*r,1.5*t*n,0,2*t*n,-1*r,0,0,2*t*n,1*r,1.5*t*n,0,2*t*n,-1*r],dimensions:2,indices:[4,5,6,4,6,7],outLineIndices:[0,1,2,0,2,3],normals:[0,-t,1,1,0,1,0,-t,1,-1,-0,1,0,0,0,0,0,0,0,0,0,0,0,0]}}function ET(t,e){const{width:n=2,height:r=2}=e,i=Qs(),o=Qr.flatten([i]),s=Qr(o.vertices,o.holes,o.dimensions),a=i.map(u=>[u[0]*n*t,u[1]*r]).flat();return{vertices:[...a,...a],dimensions:2,indices:s.map(u=>u+i.length),outLineIndices:s,normals:[...i.map(u=>[u[1]*r,u[0]*n*t,1]).flat(),...new Array(i.length*3).fill(0)]}}function yT(t,e=0,n){const r=typeof n.source=="object"?n.source.type:n.source,i=typeof n.target=="object"?n.target.type:n.target,{width:o=r?Vc[r]:0}=typeof n.source=="object"?n.source:{},{width:s=i?Vc[i]:0}=typeof n.target=="object"?n.target:{};return{vertices:[0,ut,1*o,...t,1,ut,-1*s,...t,1,-ut,-1*s,...t,0,-ut,1*o,...t,0,ut,1*o,...t,1,ut,-1*s,...t,1,-ut,-1*s,...t,0,-ut,1*o,...t],outLineIndices:[0,1,2,0,2,3].map(a=>a+e),indices:[4,5,6,4,6,7].map(a=>a+e),normals:[1,-1,1,1,1,1,-1,0,1,-1,0,1,0,0,0,0,0,0,0,0,0,0,0,0],dimensions:2}}function Hc(t,e){const n=typeof t=="object"?t.type:t,r=e==="source"?1:-1,i=typeof t=="object"?t:{};switch(n){case"circle":return ET(r,i);case"triangle":return _T(r,i);case"diamond":return gT(r,i);case"rect":return vT(r,i);case"classic":return mT(r,i);case"halfTriangle":return pT(r,i);default:return{vertices:[],indices:[],normals:[],dimensions:2,outLineIndices:[],outLineNormals:[]}}}function AT(t){const e=t.coordinates.flat(),n=1;return{vertices:[1,0,0,...e,1,2,-3,...e,1,1,-3,...e,0,1,0,...e,0,0,0,...e,1,0,0,...e,1,2,-3,...e,1,1,-3,...e,0,1,0,...e,0,0,0,...e],normals:[-1,2*n,1,2*n,-n,1,n,-n,1,n,-n,1,-1,-n,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],indices:[0,1,2,0,2,3,0,3,4,5,6,7,5,7,8,5,8,9],size:7}}function TT(t,e){return e?ST(t,e):AT(t)}function ST(t,e){const n=t.coordinates.flat(),{target:r="classic",source:i="circle"}=e,o=Xc(Hc(i,"source"),n,0,0),s=yT(n,o.vertices.length/7,e),a=Xc(Hc(r,"target"),n,1,o.vertices.length/7+s.vertices.length/7);return{vertices:[...o.vertices,...s.vertices,...a.vertices],indices:[...o.outLineIndices,...s.outLineIndices,...a.outLineIndices,...o.indices,...s.indices,...a.indices],normals:[...o.normals,...s.normals,...a.normals],size:7}}function Xc(t,e,n=1,r=0){const i=[],{vertices:o,indices:s,dimensions:a,outLineIndices:u}=t;for(let l=0;l<o.length;l+=a)i.push(n,o[l+1],o[l],...e);return W(W({},t),{},{vertices:i,indices:s.map(l=>l+r),outLineIndices:u.map(l=>l+r)})}const RT=`// #extension GL_OES_standard_derivatives : enable

in vec4 v_color;
out vec4 outputColor;

// line texture

#pragma include "picking"

void main() {
  outputColor = v_color;
  outputColor = filterColor(outputColor);
}
`,CT=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec2 a_Size;
layout(location = ATTRIBUTE_LOCATION_INSTANCE) in vec4 a_Instance;
layout(location = ATTRIBUTE_LOCATION_INSTANCE_64LOW) in vec4 a_Instance64Low;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;

layout(std140) uniform commonUniorm {
  float u_gap_width: 1.0;
  float u_stroke_width: 1.0;
  float u_stroke_opacity: 1.0;
};

#pragma include "projection"
#pragma include "project"
#pragma include "picking"

out vec4 v_color;

vec2 project_pixel_offset(vec2 offsets) {
  vec2 data = project_pixel(offsets);

  return vec2(data.x, -data.y);
}

vec2 line_dir(vec2 target, vec2 source) {
  return normalize(ProjectFlat(target) - ProjectFlat(source));
}


void main() {
  // 透明度计算
  vec2 source_world = a_Instance.rg; // 起点
  vec2 target_world = a_Instance.ba; // 终点
  vec2 flowlineDir = line_dir(target_world, source_world);
  vec2 perpendicularDir = vec2(-flowlineDir.y, flowlineDir.x);

  vec2 position = mix(source_world, target_world, a_Position.x);
  vec2 position64Low = mix(a_Instance64Low.rg, a_Instance64Low.ba, a_Position.x);

  float lengthCommon = length(
    project_position(vec4(target_world, 0, 1)) - project_position(vec4(source_world, 0, 1))
  );
  vec2 offsetDistances = a_Size.x * project_pixel_offset(vec2(a_Position.y, a_Position.z)); // Mapbox || 高德
  vec2 limitedOffsetDistances = clamp(
    offsetDistances,
    project_pixel(-lengthCommon * 0.2),
    project_pixel(lengthCommon * 0.2)
  );

  float startOffsetCommon = project_pixel(offsets[0]);
  float endOffsetCommon = project_pixel(offsets[1]);
  float endpointOffset = mix(
    clamp(startOffsetCommon, 0.0, lengthCommon * 0.2),
    -clamp(endOffsetCommon, 0.0, lengthCommon * 0.2),
    a_Position.x
  );

  vec2 normalsCommon = u_stroke_width * project_pixel_offset(vec2(a_Normal.x, a_Normal.y));

  float gapCommon = -1. * project_pixel(u_gap_width);
  vec3 offsetCommon = vec3(
    flowlineDir * (limitedOffsetDistances[1] + normalsCommon.y + endpointOffset * 1.05) -
      perpendicularDir * (limitedOffsetDistances[0] + gapCommon + normalsCommon.x),
    0.0
  );

  vec4 project_pos = project_position(vec4(position.xy, 0, 1.0), position64Low);

  vec4 fillColor = vec4(a_Color.rgb, a_Color.a * opacity);
  v_color = mix(fillColor, vec4(u_stroke.xyz, u_stroke.w * fillColor.w * u_stroke_opacity), a_Normal.z);

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy +  offsetCommon.xy, 0., 1.0));

  setPickingColor(a_PickingColor);
}
`;class xT extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,INSTANCE:10,INSTANCE_64LOW:11,NORMAL:12})}getCommonUniformsInfo(){const{gapWidth:e=2,strokeWidth:n=1,strokeOpacity:r=1}=this.layer.getLayerConfig(),i={u_gap_width:e,u_stroke_width:n,u_stroke_opacity:r};return this.getUniformsBufferInfo(i)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return[yield e.layer.buildLayerModel({moduleName:"flow_line",vertexShader:CT,fragmentShader:RT,defines:e.getDefines(),inject:e.getInject(),triangulation:TT,styleOption:e.layer.getLayerConfig().symbol,primitive:y.TRIANGLES,depth:{enable:!1},pick:!1})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0],n[1]]:[n,0]}}}),this.styleAttributeService.registerStyleAttribute({name:"instance",type:re.Attribute,descriptor:{name:"a_Instance",shaderLocation:this.attributeLocation.INSTANCE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[r[3],r[4],r[5],r[6]]}}),this.styleAttributeService.registerStyleAttribute({name:"instance64Low",type:re.Attribute,descriptor:{name:"a_Instance64Low",shaderLocation:this.attributeLocation.INSTANCE_64LOW,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[ke(r[3]),ke(r[4]),ke(r[5]),ke(r[6])]}}),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}})}}const bT=`#define LineTypeSolid 0.0
#define LineTypeDash 1.0
#define Animate 0.0
#define LineTexture 1.0

uniform sampler2D u_texture;
layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array: [10.0, 5., 0, 0];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float segmentNumber;
  float u_line_type: 0.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_time;
  float u_linearColor: 0;
};

in vec4 v_dash_array;
in vec4 v_color;
in vec2 v_iconMapUV;
in vec4 v_line_data;
in float v_distance_ratio;

out vec4 outputColor;
#pragma include "picking"
#pragma include "project"
#pragma include "projection"

void main() {

  float animateSpeed = 0.0;
  float d_segmentIndex = v_line_data.g;

  // 设置弧线的底色
  if(u_linearColor == 1.0) { // 使用渐变颜色
    outputColor = mix(u_sourceColor, u_targetColor, d_segmentIndex/segmentNumber);
    outputColor.a *= v_color.a;
  } else { // 使用 color 方法传入的颜色
    outputColor = v_color;
  }

  // float blur = 1.- smoothstep(u_blur, 1., length(v_normal.xy));
  // float blur = smoothstep(1.0, u_blur, length(v_normal.xy));
  if(u_line_type == LineTypeDash) {
    float dashLength = mod(v_distance_ratio, v_dash_array.x + v_dash_array.y + v_dash_array.z + v_dash_array.w);
    if(dashLength < v_dash_array.x || (dashLength > (v_dash_array.x + v_dash_array.y) && dashLength <  v_dash_array.x + v_dash_array.y + v_dash_array.z)) {
      // 实线部分
    } else {
      // 虚线部分
      discard;
    };
  }

  // 设置弧线的动画模式
  if(u_animate.x == Animate) {
      animateSpeed = u_time / u_animate.y;
      float alpha =1.0 - fract( mod(1.0- v_distance_ratio, u_animate.z)* (1.0/ u_animate.z) + u_time / u_animate.y);
      alpha = (alpha + u_animate.w -1.0) / u_animate.w;
      alpha = smoothstep(0., 1., alpha);
      outputColor.a *= alpha;
  }

  // 设置弧线的贴图
  if(LineTexture == u_line_texture && u_line_type != LineTypeDash) {
    float arcRadio = smoothstep( 0.0, 1.0, (d_segmentIndex / (segmentNumber - 1.0)));
    // float arcRadio = d_segmentIndex / (segmentNumber - 1.0);
    float count = v_line_data.b; // 贴图在弧线上重复的数量
    float u = fract(arcRadio * count - animateSpeed * count);
    // float u = fract(arcRadio * count - animateSpeed);
    if(u_animate.x == Animate) {
      u = outputColor.a/v_color.a;
    }

    float v = v_line_data.a; // 线图层贴图部分的 v 坐标值

    vec2 uv= v_iconMapUV / u_textSize + vec2(u, v) / u_textSize * 64.;
    vec4 pattern = texture(SAMPLER_2D(u_texture), uv);

    // 设置贴图和底色的叠加模式
    if(u_textureBlend == 0.0) { // normal
      pattern.a = 0.0;
      outputColor = filterColor(outputColor + pattern);
    } else { // replace
        pattern.a *= v_color.a;
        if(outputColor.a <= 0.0) {
          pattern.a = 0.0;
        }
        outputColor = filterColor(pattern);
    }
  } else {
    outputColor = filterColor(outputColor);
  }

  // gl_FragColor = filterColor(gl_FragColor);
}
`,IT=`#define LineTypeSolid (0.0)
#define LineTypeDash (1.0)
#define Animate (0.0)
#define LineTexture (1.0)

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_INSTANCE) in vec4 a_Instance;
layout(location = ATTRIBUTE_LOCATION_INSTANCE_64LOW) in vec4 a_Instance64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_iconMapUV;

layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array: [10.0, 5., 0, 0];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float segmentNumber;
  float u_line_type: 0.0;
  float u_icon_step: 100;
  float u_line_texture: 0.0;
  float u_textureBlend;
  float u_time;
  float u_linearColor: 0;
};

out vec4 v_dash_array;
out vec4 v_color;
out vec2 v_iconMapUV;
out vec4 v_line_data;
out float v_distance_ratio;

#pragma include "projection"
#pragma include "project"
#pragma include "picking"

float maps(float value, float start1, float stop1, float start2, float stop2) {
  return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
}

float getSegmentRatio(float index) {
  return index / (segmentNumber - 1.0);
}

float paraboloid(vec2 source, vec2 target, float ratio) {
  vec2 x = mix(source, target, ratio);
  vec2 center = mix(source, target, 0.5);
  float dSourceCenter = distance(source, center);
  float dXCenter = distance(x, center);
  return (dSourceCenter + dXCenter) * (dSourceCenter - dXCenter);
}

vec3 getPos(vec2 source, vec2 target, float segmentRatio) {
  float vertex_height = paraboloid(source, target, segmentRatio);

  return vec3(mix(source, target, segmentRatio), sqrt(max(0.0, vertex_height)));
}
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
  vec2 offset = dir_screenspace * offset_direction * setPickingSize(a_Size) / 2.0;
  return offset;
}
vec2 getNormal(vec2 line_clipspace, float offset_direction) {
  // normalized direction of the line
  vec2 dir_screenspace = normalize(line_clipspace);
  // rotate by 90 degrees
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
  return dir_screenspace.xy * sign(offset_direction);
}
float getAngularDist(vec2 source, vec2 target) {
  vec2 delta = source - target;
  vec2 sin_half_delta = sin(delta / 2.0);
  float a =
    sin_half_delta.y * sin_half_delta.y +
    cos(source.y) * cos(target.y) * sin_half_delta.x * sin_half_delta.x;
  return 2.0 * atan(sqrt(a), sqrt(1.0 - a));
}

vec2 midPoint(vec2 source, vec2 target) {
  vec2 center = target - source;
  float r = length(center);
  float theta = atan(center.y, center.x);
  float thetaOffset = 0.314;
  float r2 = r / 2.0 / cos(thetaOffset);
  float theta2 = theta + thetaOffset;
  vec2 mid = vec2(r2 * cos(theta2) + source.x, r2 * sin(theta2) + source.y);
  return mid;
}
float bezier3(vec3 arr, float t) {
  float ut = 1.0 - t;
  return (arr.x * ut + arr.y * t) * ut + (arr.y * ut + arr.z * t) * t;
}

vec2 interpolate(vec2 source, vec2 target, float angularDist, float t) {
  if (abs(angularDist - PI) < 0.001) {
    return (1.0 - t) * source + t * target;
  }
  float a = sin((1.0 - t) * angularDist) / sin(angularDist);
  float b = sin(t * angularDist) / sin(angularDist);
  vec2 sin_source = sin(source);
  vec2 cos_source = cos(source);
  vec2 sin_target = sin(target);
  vec2 cos_target = cos(target);
  float x = a * cos_source.y * cos_source.x + b * cos_target.y * cos_target.x;
  float y = a * cos_source.y * sin_source.x + b * cos_target.y * sin_target.x;
  float z = a * sin_source.y + b * sin_target.y;
  return vec2(atan(y, x), atan(z, sqrt(x * x + y * y)));

}

void main() {
  v_color = a_Color;
  v_color.a = v_color.a * opacity;
  vec2 source = radians(a_Instance.rg);
  vec2 target = radians(a_Instance.ba);
  float angularDist = getAngularDist(source, target);
  float segmentIndex = a_Position.x;
  float segmentRatio = getSegmentRatio(segmentIndex);
  float indexDir = mix(-1.0, 1.0, step(segmentIndex, 0.0));

  if (u_line_type == LineTypeDash) {
    v_distance_ratio = segmentIndex / segmentNumber;
    float total_Distance = pixelDistance(source, target) / 2.0 * PI;
    total_Distance = total_Distance * 16.0; // total_Distance*16.0 调整默认的效果
    v_dash_array = pow(2.0, 20.0 - u_Zoom) * u_dash_array / total_Distance;
  }

  if (u_animate.x == Animate) {
    v_distance_ratio = segmentIndex / segmentNumber;
  }

  float nextSegmentRatio = getSegmentRatio(segmentIndex + indexDir);
  v_distance_ratio = segmentIndex / segmentNumber;

  vec4 curr = project_position(vec4(degrees(interpolate(source, target, angularDist, segmentRatio)), 0.0, 1.0), a_Instance64Low.xy);
  vec4 next = project_position(vec4(degrees(interpolate(source, target, angularDist, nextSegmentRatio)), 0.0, 1.0), a_Instance64Low.zw);

  // v_normal = getNormal((next.xy - curr.xy) * indexDir, a_Position.y);
  vec2 offset = project_pixel(getExtrusionOffset((next.xy - curr.xy) * indexDir, a_Position.y));
  //  vec4 project_pos = project_position(vec4(curr.xy, 0, 1.0));
  // gl_Position = project_common_position_to_clipspace(vec4(curr.xy + offset, curr.z, 1.0));

  v_line_data.g = a_Position.x; // 该顶点在弧线上的分段排序
  if (LineTexture == u_line_texture) {
    float d_arcDistrance = length(source - target);
    d_arcDistrance = project_pixel(d_arcDistrance);

    float d_pixelLen = project_pixel(u_icon_step) / 8.0;
    v_line_data.b = floor(d_arcDistrance / d_pixelLen); // 贴图在弧线上重复的数量

    float lineOffsetWidth = length(offset + offset * sign(a_Position.y)); // 线横向偏移的距离
    float linePixelSize = project_pixel(a_Size); // 定点位置偏移，按地图等级缩放后的距离
    v_line_data.a = lineOffsetWidth / linePixelSize; // 线图层贴图部分的 v 坐标值

    v_iconMapUV = a_iconMapUV;
  }

  gl_Position = project_common_position_to_clipspace(vec4(curr.xy + offset, 0, 1.0));
  setPickingColor(a_PickingColor);
}

`,OT={solid:0,dash:1};class MT extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas()}),this.layer.render();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.NEAREST,min:y.NEAREST,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128}),this.textures=[this.texture]})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,INSTANCE:10,INSTANCE_64LOW:11,UV:12})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,textureBlend:r="normal",lineType:i="solid",dashArray:o=[10,5],lineTexture:s=!1,iconStep:a=100,segmentNumber:u=30}=this.layer.getLayerConfig(),{animateOption:l}=this.layer.getLayerConfig();if(o.length===2&&o.push(0,0),this.rendererService.getDirty()){var f;(f=this.texture)===null||f===void 0||f.bind()}let c=0,h=[0,0,0,0],d=[0,0,0,0];e&&n&&(h=Ce(e),d=Ce(n),c=1);let p=this.layer.getLayerAnimateTime();isNaN(p)&&(p=0);const _={u_animate:this.animateOption2Array(l),u_dash_array:o,u_sourceColor:h,u_targetColor:d,u_textSize:[1024,this.iconService.canvasHeight||128],segmentNumber:u,u_line_type:OT[i]||0,u_icon_step:a,u_line_texture:s?1:0,u_textureBlend:r==="normal"?0:1,u_time:p,u_linearColor:c};return this.getUniformsBufferInfo(_)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.updateTexture(),e.iconService.on("imageUpdate",e.updateTexture),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}buildModels(){var e=this;return Y(function*(){const{segmentNumber:n=30}=e.layer.getLayerConfig();return[yield e.layer.buildLayerModel({moduleName:"lineGreatCircle",vertexShader:IT,fragmentShader:bT,triangulation:za,styleOption:{segmentNumber:n},defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1}})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"instance",type:re.Attribute,descriptor:{name:"a_Instance",shaderLocation:this.attributeLocation.INSTANCE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[r[3],r[4],r[5],r[6]]}}),this.styleAttributeService.registerStyleAttribute({name:"instance64Low",type:re.Attribute,descriptor:{name:"a_Instance64Low",shaderLocation:this.attributeLocation.INSTANCE_64LOW,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>[ke(r[3]),ke(r[4]),ke(r[5]),ke(r[6])]}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_iconMapUV",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{texture:r}=e,{x:i,y:o}=n[r]||{x:0,y:0};return[i,o]}}})}}const PT=`// #extension GL_OES_standard_derivatives : enable
#define Animate 0.0
#define LineTexture 1.0

uniform sampler2D u_texture;
layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array;
  vec4 u_blur;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_icon_step: 100;
  float u_heightfixed: 0.0;
  float u_vertexScale: 1.0;
  float u_raisingHeight: 0.0;
  float u_strokeWidth: 0.0;
  float u_textureBlend;
  float u_line_texture;
  float u_linearDir: 1.0;
  float u_linearColor: 0;
  float u_time;
};

in vec4 v_color;
in vec4 v_stroke;
// dash
in vec4 v_dash_array;
in float v_d_distance_ratio;
in vec2 v_iconMapUV;
in vec4 v_texture_data;

out vec4 outputColor;
#pragma include "picking"

// [animate, duration, interval, trailLength],
void main() {
  if(u_dash_array!=vec4(0.0)){
    float dashLength = mod(v_d_distance_ratio, v_dash_array.x + v_dash_array.y + v_dash_array.z + v_dash_array.w);
    if(!(dashLength < v_dash_array.x || (dashLength > (v_dash_array.x + v_dash_array.y) && dashLength <  v_dash_array.x + v_dash_array.y + v_dash_array.z))) {
      // 虚线部分
      discard;
    };
  }
  float animateSpeed = 0.0; // 运动速度
  float d_distance_ratio = v_texture_data.r; // 当前点位距离占线总长的比例
  if(u_linearDir < 1.0) {
    d_distance_ratio = v_texture_data.a;
  }
  if(u_linearColor == 1.0) { // 使用渐变颜色
    outputColor = mix(u_sourceColor, u_targetColor, d_distance_ratio);
    outputColor.a *= v_color.a;
  } else { // 使用 color 方法传入的颜色
     outputColor = v_color;
  }
  // anti-alias
  // float blur = 1.0 - smoothstep(u_blur, 1., length(v_normal.xy));
  if(u_animate.x == Animate) {
      animateSpeed = u_time / u_animate.y;
       float alpha =1.0 - fract( mod(1.0- d_distance_ratio, u_animate.z)* (1.0/ u_animate.z) + animateSpeed);
      alpha = (alpha + u_animate.w -1.0) / u_animate.w;
      alpha = smoothstep(0., 1., alpha);
      outputColor.a *= alpha;
  }

  if(u_line_texture == LineTexture) { // while load texture
    float aDistance = v_texture_data.g;      // 当前顶点的距离
    float d_texPixelLen = v_texture_data.b;  // 贴图的像素长度，根据地图层级缩放
    float u = fract(mod(aDistance, d_texPixelLen)/d_texPixelLen - animateSpeed);
    float v = v_texture_data.a;  // 线图层贴图部分的 v 坐标值

    // v = max(smoothstep(0.95, 1.0, v), v);
    vec2 uv= v_iconMapUV / u_textSize + vec2(u, v) / u_textSize * 64.;
     vec4 pattern = texture(SAMPLER_2D(u_texture), uv);

    if(u_textureBlend == 0.0) { // normal
      pattern.a = 0.0;
      outputColor += pattern;
    } else { // replace
        pattern.a *= v_color.a;
        if(outputColor.a <= 0.0) {
          pattern.a = 0.0;
        }
        outputColor = pattern;
    }
  } 

  float v = v_texture_data.a;
  float strokeWidth = min(0.5, u_strokeWidth);
  // 绘制 border
  if(strokeWidth > 0.01) {
    float borderOuterWidth = strokeWidth / 2.0;


    if(v >= 1.0 - strokeWidth || v <= strokeWidth) {
      if(v > strokeWidth) { // 外侧
        float linear = smoothstep(0.0, 1.0, (v - (1.0 - strokeWidth))/strokeWidth);
        //  float linear = step(0.0, (v - (1.0 - borderWidth))/borderWidth);
        outputColor.rgb = mix(outputColor.rgb, v_stroke.rgb, linear);
      } else if(v <= strokeWidth) {
        float linear = smoothstep(0.0, 1.0, v/strokeWidth);
        outputColor.rgb = mix(v_stroke.rgb, outputColor.rgb, linear);
      }
    }

    if(v < borderOuterWidth) {
      outputColor.a = mix(0.0, outputColor.a, v/borderOuterWidth);
    } else if(v > 1.0 - borderOuterWidth) {
      outputColor.a = mix(outputColor.a, 0.0, (v - (1.0 - borderOuterWidth))/borderOuterWidth);
    }
  }

  // blur
  float blurV = v_texture_data.a;
  if(blurV < 0.5) {
    outputColor.a *= mix(u_blur.r, u_blur.g, blurV/0.5);
  } else {
    outputColor.a *= mix(u_blur.g, u_blur.b, (blurV - 0.5)/0.5);
  }
  
  outputColor = filterColor(outputColor);
}
`,NT=`#define Animate (0.0)

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec2 a_Size;
layout(location = ATTRIBUTE_LOCATION_DISTANCE_INDEX) in vec3 a_DistanceAndIndexAndMiter;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec4 a_Normal_Total_Distance;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_iconMapUV;

layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_dash_array;
  vec4 u_blur;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_icon_step: 100;
  float u_heightfixed: 0.0;
  float u_vertexScale: 1.0;
  float u_raisingHeight: 0.0;
  float u_strokeWidth: 0.0;
  float u_textureBlend;
  float u_line_texture;
  float u_linearDir: 1.0;
  float u_linearColor: 0;
  float u_time;
};

out vec4 v_color;
out vec4 v_stroke;
//dash
out vec4 v_dash_array;
out float v_d_distance_ratio;
// texV 线图层 - 贴图部分的 v 坐标（线的宽度方向）
out vec2 v_iconMapUV;
out vec4 v_texture_data;

#pragma include "projection"
#pragma include "picking"

void main() {
  vec2 a_DistanceAndIndex = a_DistanceAndIndexAndMiter.xy;
  float a_Miter = a_DistanceAndIndexAndMiter.z;
  vec3 a_Normal = a_Normal_Total_Distance.xyz;
  float a_Total_Distance = a_Normal_Total_Distance.w;
  //dash输出
  v_dash_array = pow(2.0, 20.0 - u_Zoom) * u_dash_array / a_Total_Distance;
  v_d_distance_ratio = a_DistanceAndIndex.x / a_Total_Distance;

  // cal style mapping - 数据纹理映射部分的计算
  float d_texPixelLen; // 贴图的像素长度，根据地图层级缩放
  v_iconMapUV = a_iconMapUV;
  d_texPixelLen = project_float_pixel(u_icon_step);

  v_color = a_Color;
  v_color.a *= opacity;
  v_stroke = stroke;

  vec3 size = a_Miter * setPickingSize(a_Size.x) * a_Normal;

  vec2 offset = project_pixel(size.xy);

  float lineDistance = a_DistanceAndIndex.x;
  float currentLinePointRatio = lineDistance / a_Total_Distance;

  float lineOffsetWidth = length(offset + offset * sign(a_Miter)); // 线横向偏移的距离（向两侧偏移的和）
  float linePixelSize = project_pixel(a_Size.x) * 2.0; // 定点位置偏移，按地图等级缩放后的距离 单侧 * 2
  float texV = lineOffsetWidth / linePixelSize; // 线图层贴图部分的 v 坐标值

  v_texture_data = vec4(currentLinePointRatio, lineDistance, d_texPixelLen, texV);
  // 设置数据集的参数

  vec4 project_pos = project_position(vec4(a_Position.xy, 0, 1.0), a_Position64Low);

  // gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, a_Size.y, 1.0));

  float h = float(a_Position.z) * u_vertexScale; // 线顶点的高度 - 兼容不存在第三个数值的情况 vertex height
  float lineHeight = a_Size.y; // size 第二个参数代表的高度 [linewidth, lineheight]

  // 兼容 mapbox 在线高度上的效果表现基本一致
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // mapbox
    // 保持高度相对不变
    float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
    h *= mapboxZoomScale;
    h += u_raisingHeight * mapboxZoomScale;
    if (u_heightfixed > 0.0) {
      lineHeight *= mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(
    vec4(project_pos.xy + offset, lineHeight + h, 1.0)
  );

  setPickingColor(a_PickingColor);
}
`;class Td extends xe{constructor(...e){super(...e),m(this,"textureEventFlag",!1),m(this,"texture",this.createTexture2D({data:new Uint8Array([0,0,0,0]),width:1,height:1})),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.textures.length===0&&(this.textures=[this.texture]),this.texture){this.texture.update({data:this.iconService.getCanvas()}),this.layer.render();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.NEAREST,min:y.NEAREST,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128})})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,DISTANCE_INDEX:10,NORMAL:11,UV:12})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,textureBlend:r="normal",lineType:i="solid",dashArray:o=[10,5,0,0],lineTexture:s=!1,iconStep:a=100,vertexHeightScale:u=20,strokeWidth:l=0,raisingHeight:f=0,heightfixed:c=!1,linearDir:h=bc.VERTICAL,blur:d=[1,1,1,0]}=this.layer.getLayerConfig();let p=o;if(i!=="dash"&&(p=[0,0,0,0]),p.length===2&&p.push(0,0),this.rendererService.getDirty()&&this.texture){var _;(_=this.texture)===null||_===void 0||_.bind()}const{animateOption:g}=this.layer.getLayerConfig();let A=0,T=[0,0,0,0],x=[0,0,0,0];e&&n&&(T=Ce(e),x=Ce(n),A=1);const P={u_animate:this.animateOption2Array(g),u_dash_array:p,u_blur:d,u_sourceColor:T,u_targetColor:x,u_textSize:[1024,this.iconService.canvasHeight||128],u_icon_step:a,u_heightfixed:Number(c),u_vertexScale:u,u_raisingHeight:Number(f),u_strokeWidth:l,u_textureBlend:r===$A.NORMAL?0:1,u_line_texture:s?1:0,u_linearDir:h===bc.VERTICAL?1:0,u_linearColor:A,u_time:this.layer.getLayerAnimateTime()||0};return this.getUniformsBufferInfo(P)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.textureEventFlag||(e.textureEventFlag=!0,e.updateTexture(),e.iconService.on("imageUpdate",e.updateTexture)),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}buildModels(){var e=this;return Y(function*(){const{depth:n=!1}=e.layer.getLayerConfig(),{frag:r,vert:i,type:o}=e.getShaders();return e.layer.triangulation=Js,[yield e.layer.buildLayerModel({moduleName:"line"+o,vertexShader:i,fragmentShader:r,triangulation:Js,defines:e.getDefines(),inject:e.getInject(),depth:{enable:n}})]})()}getShaders(){return{frag:PT,vert:NT,type:""}}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"distanceAndIndex",type:re.Attribute,descriptor:{name:"a_DistanceAndIndexAndMiter",shaderLocation:this.attributeLocation.DISTANCE_INDEX,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o,s)=>s===void 0?[r[3],10,r[4]]:[r[3],s,r[4]]}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0],n[1]]:[n,0]}}}),this.styleAttributeService.registerStyleAttribute({name:"normal_total_distance",type:re.Attribute,descriptor:{name:"a_Normal_Total_Distance",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r,i,o)=>[...o,r[5]]}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_iconMapUV",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{texture:r}=e,{x:i,y:o}=n[r]||{x:0,y:0};return[i,o]}}})}}const FT=`
layout(std140) uniform commonUniorm {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec4 u_dash_array;
  float u_vertexScale: 1.0;
  float u_linearColor: 0;
};
in float v_distanceScale;
in vec4 v_color;
//dash
in vec4 v_dash_array;

out vec4 outputColor;
void main() {
  if(u_dash_array!=vec4(0.0)){
    float dashLength = mod(v_distanceScale, v_dash_array.x + v_dash_array.y + v_dash_array.z + v_dash_array.w);
    if(!(dashLength < v_dash_array.x || (dashLength > (v_dash_array.x + v_dash_array.y) && dashLength <  v_dash_array.x + v_dash_array.y + v_dash_array.z))) {
      // 虚线部分
      discard;
    };
  }
  if(u_linearColor==1.0){
    outputColor = mix(u_sourceColor, u_targetColor, v_distanceScale);
    outputColor.a *= v_color.a; // 全局透明度
  }
  else{
    outputColor = v_color;
  }
}
`,BT=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec4 a_SizeDistanceAndTotalDistance;

layout(std140) uniform commonUniorm {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec4 u_dash_array;
  float u_vertexScale: 1.0;
  float u_linearColor: 0;
};

#pragma include "projection"
#pragma include "picking"

out vec4 v_color;
out float v_distanceScale;
out vec4 v_dash_array;

void main() {
  //dash输出
  v_dash_array = pow(2.0, 20.0 - u_Zoom) * u_dash_array / a_SizeDistanceAndTotalDistance.a;

  v_color = a_Color;
  v_distanceScale = a_SizeDistanceAndTotalDistance.b / a_SizeDistanceAndTotalDistance.a;
  v_color.a = v_color.a * opacity;
  vec4 project_pos = project_position(vec4(a_Position.xy, 0, 1.0), a_Position64Low);

  float h = float(a_Position.z) * u_vertexScale; // 线顶点的高度 - 兼容不存在第三个数值的情况

  float lineHeight = a_SizeDistanceAndTotalDistance.y;
  // 兼容 mapbox 在线高度上的效果表现基本一致
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // 保持高度相对不变
    h *= 2.0 / pow(2.0, 20.0 - u_Zoom);
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, lineHeight + h, 1.0));
  gl_PointSize = 10.0;

}
`;class DT extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,lineType:r="solid",dashArray:i=[10,5,0,0],vertexHeightScale:o=20}=this.layer.getLayerConfig();let s=i;r!=="dash"&&(s=[0,0,0,0]),s.length===2&&s.push(0,0);let a=0,u=[0,0,0,0],l=[0,0,0,0];e&&n&&(u=Ce(e),l=Ce(n),a=1);const f={u_sourceColor:u,u_targetColor:l,u_dash_array:s,u_vertexScale:o,u_linearColor:a};return this.getUniformsBufferInfo(f)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}getShaders(){return{frag:FT,vert:BT,type:"lineSimpleNormal"}}buildModels(){var e=this;return Y(function*(){e.initUniformsBuffer();const{frag:n,vert:r,type:i}=e.getShaders();return[yield e.layer.buildLayerModel({moduleName:i,vertexShader:r,fragmentShader:n,triangulation:KA,defines:e.getDefines(),inject:e.getInject(),primitive:y.LINES,depth:{enable:!1},pick:!1})]})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"sizeDistanceAndTotalDistance",type:re.Attribute,descriptor:{name:"a_SizeDistanceAndTotalDistance",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:4,update:(e,n,r)=>{const{size:i=1}=e,o=Array.isArray(i)?[i[0],i[1]]:[i,0];return[o[0],o[1],r[3],r[5]]}}})}}const LT=`#define Animate 0.0
#define LineTexture 1.0

// line texture

uniform sampler2D u_texture;
layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_icon_step: 100;
  float u_heightfixed;
  float u_linearColor: 0;
  float u_line_texture;
  float u_textureBlend;
  float u_iconStepCount;
  float u_time;
};


in vec2 v_iconMapUV;
in vec4 v_color;
in float v_blur;
in vec4 v_dataset;

out vec4 outputColor;

#pragma include "picking"

void main() {
  float animateSpeed = 0.0; // 运动速度
  float d_distance_ratio = v_dataset.r; // 当前点位距离占线总长的比例
  float v = v_dataset.a;

  if(u_linearColor == 1.0) { // 使用渐变颜色
    outputColor = mix(u_sourceColor, u_targetColor, v);
  } else { // 使用 color 方法传入的颜色
     outputColor = v_color;
  }

  outputColor.a *= v_color.a; // 全局透明度
  if(u_animate.x == Animate) {
      animateSpeed = u_time / u_animate.y;
       float alpha =1.0 - fract( mod(1.0- d_distance_ratio, u_animate.z)* (1.0/ u_animate.z) + animateSpeed);
      alpha = (alpha + u_animate.w -1.0) / u_animate.w;
      alpha = smoothstep(0., 1., alpha);
      outputColor.a *= alpha;
  }

  if(u_line_texture == LineTexture) { // while load texture
    float aDistance = v_dataset.g;      // 当前顶点的距离
    float d_texPixelLen = v_dataset.b;  // 贴图的像素长度，根据地图层级缩放
    float u = fract(mod(aDistance, d_texPixelLen)/d_texPixelLen - animateSpeed);
    float v = v_dataset.a;  // 线图层贴图部分的 v 坐标值

    // 计算纹理间隔 start
    float flag = 0.0;
    if(u > 1.0/u_iconStepCount) {
      flag = 1.0;
    }
    u = fract(u*u_iconStepCount);
    // 计算纹理间隔 end

    vec2 uv= v_iconMapUV / u_textSize + vec2(u, v) / u_textSize * 64.;
    vec4 pattern = texture(SAMPLER_2D(u_texture), uv);

    // Tip: 判断纹理间隔
    if(flag > 0.0) {
      pattern = vec4(0.0);
    }

    if(u_textureBlend == 0.0) { // normal
      pattern.a = 0.0;
      outputColor = filterColor(outputColor + pattern);
    } else { // replace
        pattern.a *= v_color.a;
        if(outputColor.a <= 0.0) {
          pattern.a = 0.0;
        }
        outputColor = filterColor(pattern);
    }
  }


  // blur - AA
  if(v < v_blur) {
    outputColor.a = mix(0.0, outputColor.a, v/v_blur);
  } else if(v > 1.0 - v_blur) {
    outputColor.a = mix(outputColor.a, 0.0, (v - (1.0 - v_blur))/v_blur);
  }

  outputColor = filterColor(outputColor);
}
`,wT=`#define Animate 0.0
layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec2 a_Size;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_iconMapUV;
layout(location = ATTRIBUTE_LOCATION_DISTANCE_MITER_TOTAL) in vec3 a_Distance_Total_Miter;

layout(std140) uniform commonUniorm {
  vec4 u_animate: [ 1., 2., 1.0, 0.2 ];
  vec4 u_sourceColor;
  vec4 u_targetColor;
  vec2 u_textSize;
  float u_icon_step: 100;
  float u_heightfixed;
  float u_linearColor: 0;
  float u_line_texture;
  float u_textureBlend;
  float u_iconStepCount;
  float u_time;
};

// texV 线图层 - 贴图部分的 v 坐标（线的宽度方向）
out vec2 v_iconMapUV;
out vec4 v_color;
out float v_blur;
out vec4 v_dataset;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

void main() {
  float a_Distance = a_Distance_Total_Miter.x;
  float a_Miter = a_Distance_Total_Miter.y;
  float a_Total_Distance = a_Distance_Total_Miter.z;

  float d_distance_ratio; // 当前点位距离占线总长的比例
  float d_texPixelLen; // 贴图的像素长度，根据地图层级缩放

  v_iconMapUV = a_iconMapUV;
  if (u_heightfixed < 1.0) {
    // 高度随 zoom 调整
    d_texPixelLen = project_pixel(u_icon_step);
  } else {
    d_texPixelLen = u_icon_step;
  }

  if (u_animate.x == Animate || u_linearColor == 1.0) {
    d_distance_ratio = a_Distance / a_Total_Distance;
  }

  float miter = (a_Miter + 1.0) / 2.0;
  // 设置数据集的参数
  v_dataset[0] = d_distance_ratio; // 当前点位距离占线总长的比例
  v_dataset[1] = a_Distance; // 当前顶点的距离
  v_dataset[2] = d_texPixelLen; // 贴图的像素长度，根据地图层级缩放
  v_dataset[3] = miter; // 线图层贴图部分的 v 坐标值 0 - 1

  vec4 project_pos = project_position(vec4(a_Position.xy, 0, 1.0), a_Position64Low);

  float originSize = a_Size.x; // 固定高度
  if (u_heightfixed < 1.0) {
    originSize = project_float_meter(a_Size.x); // 高度随 zoom 调整
  }

  float wallHeight = originSize * miter;
  float lightWeight = calc_lighting(vec4(project_pos.xy, wallHeight, 1.0));

  v_blur = min(project_float_pixel(2.0) / originSize, 0.05);
  v_color = vec4(a_Color.rgb * lightWeight, a_Color.w * opacity);

  // 兼容 mapbox 在线高度上的效果表现基本一致
  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    // mapbox
    // 保持高度相对不变
    float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
    if (u_heightfixed > 0.0) {
      wallHeight *= mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, wallHeight, 1.0));

  setPickingColor(a_PickingColor);
}
`;class UT extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas()}),this.layer.render();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.NEAREST,min:y.NEAREST,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128}),this.textures=[this.texture]})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,NORMAL:12,UV:13,DISTANCE_MITER_TOTAL:15})}getCommonUniformsInfo(){const{sourceColor:e,targetColor:n,textureBlend:r="normal",heightfixed:i=!1,lineTexture:o=!1,iconStep:s=100,iconStepCount:a=1}=this.layer.getLayerConfig(),{animateOption:u}=this.layer.getLayerConfig();if(this.rendererService.getDirty()){var l;(l=this.texture)===null||l===void 0||l.bind()}let f=0,c=[0,0,0,0],h=[0,0,0,0];e&&n&&(c=Ce(e),h=Ce(n),f=1);const d={u_animate:this.animateOption2Array(u),u_sourceColor:c,u_targetColor:h,u_textSize:[1024,this.iconService.canvasHeight||128],u_icon_step:s,u_heightfixed:Number(i),u_linearColor:f,u_line_texture:o?1:0,u_textureBlend:r==="normal"?0:1,u_iconStepCount:a,u_time:this.layer.getLayerAnimateTime()||0};return this.getUniformsBufferInfo(d)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.updateTexture(),e.iconService.on("imageUpdate",e.updateTexture),e.buildModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}buildModels(){var e=this;return Y(function*(){return[yield e.layer.buildLayerModel({moduleName:"lineWall",vertexShader:wT,fragmentShader:LT,triangulation:Js,defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1},blend:e.getBlend()})]})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0],n[1]]:[n,0]}}}),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}}),this.styleAttributeService.registerStyleAttribute({name:"distanceAndTotalAndMiter",type:re.Attribute,descriptor:{name:"a_Distance_Total_Miter",shaderLocation:this.attributeLocation.DISTANCE_MITER_TOTAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r)=>[r[3],r[4],r[5]]}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_iconMapUV",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{texture:r}=e,{x:i,y:o}=n[r]||{x:0,y:0};return[i,o]}}})}}const kT={arc:cT,arc3d:zc,greatcircle:MT,wall:UT,line:Td,simple:DT,flowline:xT,earthArc3d:zc};class Sd extends sr{constructor(...e){super(...e),m(this,"type","LineLayer"),m(this,"enableShaderEncodeStyles",["stroke","offsets","opacity","thetaOffset"]),m(this,"arrowInsertCount",0),m(this,"defaultSourceConfig",{data:[{lng1:100,lat1:30,lng2:130,lat2:30}],options:{parser:{type:"json",x:"lng1",y:"lat1",x1:"lng2",y1:"lat2"}}})}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel=new kT[n](e),yield e.initLayerModels()})()}getDefaultConfig(){const e=this.getModelType();return{line:{},linearline:{},simple:{},wall:{},arc3d:{blend:"additive"},arc:{blend:"additive"},greatcircle:{blend:"additive"},tileLine:{},earthArc3d:{},flowline:{},arrow:{}}[e]}getModelType(){var e;return this.layerType?this.layerType:((e=this.shapeOption)===null||e===void 0?void 0:e.field)||"line"}processData(e){if(this.getModelType()!=="simple")return e;const n=[];return e.map(r=>{if(Array.isArray(r.coordinates)&&Array.isArray(r.coordinates[0])&&Array.isArray(r.coordinates[0][0])){const i=W({},r);r.coordinates.map(o=>{n.push(W(W({},i),{},{coordinates:o}))})}else n.push(r)}),n}}const zT=`layout(std140) uniform commonUniorm {
  vec4 u_stroke_color;
  float u_additive;
  float u_stroke_opacity;
  float u_stroke_width;
};

in vec4 v_color;
in float v_blur;
in float v_innerRadius;

out vec4 outputColor;

#pragma include "picking"
void main() {
  vec2 center = vec2(0.5);

  // Tip: 片元到中心点的距离 0 - 1
  float fragmengTocenter = distance(center, gl_PointCoord) * 2.0;
  // Tip: 片元的剪切成圆形
  float circleClipOpacity = 1.0 - smoothstep(v_blur, 1.0, fragmengTocenter);

  if (v_innerRadius < 0.99) {
    // 当存在 stroke 且 stroke > 0.01
    float blurWidth = (1.0 - v_blur) / 2.0;
    vec4 stroke = vec4(u_stroke_color.rgb, u_stroke_opacity);
    if (fragmengTocenter > v_innerRadius + blurWidth) {
      outputColor = stroke;
    } else if (fragmengTocenter > v_innerRadius - blurWidth) {
      float mixR = (fragmengTocenter - (v_innerRadius - blurWidth)) / (blurWidth * 2.0);
      outputColor = mix(v_color, stroke, mixR);
    } else {
      outputColor = v_color;
    }
  } else {
    // 当不存在 stroke 或 stroke <= 0.01
    outputColor = v_color;
  }

  outputColor = filterColor(outputColor);

  if (u_additive > 0.0) {
    outputColor *= circleClipOpacity;
  } else {
    outputColor.a *= circleClipOpacity;
  }

}
`,VT=`
layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;

layout(std140) uniform commonUniorm {
  vec4 u_stroke_color;
  float u_additive;
  float u_stroke_opacity;
  float u_stroke_width;
};

out vec4 v_color;
out float v_blur;
out float v_innerRadius;

#pragma include "projection"
#pragma include "picking"
#pragma include "project"

// 根据 anchor 值计算点精灵的像素偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchorPoint(float anchor, float pointSize) {
  if (anchor < 0.5) {
    return vec2(0.0);
  }

  vec2 offset = vec2(0.0);
  float gap = 2.0 * u_DevicePixelRatio; // 2px 间隔，考虑设备像素比

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    offset.x = -pointSize * 0.5;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    offset.x = pointSize * 0.5;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  // bottom 和 top 增加 2px 间隔，避免图形紧贴参考点
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    offset.y = -pointSize * 0.5 - gap; // top: 图形在坐标下方，额外向下移 2px
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    offset.y = pointSize * 0.5 + gap; // bottom: 图形在坐标上方，额外向上移 2px
  }

  return offset;
}

void main() {
  v_color = vec4(a_Color.xyz, a_Color.w * opacity);
  v_blur = 1.0 - max(2.0 / a_Size, 0.05);
  v_innerRadius = max((a_Size - u_stroke_width) / a_Size, 0.0);

  vec2 offset = project_pixel(offsets);

  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(vec2(project_pos.xy+offset),project_pos.z,project_pos.w));

  gl_PointSize = a_Size * 2.0 * u_DevicePixelRatio;

  // apply anchor offset in screen space
  vec2 anchorOffset = applyAnchorPoint(anchor, gl_PointSize);
  gl_Position.xy += anchorOffset / u_ViewportSize * 2.0 * gl_Position.w;

  setPickingColor(a_PickingColor);
}
`;function Wc(t){const e=t.coordinates;return{vertices:[...e],indices:[0],size:e.length}}class HT extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9})}getDefaultStyle(){return{blend:"additive"}}getCommonUniformsInfo(){const{blend:e,strokeOpacity:n=1,strokeWidth:r=0,stroke:i="#fff"}=this.layer.getLayerConfig(),o={u_stroke_color:Ce(i),u_additive:e==="additive"?1:0,u_stroke_opacity:n,u_stroke_width:r};return this.getUniformsBufferInfo(o)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.layer.triangulation=Wc,e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"pointSimple",vertexShader:VT,fragmentShader:zT,defines:e.getDefines(),inject:e.getInject(),triangulation:Wc,depth:{enable:!1},primitive:y.POINTS})]})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0]]:[n]}}})}}const XT=`precision highp float;
in vec4 v_color;

#pragma include "picking"

layout(std140) uniform commonUniform {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor: 0;
  float u_heightfixed: 0.0; // 默认不固定
  float u_globel;
  float u_r;
  float u_pickLight: 0.0;
  float u_opacitylinear: 0.0;
  float u_opacitylinear_dir: 1.0;
  float u_lightEnable: 1.0;
};
in float v_lightWeight;
in float v_barLinearZ;
out vec4 outputColor;
void main() {

   outputColor = v_color;

  // 开启透明度渐变
  if(u_opacitylinear > 0.0) {
    outputColor.a *= u_opacitylinear_dir > 0.0 ? (1.0 - v_barLinearZ): v_barLinearZ;
  }

  // picking
  if(u_pickLight > 0.0) {
    outputColor = filterColorAlpha(outputColor, v_lightWeight);
  } else {
    outputColor = filterColor(outputColor);
  }
}
`,WT=`precision highp float;

#define pi 3.1415926535
#define ambientRatio 0.5
#define diffuseRatio 0.3
#define specularRatio 0.2

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec3 a_Size;
layout(location = ATTRIBUTE_LOCATION_POS) in vec3 a_Pos;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;

layout(std140) uniform commonUniform {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor: 0;
  float u_heightfixed: 0.0; // 默认不固定
  float u_globel;
  float u_r;
  float u_pickLight: 0.0;
  float u_opacitylinear: 0.0;
  float u_opacitylinear_dir: 1.0;
  float u_lightEnable: 1.0;
};

out vec4 v_color;
out float v_lightWeight;
out float v_barLinearZ;
// 用于将在顶点着色器中计算好的样式值传递给片元


#pragma include "projection"
#pragma include "light"
#pragma include "picking"

float getYRadian(float x, float z) {
  if(x > 0.0 && z > 0.0) {
    return atan(x/z);
  } else if(x > 0.0 && z <= 0.0){
    return atan(-z/x) + pi/2.0;
  } else if(x <= 0.0 && z <= 0.0) {
    return  pi + atan(x/z); //atan(x/z) +
  } else {
    return atan(z/-x) + pi*3.0/2.0;
  }
}

float getXRadian(float y, float r) {
  return atan(y/r);
}

void main() {

  // cal style mapping - 数据纹理映射部分的计算
  vec3 size = a_Size * a_Position;

  // a_Position.z 是在构建网格的时候传入的标准值 0 - 1，在插值器插值可以获取 0～1 线性渐变的值
  v_barLinearZ =  a_Position.z;

  vec3 offset = size; // 控制圆柱体的大小 - 从标准单位圆柱体进行偏移
  if(u_heightfixed < 1.0) { // 圆柱体不固定高度
    //
  } else {// 圆柱体固定高度 （ 处理 mapbox ）
    if(u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT || u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
      offset *= 4.0/pow(2.0, 21.0 - u_Zoom);
    }
  }


  vec4 project_pos = project_position(vec4(a_Pos.xy, 0., 1.0));

  // u_r 控制圆柱的生长
  vec4 pos = vec4(project_pos.xy + offset.xy, offset.z * u_r, 1.0);

  // 圆柱光照效果
  float lightWeight = 1.0;
  if(u_lightEnable > 0.0) { // 取消三元表达式，增强健壮性
    lightWeight = calc_lighting(pos);
  }
  v_lightWeight = lightWeight;
  // 设置圆柱的底色
  if(u_linearColor == 1.0) { // 使用渐变颜色
    v_color = mix(u_sourceColor, u_targetColor, v_barLinearZ);
    v_color.rgb *= lightWeight;
  } else { // 使用 color 方法传入的颜色
     v_color = a_Color;
  }
  v_color.a *= u_opacity;


  // 在地球模式下，将原本垂直于 xy 平面的圆柱调整姿态到适应圆的角度
  //旋转矩阵mx，创建绕x轴旋转矩阵
  float r = sqrt(a_Pos.z*a_Pos.z + a_Pos.x*a_Pos.x);
  float xRadian = getXRadian(a_Pos.y, r);
  float xcos = cos(xRadian);//求解旋转角度余弦值
  float xsin = sin(xRadian);//求解旋转角度正弦值
  mat4 mx = mat4(
    1,0,0,0,
    0,xcos,-xsin,0,
    0,xsin,xcos,0,
    0,0,0,1);

  //旋转矩阵my，创建绕y轴旋转矩阵
  float yRadian = getYRadian(a_Pos.x, a_Pos.z);
  float ycos = cos(yRadian);//求解旋转角度余弦值
  float ysin = sin(yRadian);//求解旋转角度正弦值
  mat4 my = mat4(
    ycos,0,-ysin,0,
    0,1,0,0,
    ysin,0,ycos,0,
    0,0,0,1);

  gl_Position = u_ViewProjectionMatrix * vec4(( my * mx *  vec4(a_Position * a_Size, 1.0)).xyz + a_Pos, 1.0);


  setPickingColor(a_PickingColor);
}
`,{isNumber:jT}=Le;let $T=class extends xe{constructor(...e){super(...e),m(this,"raiseCount",0),m(this,"raiseRepeat",0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,POS:10,NORMAL:11})}getCommonUniformsInfo(){const{animateOption:e={enable:!1,speed:.01,repeat:!1},opacity:n=1,sourceColor:r,targetColor:i,pickLight:o=!1,heightfixed:s=!0,opacityLinear:a={enable:!1,dir:"up"},lightEnable:u=!0}=this.layer.getLayerConfig();let l=0,f=[0,0,0,0],c=[0,0,0,0];if(r&&i&&(f=Ce(r),c=Ce(i),l=1),this.raiseCount<1&&this.raiseRepeat>0&&e.enable){const{speed:p=.01}=e;this.raiseCount+=p,this.raiseCount>=1&&(this.raiseRepeat>1?(this.raiseCount=0,this.raiseRepeat--):this.raiseCount=1)}const h={u_sourceColor:f,u_targetColor:c,u_linearColor:l,u_pickLight:Number(o),u_heightfixed:Number(s),u_r:e.enable&&this.raiseRepeat>0?this.raiseCount:1,u_opacity:jT(n)?n:1,u_opacitylinear:Number(a.enable),u_opacitylinear_dir:a.dir==="up"?1:0,u_lightEnable:Number(u)};return this.getUniformsBufferInfo(h)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{animateOption:{repeat:n=1}}=e.layer.getLayerConfig();return e.raiseRepeat=n,[yield e.layer.buildLayerModel({moduleName:"pointEarthExtrude",vertexShader:WT,fragmentShader:XT,triangulation:yd,depth:{enable:!0},defines:e.getDefines(),inject:e.getInject(),cull:{enable:!0,face:y.FRONT},blend:e.getBlend()})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:e=>{const{size:n}=e;if(n){let r=[];return Array.isArray(n)&&(r=n.length===2?[n[0],n[0],n[1]]:n),Array.isArray(n)||(r=[n,n,n]),r}else return[2,2,2]}}}),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}}),this.styleAttributeService.registerStyleAttribute({name:"pos",type:re.Attribute,descriptor:{name:"a_Pos",shaderLocation:this.attributeLocation.POS,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:e=>{const n=cn(e.coordinates);return gd([n[0],n[1]])}}})}};const YT=`in vec4 v_data;
in vec4 v_color;
in float v_radius;

layout(std140) uniform commonUniform {
  float u_additive;
  float u_stroke_opacity : 1;
  float u_stroke_width : 2;
  float u_blur : 0.0;
};
#pragma include "sdf_2d"
#pragma include "picking"

out vec4 outputColor;

void main() {
  int shape = int(floor(v_data.w + 0.5));

  vec4 strokeColor = u_stroke == vec4(0.0) ? v_color : u_stroke;

  lowp float antialiasblur = v_data.z;
  float r = v_radius / (v_radius + u_stroke_width);

  float outer_df;
  float inner_df;
  // 'circle', 'triangle', 'square', 'pentagon', 'hexagon', 'octogon', 'hexagram', 'rhombus', 'vesica'
  if (shape == 0) {
    outer_df = sdCircle(v_data.xy, 1.0);
    inner_df = sdCircle(v_data.xy, r);
  } else if (shape == 1) {
    outer_df = sdEquilateralTriangle(1.1 * v_data.xy);
    inner_df = sdEquilateralTriangle(1.1 / r * v_data.xy);
  } else if (shape == 2) {
    outer_df = sdBox(v_data.xy, vec2(1.));
    inner_df = sdBox(v_data.xy, vec2(r));
  } else if (shape == 3) {
    outer_df = sdPentagon(v_data.xy, 0.8);
    inner_df = sdPentagon(v_data.xy, r * 0.8);
  } else if (shape == 4) {
    outer_df = sdHexagon(v_data.xy, 0.8);
    inner_df = sdHexagon(v_data.xy, r * 0.8);
  } else if (shape == 5) {
    outer_df = sdOctogon(v_data.xy, 1.0);
    inner_df = sdOctogon(v_data.xy, r);
  } else if (shape == 6) {
    outer_df = sdHexagram(v_data.xy, 0.52);
    inner_df = sdHexagram(v_data.xy, r * 0.52);
  } else if (shape == 7) {
    outer_df = sdRhombus(v_data.xy, vec2(1.0));
    inner_df = sdRhombus(v_data.xy, vec2(r));
  } else if (shape == 8) {
    outer_df = sdVesica(v_data.xy, 1.1, 0.8);
    inner_df = sdVesica(v_data.xy, r * 1.1, r * 0.8);
  }

  if(outer_df > antialiasblur + 0.018) discard;

  float opacity_t = smoothstep(0.0, antialiasblur, outer_df);

  float color_t = u_stroke_width < 0.01 ? 0.0 : smoothstep(
    antialiasblur,
    0.0,
    inner_df
  );

  if(u_stroke_width < 0.01) {
    outputColor = vec4(v_color.rgb, v_color.a * u_opacity);
  } else {
    outputColor = mix(vec4(v_color.rgb, v_color.a * u_opacity), strokeColor * u_stroke_opacity, color_t);
  }

  if(u_additive > 0.0) {
    outputColor *= opacity_t;
    outputColor = filterColorAlpha(outputColor, outputColor.a);
  } else {
    outputColor.a *= opacity_t;
    outputColor = filterColor(outputColor);
  }
}
`,ZT=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_SHAPE) in float a_Shape;
layout(location = ATTRIBUTE_LOCATION_EXTRUDE) in vec3 a_Extrude;

layout(std140) uniform commonUniform {
  float u_additive;
  float u_stroke_opacity : 1;
  float u_stroke_width : 2;
  float u_blur : 0.0;
};
out vec4 v_data;
out vec4 v_color;
out float v_radius;

#pragma include "projection"
#pragma include "picking"

// 根据 anchor 值计算 extrude 偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchor(vec2 extrude, float anchor) {
  if (anchor < 0.5) {
    return extrude;
  }

  vec2 offset = vec2(0.0);

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    // top-right, right, bottom-right -> shift left
    offset.x = -1.0;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    // bottom-left, left, top-left -> shift right
    offset.x = 1.0;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    // top, top-right, top-left -> shift down
    offset.y = -1.0;
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    // bottom-right, bottom, bottom-left, bottom-center -> shift up
    offset.y = 1.0;
  }

  return extrude + offset;
}

void main() {
  vec3 extrude = a_Extrude;
  float shape_type = a_Shape;
  /*
  *  setPickingSize 设置拾取大小
  */
  float newSize = setPickingSize(a_Size);
  // float newSize = setPickingSize(a_Size) * 0.00001038445708445579;

  // unpack color(vec2)
  v_color = a_Color;

  // radius(16-bit)
  v_radius = newSize;

  // anti-alias
  //  float antialiased_blur = -max(u_blur, antialiasblur);
  float antialiasblur = -max(2.0 / u_DevicePixelRatio / newSize, u_blur);

  // apply anchor to extrude direction
  vec2 anchoredExtrude = applyAnchor(extrude.xy, anchor);

  // TODP: sign() 是为了兼容地球模式，同时避免 anchor 偏移后为 0 时除以零产生 NaN
  // 注意：v_data 必须使用原始 extrude 而非 anchoredExtrude，因为 SDF 形状计算需要基于原始形状坐标系
  // anchoredExtrude 只用于位置偏移，不改变形状本身的 SDF 采样
  v_data = vec4(sign(extrude.x), sign(extrude.y), antialiasblur,shape_type);

  gl_Position = u_ViewProjectionMatrix * vec4(a_Position + anchoredExtrude * newSize * 0.1 + vec3(offsets,0.0), 1.0);

  setPickingColor(a_PickingColor);
}
`;let GT=class extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,SHAPE:10,EXTRUDE:11})}getCommonUniformsInfo(){const{strokeOpacity:e=1,strokeWidth:n=0,blend:r,blur:i=0}=this.layer.getLayerConfig();this.layer.getLayerConfig();const o={u_additive:r==="additive"?1:0,u_stroke_opacity:e,u_stroke_width:n,u_blur:i};return this.getUniformsBufferInfo(o)}initModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.layer.triangulation=wc,[yield e.layer.buildLayerModel({moduleName:"pointEarthFill",vertexShader:ZT,fragmentShader:YT,triangulation:wc,defines:e.getDefines(),inject:e.getInject(),depth:{enable:!0},blend:e.getBlend()})]})()}animateOption2Array(e){return[e.enable?0:1,e.speed||1,e.rings||3,0]}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"extrude",type:re.Attribute,descriptor:{name:"a_Extrude",shaderLocation:this.attributeLocation.EXTRUDE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i)=>{const[o,s,a]=r,u=Ot(0,0,1),l=Ot(o,0,a),f=o>=0?bl(u,l):Math.PI*2-bl(u,l),c=Math.PI*2-Math.asin(s/100),h=Fa();Yh(h,h,f),Ba(h,h,c);const d=Ot(1,1,0);Ei(d,d,h),Dr(d,d);const p=Ot(-1,1,0);Ei(p,p,h),Dr(p,p);const _=Ot(-1,-1,0);Ei(_,_,h),Dr(_,_);const g=Ot(1,-1,0);Ei(g,g,h),Dr(g,g);const A=[...d,...p,..._,...g],T=i%4*3;return[A[T],A[T+1],A[T+2]]}}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=5}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"shape",type:re.Attribute,descriptor:{name:"a_Shape",shaderLocation:this.attributeLocation.SHAPE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{shape:n=2}=e;return[this.layer.getLayerConfig().shape2d.indexOf(n)]}}})}};const KT=`in vec4 v_color;
in float v_lightWeight;
out vec4 outputColor;

layout(std140) uniform commonUniforms {
  float u_pickLight;
  float u_heightfixed;
  float u_r;
  float u_linearColor;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_opacitylinear;
  float u_opacitylinear_dir;
  float u_lightEnable;
};

#pragma include "scene_uniforms"
#pragma include "picking"

void main() {
  outputColor = v_color;
  // 开启透明度渐变
  // picking
  if (u_pickLight > 0.0) {
    outputColor = filterColorAlpha(outputColor, v_lightWeight);
  } else {
    outputColor = filterColor(outputColor);
  }
}
`,qT=`#define pi (3.1415926535)

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in vec3 a_Size;
layout(location = ATTRIBUTE_LOCATION_EXTRUDE) in vec4 a_Extrude;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;

layout(std140) uniform commonUniforms {
  float u_pickLight;
  float u_heightfixed;
  float u_r;
  float u_linearColor;
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_opacitylinear;
  float u_opacitylinear_dir;
  float u_lightEnable;
};
out vec4 v_color;
out float v_lightWeight;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

float getYRadian(float x, float z) {
  if (x > 0.0 && z > 0.0) {
    return atan(x / z);
  } else if (x > 0.0 && z <= 0.0) {
    return atan(-z / x) + pi / 2.0;
  } else if (x <= 0.0 && z <= 0.0) {
    return pi + atan(x / z); //atan(x/z) +
  } else {
    return atan(z / -x) + pi * 3.0 / 2.0;
  }
}

float getXRadian(float y, float r) {
  return atan(y / r);
}

void main() {
  vec3 size = a_Size * a_Position;

  vec3 offset = size; // 控制圆柱体的大小 - 从标准单位圆柱体进行偏移

  if (u_heightfixed < 1.0) {
    // 圆柱体不固定高度
  } else {
    // 圆柱体固定高度 （ 处理 mapbox ）
    if (
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
    ) {
      offset *= 4.0 / pow(2.0, 21.0 - u_Zoom);
    }
  }

  vec2 positions = a_Extrude.xy;
  vec2 positions64Low = a_Extrude.zw;
  vec4 project_pos = project_position(vec4(positions, 0.0, 1.0), positions64Low);

  // u_r 控制圆柱的生长
  vec4 pos = vec4(project_pos.xy + offset.xy, offset.z * u_r, 1.0);

  // // 圆柱光照效果
  float lightWeight = 1.0;

  if (u_lightEnable > 0.0) {
    // 取消三元表达式，增强健壮性
    lightWeight = calc_lighting(pos);
  }

  v_lightWeight = lightWeight;

  v_color = a_Color;

  // 设置圆柱的底色
  if (u_linearColor == 1.0) {
    // 使用渐变颜色
    v_color = mix(u_sourceColor, u_targetColor, a_Position.z);
    v_color.a = v_color.a * opacity;
  } else {
    v_color = vec4(a_Color.rgb * lightWeight, a_Color.w * opacity);
  }

  if (u_opacitylinear > 0.0) {
    v_color.a *= u_opacitylinear_dir > 0.0 ? 1.0 - a_Position.z : a_Position.z;
  }

  gl_Position = project_common_position_to_clipspace(pos);

  setPickingColor(a_PickingColor);
}
`;let Rd=class extends xe{constructor(...e){super(...e),m(this,"raiseCount",0),m(this,"raiseRepeat",0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,EXTRUDE:10,NORMAL:11})}getCommonUniformsInfo(){const{animateOption:e={enable:!1,speed:.01,repeat:!1},sourceColor:n,targetColor:r,pickLight:i=!1,heightfixed:o=!1,opacityLinear:s={enable:!1,dir:"up"},lightEnable:a=!0}=this.layer.getLayerConfig();let u=0,l=[0,0,0,0],f=[0,0,0,0];if(n&&r&&(l=Ce(n),f=Ce(r),u=1),this.raiseCount<1&&this.raiseRepeat>0&&e.enable){const{speed:d=.01}=e;this.raiseCount+=d,this.raiseCount>=1&&(this.raiseRepeat>1?(this.raiseCount=0,this.raiseRepeat--):this.raiseCount=1)}const c={u_pickLight:Number(i),u_heightfixed:Number(o),u_r:e.enable&&this.raiseRepeat>0?this.raiseCount:1,u_linearColor:u,u_sourceColor:l,u_targetColor:f,u_opacitylinear:Number(s.enable),u_opacitylinear_dir:s.dir==="up"?1:0,u_lightEnable:Number(a)};return this.getUniformsBufferInfo(c)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{depth:n=!0,animateOption:{repeat:r=1}}=e.layer.getLayerConfig();return e.raiseRepeat=r,e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"pointExtrude",vertexShader:qT,fragmentShader:KT,triangulation:yd,defines:e.getDefines(),inject:e.getInject(),cull:{enable:!0,face:y.FRONT},depth:{enable:n}})]})()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:e=>{const{size:n}=e;if(n){let r=[];return Array.isArray(n)&&(r=n.length===2?[n[0],n[0],n[1]]:n),Array.isArray(n)||(r=[n,n,n]),r}else return[2,2,2]}}}),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}}),this.styleAttributeService.registerStyleAttribute({name:"extrude",type:re.Attribute,descriptor:{name:"a_Extrude",shaderLocation:this.attributeLocation.EXTRUDE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:4,update:e=>{const n=cn(e.coordinates);return[n[0],n[1],ke(n[0]),ke(n[1])]}}})}};const QT=`layout(std140) uniform commonUniforms {
  vec3 u_blur_height_fixed;
  float u_stroke_width;
  float u_additive;
  float u_stroke_opacity;
  float u_size_unit;
  float u_time;
  vec4 u_animate;
};

in vec4 v_color;
in vec4 v_stroke;
in vec4 v_data;
in float v_radius;

#pragma include "scene_uniforms"
#pragma include "sdf_2d"
#pragma include "picking"

out vec4 outputColor;

void main() {
  int shape = int(floor(v_data.w + 0.5));
  lowp float antialiasblur = v_data.z;
  float r = v_radius / (v_radius + u_stroke_width);

  float outer_df;
  float inner_df;
  // 'circle', 'triangle', 'square', 'pentagon', 'hexagon', 'octogon', 'hexagram', 'rhombus', 'vesica'
  if (shape == 0) {
    outer_df = sdCircle(v_data.xy, 1.0);
    inner_df = sdCircle(v_data.xy, r);
  } else if (shape == 1) {
    outer_df = sdEquilateralTriangle(1.1 * v_data.xy);
    inner_df = sdEquilateralTriangle(1.1 / r * v_data.xy);
  } else if (shape == 2) {
    outer_df = sdBox(v_data.xy, vec2(1.0));
    inner_df = sdBox(v_data.xy, vec2(r));
  } else if (shape == 3) {
    outer_df = sdPentagon(v_data.xy, 0.8);
    inner_df = sdPentagon(v_data.xy, r * 0.8);
  } else if (shape == 4) {
    outer_df = sdHexagon(v_data.xy, 0.8);
    inner_df = sdHexagon(v_data.xy, r * 0.8);
  } else if (shape == 5) {
    outer_df = sdOctogon(v_data.xy, 1.0);
    inner_df = sdOctogon(v_data.xy, r);
  } else if (shape == 6) {
    outer_df = sdHexagram(v_data.xy, 0.52);
    inner_df = sdHexagram(v_data.xy, r * 0.52);
  } else if (shape == 7) {
    outer_df = sdRhombus(v_data.xy, vec2(1.0));
    inner_df = sdRhombus(v_data.xy, vec2(r));
  } else if (shape == 8) {
    outer_df = sdVesica(v_data.xy, 1.1, 0.8);
    inner_df = sdVesica(v_data.xy, r * 1.1, r * 0.8);
  }

  float opacity_t = smoothstep(0.0, antialiasblur, outer_df);

  float color_t = u_stroke_width < 0.01 ? 0.0 : smoothstep(antialiasblur, 0.0, inner_df);

  float PI = 3.14159;
  float N_RINGS = 3.0;
  float FREQ = 1.0;

  if (u_stroke_width < 0.01) {
    outputColor = v_color;
  } else {
    outputColor = mix(v_color, v_stroke * u_stroke_opacity, color_t);
  }
  float intensity = 1.0;
  if (u_time != -1.0) {
    //wave相关逻辑
    float d = length(v_data.xy);
    if (d > 0.5) {
      discard;
    }
    intensity =
      clamp(cos(d * PI), 0.0, 1.0) *
      clamp(cos(2.0 * PI * (d * 2.0 * u_animate.z - u_animate.y * u_time)), 0.0, 1.0);
  }

  if (u_additive > 0.0) {
    outputColor *= opacity_t;
    outputColor *= intensity; //wave
    outputColor = filterColorAlpha(outputColor, outputColor.a);
  } else {
    outputColor.a *= opacity_t;
    outputColor.a *= intensity; //wave
    outputColor = filterColor(outputColor);
  }
  // 作为 mask 模板时需要丢弃透明的像素
  if (outputColor.a < 0.01) {
    discard;
  }
}
`,JT=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_SHAPE) in float a_Shape;
layout(location = ATTRIBUTE_LOCATION_EXTRUDE) in vec3 a_Extrude;

layout(std140) uniform commonUniforms {
  vec3 u_blur_height_fixed;
  float u_stroke_width;
  float u_additive;
  float u_stroke_opacity;
  float u_size_unit;
  float u_time;
  vec4 u_animate;
};

out vec4 v_color;
out vec4 v_stroke;
out vec4 v_data;
out float v_radius;

#pragma include "projection"
#pragma include "picking"
#pragma include "rotation_2d"

// 根据 anchor 值计算 extrude 偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchor(vec2 extrude, float anchor) {
  if (anchor < 0.5) {
    return extrude;
  }

  vec2 offset = vec2(0.0);

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    // top-right, right, bottom-right -> shift left
    offset.x = -1.0;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    // bottom-left, left, top-left -> shift right
    offset.x = 1.0;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    // top, top-right, top-left -> shift down
    offset.y = -1.0;
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    // bottom-right, bottom, bottom-left, bottom-center -> shift up
    offset.y = 1.0;
  }

  return extrude + offset;
}

void main() {
  // 透明度计算
   v_stroke = stroke;
  vec3 extrude = a_Extrude;
  float shape_type = a_Shape;
  /*
  *  setPickingSize 设置拾取大小
  *  u_meter2coord 在等面积大小的时候设置单位
  */
  float newSize = setPickingSize(a_Size);
  // float newSize = setPickingSize(a_Size) * 0.00001038445708445579;



  // unpack color(vec2)
  v_color = vec4(a_Color.xyz, a_Color.w * opacity);

  if(u_size_unit == 1.0) {
    newSize = newSize  * u_PixelsPerMeter.z;
  }

   v_radius = newSize;

  // anti-alias
  //  float antialiased_blur = -max(u_blur, antialiasblur);
  float antialiasblur = -max(2.0 / u_DevicePixelRatio / newSize, u_blur_height_fixed.x);

  // apply anchor to extrude direction
  vec2 anchoredExtrude = applyAnchor(extrude.xy, anchor);

  vec2 offset = (anchoredExtrude * (newSize + u_stroke_width) + offsets);

  offset = project_pixel(offset);
  offset = rotate_matrix(offset,rotation);

  // TODP: sign() 是为了兼容地球模式，同时避免 anchor 偏移后为 0 时除以零产生 NaN
  // 注意：v_data 必须使用原始 extrude 而非 anchoredExtrude，因为 SDF 形状计算需要基于原始形状坐标系
  // anchoredExtrude 只用于位置偏移，不改变形状本身的 SDF 采样
  v_data = vec4(sign(extrude.x), sign(extrude.y), antialiasblur,shape_type);

  vec4 project_pos = project_position(vec4(a_Position.xy, 0.0, 1.0), a_Position64Low);
  // gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, project_pixel(setPickingOrder(0.0)), 1.0));

  float raisingHeight = u_blur_height_fixed.y;

  if(u_blur_height_fixed.z < 1.0) { // false
    raisingHeight = project_pixel(u_blur_height_fixed.y);
  } else {
     if(u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT || u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
      float mapboxZoomScale = 4.0/pow(2.0, 21.0 - u_Zoom);
      raisingHeight = u_blur_height_fixed.y * mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, raisingHeight, 1.0));

  setPickingColor(a_PickingColor);
}
`;let Cd=class extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,SHAPE:10,EXTRUDE:11})}getCommonUniformsInfo(){const{strokeOpacity:e=1,strokeWidth:n=0,blend:r,blur:i=0,raisingHeight:o=0,heightfixed:s=!1,unit:a="pixel"}=this.layer.getLayerConfig();let u=this.getAnimateUniforms().u_time;isNaN(u)&&(u=-1);const l={u_blur_height_fixed:[i,Number(o),Number(s)],u_stroke_width:n,u_additive:r==="additive"?1:0,u_stroke_opacity:e,u_size_unit:ka[a],u_time:u,u_animate:this.getAnimateUniforms().u_animate};return this.getUniformsBufferInfo(l)}getAnimateUniforms(){const{animateOption:e={enable:!1}}=this.layer.getLayerConfig();return{u_animate:this.animateOption2Array(e),u_time:e.enable?this.layer.getLayerAnimateTime():-1}}getAttribute(){return this.styleAttributeService.createAttributesAndIndices(this.layer.getEncodedData(),An)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{frag:n,vert:r,type:i}=e.getShaders();return e.layer.triangulation=An,e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:i,vertexShader:r,fragmentShader:n,defines:e.getDefines(),inject:e.getInject(),triangulation:An,depth:{enable:!1}})]})()}getShaders(){return{frag:QT,vert:JT,type:"pointFill"}}animateOption2Array(e){return[e.enable?0:1,e.speed||1,e.rings||3,0]}registerBuiltinAttributes(){const e=this.layer.getLayerConfig().shape2d;this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"extrude",type:re.Attribute,descriptor:{name:"a_Extrude",shaderLocation:this.attributeLocation.EXTRUDE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:(n,r,i,o)=>{const s=[1,1,0,-1,1,0,-1,-1,0,1,-1,0],a=o%4*3;return[s[a],s[a+1],s[a+2]]}}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:n=>{const{size:r=5}=n;return Array.isArray(r)?[r[0]]:[r]}}}),this.styleAttributeService.registerStyleAttribute({name:"shape",type:re.Attribute,descriptor:{name:"a_Shape",shaderLocation:this.attributeLocation.SHAPE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:n=>{const{shape:r=2}=n;return[e.indexOf(r)]}}})}};const eS=`in vec2 v_uv;// 本身的 uv 坐标
in vec2 v_Iconuv;
in float v_opacity;
out vec4 outputColor;

uniform sampler2D u_texture;
layout(std140) uniform commonUniform {
  vec2 u_textSize;
  float u_heightfixed: 0.0;
  float u_raisingHeight: 0.0;
  float u_size_unit;
};

#pragma include "scene_uniforms"
#pragma include "sdf_2d"
#pragma include "picking"

void main() {
  vec2 pos = v_Iconuv / u_textSize + v_uv / u_textSize * 64.;
  outputColor = texture(SAMPLER_2D(u_texture), pos);
  outputColor.a *= v_opacity;
  outputColor = filterColor(outputColor);
}
`,tS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_EXTRUDE) in vec3 a_Extrude;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniform {
  vec2 u_textSize;
  float u_heightfixed;
  float u_raisingHeight;
  float u_size_unit;
};

out vec2 v_uv;
out vec2 v_Iconuv;
out float v_opacity;

#pragma include "projection"
#pragma include "picking"
#pragma include "rotation_2d"

// 根据 anchor 值计算 extrude 偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchor(vec2 extrude, float anchor) {
  if (anchor < 0.5) {
    return extrude;
  }

  vec2 offset = vec2(0.0);

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    // top-right, right, bottom-right -> shift left
    offset.x = -1.0;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    // bottom-left, left, top-left -> shift right
    offset.x = 1.0;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    // top, top-right, top-left -> shift down
    offset.y = -1.0;
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    // bottom-right, bottom, bottom-left, bottom-center -> shift up
    offset.y = 1.0;
  }

  return extrude + offset;
}

void main() {
  vec3 extrude = a_Extrude;
  v_uv = (a_Extrude.xy + 1.0) / 2.0;
  v_uv.x = 1.0 - v_uv.x;
  v_uv.y = 1.0 - v_uv.y;
  v_Iconuv = a_Uv;
  v_opacity = opacity;
  float newSize = a_Size;
  if (u_size_unit == 1.0) {
    newSize = newSize * u_PixelsPerMeter.z;
  }

  // apply anchor to extrude direction
  vec2 anchoredExtrude = applyAnchor(extrude.xy, anchor);

  // vec2 offset = (u_RotateMatrix * extrude.xy * (a_Size) + textrueOffsets);
  vec2 offset = anchoredExtrude.xy * newSize + offsets;

  offset = rotate_matrix(offset, rotation);

  offset = project_pixel(offset);

  vec4 project_pos = project_position(vec4(a_Position.xy, 0.0, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, 0.0, 1.0));

  setPickingColor(a_PickingColor);
}
`;class nS extends xe{constructor(...e){super(...e),m(this,"meter2coord",1),m(this,"texture",void 0),m(this,"isMeter",!1),m(this,"radian",0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas(),mag:"linear",min:"linear mipmap nearest",mipmap:!0}),this.layerService.throttleRenderLayers();return}this.texture=n({data:this.iconService.getCanvas(),mag:y.LINEAR,min:y.LINEAR_MIPMAP_LINEAR,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128,mipmap:!0}),this.textures=[this.texture]})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,EXTRUDE:10,UV:11})}getCommonUniformsInfo(){const{raisingHeight:e=0,heightfixed:n=!1,unit:r="pixel"}=this.layer.getLayerConfig();if(this.rendererService.getDirty()){var i;(i=this.texture)===null||i===void 0||i.bind()}const o={u_textSize:[1024,this.iconService.canvasHeight||128],u_heightfixed:Number(n),u_raisingHeight:Number(e),u_size_unit:ka[r]};return this.getUniformsBufferInfo(o)}getAttribute(){return this.styleAttributeService.createAttributesAndIndices(this.layer.getEncodedData(),An)}initModels(){var e=this;return Y(function*(){return e.iconService.on("imageUpdate",e.updateTexture),e.updateTexture(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"pointFillImage",vertexShader:tS,fragmentShader:eS,triangulation:An,depth:{enable:!1},defines:e.getDefines(),inject:e.getInject(),cull:{enable:!0,face:y.FRONT}})]})()}clearModels(){var e;this.iconService.off("imageUpdate",this.updateTexture),(e=this.texture)===null||e===void 0||e.destroy()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_Uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{shape:r}=e,{x:i,y:o}=n[r]||{x:-64,y:-64};return[i,o]}}}),this.styleAttributeService.registerStyleAttribute({name:"extrude",type:re.Attribute,descriptor:{name:"a_Extrude",shaderLocation:this.attributeLocation.EXTRUDE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i)=>{const o=[1,1,0,-1,1,0,-1,-1,0,1,-1,0],s=i%4*3;return[o[s],o[s+1],o[s+2]]}}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=5}=e;return Array.isArray(n)?[n[0]]:[n]}}})}}class rS{constructor(e,n,r){m(this,"boxCells",[]),m(this,"xCellCount",void 0),m(this,"yCellCount",void 0),m(this,"boxKeys",void 0),m(this,"bboxes",void 0),m(this,"width",void 0),m(this,"height",void 0),m(this,"xScale",void 0),m(this,"yScale",void 0),m(this,"boxUid",void 0);const i=this.boxCells;this.xCellCount=Math.ceil(e/r),this.yCellCount=Math.ceil(n/r);for(let o=0;o<this.xCellCount*this.yCellCount;o++)i.push([]);this.boxKeys=[],this.bboxes=[],this.width=e,this.height=n,this.xScale=this.xCellCount/e,this.yScale=this.yCellCount/n,this.boxUid=0}insert(e,n,r,i,o){this.forEachCell(n,r,i,o,this.insertBoxCell,this.boxUid++),this.boxKeys.push(e),this.bboxes.push(n),this.bboxes.push(r),this.bboxes.push(i),this.bboxes.push(o)}query(e,n,r,i,o){return this.queryHitTest(e,n,r,i,!1,o)}hitTest(e,n,r,i,o){return this.queryHitTest(e,n,r,i,!0,o)}insertBoxCell(e,n,r,i,o,s){this.boxCells[o].push(s)}queryHitTest(e,n,r,i,o,s){if(r<0||e>this.width||i<0||n>this.height)return o?!1:[];const a=[];if(e<=0&&n<=0&&this.width<=r&&this.height<=i){if(o)return!0;for(let l=0;l<this.boxKeys.length;l++)a.push({key:this.boxKeys[l],x1:this.bboxes[l*4],y1:this.bboxes[l*4+1],x2:this.bboxes[l*4+2],y2:this.bboxes[l*4+3]});return s?a.filter(s):a}const u={hitTest:o,seenUids:{box:{},circle:{}}};return this.forEachCell(e,n,r,i,this.queryCell,a,u,s),o?a.length>0:a}queryCell(e,n,r,i,o,s,a,u){const l=a.seenUids,f=this.boxCells[o];if(f!==null){const c=this.bboxes;for(const h of f)if(!l.box[h]){l.box[h]=!0;const d=h*4;if(e<=c[d+2]&&n<=c[d+3]&&r>=c[d+0]&&i>=c[d+1]&&(!u||u(this.boxKeys[h]))){if(a.hitTest)return s.push(!0),!0;s.push({key:this.boxKeys[h],x1:c[d],y1:c[d+1],x2:c[d+2],y2:c[d+3]})}}}return!1}forEachCell(e,n,r,i,o,s,a,u){const l=this.convertToXCellCoord(e),f=this.convertToYCellCoord(n),c=this.convertToXCellCoord(r),h=this.convertToYCellCoord(i);for(let d=l;d<=c;d++)for(let p=f;p<=h;p++){const _=this.xCellCount*p+d;if(o.call(this,e,n,r,i,_,s,a,u))return}}convertToXCellCoord(e){return Math.max(0,Math.min(this.xCellCount-1,Math.floor(e*this.xScale)))}convertToYCellCoord(e){return Math.max(0,Math.min(this.yCellCount-1,Math.floor(e*this.yScale)))}}class xd{constructor(e,n){m(this,"width",void 0),m(this,"height",void 0),m(this,"grid",void 0),m(this,"viewportPadding",100),m(this,"screenRightBoundary",void 0),m(this,"screenBottomBoundary",void 0),m(this,"gridRightBoundary",void 0),m(this,"gridBottomBoundary",void 0),this.width=e,this.height=n,this.viewportPadding=Math.max(e,n),this.grid=new rS(e+this.viewportPadding,n+this.viewportPadding,25),this.screenRightBoundary=e+this.viewportPadding,this.screenBottomBoundary=n+this.viewportPadding,this.gridRightBoundary=e+2*this.viewportPadding,this.gridBottomBoundary=n+2*this.viewportPadding}placeCollisionBox(e){const n=e.x1+e.anchorPointX+this.viewportPadding,r=e.y1+e.anchorPointY+this.viewportPadding,i=e.x2+e.anchorPointX+this.viewportPadding,o=e.y2+e.anchorPointY+this.viewportPadding;return!this.isInsideGrid(n,r,i,o)||this.grid.hitTest(n,r,i,o)?{box:[]}:{box:[n,r,i,o]}}insertCollisionBox(e,n){const r={featureIndex:n};this.grid.insert(r,e[0],e[1],e[2],e[3])}project(e,n,r){const i=Fm(n,r,0,1),o=Gh(),s=xm(...e);return Da(o,i,s),{x:(o[0]/o[3]+1)/2*this.width+this.viewportPadding,y:(-o[1]/o[3]+1)/2*this.height+this.viewportPadding}}isInsideGrid(e,n,r,i){return r>=0&&e<this.gridRightBoundary&&i>=0&&n<this.gridBottomBoundary}}const jc=`layout(std140) uniform commonUniforms {
  vec2 u_textSize;
  float u_raisingHeight;
  float u_heightfixed;
};

uniform sampler2D u_texture;

in vec4 v_color;
in vec2 v_uv;
in float v_opacity;

#pragma include "picking"

out vec4 outputColor;

void main() {
  vec2 pos = v_uv / u_textSize + gl_PointCoord / u_textSize * 64.0;
  vec4 textureColor;

  // Y = 0.299R + 0.587G + 0.114B // 亮度提取

  textureColor = texture(SAMPLER_2D(u_texture), pos);

  // Tip: 去除边缘部分 mipmap 导致的混合变暗
  float fragmengTocenter = distance(vec2(0.5), gl_PointCoord);
  if (fragmengTocenter >= 0.5) {
    float luma = 0.299 * textureColor.r + 0.587 * textureColor.g + 0.114 * textureColor.b;
    textureColor.a *= luma;
  }

  if (
    all(lessThan(v_color, vec4(1.0 + 0.00001))) && all(greaterThan(v_color, vec4(1.0 - 0.00001))) ||
    v_color == vec4(1.0)
  ) {
    outputColor = textureColor;
  } else {
    outputColor = step(0.01, textureColor.z) * v_color;
  }
  outputColor.a *= v_opacity;
  if (outputColor.a < 0.01) {
    discard;
  }
  outputColor = filterColor(outputColor);
}
`,$c=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniforms {
  vec2 u_textSize;
  float u_raisingHeight;
  float u_heightfixed;
};

out vec4 v_color;
out vec2 v_uv;
out float v_opacity;

#pragma include "projection"
#pragma include "picking"

// 根据 anchor 值计算点精灵的像素偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchorPoint(float anchor, float pointSize) {
  if (anchor < 0.5) {
    return vec2(0.0);
  }

  vec2 offset = vec2(0.0);
  float gap = 2.0 * u_DevicePixelRatio; // 2px 间隔，考虑设备像素比

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    offset.x = -pointSize * 0.5;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    offset.x = pointSize * 0.5;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  // bottom 和 top 增加 2px 间隔，避免图形紧贴参考点
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    offset.y = -pointSize * 0.5 - gap; // top: 图形在坐标下方，额外向下移 2px
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    offset.y = pointSize * 0.5 + gap; // bottom: 图形在坐标上方，额外向上移 2px
  }

  return offset;
}

void main() {
  // cal style mapping - 数据纹理映射部分的计算
  v_color = a_Color;
  v_opacity = opacity;
  v_uv = a_Uv;
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);

  vec2 offset = project_pixel(offsets);

  float raisingHeight = u_raisingHeight;
  if (u_heightfixed < 1.0) {
    // false
    raisingHeight = project_pixel(u_raisingHeight);
  } else {
    if (
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
    ) {
      float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
      raisingHeight = u_raisingHeight * mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, raisingHeight, 1.0));

  gl_PointSize = a_Size * 2.0 * u_DevicePixelRatio;

  // apply anchor offset in screen space
  vec2 anchorOffset = applyAnchorPoint(anchor, gl_PointSize);
  gl_Position.xy += anchorOffset / u_ViewportSize * 2.0 * gl_Position.w;

  setPickingColor(a_PickingColor);
}
`;class bd extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"imageFilterMap",null),m(this,"currentZoom",-1),m(this,"extent",void 0),m(this,"preAllowOverlap",!0),m(this,"updateTexture",()=>{const{createTexture2D:n}=this.rendererService;if(this.texture){this.texture.update({data:this.iconService.getCanvas(),mag:"linear",min:"linear mipmap nearest",mipmap:!0}),setTimeout(()=>{this.layerService.throttleRenderLayers()});return}this.texture=n({data:this.iconService.getCanvas(),mag:y.LINEAR,min:y.LINEAR_MIPMAP_LINEAR,premultiplyAlpha:!1,width:1024,height:this.iconService.canvasHeight||128,mipmap:!0})})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,UV:10})}getUninforms(){if(this.rendererService.getDirty()){var e;(e=this.texture)===null||e===void 0||e.bind()}const n=this.getCommonUniformsInfo(),r=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},n.uniformsOption),r.uniformsOption)}getCommonUniformsInfo(){const{raisingHeight:e=0,heightfixed:n=!1}=this.layer.getLayerConfig(),r={u_textSize:[1024,this.iconService.canvasHeight||128],u_raisingHeight:Number(e),u_heightfixed:Number(n),u_texture:this.texture};return this.textures=[this.texture],this.getUniformsBufferInfo(r)}initModels(){var e=this;return Y(function*(){const{allowOverlap:n=!0}=e.layer.getLayerConfig();return e.extent=e.imageExtent(),e.preAllowOverlap=n,e.iconService.on("imageUpdate",e.updateTexture),e.updateTexture(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{allowOverlap:n=!0}=e.layer.getLayerConfig();return e.initUniformsBuffer(),n?e.imageFilterMap=null:e.filterImages(),[yield e.layer.buildLayerModel({moduleName:"pointImage",vertexShader:$c,fragmentShader:jc,triangulation:Uc.bind(e),defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1},primitive:y.POINTS})]})()}needUpdate(){var e=this;return Y(function*(){const{allowOverlap:n=!0}=e.layer.getLayerConfig();if(n!==e.preAllowOverlap)return e.preAllowOverlap=n,yield e.reBuildModel(),!0;if(n)return!1;const r=e.mapService.getZoom(),i=e.mapService.getBounds(),o=Oa(e.extent,i);return Math.abs(e.currentZoom-r)>.5||!o?(yield e.reBuildModel(),!0):!1})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.iconService.off("imageUpdate",this.updateTexture)}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=5}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_Uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:e=>{const n=this.iconService.getIconMap(),{shape:r}=e,{x:i,y:o}=n[r]||{x:-64,y:-64};return[i,o]}}})}filterImages(){const{padding:e=[0,0]}=this.layer.getLayerConfig();this.imageFilterMap={},this.currentZoom=this.mapService.getZoom(),this.extent=this.imageExtent();const{width:n,height:r}=this.rendererService.getViewportSize(),i=new xd(n,r);this.layer.getEncodedData().forEach(s=>{const{id:a=0,size:u=5}=s,l=Array.isArray(u)?u[0]:u,f=cn(s.coordinates),c=this.mapService.lngLatToContainer(f),{box:h}=i.placeCollisionBox({x1:-l-e[0],x2:l+e[0],y1:-l-e[1],y2:l+e[1],anchorPointX:c.x,anchorPointY:c.y});h&&h.length&&(i.insertCollisionBox(h,a),this.imageFilterMap[a]=!0)})}imageExtent(){const e=this.mapService.getBounds();return bo(e,.5)}reBuildModel(){var e=this;return Y(function*(){const{allowOverlap:n=!0}=e.layer.getLayerConfig();n?e.imageFilterMap=null:e.filterImages();const r=yield e.layer.buildLayerModel({moduleName:"pointImage",vertexShader:$c,fragmentShader:jc,triangulation:Uc.bind(e),defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1},primitive:y.POINTS});e.layer.models=[r]})()}}const iS=`in vec4 v_color;
out vec4 outputColor;
void main() {
  outputColor = v_color;
}
`,oS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;

layout(std140) uniform u_Common {
  float u_size_scale;
};

out vec4 v_color;

#pragma include "projection"
#pragma include "project"

// 根据 anchor 值计算点精灵的像素偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchorPoint(float anchor, float pointSize) {
  if (anchor < 0.5) {
    return vec2(0.0);
  }

  vec2 offset = vec2(0.0);
  float gap = 2.0 * u_DevicePixelRatio; // 2px 间隔，考虑设备像素比

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    offset.x = -pointSize * 0.5;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    offset.x = pointSize * 0.5;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  // bottom 和 top 增加 2px 间隔，避免图形紧贴参考点
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    offset.y = -pointSize * 0.5 - gap; // top: 图形在坐标下方，额外向下移 2px
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    offset.y = pointSize * 0.5 + gap; // bottom: 图形在坐标上方，额外向上移 2px
  }

  return offset;
}

void main() {
  v_color = vec4(a_Color.xyz, a_Color.w * opacity);

  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(project_pos);

  gl_PointSize = a_Size * u_size_scale * 2.0 * u_DevicePixelRatio;

  // apply anchor offset in screen space
  vec2 anchorOffset = applyAnchorPoint(anchor, gl_PointSize);
  gl_Position.xy += anchorOffset / u_ViewportSize * 2.0 * gl_Position.w;
}
`;function Yc(t){const e=t.coordinates;return{vertices:[...e],indices:[0],size:e.length}}class Id extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9})}getDefaultStyle(){return{blend:"additive"}}getCommonUniformsInfo(){const e={u_size_scale:.5};return this.getUniformsBufferInfo(e)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.layer.triangulation=Yc,e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"pointNormal",vertexShader:oS,fragmentShader:iS,triangulation:Yc,defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1},primitive:y.POINTS,pick:!1})]})()}clearModels(){}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=1}=e;return Array.isArray(n)?[n[0]]:[n]}}})}}const sS=`
layout(std140) uniform commonUniorm{
  float u_additive;
  float u_size_unit;
  float u_speed: 1.0;
  float u_time;
};
in vec4 v_data;
in vec4 v_color;
in float v_radius;
in vec2 v_extrude;
#pragma include "sdf_2d"
#pragma include "picking"

out vec4 outputColor;

void main() {

  lowp float antialiasblur = v_data.z;
  float r = v_radius / (v_radius);

  float outer_df = sdCircle(v_data.xy, 1.0);
  float inner_df = sdCircle(v_data.xy, r);

  float opacity_t = smoothstep(0.0, antialiasblur, outer_df);

  outputColor = vec4(v_color.rgb, v_color.a);

  if(u_additive > 0.0) {
    outputColor *= opacity_t;
  } else {
    outputColor.a *= opacity_t;
  }

  if(outputColor.a > 0.0) {
    outputColor = filterColor(outputColor);
  }

  vec2 extrude =  v_extrude;
  vec2 dir = normalize(extrude);
  vec2 baseDir = vec2(1.0, 0.0);
  float pi = 3.14159265359;
  float flag = sign(dir.y);
  float rades = dot(dir, baseDir);
  float radar_v = (flag - 1.0) * -0.5 * acos(rades)/pi;
  // simple AA
  if(radar_v > 0.99) {
    radar_v = 1.0 - (radar_v - 0.99)/0.01;
  }

  outputColor.a *= radar_v;
}
`,aS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_EXTRUDE) in vec3 a_Extrude;

layout(std140) uniform commonUniorm {
  float u_additive;
  float u_size_unit;
  float u_speed: 1.0;
  float u_time;
};

out vec4 v_data;
out vec4 v_color;
out float v_radius;
out vec2 v_extrude;

#pragma include "projection"
#pragma include "picking"

// 根据 anchor 值计算 extrude 偏移
// anchor: 0=center, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=bottom-center
vec2 applyAnchor(vec2 extrude, float anchor) {
  if (anchor < 0.5) {
    return extrude;
  }

  vec2 offset = vec2(0.0);

  // horizontal alignment: 左边缘对准坐标 -> 向右移; 右边缘对准坐标 -> 向左移
  if (anchor == 2.0 || anchor == 3.0 || anchor == 4.0) {
    offset.x = -1.0;
  } else if (anchor == 6.0 || anchor == 7.0 || anchor == 8.0) {
    offset.x = 1.0;
  }

  // vertical alignment: 上边缘对准坐标 -> 向下移(图形在坐标下方); 下边缘对准坐标 -> 向上移(图形在坐标上方)
  if (anchor == 1.0 || anchor == 2.0 || anchor == 8.0) {
    // top, top-right, top-left -> shift down
    offset.y = -1.0;
  } else if (anchor == 4.0 || anchor == 5.0 || anchor == 6.0 || anchor == 9.0) {
    // bottom-right, bottom, bottom-left, bottom-center -> shift up
    offset.y = 1.0;
  }

  return extrude + offset;
}

void main() {
  float newSize = setPickingSize(a_Size);

  float time = u_time * u_speed;
  mat2 rotateMatrix = mat2(
    cos(time), sin(time),
    -sin(time), cos(time)
  );

  // apply anchor to extrude direction before rotation
  vec2 anchoredExtrude = applyAnchor(a_Extrude.xy, anchor);
  v_extrude = rotateMatrix * anchoredExtrude;

  v_color = a_Color;
  v_color.a *= opacity;

  float blur = 0.0;
  float antialiasblur = -max(2.0 / u_DevicePixelRatio / a_Size, blur);

  if(u_size_unit == 1.) {
    newSize = newSize  * u_PixelsPerMeter.z;
  }
  v_radius = newSize;

  vec2 offset = (anchoredExtrude * (newSize));

  offset = project_pixel(offset);

  v_data = vec4(anchoredExtrude.x, anchoredExtrude.y, antialiasblur, -1.0);

  vec4 project_pos = project_position(vec4(a_Position.xy, 0.0, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy + offset, project_pixel(setPickingOrder(0.0)), 1.0));

  setPickingColor(a_PickingColor);
}
`;class uS extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,EXTRUDE:10})}getCommonUniformsInfo(){const{blend:e,speed:n=1,unit:r="pixel"}=this.layer.getLayerConfig(),i={u_additive:e==="additive"?1:0,u_size_unit:ka[r],u_speed:n,u_time:this.layer.getLayerAnimateTime()};return this.getUniformsBufferInfo(i)}getAnimateUniforms(){return{}}getAttribute(){return this.styleAttributeService.createAttributesAndIndices(this.layer.getEncodedData(),An)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"pointRadar",vertexShader:aS,fragmentShader:sS,triangulation:An,defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1}})]})()}animateOption2Array(e){return[e.enable?0:1,e.speed||1,e.rings||3,0]}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"extrude",type:re.Attribute,descriptor:{name:"a_Extrude",shaderLocation:this.attributeLocation.EXTRUDE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i)=>{const o=[1,1,0,-1,1,0,-1,-1,0,1,-1,0],s=i%4*3;return[o[s],o[s+1],o[s+2]]}}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{shaderLocation:this.attributeLocation.SIZE,name:"a_Size",buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=5}=e;return Array.isArray(n)?[n[0]]:[n]}}})}}function Od(t){let e=.5,n=.5;switch(t){case"right":case"top-right":case"bottom-right":e=1;break;case"left":case"top-left":case"bottom-left":e=0;break;default:e=.5}switch(t){case"top":case"top-right":case"top-left":n=1;break;case"bottom":case"bottom-right":case"bottom-left":case"bottom-center":n=0;break;default:n=.5}return{horizontalAlign:e,verticalAlign:n}}function Md(t,e,n,r,i,o,s,a){const u=(e-n)*i;let l=(-r*s+.5)*o;r===1?l+=a:r===0&&(l-=a);for(const f of t)f.x+=u,f.y+=l}function lS(t,e,n,r,i,o,s){let u=0,l=-8,f=0;const c=t.positionedGlyphs,h=0,d=c.length;n.forEach(A=>{if(A.split("").forEach(T=>{const x=e[T];x&&(c.push({glyph:T,x:u,y:l+0,vertical:!1,scale:1,metrics:x}),u+=x.advance+s)}),c.length!==d){const T=u-s;f=Math.max(T,f),c.length-1}u=0,l-=r+5});const{horizontalAlign:p,verticalAlign:_}=Od(i);Md(c,h,p,_,f,r,n.length,-8);const g=l- -8;t.top+=-_*g,t.bottom=t.top-g,t.left+=-p*f,t.right=t.left+f}function cS(t,e,n,r,i,o,s){let u=0,l=-8,f=0;const c=t.positionedGlyphs,h=0,d=c.length;n.forEach(A=>{const T=e[A];if(T&&(c.push({glyph:A,x:u+4,y:4-T.height/2,vertical:!1,scale:1,metrics:T}),u+=T.width+s),c.length!==d){const x=u-s;f=Math.max(x,f)}u=0,l-=r+5});const{horizontalAlign:p,verticalAlign:_}=Od(i);Md(c,h,p,_,f,r,n.length,-8);const g=l- -8;t.top+=-_*g,t.bottom=t.top-g,t.left+=-p*f,t.right=t.left+f}function fS(t,e,n,r,i,o,s=[0,0],a){const u=t.split(`
`),l=[],f={positionedGlyphs:l,top:s[1],bottom:s[1],left:s[0],right:s[0],lineCount:u.length,text:t};return a?cS(f,e,u,n,r,i,o):lS(f,e,u,n,r,i,o),l.length?f:!1}function hS(t,e=[0,0],n){const{positionedGlyphs:r=[]}=t,i=[];for(const o of r){const s=o.metrics,a=4,u=s.advance*o.scale/2,l=[0,0],f=[o.x+u+e[0],o.y+e[1]],c=(0-a)*o.scale-u+f[0],h=(0-a)*o.scale+f[1],d=c+s.width*o.scale,p=h+s.height*o.scale,_={x:c,y:h},g={x:d,y:h},A={x:c,y:p},T={x:d,y:p};i.push({tl:_,tr:g,bl:A,br:T,tex:s,glyphOffset:l})}return i}const xi=`#define SDF_PX 8.0
#define EDGE_GAMMA 0.105
#define FONT_SIZE 48.0

uniform sampler2D u_sdf_map;
layout(std140) uniform commonUniforms {
  vec4 u_stroke_color : [0.0, 0.0, 0.0, 0.0];
  vec4 u_background_color : [0.0, 0.0, 0.0, 0.0];
  vec2 u_sdf_map_size;
  float u_raisingHeight: 0.0;
  float u_stroke_width : 2;
  float u_background_radius : 0.0;
  float u_background_shape : 0.0;
  float u_gamma_scale : 0.5;
  float u_halo_blur : 0.5;
};

in vec2 v_uv;
in vec2 v_backgroundUV;
in vec2 v_backgroundSize;
in float v_gamma_scale;
in float v_textQuadType;
in vec4 v_color;
in vec4 v_stroke_color;
in vec4 v_background_color;
in float v_fontScale;

out vec4 outputColor;

#pragma include "picking"
void main() {
  // get style data mapping

  if (v_textQuadType > 0.5) {
    vec2 halfSize = v_backgroundSize * 0.5;
    float radius = clamp(u_background_radius, 0.0, min(halfSize.x, halfSize.y));
    if (u_background_shape > 0.5) {
      radius = min(halfSize.x, halfSize.y);
    }

    vec2 centered = (v_backgroundUV - 0.5) * v_backgroundSize;
    vec2 q = abs(centered) - (halfSize - vec2(radius));
    float signedDistance = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float aa = max(fwidth(signedDistance), 1.0);
    float backgroundAlpha = (1.0 - smoothstep(0.0, aa, signedDistance)) * v_background_color.a;
    outputColor = vec4(v_background_color.rgb, backgroundAlpha);
    if (outputColor.a < 0.01) {
      discard;
    }
    outputColor = filterColor(outputColor);
    return;
  }

  // get sdf from atlas
  float dist = texture(SAMPLER_2D(u_sdf_map), v_uv).a;

  lowp float fill_buff = 6.0 / SDF_PX;
  lowp float stroke_buff = (6.0 - u_stroke_width / v_fontScale) / SDF_PX;
  highp float gamma = (u_halo_blur * 1.19 / SDF_PX + EDGE_GAMMA) / (v_fontScale * u_gamma_scale) / 1.0;

  highp float gamma_scaled = gamma * v_gamma_scale;

  highp float fill_alpha = smoothstep(
    fill_buff - gamma_scaled,
    fill_buff + gamma_scaled,
    dist
  ) * v_color.a;
  highp float outer_alpha = smoothstep(
    stroke_buff - gamma_scaled,
    stroke_buff + gamma_scaled,
    dist
  );
  highp float stroke_alpha = max(outer_alpha - fill_alpha / max(v_color.a, 0.0001), 0.0) * v_stroke_color.a;

  float out_alpha = clamp(fill_alpha + stroke_alpha, 0.0, 1.0);
  vec3 out_rgb = vec3(0.0);
  if (out_alpha > 0.0) {
    out_rgb = (v_color.rgb * fill_alpha + v_stroke_color.rgb * stroke_alpha) / out_alpha;
  }

  outputColor = vec4(out_rgb, out_alpha);
   // 作为 mask 模板时需要丢弃透明的像素
  if (outputColor.a < 0.01) {
    discard;
  }
  outputColor = filterColor(outputColor);
}
`,bi=`#define SDF_PX 8.0
#define EDGE_GAMMA 0.105
#define FONT_SIZE 24.0

layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_TEXT_OFFSETS) in vec2 a_textOffsets;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_tex;
layout(location = ATTRIBUTE_LOCATION_TEXT_QUAD_TYPE) in float a_textQuadType;
layout(location = ATTRIBUTE_LOCATION_TEXT_BACKGROUND_UV) in vec2 a_backgroundUV;
layout(location = ATTRIBUTE_LOCATION_TEXT_BACKGROUND_SIZE) in vec2 a_backgroundSize;

layout(std140) uniform commonUniforms {
  vec4 u_stroke_color : [0.0, 0.0, 0.0, 0.0];
  vec4 u_background_color : [0.0, 0.0, 0.0, 0.0];
  vec2 u_sdf_map_size;
  float u_raisingHeight: 0.0;
  float u_stroke_width : 2;
  float u_background_radius : 0.0;
  float u_background_shape : 0.0;
  float u_gamma_scale : 0.5;
  float u_halo_blur : 0.5;
};

out vec2 v_uv;
out vec2 v_backgroundUV;
out vec2 v_backgroundSize;
out float v_gamma_scale;
out float v_textQuadType;
out vec4 v_color;
out vec4 v_stroke_color;
out vec4 v_background_color;
out float v_fontScale;

#pragma include "projection"
#pragma include "picking"
#pragma include "rotation_2d"

void main() {
  // cal style mapping - 数据纹理映射部分的计算

  v_uv = a_tex / u_sdf_map_size;
  v_backgroundUV = a_backgroundUV;
  v_backgroundSize = a_backgroundSize;
  v_textQuadType = a_textQuadType;



  v_color = vec4(a_Color.xyz, a_Color.w * opacity);
  v_stroke_color = vec4(u_stroke_color.xyz, u_stroke_color.w * opacity);
  v_background_color = vec4(u_background_color.xyz, u_background_color.w * opacity);

  // 文本缩放比例
  float fontScale = a_Size / FONT_SIZE;
  v_fontScale = fontScale;

  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  // vec4 projected_position  = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));

  vec2 offset = rotate_matrix(a_textOffsets,rotation);

  // gl_Position = vec4(projected_position.xy / projected_position.w + rotation_matrix * a_textOffsets * fontScale / u_ViewportSize * 2.0 * u_DevicePixelRatio, 0.0, 1.0);

  float raiseHeight = u_raisingHeight;
  if(u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT || u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
    float mapboxZoomScale = 4.0/pow(2.0, 21.0 - u_Zoom);
    raiseHeight = u_raisingHeight * mapboxZoomScale;
  }

  vec4 projected_position = project_common_position_to_clipspace(vec4(project_pos.xyz + vec3(0.0, 0.0, raiseHeight), 1.0));

  gl_Position = vec4(
    projected_position.xy / projected_position.w + offset * fontScale / u_ViewportSize * 2.0 * u_DevicePixelRatio, 0.0, 1.0);
  v_gamma_scale = projected_position.w;
  setPickingColor(a_PickingColor);

}
`,{isEqual:Bn}=Le,Zc={rect:0,circle:1,"circle-rect":2};function _s(t=[0,0]){return Array.isArray(t)?t:[t,t]}function Ii(t){return Ce(t||"")[3]>0}function dS(t,e,n){const r=Math.min(...t.map(c=>Math.min(c.tl.x,c.bl.x))),i=Math.min(...t.map(c=>Math.min(c.tl.y,c.tr.y))),o=Math.max(...t.map(c=>Math.max(c.tr.x,c.br.x))),s=Math.max(...t.map(c=>Math.max(c.bl.y,c.br.y)));let a=r-e[0],u=i-e[1],l=o+e[0],f=s+e[1];if(n==="circle"){const c=(a+l)/2,h=(u+f)/2,d=Math.max(l-a,f-u);a=c-d/2,l=c+d/2,u=h-d/2,f=h+d/2}return{tl:{x:a,y:u},tr:{x:l,y:u},br:{x:l,y:f},bl:{x:a,y:f},size:[l-a,f-u]}}function Gc(t){return Pd.call(this,t,"background")}function Kc(t){return Pd.call(this,t,"glyph")}function Pd(t,e){const n=this,r=t.id,i=[],o=[],s=(c,h,d)=>{const p=h*4,_="tex"in c&&c.tex?c.tex:{x:0,y:0,width:0,height:0},g="quadType"in c&&c.quadType>0?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[0,0],[0,0],[0,0]],A="size"in c?c.size:[0,0],T="quadType"in c?c.quadType:0;i.push(...d,_.x,_.y+_.height,c.tl.x,c.tl.y,T,g[0][0],g[0][1],A[0],A[1],...d,_.x+_.width,_.y+_.height,c.tr.x,c.tr.y,T,g[1][0],g[1][1],A[0],A[1],...d,_.x+_.width,_.y,c.br.x,c.br.y,T,g[2][0],g[2][1],A[0],A[1],...d,_.x,_.y,c.bl.x,c.bl.y,T,g[3][0],g[3][1],A[0],A[1]),o.push(p,p+1,p+2,p+2,p+3,p)};if(!n.glyphInfoMap||!n.glyphInfoMap[r])return{vertices:[],indices:[],size:12};const a=n.glyphInfoMap[r],u=a.centroid,l=u.length===2?[u[0],u[1],0]:u;let f=0;return e!=="glyph"&&a.backgroundQuad&&(s(W(W({},a.backgroundQuad),{},{quadType:1}),f,l),f+=1),e!=="background"&&a.glyphQuads.forEach(c=>{s(c,f,l),f+=1}),{vertices:i,indices:o,size:12}}class Nd extends xe{constructor(...e){var n;super(...e),n=this,m(this,"glyphInfo",void 0),m(this,"glyphInfoMap",{}),m(this,"rawEncodeData",void 0),m(this,"texture",void 0),m(this,"currentZoom",-1),m(this,"extent",void 0),m(this,"textureHeight",0),m(this,"textCount",0),m(this,"preTextStyle",{}),m(this,"mapping",Y(function*(){n.rawEncodeData=n.layer.getEncodedData(),n.initGlyph(),n.updateTexture(),yield n.reBuildModel(),n.layer.renderLayers()}))}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,TEXT_OFFSETS:10,UV:11,TEXT_QUAD_TYPE:12,TEXT_BACKGROUND_UV:13,TEXT_BACKGROUND_SIZE:14})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W(W({},e.uniformsOption),n.uniformsOption),{u_sdf_map:this.textures[0]})}getCommonUniformsInfo(){var e;const{stroke:n="#fff",strokeOpacity:r=1,strokeWidth:i=0,backgroundColor:o="rgba(0, 0, 0, 0)",backgroundRadius:s=0,backgroundShape:a="rect",halo:u=.5,gamma:l=2,raisingHeight:f=0}=this.layer.getLayerConfig(),c=this.getFontServiceMapping(),h=this.getFontServiceCanvas();c&&Object.keys(c).length!==this.textCount&&h&&(this.updateTexture(),this.textCount=Object.keys(c).length),this.preTextStyle=this.getTextStyle();const d=Ce(n),p=Ce(o),_={u_stroke_color:[d[0],d[1],d[2],d[3]*r],u_background_color:p,u_sdf_map_size:[(h==null?void 0:h.width)||1,(h==null?void 0:h.height)||1],u_raisingHeight:Number(f),u_stroke_width:i,u_background_radius:s,u_background_shape:(e=Zc[a])!==null&&e!==void 0?e:Zc.rect,u_gamma_scale:l,u_halo_blur:u};return this.getUniformsBufferInfo(_)}initModels(){var e=this;return Y(function*(){return e.bindEvent(),e.extent=e.textExtent(),e.rawEncodeData=e.layer.getEncodedData(),e.preTextStyle=e.getTextStyle(),e.initUniformsBuffer(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{textAllowOverlap:n=!1,backgroundColor:r}=e.layer.getLayerConfig();e.initGlyph(),e.updateTexture(),n||e.filterGlyphs();const i=yield e.layer.buildLayerModel({moduleName:"pointText",vertexShader:bi,fragmentShader:xi,defines:e.getDefines(),inject:e.getInject(),triangulation:Kc.bind(e),depth:{enable:!1}});return Ii(r)?[yield e.layer.buildLayerModel({moduleName:"pointText",vertexShader:bi,fragmentShader:xi,defines:e.getDefines(),inject:e.getInject(),triangulation:Gc.bind(e),depth:{enable:!1}}),i]:[i]})()}needUpdate(){var e=this;return Y(function*(){const{textAllowOverlap:n=!1,textAnchor:r="center",textOffset:i,padding:o,backgroundColor:s,backgroundPadding:a,backgroundShape:u,fontFamily:l,fontWeight:f}=e.getTextStyle();if(!Bn(o,e.preTextStyle.padding)||s!==e.preTextStyle.backgroundColor||!Bn(a,e.preTextStyle.backgroundPadding)||u!==e.preTextStyle.backgroundShape||!Bn(i,e.preTextStyle.textOffset)||!Bn(r,e.preTextStyle.textAnchor)||!Bn(l,e.preTextStyle.fontFamily)||!Bn(f,e.preTextStyle.fontWeight))return yield e.mapping(),!0;if(n)return!1;const c=e.mapService.getZoom(),h=e.mapService.getBounds(),d=Oa(e.extent,h);return Math.abs(e.currentZoom-c)>.5||!d||n!==e.preTextStyle.textAllowOverlap?(yield e.reBuildModel(),!0):!1})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.layer.off("remapping",this.mapping)}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"textOffsets",type:re.Attribute,descriptor:{shaderLocation:this.attributeLocation.TEXT_OFFSETS,name:"a_textOffsets",buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[5],r[6]]}}),this.styleAttributeService.registerStyleAttribute({name:"textUv",type:re.Attribute,descriptor:{name:"a_tex",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[3],r[4]]}}),this.styleAttributeService.registerStyleAttribute({name:"textQuadType",type:re.Attribute,descriptor:{name:"a_textQuadType",shaderLocation:this.attributeLocation.TEXT_QUAD_TYPE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:(e,n,r)=>[r[7]]}}),this.styleAttributeService.registerStyleAttribute({name:"textBackgroundUv",type:re.Attribute,descriptor:{name:"a_backgroundUV",shaderLocation:this.attributeLocation.TEXT_BACKGROUND_UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[8],r[9]]}}),this.styleAttributeService.registerStyleAttribute({name:"textBackgroundSize",type:re.Attribute,descriptor:{name:"a_backgroundSize",shaderLocation:this.attributeLocation.TEXT_BACKGROUND_SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[10],r[11]]}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=12}=e;return Array.isArray(n)?[n[0]]:[n]}}})}bindEvent(){this.layer.isTileLayer||this.layer.on("remapping",this.mapping)}textExtent(){const e=this.mapService.getBounds();return bo(e,.5)}initTextFont(){const{fontWeight:e,fontFamily:n}=this.getTextStyle(),r=this.rawEncodeData,i=[];r.forEach(o=>{let{shape:s=""}=o;s=s.toString();for(const a of s)i.indexOf(a)===-1&&i.push(a)}),this.fontService.setFontOptions({characterSet:i,fontWeight:e,fontFamily:n,iconfont:!1})}initIconFontTex(){const{fontWeight:e,fontFamily:n}=this.getTextStyle(),r=this.rawEncodeData,i=[];r.forEach(o=>{let{shape:s=""}=o;s=`${s}`,i.indexOf(s)===-1&&i.push(s)}),this.fontService.setFontOptions({characterSet:i,fontWeight:e,fontFamily:n,iconfont:!0})}getTextStyle(){const{fontWeight:e="400",fontFamily:n="sans-serif",textAllowOverlap:r=!1,padding:i=[0,0],textAnchor:o="center",textOffset:s=[0,0],backgroundColor:a="rgba(0, 0, 0, 0)",backgroundPadding:u=[0,0],backgroundRadius:l=0,backgroundShape:f="rect",opacity:c=1,strokeOpacity:h=1,strokeWidth:d=0,stroke:p="#000"}=this.layer.getLayerConfig();return{fontWeight:e,fontFamily:n,textAllowOverlap:r,padding:i,backgroundColor:a,backgroundPadding:_s(u),backgroundRadius:l,backgroundShape:f,textAnchor:o,textOffset:s,opacity:c,strokeOpacity:h,strokeWidth:d,stroke:p}}generateGlyphLayout(e){const n=this.getFontServiceMapping(),{spacing:r=2,textAnchor:i="center",textOffset:o,backgroundColor:s,backgroundPadding:a=[0,0],backgroundShape:u="rect"}=this.layer.getLayerConfig(),l=this.rawEncodeData;this.glyphInfo=l.map(f=>{const{shape:c="",id:h,size:d=1}=f,p=f.textOffset?f.textOffset:o||[0,0],_=f.textAnchor?f.textAnchor:i||"center",g=fS(c.toString(),n,d,_,"left",r,p,e),A=hS(g,p),T=Ii(s)?dS(A,_s(a),u):void 0;return f.shaping=g,f.glyphQuads=A,f.centroid=cn(f.coordinates),this.glyphInfoMap[h]={shaping:g,glyphQuads:A,backgroundQuad:T,centroid:cn(f.coordinates)},f})}getFontServiceMapping(){const{fontWeight:e="400",fontFamily:n="sans-serif"}=this.layer.getLayerConfig();return this.fontService.getMappingByKey(`${n}_${e}`)}getFontServiceCanvas(){const{fontWeight:e="400",fontFamily:n="sans-serif"}=this.layer.getLayerConfig();return this.fontService.getCanvasByKey(`${n}_${e}`)}filterGlyphs(){const{padding:e=[0,0],backgroundColor:n,backgroundPadding:r=[0,0],textAllowOverlap:i=!1}=this.layer.getLayerConfig();if(i)return;const o=_s(r),s=Ii(n)?o:[0,0];this.glyphInfoMap={},this.currentZoom=this.mapService.getZoom(),this.extent=this.textExtent();const{width:a,height:u}=this.rendererService.getViewportSize(),l=new xd(a,u);this.glyphInfo.filter(c=>{const{shaping:h,id:d=0}=c,p=c.centroid,g=c.size/16,A=this.mapService.lngLatToContainer(p),{box:T}=l.placeCollisionBox({x1:h.left*g-e[0]-s[0],x2:h.right*g+e[0]+s[0],y1:h.top*g-e[1]-s[1],y2:h.bottom*g+e[1]+s[1],anchorPointX:A.x,anchorPointY:A.y});return T&&T.length?(l.insertCollisionBox(T,d),!0):!1}).forEach(c=>{this.glyphInfoMap[c.id]=c})}initGlyph(){const{iconfont:e=!1}=this.layer.getLayerConfig();e?this.initIconFontTex():this.initTextFont(),this.generateGlyphLayout(e)}updateTexture(){const{createTexture2D:e}=this.rendererService,n=this.getFontServiceCanvas();this.textureHeight=n.height,this.texture&&this.texture.destroy(),this.texture=e({data:n,mag:y.LINEAR,min:y.LINEAR,width:n.width,height:n.height}),this.textures=[this.texture]}reBuildModel(){var e=this;return Y(function*(){const{backgroundColor:n}=e.layer.getLayerConfig();e.rawEncodeData=e.layer.getEncodedData(),e.filterGlyphs();const r=yield e.layer.buildLayerModel({moduleName:"pointText",vertexShader:bi,fragmentShader:xi,triangulation:Kc.bind(e),defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1}});if(!Ii(n)){e.layer.models=[r];return}const i=yield e.layer.buildLayerModel({moduleName:"pointText",vertexShader:bi,fragmentShader:xi,triangulation:Gc.bind(e),defines:e.getDefines(),inject:e.getInject(),depth:{enable:!1}});e.layer.models=[i,r]})()}}const pS={fillImage:nS,fill:Cd,radar:uS,image:bd,normal:Id,simplePoint:HT,extrude:Rd,text:Nd,earthFill:GT,earthExtrude:$T};class ea extends sr{constructor(...e){super(...e),m(this,"type","PointLayer"),m(this,"enableShaderEncodeStyles",["stroke","offsets","opacity","rotation","anchor"]),m(this,"enableDataEncodeStyles",["textOffset","textAnchor"]),m(this,"defaultSourceConfig",{data:[],options:{parser:{type:"json",x:"lng",y:"lat"}}})}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel&&e.layerModel.clearModels(),e.layerModel=new pS[n](e),yield e.initLayerModels()})()}rebuildModels(){var e=this;return Y(function*(){yield e.buildModels()})()}style(e){return super.style(e),"allowOverlap"in e&&this.reRender(),this}getModelTypeWillEmptyData(){if(this.shapeOption){const{field:e,values:n}=this.shapeOption,{shape2d:r}=this.getLayerConfig(),i=this.iconService.getIconMap();if(e&&(r==null?void 0:r.indexOf(e))!==-1)return"fill";if(n==="text")return"text";if(n&&n instanceof Array){for(const o of n)if(typeof o=="string"&&i.hasOwnProperty(o))return"image"}}return"normal"}getDefaultConfig(){const e=this.getModelType();return{fillImage:{},normal:{blend:"additive"},radar:{},simplePoint:{},fill:{blend:"normal"},extrude:{},image:{},text:{blend:"normal"},tile:{},tileText:{},earthFill:{},earthExtrude:{}}[e]}getModelType(){const e=this.getEncodedData(),{shape2d:n,shape3d:r,billboard:i=!0}=this.getLayerConfig(),o=this.iconService.getIconMap(),s=e.find(a=>a.hasOwnProperty("shape"));if(s){const a=s.shape;return a==="dot"?"normal":a==="simple"?"simplePoint":a==="radar"?"radar":this.layerType==="fillImage"||i===!1?"fillImage":(n==null?void 0:n.indexOf(a))!==-1?this.mapService.version==="GLOBEL"?"earthFill":"fill":(r==null?void 0:r.indexOf(a))!==-1?this.mapService.version==="GLOBEL"?"earthExtrude":"extrude":o.hasOwnProperty(a)?"image":"text"}else return this.getModelTypeWillEmptyData()}}function _S(t){return ta.apply(this,arguments)}function ta(){return ta=Y(function*(t){if(window.createImageBitmap){const e=yield fetch(t);return yield createImageBitmap(yield e.blob())}else{const e=new window.Image;return new Promise(n=>{e.onload=()=>n(e),e.src=t,e.crossOrigin="Anonymous"})}}),ta.apply(this,arguments)}const vS=`layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

in vec4 v_Color;
#pragma include "scene_uniforms"
#pragma include "picking"
out vec4 outputColor;
void main() {
  // top face
  if (u_topsurface < 1.0) {
    discard;
  }

  outputColor = v_Color;

  outputColor = filterColor(outputColor);
}
`,gS=`layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

in vec4 v_Color;
in vec3 v_uvs;
in vec2 v_texture_data;
out vec4 outputColor;

#pragma include "scene_uniforms"
#pragma include "picking"

void main() {
  float isSide = v_texture_data.x;
  float sidey = v_uvs[2];
  float lightWeight = v_texture_data.y;

  // Tip: 部分机型 GPU 计算精度兼容
  if (isSide < 0.999) {
    // side face
    if (u_sidesurface < 1.0) {
      discard;
    }

    if (u_linearColor == 1.0) {
      // side use linear
      vec4 linearColor = mix(u_targetColor, u_sourceColor, sidey);
      linearColor.rgb *= lightWeight;
      outputColor = linearColor;
    } else {
      // side notuse linear
      outputColor = v_Color;
    }
  } else {
    // top face
    if (u_topsurface < 1.0) {
      discard;
    }
    outputColor = v_Color;
  }

  outputColor = filterColorAlpha(outputColor, lightWeight);
}
`,mS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;
layout(location = ATTRIBUTE_LOCATION_UV) in vec3 a_uvs;

layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

out vec4 v_Color;
out vec3 v_uvs;
out vec2 v_texture_data;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

void main() {
  v_uvs = a_uvs;
  // cal style mapping - 数据纹理映射部分的计算
  vec4 pos = vec4(a_Position.xy, a_Position.z * a_Size, 1.0);
  vec4 project_pos = project_position(pos, a_Position64Low);

  if (u_heightfixed > 0.0) {
    // 判断几何体是否固定高度
    project_pos.z = a_Position.z * a_Size;
    project_pos.z += u_raisingHeight;
    if (
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
    ) {
      float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
      project_pos.z *= mapboxZoomScale;
      project_pos.z += u_raisingHeight * mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));
  float lightWeight = calc_lighting(project_pos);
  v_texture_data = vec2(a_Position.z, lightWeight);

  v_Color = vec4(a_Color.rgb * lightWeight, a_Color.w * opacity);

  setPickingColor(a_PickingColor);
}
`,ES=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;
layout(location = ATTRIBUTE_LOCATION_UV) in vec3 a_uvs;

layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

out vec4 v_Color;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

void main() {
  float isSide = a_Position.z;
  float topU = a_uvs[0];
  float topV = 1.0 - a_uvs[1];
  float sidey = a_uvs[2];

  vec4 pos = vec4(a_Position.xy, a_Position.z * a_Size, 1.0);

  vec4 project_pos = project_position(pos, a_Position64Low);
  float lightWeight = calc_lighting(project_pos);

  if (u_heightfixed > 0.0) {
    // 判断几何体是否固定高度
    project_pos.z = a_Position.z * a_Size;
    project_pos.z += u_raisingHeight;

    if (
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
    ) {
      float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
      project_pos.z *= mapboxZoomScale;
      project_pos.z += u_raisingHeight * mapboxZoomScale;
    }
  }

 gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));

  // Tip: 部分机型 GPU 计算精度兼容
  if (isSide < 0.999) {
    // side face
    // if(u_sidesurface < 1.0) {
    //   discard;
    // }

    if (u_linearColor == 1.0) {
      vec4 linearColor = mix(u_targetColor, u_sourceColor, sidey);
      linearColor.rgb *= lightWeight;
      v_Color = linearColor;
    } else {
      v_Color = a_Color;
    }

  } else {
    v_Color = a_Color;
  }

  v_Color = vec4(v_Color.rgb * lightWeight, v_Color.w * opacity);

  setPickingColor(a_PickingColor);
}
`,yS=`uniform sampler2D u_texture;

layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

in vec4 v_Color;
in vec3 v_uvs;
in vec2 v_texture_data;

#pragma include "scene_uniforms"
#pragma include "picking"

out vec4 outputColor;

void main() {
  float opacity = u_opacity;
  float isSide = v_texture_data.x;
  float lightWeight = v_texture_data.y;
  float topU = v_uvs[0];
  float topV = 1.0 - v_uvs[1];
  float sidey = v_uvs[2];

  outputColor = texture(SAMPLER_2D(u_texture), vec2(topU, topV));
  // Tip: 部分机型 GPU 计算精度兼容
  if (isSide < 0.999) {
    // 是否是边缘
    // side face
    if (u_sidesurface < 1.0) {
      discard;
    }

    if (u_linearColor == 1.0) {
      vec4 linearColor = mix(u_targetColor, u_sourceColor, sidey);
      linearColor.rgb *= lightWeight;
      outputColor = linearColor;
    } else {
      outputColor = v_Color;
    }
  } else {
    // top face
    if (u_topsurface < 1.0) {
      discard;
    }
  }

  outputColor.a *= opacity;
  outputColor = filterColor(outputColor);
}
`,AS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;
layout(location = ATTRIBUTE_LOCATION_UV) in vec3 a_uvs;

layout(std140) uniform commonUniforms {
  vec4 u_sourceColor;
  vec4 u_targetColor;
  float u_linearColor;
  float u_topsurface;
  float u_sidesurface;
  float u_heightfixed; // 默认不固定
  float u_raisingHeight;
};

out vec4 v_Color;
out vec3 v_uvs;
out vec2 v_texture_data;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

void main() {
  vec4 pos = vec4(a_Position.xy, a_Position.z * a_Size, 1.0);
  vec4 project_pos = project_position(pos, a_Position64Low);
  float lightWeight = calc_lighting(project_pos);
  v_uvs = a_uvs;
  v_Color = a_Color;
  v_Color.a *= opacity;

  v_texture_data = vec2(a_Position.z, lightWeight);

  if (u_heightfixed > 0.0) {
    // 判断几何体是否固定高度
    project_pos.z = a_Position.z * a_Size;
    project_pos.z += u_raisingHeight;

    if (
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
    ) {
      float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
      project_pos.z *= mapboxZoomScale;
      project_pos.z += u_raisingHeight * mapboxZoomScale;
    }
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));

  setPickingColor(a_PickingColor);
}
`;class TS extends xe{constructor(...e){super(...e),m(this,"texture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,NORMAL:10,UV:11})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{mapTexture:e,heightfixed:n=!1,raisingHeight:r=0,topsurface:i=!0,sidesurface:o=!0,sourceColor:s,targetColor:a}=this.layer.getLayerConfig();let u=0,l=[1,1,1,1],f=[1,1,1,1];s&&a&&(l=Ce(s),f=Ce(a),u=1);const c={u_sourceColor:l,u_targetColor:f,u_linearColor:u,u_topsurface:Number(i),u_sidesurface:Number(o),u_heightfixed:Number(n),u_raisingHeight:Number(r)};return e&&this.texture&&(c.u_texture=this.texture,this.textures=[this.texture]),this.getUniformsBufferInfo(c)}initModels(){var e=this;return Y(function*(){return yield e.loadTexture(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{frag:n,vert:r,type:i}=e.getShaders();return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:i,vertexShader:r,fragmentShader:n,depth:{enable:!0},defines:e.getDefines(),inject:e.getInject(),triangulation:Ad})]})()}getShaders(){const{pickLight:e,mapTexture:n}=this.layer.getLayerConfig();return n?{frag:yS,vert:AS,type:"polygonExtrudeTexture"}:e?{frag:gS,vert:mS,type:"polygonExtrudePickLight"}:{frag:vS,vert:ES,type:"polygonExtrude"}}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy(),this.textures=[]}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uvs",type:re.Attribute,descriptor:{name:"a_uvs",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r)=>{const i=this.layer.getOriginalExtent(),o=this.layer.getRelativeOrigin(),s=i[0]!==0||i[2]!==0;let a,u,l,f,c,h;s&&o?(a=r[0]+o[0],u=r[1]+o[1],[l,f,c,h]=i):(a=r[0],u=r[1],[l,f,c,h]=this.layer.getSource().extent);const d=c-l,p=h-f;return[(a-l)/d,(u-f)/p,r[4]]}}}),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=10}=e;return Array.isArray(n)?[n[0]]:[n]}}})}loadTexture(){var e=this;return Y(function*(){const{mapTexture:n}=e.layer.getLayerConfig(),{createTexture2D:r}=e.rendererService;if(e.texture=r({height:1,width:1}),n){const i=yield _S(n);e.texture=r({data:i,width:i.width,height:i.height,wrapS:y.CLAMP_TO_EDGE,wrapT:y.CLAMP_TO_EDGE,min:y.LINEAR,mag:y.LINEAR})}})()}}const SS=`in vec4 v_Color;
#pragma include "scene_uniforms"
#pragma include "picking"
out vec4 outputColor;
void main() {
  outputColor = v_Color;
  outputColor = filterColor(outputColor);
}
`,RS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_SIZE) in float a_Size;
layout(location = ATTRIBUTE_LOCATION_NORMAL) in vec3 a_Normal;

out vec4 v_Color;

#pragma include "projection"
#pragma include "light"
#pragma include "picking"

void main() {
  vec4 pos = vec4(a_Position.xy, a_Position.z * a_Size + (1.0 - a_Position.z) * extrusionBase, 1.0);

  vec4 project_pos = project_position(pos, a_Position64Low);
  float lightWeight = calc_lighting(project_pos);
  v_Color = a_Color;
  v_Color = vec4(v_Color.rgb * lightWeight, v_Color.w * opacity);

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));

  setPickingColor(a_PickingColor);
}
`;class CS extends xe{constructor(...e){super(...e),m(this,"texture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,SIZE:9,NORMAL:10,EXTRUSION_BASE:11})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const e={};return this.getUniformsBufferInfo(e)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{frag:n,vert:r,type:i}=e.getShaders();return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:i,vertexShader:r,fragmentShader:n,defines:e.getDefines(),inject:e.getInject(),triangulation:Ad,depth:{enable:!0}})]})()}getShaders(){return{frag:SS,vert:RS,type:"polygonExtrude"}}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"normal",type:re.Attribute,descriptor:{name:"a_Normal",shaderLocation:this.attributeLocation.NORMAL,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(e,n,r,i,o)=>o}}),this.styleAttributeService.registerStyleAttribute({name:"size",type:re.Attribute,descriptor:{name:"a_Size",shaderLocation:this.attributeLocation.SIZE,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{size:n=10}=e;return Array.isArray(n)?[n[0]]:[n]}}}),this.styleAttributeService.registerStyleAttribute({name:"extrusionBase",type:re.Attribute,descriptor:{name:"a_ExtrusionBase",shaderLocation:this.attributeLocation.EXTRUSION_BASE,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:1,update:e=>{const{extrusionBase:n=0}=e;return[n]}}})}}const xS=`in vec4 v_color;
#pragma include "scene_uniforms"
#pragma include "picking"
out vec4 outputColor;
void main() {
  outputColor = v_color;
  outputColor = filterColor(outputColor);
}
`,bS=`layout(std140) uniform commonUniforms {
  float u_raisingHeight;
  float u_opacitylinear;
  float u_dir;
};

in vec4 v_color;
in vec3 v_linear;
in vec2 v_pos;
out vec4 outputColor;
#pragma include "scene_uniforms"
#pragma include "picking"

void main() {
  outputColor = v_color;
  if (u_opacitylinear > 0.0) {
    outputColor.a *=
      u_dir == 1.0
        ? 1.0 - length(v_pos - v_linear.xy) / v_linear.z
        : length(v_pos - v_linear.xy) / v_linear.z;
  }
  outputColor = filterColor(outputColor);
}
`,IS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_LINEAR) in vec3 a_linear;

layout(std140) uniform commonUniforms {
  float u_raisingHeight;
  float u_opacitylinear;
  float u_dir;
};

out vec4 v_color;
out vec3 v_linear;
out vec2 v_pos;

#pragma include "projection"
#pragma include "picking"

void main() {
  if (u_opacitylinear > 0.0) {
    v_linear = a_linear;
    v_pos = a_Position.xy;
  }
  v_color = vec4(a_Color.xyz, a_Color.w * opacity);
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  project_pos.z += u_raisingHeight;

  if (u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT || u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET) {
    float mapboxZoomScale = 4.0/pow(2.0, 21.0 - u_Zoom);
    project_pos.z *= mapboxZoomScale;
    project_pos.z += u_raisingHeight * mapboxZoomScale;
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));
  setPickingColor(a_PickingColor);
}
`,OS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;

layout(std140) uniform commonUniforms {
  float u_raisingHeight;
};

out vec4 v_color;

#pragma include "projection"
#pragma include "picking"

void main() {
  // cal style mapping - 数据纹理映射部分的计算

  v_color = vec4(a_Color.xyz, a_Color.w * opacity);
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);

  project_pos.z += u_raisingHeight;

  if (
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
    u_CoordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSET
  ) {
    float mapboxZoomScale = 4.0 / pow(2.0, 21.0 - u_Zoom);
    project_pos.z *= mapboxZoomScale;
    project_pos.z += u_raisingHeight * mapboxZoomScale;
  }

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));

  setPickingColor(a_PickingColor);
}

`;class MS extends xe{get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,LINEAR:9})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{raisingHeight:e=0,opacityLinear:n={enable:!1,dir:"in"}}=this.layer.getLayerConfig(),r={u_raisingHeight:Number(e),u_opacitylinear:Number(n.enable),u_dir:n.dir==="in"?1:0};return this.getUniformsBufferInfo(r)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){const{frag:n,vert:r,triangulation:i,type:o}=e.getModelParams();return e.initUniformsBuffer(),e.layer.triangulation=i,[yield e.layer.buildLayerModel({moduleName:o,vertexShader:r,fragmentShader:n,defines:e.getDefines(),inject:e.getInject(),triangulation:i,primitive:y.TRIANGLES,depth:{enable:!1}})]})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute();const{opacityLinear:e={enable:!1,dir:"in"}}=this.layer.getLayerConfig();e.enable&&this.styleAttributeService.registerStyleAttribute({name:"linear",type:re.Attribute,descriptor:{name:"a_linear",shaderLocation:this.attributeLocation.LINEAR,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:3,update:(n,r,i)=>[i[3],i[4],i[5]]}})}getModelParams(){const{opacityLinear:e={enable:!1}}=this.layer.getLayerConfig();return e.enable?{frag:bS,vert:IS,type:"polygonLinear",triangulation:QA}:{frag:xS,vert:OS,type:"polygonFill",triangulation:oi}}}const PS=`layout(std140) uniform commonUniforms {
  vec4 u_watercolor;
  vec4 u_watercolor2;
  float u_time;
};

in vec2 v_uv;
in float v_opacity;
out vec4 outputColor;

float coast2water_fadedepth = 0.1;
float large_waveheight = 0.75; // change to adjust the "heavy" waves
float large_wavesize = 3.4; // factor to adjust the large wave size
float small_waveheight = 0.6; // change to adjust the small random waves
float small_wavesize = 0.5; // factor to ajust the small wave size
float water_softlight_fact = 15.0; // range [1..200] (should be << smaller than glossy-fact)
float water_glossylight_fact = 120.0; // range [1..200]
float particle_amount = 70.0;

vec3 water_specularcolor = vec3(1.3, 1.3, 0.9); // specular Color (RGB) of the water-highlights
#define light (vec3(-0.0, sin(u_time * 0.5) * 0.5 + 0.35, 2.8)) // position of the sun

uniform sampler2D u_texture1;
uniform sampler2D u_texture2;
uniform sampler2D u_texture3;

float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

// 2d noise function
float noise1(vec2 x) {
  vec2 p = floor(x);
  vec2 f = smoothstep(0.0, 1.0, fract(x));
  float n = p.x + p.y * 57.0;
  return mix(mix(hash(n + 0.0), hash(n + 1.0), f.x), mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y);
}

float noise(vec2 p) {
  return texture(SAMPLER_2D(u_texture2), p * vec2(1.0 / 256.0)).x;
}

vec4 highness(vec2 p) {
  vec4 t = texture(SAMPLER_2D(u_texture1), fract(p));
  float clipped =
    -2.0 -
    smoothstep(3.0, 10.0, t.a) * 6.9 -
    smoothstep(10.0, 100.0, t.a) * 89.9 -
    smoothstep(0.0, 10000.0, t.a) * 10000.0;
  return clamp(t, 0.0, 3.0) + clamp(t / 3.0 - 1.0, 0.0, 1.0) + clamp(t / 16.0 - 1.0, 0.0, 1.0);
}

float height_map(vec2 p) {
  vec4 height = highness(p);
  /*
    height = -0.5+
        0.5*smoothstep(-100.,0.,-height)+
        2.75*smoothstep(0.,2.,height)+
        1.75*smoothstep(2.,4.,height)+
        2.75*smoothstep(4.,16.,height)+
        1.5*smoothstep(16.,1000.,height);
    */

  mat2 m = mat2(0.9563 * 1.4, -0.2924 * 1.4, 0.2924 * 1.4, 0.9563 * 1.4);
  //p = p*6.;
  float f = 0.6 * noise1(p);
  p = m * p * 1.1 * 6.0;
  f += 0.25 * noise(p);
  p = m * p * 1.32;
  f += 0.1666 * noise(p);
  p = m * p * 1.11;
  f += 0.0834 * noise(p);
  p = m * p * 1.12;
  f += 0.0634 * noise(p);
  p = m * p * 1.13;
  f += 0.0444 * noise(p);
  p = m * p * 1.14;
  f += 0.0274 * noise(p);
  p = m * p * 1.15;
  f += 0.0134 * noise(p);
  p = m * p * 1.16;
  f += 0.0104 * noise(p);
  p = m * p * 1.17;
  f += 0.0084 * noise(p);
  f = 0.25 * f + dot(height, vec4(-0.03125, -0.125, 0.25, 0.25)) * 0.5;
  const float FLAT_LEVEL = 0.92525;
  //f = f*0.25+height*0.75;
  if (f < FLAT_LEVEL) f = f;
  else f = pow((f - FLAT_LEVEL) / (1.0 - FLAT_LEVEL), 2.0) * (1.0 - FLAT_LEVEL) * 2.0 + FLAT_LEVEL; // makes a smooth coast-increase
  return clamp(f, 0.0, 10.0);
}

vec3 plasma_quintic(float x) {
  x = clamp(x, 0.0, 1.0);
  vec4 x1 = vec4(1.0, x, x * x, x * x * x); // 1 x x2 x3
  vec4 x2 = x1 * x1.w * x; // x4 x5 x6 x7
  return vec3(
    dot(x1.xyzw, vec4(+0.063861086, +1.992659096, -1.023901152, -0.490832805)) +
      dot(x2.xy, vec2(+1.308442123, -0.914547012)),
    dot(x1.xyzw, vec4(+0.04971859, -0.791144343, +2.892305078, +0.811726816)) +
      dot(x2.xy, vec2(-4.686502417, +2.717794514)),
    dot(x1.xyzw, vec4(+0.513275779, +1.58025506, -5.164414457, +4.559573646)) +
      dot(x2.xy, vec2(-1.916810682, +0.570638854))
  );
}

vec4 color(vec2 p) {
  vec4 c1 = vec4(1.7, 1.6, 0.9, 1);
  vec4 c2 = vec4(0.2, 0.94, 0.1, 1);
  vec4 c3 = vec4(0.3, 0.2, 0.0, 1);
  vec4 c4 = vec4(0.99, 0.99, 1.6, 1);
  vec4 v = highness(p);
  float los = smoothstep(0.1, 1.1, v.b);
  float his = smoothstep(3.5, 6.5, v.b);
  float ces = smoothstep(1.0, 5.0, v.a);
  vec4 lo = mix(c1, c2, los);
  vec4 hi = mix(c3, c4, his);
  vec4 ce = mix(lo, hi, ces);

  return vec4(plasma_quintic(ces), 1).ragb;
}

vec3 terrain_map(vec2 p) {
  return color(p).rgb * 0.75 +
  0.25 * vec3(0.7, 0.55, 0.4) +
  texture(SAMPLER_2D(u_texture3), fract(p * 5.0)).rgb * 0.5; // test-terrain is simply 'sandstone'
}

const mat2 m = mat2(
   0.72, -1.6 ,
   1.6 ,  0.72
);

float water_map(vec2 p, float height) {
  vec2 p2 = p * large_wavesize;
  vec2 shift1 = 0.001 * vec2(u_time * 160.0 * 2.0, u_time * 120.0 * 2.0);
  vec2 shift2 = 0.001 * vec2(u_time * 190.0 * 2.0, -u_time * 130.0 * 2.0);

  // coarse crossing 'ocean' waves...
  float f = 0.6 * noise(p);
  f += 0.25 * noise(p * m);
  f += 0.1666 * noise(p * m * m);
  float wave =
    sin(p2.x * 0.622 + p2.y * 0.622 + shift2.x * 4.269) * large_waveheight * f * height * height;

  p *= small_wavesize;
  f = 0.0;
  float amp = 1.0,
    s = 0.5;
  for (int i = 0; i < 9; i++) {
    p = m * p * 0.947;
    f -= amp * abs(sin((noise(p + shift1 * s) - 0.5) * 2.0));
    amp = amp * 0.59;
    s *= -1.329;
  }

  return wave + f * small_waveheight;
}

float nautic(vec2 p) {
  p *= 18.0;
  float f = 0.0;
  float amp = 1.0,
    s = 0.5;
  for (int i = 0; i < 3; i++) {
    p = m * p * 1.2;
    f += amp * abs(smoothstep(0.0, 1.0, noise(p + u_time * s)) - 0.5);
    amp = amp * 0.5;
    s *= -1.227;
  }
  return pow(1.0 - f, 5.0);
}

float particles(vec2 p) {
  p *= 200.0;
  float f = 0.0;
  float amp = 1.0,
    s = 1.5;
  for (int i = 0; i < 3; i++) {
    p = m * p * 1.2;
    f += amp * noise(p + u_time * s);
    amp = amp * 0.5;
    s *= -1.227;
  }
  return pow(f * 0.35, 7.0) * particle_amount;
}

float test_shadow(vec2 xy, float height) {
  vec3 r0 = vec3(xy, height);
  vec3 rd = normalize(light - r0);

  float hit = 1.0;
  float t = 0.001;
  for (int j = 1; j < 25; j++) {
    vec3 p = r0 + t * rd;
    float h = height_map(p.xy);
    float height_diff = p.z - h;
    if (height_diff < 0.0) {
      return 0.0;
    }
    t += 0.01 + height_diff * 0.02;
    hit = min(hit, 2.0 * height_diff / t); // soft shaddow
  }
  return hit;
}

vec3 CalcTerrain(vec2 uv, float height) {
  vec3 col = terrain_map(uv);
  vec2 iResolution = vec2(512.0);
  float h1 = height_map(uv - vec2(0.0, 0.5) / iResolution.xy);
  float h2 = height_map(uv + vec2(0.0, 0.5) / iResolution.xy);
  float h3 = height_map(uv - vec2(0.5, 0.0) / iResolution.xy);
  float h4 = height_map(uv + vec2(0.5, 0.0) / iResolution.xy);
  vec3 norm = normalize(vec3(h3 - h4, h1 - h2, 1.0));
  vec3 r0 = vec3(uv, height);
  vec3 rd = normalize(light - r0);
  float grad = dot(norm, rd);
  col *= grad + pow(grad, 8.0);
  float terrainshade = test_shadow(uv, height);
  col = mix(col * 0.25, col, terrainshade);
  return col;
}

void main() {
  vec3 watercolor = u_watercolor.rgb;
  vec3 watercolor2 = u_watercolor2.rgb;
  vec2 uv = v_uv;
  float WATER_LEVEL = 0.84; // Water level (range: 0.0 - 2.0)
  float deepwater_fadedepth = 0.4 + coast2water_fadedepth;
  float height = height_map(uv);
  vec3 col;

  float waveheight = clamp(WATER_LEVEL * 3.0 - 1.5, 0.0, 1.0);
  float level = WATER_LEVEL + 0.2 * water_map(uv * 15.0 + vec2(u_time * 0.1), waveheight);
  if (height > level) {
    col = CalcTerrain(uv, height);
  }
  if (height <= level) {
    vec2 dif = vec2(0.0, 0.01);
    vec2 pos = uv * 15.0 + vec2(u_time * 0.01);
    float h1 = water_map(pos - dif, waveheight);
    float h2 = water_map(pos + dif, waveheight);
    float h3 = water_map(pos - dif.yx, waveheight);
    float h4 = water_map(pos + dif.yx, waveheight);
    vec3 normwater = normalize(vec3(h3 - h4, h1 - h2, 0.125)); // norm-vector of the 'bumpy' water-plane
    uv += normwater.xy * 0.002 * (level - height);

    col = CalcTerrain(uv, height);

    float coastfade = clamp((level - height) / coast2water_fadedepth, 0.0, 1.0);
    float coastfade2 = clamp((level - height) / deepwater_fadedepth, 0.0, 1.0);
    float intensity = col.r * 0.2126 + col.g * 0.7152 + col.b * 0.0722;
    watercolor = mix(watercolor * intensity, watercolor2, smoothstep(0.0, 1.0, coastfade2));

    vec3 r0 = vec3(uv, WATER_LEVEL);
    vec3 rd = normalize(light - r0); // ray-direction to the light from water-position
    float grad = dot(normwater, rd); // dot-product of norm-vector and light-direction
    float specular = pow(grad, water_softlight_fact); // used for soft highlights
    float specular2 = pow(grad, water_glossylight_fact); // used for glossy highlights
    float gradpos = dot(vec3(0.0, 0.0, 1.0), rd);
    float specular1 = smoothstep(0.0, 1.0, pow(gradpos, 5.0)); // used for diffusity (some darker corona around light's specular reflections...)
    float watershade = test_shadow(uv, level);
    watercolor *= 2.2 + watershade;
    watercolor += (0.2 + 0.8 * watershade) * ((grad - 1.0) * 0.5 + specular) * 0.25;
    watercolor /= 1.0 + specular1 * 1.25;
    watercolor += watershade * specular2 * water_specularcolor;
    watercolor +=
      watershade *
      coastfade *
      (1.0 - coastfade2) *
      (vec3(0.5, 0.6, 0.7) * nautic(uv) + vec3(1.0, 1.0, 1.0) * particles(uv));

    col = mix(col, watercolor, coastfade);
  }

  outputColor = vec4(col, v_opacity);
}
`,NS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_uv;

layout(std140) uniform commonUniforms {
  vec4 u_watercolor;
  vec4 u_watercolor2;
  float u_time;
};

out vec2 v_uv;
out float v_opacity;

#pragma include "projection"

void main() {
  v_uv = a_uv;
  v_opacity = opacity;
  vec4 project_pos = project_position(vec4(a_Position, 1.0));
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));
}

`;class FS extends xe{constructor(...e){super(...e),m(this,"texture1",void 0),m(this,"texture2",void 0),m(this,"texture3",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{watercolor:e="#6D99A8",watercolor2:n="#0F121C"}=this.layer.getLayerConfig(),r={u_watercolor:Ce(e),u_watercolor2:Ce(n),u_time:this.layer.getLayerAnimateTime(),u_texture1:this.texture1,u_texture2:this.texture2,u_texture3:this.texture3};return this.textures=[this.texture1,this.texture2,this.texture3],this.getUniformsBufferInfo(r)}getAnimateUniforms(){return{u_time:this.layer.getLayerAnimateTime()}}initModels(){var e=this;return Y(function*(){return e.loadTexture(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"polygonOcean",vertexShader:NS,fragmentShader:PS,defines:e.getDefines(),inject:e.getInject(),triangulation:oi,primitive:y.TRIANGLES,depth:{enable:!1}})]})()}clearModels(){var e,n,r;(e=this.texture1)===null||e===void 0||e.destroy(),(n=this.texture2)===null||n===void 0||n.destroy(),(r=this.texture3)===null||r===void 0||r.destroy()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"oceanUv",type:re.Attribute,descriptor:{name:"a_uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>{const i=this.layer.getOriginalExtent(),o=this.layer.getRelativeOrigin(),s=i[0]!==0||i[2]!==0;let a,u,l,f,c,h;s&&o?(a=r[0]+o[0],u=r[1]+o[1],[l,f,c,h]=i):(a=r[0],u=r[1],[l,f,c,h]=this.layer.getSource().extent);const d=c-l,p=h-f;return[(a-l)/d,(u-f)/p]}}})}loadTexture(){const{createTexture2D:e}=this.rendererService,n={height:0,width:0};this.texture1=e(n),this.texture2=e(n),this.texture3=e(n),r(o=>{this.texture1=i(o[0]),this.texture2=i(o[1]),this.texture3=i(o[2]),this.layerService.reRender()});function r(o){let s=0;const a=[];["https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*EojwT4VzSiYAAAAAAAAAAAAAARQnAQ","https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*MJ22QbpuCzIAAAAAAAAAAAAAARQnAQ","https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*-z2HSIVDsHIAAAAAAAAAAAAAARQnAQ"].map(l=>{const f=new Image;f.crossOrigin="",f.src=l,a.push(f),f.onload=()=>{s++,s===3&&o(a)}})}function i(o){return e({data:o,width:o.width,height:o.height,wrapS:y.MIRRORED_REPEAT,wrapT:y.MIRRORED_REPEAT,min:y.LINEAR,mag:y.LINEAR})}}}const BS=`uniform sampler2D u_texture;
layout(std140) uniform commonUniforms {
  float u_speed;
  float u_time;
};

out vec4 outputColor;

in vec4 v_Color;
in vec2 v_uv;

float rand(vec2 n) {
  return 0.5 + 0.5 * fract(sin(dot(n.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

float water(vec3 p) {
  float t = u_time * u_speed;
  p.z += t * 2.0;
  p.x += t * 2.0;
  vec3 c1 = texture(SAMPLER_2D(u_texture), p.xz / 30.0).xyz;
  p.z += t * 3.0;
  p.x += t * 0.52;
  vec3 c2 = texture(SAMPLER_2D(u_texture), p.xz / 30.0).xyz;
  p.z += t * 4.0;
  p.x += t * 0.8;
  vec3 c3 = texture(SAMPLER_2D(u_texture), p.xz / 30.0).xyz;
  c1 += c2 - c3;
  float z = (c1.x + c1.y + c1.z) / 3.0;
  return p.y + z / 4.0;
}

float map(vec3 p) {
  float d = 100.0;
  d = water(p);
  return d;
}

float intersect(vec3 ro, vec3 rd) {
  float d = 0.0;
  for (int i = 0; i <= 100; i++) {
    float h = map(ro + rd * d);
    if (h < 0.1) return d;
    d += h;
  }
  return 0.0;
}

vec3 norm(vec3 p) {
  float eps = 0.1;
  return normalize(
    vec3(
      map(p + vec3(eps, 0, 0)) - map(p + vec3(-eps, 0, 0)),
      map(p + vec3(0, eps, 0)) - map(p + vec3(0, -eps, 0)),
      map(p + vec3(0, 0, eps)) - map(p + vec3(0, 0, -eps))
    )
  );
}

float calSpc() {
  vec3 l1 = normalize(vec3(1, 1, 1));
  vec3 ro = vec3(-3, 20, -8);
  vec3 rc = vec3(0, 0, 0);
  vec3 ww = normalize(rc - ro);
  vec3 uu = normalize(cross(vec3(0, 1, 0), ww));
  vec3 vv = normalize(cross(rc - ro, uu));
  vec3 rd = normalize(uu * v_uv.x + vv * v_uv.y + ww);
  float d = intersect(ro, rd);
  vec3 p = ro + rd * d;
  vec3 n = norm(p);
  float spc = pow(max(0.0, dot(reflect(l1, n), rd)), 30.0);
  return spc;
}

void main() {
  outputColor = v_Color;
  float spc = calSpc();
  outputColor += spc * 0.4;
}
`,DS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_COLOR) in vec4 a_Color;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_uv;

layout(std140) uniform commonUniforms {
  float u_speed;
  float u_time;
};
out vec4 v_Color;
out vec2 v_uv;

#pragma include "projection"

void main() {
  v_uv = a_uv;
  v_Color = a_Color;
  v_Color.a *= opacity;
  vec4 project_pos = project_position(vec4(a_Position, 1.0));

  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));
}

`;class LS extends xe{constructor(...e){super(...e),m(this,"texture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{speed:e=.5}=this.layer.getLayerConfig(),n={u_speed:e,u_time:this.layer.getLayerAnimateTime(),u_texture:this.texture};return this.textures=[this.texture],this.getUniformsBufferInfo(n)}getAnimateUniforms(){return{u_time:this.layer.getLayerAnimateTime()}}initModels(){var e=this;return Y(function*(){return e.loadTexture(),e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"polygonWater",vertexShader:DS,fragmentShader:BS,triangulation:oi,defines:e.getDefines(),inject:e.getInject(),primitive:y.TRIANGLES,depth:{enable:!1},pickingEnabled:!1,diagnosticDerivativeUniformityEnabled:!1})]})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy()}registerBuiltinAttributes(){this.styleAttributeService.registerStyleAttribute({name:"waterUv",type:re.Attribute,descriptor:{name:"a_uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.STATIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>{const i=this.layer.getOriginalExtent(),o=this.layer.getRelativeOrigin(),s=i[0]!==0||i[2]!==0;let a,u,l,f,c,h;s&&o?(a=r[0]+o[0],u=r[1]+o[1],[l,f,c,h]=i):(a=r[0],u=r[1],[l,f,c,h]=this.layer.getSource().extent);const d=c-l,p=h-f;return[(a-l)/d,(u-f)/p]}}})}loadTexture(){const{waterTexture:e}=this.layer.getLayerConfig(),{createTexture2D:n}=this.rendererService;this.texture=n({height:1,width:1});const r=new Image;r.crossOrigin="",e?(console.warn("L7 recommend：https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*EojwT4VzSiYAAAAAAAAAAAAAARQnAQ"),r.src=e):r.src="https://gw.alipayobjects.com/mdn/rms_816329/afts/img/A*EojwT4VzSiYAAAAAAAAAAAAAARQnAQ",r.onload=()=>{this.texture=n({data:r,width:r.width,height:r.height,wrapS:y.MIRRORED_REPEAT,wrapT:y.MIRRORED_REPEAT,min:y.LINEAR,mag:y.LINEAR}),this.layerService.reRender()}}}const wS={fill:MS,line:Td,extrude:TS,text:Nd,point_fill:Cd,point_image:bd,point_normal:Id,point_extrude:Rd,water:LS,ocean:FS,extrusion:CS};class Fd extends sr{constructor(...e){super(...e),m(this,"type","PolygonLayer"),m(this,"enableShaderEncodeStyles",["opacity","extrusionBase","rotation","offsets","stroke"])}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel=new wS[n](e),yield e.initLayerModels()})()}getModelType(){var e;const n=(e=this.shapeOption)===null||e===void 0?void 0:e.field;return n==="fill"||!n?"fill":n==="extrude"?"extrude":n==="extrusion"?"extrusion":n==="water"?"water":n==="ocean"?"ocean":n==="line"?"line":this.getPointModelType()}getPointModelType(){const e=this.getEncodedData(),{shape2d:n,shape3d:r}=this.getLayerConfig(),i=this.iconService.getIconMap(),o=e.find(s=>s.hasOwnProperty("shape"));if(o){const s=o.shape;return s==="dot"?"point_normal":(n==null?void 0:n.indexOf(s))!==-1?"point_fill":(r==null?void 0:r.indexOf(s))!==-1?"point_extrude":i.hasOwnProperty(s)?"point_image":"text"}else return"fill"}}const US=`layout(std140) uniform commonUniforms {
  vec2 u_domain;
  float u_opacity;
  float u_noDataValue;
  float u_clampLow;
  float u_clampHigh;
};

uniform sampler2D u_rasterTexture;
uniform sampler2D u_colorTexture;

in vec2 v_texCoord;

bool isnan_emu(float x) {
  return x > 0.0 || x < 0.0
    ? x != x
    : x != 0.0;
}

out vec4 outputColor;

void main() {
  // Can use any component here since u_rasterTexture is under luminance format.
  float value = texture(SAMPLER_2D(u_rasterTexture), vec2(v_texCoord.x, v_texCoord.y)).r;
  if (value == u_noDataValue || isnan_emu(value)) {
    discard;
  } else if (u_clampLow < 0.5 && value < u_domain[0] || u_clampHigh < 0.5 && value > u_domain[1]) {
    discard;
  } else {
    float normalisedValue = (value - u_domain[0]) / (u_domain[1] - u_domain[0]);
    vec4 color = texture(SAMPLER_2D(u_colorTexture), vec2(normalisedValue, 0));

    outputColor = color;
    outputColor.a = outputColor.a * u_opacity;
    if (outputColor.a < 0.01) discard;
  }
}
`,kS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniforms {
  vec2 u_domain;
  float u_opacity;
  float u_noDataValue;
  float u_clampLow;
  float u_clampHigh;
};

out vec2 v_texCoord;

#pragma include "projection"

void main() {
  v_texCoord = a_Uv;
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, 0.0, 1.0));
}
`;let qc=class extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"colorTexture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{opacity:e=1,clampLow:n=!0,clampHigh:r=!0,noDataValue:i=-9999999,domain:o,rampColors:s}=this.layer.getLayerConfig(),a=o||Sa(s);this.colorTexture=this.layer.textureService.getColorTexture(s,a);const u={u_domain:a,u_opacity:e||1,u_noDataValue:i,u_clampLow:n?1:0,u_clampHigh:(typeof r<"u"?r:n)?1:0,u_rasterTexture:this.texture,u_colorTexture:this.colorTexture};return this.textures=[this.texture,this.colorTexture],this.getUniformsBufferInfo(u)}getRasterData(e){return Y(function*(){if(Array.isArray(e.data))return{data:e.data,width:e.width,height:e.height};{const{rasterData:n,width:r,height:i}=yield e.data;return{data:Array.from(n),width:r,height:i}}})()}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){e.initUniformsBuffer();const n=e.layer.getSource(),{createTexture2D:r,queryVerdorInfo:i}=e.rendererService,o=n.data.dataArray[0],{data:s,width:a,height:u}=yield e.getRasterData(o);return e.texture=r({data:new Float32Array(s),width:a,height:u,format:i()==="WebGL1"?y.LUMINANCE:y.RED,type:y.FLOAT,alignment:1}),[yield e.layer.buildLayerModel({moduleName:"rasterImageData",vertexShader:kS,fragmentShader:US,defines:e.getDefines(),triangulation:Po,primitive:y.TRIANGLES,depth:{enable:!1},pickingEnabled:!1})]})()}clearModels(){var e,n;(e=this.texture)===null||e===void 0||e.destroy(),(n=this.colorTexture)===null||n===void 0||n.destroy()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{shaderLocation:this.attributeLocation.UV,name:"a_Uv",buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[3],r[4]]}})}};const zS=["data"],VS=["rasterData"],HS=`uniform sampler2D u_texture;
layout(std140) uniform commonUniforms {
  vec2 u_rminmax;
  vec2 u_gminmax;
  vec2 u_bminmax;
  float u_opacity;
  float u_noDataValue;
};

in vec2 v_texCoord;

out vec4 outputColor;

void main() {
  vec3 rgb = texture(SAMPLER_2D(u_texture), vec2(v_texCoord.x, v_texCoord.y)).rgb;

  if (rgb == vec3(u_noDataValue)) {
    outputColor = vec4(0.0, 0, 0, 0.0);
  } else {
    outputColor = vec4(
      rgb.r / (u_rminmax.y - u_rminmax.x),
      rgb.g / (u_gminmax.y - u_gminmax.x),
      rgb.b / (u_bminmax.y - u_bminmax.x),
      u_opacity
    );
  }

  if (outputColor.a < 0.01) discard;

}
`,XS=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_POSITION_64LOW) in vec2 a_Position64Low;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniforms {
  vec2 u_rminmax;
  vec2 u_gminmax;
  vec2 u_bminmax;
  float u_opacity;
  float u_noDataValue;
};

out vec2 v_texCoord;

#pragma include "projection"

void main() {
  v_texCoord = a_Uv;
  vec4 project_pos = project_position(vec4(a_Position, 1.0), a_Position64Low);
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, 0.0, 1.0));
}
`;class WS extends xe{constructor(...e){super(...e),m(this,"texture",void 0),m(this,"dataOption",{})}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{opacity:e=1,noDataValue:n=0}=this.layer.getLayerConfig(),{rMinMax:r=[0,255],gMinMax:i=[0,255],bMinMax:o=[0,255]}=this.dataOption,s={u_rminmax:r,u_gminmax:i,u_bminmax:o,u_opacity:e||1,u_noDataValue:n,u_texture:this.texture};return this.textures=[this.texture],this.getUniformsBufferInfo(s)}getRasterData(e){var n=this;return Y(function*(){if(Array.isArray(e.data)){const{data:s}=e,a=Ut(e,zS);return n.dataOption=a,W({data:s},a)}const r=yield e.data,{rasterData:i}=r,o=Ut(r,VS);return n.dataOption=o,Array.isArray(i)?W({data:i},o):W({data:Array.from(i)},o)})()}initModels(){var e=this;return Y(function*(){e.initUniformsBuffer();const n=e.layer.getSource(),{createTexture2D:r}=e.rendererService,i=n.data.dataArray[0],{data:o,width:s,height:a}=yield e.getRasterData(i);return e.texture=r({data:new Float32Array(o),width:s,height:a,format:y.RGB,type:y.FLOAT}),[yield e.layer.buildLayerModel({moduleName:"rasterImageDataRGBA",vertexShader:XS,fragmentShader:HS,defines:e.getDefines(),triangulation:Po,primitive:y.TRIANGLES,depth:{enable:!1},pickingEnabled:!1})]})()}buildModels(){var e=this;return Y(function*(){return e.initModels()})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_Uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[3],r[4]]}})}}const jS=`uniform sampler2D u_texture;
uniform sampler2D u_colorTexture;

layout(std140) uniform commonUniforms {
  vec4 u_unpack;
  vec2 u_domain;
  float u_opacity;
  float u_noDataValue;
  float u_clampLow;
  float u_clampHigh;
};

in vec2 v_texCoord;
out vec4 outputColor;

float getElevation(vec2 coord, float bias) {
  // Convert encoded elevation value to meters
  vec4 data = texture(SAMPLER_2D(u_texture), coord, bias) * 255.0;
  data.a = -1.0;
  return dot(data, u_unpack);
}

vec4 getColor(float value) {
  float normalisedValue = (value - u_domain[0]) / (u_domain[1] - u_domain[0]);
  vec2 coord = vec2(normalisedValue, 0);
  return texture(SAMPLER_2D(u_colorTexture), coord);
}

void main() {
  float value = getElevation(v_texCoord, 0.0);
  if (value == u_noDataValue) {
    outputColor = vec4(0.0, 0, 0, 0.0);
  } else if (u_clampLow < 0.5 && value < u_domain[0] || u_clampHigh < 0.5 && value > u_domain[1]) {
    outputColor = vec4(0.0, 0, 0, 0.0);
  } else {
    outputColor = getColor(value);
    outputColor.a = outputColor.a * u_opacity;
    if (outputColor.a < 0.01) discard;
  }
}
`,$S=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;
layout(location = ATTRIBUTE_LOCATION_UV) in vec2 a_Uv;

layout(std140) uniform commonUniforms {
  vec4 u_unpack;
  vec2 u_domain;
  float u_opacity;
  float u_noDataValue;
  float u_clampLow;
  float u_clampHigh;
};
out vec2 v_texCoord;
#pragma include "projection"

void main() {
  v_texCoord = a_Uv;
  vec4 project_pos = project_position(vec4(a_Position, 1.0));
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xy, 0.0, 1.0));
}
`;class YS extends xe{constructor(...e){super(...e),m(this,"texture",void 0)}get attributeLocation(){return Object.assign(super.attributeLocation,{MAX:super.attributeLocation.MAX,UV:9})}getCommonUniformsInfo(){const{opacity:e,clampLow:n=!0,clampHigh:r=!0,noDataValue:i=-9999999,domain:o,rampColors:s,colorTexture:a,rScaler:u=6553.6,gScaler:l=25.6,bScaler:f=.1,offset:c=1e4}=this.layer.getLayerConfig(),h=o||Sa(s);let d=a;a?this.layer.textureService.setColorTexture(a,s,h):d=this.layer.textureService.getColorTexture(s,h);const p={u_unpack:[u,l,f,c],u_domain:h,u_opacity:e||1,u_noDataValue:i,u_clampLow:n,u_clampHigh:typeof r<"u"?r:n,u_texture:this.texture,u_colorTexture:d};return this.textures=[this.texture,d],this.getUniformsBufferInfo(p)}initModels(){var e=this;return Y(function*(){e.initUniformsBuffer();const n=e.layer.getSource(),{createTexture2D:r}=e.rendererService,i=yield n.data.images;return e.texture=r({data:i[0],width:i[0].width,height:i[0].height,min:y.LINEAR,mag:y.LINEAR}),[yield e.layer.buildLayerModel({moduleName:"RasterTileDataImage",vertexShader:$S,fragmentShader:jS,defines:e.getDefines(),triangulation:Po,primitive:y.TRIANGLES,depth:{enable:!1}})]})()}clearModels(){var e;(e=this.texture)===null||e===void 0||e.destroy()}buildModels(){var e=this;return Y(function*(){return e.initModels()})()}registerBuiltinAttributes(){this.registerPosition64LowAttribute(),this.styleAttributeService.registerStyleAttribute({name:"uv",type:re.Attribute,descriptor:{name:"a_Uv",shaderLocation:this.attributeLocation.UV,buffer:{usage:y.DYNAMIC_DRAW,data:[],type:y.FLOAT},size:2,update:(e,n,r)=>[r[3],r[4]]}})}}const ZS={raster:qc,rasterRgb:WS,raster3d:qc,rasterTerrainRgb:YS};class Va extends sr{constructor(...e){super(...e),m(this,"type","RasterLayer")}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel=new ZS[n](e),yield e.initLayerModels()})()}getDefaultConfig(){const e=this.getModelType();return{raster:{},rasterRgb:{},raster3d:{},rasterTerrainRgb:{}}[e]}getModelType(){switch(this.layerSource.getParserType()){case"raster":case"ndi":return"raster";case"rasterRgb":return"rasterRgb";case"rgb":return"rasterRgb";case"image":return"rasterTerrainRgb";default:return"raster"}}getLegend(e){if(e!=="color")return{type:void 0,field:void 0,items:[]};const n=this.getLayerConfig().rampColors;return tT(n,e)}}class GS{constructor({rendererService:e,layerService:n,parent:r}){m(this,"tileResource",new Map),m(this,"rendererService",void 0),m(this,"layerService",void 0),m(this,"parent",void 0),m(this,"layerTilesMap",new Map),m(this,"pendingDestroyQueue",[]),m(this,"maxDestroyPerFrame",3),m(this,"renderLayersCache",null),m(this,"renderCacheDirty",!0),this.rendererService=e,this.layerService=n,this.parent=r}get tiles(){return Array.from(this.layerTilesMap.values())}get pendingDestroyCount(){return this.pendingDestroyQueue.length}hasTile(e){return this.layerTilesMap.has(e)}addTile(e){this.layerTilesMap.set(e.key,e),this.markRenderCacheDirty()}getTile(e){return this.layerTilesMap.get(e)}getVisibleTileBylngLat(e){for(const n of this.layerTilesMap.values())if(n.isLoaded&&n.visible&&n.lnglatInBounds(e))return n}removeTile(e){const n=this.layerTilesMap.get(e);n&&(this.layerTilesMap.delete(e),this.pendingDestroyQueue.push(n),this.markRenderCacheDirty())}processPendingDestroys(){const e=Math.min(this.pendingDestroyQueue.length,this.maxDestroyPerFrame);for(let n=0;n<e;n++){const r=this.pendingDestroyQueue.shift();r&&r.destroy()}}markRenderCacheDirty(){this.renderCacheDirty=!0}updateTileVisible(e){const n=this.getTile(e.key);if(e.isVisible)if(e.parent){const r=this.isChildrenLoaded(e.parent);n==null||n.updateVisible(r)}else n==null||n.updateVisible(!0);else if(e.parent){const r=this.isChildrenLoaded(e.parent);n==null||n.updateVisible(!r)}else n==null||n.updateVisible(!1);this.markRenderCacheDirty()}isParentLoaded(e){const n=e.parent;if(!n)return!0;const r=this.getTile(n==null?void 0:n.key);return!!(r!=null&&r.isLoaded)}isChildrenLoaded(e){const n=e==null?void 0:e.children;return n.length===0?!0:n.every(r=>{const i=this.getTile(r==null?void 0:r.key);return i?(i==null?void 0:i.isLoaded)===!0:!0})}render(){var e=this;return Y(function*(){e.processPendingDestroys();const r=e.getRenderLayers().map((function(){var i=Y(function*(o){yield e.layerService.renderTileLayer(o)});return function(o){return i.apply(this,arguments)}})());yield Promise.all(r)})()}getRenderLayers(){if(!this.renderCacheDirty&&this.renderLayersCache)return this.renderLayersCache;const e=[];return this.layerTilesMap.forEach(n=>{n.visible&&n.isLoaded&&e.push(...n.getLayers())}),this.renderLayersCache=e,this.renderCacheDirty=!1,e}getLayers(){const e=[];return this.layerTilesMap.forEach(n=>{n.isLoaded&&e.push(...n.getLayers())}),e}getTiles(){return Array.from(this.layerTilesMap.values())}destroy(){for(;this.pendingDestroyQueue.length>0;){const e=this.pendingDestroyQueue.shift();e==null||e.destroy()}this.layerTilesMap.forEach(e=>e.destroy()),this.layerTilesMap.clear(),this.renderLayersCache=null,this.tileResource.clear()}}/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */var fn=class{constructor(t,e){this.next=null,this.key=t,this.data=e,this.left=null,this.right=null}};function KS(t,e){return t>e?1:t<e?-1:0}function Wt(t,e,n){let r=new fn(null,null),i=r,o=r;for(;;){let s=n(t,e.key);if(s<0){if(e.left===null)break;if(n(t,e.left.key)<0){let a=e.left;if(e.left=a.right,a.right=e,e=a,e.left===null)break}o.left=e,o=e,e=e.left}else if(s>0){if(e.right===null)break;if(n(t,e.right.key)>0){let a=e.right;if(e.right=a.left,a.left=e,e=a,e.right===null)break}i.right=e,i=e,e=e.right}else break}return i.right=e.left,o.left=e.right,e.left=r.right,e.right=r.left,e}function vs(t,e,n,r){let i=new fn(t,e);if(n===null)return i.left=i.right=null,i;n=Wt(t,n,r);let o=r(t,n.key);return o<0?(i.left=n.left,i.right=n,n.left=null):o>=0&&(i.right=n.right,i.left=n,n.right=null),i}function Qc(t,e,n){let r=null,i=null;if(e){e=Wt(t,e,n);let o=n(e.key,t);o===0?(r=e.left,i=e.right):o<0?(i=e.right,e.right=null,r=e):(r=e.left,e.left=null,i=e)}return{left:r,right:i}}function qS(t,e,n){return e===null?t:(t===null||(e=Wt(t.key,e,n),e.left=t),e)}function na(t,e,n,r,i){if(t){r(`${e}${n?"└── ":"├── "}${i(t)}
`);let o=e+(n?"    ":"│   ");t.left&&na(t.left,o,!1,r,i),t.right&&na(t.right,o,!0,r,i)}}var Ha=class{constructor(t=KS){this._root=null,this._size=0,this._comparator=t}insert(t,e){return this._size++,this._root=vs(t,e,this._root,this._comparator)}add(t,e){let n=new fn(t,e);this._root===null&&(n.left=n.right=null,this._size++,this._root=n);let r=this._comparator,i=Wt(t,this._root,r),o=r(t,i.key);return o===0?this._root=i:(o<0?(n.left=i.left,n.right=i,i.left=null):o>0&&(n.right=i.right,n.left=i,i.right=null),this._size++,this._root=n),this._root}remove(t){this._root=this._remove(t,this._root,this._comparator)}_remove(t,e,n){let r;return e===null?null:(e=Wt(t,e,n),n(t,e.key)===0?(e.left===null?r=e.right:(r=Wt(t,e.left,n),r.right=e.right),this._size--,r):e)}pop(){let t=this._root;if(t){for(;t.left;)t=t.left;return this._root=Wt(t.key,this._root,this._comparator),this._root=this._remove(t.key,this._root,this._comparator),{key:t.key,data:t.data}}return null}findStatic(t){let e=this._root,n=this._comparator;for(;e;){let r=n(t,e.key);if(r===0)return e;e=r<0?e.left:e.right}return null}find(t){return this._root&&(this._root=Wt(t,this._root,this._comparator),this._comparator(t,this._root.key)!==0)?null:this._root}contains(t){let e=this._root,n=this._comparator;for(;e;){let r=n(t,e.key);if(r===0)return!0;e=r<0?e.left:e.right}return!1}forEach(t,e){let n=this._root,r=[],i=!1;for(;!i;)n===null?r.length===0?i=!0:(n=r.pop(),t.call(e,n),n=n.right):(r.push(n),n=n.left);return this}range(t,e,n,r){let i=[],o=this._comparator,s=this._root,a;for(;i.length!==0||s;)if(s)i.push(s),s=s.left;else{if(s=i.pop(),a=o(s.key,e),a>0)break;if(o(s.key,t)>=0&&n.call(r,s))return this;s=s.right}return this}keys(){let t=[];return this.forEach(({key:e})=>{t.push(e)}),t}values(){let t=[];return this.forEach(({data:e})=>{t.push(e)}),t}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(t=this._root){if(t)for(;t.left;)t=t.left;return t}maxNode(t=this._root){if(t)for(;t.right;)t=t.right;return t}at(t){let e=this._root,n=!1,r=0,i=[];for(;!n;)if(e)i.push(e),e=e.left;else if(i.length>0){if(e=i.pop(),r===t)return e;r++,e=e.right}else n=!0;return null}next(t){let e=this._root,n=null;if(t.right){for(n=t.right;n.left;)n=n.left;return n}let r=this._comparator;for(;e;){let i=r(t.key,e.key);if(i===0)break;i<0?(n=e,e=e.left):e=e.right}return n}prev(t){let e=this._root,n=null;if(t.left!==null){for(n=t.left;n.right;)n=n.right;return n}let r=this._comparator;for(;e;){let i=r(t.key,e.key);if(i===0)break;i<0?e=e.left:(n=e,e=e.right)}return n}clear(){return this._root=null,this._size=0,this}toList(){return JS(this._root)}load(t,e=[],n=!1){let r=t.length,i=this._comparator;if(n&&oa(t,e,0,r-1,i),this._root===null)this._root=ra(t,e,0,r),this._size=r;else{let o=e2(this.toList(),QS(t,e),i);r=this._size+r,this._root=ia({head:o},0,r),this._size=r}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(t=e=>String(e.key)){let e=[];return na(this._root,"",!0,n=>e.push(n),t),e.join("")}update(t,e,n){let r=this._comparator;this._root===null?this._size++:(this._root=Wt(t,this._root,r),r(t,this._root.key)!==0&&this._size++);let{left:i,right:o}=Qc(t,this._root,r);r(t,e)<0?o=vs(e,n,o,r):i=vs(e,n,i,r),this._root=qS(i,o,r)}split(t){return Qc(t,this._root,this._comparator)}*[Symbol.iterator](){let t=this._root,e=[],n=!1;for(;!n;)t===null?e.length===0?n=!0:(t=e.pop(),yield t,t=t.right):(e.push(t),t=t.left)}};function ra(t,e,n,r){let i=r-n;if(i>0){let o=n+Math.floor(i/2),s=t[o],a=e[o],u=new fn(s,a);return u.left=ra(t,e,n,o),u.right=ra(t,e,o+1,r),u}return null}function QS(t,e){let n=new fn(null,null),r=n;for(let i=0;i<t.length;i++)r=r.next=new fn(t[i],e[i]);return r.next=null,n.next}function JS(t){let e=t,n=[],r=!1,i=new fn(null,null),o=i;for(;!r;)e?(n.push(e),e=e.left):n.length>0?(e=o=o.next=n.pop(),e=e.right):r=!0;return o.next=null,i.next}function ia(t,e,n){let r=n-e;if(r>0){let i=e+Math.floor(r/2),o=ia(t,e,i),s=t.head;return s.left=o,t.head=t.head.next,s.right=ia(t,i+1,n),s}return null}function e2(t,e,n){let r=new fn(null,null),i=r,o=t,s=e;for(;o!==null&&s!==null;)n(o.key,s.key)<0?(i.next=o,o=o.next):(i.next=s,s=s.next),i=i.next;return o===null?s!==null&&(i.next=s):i.next=o,r.next}function oa(t,e,n,r,i){if(n>=r)return;let o=t[n+r>>1],s=n-1,a=r+1;for(;;){do s++;while(i(t[s],o)<0);do a--;while(i(t[a],o)>0);if(s>=a)break;let u=t[s];t[s]=t[a],t[a]=u,u=e[s],e[s]=e[a],e[a]=u}oa(t,e,n,a,i),oa(t,e,a+1,r,i)}const Zt=11102230246251565e-32,Qe=134217729,t2=(3+8*Zt)*Zt;function gs(t,e,n,r,i){let o,s,a,u,l=e[0],f=r[0],c=0,h=0;f>l==f>-l?(o=l,l=e[++c]):(o=f,f=r[++h]);let d=0;if(c<t&&h<n)for(f>l==f>-l?(s=l+o,a=o-(s-l),l=e[++c]):(s=f+o,a=o-(s-f),f=r[++h]),o=s,a!==0&&(i[d++]=a);c<t&&h<n;)f>l==f>-l?(s=o+l,u=s-o,a=o-(s-u)+(l-u),l=e[++c]):(s=o+f,u=s-o,a=o-(s-u)+(f-u),f=r[++h]),o=s,a!==0&&(i[d++]=a);for(;c<t;)s=o+l,u=s-o,a=o-(s-u)+(l-u),l=e[++c],o=s,a!==0&&(i[d++]=a);for(;h<n;)s=o+f,u=s-o,a=o-(s-u)+(f-u),f=r[++h],o=s,a!==0&&(i[d++]=a);return(o!==0||d===0)&&(i[d++]=o),d}function n2(t,e){let n=e[0];for(let r=1;r<t;r++)n+=e[r];return n}function Q(t){return new Float64Array(t)}const r2=(3+16*Zt)*Zt,i2=(2+12*Zt)*Zt,o2=(9+64*Zt)*Zt*Zt,Dn=Q(4),Jc=Q(8),ef=Q(12),tf=Q(16),nt=Q(4);function s2(t,e,n,r,i,o,s){let a,u,l,f,c,h,d,p,_,g,A,T,x,P,B,D,k,z;const K=t-i,H=n-i,w=e-o,v=r-o;P=K*v,h=Qe*K,d=h-(h-K),p=K-d,h=Qe*v,_=h-(h-v),g=v-_,B=p*g-(P-d*_-p*_-d*g),D=w*H,h=Qe*w,d=h-(h-w),p=w-d,h=Qe*H,_=h-(h-H),g=H-_,k=p*g-(D-d*_-p*_-d*g),A=B-k,c=B-A,Dn[0]=B-(A+c)+(c-k),T=P+A,c=T-P,x=P-(T-c)+(A-c),A=x-D,c=x-A,Dn[1]=x-(A+c)+(c-D),z=T+A,c=z-T,Dn[2]=T-(z-c)+(A-c),Dn[3]=z;let C=n2(4,Dn),I=i2*s;if(C>=I||-C>=I||(c=t-K,a=t-(K+c)+(c-i),c=n-H,l=n-(H+c)+(c-i),c=e-w,u=e-(w+c)+(c-o),c=r-v,f=r-(v+c)+(c-o),a===0&&u===0&&l===0&&f===0)||(I=o2*s+t2*Math.abs(C),C+=K*f+v*a-(w*l+H*u),C>=I||-C>=I))return C;P=a*v,h=Qe*a,d=h-(h-a),p=a-d,h=Qe*v,_=h-(h-v),g=v-_,B=p*g-(P-d*_-p*_-d*g),D=u*H,h=Qe*u,d=h-(h-u),p=u-d,h=Qe*H,_=h-(h-H),g=H-_,k=p*g-(D-d*_-p*_-d*g),A=B-k,c=B-A,nt[0]=B-(A+c)+(c-k),T=P+A,c=T-P,x=P-(T-c)+(A-c),A=x-D,c=x-A,nt[1]=x-(A+c)+(c-D),z=T+A,c=z-T,nt[2]=T-(z-c)+(A-c),nt[3]=z;const $=gs(4,Dn,4,nt,Jc);P=K*f,h=Qe*K,d=h-(h-K),p=K-d,h=Qe*f,_=h-(h-f),g=f-_,B=p*g-(P-d*_-p*_-d*g),D=w*l,h=Qe*w,d=h-(h-w),p=w-d,h=Qe*l,_=h-(h-l),g=l-_,k=p*g-(D-d*_-p*_-d*g),A=B-k,c=B-A,nt[0]=B-(A+c)+(c-k),T=P+A,c=T-P,x=P-(T-c)+(A-c),A=x-D,c=x-A,nt[1]=x-(A+c)+(c-D),z=T+A,c=z-T,nt[2]=T-(z-c)+(A-c),nt[3]=z;const S=gs($,Jc,4,nt,ef);P=a*f,h=Qe*a,d=h-(h-a),p=a-d,h=Qe*f,_=h-(h-f),g=f-_,B=p*g-(P-d*_-p*_-d*g),D=u*l,h=Qe*u,d=h-(h-u),p=u-d,h=Qe*l,_=h-(h-l),g=l-_,k=p*g-(D-d*_-p*_-d*g),A=B-k,c=B-A,nt[0]=B-(A+c)+(c-k),T=P+A,c=T-P,x=P-(T-c)+(A-c),A=x-D,c=x-A,nt[1]=x-(A+c)+(c-D),z=T+A,c=z-T,nt[2]=T-(z-c)+(A-c),nt[3]=z;const O=gs(S,ef,4,nt,tf);return tf[O-1]}function a2(t,e,n,r,i,o){const s=(e-o)*(n-i),a=(t-i)*(r-o),u=s-a,l=Math.abs(s+a);return Math.abs(u)>=r2*l?u:-s2(t,e,n,r,i,o,l)}Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(8);Q(8);Q(8);Q(4);Q(8);Q(8);Q(16);Q(12);Q(192);Q(192);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(4);Q(4);Q(4);Q(8);Q(16);Q(16);Q(16);Q(32);Q(32);Q(48);Q(64);Q(1152);Q(1152);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(1152);Q(1152);Q(1152);Q(1152);Q(1152);Q(2304);Q(2304);Q(3456);Q(5760);Q(8);Q(8);Q(8);Q(16);Q(24);Q(48);Q(48);Q(96);Q(192);Q(384);Q(384);Q(384);Q(768);Q(96);Q(96);Q(96);Q(1152);var Bd={};const Sr=(t,e)=>t.ll.x<=e.x&&e.x<=t.ur.x&&t.ll.y<=e.y&&e.y<=t.ur.y,sa=(t,e)=>{if(e.ur.x<t.ll.x||t.ur.x<e.ll.x||e.ur.y<t.ll.y||t.ur.y<e.ll.y)return null;const n=t.ll.x<e.ll.x?e.ll.x:t.ll.x,r=t.ur.x<e.ur.x?t.ur.x:e.ur.x,i=t.ll.y<e.ll.y?e.ll.y:t.ll.y,o=t.ur.y<e.ur.y?t.ur.y:e.ur.y;return{ll:{x:n,y:i},ur:{x:r,y:o}}};let on=Number.EPSILON;on===void 0&&(on=Math.pow(2,-52));const u2=on*on,nf=(t,e)=>{if(-on<t&&t<on&&-on<e&&e<on)return 0;const n=t-e;return n*n<u2*t*e?0:t<e?-1:1};class l2{constructor(){this.reset()}reset(){this.xRounder=new rf,this.yRounder=new rf}round(e,n){return{x:this.xRounder.round(e),y:this.yRounder.round(n)}}}class rf{constructor(){this.tree=new Ha,this.round(0)}round(e){const n=this.tree.add(e),r=this.tree.prev(n);if(r!==null&&nf(n.key,r.key)===0)return this.tree.remove(e),r.key;const i=this.tree.next(n);return i!==null&&nf(n.key,i.key)===0?(this.tree.remove(e),i.key):e}}const Jr=new l2,Hi=(t,e)=>t.x*e.y-t.y*e.x,Dd=(t,e)=>t.x*e.x+t.y*e.y,of=(t,e,n)=>{const r=a2(t.x,t.y,e.x,e.y,n.x,n.y);return r>0?-1:r<0?1:0},fo=t=>Math.sqrt(Dd(t,t)),c2=(t,e,n)=>{const r={x:e.x-t.x,y:e.y-t.y},i={x:n.x-t.x,y:n.y-t.y};return Hi(i,r)/fo(i)/fo(r)},f2=(t,e,n)=>{const r={x:e.x-t.x,y:e.y-t.y},i={x:n.x-t.x,y:n.y-t.y};return Dd(i,r)/fo(i)/fo(r)},sf=(t,e,n)=>e.y===0?null:{x:t.x+e.x/e.y*(n-t.y),y:n},af=(t,e,n)=>e.x===0?null:{x:n,y:t.y+e.y/e.x*(n-t.x)},h2=(t,e,n,r)=>{if(e.x===0)return af(n,r,t.x);if(r.x===0)return af(t,e,n.x);if(e.y===0)return sf(n,r,t.y);if(r.y===0)return sf(t,e,n.y);const i=Hi(e,r);if(i==0)return null;const o={x:n.x-t.x,y:n.y-t.y},s=Hi(o,e)/i,a=Hi(o,r)/i,u=t.x+a*e.x,l=n.x+s*r.x,f=t.y+a*e.y,c=n.y+s*r.y,h=(u+l)/2,d=(f+c)/2;return{x:h,y:d}};class yt{static compare(e,n){const r=yt.comparePoints(e.point,n.point);return r!==0?r:(e.point!==n.point&&e.link(n),e.isLeft!==n.isLeft?e.isLeft?1:-1:un.compare(e.segment,n.segment))}static comparePoints(e,n){return e.x<n.x?-1:e.x>n.x?1:e.y<n.y?-1:e.y>n.y?1:0}constructor(e,n){e.events===void 0?e.events=[this]:e.events.push(this),this.point=e,this.isLeft=n}link(e){if(e.point===this.point)throw new Error("Tried to link already linked events");const n=e.point.events;for(let r=0,i=n.length;r<i;r++){const o=n[r];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){const e=this.point.events.length;for(let n=0;n<e;n++){const r=this.point.events[n];if(r.segment.consumedBy===void 0)for(let i=n+1;i<e;i++){const o=this.point.events[i];o.consumedBy===void 0&&r.otherSE.point.events===o.otherSE.point.events&&r.segment.consume(o.segment)}}}getAvailableLinkedEvents(){const e=[];for(let n=0,r=this.point.events.length;n<r;n++){const i=this.point.events[n];i!==this&&!i.segment.ringOut&&i.segment.isInResult()&&e.push(i)}return e}getLeftmostComparator(e){const n=new Map,r=i=>{const o=i.otherSE;n.set(i,{sine:c2(this.point,e.point,o.point),cosine:f2(this.point,e.point,o.point)})};return(i,o)=>{n.has(i)||r(i),n.has(o)||r(o);const{sine:s,cosine:a}=n.get(i),{sine:u,cosine:l}=n.get(o);return s>=0&&u>=0?a<l?1:a>l?-1:0:s<0&&u<0?a<l?-1:a>l?1:0:u<s?-1:u>s?1:0}}}let d2=0;class un{static compare(e,n){const r=e.leftSE.point.x,i=n.leftSE.point.x,o=e.rightSE.point.x,s=n.rightSE.point.x;if(s<r)return 1;if(o<i)return-1;const a=e.leftSE.point.y,u=n.leftSE.point.y,l=e.rightSE.point.y,f=n.rightSE.point.y;if(r<i){if(u<a&&u<l)return 1;if(u>a&&u>l)return-1;const c=e.comparePoint(n.leftSE.point);if(c<0)return 1;if(c>0)return-1;const h=n.comparePoint(e.rightSE.point);return h!==0?h:-1}if(r>i){if(a<u&&a<f)return-1;if(a>u&&a>f)return 1;const c=n.comparePoint(e.leftSE.point);if(c!==0)return c;const h=e.comparePoint(n.rightSE.point);return h<0?1:h>0?-1:1}if(a<u)return-1;if(a>u)return 1;if(o<s){const c=n.comparePoint(e.rightSE.point);if(c!==0)return c}if(o>s){const c=e.comparePoint(n.rightSE.point);if(c<0)return 1;if(c>0)return-1}if(o!==s){const c=l-a,h=o-r,d=f-u,p=s-i;if(c>h&&d<p)return 1;if(c<h&&d>p)return-1}return o>s?1:o<s||l<f?-1:l>f?1:e.id<n.id?-1:e.id>n.id?1:0}constructor(e,n,r,i){this.id=++d2,this.leftSE=e,e.segment=this,e.otherSE=n,this.rightSE=n,n.segment=this,n.otherSE=e,this.rings=r,this.windings=i}static fromRing(e,n,r){let i,o,s;const a=yt.comparePoints(e,n);if(a<0)i=e,o=n,s=1;else if(a>0)i=n,o=e,s=-1;else throw new Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);const u=new yt(i,!0),l=new yt(o,!1);return new un(u,l,[r],[s])}replaceRightSE(e){this.rightSE=e,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){const e=this.leftSE.point.y,n=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:e<n?e:n},ur:{x:this.rightSE.point.x,y:e>n?e:n}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(e){return e.x===this.leftSE.point.x&&e.y===this.leftSE.point.y||e.x===this.rightSE.point.x&&e.y===this.rightSE.point.y}comparePoint(e){if(this.isAnEndpoint(e))return 0;const n=this.leftSE.point,r=this.rightSE.point,i=this.vector();if(n.x===r.x)return e.x===n.x?0:e.x<n.x?1:-1;const o=(e.y-n.y)/i.y,s=n.x+o*i.x;if(e.x===s)return 0;const a=(e.x-n.x)/i.x,u=n.y+a*i.y;return e.y===u?0:e.y<u?-1:1}getIntersection(e){const n=this.bbox(),r=e.bbox(),i=sa(n,r);if(i===null)return null;const o=this.leftSE.point,s=this.rightSE.point,a=e.leftSE.point,u=e.rightSE.point,l=Sr(n,a)&&this.comparePoint(a)===0,f=Sr(r,o)&&e.comparePoint(o)===0,c=Sr(n,u)&&this.comparePoint(u)===0,h=Sr(r,s)&&e.comparePoint(s)===0;if(f&&l)return h&&!c?s:!h&&c?u:null;if(f)return c&&o.x===u.x&&o.y===u.y?null:o;if(l)return h&&s.x===a.x&&s.y===a.y?null:a;if(h&&c)return null;if(h)return s;if(c)return u;const d=h2(o,this.vector(),a,e.vector());return d===null||!Sr(i,d)?null:Jr.round(d.x,d.y)}split(e){const n=[],r=e.events!==void 0,i=new yt(e,!0),o=new yt(e,!1),s=this.rightSE;this.replaceRightSE(o),n.push(o),n.push(i);const a=new un(i,s,this.rings.slice(),this.windings.slice());return yt.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),yt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),r&&(i.checkForConsuming(),o.checkForConsuming()),n}swapEvents(){const e=this.rightSE;this.rightSE=this.leftSE,this.leftSE=e,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let n=0,r=this.windings.length;n<r;n++)this.windings[n]*=-1}consume(e){let n=this,r=e;for(;n.consumedBy;)n=n.consumedBy;for(;r.consumedBy;)r=r.consumedBy;const i=un.compare(n,r);if(i!==0){if(i>0){const o=n;n=r,r=o}if(n.prev===r){const o=n;n=r,r=o}for(let o=0,s=r.rings.length;o<s;o++){const a=r.rings[o],u=r.windings[o],l=n.rings.indexOf(a);l===-1?(n.rings.push(a),n.windings.push(u)):n.windings[l]+=u}r.rings=null,r.windings=null,r.consumedBy=n,r.leftSE.consumedBy=n.leftSE,r.rightSE.consumedBy=n.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{const e=this.prev.consumedBy||this.prev;this._beforeState=e.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;const e=this.beforeState();this._afterState={rings:e.rings.slice(0),windings:e.windings.slice(0),multiPolys:[]};const n=this._afterState.rings,r=this._afterState.windings,i=this._afterState.multiPolys;for(let a=0,u=this.rings.length;a<u;a++){const l=this.rings[a],f=this.windings[a],c=n.indexOf(l);c===-1?(n.push(l),r.push(f)):r[c]+=f}const o=[],s=[];for(let a=0,u=n.length;a<u;a++){if(r[a]===0)continue;const l=n[a],f=l.poly;if(s.indexOf(f)===-1)if(l.isExterior)o.push(f);else{s.indexOf(f)===-1&&s.push(f);const c=o.indexOf(l.poly);c!==-1&&o.splice(c,1)}}for(let a=0,u=o.length;a<u;a++){const l=o[a].multiPoly;i.indexOf(l)===-1&&i.push(l)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;const e=this.beforeState().multiPolys,n=this.afterState().multiPolys;switch(Mt.type){case"union":{const r=e.length===0,i=n.length===0;this._isInResult=r!==i;break}case"intersection":{let r,i;e.length<n.length?(r=e.length,i=n.length):(r=n.length,i=e.length),this._isInResult=i===Mt.numMultiPolys&&r<i;break}case"xor":{const r=Math.abs(e.length-n.length);this._isInResult=r%2===1;break}case"difference":{const r=i=>i.length===1&&i[0].isSubject;this._isInResult=r(e)!==r(n);break}default:throw new Error(`Unrecognized operation type found ${Mt.type}`)}return this._isInResult}}class uf{constructor(e,n,r){if(!Array.isArray(e)||e.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=n,this.isExterior=r,this.segments=[],typeof e[0][0]!="number"||typeof e[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");const i=Jr.round(e[0][0],e[0][1]);this.bbox={ll:{x:i.x,y:i.y},ur:{x:i.x,y:i.y}};let o=i;for(let s=1,a=e.length;s<a;s++){if(typeof e[s][0]!="number"||typeof e[s][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let u=Jr.round(e[s][0],e[s][1]);u.x===o.x&&u.y===o.y||(this.segments.push(un.fromRing(o,u,this)),u.x<this.bbox.ll.x&&(this.bbox.ll.x=u.x),u.y<this.bbox.ll.y&&(this.bbox.ll.y=u.y),u.x>this.bbox.ur.x&&(this.bbox.ur.x=u.x),u.y>this.bbox.ur.y&&(this.bbox.ur.y=u.y),o=u)}(i.x!==o.x||i.y!==o.y)&&this.segments.push(un.fromRing(o,i,this))}getSweepEvents(){const e=[];for(let n=0,r=this.segments.length;n<r;n++){const i=this.segments[n];e.push(i.leftSE),e.push(i.rightSE)}return e}}class p2{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new uf(e[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let r=1,i=e.length;r<i;r++){const o=new uf(e[r],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=n}getSweepEvents(){const e=this.exteriorRing.getSweepEvents();for(let n=0,r=this.interiorRings.length;n<r;n++){const i=this.interiorRings[n].getSweepEvents();for(let o=0,s=i.length;o<s;o++)e.push(i[o])}return e}}class lf{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof e[0][0][0]=="number"&&(e=[e])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let r=0,i=e.length;r<i;r++){const o=new p2(e[r],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=n}getSweepEvents(){const e=[];for(let n=0,r=this.polys.length;n<r;n++){const i=this.polys[n].getSweepEvents();for(let o=0,s=i.length;o<s;o++)e.push(i[o])}return e}}class ho{static factory(e){const n=[];for(let r=0,i=e.length;r<i;r++){const o=e[r];if(!o.isInResult()||o.ringOut)continue;let s=null,a=o.leftSE,u=o.rightSE;const l=[a],f=a.point,c=[];for(;s=a,a=u,l.push(a),a.point!==f;)for(;;){const h=a.getAvailableLinkedEvents();if(h.length===0){const _=l[0].point,g=l[l.length-1].point;throw new Error(`Unable to complete output ring starting at [${_.x}, ${_.y}]. Last matching segment found ends at [${g.x}, ${g.y}].`)}if(h.length===1){u=h[0].otherSE;break}let d=null;for(let _=0,g=c.length;_<g;_++)if(c[_].point===a.point){d=_;break}if(d!==null){const _=c.splice(d)[0],g=l.splice(_.index);g.unshift(g[0].otherSE),n.push(new ho(g.reverse()));continue}c.push({index:l.length,point:a.point});const p=a.getLeftmostComparator(s);u=h.sort(p)[0].otherSE;break}n.push(new ho(l))}return n}constructor(e){this.events=e;for(let n=0,r=e.length;n<r;n++)e[n].segment.ringOut=this;this.poly=null}getGeom(){let e=this.events[0].point;const n=[e];for(let l=1,f=this.events.length-1;l<f;l++){const c=this.events[l].point,h=this.events[l+1].point;of(c,e,h)!==0&&(n.push(c),e=c)}if(n.length===1)return null;const r=n[0],i=n[1];of(r,e,i)===0&&n.shift(),n.push(n[0]);const o=this.isExteriorRing()?1:-1,s=this.isExteriorRing()?0:n.length-1,a=this.isExteriorRing()?n.length:-1,u=[];for(let l=s;l!=a;l+=o)u.push([n[l].x,n[l].y]);return u}isExteriorRing(){if(this._isExteriorRing===void 0){const e=this.enclosingRing();this._isExteriorRing=e?!e.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let e=this.events[0];for(let i=1,o=this.events.length;i<o;i++){const s=this.events[i];yt.compare(e,s)>0&&(e=s)}let n=e.segment.prevInResult(),r=n?n.prevInResult():null;for(;;){if(!n)return null;if(!r)return n.ringOut;if(r.ringOut!==n.ringOut)return r.ringOut.enclosingRing()!==n.ringOut?n.ringOut:n.ringOut.enclosingRing();n=r.prevInResult(),r=n?n.prevInResult():null}}}class cf{constructor(e){this.exteriorRing=e,e.poly=this,this.interiorRings=[]}addInterior(e){this.interiorRings.push(e),e.poly=this}getGeom(){const e=[this.exteriorRing.getGeom()];if(e[0]===null)return null;for(let n=0,r=this.interiorRings.length;n<r;n++){const i=this.interiorRings[n].getGeom();i!==null&&e.push(i)}return e}}class _2{constructor(e){this.rings=e,this.polys=this._composePolys(e)}getGeom(){const e=[];for(let n=0,r=this.polys.length;n<r;n++){const i=this.polys[n].getGeom();i!==null&&e.push(i)}return e}_composePolys(e){const n=[];for(let r=0,i=e.length;r<i;r++){const o=e[r];if(!o.poly)if(o.isExteriorRing())n.push(new cf(o));else{const s=o.enclosingRing();s.poly||n.push(new cf(s)),s.poly.addInterior(o)}}return n}}class v2{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:un.compare;this.queue=e,this.tree=new Ha(n),this.segments=[]}process(e){const n=e.segment,r=[];if(e.consumedBy)return e.isLeft?this.queue.remove(e.otherSE):this.tree.remove(n),r;const i=e.isLeft?this.tree.add(n):this.tree.find(n);if(!i)throw new Error(`Unable to find segment #${n.id} [${n.leftSE.point.x}, ${n.leftSE.point.y}] -> [${n.rightSE.point.x}, ${n.rightSE.point.y}] in SweepLine tree.`);let o=i,s=i,a,u;for(;a===void 0;)o=this.tree.prev(o),o===null?a=null:o.key.consumedBy===void 0&&(a=o.key);for(;u===void 0;)s=this.tree.next(s),s===null?u=null:s.key.consumedBy===void 0&&(u=s.key);if(e.isLeft){let l=null;if(a){const c=a.getIntersection(n);if(c!==null&&(n.isAnEndpoint(c)||(l=c),!a.isAnEndpoint(c))){const h=this._splitSafely(a,c);for(let d=0,p=h.length;d<p;d++)r.push(h[d])}}let f=null;if(u){const c=u.getIntersection(n);if(c!==null&&(n.isAnEndpoint(c)||(f=c),!u.isAnEndpoint(c))){const h=this._splitSafely(u,c);for(let d=0,p=h.length;d<p;d++)r.push(h[d])}}if(l!==null||f!==null){let c=null;l===null?c=f:f===null?c=l:c=yt.comparePoints(l,f)<=0?l:f,this.queue.remove(n.rightSE),r.push(n.rightSE);const h=n.split(c);for(let d=0,p=h.length;d<p;d++)r.push(h[d])}r.length>0?(this.tree.remove(n),r.push(e)):(this.segments.push(n),n.prev=a)}else{if(a&&u){const l=a.getIntersection(u);if(l!==null){if(!a.isAnEndpoint(l)){const f=this._splitSafely(a,l);for(let c=0,h=f.length;c<h;c++)r.push(f[c])}if(!u.isAnEndpoint(l)){const f=this._splitSafely(u,l);for(let c=0,h=f.length;c<h;c++)r.push(f[c])}}}this.tree.remove(n)}return r}_splitSafely(e,n){this.tree.remove(e);const r=e.rightSE;this.queue.remove(r);const i=e.split(n);return i.push(r),e.consumedBy===void 0&&this.tree.add(e),i}}const ff=typeof process<"u"&&Bd.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,g2=typeof process<"u"&&Bd.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class m2{run(e,n,r){Mt.type=e,Jr.reset();const i=[new lf(n,!0)];for(let c=0,h=r.length;c<h;c++)i.push(new lf(r[c],!1));if(Mt.numMultiPolys=i.length,Mt.type==="difference"){const c=i[0];let h=1;for(;h<i.length;)sa(i[h].bbox,c.bbox)!==null?h++:i.splice(h,1)}if(Mt.type==="intersection")for(let c=0,h=i.length;c<h;c++){const d=i[c];for(let p=c+1,_=i.length;p<_;p++)if(sa(d.bbox,i[p].bbox)===null)return[]}const o=new Ha(yt.compare);for(let c=0,h=i.length;c<h;c++){const d=i[c].getSweepEvents();for(let p=0,_=d.length;p<_;p++)if(o.insert(d[p]),o.size>ff)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}const s=new v2(o);let a=o.size,u=o.pop();for(;u;){const c=u.key;if(o.size===a){const d=c.segment;throw new Error(`Unable to pop() ${c.isLeft?"left":"right"} SweepEvent [${c.point.x}, ${c.point.y}] from segment #${d.id} [${d.leftSE.point.x}, ${d.leftSE.point.y}] -> [${d.rightSE.point.x}, ${d.rightSE.point.y}] from queue.`)}if(o.size>ff)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(s.segments.length>g2)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");const h=s.process(c);for(let d=0,p=h.length;d<p;d++){const _=h[d];_.consumedBy===void 0&&o.insert(_)}a=o.size,u=o.pop()}Jr.reset();const l=ho.factory(s.segments);return new _2(l).getGeom()}}const Mt=new m2,E2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return Mt.run("union",t,n)},y2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return Mt.run("intersection",t,n)},A2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return Mt.run("xor",t,n)},T2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return Mt.run("difference",t,n)};var S2={union:E2,intersection:y2,xor:A2,difference:T2};function R2(t,e,n){n===void 0&&(n={});var r=Fu(t),i=Fu(e),o=S2.union(r.coordinates,i.coordinates);return o.length===0?null:o.length===1?Ia(o[0],n.properties):t0(o,n.properties)}class C2{getCombineFeature(e){let n=null;const r=e[0];return e.map(i=>{const o=Ia(i.coordinates);n===null?n=o:n=R2(n,o)}),r&&(n.properties=W({},r)),n}}const Rr="select",Cr="active";class x2{constructor({layerService:e,tileLayerService:n,parent:r}){m(this,"layerService",void 0),m(this,"tileLayerService",void 0),m(this,"tileSourceService",void 0),m(this,"parent",void 0),m(this,"tilePickID",new Map),this.layerService=e,this.tileLayerService=n,this.parent=r,this.tileSourceService=new C2}pickRender(e){const n=this.tileLayerService.getVisibleTileBylngLat(e.lngLat);if(n){const r=n.getMainLayer();r==null||r.layerPickService.pickRender(e)}}pick(e,n){var r=this;return Y(function*(){const o=r.parent.getContainer().pickingService;if(e.type==="RasterLayer"){const s=r.tileLayerService.getVisibleTileBylngLat(n.lngLat);if(s&&s.getMainLayer()!==void 0){const a=s.getMainLayer();return a.layerPickService.pickRasterLayer(a,n,r.parent)}return!1}return r.pickRender(n),o.pickFromPickingFBO(e,n)})()}selectFeature(e){const[n,r,i]=e,o=this.color2PickId(n,r,i);this.tilePickID.set(Rr,o),this.updateHighLight(n,r,i,Rr)}highlightPickedFeature(e){const[n,r,i]=e,o=this.color2PickId(n,r,i);this.tilePickID.set(Cr,o),this.updateHighLight(n,r,i,Cr)}updateHighLight(e,n,r,i){for(const o of this.tileLayerService.tiles){if(!o.isLoaded)continue;const s=o.getMainLayer();switch(i){case Rr:s==null||s.hooks.beforeSelect.call([e,n,r]);break;case Cr:s==null||s.hooks.beforeHighlight.call([e,n,r]);break}}}setPickState(){const e=this.tilePickID.get(Rr),n=this.tilePickID.get(Cr);if(e){const[r,i,o]=this.pickId2Color(e);this.updateHighLight(r,i,o,Rr);return}if(n){const[r,i,o]=this.pickId2Color(n);this.updateHighLight(r,i,o,Cr);return}}color2PickId(e,n,r){return yn(new Uint8Array([e,n,r]))}pickId2Color(e){return qn(e)}getFeatureById(e){const n=[];for(const r of this.tileLayerService.tiles)if(r.visible&&r.isLoaded){const i=r.getFeatureById(e);for(let o=0;o<i.length;o++)n.push(i[o])}return n}pickRasterLayer(){return!1}}function b2(t){return t==="PolygonLayer"?Fd:t==="LineLayer"?Sd:ea}function I2(t){return["PolygonLayer","LineLayer"].indexOf(t)!==-1}class xn extends ot.EventEmitter{constructor(e,n){super(),m(this,"x",void 0),m(this,"y",void 0),m(this,"z",void 0),m(this,"key",void 0),m(this,"parent",void 0),m(this,"sourceTile",void 0),m(this,"visible",!0),m(this,"layers",[]),m(this,"isLoaded",!1),m(this,"tileMaskLayers",[]),m(this,"tileMask",void 0),this.parent=n,this.sourceTile=e,this.x=e.x,this.y=e.y,this.z=e.z,this.key=`${this.x}_${this.y}_${this.z}`}getLayers(){return this.layers}styleUpdate(...e){}lnglatInBounds(e){const[n,r,i,o]=this.sourceTile.bounds,{lng:s,lat:a}=e;return s>=n&&s<=i&&a>=r&&a<=o}getLayerOptions(){var e;const n=this.parent.getLayerConfig();return W(W({},n),{},{textAllowOverlap:!0,autoFit:!1,maskLayers:this.getMaskLayer(),tileMask:I2(this.parent.type),mask:n.mask||((e=n.maskLayers)===null||e===void 0?void 0:e.length)!==0&&n.enableMask})}getMaskLayer(){const{maskLayers:e}=this.parent.getLayerConfig(),n=[];return e==null||e.forEach(r=>{if(!r.tileLayer)return n.push(r),r;const o=r.tileLayer.getTile(this.sourceTile.key),s=o==null?void 0:o.getLayers()[0];s&&n.push(s)}),n}addTileMask(){var e=this;return Y(function*(){const n=new Fd({name:"mask",visible:!0,enablePicking:!1}).source({type:"FeatureCollection",features:[e.sourceTile.bboxPolygon]},{parser:{type:"geojson",featureId:"id"}}).shape("fill").color("#0f0").style({opacity:.5}),r=Vr(e.parent.container);n.setContainer(r),yield n.init(),e.tileMask=n;const i=e.getMainLayer();return i!==void 0&&(i.tileMask=n),n})()}addMask(e,n){var r=this;return Y(function*(){const i=Vr(r.parent.container);n.setContainer(i),yield n.init(),e.addMask(n),r.tileMaskLayers.push(n)})()}addLayer(e){var n=this;return Y(function*(){e.isTileLayer=!0;const r=Vr(n.parent.container);e.setContainer(r),n.layers.push(e),yield e.init()})()}updateVisible(e){this.visible=e,this.updateOptions("visible",e)}updateOptions(e,n){this.layers.forEach(r=>{r.updateLayerConfig({[e]:n})})}getMainLayer(){return this.layers[0]}getFeatures(e){return[]}getFeatureById(e){return[]}destroy(){var e;(e=this.tileMask)===null||e===void 0||e.destroy(),this.layers.forEach(n=>n.destroy())}}class O2 extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.getSourceOption(),r=n.data.features[0].properties,i=new Sd().source(n.data,n.options).size(1).shape("line").color("red"),o=new ea({minZoom:e.z-1,maxZoom:e.z+1,textAllowOverlap:!0}).source([r],{parser:{type:"json",x:"x",y:"y"}}).size(20).color("red").shape(e.key).style({stroke:"#fff",strokeWidth:2});yield e.addLayer(i),yield e.addLayer(o),e.isLoaded=!0})()}getSourceOption(){const e=this.parent.getSource();return{data:{type:"FeatureCollection",features:this.sourceTile.data.layers.testTile.features},options:{parser:{type:"geojson"},transforms:e.transforms}}}}class M2 extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=e.getSourceOption(),o=new sT(W({},r)).source(i.data,i.options);n&&Object.keys(n).forEach(s=>{var a,u;const l=s;o[l]((a=n[l])===null||a===void 0?void 0:a.field,(u=n[l])===null||u===void 0?void 0:u.values)}),yield e.addLayer(o),e.isLoaded=!0})()}getSourceOption(){const e=this.parent.getSource();return{data:this.sourceTile.data,options:{parser:{type:"image",extent:this.sourceTile.bounds},transforms:e.transforms}}}}const P2=`layout(std140) uniform commonUniorm {
  vec4 u_color;
  float u_opacity;
};

out vec4 outputColor;

void main() {
  outputColor = u_color;
  outputColor.a *= u_opacity;
}
`,N2=`layout(location = ATTRIBUTE_LOCATION_POSITION) in vec3 a_Position;

layout(std140) uniform commonUniorm {
  vec4 u_color;
  float u_opacity;
};

#pragma include "projection"

void main() {
  vec4 project_pos = project_position(vec4(a_Position, 1.0));
  gl_Position = project_common_position_to_clipspace(vec4(project_pos.xyz, 1.0));
}

`;class F2 extends xe{getUninforms(){const e=this.getCommonUniformsInfo(),n=this.getUniformsBufferInfo(this.getStyleAttribute());return this.updateStyleUnifoms(),W(W({},e.uniformsOption),n.uniformsOption)}getCommonUniformsInfo(){const{opacity:e=1,color:n="#000"}=this.layer.getLayerConfig(),r={u_color:Ce(n),u_opacity:e||1};return this.getUniformsBufferInfo(r)}initModels(){var e=this;return Y(function*(){return e.buildModels()})()}buildModels(){var e=this;return Y(function*(){return e.initUniformsBuffer(),[yield e.layer.buildLayerModel({moduleName:"mask",vertexShader:N2,fragmentShader:P2,defines:e.getDefines(),triangulation:oi,depth:{enable:!1},pick:!1})]})()}clearModels(e=!0){e&&this.layerService.clear()}registerBuiltinAttributes(){return""}}const B2={fill:F2};class Ld extends sr{constructor(...e){super(...e),m(this,"type","MaskLayer")}buildModels(){var e=this;return Y(function*(){const n=e.getModelType();e.layerModel=new B2[n](e),yield e.initLayerModels()})()}getModelType(){return"fill"}}class D2 extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=e.getSourceOption(),o=new Ld(W({},r)).source(i.data,i.options);n&&Object.keys(n).forEach(s=>{var a,u;const l=s;o[l]((a=n[l])===null||a===void 0?void 0:a.field,(u=n[l])===null||u===void 0?void 0:u.values)}),yield e.addLayer(o),e.isLoaded=!0})()}getFeatures(e){return e?this.sourceTile.data.getTileData(e):[]}getSourceOption(){const e=this.parent.getSource(),{sourceLayer:n,featureId:r}=this.parent.getLayerConfig();return{data:{type:"FeatureCollection",features:this.getFeatures(n)},options:{parser:{type:"geojson",featureId:r},transforms:e.transforms}}}}const L2=["rasterData"];let w2=class extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=e.getSourceOption(),o=new Va(W({},r)).source(i.data,i.options);n&&Object.keys(n).forEach(s=>{var a,u;const l=s;o[l]((a=n[l])===null||a===void 0?void 0:a.field,(u=n[l])===null||u===void 0?void 0:u.values)}),yield e.addLayer(o),e.isLoaded=!0})()}getSourceOption(){const e=this.parent.getSource(),n=this.sourceTile.data.data,{rasterData:r}=n,i=Ut(n,L2);return{data:r,options:{parser:W({type:"rasterRgb",extent:this.sourceTile.bounds},i),transforms:e.transforms}}}};class U2 extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=e.getSourceOption(),o=new Va(W({},r)).source(i.data,i.options);n&&Object.keys(n).forEach(s=>{var a,u;const l=s;o[l]((a=n[l])===null||a===void 0?void 0:a.field,(u=n[l])===null||u===void 0?void 0:u.values)}),yield e.addLayer(o),e.isLoaded=!0})()}getSourceOption(){const e=this.parent.getSource();return{data:this.sourceTile.data,options:{parser:{type:"image",extent:this.sourceTile.bounds},transforms:e.transforms}}}}const k2=["rasterData"],z2={positions:[0,1],colors:["#000","#fff"]};class V2 extends xn{constructor(...e){super(...e),m(this,"colorTexture",void 0)}initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=e.getSourceOption(),{rampColors:o,domain:s}=e.getLayerOptions();e.colorTexture=e.parent.textureService.getColorTexture(o,s);const a=new Va(W(W({},r),{},{colorTexture:e.colorTexture})).source(i.data,i.options);n&&Object.keys(n).forEach(u=>{var l,f;const c=u;a[c]((l=n[c])===null||l===void 0?void 0:l.field,(f=n[c])===null||f===void 0?void 0:f.values)}),yield e.addLayer(a),e.isLoaded=!0})()}getSourceOption(){const e=this.parent.getSource(),n=this.sourceTile.data.data,{rasterData:r}=n,i=Ut(n,k2);return{data:r,options:{parser:W({type:"raster",extent:this.sourceTile.bounds},i),transforms:e.transforms}}}styleUpdate(...e){const{rampColors:n=z2,domain:r}=e;this.colorTexture=this.parent.textureService.getColorTexture(n,r||Sa(n)),this.layers.forEach(i=>i.style({colorTexture:this.colorTexture}))}destroy(){this.layers.forEach(e=>e.destroy())}}class Oi extends xn{initTileLayer(){var e=this;return Y(function*(){const n=e.parent.getLayerAttributeConfig(),r=e.getLayerOptions(),i=b2(e.parent.type),o=e.getSourceOption();if(!o){e.isLoaded=!0,e.emit("loaded");return}const s=new i(W({},r)).source(o.data,o.options);Object.keys(n).forEach(a=>{var u,l;const f=a;s[f]((u=n[f])===null||u===void 0?void 0:u.field,(l=n[f])===null||l===void 0?void 0:l.values)}),yield e.addLayer(s),r.tileMask&&(yield e.addTileMask()),e.setLayerMinMaxZoom(s),e.isLoaded=!0,e.emit("loaded")})()}getSourceOption(){const e=this.parent.getSource(),{sourceLayer:n="defaultLayer",featureId:r="id"}=this.parent.getLayerConfig();return{data:{type:"FeatureCollection",features:this.getFeatures(n)},options:{parser:{type:"geojson",featureId:r},transforms:e.transforms}}}setLayerMinMaxZoom(e){e.getModelType()==="text"&&e.updateLayerConfig({maxZoom:this.z+1,minZoom:this.z-1})}getFeatures(e){return this.sourceTile.data.getTileData(e)}getFeatureById(e){const n=this.getMainLayer();return n?n.getSource().data.dataArray.filter(i=>i._id===e):[]}}function H2(t){switch(t.type){case"PolygonLayer":return Oi;case"LineLayer":return Oi;case"PointLayer":return Oi;case"TileDebugLayer":return O2;case"MaskLayer":return D2;case"RasterLayer":const{dataType:n}=t.getSource().parser;switch(n){case Ye.RGB:case Ye.CUSTOMRGB:return w2;case Ye.ARRAYBUFFER:case Ye.CUSTOMARRAYBUFFER:return V2;case Ye.TERRAINRGB:case Ye.CUSTOMTERRAINRGB:return U2;default:return M2}default:return Oi}}const X2=["shape","color","size","style","animate","filter","rotate","scale","setBlend","setSelect","setActive","disableMask","enableMask","addMask","removeMask"],{debounce:W2}=Le;class j2{constructor(e){m(this,"parent",void 0),m(this,"tileLayerService",void 0),m(this,"mapService",void 0),m(this,"layerService",void 0),m(this,"rendererService",void 0),m(this,"pickingService",void 0),m(this,"tilePickService",void 0),m(this,"tilesetManager",void 0),m(this,"initedTileset",!1),m(this,"lastViewStates",void 0),m(this,"mapchange",()=>{var r;if(this.parent.isVisible()===!1)return;const{latLonBounds:i,zoom:o}=this.getCurrentView();this.lastViewStates&&this.lastViewStates.zoom===o&&this.lastViewStates.minLng===i[0]&&this.lastViewStates.minLat===i[1]&&this.lastViewStates.maxLng===i[2]&&this.lastViewStates.maxLat===i[3]||(this.lastViewStates={zoom:o,minLng:i[0],minLat:i[1],maxLng:i[2],maxLat:i[3]},(r=this.tilesetManager)===null||r===void 0||r.throttleUpdate(o,i))}),m(this,"viewchange",W2(this.mapchange,24)),this.parent=e;const n=this.parent.getContainer();this.rendererService=n.rendererService,this.layerService=n.layerService,this.mapService=n.mapService,this.pickingService=n.pickingService,this.tileLayerService=new GS({rendererService:this.rendererService,layerService:this.layerService,parent:e}),this.tilePickService=new x2({tileLayerService:this.tileLayerService,layerService:this.layerService,parent:e}),this.parent.setLayerPickService(this.tilePickService),this.proxy(e),this.initTileSetManager()}initTileSetManager(){var e;const n=this.parent.getSource();if(this.tilesetManager=n.tileset,this.initedTileset||(this.bindTilesetEvent(),this.initedTileset=!0),this.parent.isVisible()===!1)return;const{latLonBounds:r,zoom:i}=this.getCurrentView();(e=this.tilesetManager)===null||e===void 0||e.update(i,r)}getCurrentView(){const e=this.mapService.getBounds(),n=[e[0][0],e[0][1],e[1][0],e[1][1]],r=this.mapService.getZoom();return{latLonBounds:n,zoom:r}}bindTilesetEvent(){this.tilesetManager.on("tile-loaded",e=>{}),this.tilesetManager.on("tile-unload",e=>{this.tileUnLoad(e)}),this.tilesetManager.on("tile-error",(e,n)=>{this.tileError(e)}),this.tilesetManager.on("tile-update",()=>{this.tileUpdate()}),this.mapService.on("zoomend",this.mapchange),this.mapService.on("moveend",this.viewchange)}render(){this.tileLayerService.render()}getLayers(){return this.tileLayerService.getLayers()}getTiles(){return this.tileLayerService.getTiles()}getTile(e){return this.tileLayerService.getTile(e)}tileLoaded(e){}tileError(e){console.warn("error:",e)}destroy(){var e;this.mapService.off("zoomend",this.mapchange),this.mapService.off("moveend",this.viewchange),(e=this.tilesetManager)===null||e===void 0||e.destroy(),this.tileLayerService.destroy()}reload(){var e;this.tilesetManager.clear();const{latLonBounds:n,zoom:r}=this.getCurrentView();(e=this.tilesetManager)===null||e===void 0||e.update(r,n)}tileUnLoad(e){this.tileLayerService.removeTile(e.key)}tileUpdate(){var e=this;return Y(function*(){if(!e.tilesetManager)return;const n=e.parent.getMinZoom(),r=e.parent.getMaxZoom(),i=e.tilesetManager.tiles.filter(o=>o.isLoaded&&o.isVisibleChange&&o.data&&o.z>=n&&o.z<r);yield Promise.all(i.map((function(){var o=Y(function*(s){if(e.tileLayerService.hasTile(s.key))e.tileLayerService.updateTileVisible(s),e.tilePickService.setPickState(),e.layerService.reRender();else{const a=H2(e.parent),u=new a(s,e.parent);yield u.initTileLayer(),e.tilePickService.setPickState(),u.getLayers().length!==0&&(e.tileLayerService.addTile(u),e.tileLayerService.updateTileVisible(s),e.layerService.reRender())}});return function(s){return o.apply(this,arguments)}})())),e.tilesetManager.isLoaded&&e.parent.emit("tiles-loaded",e.tilesetManager.currentTiles)})()}setPickState(e){}pickRender(e){this.tilePickService.pickRender(e)}selectFeature(e){this.tilePickService.selectFeature(e)}highlightPickedFeature(e){this.tilePickService.highlightPickedFeature(e)}proxy(e){X2.forEach(n=>{const r=e[n].bind(e);e[n]=(...i)=>(r(...i),this.getLayers().map(o=>{o[n](...i)}),n==="style"&&this.getTiles().forEach(o=>o.styleUpdate(...i)),e)})}}class gx extends ot.EventEmitter{get lngLat(){var e;return(e=this.popupOption.lngLat)!==null&&e!==void 0?e:{lng:0,lat:0}}set lngLat(e){this.popupOption.lngLat=e}constructor(e){super(),m(this,"popupOption",void 0),m(this,"mapsService",void 0),m(this,"sceneService",void 0),m(this,"layerService",void 0),m(this,"scene",void 0),m(this,"closeButton",void 0),m(this,"container",void 0),m(this,"content",void 0),m(this,"contentTitle",void 0),m(this,"contentPanel",void 0),m(this,"tip",void 0),m(this,"isShow",!0),m(this,"rafId",null),m(this,"onMouseMove",r=>{var i;const o=this.mapsService.getMapContainer(),{left:s=0,top:a=0}=(i=o==null?void 0:o.getBoundingClientRect())!==null&&i!==void 0?i:{};this.setPopupPosition(r.clientX-s,r.clientY-a)}),m(this,"updateLngLatPosition",()=>{if(!this.mapsService||this.popupOption.followCursor)return;const{lng:r,lat:i}=this.lngLat,{x:o,y:s}=this.mapsService.lngLatToContainer([r,i]);this.setPopupPosition(o,s)}),m(this,"updateLngLatPositionWhenZoom",r=>{if(!this.mapsService||this.popupOption.followCursor)return;const i=r.map,o=i.getSize();o.x=o.x/2,o.y=o.y/2;const s=r.center,a=r.zoom,u=i.DE(this.lngLat,a,s);u.x=Math.round(u.x),u.y=Math.round(u.y),this.setPopupPosition(u.x,u.y,!0)}),m(this,"onKeyDown",r=>{r.keyCode===27&&this.remove()}),m(this,"onCloseButtonClick",r=>{r.stopPropagation&&r.stopPropagation(),this.hide()}),m(this,"updatePosition",(r,i=!0)=>{const o=!!this.lngLat,{className:s,style:a,maxWidth:u,anchor:l,stopPropagation:f}=this.popupOption;if(!this.mapsService||!o||!this.content)return;const c=this.mapsService.getMarkerContainer();if(!this.container&&c&&(this.container=oe.create("div",`l7-popup ${s??""} ${this.isShow?"":"l7-popup-hide"}`,c),a&&this.container.setAttribute("style",a),this.tip=oe.create("div","l7-popup-tip",this.container),this.container.appendChild(this.content),f&&["mousemove","mousedown","mouseup","click","dblclick"].forEach(h=>{this.container.addEventListener(h,d=>{d.stopPropagation()})}),this.container.style.whiteSpace="nowrap"),i?this.updateLngLatPositionWhenZoom(r):this.updateLngLatPosition(),oe.setTransform(this.container,`${qi[l]}`),uh(this.container,l,"popup"),u){const{width:h}=this.container.getBoundingClientRect();h>parseFloat(u)&&(this.container.style.width=u)}else this.container.style.removeProperty("width")}),m(this,"updateWhenZoom",r=>{this.updatePosition(r,!0)}),m(this,"update",()=>{this.rafId===null&&(this.rafId=requestAnimationFrame(()=>{this.rafId=null,this.updatePosition(null,!1)}))}),this.popupOption=W(W({},this.getDefault(e??{})),e);const{lngLat:n}=this.popupOption;n&&(this.lngLat=n)}getIsShow(){return this.isShow}addTo(e){this.mapsService=e.mapService,this.sceneService=e.sceneService,this.layerService=e.layerService,this.mapsService.on("camerachange",this.update),this.mapsService.on("viewchange",this.update),this.scene=e,this.update(),this.updateCloseOnClick(),this.updateCloseOnEsc(),this.updateFollowCursor();const{html:n,text:r,title:i}=this.popupOption;return n?this.setHTML(n):r&&this.setText(r),i&&this.setTitle(i),this.emit("open"),this}remove(){if(this!==null&&this!==void 0&&this.isOpen())return this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.content&&oe.remove(this.content),this.container&&(oe.remove(this.container),delete this.container),this.mapsService&&(this.mapsService.off("camerachange",this.update),this.mapsService.off("viewchange",this.update),this.updateCloseOnClick(!0),this.updateCloseOnEsc(!0),this.updateFollowCursor(!0),delete this.mapsService),this.emit("close"),this}getOptions(){return this.popupOption}setOptions(e){this.show();const{className:n}=this.popupOption;if(this.popupOption=W(W({},this.popupOption),e),this.checkUpdateOption(e,["html","text","title","closeButton","closeButtonOffsets","maxWidth","anchor","stopPropagation","lngLat","offsets"])&&(this.container&&(oe.remove(this.container),this.container=void 0),this.popupOption.html?this.setHTML(this.popupOption.html):this.popupOption.text&&this.setText(this.popupOption.text),this.popupOption.title&&this.setTitle(this.popupOption.title)),this.checkUpdateOption(e,["closeOnEsc"])&&this.updateCloseOnEsc(),this.checkUpdateOption(e,["closeOnClick"])&&this.updateCloseOnClick(),this.checkUpdateOption(e,["followCursor"])&&this.updateFollowCursor(),this.checkUpdateOption(e,["html"])&&e.html?this.setHTML(e.html):this.checkUpdateOption(e,["text"])&&e.text&&this.setText(e.text),this.checkUpdateOption(e,["className"])){var r;n&&this.container.classList.remove(n??""),this.container.classList.add((r=e.className)!==null&&r!==void 0?r:"")}if(this.checkUpdateOption(e,["style"])){var i;oe.addStyle(this.container,(i=e.style)!==null&&i!==void 0?i:"")}return this.checkUpdateOption(e,["lngLat"])&&e.lngLat&&this.setLnglat(e.lngLat),this}open(){return this.addTo(this.scene),this}close(){return this.remove(),this}show(){if(!this.isShow)return this.container&&oe.removeClass(this.container,"l7-popup-hide"),this.isShow=!0,this.emit("show"),this}hide(){if(this.isShow)return this.container&&oe.addClass(this.container,"l7-popup-hide"),this.isShow=!1,this.emit("hide"),this}setHTML(e){return this.popupOption.html=e,this.setDOMContent(e)}setText(e){return this.popupOption.text=e,this.setDOMContent(window.document.createTextNode(e))}setTitle(e){this.show(),this.popupOption.title=e,e?(this.contentTitle||(this.contentTitle=oe.create("div","l7-popup-content__title"),this.content.firstChild?this.content.insertBefore(this.contentTitle,this.content.firstChild):this.content.append(this.contentTitle)),oe.clearChildren(this.contentTitle),oe.appendElementType(this.contentTitle,e)):this.contentTitle&&(oe.remove(this.contentTitle),this.contentTitle=void 0)}panToPopup(){const{lng:e,lat:n}=this.lngLat;return this.popupOption.autoPan&&this.mapsService.panTo([e,n]),this}setLngLat(e){return this.setLnglat(e)}setLnglat(e){return this.show(),this.lngLat=e,Array.isArray(e)&&(this.lngLat={lng:e[0],lat:e[1]}),this.mapsService&&(this.mapsService.off("camerachange",this.update),this.mapsService.off("viewchange",this.update),this.mapsService.on("camerachange",this.update),this.mapsService.on("viewchange",this.update)),this.update(),this.popupOption.autoPan&&setTimeout(()=>{this.panToPopup()},0),this}getLnglat(){return this.lngLat}setMaxWidth(e){return this.popupOption.maxWidth=e,this.update(),this}isOpen(){return!!this.mapsService}getDefault(e){return{closeButton:!0,closeOnClick:!1,maxWidth:"240px",offsets:[0,0],anchor:Aa.BOTTOM,stopPropagation:!0,autoPan:!1,autoClose:!0,closeOnEsc:!1,followCursor:!1}}setDOMContent(e){return this.show(),this.createContent(),oe.appendElementType(this.contentPanel,e),this.update(),this}updateCloseOnClick(e){const n=this.mapsService;n&&(n==null||n.off("click",this.onCloseButtonClick),this.popupOption.closeOnClick&&!e&&requestAnimationFrame(()=>{n==null||n.on("click",this.onCloseButtonClick)}))}updateCloseOnEsc(e){window.removeEventListener("keydown",this.onKeyDown),this.popupOption.closeOnEsc&&!e&&window.addEventListener("keydown",this.onKeyDown)}updateFollowCursor(e){var n;const r=(n=this.mapsService)===null||n===void 0?void 0:n.getContainer();r&&(r==null||r.removeEventListener("mousemove",this.onMouseMove),this.popupOption.followCursor&&!e&&(r==null||r.addEventListener("mousemove",this.onMouseMove)))}createContent(){if(this.content&&oe.remove(this.content),this.contentTitle=void 0,this.content=oe.create("div","l7-popup-content",this.container),this.setTitle(this.popupOption.title),this.popupOption.closeButton){const e=Ky("l7-icon-guanbi");oe.addClass(e,"l7-popup-close-button"),this.content.appendChild(e),this.popupOption.closeButtonOffsets&&(e.style.right=this.popupOption.closeButtonOffsets[0]+"px",e.style.top=this.popupOption.closeButtonOffsets[1]+"px"),e.setAttribute("aria-label","Close popup"),e.addEventListener("click",()=>{this.hide()}),e.addEventListener("pointerup",n=>{n.stopPropagation()}),e.addEventListener("pointerdown",n=>{n.stopPropagation()}),this.closeButton=e}else this.closeButton=void 0;this.contentPanel=oe.create("div","l7-popup-content__panel",this.content)}setPopupPosition(e,n,r=!1){if(this.container){const{offsets:i}=this.popupOption;this.container.style.left=e+i[0]+"px",this.container.style.top=n-i[1]+"px",r?this.container.style.transition="left 0.25s cubic-bezier(0,0,0.25,1), top 0.25s cubic-bezier(0,0,0.25,1)":this.container.style.transition=""}}checkUpdateOption(e,n){return n.some(r=>r in e)}}function $2(t,e){var n=typeof my<"u"&&!!my&&typeof my.showToast=="function"&&my.isFRM!==!0,r=typeof wx<"u"&&wx!==null&&(typeof wx.request<"u"||typeof wx.miniProgram<"u");if(!(n||r)&&(e||(e=document),!!e)){var i=e.head||e.getElementsByTagName("head")[0];if(!i){i=e.createElement("head");var o=e.body||e.getElementsByTagName("body")[0];o?o.parentNode.insertBefore(i,o):e.documentElement.appendChild(i)}var s=e.createElement("style");return s.type="text/css",s.styleSheet?s.styleSheet.cssText=t:s.appendChild(e.createTextNode(t)),i.appendChild(s),s}}$2(`.l7-marker-container {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.l7-marker {
  position: absolute !important;
  top: 0;
  left: 0;
  z-index: 5;
  cursor: pointer;
}
.l7-marker-cluster {
  width: 40px;
  height: 40px;
  background-color: rgba(181, 226, 140, 0.6);
  background-clip: padding-box;
  border-radius: 20px;
}
.l7-marker-cluster div {
  width: 30px;
  height: 30px;
  margin-top: 5px;
  margin-left: 5px;
  font:
    12px 'Helvetica Neue',
    Arial,
    Helvetica,
    sans-serif;
  text-align: center;
  background-color: rgba(110, 204, 57, 0.6);
  border-radius: 15px;
}
.l7-marker-cluster span {
  line-height: 30px;
}
.l7-touch .l7-control-attribution,
.l7-touch .l7-control-layers,
.l7-touch .l7-bar {
  box-shadow: none;
}
.l7-touch .l7-control-layers,
.l7-touch .l7-bar {
  background-clip: padding-box;
  border: 2px solid rgba(0, 0, 0, 0.2);
}
.mapboxgl-ctrl-logo,
.amap-logo {
  display: none !important;
}
.l7-select-box {
  border: 3px dashed gray;
  border-radius: 2px;
  position: absolute;
  z-index: 999;
  box-sizing: border-box;
}
.l7-control-container {
  font:
    12px/1.5 'Helvetica Neue',
    Arial,
    Helvetica,
    sans-serif;
}
.l7-control-container .l7-control {
  position: relative;
  z-index: 999;
  float: left;
  clear: both;
  color: #595959;
  font-size: 12px;
  pointer-events: visiblepainted;
  /* IE 9-10 doesn't have auto */
  pointer-events: auto;
}
.l7-control-container .l7-control.l7-control--hide {
  display: none;
}
.l7-control-container .l7-top {
  top: 0;
  display: flex;
  position: absolute;
  z-index: 999;
  pointer-events: none;
}
.l7-control-container .l7-top .l7-control:not(.l7-control--hide) {
  margin-top: 8px;
}
.l7-control-container .l7-right {
  right: 0;
  display: flex;
  position: absolute;
  z-index: 999;
  pointer-events: none;
}
.l7-control-container .l7-right .l7-control:not(.l7-control--hide) {
  margin-right: 8px;
}
.l7-control-container .l7-bottom {
  bottom: 0;
  display: flex;
  position: absolute;
  z-index: 999;
  pointer-events: none;
}
.l7-control-container .l7-bottom .l7-control:not(.l7-control--hide) {
  margin-bottom: 8px;
}
.l7-control-container .l7-left {
  left: 0;
  display: flex;
  position: absolute;
  z-index: 999;
  pointer-events: none;
}
.l7-control-container .l7-left .l7-control:not(.l7-control--hide) {
  margin-left: 8px;
}
.l7-control-container .l7-center {
  position: absolute;
  display: flex;
  justify-content: center;
}
.l7-control-container .l7-center.l7-top,
.l7-control-container .l7-center.l7-bottom {
  width: 100%;
}
.l7-control-container .l7-center.l7-left,
.l7-control-container .l7-center.l7-right {
  height: 100%;
}
.l7-control-container .l7-center .l7-control {
  margin-right: 8px;
  margin-bottom: 8px;
}
.l7-control-container .l7-row {
  flex-direction: row;
}
.l7-control-container .l7-row.l7-top {
  align-items: flex-start;
}
.l7-control-container .l7-row.l7-bottom {
  align-items: flex-end;
}
.l7-control-container .l7-column {
  flex-direction: column;
}
.l7-control-container .l7-column.l7-left {
  align-items: flex-start;
}
.l7-control-container .l7-column.l7-right {
  align-items: flex-end;
}
.l7-button-control {
  min-width: 28px;
  height: 28px;
  background-color: #fff;
  border-width: 0;
  border-radius: 2px;
  outline: 0;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 6px;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.15);
  line-height: 16px;
}
.l7-button-control .l7-iconfont {
  fill: #595959;
  color: #595959;
  width: 16px;
  height: 16px;
}
.l7-button-control.l7-button-control--row {
  padding: 0 16px 0 13px;
}
.l7-button-control.l7-button-control--row * + .l7-button-control__text {
  margin-left: 8px;
}
.l7-button-control.l7-button-control--column {
  height: 44px;
  flex-direction: column;
}
.l7-button-control.l7-button-control--column .l7-iconfont {
  margin-top: 3px;
}
.l7-button-control.l7-button-control--column .l7-button-control__text {
  margin-top: 3px;
  font-size: 10px;
  -webkit-transform: scale(0.83333);
          transform: scale(0.83333);
}
.l7-button-control:not(:disabled):hover {
  background-color: #f3f3f3;
}
.l7-button-control:not(:disabled):active {
  background-color: #f3f3f3;
}
.l7-button-control:disabled {
  background-color: #fafafa;
  color: #bdbdbd;
  cursor: not-allowed;
}
.l7-button-control:disabled .l7-iconfont {
  fill: #bdbdbd;
  color: #bdbdbd;
}
.l7-button-control:disabled:hover {
  background-color: #fafafa;
}
.l7-button-control:disabled:active {
  background-color: #fafafa;
}
.l7-popper {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
  color: #595959;
}
.l7-popper.l7-popper-hide {
  display: none;
}
.l7-popper .l7-popper-content {
  min-height: 28px;
  background: #fff;
  border-radius: 2px;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.15);
}
.l7-popper .l7-popper-arrow {
  width: 0;
  height: 0;
  border-width: 4px;
  border-style: solid;
  border-color: transparent;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.15);
}
.l7-popper.l7-popper-left {
  flex-direction: row;
}
.l7-popper.l7-popper-left .l7-popper-arrow {
  border-left-color: #fff;
  margin: 10px 0;
}
.l7-popper.l7-popper-right {
  flex-direction: row-reverse;
}
.l7-popper.l7-popper-right .l7-popper-arrow {
  border-right-color: #fff;
  margin: 10px 0;
}
.l7-popper.l7-popper-top {
  flex-direction: column;
}
.l7-popper.l7-popper-top .l7-popper-arrow {
  border-top-color: #fff;
  margin: 0 10px;
}
.l7-popper.l7-popper-bottom {
  flex-direction: column-reverse;
}
.l7-popper.l7-popper-bottom .l7-popper-arrow {
  border-bottom-color: #fff;
  margin: 0 10px;
}
.l7-popper.l7-popper-start {
  align-items: flex-start;
}
.l7-popper.l7-popper-end {
  align-items: flex-end;
}
.l7-select-control--normal {
  padding: 4px 0;
}
.l7-select-control--normal .l7-select-control-item {
  display: flex;
  align-items: center;
  height: 24px;
  padding: 0 16px;
  font-size: 12px;
  line-height: 24px;
}
.l7-select-control--normal .l7-select-control-item > * + * {
  margin-left: 6px;
}
.l7-select-control--normal .l7-select-control-item input[type='checkbox'] {
  width: 14px;
  height: 14px;
}
.l7-select-control--normal .l7-select-control-item:hover {
  background-color: #f3f3f3;
}
.l7-select-control--image {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  box-sizing: content-box;
  max-width: 460px;
  max-height: 400px;
  margin: 12px 0 0 12px;
  overflow: hidden auto;
}
.l7-select-control--image .l7-select-control-item {
  position: relative;
  display: flex;
  flex: 0 0 calc((100% - (12px + 9px) * 2) / 3);
  flex-direction: column;
  justify-content: center;
  box-sizing: content-box;
  margin-right: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  font-size: 12px;
  border: 1px solid #fff;
  border-radius: 2px;
}
.l7-select-control--image .l7-select-control-item img {
  width: 100%;
  height: 80px;
}
.l7-select-control--image .l7-select-control-item input[type='checkbox'] {
  position: absolute;
  top: 0;
  right: 0;
}
.l7-select-control--image .l7-select-control-item .l7-select-control-item-row {
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 26px;
}
.l7-select-control--image .l7-select-control-item .l7-select-control-item-row > * + * {
  margin-left: 8px;
}
.l7-select-control--image .l7-select-control-item.l7-select-control-item-active {
  border-color: #0370fe;
}
.l7-select-control-item {
  cursor: pointer;
}
.l7-select-control-item input[type='checkbox'] {
  margin: 0;
  cursor: pointer;
}
.l7-select-control--multiple .l7-select-control-item:hover {
  background-color: transparent;
}
.l7-control-logo {
  width: 89px;
  height: 16px;
  -webkit-user-select: none;
     -moz-user-select: none;
      -ms-user-select: none;
          user-select: none;
}
.l7-control-logo img {
  height: 100%;
  width: 100%;
}
.l7-control-logo .l7-control-logo-link {
  display: block;
  cursor: pointer;
}
.l7-control-logo .l7-control-logo-link img {
  cursor: pointer;
}
.l7-control-mouse-location {
  background-color: #fff;
  border-radius: 2px;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.15);
  padding: 2px 4px;
  min-width: 130px;
}
.l7-control-zoom {
  overflow: hidden;
  border-radius: 2px;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.15);
}
.l7-control-zoom .l7-button-control {
  font-size: 16px;
  border-bottom: 1px solid #f0f0f0;
  border-radius: 0;
  box-shadow: 0 0 0;
}
.l7-control-zoom .l7-button-control .l7-iconfont {
  width: 14px;
  height: 14px;
}
.l7-control-zoom .l7-button-control:last-child {
  border-bottom: 0;
}
.l7-control-zoom .l7-control-zoom__number {
  color: #595959;
  padding: 0;
}
.l7-control-zoom .l7-control-zoom__number:hover {
  background-color: #fff;
}
.l7-control-scale {
  display: flex;
  flex-direction: column;
}
.l7-control-scale .l7-control-scale-line {
  box-sizing: border-box;
  padding: 2px 5px 1px;
  overflow: hidden;
  color: #595959;
  font-size: 10px;
  line-height: 1.1;
  white-space: nowrap;
  background: #fff;
  border: 2px solid #000;
  border-top: 0;
  transition: width 0.1s;
}
.l7-control-scale .l7-control-scale-line + .l7-control-scale .l7-control-scale-line {
  margin-top: -2px;
  border-top: 2px solid #777;
  border-bottom: none;
}
.l7-right .l7-control-scale {
  display: flex;
  align-items: flex-end;
}
.l7-right .l7-control-scale .l7-control-scale-line {
  text-align: right;
}
.l7-popup {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  display: flex;
  will-change: transform;
  pointer-events: none;
}
.l7-popup.l7-popup-hide {
  display: none;
}
.l7-popup .l7-popup-content {
  position: relative;
  padding: 16px;
  font-size: 14px;
  background: #fff;
  border-radius: 3px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}
.l7-popup .l7-popup-content .l7-popup-content__title {
  margin-bottom: 8px;
  font-weight: bold;
}
.l7-popup .l7-popup-content .l7-popup-close-button,
.l7-popup .l7-popup-content .l7-popup-content__title,
.l7-popup .l7-popup-content .l7-popup-content__panel {
  white-space: normal;
  -webkit-user-select: text;
     -moz-user-select: text;
      -ms-user-select: text;
          user-select: text;
  pointer-events: initial;
}
.l7-popup .l7-popup-content .l7-popup-close-button {
  position: absolute;
  top: 0;
  right: 0;
  width: 18px;
  height: 18px;
  padding: 0;
  font-size: 14px;
  line-height: 18px;
  text-align: center;
  background-color: transparent;
  border: 0;
  border-radius: 0 3px 0 0;
  cursor: pointer;
}
.l7-popup .l7-popup-tip {
  position: relative;
  z-index: 1;
  width: 0;
  height: 0;
  border: 10px solid transparent;
}
.l7-popup.l7-popup-anchor-bottom,
.l7-popup.l7-popup-anchor-bottom-left,
.l7-popup.l7-popup-anchor-bottom-right {
  flex-direction: column-reverse;
}
.l7-popup.l7-popup-anchor-bottom .l7-popup-tip,
.l7-popup.l7-popup-anchor-bottom-left .l7-popup-tip,
.l7-popup.l7-popup-anchor-bottom-right .l7-popup-tip {
  bottom: 1px;
}
.l7-popup.l7-popup-anchor-top,
.l7-popup.l7-popup-anchor-top-left,
.l7-popup.l7-popup-anchor-top-right {
  flex-direction: column;
}
.l7-popup.l7-popup-anchor-top .l7-popup-tip,
.l7-popup.l7-popup-anchor-top-left .l7-popup-tip,
.l7-popup.l7-popup-anchor-top-right .l7-popup-tip {
  top: 1px;
}
.l7-popup.l7-popup-anchor-left {
  flex-direction: row;
}
.l7-popup.l7-popup-anchor-right {
  flex-direction: row-reverse;
}
.l7-popup-anchor-top .l7-popup-tip {
  position: relative;
  align-self: center;
  border-top: none;
  border-bottom-color: #fff;
}
.l7-popup-anchor-top-left .l7-popup-tip {
  align-self: flex-start;
  border-top: none;
  border-bottom-color: #fff;
  border-left: none;
}
.l7-popup-anchor-top-right .l7-popup-tip {
  align-self: flex-end;
  border-top: none;
  border-right: none;
  border-bottom-color: #fff;
}
.l7-popup-anchor-bottom .l7-popup-tip {
  align-self: center;
  border-top-color: #fff;
  border-bottom: none;
}
.l7-popup-anchor-bottom-left .l7-popup-tip {
  align-self: flex-start;
  border-top-color: #fff;
  border-bottom: none;
  border-left: none;
}
.l7-popup-anchor-bottom-right .l7-popup-tip {
  align-self: flex-end;
  border-top-color: #fff;
  border-right: none;
  border-bottom: none;
}
.l7-popup-anchor-left .l7-popup-tip {
  align-self: center;
  border-right-color: #fff;
  border-left: none;
}
.l7-popup-anchor-right .l7-popup-tip {
  right: 1px;
  align-self: center;
  border-right: none;
  border-left-color: #fff;
}
.l7-popup-anchor-top-left .l7-popup-content {
  border-top-left-radius: 0;
}
.l7-popup-anchor-top-right .l7-popup-content {
  border-top-right-radius: 0;
}
.l7-popup-anchor-bottom-left .l7-popup-content {
  border-bottom-left-radius: 0;
}
.l7-popup-anchor-bottom-right .l7-popup-content {
  border-bottom-right-radius: 0;
}
.l7-popup-track-pointer {
  display: none;
}
.l7-popup-track-pointer * {
  -webkit-user-select: none;
     -moz-user-select: none;
      -ms-user-select: none;
          user-select: none;
  pointer-events: none;
}
.l7-map:hover .l7-popup-track-pointer {
  display: flex;
}
.l7-map:active .l7-popup-track-pointer {
  display: none;
}
.l7-layer-popup__row {
  font-size: 12px;
}
.l7-layer-popup__row + .l7-layer-popup__row {
  margin-top: 4px;
}
.l7-control-swipe {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 6;
  -webkit-transform: translate(-50%, -50%);
          transform: translate(-50%, -50%);
  touch-action: none;
}
.l7-control-swipe_hide {
  display: none;
}
.l7-control-swipe::before {
  position: absolute;
  top: -5000px;
  bottom: -5000px;
  left: 50%;
  z-index: -1;
  width: 4px;
  background: #fff;
  -webkit-transform: translate(-2px, 0);
          transform: translate(-2px, 0);
  content: '';
}
.l7-control-swipe.horizontal::before {
  inset: 50% -5000px auto;
  width: auto;
  height: 4px;
}
.l7-control-swipe__button {
  display: block;
  width: 28px;
  height: 28px;
  margin: 0;
  padding: 0;
  color: #595959;
  font-weight: bold;
  font-size: inherit;
  text-align: center;
  text-decoration: none;
  background-color: #fff;
  border: none;
  border-radius: 2px;
  outline: none;
}
.l7-control-swipe,
.l7-control-swipe__button {
  cursor: ew-resize;
}
.l7-control-swipe.horizontal,
.l7-control-swipe.horizontal button {
  cursor: ns-resize;
}
.l7-control-swipe::after,
.l7-control-swipe__button::before,
.l7-control-swipe__button::after {
  position: absolute;
  top: 25%;
  bottom: 25%;
  left: 50%;
  width: 2px;
  background: currentcolor;
  -webkit-transform: translate(-1px, 0);
          transform: translate(-1px, 0);
  content: '';
}
.l7-control-swipe__button::after {
  -webkit-transform: translateX(4px);
          transform: translateX(4px);
}
.l7-control-swipe__button::before {
  -webkit-transform: translateX(-6px);
          transform: translateX(-6px);
}
`);class Y2{constructor(e){m(this,"configService",void 0),m(this,"config",void 0),this.config=e}setContainer(e,n){this.configService=e.globalConfigService,e.mapConfig=W(W({},this.config),{},{id:n}),e.mapService=new(this.getServiceConstructor())(e)}getServiceConstructor(){throw new Error("Method not implemented.")}}var Xi={exports:{}},Z2=Xi.exports,hf;function G2(){return hf||(hf=1,(function(t,e){(function(n,r){t.exports=r()})(Z2,function(){function n(c){var h=[];return c.AMapUI&&h.push(r(c.AMapUI)),c.Loca&&h.push(i(c.Loca)),Promise.all(h)}function r(c){return new Promise(function(h,d){var p=[];if(c.plugins)for(var _=0;_<c.plugins.length;_+=1)s.AMapUI.plugins.indexOf(c.plugins[_])==-1&&p.push(c.plugins[_]);if(a.AMapUI===o.failed)d("前次请求 AMapUI 失败");else if(a.AMapUI===o.notload){a.AMapUI=o.loading,s.AMapUI.version=c.version||s.AMapUI.version,_=s.AMapUI.version;var g=document.body||document.head,A=document.createElement("script");A.type="text/javascript",A.src="https://webapi.amap.com/ui/"+_+"/main.js",A.onerror=function(T){a.AMapUI=o.failed,d("请求 AMapUI 失败")},A.onload=function(){if(a.AMapUI=o.loaded,p.length)window.AMapUI.loadUI(p,function(){for(var T=0,x=p.length;T<x;T++){var P=p[T].split("/").slice(-1)[0];window.AMapUI[P]=arguments[T]}for(h();u.AMapUI.length;)u.AMapUI.splice(0,1)[0]()});else for(h();u.AMapUI.length;)u.AMapUI.splice(0,1)[0]()},g.appendChild(A)}else a.AMapUI===o.loaded?c.version&&c.version!==s.AMapUI.version?d("不允许多个版本 AMapUI 混用"):p.length?window.AMapUI.loadUI(p,function(){for(var T=0,x=p.length;T<x;T++){var P=p[T].split("/").slice(-1)[0];window.AMapUI[P]=arguments[T]}h()}):h():c.version&&c.version!==s.AMapUI.version?d("不允许多个版本 AMapUI 混用"):u.AMapUI.push(function(T){T?d(T):p.length?window.AMapUI.loadUI(p,function(){for(var x=0,P=p.length;x<P;x++){var B=p[x].split("/").slice(-1)[0];window.AMapUI[B]=arguments[x]}h()}):h()})})}function i(c){return new Promise(function(h,d){if(a.Loca===o.failed)d("前次请求 Loca 失败");else if(a.Loca===o.notload){a.Loca=o.loading,s.Loca.version=c.version||s.Loca.version;var p=s.Loca.version,_=s.AMap.version.startsWith("2"),g=p.startsWith("2");if(_&&!g||!_&&g)d("JSAPI 与 Loca 版本不对应！！");else{_=s.key,g=document.body||document.head;var A=document.createElement("script");A.type="text/javascript",A.src="https://webapi.amap.com/loca?v="+p+"&key="+_,A.onerror=function(T){a.Loca=o.failed,d("请求 AMapUI 失败")},A.onload=function(){for(a.Loca=o.loaded,h();u.Loca.length;)u.Loca.splice(0,1)[0]()},g.appendChild(A)}}else a.Loca===o.loaded?c.version&&c.version!==s.Loca.version?d("不允许多个版本 Loca 混用"):h():c.version&&c.version!==s.Loca.version?d("不允许多个版本 Loca 混用"):u.Loca.push(function(T){T?d(T):d()})})}if(!window)throw Error("AMap JSAPI can only be used in Browser.");var o;(function(c){c.notload="notload",c.loading="loading",c.loaded="loaded",c.failed="failed"})(o||(o={}));var s={key:"",AMap:{version:"1.4.15",plugins:[]},AMapUI:{version:"1.1",plugins:[]},Loca:{version:"1.3.2"}},a={AMap:o.notload,AMapUI:o.notload,Loca:o.notload},u={AMapUI:[],Loca:[]},l=[],f=function(c){typeof c=="function"&&(a.AMap===o.loaded?c(window.AMap):l.push(c))};return{load:function(c){return new Promise(function(h,d){if(a.AMap==o.failed)d("");else if(a.AMap==o.notload){var p=c.key,_=c.version,g=c.plugins;p?(window.AMap&&location.host!=="lbs.amap.com"&&d("禁止多种API加载方式混用"),s.key=p,s.AMap.version=_||s.AMap.version,s.AMap.plugins=g||s.AMap.plugins,a.AMap=o.loading,_=document.body||document.head,window.___onAPILoaded=function(T){if(delete window.___onAPILoaded,T)a.AMap=o.failed,d(T);else for(a.AMap=o.loaded,n(c).then(function(){h(window.AMap)}).catch(d);l.length;)l.splice(0,1)[0]()},g=document.createElement("script"),g.type="text/javascript",g.src="https://webapi.amap.com/maps?callback=___onAPILoaded&v="+s.AMap.version+"&key="+p+"&plugin="+s.AMap.plugins.join(","),g.onerror=function(T){a.AMap=o.failed,d(T)},_.appendChild(g)):d("请填写key")}else if(a.AMap==o.loaded)if(c.key&&c.key!==s.key)d("多个不一致的 key");else if(c.version&&c.version!==s.AMap.version)d("不允许多个版本 JSAPI 混用");else{if(p=[],c.plugins)for(_=0;_<c.plugins.length;_+=1)s.AMap.plugins.indexOf(c.plugins[_])==-1&&p.push(c.plugins[_]);p.length?window.AMap.plugin(p,function(){n(c).then(function(){h(window.AMap)}).catch(d)}):n(c).then(function(){h(window.AMap)}).catch(d)}else if(c.key&&c.key!==s.key)d("多个不一致的 key");else if(c.version&&c.version!==s.AMap.version)d("不允许多个版本 JSAPI 混用");else{var A=[];if(c.plugins)for(_=0;_<c.plugins.length;_+=1)s.AMap.plugins.indexOf(c.plugins[_])==-1&&A.push(c.plugins[_]);f(function(){A.length?window.AMap.plugin(A,function(){n(c).then(function(){h(window.AMap)}).catch(d)}):n(c).then(function(){h(window.AMap)}).catch(d)})}})},reset:function(){delete window.AMap,delete window.AMapUI,delete window.Loca,s={key:"",AMap:{version:"1.4.15",plugins:[]},AMapUI:{version:"1.1",plugins:[]},Loca:{version:"1.3.2"}},a={AMap:o.notload,AMapUI:o.notload,Loca:o.notload},u={AMap:[],AMapUI:[],Loca:[]}}}})})(Xi)),Xi.exports}var K2=G2();const q2=Gt(K2);class Q2{constructor(e){m(this,"size",1e4),this.size=e||1e4}setSize(e){this.size=e}getSize(){return[this.size,this.size]}mercatorXfromLng(e){return(180+e)/360*this.size}mercatorYfromLat(e){return(1-(180-180/Math.PI*Math.log(Math.tan(Math.PI/4+e*Math.PI/360)))/360)*this.size}lngFromMercatorX(e){return e/this.size*360-180}latFromMercatorY(e){const n=180-(1-e/this.size)*360;return 360/Math.PI*Math.atan(Math.exp(n*Math.PI/180))-90}project(e){const n=this.mercatorXfromLng(e[0]),r=this.mercatorYfromLat(e[1]);return[n,r]}unproject(e){const n=this.lngFromMercatorX(e[0]),r=this.latFromMercatorY(e[1]);return[n,r]}}const J2=12;class e3{constructor(e){m(this,"map",void 0),m(this,"simpleMapCoord",new Q2),m(this,"bgColor","rgba(0.0, 0.0, 0.0, 0.0)"),m(this,"config",void 0),m(this,"configService",void 0),m(this,"coordinateSystemService",void 0),m(this,"eventEmitter",void 0),m(this,"markerContainer",void 0),m(this,"mapContainer",void 0),m(this,"cameraChangedCallback",void 0),m(this,"pendingHandlers",[]),this.config=e.mapConfig,this.configService=e.globalConfigService,this.coordinateSystemService=e.coordinateSystemService,this.eventEmitter=new ot.EventEmitter}onCameraChanged(e){this.cameraChangedCallback=e}updateView(e){var n;this.emit("mapchange"),this.viewport.syncWithMapCamera({bearing:e.bearing,center:e.center,viewportHeight:e.viewportHeight,pitch:e.pitch,viewportWidth:e.viewportWidth,zoom:e.zoom}),this.updateCoordinateSystemService(),(n=this.cameraChangedCallback)===null||n===void 0||n.call(this,this.viewport)}updateCoordinateSystemService(){const{offsetCoordinate:e=!0}=this.config;this.viewport.getZoom()>J2&&e?this.coordinateSystemService.setCoordinateSystem(io.LNGLAT_OFFSET):this.coordinateSystemService.setCoordinateSystem(io.LNGLAT)}creatMapContainer(e){let n;return typeof e=="string"?n=document.getElementById(e):n=e,n}getMapStyleValue(e){var n;return(n=this.getMapStyleConfig()[e])!==null&&n!==void 0?n:e}setBgColor(e){this.bgColor=e}getMapContainer(){return this.mapContainer}getMarkerContainer(){return this.markerContainer}getOverlayContainer(){}getCanvasOverlays(){}bindPendingEvents(){if(this.pendingHandlers.length===0)return;const e=this.pendingHandlers.slice();this.pendingHandlers=[],e.forEach(({type:n,handler:r})=>{this.on(n,r)})}emit(e,...n){this.eventEmitter.emit(e,...n)}once(e,n){this.eventEmitter.once(e,n)}meterToCoord(e,n){return 1}destroy(){this.eventEmitter.removeAllListeners()}}function wd(t,e){if(!{}.isPrototypeOf.call(e.prototype,t))throw new TypeError("Cannot call a class as a function")}function t3(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,Wh(r.key),r)}}function Ud(t,e,n){return e&&t3(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function Lr(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function n3(t,e){if(e&&(Qn(e)=="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Lr(t)}function aa(t){return aa=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},aa(t)}function ua(t,e){return ua=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,r){return n.__proto__=r,n},ua(t,e)}function r3(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&ua(t,e)}function i3(t,e){var n=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(n==null||n===(typeof Symbol<"u"&&[][Symbol.iterator])||n===[]["@@iterator"]))return t;if(n!=null){var r,i,o,s,a=[],u=!0,l=!1;try{if(o=(n=n.call(t)).next,e===0){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=o.call(n)).done)&&(a.push(r.value),a.length!==e);u=!0);}catch(f){l=!0,i=f}finally{try{if(!u&&(s=n.return)!=null&&(s=s.call(n),Object(s)!==s))return}finally{if(l)throw i}}return a}}function df(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,r=Array(e);n<e;n++)r[n]=t[n];return r}function o3(t,e){if(t){if(typeof t=="string")return df(t,e);var n={}.toString.call(t).slice(8,-1);return n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set"?Array.from(t):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?df(t,e):void 0}}function s3(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Tt(t,e){return i3(t,e)||o3(t,e)||s3()}function Hr(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function Wi(t,e){var n=Da([],e,t);return Bm(n,n,1/n[3]),n}function Sn(t,e){if(!t)throw new Error(e||"viewport-mercator-project: assertion failed.")}var Pt=Math.PI,kd=Pt/4,ln=Pt/180,pf=180/Pt,Xa=512,_f=4003e4,a3=1.5;function zd(t){return Math.pow(2,t)}function ms(t,e){var n=Tt(t,2),r=n[0],i=n[1];Sn(Number.isFinite(r)&&Number.isFinite(e)),Sn(Number.isFinite(i)&&i>=-90&&i<=90,"invalid latitude"),e*=Xa;var o=r*ln,s=i*ln,a=e*(o+Pt)/(2*Pt),u=e*(Pt-Math.log(Math.tan(kd+s*.5)))/(2*Pt);return[a,u]}function vf(t,e){var n=Tt(t,2),r=n[0],i=n[1];e*=Xa;var o=r/e*(2*Pt)-Pt,s=2*(Math.atan(Math.exp(Pt-i/e*(2*Pt)))-kd);return[o*pf,s*pf]}function u3(t){var e=t.latitude,n=t.longitude,r=t.zoom,i=t.scale,o=t.highPrecision,s=o===void 0?!1:o;i=i!==void 0?i:zd(r),Sn(Number.isFinite(e)&&Number.isFinite(n)&&Number.isFinite(i));var a={},u=Xa*i,l=Math.cos(e*ln),f=u/360,c=f/l,h=u/_f/l;if(a.pixelsPerMeter=[h,-h,h],a.metersPerPixel=[1/h,-1/h,1/h],a.pixelsPerDegree=[f,-c,h],a.degreesPerPixel=[1/f,-1/c,1/h],s){var d=ln*Math.tan(e*ln)/l,p=f*d/2,_=u/_f*d,g=_/c*h;a.pixelsPerDegree2=[0,-p,_],a.pixelsPerMeter2=[g,0,g]}return a}function l3(t){var e=t.height,n=t.pitch,r=t.bearing,i=t.altitude,o=t.center,s=o===void 0?null:o,a=Hr();return oo(a,a,[0,0,-i]),so(a,a,[1,1,1/e]),Ba(a,a,-n*ln),Zh(a,a,r*ln),so(a,a,[1,-1,1]),s&&oo(a,a,Mm([],s)),a}function c3(t){var e=t.width,n=t.height,r=t.altitude,i=r===void 0?a3:r,o=t.pitch,s=o===void 0?0:o,a=t.nearZMultiplier,u=a===void 0?1:a,l=t.farZMultiplier,f=l===void 0?1:l,c=s*ln,h=Math.atan(.5/i),d=Math.sin(h)*i/Math.sin(Math.PI/2-c-h),p=Math.cos(Math.PI/2-c)*d+i;return{fov:2*Math.atan(n/2/i),aspect:e/n,focalDistance:i,near:u,far:p*f}}function f3(t){var e=t.width,n=t.height,r=t.pitch,i=t.altitude,o=t.nearZMultiplier,s=t.farZMultiplier,a=c3({width:e,height:n,altitude:i,pitch:r,nearZMultiplier:o,farZMultiplier:s}),u=a.fov,l=a.aspect,f=a.near,c=a.far,h=Im([],u,l,f,c);return h}function h3(t,e){var n=Tt(t,3),r=n[0],i=n[1],o=n[2],s=o===void 0?0:o;return Sn(Number.isFinite(r)&&Number.isFinite(i)&&Number.isFinite(s)),Wi(e,[r,i,s,1])}function Vd(t,e){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,r=Tt(t,3),i=r[0],o=r[1],s=r[2];if(Sn(Number.isFinite(i)&&Number.isFinite(o),"invalid pixel coordinate"),Number.isFinite(s)){var a=Wi(e,[i,o,s,1]);return a}var u=Wi(e,[i,o,0,1]),l=Wi(e,[i,o,1,1]),f=u[2],c=l[2],h=f===c?0:((n||0)-f)/(c-f);return wm([],u,l,h)}var gf=Hr(),d3=(function(){function t(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.width,r=e.height,i=e.viewMatrix,o=i===void 0?gf:i,s=e.projectionMatrix,a=s===void 0?gf:s;wd(this,t),this.width=n||1,this.height=r||1,this.scale=1,this.pixelsPerMeter=1,this.viewMatrix=o,this.projectionMatrix=a;var u=Hr();Yn(u,u,this.projectionMatrix),Yn(u,u,this.viewMatrix),this.viewProjectionMatrix=u;var l=Hr();so(l,l,[this.width/2,-this.height/2,1]),oo(l,l,[1,-1,0]),Yn(l,l,this.viewProjectionMatrix);var f=$h(Hr(),l);if(!f)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=l,this.pixelUnprojectionMatrix=f,this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}return Ud(t,[{key:"equals",value:function(n){return n instanceof t?n.width===this.width&&n.height===this.height&&xl(n.projectionMatrix,this.projectionMatrix)&&xl(n.viewMatrix,this.viewMatrix):!1}},{key:"project",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.topLeft,o=i===void 0?!0:i,s=this.projectPosition(n),a=h3(s,this.pixelProjectionMatrix),u=Tt(a,2),l=u[0],f=u[1],c=o?f:this.height-f;return n.length===2?[l,c]:[l,c,a[2]]}},{key:"unproject",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.topLeft,o=i===void 0?!0:i,s=r.targetZ,a=Tt(n,3),u=a[0],l=a[1],f=a[2],c=o?l:this.height-l,h=s&&s*this.pixelsPerMeter,d=Vd([u,c,f],this.pixelUnprojectionMatrix,h),p=this.unprojectPosition(d),_=Tt(p,3),g=_[0],A=_[1],T=_[2];return Number.isFinite(f)?[g,A,T]:Number.isFinite(s)?[g,A,s]:[g,A]}},{key:"projectPosition",value:function(n){var r=this.projectFlat(n),i=Tt(r,2),o=i[0],s=i[1],a=(n[2]||0)*this.pixelsPerMeter;return[o,s,a]}},{key:"unprojectPosition",value:function(n){var r=this.unprojectFlat(n),i=Tt(r,2),o=i[0],s=i[1],a=(n[2]||0)/this.pixelsPerMeter;return[o,s,a]}},{key:"projectFlat",value:function(n){return arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.scale,n}},{key:"unprojectFlat",value:function(n){return arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.scale,n}}]),t})();function p3(t){var e=t.width,n=t.height,r=t.bounds,i=t.minExtent,o=i===void 0?0:i,s=t.maxZoom,a=s===void 0?24:s,u=t.padding,l=u===void 0?0:u,f=t.offset,c=f===void 0?[0,0]:f,h=Tt(r,2),d=Tt(h[0],2),p=d[0],_=d[1],g=Tt(h[1],2),A=g[0],T=g[1];if(Number.isFinite(l)){var x=l;l={top:x,bottom:x,left:x,right:x}}else Sn(Number.isFinite(l.top)&&Number.isFinite(l.bottom)&&Number.isFinite(l.left)&&Number.isFinite(l.right));var P=new la({width:e,height:n,longitude:0,latitude:0,zoom:0}),B=P.project([p,T]),D=P.project([A,_]),k=[Math.max(Math.abs(D[0]-B[0]),o),Math.max(Math.abs(D[1]-B[1]),o)],z=[e-l.left-l.right-Math.abs(c[0])*2,n-l.top-l.bottom-Math.abs(c[1])*2];Sn(z[0]>0&&z[1]>0);var K=z[0]/k[0],H=z[1]/k[1],w=(l.right-l.left)/2/K,v=(l.bottom-l.top)/2/H,C=[(D[0]+B[0])/2+w,(D[1]+B[1])/2+v],I=P.unproject(C),$=P.zoom+Math.log2(Math.abs(Math.min(K,H)));return{longitude:I[0],latitude:I[1],zoom:Math.min($,a)}}var la=(function(t){r3(e,t);function e(){var n,r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=r.width,o=r.height,s=r.latitude,a=s===void 0?0:s,u=r.longitude,l=u===void 0?0:u,f=r.zoom,c=f===void 0?0:f,h=r.pitch,d=h===void 0?0:h,p=r.bearing,_=p===void 0?0:p,g=r.altitude,A=g===void 0?1.5:g,T=r.nearZMultiplier,x=r.farZMultiplier;wd(this,e),i=i||1,o=o||1;var P=zd(c);A=Math.max(.75,A);var B=ms([l,a],P);B[2]=0;var D=f3({width:i,height:o,pitch:d,altitude:A,nearZMultiplier:T||1/o,farZMultiplier:x||1.01}),k=l3({height:o,center:B,pitch:d,bearing:_,altitude:A});return n=n3(this,aa(e).call(this,{width:i,height:o,viewMatrix:k,projectionMatrix:D})),n.latitude=a,n.longitude=l,n.zoom=c,n.pitch=d,n.bearing=_,n.altitude=A,n.scale=P,n.center=B,n.pixelsPerMeter=u3(Lr(Lr(n))).pixelsPerMeter[2],Object.freeze(Lr(Lr(n))),n}return Ud(e,[{key:"projectFlat",value:function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.scale;return ms(r,i)}},{key:"unprojectFlat",value:function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.scale;return vf(r,i)}},{key:"getMapCenterByLngLatPosition",value:function(r){var i=r.lngLat,o=r.pos,s=Vd(o,this.pixelUnprojectionMatrix),a=ms(i,this.scale),u=rn([],a,Lm([],s)),l=rn([],this.center,u);return vf(l,this.scale)}},{key:"getLocationAtPoint",value:function(r){var i=r.lngLat,o=r.pos;return this.getMapCenterByLngLatPosition({lngLat:i,pos:o})}},{key:"fitBounds",value:function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=this.width,s=this.height,a=p3(Object.assign({width:o,height:s,bounds:r},i)),u=a.longitude,l=a.latitude,f=a.zoom;return new e({width:o,height:s,longitude:u,latitude:l,zoom:f})}}]),e})(d3);class _3{constructor(){m(this,"viewport",new la)}syncWithMapCamera(e){const{center:n,zoom:r,pitch:i,bearing:o,viewportHeight:s,viewportWidth:a}=e,u={width:this.viewport.width,height:this.viewport.height,longitude:this.viewport.center[0],latitude:this.viewport.center[1],zoom:this.viewport.zoom,pitch:this.viewport.pitch,bearing:this.viewport.bearing};this.viewport=new la(W(W({},u),{},{width:a,height:s,longitude:n&&n[0],latitude:n&&n[1],zoom:r,pitch:i,bearing:o}))}getZoom(){return this.viewport.zoom}getZoomScale(){return Math.pow(2,this.getZoom())}getCenter(){return[this.viewport.longitude,this.viewport.latitude]}getProjectionMatrix(){return this.viewport.projectionMatrix}getModelMatrix(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}getViewMatrix(){return this.viewport.viewMatrix}getViewMatrixUncentered(){return this.viewport.viewMatrixUncentered}getViewProjectionMatrix(){return this.viewport.viewProjectionMatrix}getViewProjectionMatrixUncentered(){return this.viewport.viewProjectionMatrix}getFocalDistance(){return 1}projectFlat(e,n){return this.viewport.projectFlat(e,n)}}let v3=(function(t){return t.GAODE="GAODE",t.MAPBOX="MAPBOX",t.DEFAULT="DEFAUlTMAP",t.SIMPLE="SIMPLE",t.GLOBEL="GLOBEL",t})({});function mf(t={}){const e={top:0,right:0,bottom:0,left:0};if(typeof t=="number")return{top:t,right:t,bottom:t,left:t};if(Array.isArray(t)){if(t.length===4)return{top:t[0],right:t[1],bottom:t[2],left:t[3]};if(t.length===2)return{top:t[0],right:t[1],bottom:t[0],left:t[1]}}return W(W({},e),t)}const g3={normal:"amap://styles/normal",light:"amap://styles/light",dark:"amap://styles/dark",blank:"amap://styles/blank",fresh:"amap://styles/fresh",grey:"amap://styles/grey",graffiti:"amap://styles/graffiti",macaron:"amap://styles/macaron",darkblue:"amap://styles/darkblue",wine:"amap://styles/wine"},m3=["id","style","minZoom","maxZoom","token","mapInstance","plugin"];function E3(t,e){var n=typeof my<"u"&&!!my&&typeof my.showToast=="function"&&my.isFRM!==!0,r=typeof wx<"u"&&wx!==null&&(typeof wx.request<"u"||typeof wx.miniProgram<"u");if(!(n||r)&&(e||(e=document),!!e)){var i=e.head||e.getElementsByTagName("head")[0];if(!i){i=e.createElement("head");var o=e.body||e.getElementsByTagName("body")[0];o?o.parentNode.insertBefore(i,o):e.documentElement.appendChild(i)}var s=e.createElement("style");return s.type="text/css",s.styleSheet?s.styleSheet.cssText=t:s.appendChild(e.createTextNode(t)),i.appendChild(s),s}}E3(`.amap-logo {
  display: none !important;
}

.amap-copyright {
  display: none !important;
}

.amap-overlays {
  z-index: 3 !important;
}
`);const y3="2.0",vn=1,A3="f59bcf249433f8b05caaee19f349b3d7";window.forceWebGL=!0;const Ef={contextmenu:"rightclick",camerachange:"viewchange"};class T3 extends e3{constructor(...e){super(...e),m(this,"viewport",new _3),m(this,"version",v3.GAODE),m(this,"handleCameraChanged",()=>{const n=this.getViewState();this.updateView(n)})}getType(){return"amap"}init(){var e=this;return Y(function*(){const n=e.config,{id:r,style:i="light",minZoom:o=0,maxZoom:s=24,token:a,mapInstance:u,plugin:l=[]}=n,f=Ut(n,m3);if(!(window.AMap||u)){const c=a||A3;a||console.warn(`%c${e.configService.getSceneWarninfo("MapToken")} 使用默认 Key，生产环境请配置自己的高德地图 Key！`,"color: #873bf4;font-weigh:900;font-size: 14px;"),l.push("Map3D"),yield q2.load({key:c,version:y3,plugins:l})}if(u)e.map=u,e.mapContainer=e.map.getContainer(),e.map.on("viewchange",e.handleCameraChanged);else{const c=W({mapStyle:e.getMapStyleValue(i),zooms:[o,s],viewMode:"3D"},f);if(c.zoom&&(c.zoom+=vn),!r)throw Error("No container id specified");window.forceWebGL=!0,e.mapContainer=e.creatMapContainer(r);const h=new AMap.Map(e.mapContainer,c);e.map=h,h.on("viewchange",e.handleCameraChanged)}e.syncInitViewPort(),e.bindPendingEvents()})()}syncInitViewPort(){const e=this.getViewState();this.updateView(e)}getViewState(){const{center:e,zoom:n}=S3(this.map);return{center:e,viewportWidth:this.map.getContainer().clientWidth,viewportHeight:this.map.getContainer().clientHeight,bearing:-this.map.getRotation(),pitch:this.map.getPitch(),zoom:n-vn}}creatMapContainer(e){const n=super.creatMapContainer(e);n&&getComputedStyle(n).position==="static"&&(n.style.position="relative"),n&&n.clientHeight===0&&(n.style.height="300px");const r=document.createElement("div");return r.style.cssText+=`
       position: absolute;
       top: 0;
       height: 100%;
       width: 100%;
     `,r.id=Le.uniqueId("l7_amap_div"),n.appendChild(r),r}getContainer(){return this.map.getContainer()}addMarkerContainer(){if(!this.map)return;const e=this.map.getContainer();if(e!==null){const n=e.getElementsByClassName("amap-maps")[0];n.style.zIndex="auto",this.markerContainer=oe.create("div","l7-marker-container2",n)}}getMarkerContainer(){return this.markerContainer}getCanvasOverlays(){var e;return(e=this.mapContainer)===null||e===void 0?void 0:e.querySelector(".amap-overlays")}on(e,n){if(vl.indexOf(e)!==-1)this.eventEmitter.on(e,n);else{if(!this.map){this.pendingHandlers.push({type:e,handler:n});return}this.map.on(Ef[e]||e,n)}}off(e,n){if(vl.indexOf(e)!==-1)this.eventEmitter.off(e,n);else{if(!this.map){this.pendingHandlers=this.pendingHandlers.filter(r=>!(r.type===e&&r.handler===n));return}this.map.off(Ef[e]||e,n)}}getSize(){const e=this.map.getSize();return[e.getWidth(),e.getHeight()]}getMinZoom(){return this.map.getZooms()[0]-vn}getMaxZoom(){return this.map.getZooms()[1]-vn}getZoom(){return this.map.getZoom()-vn}getCenter(e){if(e!=null&&e.padding){const r=this.getCenter(),i=mf(e.padding),o=this.lngLatToPixel([r.lng,r.lat]),s=[(i.right-i.left)/2,(i.bottom-i.top)/2];return this.pixelToLngLat([o.x-s[0],o.y-s[1]])}const n=this.map.getCenter();return{lng:n.getLng(),lat:n.getLat()}}getPitch(){return this.map.getPitch()}getRotation(){return 360-this.map.getRotation()}getBounds(){const e=this.map.getBounds(),n=e.getNorthEast(),r=e.getSouthWest(),i=this.getCenter(),o=i.lng>n.getLng()||i.lng<r.getLng()?180-n.getLng():n.getLng();return[[i.lng<r.getLng()?r.getLng()-180:r.getLng(),r.getLat()],[o,n.getLat()]]}getMapContainer(){return this.mapContainer}getMapCanvasContainer(){var e;return(e=this.map.getContainer())===null||e===void 0?void 0:e.getElementsByClassName("amap-maps")[0]}getMapStyleConfig(){return g3}getMapStyleValue(e){return this.getMapStyleConfig()[e]||e}getMapStyle(){return this.map.getMapStyle()}setMapStyle(e){this.map.setMapStyle(this.getMapStyleValue(e))}setRotation(e){return this.map.setRotation(e)}zoomIn(){this.map.zoomIn()}zoomOut(){this.map.zoomOut()}panTo(e){this.map.panTo(e)}panBy(e=0,n=0){this.map.panBy(e,n)}fitBounds(e,n){const r=!n||typeof n!="object"||!("animate"in n)?!0:!n.animate;this.map.setBounds(new AMap.Bounds([e[0][0],e[0][1],e[1][0],e[1][1]]),r)}setZoomAndCenter(e,n){this.map.setZoomAndCenter(e+vn,n)}setCenter(e,n){if(n!=null&&n.padding){const r=mf(n.padding),i=this.lngLatToPixel(e),o=[(r.right-r.left)/2,(r.bottom-r.top)/2],s=this.pixelToLngLat([i.x+o[0],i.y+o[1]]);this.map.setCenter([s.lng,s.lat])}else this.map.setCenter(e)}setPitch(e){return this.map.setPitch(e)}setZoom(e){return this.map.setZoom(e+vn)}setMaxZoom(e){console.warn("AMap setMaxZoom: setZooms API not available in current version")}setMinZoom(e){console.warn("AMap setMinZoom: setZooms API not available in current version")}setMapStatus(e){this.map.setStatus(e)}meterToCoord(e,n){const r=AMap.GeometryUtil.distance(new AMap.LngLat(...e),new AMap.LngLat(...n)),[i,o]=jo(...e),[s,a]=jo(...n);return Math.sqrt(Math.pow(i-s,2)+Math.pow(o-a,2))/r}pixelToLngLat(e){const n=this.map.pixelToLngLat(new AMap.Pixel(e[0],e[1]));return{lng:n.getLng(),lat:n.getLat()}}lngLatToPixel(e){const n=this.map.lnglatToPixel(e);return{x:n.getX(),y:n.getY()}}containerToLngLat(e){const n=new AMap.Pixel(e[0],e[1]),r=this.map.containerToLngLat(n);return{lng:r==null?void 0:r.getLng(),lat:r==null?void 0:r.getLat()}}lngLatToContainer(e){const n=this.map.lngLatToContainer(e);return{x:n.getX(),y:n.getY()}}lngLatToMercator([e,n],r){const[i,o]=jo(e,n);return{x:i,y:o,z:r}}getModelMatrix(e,n,r,i=[1,1,1]){const o=this.viewport.projectFlat(e),s=Fa();return oo(s,s,Ot(o[0],o[1],n)),so(s,s,Ot(i[0],i[1],i[2])),Ba(s,s,r[0]),Yh(s,s,r[1]),Zh(s,s,r[2]),s}exportMap(e){var n;const r=(n=this.getContainer())===null||n===void 0?void 0:n.getElementsByClassName("amap-layer")[0];if(console.log("renderCanvas",r),!r)throw new Error("地图尚未初始化完成，无法导出图片");return e==="jpg"?r==null?void 0:r.toDataURL("image/jpeg"):r==null?void 0:r.toDataURL("image/png")}destroy(){var e;super.destroy(),(e=this.mapContainer)===null||e===void 0||(e=e.parentNode)===null||e===void 0||e.removeChild(this.mapContainer),this.markerContainer&&this.markerContainer.parentNode&&this.markerContainer.parentNode.removeChild(this.markerContainer),delete window.initAMap;const n=document.getElementById("amap-script");n&&document.head.removeChild(n),this.map&&this.map.destroy()}}function S3(t){const e=t._view.getOptions(),n=e.center,r=e.zoom;return{center:n,zoom:r}}class R3 extends Y2{getServiceConstructor(){return T3}}const mx=R3;function St(t){return t==null}var C3=function(t,e,n){return t<e?e:t>n?n:t};function Hn(t){return typeof t=="number"}var ca=function(t,e){return ca=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(n[i]=r[i])},ca(t,e)};function Ne(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");ca(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}var Ie=function(){return Ie=Object.assign||function(e){for(var n,r=1,i=arguments.length;r<i;r++){n=arguments[r];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},Ie.apply(this,arguments)};function x3(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]]);return n}function Zn(t,e,n,r){function i(o){return o instanceof n?o:new n(function(s){s(o)})}return new(n||(n=Promise))(function(o,s){function a(f){try{l(r.next(f))}catch(c){s(c)}}function u(f){try{l(r.throw(f))}catch(c){s(c)}}function l(f){f.done?o(f.value):i(f.value).then(a,u)}l((r=r.apply(t,e||[])).next())})}function Gn(t,e){var n={label:0,sent:function(){if(o[0]&1)throw o[1];return o[1]},trys:[],ops:[]},r,i,o,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(l){return function(f){return u([l,f])}}function u(l){if(r)throw new TypeError("Generator is already executing.");for(;s&&(s=0,l[0]&&(n=0)),n;)try{if(r=1,i&&(o=l[0]&2?i.return:l[0]?i.throw||((o=i.return)&&o.call(i),0):i.next)&&!(o=o.call(i,l[1])).done)return o;switch(i=0,o&&(l=[l[0]&2,o.value]),l[0]){case 0:case 1:o=l;break;case 4:return n.label++,{value:l[1],done:!1};case 5:n.label++,i=l[1],l=[0];continue;case 7:l=n.ops.pop(),n.trys.pop();continue;default:if(o=n.trys,!(o=o.length>0&&o[o.length-1])&&(l[0]===6||l[0]===2)){n=0;continue}if(l[0]===3&&(!o||l[1]>o[0]&&l[1]<o[3])){n.label=l[1];break}if(l[0]===6&&n.label<o[1]){n.label=o[1],o=l;break}if(o&&n.label<o[2]){n.label=o[2],n.ops.push(l);break}o[2]&&n.ops.pop(),n.trys.pop();continue}l=e.call(t,n)}catch(f){l=[6,f],i=0}finally{r=o=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function Rn(t){var e=typeof Symbol=="function"&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function It(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),i,o=[],s;try{for(;(e===void 0||e-- >0)&&!(i=r.next()).done;)o.push(i.value)}catch(a){s={error:a}}finally{try{i&&!i.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return o}function xr(t,e,n){if(n||arguments.length===2)for(var r=0,i=e.length,o;r<i;r++)(o||!(r in e))&&(o||(o=Array.prototype.slice.call(e,0,r)),o[r]=e[r]);return t.concat(o||Array.prototype.slice.call(e))}var Es={exports:{}},yf;function b3(){return yf||(yf=1,(function(t){var e=Object.prototype.hasOwnProperty,n="~";function r(){}Object.create&&(r.prototype=Object.create(null),new r().__proto__||(n=!1));function i(u,l,f){this.fn=u,this.context=l,this.once=f||!1}function o(u,l,f,c,h){if(typeof f!="function")throw new TypeError("The listener must be a function");var d=new i(f,c||u,h),p=n?n+l:l;return u._events[p]?u._events[p].fn?u._events[p]=[u._events[p],d]:u._events[p].push(d):(u._events[p]=d,u._eventsCount++),u}function s(u,l){--u._eventsCount===0?u._events=new r:delete u._events[l]}function a(){this._events=new r,this._eventsCount=0}a.prototype.eventNames=function(){var l=[],f,c;if(this._eventsCount===0)return l;for(c in f=this._events)e.call(f,c)&&l.push(n?c.slice(1):c);return Object.getOwnPropertySymbols?l.concat(Object.getOwnPropertySymbols(f)):l},a.prototype.listeners=function(l){var f=n?n+l:l,c=this._events[f];if(!c)return[];if(c.fn)return[c.fn];for(var h=0,d=c.length,p=new Array(d);h<d;h++)p[h]=c[h].fn;return p},a.prototype.listenerCount=function(l){var f=n?n+l:l,c=this._events[f];return c?c.fn?1:c.length:0},a.prototype.emit=function(l,f,c,h,d,p){var _=n?n+l:l;if(!this._events[_])return!1;var g=this._events[_],A=arguments.length,T,x;if(g.fn){switch(g.once&&this.removeListener(l,g.fn,void 0,!0),A){case 1:return g.fn.call(g.context),!0;case 2:return g.fn.call(g.context,f),!0;case 3:return g.fn.call(g.context,f,c),!0;case 4:return g.fn.call(g.context,f,c,h),!0;case 5:return g.fn.call(g.context,f,c,h,d),!0;case 6:return g.fn.call(g.context,f,c,h,d,p),!0}for(x=1,T=new Array(A-1);x<A;x++)T[x-1]=arguments[x];g.fn.apply(g.context,T)}else{var P=g.length,B;for(x=0;x<P;x++)switch(g[x].once&&this.removeListener(l,g[x].fn,void 0,!0),A){case 1:g[x].fn.call(g[x].context);break;case 2:g[x].fn.call(g[x].context,f);break;case 3:g[x].fn.call(g[x].context,f,c);break;case 4:g[x].fn.call(g[x].context,f,c,h);break;default:if(!T)for(B=1,T=new Array(A-1);B<A;B++)T[B-1]=arguments[B];g[x].fn.apply(g[x].context,T)}}return!0},a.prototype.on=function(l,f,c){return o(this,l,f,c,!1)},a.prototype.once=function(l,f,c){return o(this,l,f,c,!0)},a.prototype.removeListener=function(l,f,c,h){var d=n?n+l:l;if(!this._events[d])return this;if(!f)return s(this,d),this;var p=this._events[d];if(p.fn)p.fn===f&&(!h||p.once)&&(!c||p.context===c)&&s(this,d);else{for(var _=0,g=[],A=p.length;_<A;_++)(p[_].fn!==f||h&&!p[_].once||c&&p[_].context!==c)&&g.push(p[_]);g.length?this._events[d]=g.length===1?g[0]:g:s(this,d)}return this},a.prototype.removeAllListeners=function(l){var f;return l?(f=n?n+l:l,this._events[f]&&s(this,f)):(this._events=new r,this._eventsCount=0),this},a.prototype.off=a.prototype.removeListener,a.prototype.addListener=a.prototype.on,a.prefixed=n,a.EventEmitter=a,t.exports=a})(Es)),Es.exports}var I3=b3();const Hd=Gt(I3);var b;(function(t){t[t.DEPTH_BUFFER_BIT=256]="DEPTH_BUFFER_BIT",t[t.STENCIL_BUFFER_BIT=1024]="STENCIL_BUFFER_BIT",t[t.COLOR_BUFFER_BIT=16384]="COLOR_BUFFER_BIT",t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ZERO=0]="ZERO",t[t.ONE=1]="ONE",t[t.SRC_COLOR=768]="SRC_COLOR",t[t.ONE_MINUS_SRC_COLOR=769]="ONE_MINUS_SRC_COLOR",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.DST_ALPHA=772]="DST_ALPHA",t[t.ONE_MINUS_DST_ALPHA=773]="ONE_MINUS_DST_ALPHA",t[t.DST_COLOR=774]="DST_COLOR",t[t.ONE_MINUS_DST_COLOR=775]="ONE_MINUS_DST_COLOR",t[t.SRC_ALPHA_SATURATE=776]="SRC_ALPHA_SATURATE",t[t.CONSTANT_COLOR=32769]="CONSTANT_COLOR",t[t.ONE_MINUS_CONSTANT_COLOR=32770]="ONE_MINUS_CONSTANT_COLOR",t[t.CONSTANT_ALPHA=32771]="CONSTANT_ALPHA",t[t.ONE_MINUS_CONSTANT_ALPHA=32772]="ONE_MINUS_CONSTANT_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.FUNC_SUBTRACT=32778]="FUNC_SUBTRACT",t[t.FUNC_REVERSE_SUBTRACT=32779]="FUNC_REVERSE_SUBTRACT",t[t.BLEND_EQUATION=32777]="BLEND_EQUATION",t[t.BLEND_EQUATION_RGB=32777]="BLEND_EQUATION_RGB",t[t.BLEND_EQUATION_ALPHA=34877]="BLEND_EQUATION_ALPHA",t[t.BLEND_DST_RGB=32968]="BLEND_DST_RGB",t[t.BLEND_SRC_RGB=32969]="BLEND_SRC_RGB",t[t.BLEND_DST_ALPHA=32970]="BLEND_DST_ALPHA",t[t.BLEND_SRC_ALPHA=32971]="BLEND_SRC_ALPHA",t[t.BLEND_COLOR=32773]="BLEND_COLOR",t[t.ARRAY_BUFFER_BINDING=34964]="ARRAY_BUFFER_BINDING",t[t.ELEMENT_ARRAY_BUFFER_BINDING=34965]="ELEMENT_ARRAY_BUFFER_BINDING",t[t.LINE_WIDTH=2849]="LINE_WIDTH",t[t.ALIASED_POINT_SIZE_RANGE=33901]="ALIASED_POINT_SIZE_RANGE",t[t.ALIASED_LINE_WIDTH_RANGE=33902]="ALIASED_LINE_WIDTH_RANGE",t[t.CULL_FACE_MODE=2885]="CULL_FACE_MODE",t[t.FRONT_FACE=2886]="FRONT_FACE",t[t.DEPTH_RANGE=2928]="DEPTH_RANGE",t[t.DEPTH_WRITEMASK=2930]="DEPTH_WRITEMASK",t[t.DEPTH_CLEAR_VALUE=2931]="DEPTH_CLEAR_VALUE",t[t.DEPTH_FUNC=2932]="DEPTH_FUNC",t[t.STENCIL_CLEAR_VALUE=2961]="STENCIL_CLEAR_VALUE",t[t.STENCIL_FUNC=2962]="STENCIL_FUNC",t[t.STENCIL_FAIL=2964]="STENCIL_FAIL",t[t.STENCIL_PASS_DEPTH_FAIL=2965]="STENCIL_PASS_DEPTH_FAIL",t[t.STENCIL_PASS_DEPTH_PASS=2966]="STENCIL_PASS_DEPTH_PASS",t[t.STENCIL_REF=2967]="STENCIL_REF",t[t.STENCIL_VALUE_MASK=2963]="STENCIL_VALUE_MASK",t[t.STENCIL_WRITEMASK=2968]="STENCIL_WRITEMASK",t[t.STENCIL_BACK_FUNC=34816]="STENCIL_BACK_FUNC",t[t.STENCIL_BACK_FAIL=34817]="STENCIL_BACK_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_FAIL=34818]="STENCIL_BACK_PASS_DEPTH_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_PASS=34819]="STENCIL_BACK_PASS_DEPTH_PASS",t[t.STENCIL_BACK_REF=36003]="STENCIL_BACK_REF",t[t.STENCIL_BACK_VALUE_MASK=36004]="STENCIL_BACK_VALUE_MASK",t[t.STENCIL_BACK_WRITEMASK=36005]="STENCIL_BACK_WRITEMASK",t[t.VIEWPORT=2978]="VIEWPORT",t[t.SCISSOR_BOX=3088]="SCISSOR_BOX",t[t.COLOR_CLEAR_VALUE=3106]="COLOR_CLEAR_VALUE",t[t.COLOR_WRITEMASK=3107]="COLOR_WRITEMASK",t[t.UNPACK_ALIGNMENT=3317]="UNPACK_ALIGNMENT",t[t.PACK_ALIGNMENT=3333]="PACK_ALIGNMENT",t[t.MAX_TEXTURE_SIZE=3379]="MAX_TEXTURE_SIZE",t[t.MAX_VIEWPORT_DIMS=3386]="MAX_VIEWPORT_DIMS",t[t.SUBPIXEL_BITS=3408]="SUBPIXEL_BITS",t[t.RED_BITS=3410]="RED_BITS",t[t.GREEN_BITS=3411]="GREEN_BITS",t[t.BLUE_BITS=3412]="BLUE_BITS",t[t.ALPHA_BITS=3413]="ALPHA_BITS",t[t.DEPTH_BITS=3414]="DEPTH_BITS",t[t.STENCIL_BITS=3415]="STENCIL_BITS",t[t.POLYGON_OFFSET_UNITS=10752]="POLYGON_OFFSET_UNITS",t[t.POLYGON_OFFSET_FACTOR=32824]="POLYGON_OFFSET_FACTOR",t[t.TEXTURE_BINDING_2D=32873]="TEXTURE_BINDING_2D",t[t.SAMPLE_BUFFERS=32936]="SAMPLE_BUFFERS",t[t.SAMPLES=32937]="SAMPLES",t[t.SAMPLE_COVERAGE_VALUE=32938]="SAMPLE_COVERAGE_VALUE",t[t.SAMPLE_COVERAGE_INVERT=32939]="SAMPLE_COVERAGE_INVERT",t[t.COMPRESSED_TEXTURE_FORMATS=34467]="COMPRESSED_TEXTURE_FORMATS",t[t.VENDOR=7936]="VENDOR",t[t.RENDERER=7937]="RENDERER",t[t.VERSION=7938]="VERSION",t[t.IMPLEMENTATION_COLOR_READ_TYPE=35738]="IMPLEMENTATION_COLOR_READ_TYPE",t[t.IMPLEMENTATION_COLOR_READ_FORMAT=35739]="IMPLEMENTATION_COLOR_READ_FORMAT",t[t.BROWSER_DEFAULT_WEBGL=37444]="BROWSER_DEFAULT_WEBGL",t[t.STATIC_DRAW=35044]="STATIC_DRAW",t[t.STREAM_DRAW=35040]="STREAM_DRAW",t[t.DYNAMIC_DRAW=35048]="DYNAMIC_DRAW",t[t.ARRAY_BUFFER=34962]="ARRAY_BUFFER",t[t.ELEMENT_ARRAY_BUFFER=34963]="ELEMENT_ARRAY_BUFFER",t[t.BUFFER_SIZE=34660]="BUFFER_SIZE",t[t.BUFFER_USAGE=34661]="BUFFER_USAGE",t[t.CURRENT_VERTEX_ATTRIB=34342]="CURRENT_VERTEX_ATTRIB",t[t.VERTEX_ATTRIB_ARRAY_ENABLED=34338]="VERTEX_ATTRIB_ARRAY_ENABLED",t[t.VERTEX_ATTRIB_ARRAY_SIZE=34339]="VERTEX_ATTRIB_ARRAY_SIZE",t[t.VERTEX_ATTRIB_ARRAY_STRIDE=34340]="VERTEX_ATTRIB_ARRAY_STRIDE",t[t.VERTEX_ATTRIB_ARRAY_TYPE=34341]="VERTEX_ATTRIB_ARRAY_TYPE",t[t.VERTEX_ATTRIB_ARRAY_NORMALIZED=34922]="VERTEX_ATTRIB_ARRAY_NORMALIZED",t[t.VERTEX_ATTRIB_ARRAY_POINTER=34373]="VERTEX_ATTRIB_ARRAY_POINTER",t[t.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING=34975]="VERTEX_ATTRIB_ARRAY_BUFFER_BINDING",t[t.CULL_FACE=2884]="CULL_FACE",t[t.FRONT=1028]="FRONT",t[t.BACK=1029]="BACK",t[t.FRONT_AND_BACK=1032]="FRONT_AND_BACK",t[t.BLEND=3042]="BLEND",t[t.DEPTH_TEST=2929]="DEPTH_TEST",t[t.DITHER=3024]="DITHER",t[t.POLYGON_OFFSET_FILL=32823]="POLYGON_OFFSET_FILL",t[t.SAMPLE_ALPHA_TO_COVERAGE=32926]="SAMPLE_ALPHA_TO_COVERAGE",t[t.SAMPLE_COVERAGE=32928]="SAMPLE_COVERAGE",t[t.SCISSOR_TEST=3089]="SCISSOR_TEST",t[t.STENCIL_TEST=2960]="STENCIL_TEST",t[t.NO_ERROR=0]="NO_ERROR",t[t.INVALID_ENUM=1280]="INVALID_ENUM",t[t.INVALID_VALUE=1281]="INVALID_VALUE",t[t.INVALID_OPERATION=1282]="INVALID_OPERATION",t[t.OUT_OF_MEMORY=1285]="OUT_OF_MEMORY",t[t.CONTEXT_LOST_WEBGL=37442]="CONTEXT_LOST_WEBGL",t[t.CW=2304]="CW",t[t.CCW=2305]="CCW",t[t.DONT_CARE=4352]="DONT_CARE",t[t.FASTEST=4353]="FASTEST",t[t.NICEST=4354]="NICEST",t[t.GENERATE_MIPMAP_HINT=33170]="GENERATE_MIPMAP_HINT",t[t.BYTE=5120]="BYTE",t[t.UNSIGNED_BYTE=5121]="UNSIGNED_BYTE",t[t.SHORT=5122]="SHORT",t[t.UNSIGNED_SHORT=5123]="UNSIGNED_SHORT",t[t.INT=5124]="INT",t[t.UNSIGNED_INT=5125]="UNSIGNED_INT",t[t.FLOAT=5126]="FLOAT",t[t.DOUBLE=5130]="DOUBLE",t[t.DEPTH_COMPONENT=6402]="DEPTH_COMPONENT",t[t.ALPHA=6406]="ALPHA",t[t.RGB=6407]="RGB",t[t.RGBA=6408]="RGBA",t[t.LUMINANCE=6409]="LUMINANCE",t[t.LUMINANCE_ALPHA=6410]="LUMINANCE_ALPHA",t[t.UNSIGNED_SHORT_4_4_4_4=32819]="UNSIGNED_SHORT_4_4_4_4",t[t.UNSIGNED_SHORT_5_5_5_1=32820]="UNSIGNED_SHORT_5_5_5_1",t[t.UNSIGNED_SHORT_5_6_5=33635]="UNSIGNED_SHORT_5_6_5",t[t.FRAGMENT_SHADER=35632]="FRAGMENT_SHADER",t[t.VERTEX_SHADER=35633]="VERTEX_SHADER",t[t.COMPILE_STATUS=35713]="COMPILE_STATUS",t[t.DELETE_STATUS=35712]="DELETE_STATUS",t[t.LINK_STATUS=35714]="LINK_STATUS",t[t.VALIDATE_STATUS=35715]="VALIDATE_STATUS",t[t.ATTACHED_SHADERS=35717]="ATTACHED_SHADERS",t[t.ACTIVE_ATTRIBUTES=35721]="ACTIVE_ATTRIBUTES",t[t.ACTIVE_UNIFORMS=35718]="ACTIVE_UNIFORMS",t[t.MAX_VERTEX_ATTRIBS=34921]="MAX_VERTEX_ATTRIBS",t[t.MAX_VERTEX_UNIFORM_VECTORS=36347]="MAX_VERTEX_UNIFORM_VECTORS",t[t.MAX_VARYING_VECTORS=36348]="MAX_VARYING_VECTORS",t[t.MAX_COMBINED_TEXTURE_IMAGE_UNITS=35661]="MAX_COMBINED_TEXTURE_IMAGE_UNITS",t[t.MAX_VERTEX_TEXTURE_IMAGE_UNITS=35660]="MAX_VERTEX_TEXTURE_IMAGE_UNITS",t[t.MAX_TEXTURE_IMAGE_UNITS=34930]="MAX_TEXTURE_IMAGE_UNITS",t[t.MAX_FRAGMENT_UNIFORM_VECTORS=36349]="MAX_FRAGMENT_UNIFORM_VECTORS",t[t.SHADER_TYPE=35663]="SHADER_TYPE",t[t.SHADING_LANGUAGE_VERSION=35724]="SHADING_LANGUAGE_VERSION",t[t.CURRENT_PROGRAM=35725]="CURRENT_PROGRAM",t[t.NEVER=512]="NEVER",t[t.ALWAYS=519]="ALWAYS",t[t.LESS=513]="LESS",t[t.EQUAL=514]="EQUAL",t[t.LEQUAL=515]="LEQUAL",t[t.GREATER=516]="GREATER",t[t.GEQUAL=518]="GEQUAL",t[t.NOTEQUAL=517]="NOTEQUAL",t[t.KEEP=7680]="KEEP",t[t.REPLACE=7681]="REPLACE",t[t.INCR=7682]="INCR",t[t.DECR=7683]="DECR",t[t.INVERT=5386]="INVERT",t[t.INCR_WRAP=34055]="INCR_WRAP",t[t.DECR_WRAP=34056]="DECR_WRAP",t[t.NEAREST=9728]="NEAREST",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.TEXTURE_2D=3553]="TEXTURE_2D",t[t.TEXTURE=5890]="TEXTURE",t[t.TEXTURE_CUBE_MAP=34067]="TEXTURE_CUBE_MAP",t[t.TEXTURE_BINDING_CUBE_MAP=34068]="TEXTURE_BINDING_CUBE_MAP",t[t.TEXTURE_CUBE_MAP_POSITIVE_X=34069]="TEXTURE_CUBE_MAP_POSITIVE_X",t[t.TEXTURE_CUBE_MAP_NEGATIVE_X=34070]="TEXTURE_CUBE_MAP_NEGATIVE_X",t[t.TEXTURE_CUBE_MAP_POSITIVE_Y=34071]="TEXTURE_CUBE_MAP_POSITIVE_Y",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Y=34072]="TEXTURE_CUBE_MAP_NEGATIVE_Y",t[t.TEXTURE_CUBE_MAP_POSITIVE_Z=34073]="TEXTURE_CUBE_MAP_POSITIVE_Z",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Z=34074]="TEXTURE_CUBE_MAP_NEGATIVE_Z",t[t.MAX_CUBE_MAP_TEXTURE_SIZE=34076]="MAX_CUBE_MAP_TEXTURE_SIZE",t[t.TEXTURE0=33984]="TEXTURE0",t[t.ACTIVE_TEXTURE=34016]="ACTIVE_TEXTURE",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.TEXTURE_WIDTH=4096]="TEXTURE_WIDTH",t[t.TEXTURE_HEIGHT=4097]="TEXTURE_HEIGHT",t[t.FLOAT_VEC2=35664]="FLOAT_VEC2",t[t.FLOAT_VEC3=35665]="FLOAT_VEC3",t[t.FLOAT_VEC4=35666]="FLOAT_VEC4",t[t.INT_VEC2=35667]="INT_VEC2",t[t.INT_VEC3=35668]="INT_VEC3",t[t.INT_VEC4=35669]="INT_VEC4",t[t.BOOL=35670]="BOOL",t[t.BOOL_VEC2=35671]="BOOL_VEC2",t[t.BOOL_VEC3=35672]="BOOL_VEC3",t[t.BOOL_VEC4=35673]="BOOL_VEC4",t[t.FLOAT_MAT2=35674]="FLOAT_MAT2",t[t.FLOAT_MAT3=35675]="FLOAT_MAT3",t[t.FLOAT_MAT4=35676]="FLOAT_MAT4",t[t.SAMPLER_2D=35678]="SAMPLER_2D",t[t.SAMPLER_CUBE=35680]="SAMPLER_CUBE",t[t.LOW_FLOAT=36336]="LOW_FLOAT",t[t.MEDIUM_FLOAT=36337]="MEDIUM_FLOAT",t[t.HIGH_FLOAT=36338]="HIGH_FLOAT",t[t.LOW_INT=36339]="LOW_INT",t[t.MEDIUM_INT=36340]="MEDIUM_INT",t[t.HIGH_INT=36341]="HIGH_INT",t[t.FRAMEBUFFER=36160]="FRAMEBUFFER",t[t.RENDERBUFFER=36161]="RENDERBUFFER",t[t.RGBA4=32854]="RGBA4",t[t.RGB5_A1=32855]="RGB5_A1",t[t.RGB565=36194]="RGB565",t[t.DEPTH_COMPONENT16=33189]="DEPTH_COMPONENT16",t[t.STENCIL_INDEX=6401]="STENCIL_INDEX",t[t.STENCIL_INDEX8=36168]="STENCIL_INDEX8",t[t.DEPTH_STENCIL=34041]="DEPTH_STENCIL",t[t.RENDERBUFFER_WIDTH=36162]="RENDERBUFFER_WIDTH",t[t.RENDERBUFFER_HEIGHT=36163]="RENDERBUFFER_HEIGHT",t[t.RENDERBUFFER_INTERNAL_FORMAT=36164]="RENDERBUFFER_INTERNAL_FORMAT",t[t.RENDERBUFFER_RED_SIZE=36176]="RENDERBUFFER_RED_SIZE",t[t.RENDERBUFFER_GREEN_SIZE=36177]="RENDERBUFFER_GREEN_SIZE",t[t.RENDERBUFFER_BLUE_SIZE=36178]="RENDERBUFFER_BLUE_SIZE",t[t.RENDERBUFFER_ALPHA_SIZE=36179]="RENDERBUFFER_ALPHA_SIZE",t[t.RENDERBUFFER_DEPTH_SIZE=36180]="RENDERBUFFER_DEPTH_SIZE",t[t.RENDERBUFFER_STENCIL_SIZE=36181]="RENDERBUFFER_STENCIL_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE=36048]="FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME=36049]="FRAMEBUFFER_ATTACHMENT_OBJECT_NAME",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL=36050]="FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE=36051]="FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE",t[t.COLOR_ATTACHMENT0=36064]="COLOR_ATTACHMENT0",t[t.DEPTH_ATTACHMENT=36096]="DEPTH_ATTACHMENT",t[t.STENCIL_ATTACHMENT=36128]="STENCIL_ATTACHMENT",t[t.DEPTH_STENCIL_ATTACHMENT=33306]="DEPTH_STENCIL_ATTACHMENT",t[t.NONE=0]="NONE",t[t.FRAMEBUFFER_COMPLETE=36053]="FRAMEBUFFER_COMPLETE",t[t.FRAMEBUFFER_INCOMPLETE_ATTACHMENT=36054]="FRAMEBUFFER_INCOMPLETE_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT=36055]="FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_DIMENSIONS=36057]="FRAMEBUFFER_INCOMPLETE_DIMENSIONS",t[t.FRAMEBUFFER_UNSUPPORTED=36061]="FRAMEBUFFER_UNSUPPORTED",t[t.FRAMEBUFFER_BINDING=36006]="FRAMEBUFFER_BINDING",t[t.RENDERBUFFER_BINDING=36007]="RENDERBUFFER_BINDING",t[t.READ_FRAMEBUFFER=36008]="READ_FRAMEBUFFER",t[t.DRAW_FRAMEBUFFER=36009]="DRAW_FRAMEBUFFER",t[t.MAX_RENDERBUFFER_SIZE=34024]="MAX_RENDERBUFFER_SIZE",t[t.INVALID_FRAMEBUFFER_OPERATION=1286]="INVALID_FRAMEBUFFER_OPERATION",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL",t[t.UNPACK_PREMULTIPLY_ALPHA_WEBGL=37441]="UNPACK_PREMULTIPLY_ALPHA_WEBGL",t[t.UNPACK_COLORSPACE_CONVERSION_WEBGL=37443]="UNPACK_COLORSPACE_CONVERSION_WEBGL",t[t.READ_BUFFER=3074]="READ_BUFFER",t[t.UNPACK_ROW_LENGTH=3314]="UNPACK_ROW_LENGTH",t[t.UNPACK_SKIP_ROWS=3315]="UNPACK_SKIP_ROWS",t[t.UNPACK_SKIP_PIXELS=3316]="UNPACK_SKIP_PIXELS",t[t.PACK_ROW_LENGTH=3330]="PACK_ROW_LENGTH",t[t.PACK_SKIP_ROWS=3331]="PACK_SKIP_ROWS",t[t.PACK_SKIP_PIXELS=3332]="PACK_SKIP_PIXELS",t[t.TEXTURE_BINDING_3D=32874]="TEXTURE_BINDING_3D",t[t.UNPACK_SKIP_IMAGES=32877]="UNPACK_SKIP_IMAGES",t[t.UNPACK_IMAGE_HEIGHT=32878]="UNPACK_IMAGE_HEIGHT",t[t.MAX_3D_TEXTURE_SIZE=32883]="MAX_3D_TEXTURE_SIZE",t[t.MAX_ELEMENTS_VERTICES=33e3]="MAX_ELEMENTS_VERTICES",t[t.MAX_ELEMENTS_INDICES=33001]="MAX_ELEMENTS_INDICES",t[t.MAX_TEXTURE_LOD_BIAS=34045]="MAX_TEXTURE_LOD_BIAS",t[t.MAX_FRAGMENT_UNIFORM_COMPONENTS=35657]="MAX_FRAGMENT_UNIFORM_COMPONENTS",t[t.MAX_VERTEX_UNIFORM_COMPONENTS=35658]="MAX_VERTEX_UNIFORM_COMPONENTS",t[t.MAX_ARRAY_TEXTURE_LAYERS=35071]="MAX_ARRAY_TEXTURE_LAYERS",t[t.MIN_PROGRAM_TEXEL_OFFSET=35076]="MIN_PROGRAM_TEXEL_OFFSET",t[t.MAX_PROGRAM_TEXEL_OFFSET=35077]="MAX_PROGRAM_TEXEL_OFFSET",t[t.MAX_VARYING_COMPONENTS=35659]="MAX_VARYING_COMPONENTS",t[t.FRAGMENT_SHADER_DERIVATIVE_HINT=35723]="FRAGMENT_SHADER_DERIVATIVE_HINT",t[t.RASTERIZER_DISCARD=35977]="RASTERIZER_DISCARD",t[t.VERTEX_ARRAY_BINDING=34229]="VERTEX_ARRAY_BINDING",t[t.MAX_VERTEX_OUTPUT_COMPONENTS=37154]="MAX_VERTEX_OUTPUT_COMPONENTS",t[t.MAX_FRAGMENT_INPUT_COMPONENTS=37157]="MAX_FRAGMENT_INPUT_COMPONENTS",t[t.MAX_SERVER_WAIT_TIMEOUT=37137]="MAX_SERVER_WAIT_TIMEOUT",t[t.MAX_ELEMENT_INDEX=36203]="MAX_ELEMENT_INDEX",t[t.RED=6403]="RED",t[t.RGB8=32849]="RGB8",t[t.RGBA8=32856]="RGBA8",t[t.RGB10_A2=32857]="RGB10_A2",t[t.TEXTURE_3D=32879]="TEXTURE_3D",t[t.TEXTURE_WRAP_R=32882]="TEXTURE_WRAP_R",t[t.TEXTURE_MIN_LOD=33082]="TEXTURE_MIN_LOD",t[t.TEXTURE_MAX_LOD=33083]="TEXTURE_MAX_LOD",t[t.TEXTURE_BASE_LEVEL=33084]="TEXTURE_BASE_LEVEL",t[t.TEXTURE_MAX_LEVEL=33085]="TEXTURE_MAX_LEVEL",t[t.TEXTURE_COMPARE_MODE=34892]="TEXTURE_COMPARE_MODE",t[t.TEXTURE_COMPARE_FUNC=34893]="TEXTURE_COMPARE_FUNC",t[t.SRGB=35904]="SRGB",t[t.SRGB8=35905]="SRGB8",t[t.SRGB8_ALPHA8=35907]="SRGB8_ALPHA8",t[t.COMPARE_REF_TO_TEXTURE=34894]="COMPARE_REF_TO_TEXTURE",t[t.RGBA32F=34836]="RGBA32F",t[t.RGB32F=34837]="RGB32F",t[t.RGBA16F=34842]="RGBA16F",t[t.RGB16F=34843]="RGB16F",t[t.TEXTURE_2D_ARRAY=35866]="TEXTURE_2D_ARRAY",t[t.TEXTURE_BINDING_2D_ARRAY=35869]="TEXTURE_BINDING_2D_ARRAY",t[t.R11F_G11F_B10F=35898]="R11F_G11F_B10F",t[t.RGB9_E5=35901]="RGB9_E5",t[t.RGBA32UI=36208]="RGBA32UI",t[t.RGB32UI=36209]="RGB32UI",t[t.RGBA16UI=36214]="RGBA16UI",t[t.RGB16UI=36215]="RGB16UI",t[t.RGBA8UI=36220]="RGBA8UI",t[t.RGB8UI=36221]="RGB8UI",t[t.RGBA32I=36226]="RGBA32I",t[t.RGB32I=36227]="RGB32I",t[t.RGBA16I=36232]="RGBA16I",t[t.RGB16I=36233]="RGB16I",t[t.RGBA8I=36238]="RGBA8I",t[t.RGB8I=36239]="RGB8I",t[t.RED_INTEGER=36244]="RED_INTEGER",t[t.RGB_INTEGER=36248]="RGB_INTEGER",t[t.RGBA_INTEGER=36249]="RGBA_INTEGER",t[t.R8=33321]="R8",t[t.RG8=33323]="RG8",t[t.R16F=33325]="R16F",t[t.R32F=33326]="R32F",t[t.RG16F=33327]="RG16F",t[t.RG32F=33328]="RG32F",t[t.R8I=33329]="R8I",t[t.R8UI=33330]="R8UI",t[t.R16I=33331]="R16I",t[t.R16UI=33332]="R16UI",t[t.R32I=33333]="R32I",t[t.R32UI=33334]="R32UI",t[t.RG8I=33335]="RG8I",t[t.RG8UI=33336]="RG8UI",t[t.RG16I=33337]="RG16I",t[t.RG16UI=33338]="RG16UI",t[t.RG32I=33339]="RG32I",t[t.RG32UI=33340]="RG32UI",t[t.R8_SNORM=36756]="R8_SNORM",t[t.RG8_SNORM=36757]="RG8_SNORM",t[t.RGB8_SNORM=36758]="RGB8_SNORM",t[t.RGBA8_SNORM=36759]="RGBA8_SNORM",t[t.RGB10_A2UI=36975]="RGB10_A2UI",t[t.TEXTURE_IMMUTABLE_FORMAT=37167]="TEXTURE_IMMUTABLE_FORMAT",t[t.TEXTURE_IMMUTABLE_LEVELS=33503]="TEXTURE_IMMUTABLE_LEVELS",t[t.UNSIGNED_INT_2_10_10_10_REV=33640]="UNSIGNED_INT_2_10_10_10_REV",t[t.UNSIGNED_INT_10F_11F_11F_REV=35899]="UNSIGNED_INT_10F_11F_11F_REV",t[t.UNSIGNED_INT_5_9_9_9_REV=35902]="UNSIGNED_INT_5_9_9_9_REV",t[t.FLOAT_32_UNSIGNED_INT_24_8_REV=36269]="FLOAT_32_UNSIGNED_INT_24_8_REV",t[t.UNSIGNED_INT_24_8=34042]="UNSIGNED_INT_24_8",t[t.HALF_FLOAT=5131]="HALF_FLOAT",t[t.RG=33319]="RG",t[t.RG_INTEGER=33320]="RG_INTEGER",t[t.INT_2_10_10_10_REV=36255]="INT_2_10_10_10_REV",t[t.CURRENT_QUERY=34917]="CURRENT_QUERY",t[t.QUERY_RESULT=34918]="QUERY_RESULT",t[t.QUERY_RESULT_AVAILABLE=34919]="QUERY_RESULT_AVAILABLE",t[t.ANY_SAMPLES_PASSED=35887]="ANY_SAMPLES_PASSED",t[t.ANY_SAMPLES_PASSED_CONSERVATIVE=36202]="ANY_SAMPLES_PASSED_CONSERVATIVE",t[t.MAX_DRAW_BUFFERS=34852]="MAX_DRAW_BUFFERS",t[t.DRAW_BUFFER0=34853]="DRAW_BUFFER0",t[t.DRAW_BUFFER1=34854]="DRAW_BUFFER1",t[t.DRAW_BUFFER2=34855]="DRAW_BUFFER2",t[t.DRAW_BUFFER3=34856]="DRAW_BUFFER3",t[t.DRAW_BUFFER4=34857]="DRAW_BUFFER4",t[t.DRAW_BUFFER5=34858]="DRAW_BUFFER5",t[t.DRAW_BUFFER6=34859]="DRAW_BUFFER6",t[t.DRAW_BUFFER7=34860]="DRAW_BUFFER7",t[t.DRAW_BUFFER8=34861]="DRAW_BUFFER8",t[t.DRAW_BUFFER9=34862]="DRAW_BUFFER9",t[t.DRAW_BUFFER10=34863]="DRAW_BUFFER10",t[t.DRAW_BUFFER11=34864]="DRAW_BUFFER11",t[t.DRAW_BUFFER12=34865]="DRAW_BUFFER12",t[t.DRAW_BUFFER13=34866]="DRAW_BUFFER13",t[t.DRAW_BUFFER14=34867]="DRAW_BUFFER14",t[t.DRAW_BUFFER15=34868]="DRAW_BUFFER15",t[t.MAX_COLOR_ATTACHMENTS=36063]="MAX_COLOR_ATTACHMENTS",t[t.COLOR_ATTACHMENT1=36065]="COLOR_ATTACHMENT1",t[t.COLOR_ATTACHMENT2=36066]="COLOR_ATTACHMENT2",t[t.COLOR_ATTACHMENT3=36067]="COLOR_ATTACHMENT3",t[t.COLOR_ATTACHMENT4=36068]="COLOR_ATTACHMENT4",t[t.COLOR_ATTACHMENT5=36069]="COLOR_ATTACHMENT5",t[t.COLOR_ATTACHMENT6=36070]="COLOR_ATTACHMENT6",t[t.COLOR_ATTACHMENT7=36071]="COLOR_ATTACHMENT7",t[t.COLOR_ATTACHMENT8=36072]="COLOR_ATTACHMENT8",t[t.COLOR_ATTACHMENT9=36073]="COLOR_ATTACHMENT9",t[t.COLOR_ATTACHMENT10=36074]="COLOR_ATTACHMENT10",t[t.COLOR_ATTACHMENT11=36075]="COLOR_ATTACHMENT11",t[t.COLOR_ATTACHMENT12=36076]="COLOR_ATTACHMENT12",t[t.COLOR_ATTACHMENT13=36077]="COLOR_ATTACHMENT13",t[t.COLOR_ATTACHMENT14=36078]="COLOR_ATTACHMENT14",t[t.COLOR_ATTACHMENT15=36079]="COLOR_ATTACHMENT15",t[t.SAMPLER_3D=35679]="SAMPLER_3D",t[t.SAMPLER_2D_SHADOW=35682]="SAMPLER_2D_SHADOW",t[t.SAMPLER_2D_ARRAY=36289]="SAMPLER_2D_ARRAY",t[t.SAMPLER_2D_ARRAY_SHADOW=36292]="SAMPLER_2D_ARRAY_SHADOW",t[t.SAMPLER_CUBE_SHADOW=36293]="SAMPLER_CUBE_SHADOW",t[t.INT_SAMPLER_2D=36298]="INT_SAMPLER_2D",t[t.INT_SAMPLER_3D=36299]="INT_SAMPLER_3D",t[t.INT_SAMPLER_CUBE=36300]="INT_SAMPLER_CUBE",t[t.INT_SAMPLER_2D_ARRAY=36303]="INT_SAMPLER_2D_ARRAY",t[t.UNSIGNED_INT_SAMPLER_2D=36306]="UNSIGNED_INT_SAMPLER_2D",t[t.UNSIGNED_INT_SAMPLER_3D=36307]="UNSIGNED_INT_SAMPLER_3D",t[t.UNSIGNED_INT_SAMPLER_CUBE=36308]="UNSIGNED_INT_SAMPLER_CUBE",t[t.UNSIGNED_INT_SAMPLER_2D_ARRAY=36311]="UNSIGNED_INT_SAMPLER_2D_ARRAY",t[t.MAX_SAMPLES=36183]="MAX_SAMPLES",t[t.SAMPLER_BINDING=35097]="SAMPLER_BINDING",t[t.PIXEL_PACK_BUFFER=35051]="PIXEL_PACK_BUFFER",t[t.PIXEL_UNPACK_BUFFER=35052]="PIXEL_UNPACK_BUFFER",t[t.PIXEL_PACK_BUFFER_BINDING=35053]="PIXEL_PACK_BUFFER_BINDING",t[t.PIXEL_UNPACK_BUFFER_BINDING=35055]="PIXEL_UNPACK_BUFFER_BINDING",t[t.COPY_READ_BUFFER=36662]="COPY_READ_BUFFER",t[t.COPY_WRITE_BUFFER=36663]="COPY_WRITE_BUFFER",t[t.COPY_READ_BUFFER_BINDING=36662]="COPY_READ_BUFFER_BINDING",t[t.COPY_WRITE_BUFFER_BINDING=36663]="COPY_WRITE_BUFFER_BINDING",t[t.FLOAT_MAT2x3=35685]="FLOAT_MAT2x3",t[t.FLOAT_MAT2x4=35686]="FLOAT_MAT2x4",t[t.FLOAT_MAT3x2=35687]="FLOAT_MAT3x2",t[t.FLOAT_MAT3x4=35688]="FLOAT_MAT3x4",t[t.FLOAT_MAT4x2=35689]="FLOAT_MAT4x2",t[t.FLOAT_MAT4x3=35690]="FLOAT_MAT4x3",t[t.UNSIGNED_INT_VEC2=36294]="UNSIGNED_INT_VEC2",t[t.UNSIGNED_INT_VEC3=36295]="UNSIGNED_INT_VEC3",t[t.UNSIGNED_INT_VEC4=36296]="UNSIGNED_INT_VEC4",t[t.UNSIGNED_NORMALIZED=35863]="UNSIGNED_NORMALIZED",t[t.SIGNED_NORMALIZED=36764]="SIGNED_NORMALIZED",t[t.VERTEX_ATTRIB_ARRAY_INTEGER=35069]="VERTEX_ATTRIB_ARRAY_INTEGER",t[t.VERTEX_ATTRIB_ARRAY_DIVISOR=35070]="VERTEX_ATTRIB_ARRAY_DIVISOR",t[t.TRANSFORM_FEEDBACK_BUFFER_MODE=35967]="TRANSFORM_FEEDBACK_BUFFER_MODE",t[t.MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS=35968]="MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS",t[t.TRANSFORM_FEEDBACK_VARYINGS=35971]="TRANSFORM_FEEDBACK_VARYINGS",t[t.TRANSFORM_FEEDBACK_BUFFER_START=35972]="TRANSFORM_FEEDBACK_BUFFER_START",t[t.TRANSFORM_FEEDBACK_BUFFER_SIZE=35973]="TRANSFORM_FEEDBACK_BUFFER_SIZE",t[t.TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN=35976]="TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN",t[t.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS=35978]="MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS",t[t.MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS=35979]="MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS",t[t.INTERLEAVED_ATTRIBS=35980]="INTERLEAVED_ATTRIBS",t[t.SEPARATE_ATTRIBS=35981]="SEPARATE_ATTRIBS",t[t.TRANSFORM_FEEDBACK_BUFFER=35982]="TRANSFORM_FEEDBACK_BUFFER",t[t.TRANSFORM_FEEDBACK_BUFFER_BINDING=35983]="TRANSFORM_FEEDBACK_BUFFER_BINDING",t[t.TRANSFORM_FEEDBACK=36386]="TRANSFORM_FEEDBACK",t[t.TRANSFORM_FEEDBACK_PAUSED=36387]="TRANSFORM_FEEDBACK_PAUSED",t[t.TRANSFORM_FEEDBACK_ACTIVE=36388]="TRANSFORM_FEEDBACK_ACTIVE",t[t.TRANSFORM_FEEDBACK_BINDING=36389]="TRANSFORM_FEEDBACK_BINDING",t[t.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING=33296]="FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING",t[t.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE=33297]="FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE",t[t.FRAMEBUFFER_ATTACHMENT_RED_SIZE=33298]="FRAMEBUFFER_ATTACHMENT_RED_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE=33299]="FRAMEBUFFER_ATTACHMENT_GREEN_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE=33300]="FRAMEBUFFER_ATTACHMENT_BLUE_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE=33301]="FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE=33302]="FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE=33303]="FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE",t[t.FRAMEBUFFER_DEFAULT=33304]="FRAMEBUFFER_DEFAULT",t[t.DEPTH24_STENCIL8=35056]="DEPTH24_STENCIL8",t[t.DRAW_FRAMEBUFFER_BINDING=36006]="DRAW_FRAMEBUFFER_BINDING",t[t.READ_FRAMEBUFFER_BINDING=36010]="READ_FRAMEBUFFER_BINDING",t[t.RENDERBUFFER_SAMPLES=36011]="RENDERBUFFER_SAMPLES",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER=36052]="FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER",t[t.FRAMEBUFFER_INCOMPLETE_MULTISAMPLE=36182]="FRAMEBUFFER_INCOMPLETE_MULTISAMPLE",t[t.UNIFORM_BUFFER=35345]="UNIFORM_BUFFER",t[t.UNIFORM_BUFFER_BINDING=35368]="UNIFORM_BUFFER_BINDING",t[t.UNIFORM_BUFFER_START=35369]="UNIFORM_BUFFER_START",t[t.UNIFORM_BUFFER_SIZE=35370]="UNIFORM_BUFFER_SIZE",t[t.MAX_VERTEX_UNIFORM_BLOCKS=35371]="MAX_VERTEX_UNIFORM_BLOCKS",t[t.MAX_FRAGMENT_UNIFORM_BLOCKS=35373]="MAX_FRAGMENT_UNIFORM_BLOCKS",t[t.MAX_COMBINED_UNIFORM_BLOCKS=35374]="MAX_COMBINED_UNIFORM_BLOCKS",t[t.MAX_UNIFORM_BUFFER_BINDINGS=35375]="MAX_UNIFORM_BUFFER_BINDINGS",t[t.MAX_UNIFORM_BLOCK_SIZE=35376]="MAX_UNIFORM_BLOCK_SIZE",t[t.MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS=35377]="MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS",t[t.MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS=35379]="MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS",t[t.UNIFORM_BUFFER_OFFSET_ALIGNMENT=35380]="UNIFORM_BUFFER_OFFSET_ALIGNMENT",t[t.ACTIVE_UNIFORM_BLOCKS=35382]="ACTIVE_UNIFORM_BLOCKS",t[t.UNIFORM_TYPE=35383]="UNIFORM_TYPE",t[t.UNIFORM_SIZE=35384]="UNIFORM_SIZE",t[t.UNIFORM_BLOCK_INDEX=35386]="UNIFORM_BLOCK_INDEX",t[t.UNIFORM_OFFSET=35387]="UNIFORM_OFFSET",t[t.UNIFORM_ARRAY_STRIDE=35388]="UNIFORM_ARRAY_STRIDE",t[t.UNIFORM_MATRIX_STRIDE=35389]="UNIFORM_MATRIX_STRIDE",t[t.UNIFORM_IS_ROW_MAJOR=35390]="UNIFORM_IS_ROW_MAJOR",t[t.UNIFORM_BLOCK_BINDING=35391]="UNIFORM_BLOCK_BINDING",t[t.UNIFORM_BLOCK_DATA_SIZE=35392]="UNIFORM_BLOCK_DATA_SIZE",t[t.UNIFORM_BLOCK_ACTIVE_UNIFORMS=35394]="UNIFORM_BLOCK_ACTIVE_UNIFORMS",t[t.UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES=35395]="UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES",t[t.UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER=35396]="UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER",t[t.UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER=35398]="UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER",t[t.OBJECT_TYPE=37138]="OBJECT_TYPE",t[t.SYNC_CONDITION=37139]="SYNC_CONDITION",t[t.SYNC_STATUS=37140]="SYNC_STATUS",t[t.SYNC_FLAGS=37141]="SYNC_FLAGS",t[t.SYNC_FENCE=37142]="SYNC_FENCE",t[t.SYNC_GPU_COMMANDS_COMPLETE=37143]="SYNC_GPU_COMMANDS_COMPLETE",t[t.UNSIGNALED=37144]="UNSIGNALED",t[t.SIGNALED=37145]="SIGNALED",t[t.ALREADY_SIGNALED=37146]="ALREADY_SIGNALED",t[t.TIMEOUT_EXPIRED=37147]="TIMEOUT_EXPIRED",t[t.CONDITION_SATISFIED=37148]="CONDITION_SATISFIED",t[t.WAIT_FAILED=37149]="WAIT_FAILED",t[t.SYNC_FLUSH_COMMANDS_BIT=1]="SYNC_FLUSH_COMMANDS_BIT",t[t.COLOR=6144]="COLOR",t[t.DEPTH=6145]="DEPTH",t[t.STENCIL=6146]="STENCIL",t[t.MIN=32775]="MIN",t[t.MAX=32776]="MAX",t[t.DEPTH_COMPONENT24=33190]="DEPTH_COMPONENT24",t[t.STREAM_READ=35041]="STREAM_READ",t[t.STREAM_COPY=35042]="STREAM_COPY",t[t.STATIC_READ=35045]="STATIC_READ",t[t.STATIC_COPY=35046]="STATIC_COPY",t[t.DYNAMIC_READ=35049]="DYNAMIC_READ",t[t.DYNAMIC_COPY=35050]="DYNAMIC_COPY",t[t.DEPTH_COMPONENT32F=36012]="DEPTH_COMPONENT32F",t[t.DEPTH32F_STENCIL8=36013]="DEPTH32F_STENCIL8",t[t.INVALID_INDEX=4294967295]="INVALID_INDEX",t[t.TIMEOUT_IGNORED=-1]="TIMEOUT_IGNORED",t[t.MAX_CLIENT_WAIT_TIMEOUT_WEBGL=37447]="MAX_CLIENT_WAIT_TIMEOUT_WEBGL",t[t.VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE=35070]="VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE",t[t.UNMASKED_VENDOR_WEBGL=37445]="UNMASKED_VENDOR_WEBGL",t[t.UNMASKED_RENDERER_WEBGL=37446]="UNMASKED_RENDERER_WEBGL",t[t.MAX_TEXTURE_MAX_ANISOTROPY_EXT=34047]="MAX_TEXTURE_MAX_ANISOTROPY_EXT",t[t.TEXTURE_MAX_ANISOTROPY_EXT=34046]="TEXTURE_MAX_ANISOTROPY_EXT",t[t.COMPRESSED_RGB_S3TC_DXT1_EXT=33776]="COMPRESSED_RGB_S3TC_DXT1_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT1_EXT=33777]="COMPRESSED_RGBA_S3TC_DXT1_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT3_EXT=33778]="COMPRESSED_RGBA_S3TC_DXT3_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT5_EXT=33779]="COMPRESSED_RGBA_S3TC_DXT5_EXT",t[t.COMPRESSED_R11_EAC=37488]="COMPRESSED_R11_EAC",t[t.COMPRESSED_SIGNED_R11_EAC=37489]="COMPRESSED_SIGNED_R11_EAC",t[t.COMPRESSED_RG11_EAC=37490]="COMPRESSED_RG11_EAC",t[t.COMPRESSED_SIGNED_RG11_EAC=37491]="COMPRESSED_SIGNED_RG11_EAC",t[t.COMPRESSED_RGB8_ETC2=37492]="COMPRESSED_RGB8_ETC2",t[t.COMPRESSED_RGBA8_ETC2_EAC=37493]="COMPRESSED_RGBA8_ETC2_EAC",t[t.COMPRESSED_SRGB8_ETC2=37494]="COMPRESSED_SRGB8_ETC2",t[t.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=37495]="COMPRESSED_SRGB8_ALPHA8_ETC2_EAC",t[t.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2=37496]="COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2",t[t.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2=37497]="COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2",t[t.COMPRESSED_RGB_PVRTC_4BPPV1_IMG=35840]="COMPRESSED_RGB_PVRTC_4BPPV1_IMG",t[t.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG=35842]="COMPRESSED_RGBA_PVRTC_4BPPV1_IMG",t[t.COMPRESSED_RGB_PVRTC_2BPPV1_IMG=35841]="COMPRESSED_RGB_PVRTC_2BPPV1_IMG",t[t.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG=35843]="COMPRESSED_RGBA_PVRTC_2BPPV1_IMG",t[t.COMPRESSED_RGB_ETC1_WEBGL=36196]="COMPRESSED_RGB_ETC1_WEBGL",t[t.COMPRESSED_RGB_ATC_WEBGL=35986]="COMPRESSED_RGB_ATC_WEBGL",t[t.COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL=35986]="COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL",t[t.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL=34798]="COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL",t[t.UNSIGNED_INT_24_8_WEBGL=34042]="UNSIGNED_INT_24_8_WEBGL",t[t.HALF_FLOAT_OES=36193]="HALF_FLOAT_OES",t[t.RGBA32F_EXT=34836]="RGBA32F_EXT",t[t.RGB32F_EXT=34837]="RGB32F_EXT",t[t.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT=33297]="FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT",t[t.UNSIGNED_NORMALIZED_EXT=35863]="UNSIGNED_NORMALIZED_EXT",t[t.MIN_EXT=32775]="MIN_EXT",t[t.MAX_EXT=32776]="MAX_EXT",t[t.SRGB_EXT=35904]="SRGB_EXT",t[t.SRGB_ALPHA_EXT=35906]="SRGB_ALPHA_EXT",t[t.SRGB8_ALPHA8_EXT=35907]="SRGB8_ALPHA8_EXT",t[t.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT=33296]="FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT",t[t.FRAGMENT_SHADER_DERIVATIVE_HINT_OES=35723]="FRAGMENT_SHADER_DERIVATIVE_HINT_OES",t[t.COLOR_ATTACHMENT0_WEBGL=36064]="COLOR_ATTACHMENT0_WEBGL",t[t.COLOR_ATTACHMENT1_WEBGL=36065]="COLOR_ATTACHMENT1_WEBGL",t[t.COLOR_ATTACHMENT2_WEBGL=36066]="COLOR_ATTACHMENT2_WEBGL",t[t.COLOR_ATTACHMENT3_WEBGL=36067]="COLOR_ATTACHMENT3_WEBGL",t[t.COLOR_ATTACHMENT4_WEBGL=36068]="COLOR_ATTACHMENT4_WEBGL",t[t.COLOR_ATTACHMENT5_WEBGL=36069]="COLOR_ATTACHMENT5_WEBGL",t[t.COLOR_ATTACHMENT6_WEBGL=36070]="COLOR_ATTACHMENT6_WEBGL",t[t.COLOR_ATTACHMENT7_WEBGL=36071]="COLOR_ATTACHMENT7_WEBGL",t[t.COLOR_ATTACHMENT8_WEBGL=36072]="COLOR_ATTACHMENT8_WEBGL",t[t.COLOR_ATTACHMENT9_WEBGL=36073]="COLOR_ATTACHMENT9_WEBGL",t[t.COLOR_ATTACHMENT10_WEBGL=36074]="COLOR_ATTACHMENT10_WEBGL",t[t.COLOR_ATTACHMENT11_WEBGL=36075]="COLOR_ATTACHMENT11_WEBGL",t[t.COLOR_ATTACHMENT12_WEBGL=36076]="COLOR_ATTACHMENT12_WEBGL",t[t.COLOR_ATTACHMENT13_WEBGL=36077]="COLOR_ATTACHMENT13_WEBGL",t[t.COLOR_ATTACHMENT14_WEBGL=36078]="COLOR_ATTACHMENT14_WEBGL",t[t.COLOR_ATTACHMENT15_WEBGL=36079]="COLOR_ATTACHMENT15_WEBGL",t[t.DRAW_BUFFER0_WEBGL=34853]="DRAW_BUFFER0_WEBGL",t[t.DRAW_BUFFER1_WEBGL=34854]="DRAW_BUFFER1_WEBGL",t[t.DRAW_BUFFER2_WEBGL=34855]="DRAW_BUFFER2_WEBGL",t[t.DRAW_BUFFER3_WEBGL=34856]="DRAW_BUFFER3_WEBGL",t[t.DRAW_BUFFER4_WEBGL=34857]="DRAW_BUFFER4_WEBGL",t[t.DRAW_BUFFER5_WEBGL=34858]="DRAW_BUFFER5_WEBGL",t[t.DRAW_BUFFER6_WEBGL=34859]="DRAW_BUFFER6_WEBGL",t[t.DRAW_BUFFER7_WEBGL=34860]="DRAW_BUFFER7_WEBGL",t[t.DRAW_BUFFER8_WEBGL=34861]="DRAW_BUFFER8_WEBGL",t[t.DRAW_BUFFER9_WEBGL=34862]="DRAW_BUFFER9_WEBGL",t[t.DRAW_BUFFER10_WEBGL=34863]="DRAW_BUFFER10_WEBGL",t[t.DRAW_BUFFER11_WEBGL=34864]="DRAW_BUFFER11_WEBGL",t[t.DRAW_BUFFER12_WEBGL=34865]="DRAW_BUFFER12_WEBGL",t[t.DRAW_BUFFER13_WEBGL=34866]="DRAW_BUFFER13_WEBGL",t[t.DRAW_BUFFER14_WEBGL=34867]="DRAW_BUFFER14_WEBGL",t[t.DRAW_BUFFER15_WEBGL=34868]="DRAW_BUFFER15_WEBGL",t[t.MAX_COLOR_ATTACHMENTS_WEBGL=36063]="MAX_COLOR_ATTACHMENTS_WEBGL",t[t.MAX_DRAW_BUFFERS_WEBGL=34852]="MAX_DRAW_BUFFERS_WEBGL",t[t.VERTEX_ARRAY_BINDING_OES=34229]="VERTEX_ARRAY_BINDING_OES",t[t.QUERY_COUNTER_BITS_EXT=34916]="QUERY_COUNTER_BITS_EXT",t[t.CURRENT_QUERY_EXT=34917]="CURRENT_QUERY_EXT",t[t.QUERY_RESULT_EXT=34918]="QUERY_RESULT_EXT",t[t.QUERY_RESULT_AVAILABLE_EXT=34919]="QUERY_RESULT_AVAILABLE_EXT",t[t.TIME_ELAPSED_EXT=35007]="TIME_ELAPSED_EXT",t[t.TIMESTAMP_EXT=36392]="TIMESTAMP_EXT",t[t.GPU_DISJOINT_EXT=36795]="GPU_DISJOINT_EXT"})(b||(b={}));var ye;(function(t){t[t.Buffer=0]="Buffer",t[t.Texture=1]="Texture",t[t.RenderTarget=2]="RenderTarget",t[t.Sampler=3]="Sampler",t[t.Program=4]="Program",t[t.Bindings=5]="Bindings",t[t.InputLayout=6]="InputLayout",t[t.RenderPipeline=7]="RenderPipeline",t[t.ComputePipeline=8]="ComputePipeline",t[t.Readback=9]="Readback",t[t.QueryPool=10]="QueryPool",t[t.RenderBundle=11]="RenderBundle"})(ye||(ye={}));var Te;(function(t){t[t.NEVER=512]="NEVER",t[t.LESS=513]="LESS",t[t.EQUAL=514]="EQUAL",t[t.LEQUAL=515]="LEQUAL",t[t.GREATER=516]="GREATER",t[t.NOTEQUAL=517]="NOTEQUAL",t[t.GEQUAL=518]="GEQUAL",t[t.ALWAYS=519]="ALWAYS"})(Te||(Te={}));var ei;(function(t){t[t.CCW=2305]="CCW",t[t.CW=2304]="CW"})(ei||(ei={}));var lt;(function(t){t[t.NONE=0]="NONE",t[t.FRONT=1]="FRONT",t[t.BACK=2]="BACK",t[t.FRONT_AND_BACK=3]="FRONT_AND_BACK"})(lt||(lt={}));var de;(function(t){t[t.ZERO=0]="ZERO",t[t.ONE=1]="ONE",t[t.SRC=768]="SRC",t[t.ONE_MINUS_SRC=769]="ONE_MINUS_SRC",t[t.DST=774]="DST",t[t.ONE_MINUS_DST=775]="ONE_MINUS_DST",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.DST_ALPHA=772]="DST_ALPHA",t[t.ONE_MINUS_DST_ALPHA=773]="ONE_MINUS_DST_ALPHA",t[t.CONST=32769]="CONST",t[t.ONE_MINUS_CONSTANT=32770]="ONE_MINUS_CONSTANT",t[t.SRC_ALPHA_SATURATE=776]="SRC_ALPHA_SATURATE"})(de||(de={}));var He;(function(t){t[t.ADD=32774]="ADD",t[t.SUBSTRACT=32778]="SUBSTRACT",t[t.REVERSE_SUBSTRACT=32779]="REVERSE_SUBSTRACT",t[t.MIN=32775]="MIN",t[t.MAX=32776]="MAX"})(He||(He={}));var it;(function(t){t[t.CLAMP_TO_EDGE=0]="CLAMP_TO_EDGE",t[t.REPEAT=1]="REPEAT",t[t.MIRRORED_REPEAT=2]="MIRRORED_REPEAT"})(it||(it={}));var Fe;(function(t){t[t.POINT=0]="POINT",t[t.BILINEAR=1]="BILINEAR"})(Fe||(Fe={}));var Ue;(function(t){t[t.NO_MIP=0]="NO_MIP",t[t.NEAREST=1]="NEAREST",t[t.LINEAR=2]="LINEAR"})(Ue||(Ue={}));var Be;(function(t){t[t.POINTS=0]="POINTS",t[t.TRIANGLES=1]="TRIANGLES",t[t.TRIANGLE_STRIP=2]="TRIANGLE_STRIP",t[t.LINES=3]="LINES",t[t.LINE_STRIP=4]="LINE_STRIP"})(Be||(Be={}));var Re;(function(t){t[t.MAP_READ=1]="MAP_READ",t[t.MAP_WRITE=2]="MAP_WRITE",t[t.COPY_SRC=4]="COPY_SRC",t[t.COPY_DST=8]="COPY_DST",t[t.INDEX=16]="INDEX",t[t.VERTEX=32]="VERTEX",t[t.UNIFORM=64]="UNIFORM",t[t.STORAGE=128]="STORAGE",t[t.INDIRECT=256]="INDIRECT",t[t.QUERY_RESOLVE=512]="QUERY_RESOLVE"})(Re||(Re={}));var Nt;(function(t){t[t.STATIC=1]="STATIC",t[t.DYNAMIC=2]="DYNAMIC"})(Nt||(Nt={}));var Cn;(function(t){t[t.VERTEX=1]="VERTEX",t[t.INSTANCE=2]="INSTANCE"})(Cn||(Cn={}));var Af;(function(t){t.LOADED="loaded"})(Af||(Af={}));var pe;(function(t){t[t.TEXTURE_2D=0]="TEXTURE_2D",t[t.TEXTURE_2D_ARRAY=1]="TEXTURE_2D_ARRAY",t[t.TEXTURE_3D=2]="TEXTURE_3D",t[t.TEXTURE_CUBE_MAP=3]="TEXTURE_CUBE_MAP"})(pe||(pe={}));var et;(function(t){t[t.SAMPLED=1]="SAMPLED",t[t.RENDER_TARGET=2]="RENDER_TARGET",t[t.STORAGE=4]="STORAGE"})(et||(et={}));var Ve;(function(t){t[t.NONE=0]="NONE",t[t.RED=1]="RED",t[t.GREEN=2]="GREEN",t[t.BLUE=4]="BLUE",t[t.ALPHA=8]="ALPHA",t[t.RGB=7]="RGB",t[t.ALL=15]="ALL"})(Ve||(Ve={}));var Pe;(function(t){t[t.KEEP=7680]="KEEP",t[t.ZERO=0]="ZERO",t[t.REPLACE=7681]="REPLACE",t[t.INVERT=5386]="INVERT",t[t.INCREMENT_CLAMP=7682]="INCREMENT_CLAMP",t[t.DECREMENT_CLAMP=7683]="DECREMENT_CLAMP",t[t.INCREMENT_WRAP=34055]="INCREMENT_WRAP",t[t.DECREMENT_WRAP=34056]="DECREMENT_WRAP"})(Pe||(Pe={}));var Me;(function(t){t[t.Float=0]="Float",t[t.UnfilterableFloat=1]="UnfilterableFloat",t[t.Uint=2]="Uint",t[t.Sint=3]="Sint",t[t.Depth=4]="Depth"})(Me||(Me={}));var wt;(function(t){t[t.LOWER_LEFT=0]="LOWER_LEFT",t[t.UPPER_LEFT=1]="UPPER_LEFT"})(wt||(wt={}));var ti;(function(t){t[t.NEGATIVE_ONE=0]="NEGATIVE_ONE",t[t.ZERO=1]="ZERO"})(ti||(ti={}));var po;(function(t){t[t.OcclusionConservative=0]="OcclusionConservative"})(po||(po={}));var Z;(function(t){t[t.U8=1]="U8",t[t.U16=2]="U16",t[t.U32=3]="U32",t[t.S8=4]="S8",t[t.S16=5]="S16",t[t.S32=6]="S32",t[t.F16=7]="F16",t[t.F32=8]="F32",t[t.BC1=65]="BC1",t[t.BC2=66]="BC2",t[t.BC3=67]="BC3",t[t.BC4_UNORM=68]="BC4_UNORM",t[t.BC4_SNORM=69]="BC4_SNORM",t[t.BC5_UNORM=70]="BC5_UNORM",t[t.BC5_SNORM=71]="BC5_SNORM",t[t.U16_PACKED_5551=97]="U16_PACKED_5551",t[t.U16_PACKED_565=98]="U16_PACKED_565",t[t.D24=129]="D24",t[t.D32F=130]="D32F",t[t.D24S8=131]="D24S8",t[t.D32FS8=132]="D32FS8"})(Z||(Z={}));var ne;(function(t){t[t.R=1]="R",t[t.RG=2]="RG",t[t.RGB=3]="RGB",t[t.RGBA=4]="RGBA",t[t.A=5]="A"})(ne||(ne={}));var ee;(function(t){t[t.None=0]="None",t[t.Normalized=1]="Normalized",t[t.sRGB=2]="sRGB",t[t.Depth=4]="Depth",t[t.Stencil=8]="Stencil",t[t.RenderTarget=16]="RenderTarget",t[t.Luminance=32]="Luminance"})(ee||(ee={}));function ae(t,e,n){return t<<16|e<<8|n}var F;(function(t){t[t.ALPHA=ae(Z.U8,ne.A,ee.None)]="ALPHA",t[t.U8_LUMINANCE=ae(Z.U8,ne.A,ee.Luminance)]="U8_LUMINANCE",t[t.F16_LUMINANCE=ae(Z.F16,ne.A,ee.Luminance)]="F16_LUMINANCE",t[t.F32_LUMINANCE=ae(Z.F32,ne.A,ee.Luminance)]="F32_LUMINANCE",t[t.F16_R=ae(Z.F16,ne.R,ee.None)]="F16_R",t[t.F16_RG=ae(Z.F16,ne.RG,ee.None)]="F16_RG",t[t.F16_RGB=ae(Z.F16,ne.RGB,ee.None)]="F16_RGB",t[t.F16_RGBA=ae(Z.F16,ne.RGBA,ee.None)]="F16_RGBA",t[t.F32_R=ae(Z.F32,ne.R,ee.None)]="F32_R",t[t.F32_RG=ae(Z.F32,ne.RG,ee.None)]="F32_RG",t[t.F32_RGB=ae(Z.F32,ne.RGB,ee.None)]="F32_RGB",t[t.F32_RGBA=ae(Z.F32,ne.RGBA,ee.None)]="F32_RGBA",t[t.U8_R=ae(Z.U8,ne.R,ee.None)]="U8_R",t[t.U8_R_NORM=ae(Z.U8,ne.R,ee.Normalized)]="U8_R_NORM",t[t.U8_RG=ae(Z.U8,ne.RG,ee.None)]="U8_RG",t[t.U8_RG_NORM=ae(Z.U8,ne.RG,ee.Normalized)]="U8_RG_NORM",t[t.U8_RGB=ae(Z.U8,ne.RGB,ee.None)]="U8_RGB",t[t.U8_RGB_NORM=ae(Z.U8,ne.RGB,ee.Normalized)]="U8_RGB_NORM",t[t.U8_RGB_SRGB=ae(Z.U8,ne.RGB,ee.sRGB|ee.Normalized)]="U8_RGB_SRGB",t[t.U8_RGBA=ae(Z.U8,ne.RGBA,ee.None)]="U8_RGBA",t[t.U8_RGBA_NORM=ae(Z.U8,ne.RGBA,ee.Normalized)]="U8_RGBA_NORM",t[t.U8_RGBA_SRGB=ae(Z.U8,ne.RGBA,ee.sRGB|ee.Normalized)]="U8_RGBA_SRGB",t[t.U16_R=ae(Z.U16,ne.R,ee.None)]="U16_R",t[t.U16_R_NORM=ae(Z.U16,ne.R,ee.Normalized)]="U16_R_NORM",t[t.U16_RG_NORM=ae(Z.U16,ne.RG,ee.Normalized)]="U16_RG_NORM",t[t.U16_RGBA_NORM=ae(Z.U16,ne.RGBA,ee.Normalized)]="U16_RGBA_NORM",t[t.U16_RGBA=ae(Z.U16,ne.RGBA,ee.None)]="U16_RGBA",t[t.U16_RGB=ae(Z.U16,ne.RGB,ee.None)]="U16_RGB",t[t.U16_RG=ae(Z.U16,ne.RG,ee.None)]="U16_RG",t[t.U32_R=ae(Z.U32,ne.R,ee.None)]="U32_R",t[t.U32_RG=ae(Z.U32,ne.RG,ee.None)]="U32_RG",t[t.U32_RGB=ae(Z.U32,ne.RGB,ee.None)]="U32_RGB",t[t.U32_RGBA=ae(Z.U32,ne.RGBA,ee.None)]="U32_RGBA",t[t.S8_R=ae(Z.S8,ne.R,ee.None)]="S8_R",t[t.S8_R_NORM=ae(Z.S8,ne.R,ee.Normalized)]="S8_R_NORM",t[t.S8_RG_NORM=ae(Z.S8,ne.RG,ee.Normalized)]="S8_RG_NORM",t[t.S8_RGB_NORM=ae(Z.S8,ne.RGB,ee.Normalized)]="S8_RGB_NORM",t[t.S8_RGBA_NORM=ae(Z.S8,ne.RGBA,ee.Normalized)]="S8_RGBA_NORM",t[t.S16_R=ae(Z.S16,ne.R,ee.None)]="S16_R",t[t.S16_RG=ae(Z.S16,ne.RG,ee.None)]="S16_RG",t[t.S16_RG_NORM=ae(Z.S16,ne.RG,ee.Normalized)]="S16_RG_NORM",t[t.S16_RGB_NORM=ae(Z.S16,ne.RGB,ee.Normalized)]="S16_RGB_NORM",t[t.S16_RGBA=ae(Z.S16,ne.RGBA,ee.None)]="S16_RGBA",t[t.S16_RGBA_NORM=ae(Z.S16,ne.RGBA,ee.Normalized)]="S16_RGBA_NORM",t[t.S32_R=ae(Z.S32,ne.R,ee.None)]="S32_R",t[t.S32_RG=ae(Z.S32,ne.RG,ee.None)]="S32_RG",t[t.S32_RGB=ae(Z.S32,ne.RGB,ee.None)]="S32_RGB",t[t.S32_RGBA=ae(Z.S32,ne.RGBA,ee.None)]="S32_RGBA",t[t.U16_RGBA_5551=ae(Z.U16_PACKED_5551,ne.RGBA,ee.Normalized)]="U16_RGBA_5551",t[t.U16_RGB_565=ae(Z.U16_PACKED_565,ne.RGB,ee.Normalized)]="U16_RGB_565",t[t.BC1=ae(Z.BC1,ne.RGBA,ee.Normalized)]="BC1",t[t.BC1_SRGB=ae(Z.BC1,ne.RGBA,ee.Normalized|ee.sRGB)]="BC1_SRGB",t[t.BC2=ae(Z.BC2,ne.RGBA,ee.Normalized)]="BC2",t[t.BC2_SRGB=ae(Z.BC2,ne.RGBA,ee.Normalized|ee.sRGB)]="BC2_SRGB",t[t.BC3=ae(Z.BC3,ne.RGBA,ee.Normalized)]="BC3",t[t.BC3_SRGB=ae(Z.BC3,ne.RGBA,ee.Normalized|ee.sRGB)]="BC3_SRGB",t[t.BC4_UNORM=ae(Z.BC4_UNORM,ne.R,ee.Normalized)]="BC4_UNORM",t[t.BC4_SNORM=ae(Z.BC4_SNORM,ne.R,ee.Normalized)]="BC4_SNORM",t[t.BC5_UNORM=ae(Z.BC5_UNORM,ne.RG,ee.Normalized)]="BC5_UNORM",t[t.BC5_SNORM=ae(Z.BC5_SNORM,ne.RG,ee.Normalized)]="BC5_SNORM",t[t.D24=ae(Z.D24,ne.R,ee.Depth)]="D24",t[t.D24_S8=ae(Z.D24S8,ne.RG,ee.Depth|ee.Stencil)]="D24_S8",t[t.D32F=ae(Z.D32F,ne.R,ee.Depth)]="D32F",t[t.D32F_S8=ae(Z.D32FS8,ne.RG,ee.Depth|ee.Stencil)]="D32F_S8",t[t.U8_RGB_RT=ae(Z.U8,ne.RGB,ee.RenderTarget|ee.Normalized)]="U8_RGB_RT",t[t.U8_RGBA_RT=ae(Z.U8,ne.RGBA,ee.RenderTarget|ee.Normalized)]="U8_RGBA_RT",t[t.U8_RGBA_RT_SRGB=ae(Z.U8,ne.RGBA,ee.RenderTarget|ee.Normalized|ee.sRGB)]="U8_RGBA_RT_SRGB"})(F||(F={}));function Wa(t){return t>>>8&255}function kt(t){return t>>>16&255}function Jn(t){return t&255}function Xd(t){switch(t){case Z.F32:case Z.U32:case Z.S32:return 4;case Z.U16:case Z.S16:case Z.F16:return 2;case Z.U8:case Z.S8:return 1;default:throw new Error("whoops")}}function Wd(t){return Xd(kt(t))}function O3(t){var e=Xd(kt(t)),n=Wa(t);return e*n}function jd(t){var e=Jn(t);if(e&ee.Depth)return Me.Depth;if(e&ee.Normalized)return Me.Float;var n=kt(t);if(n===Z.F16||n===Z.F32)return Me.Float;if(n===Z.U8||n===Z.U16||n===Z.U32)return Me.Uint;if(n===Z.S8||n===Z.S16||n===Z.S32)return Me.Sint;throw new Error("whoops")}function ce(t,e){if(e===void 0&&(e=""),!t)throw new Error("Assert fail: ".concat(e))}function En(t){if(t!=null)return t;throw new Error("Missing object")}function $d(t,e){return t.r===e.r&&t.g===e.g&&t.b===e.b&&t.a===e.a}function Yd(t,e){t.r=e.r,t.g=e.g,t.b=e.b,t.a=e.a}function Zd(t){var e=t.r,n=t.g,r=t.b,i=t.a;return{r:e,g:n,b:r,a:i}}function si(t,e,n,r){return r===void 0&&(r=1),{r:t,g:e,b:n,a:r}}var No=si(0,0,0,0);si(0,0,0,1);var M3=si(1,1,1,0);si(1,1,1,1);function _o(t){return!!(t&&(t&t-1)===0)}function Jt(t,e){return t??e}function P3(t){return t===void 0?null:t}function vo(t,e){var n=e-1;return t+n&~n}function N3(t,e){for(var n=new Array(t),r=0;r<t;r++)n[r]=e();return n}function F3(t,e){e===void 0&&(e=1);var n=t.split(`
`);return n.map(function(r,i){return"".concat(B3(""+(e+i),4," "),"  ").concat(r)}).join(`
`)}function B3(t,e,n){for(;t.length<e;)t="".concat(n).concat(t);return t}function Tf(t,e){t.blendDstFactor=e.blendDstFactor,t.blendSrcFactor=e.blendSrcFactor,t.blendMode=e.blendMode}function go(t,e){return t===void 0&&(t={}),t.compare=e.compare,t.depthFailOp=e.depthFailOp,t.passOp=e.passOp,t.failOp=e.failOp,t.mask=e.mask,t}function Gd(t,e){return t===void 0&&(t={rgbBlendState:{},alphaBlendState:{},channelWriteMask:0}),Tf(t.rgbBlendState,e.rgbBlendState),Tf(t.alphaBlendState,e.alphaBlendState),t.channelWriteMask=e.channelWriteMask,t}function Kd(t,e){t.length!==e.length&&(t.length=e.length);for(var n=0;n<e.length;n++)t[n]=Gd(t[n],e[n])}function D3(t,e){e.attachmentsState!==void 0&&Kd(t.attachmentsState,e.attachmentsState),t.blendConstant&&e.blendConstant&&Yd(t.blendConstant,e.blendConstant),t.depthCompare=Jt(e.depthCompare,t.depthCompare),t.depthWrite=Jt(e.depthWrite,t.depthWrite),t.stencilWrite=Jt(e.stencilWrite,t.stencilWrite),t.stencilFront&&e.stencilFront&&go(t.stencilFront,e.stencilFront),t.stencilBack&&e.stencilBack&&go(t.stencilBack,e.stencilBack),t.cullMode=Jt(e.cullMode,t.cullMode),t.frontFace=Jt(e.frontFace,t.frontFace),t.polygonOffset=Jt(e.polygonOffset,t.polygonOffset),t.polygonOffsetFactor=Jt(e.polygonOffsetFactor,t.polygonOffsetFactor),t.polygonOffsetUnits=Jt(e.polygonOffsetUnits,t.polygonOffsetUnits)}function er(t){var e=Object.assign({},t);return e.attachmentsState=[],Kd(e.attachmentsState,t.attachmentsState),e.blendConstant=e.blendConstant&&Zd(e.blendConstant),e.stencilFront=go(void 0,t.stencilFront),e.stencilBack=go(void 0,t.stencilBack),e}var Sf={blendMode:He.ADD,blendSrcFactor:de.ONE,blendDstFactor:de.ZERO},tr={attachmentsState:[{channelWriteMask:Ve.ALL,rgbBlendState:Sf,alphaBlendState:Sf}],blendConstant:Zd(No),depthWrite:!0,depthCompare:Te.LEQUAL,stencilWrite:!1,stencilFront:{compare:Te.ALWAYS,passOp:Pe.KEEP,depthFailOp:Pe.KEEP,failOp:Pe.KEEP},stencilBack:{compare:Te.ALWAYS,passOp:Pe.KEEP,depthFailOp:Pe.KEEP,failOp:Pe.KEEP},cullMode:lt.NONE,frontFace:ei.CCW,polygonOffset:!1,polygonOffsetFactor:0,polygonOffsetUnits:0};function L3(t,e){t===void 0&&(t=null),e===void 0&&(e=tr);var n=er(e);return t!==null&&D3(n,t),n}L3({depthCompare:Te.ALWAYS,depthWrite:!1},tr);var qd={texture:null,sampler:null,formatKind:Me.Float,dimension:pe.TEXTURE_2D};function sn(t,e,n){if(t.length!==e.length)return!1;for(var r=0;r<t.length;r++)if(!n(t[r],e[r]))return!1;return!0}function Xn(t,e){for(var n=Array(t.length),r=0;r<t.length;r++)n[r]=e(t[r]);return n}function w3(t,e){return t.texture===e.texture&&t.binding===e.binding}function Rf(t,e){return t.buffer===e.buffer&&t.size===e.size&&t.binding===e.binding&&t.offset===e.offset}function U3(t,e){return t===null?e===null:e===null?!1:t.sampler===e.sampler&&t.texture===e.texture&&t.dimension===e.dimension&&t.formatKind===e.formatKind&&t.comparison===e.comparison}function k3(t,e){return t.samplerBindings=t.samplerBindings||[],t.uniformBufferBindings=t.uniformBufferBindings||[],t.storageBufferBindings=t.storageBufferBindings||[],t.storageTextureBindings=t.storageTextureBindings||[],e.samplerBindings=e.samplerBindings||[],e.uniformBufferBindings=e.uniformBufferBindings||[],e.storageBufferBindings=e.storageBufferBindings||[],e.storageTextureBindings=e.storageTextureBindings||[],!(t.samplerBindings.length!==e.samplerBindings.length||!sn(t.samplerBindings,e.samplerBindings,U3)||!sn(t.uniformBufferBindings,e.uniformBufferBindings,Rf)||!sn(t.storageBufferBindings,e.storageBufferBindings,Rf)||!sn(t.storageTextureBindings,e.storageTextureBindings,w3))}function Cf(t,e){return t.blendMode==e.blendMode&&t.blendSrcFactor===e.blendSrcFactor&&t.blendDstFactor===e.blendDstFactor}function z3(t,e){return!(!Cf(t.rgbBlendState,e.rgbBlendState)||!Cf(t.alphaBlendState,e.alphaBlendState)||t.channelWriteMask!==e.channelWriteMask)}function mo(t,e){return t.compare==e.compare&&t.depthFailOp===e.depthFailOp&&t.failOp===e.failOp&&t.passOp===e.passOp&&t.mask===e.mask}function V3(t,e){return!sn(t.attachmentsState,e.attachmentsState,z3)||t.blendConstant&&e.blendConstant&&!$d(t.blendConstant,e.blendConstant)||t.stencilFront&&e.stencilFront&&!mo(t.stencilFront,e.stencilFront)||t.stencilBack&&e.stencilBack&&!mo(t.stencilBack,e.stencilBack)?!1:t.depthCompare===e.depthCompare&&t.depthWrite===e.depthWrite&&t.stencilWrite===e.stencilWrite&&t.cullMode===e.cullMode&&t.frontFace===e.frontFace&&t.polygonOffset===e.polygonOffset&&t.polygonOffsetFactor===e.polygonOffsetFactor&&t.polygonOffsetUnits===e.polygonOffsetUnits}function Qd(t,e){return t.id===e.id}function H3(t,e){return t===e}function X3(t,e){return!(t.topology!==e.topology||t.inputLayout!==e.inputLayout||t.sampleCount!==e.sampleCount||t.megaStateDescriptor&&e.megaStateDescriptor&&!V3(t.megaStateDescriptor,e.megaStateDescriptor)||!Qd(t.program,e.program)||!sn(t.colorAttachmentFormats,e.colorAttachmentFormats,H3)||t.depthStencilAttachmentFormat!==e.depthStencilAttachmentFormat)}function W3(t,e){return t.offset===e.offset&&t.shaderLocation===e.shaderLocation&&t.format===e.format&&t.divisor===e.divisor}function j3(t,e){return St(t)?St(e):St(e)?!1:t.arrayStride===e.arrayStride&&t.stepMode===e.stepMode&&sn(t.attributes,e.attributes,W3)}function $3(t,e){return!(t.indexBufferFormat!==e.indexBufferFormat||!sn(t.vertexBufferDescriptors,e.vertexBufferDescriptors,j3)||!Qd(t.program,e.program))}function Y3(t){var e=t.sampler,n=t.texture,r=t.dimension,i=t.formatKind,o=t.comparison;return{sampler:e,texture:n,dimension:r,formatKind:i,comparison:o}}function xf(t){var e=t.buffer,n=t.size,r=t.binding,i=t.offset;return{binding:r,buffer:e,offset:i,size:n}}function Z3(t){var e=t.binding,n=t.texture;return{binding:e,texture:n}}function G3(t){var e=t.samplerBindings&&Xn(t.samplerBindings,Y3),n=t.uniformBufferBindings&&Xn(t.uniformBufferBindings,xf),r=t.storageBufferBindings&&Xn(t.storageBufferBindings,xf),i=t.storageTextureBindings&&Xn(t.storageTextureBindings,Z3);return{samplerBindings:e,uniformBufferBindings:n,storageBufferBindings:r,storageTextureBindings:i,pipeline:t.pipeline}}function K3(t){var e=t.inputLayout,n=t.program,r=t.topology,i=t.megaStateDescriptor&&er(t.megaStateDescriptor),o=t.colorAttachmentFormats.slice(),s=t.depthStencilAttachmentFormat,a=t.sampleCount;return{inputLayout:e,megaStateDescriptor:i,program:n,topology:r,colorAttachmentFormats:o,depthStencilAttachmentFormat:s,sampleCount:a}}function q3(t){var e=t.shaderLocation,n=t.format,r=t.offset,i=t.divisor;return{shaderLocation:e,format:n,offset:r,divisor:i}}function Q3(t){if(St(t))return t;var e=t.arrayStride,n=t.stepMode,r=Xn(t.attributes,q3);return{arrayStride:e,stepMode:n,attributes:r}}function J3(t){var e=Xn(t.vertexBufferDescriptors,Q3),n=t.indexBufferFormat,r=t.program;return{vertexBufferDescriptors:e,indexBufferFormat:n,program:r}}var ge,eR=/([^[]*)(\[[0-9]+\])?/;function tR(t){if(t[t.length-1]!=="]")return{name:t,length:1,isArray:!1};var e=t.match(eR);if(!e||e.length<2)throw new Error("Failed to parse GLSL uniform name ".concat(t));return{name:e[1],length:Number(e[2])||1,isArray:!!e[2]}}function rt(){var t=null;return function(e,n,r){var i=t!==r;return i&&(e.uniform1i(n,r),t=r),i}}function be(t,e,n,r){var i=null,o=null;return function(s,a,u){var l=e(u,n),f=l.length,c=!1;if(i===null)i=new Float32Array(f),o=f,c=!0;else{ce(o===f,"Uniform length cannot change.");for(var h=0;h<f;++h)if(l[h]!==i[h]){c=!0;break}}return c&&(r(s,t,a,l),i.set(l)),c}}function Je(t,e,n,r){t[e](n,r)}function Ht(t,e,n,r){t[e](n,!1,r)}var nR={},rR={},iR={},bf=[0];function ja(t,e,n,r){e===1&&typeof t=="boolean"&&(t=t?1:0),Number.isFinite(t)&&(bf[0]=t,t=bf);var i=t.length;if(t instanceof n)return t;var o=r[i];o||(o=new n(i),r[i]=o);for(var s=0;s<i;s++)o[s]=t[s];return o}function ht(t,e){return ja(t,e,Float32Array,nR)}function en(t,e){return ja(t,e,Int32Array,rR)}function Mi(t,e){return ja(t,e,Uint32Array,iR)}var oR=(ge={},ge[b.FLOAT]=be.bind(null,"uniform1fv",ht,1,Je),ge[b.FLOAT_VEC2]=be.bind(null,"uniform2fv",ht,2,Je),ge[b.FLOAT_VEC3]=be.bind(null,"uniform3fv",ht,3,Je),ge[b.FLOAT_VEC4]=be.bind(null,"uniform4fv",ht,4,Je),ge[b.INT]=be.bind(null,"uniform1iv",en,1,Je),ge[b.INT_VEC2]=be.bind(null,"uniform2iv",en,2,Je),ge[b.INT_VEC3]=be.bind(null,"uniform3iv",en,3,Je),ge[b.INT_VEC4]=be.bind(null,"uniform4iv",en,4,Je),ge[b.BOOL]=be.bind(null,"uniform1iv",en,1,Je),ge[b.BOOL_VEC2]=be.bind(null,"uniform2iv",en,2,Je),ge[b.BOOL_VEC3]=be.bind(null,"uniform3iv",en,3,Je),ge[b.BOOL_VEC4]=be.bind(null,"uniform4iv",en,4,Je),ge[b.FLOAT_MAT2]=be.bind(null,"uniformMatrix2fv",ht,4,Ht),ge[b.FLOAT_MAT3]=be.bind(null,"uniformMatrix3fv",ht,9,Ht),ge[b.FLOAT_MAT4]=be.bind(null,"uniformMatrix4fv",ht,16,Ht),ge[b.UNSIGNED_INT]=be.bind(null,"uniform1uiv",Mi,1,Je),ge[b.UNSIGNED_INT_VEC2]=be.bind(null,"uniform2uiv",Mi,2,Je),ge[b.UNSIGNED_INT_VEC3]=be.bind(null,"uniform3uiv",Mi,3,Je),ge[b.UNSIGNED_INT_VEC4]=be.bind(null,"uniform4uiv",Mi,4,Je),ge[b.FLOAT_MAT2x3]=be.bind(null,"uniformMatrix2x3fv",ht,6,Ht),ge[b.FLOAT_MAT2x4]=be.bind(null,"uniformMatrix2x4fv",ht,8,Ht),ge[b.FLOAT_MAT3x2]=be.bind(null,"uniformMatrix3x2fv",ht,6,Ht),ge[b.FLOAT_MAT3x4]=be.bind(null,"uniformMatrix3x4fv",ht,12,Ht),ge[b.FLOAT_MAT4x2]=be.bind(null,"uniformMatrix4x2fv",ht,8,Ht),ge[b.FLOAT_MAT4x3]=be.bind(null,"uniformMatrix4x3fv",ht,12,Ht),ge[b.SAMPLER_2D]=rt,ge[b.SAMPLER_CUBE]=rt,ge[b.SAMPLER_3D]=rt,ge[b.SAMPLER_2D_SHADOW]=rt,ge[b.SAMPLER_2D_ARRAY]=rt,ge[b.SAMPLER_2D_ARRAY_SHADOW]=rt,ge[b.SAMPLER_CUBE_SHADOW]=rt,ge[b.INT_SAMPLER_2D]=rt,ge[b.INT_SAMPLER_3D]=rt,ge[b.INT_SAMPLER_CUBE]=rt,ge[b.INT_SAMPLER_2D_ARRAY]=rt,ge[b.UNSIGNED_INT_SAMPLER_2D]=rt,ge[b.UNSIGNED_INT_SAMPLER_3D]=rt,ge[b.UNSIGNED_INT_SAMPLER_CUBE]=rt,ge[b.UNSIGNED_INT_SAMPLER_2D_ARRAY]=rt,ge);function If(t,e,n){var r=oR[n.type];if(!r)throw new Error("Unknown GLSL uniform type ".concat(n.type));return r().bind(null,t,e)}var sR={"[object Int8Array]":5120,"[object Int16Array]":5122,"[object Int32Array]":5124,"[object Uint8Array]":5121,"[object Uint8ClampedArray]":5121,"[object Uint16Array]":5123,"[object Uint32Array]":5125,"[object Float32Array]":5126,"[object Float64Array]":5121,"[object ArrayBuffer]":5121};function aR(t){return Object.prototype.toString.call(t)in sR}function br(t,e){return"#define ".concat(t," ").concat(e)}function uR(t){var e={};return t.replace(/^\s*#define\s*(\S*)\s*(\S*)\s*$/gm,function(n,r,i){var o=Number(i);return e[r]=isNaN(o)?i:o,""}),e}function lR(t,e){var n=[];return t.replace(/^\s*layout\(location\s*=\s*(\S*)\)\s*in\s+\S+\s*(.*);$/gm,function(r,i,o){var s=Number(i);return n.push({location:isNaN(s)?e[i]:s,name:o}),""}),n}function Of(t){if(t===void 0)return null;var e=/binding\s*=\s*(\d+)/.exec(t);if(e!==null){var n=parseInt(e[1],10);if(!Number.isNaN(n))return n}return null}function Mf(t){var e="",n=t;return[n,e]}function Eo(t,e,n,r,i){var o;r===void 0&&(r=null),i===void 0&&(i=!0);var s=t.glslVersion==="#version 100",a=e==="frag"&&((o=n.match(/^\s*layout\(location\s*=\s*\d*\)\s*out\s+vec4\s*(.*);$/gm))===null||o===void 0?void 0:o.length)>1,u=n.replace(`\r
`,`
`).split(`
`).map(function(D){return D.replace(/[/][/].*$/,"")}).filter(function(D){var k=!D||/^\s+$/.test(D);return!k}),l="";r!==null&&(l=Object.keys(r).map(function(D){return br(D,r[D])}).join(`
`));var f=u.find(function(D){return D.startsWith("precision")})||"precision mediump float;",c=i?u.filter(function(D){return!D.startsWith("precision")}).join(`
`):u.join(`
`),h="";if(t.viewportOrigin===wt.UPPER_LEFT&&(h+="".concat(br("VIEWPORT_ORIGIN_TL","1"),`
`)),t.clipSpaceNearZ===ti.ZERO&&(h+="".concat(br("CLIPSPACE_NEAR_ZERO","1"),`
`)),t.explicitBindingLocations){var d=0,p=0,_=0;c=c.replace(/^\s*(layout\((.*)\))?\s*uniform(.+{)$/gm,function(D,k,z,K){var H=z?"".concat(z,", "):"";return"layout(".concat(H,"set = ").concat(d,", binding = ").concat(p++,") uniform ").concat(K)}),d++,p=0,ce(t.separateSamplerTextures),c=c.replace(/^\s*(layout\((.*)\))?\s*uniform sampler(\w+) (.*);/gm,function(D,k,z,K,H){var w=Of(z);w===null&&(w=p++);var v=It(Mf(K),2),C=v[0],I=v[1];return e==="frag"?`
layout(set = `.concat(d,", binding = ").concat(w*2+0,") uniform texture").concat(C," T_").concat(H,`;
layout(set = `).concat(d,", binding = ").concat(w*2+1,") uniform sampler").concat(I," S_").concat(H,";").trim():""}),c=c.replace(e==="frag"?/^\s*\b(varying|in)\b/gm:/^\s*\b(varying|out)\b/gm,function(D,k){return"layout(location = ".concat(_++,") ").concat(k)}),h+="".concat(br("gl_VertexID","gl_VertexIndex"),`
`),h+="".concat(br("gl_InstanceID","gl_InstanceIndex"),`
`),f=f.replace(/^precision (.*) sampler(.*);$/gm,"")}else{var g=0;c=c.replace(/^\s*(layout\((.*)\))?\s*uniform sampler(\w+) (.*);/gm,function(D,k,z,K,H){var w=Of(z);return w===null&&(w=g++),"uniform sampler".concat(K," ").concat(H,"; // BINDING=").concat(w)})}if(c=c.replace(/\bPU_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return"SAMPLER_".concat(k,"(P_").concat(z,")")}),c=c.replace(/\bPF_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return"PP_SAMPLER_".concat(k,"(P_").concat(z,")")}),c=c.replace(/\bPU_TEXTURE\((.*?)\)/g,function(D,k){return"TEXTURE(P_".concat(k,")")}),t.separateSamplerTextures)c=c.replace(/\bPD_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){var K=It(Mf(k),2),H=K[0],w=K[1];return"texture".concat(H," T_P_").concat(z,", sampler").concat(w," S_P_").concat(z)}),c=c.replace(/\bPP_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return"T_".concat(z,", S_").concat(z)}),c=c.replace(/\bSAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return"sampler".concat(k,"(T_").concat(z,", S_").concat(z,")")}),c=c.replace(/\bTEXTURE\((.*?)\)/g,function(D,k){return"T_".concat(k)});else{var A=[];c=c.replace(/\bPD_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return"sampler".concat(k," P_").concat(z)}),c=c.replace(/\bPP_SAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return z}),c=c.replace(/\bSAMPLER_(\w+)\((.*?)\)/g,function(D,k,z){return A.push([z,k]),z}),s&&A.forEach(function(D){var k=It(D,2),z=k[0],K=k[1];c=c.replace(new RegExp("texture\\(".concat(z),"g"),function(){return"texture".concat(K,"(").concat(z)})}),c=c.replace(/\bTEXTURE\((.*?)\)/g,function(D,k){return k})}var T="".concat(s?"":t.glslVersion,`
`).concat(s&&a?`#extension GL_EXT_draw_buffers : require
`:"",`
`).concat(s&&e==="frag"?`#extension GL_OES_standard_derivatives : enable
`:"").concat(i?f:"",`
`).concat(h||"").concat(l?l+`
`:"",`
`).concat(c,`
`).trim();if(t.explicitBindingLocations&&e==="frag"&&(T=T.replace(/^\b(out)\b/g,function(D,k){return"layout(location = 0) ".concat(k)})),s){if(e==="frag"&&(T=T.replace(/^\s*in\s+(\S+)\s*(.*);$/gm,function(D,k,z){return"varying ".concat(k," ").concat(z,`;
`)})),e==="vert"&&(T=T.replace(/^\s*out\s+(\S+)\s*(.*);$/gm,function(D,k,z){return"varying ".concat(k," ").concat(z,`;
`)}),T=T.replace(/^\s*layout\(location\s*=\s*\S*\)\s*in\s+(\S+)\s*(.*);$/gm,function(D,k,z){return"attribute ".concat(k," ").concat(z,`;
`)})),T=T.replace(/\s*uniform\s*.*\s*{((?:\s*.*\s*)*?)};/g,function(D,k){return k.trim().replace(/^.*$/gm,function(z){var K=z.trim();return K.startsWith("#")?K:z?"uniform ".concat(K):""})}),e==="frag")if(a){var x=[];T=T.replace(/^\s*layout\(location\s*=\s*\d*\)\s*out\s+vec4\s*(.*);$/gm,function(D,k){return x.push(k),"vec4 ".concat(k,`;
`)});var P=T.lastIndexOf("}");T=T.substring(0,P)+`
    `.concat(x.map(function(D,k){return"gl_FragData[".concat(k,"] = ").concat(D,`;
    `)}).join(`
`))+T.substring(P)}else{var B;if(T=T.replace(/^\s*out\s+(\S+)\s*(.*);$/gm,function(D,k,z){return B=z,"".concat(k," ").concat(z,`;
`)}),B){var P=T.lastIndexOf("}");T=T.substring(0,P)+`
  gl_FragColor = vec4(`.concat(B,`);
`)+T.substring(P)}}T=T.replace(/^\s*layout\((.*)\)/gm,"")}return T}var Ct=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=t.call(this)||this;return o.id=r,o.device=i,o.device.resourceCreationTracker!==null&&o.device.resourceCreationTracker.trackResourceCreated(o),o}return e.prototype.destroy=function(){this.device.resourceCreationTracker!==null&&this.device.resourceCreationTracker.trackResourceDestroyed(this)},e})(Hd),cR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.Bindings;var a=o.uniformBufferBindings,u=o.samplerBindings;return s.uniformBufferBindings=a||[],s.samplerBindings=u||[],s.bindingLayouts=s.createBindingLayouts(),s}return e.prototype.createBindingLayouts=function(){var n=0,r=0,i=[],o=this.uniformBufferBindings.length,s=this.samplerBindings.length;return i.push({firstUniformBuffer:n,numUniformBuffers:o,firstSampler:r,numSamplers:s}),n+=o,r+=s,{numUniformBuffers:n,numSamplers:r,bindingLayoutTables:i}},e})(Ct),Ir;function ie(t){return Ir!==void 0?Ir:typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?(Ir=!0,!0):(Ir=!!(t&&t._version===2),Ir)}function Jd(t){var e=kt(t);switch(e){case Z.BC1:case Z.BC2:case Z.BC3:case Z.BC4_UNORM:case Z.BC4_SNORM:case Z.BC5_UNORM:case Z.BC5_SNORM:return!0;default:return!1}}function ep(t){var e=Jn(t);if(e&ee.Normalized)return!1;var n=kt(t);return n===Z.S8||n===Z.S16||n===Z.S32||n===Z.U8||n===Z.U16||n===Z.U32}function fR(t){switch(t){case Nt.STATIC:return b.STATIC_DRAW;case Nt.DYNAMIC:return b.DYNAMIC_DRAW}}function Pf(t){if(t&Re.INDEX)return b.ELEMENT_ARRAY_BUFFER;if(t&Re.VERTEX)return b.ARRAY_BUFFER;if(t&Re.UNIFORM)return b.UNIFORM_BUFFER}function hR(t){switch(t){case Be.TRIANGLES:return b.TRIANGLES;case Be.POINTS:return b.POINTS;case Be.TRIANGLE_STRIP:return b.TRIANGLE_STRIP;case Be.LINES:return b.LINES;case Be.LINE_STRIP:return b.LINE_STRIP;default:throw new Error("Unknown primitive topology mode")}}function dR(t){switch(t){case Z.U8:return b.UNSIGNED_BYTE;case Z.U16:return b.UNSIGNED_SHORT;case Z.U32:return b.UNSIGNED_INT;case Z.S8:return b.BYTE;case Z.S16:return b.SHORT;case Z.S32:return b.INT;case Z.F16:return b.HALF_FLOAT;case Z.F32:return b.FLOAT;default:throw new Error("whoops")}}function pR(t){switch(t){case ne.R:return 1;case ne.RG:return 2;case ne.RGB:return 3;case ne.RGBA:return 4;default:return 1}}function _R(t){var e=kt(t),n=Wa(t),r=Jn(t),i=dR(e),o=pR(n),s=!!(r&ee.Normalized);return{size:o,type:i,normalized:s}}function vR(t){switch(t){case F.U8_R:return b.UNSIGNED_BYTE;case F.U16_R:return b.UNSIGNED_SHORT;case F.U32_R:return b.UNSIGNED_INT;default:throw new Error("whoops")}}function Or(t){switch(t){case it.CLAMP_TO_EDGE:return b.CLAMP_TO_EDGE;case it.REPEAT:return b.REPEAT;case it.MIRRORED_REPEAT:return b.MIRRORED_REPEAT;default:throw new Error("whoops")}}function Pi(t,e){if(e===Ue.LINEAR&&t===Fe.BILINEAR)return b.LINEAR_MIPMAP_LINEAR;if(e===Ue.LINEAR&&t===Fe.POINT)return b.NEAREST_MIPMAP_LINEAR;if(e===Ue.NEAREST&&t===Fe.BILINEAR)return b.LINEAR_MIPMAP_NEAREST;if(e===Ue.NEAREST&&t===Fe.POINT)return b.NEAREST_MIPMAP_NEAREST;if(e===Ue.NO_MIP&&t===Fe.BILINEAR)return b.LINEAR;if(e===Ue.NO_MIP&&t===Fe.POINT)return b.NEAREST;throw new Error("Unknown texture filter mode")}function Kn(t,e){e===void 0&&(e=0);var n=t;return n.gl_buffer_pages[e/n.pageByteSize|0]}function zn(t){var e=t;return e.gl_texture}function fa(t){var e=t;return e.gl_sampler}function Mr(t,e){t.name=e,t.__SPECTOR_Metadata={name:e}}function Nf(t,e){for(var n=[];;){var r=e.exec(t);if(!r)break;n.push(r)}return n}function tn(t){return t.blendMode==He.ADD&&t.blendSrcFactor==de.ONE&&t.blendDstFactor===de.ZERO}function gR(t){switch(t){case po.OcclusionConservative:return b.ANY_SAMPLES_PASSED_CONSERVATIVE;default:throw new Error("whoops")}}function mR(t){if(t===pe.TEXTURE_2D)return b.TEXTURE_2D;if(t===pe.TEXTURE_2D_ARRAY)return b.TEXTURE_2D_ARRAY;if(t===pe.TEXTURE_CUBE_MAP)return b.TEXTURE_CUBE_MAP;if(t===pe.TEXTURE_3D)return b.TEXTURE_3D;throw new Error("whoops")}function ys(t,e,n,r){return!(t%n!==0||e%r!==0)}var ER=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.Buffer;var a=o.viewOrSize,u=o.usage,l=o.hint,f=l===void 0?Nt.STATIC:l,c=i.uniformBufferMaxPageByteSize,h=i.gl,d=u&Re.UNIFORM;d||(ie(h)?h.bindVertexArray(null):i.OES_vertex_array_object.bindVertexArrayOES(null));var p=Hn(a)?vo(a,4):vo(a.byteLength,4);s.gl_buffer_pages=[];var _;if(d){for(var g=p;g>0;)s.gl_buffer_pages.push(s.createBufferPage(Math.min(g,c),u,f)),g-=c;_=c}else s.gl_buffer_pages.push(s.createBufferPage(p,u,f)),_=p;return s.pageByteSize=_,s.byteSize=p,s.usage=u,s.gl_target=Pf(u),Hn(a)||s.setSubData(0,new Uint8Array(a.buffer)),d||(ie(h)?h.bindVertexArray(s.device.currentBoundVAO):i.OES_vertex_array_object.bindVertexArrayOES(s.device.currentBoundVAO)),s}return e.prototype.setSubData=function(n,r,i,o){i===void 0&&(i=0),o===void 0&&(o=r.byteLength-i);for(var s=this.device.gl,a=this.pageByteSize,u=n+o,l=n,f=n%a;l<u;){var c=ie(s)?s.COPY_WRITE_BUFFER:this.gl_target,h=Kn(this,l);if(h.ubo)return;s.bindBuffer(c,h),ie(s)?s.bufferSubData(c,f,r,i,Math.min(u-l,a)):s.bufferSubData(c,f,r),l+=a,f=0,i+=a,this.device.debugGroupStatisticsBufferUpload()}},e.prototype.destroy=function(){t.prototype.destroy.call(this);for(var n=0;n<this.gl_buffer_pages.length;n++)this.gl_buffer_pages[n].ubo||this.device.gl.deleteBuffer(this.gl_buffer_pages[n]);this.gl_buffer_pages=[]},e.prototype.createBufferPage=function(n,r,i){var o=this.device.gl,s=r&Re.UNIFORM;if(!ie(o)&&s)return{ubo:!0};var a=this.device.ensureResourceExists(o.createBuffer()),u=Pf(r),l=fR(i);return o.bindBuffer(u,a),o.bufferData(u,n,l),a},e})(Ct),yR=(function(t){Ne(e,t);function e(n){var r,i,o,s,a=n.id,u=n.device,l=n.descriptor,f,c=t.call(this,{id:a,device:u})||this;c.type=ye.InputLayout;var h=l.vertexBufferDescriptors,d=l.indexBufferFormat,p=l.program;ce(d===F.U16_R||d===F.U32_R||d===null);var _=d!==null?vR(d):null,g=d!==null?Wd(d):null,A=c.device.gl,T=c.device.ensureResourceExists(ie(A)?A.createVertexArray():u.OES_vertex_array_object.createVertexArrayOES());ie(A)?A.bindVertexArray(T):u.OES_vertex_array_object.bindVertexArrayOES(T),A.bindBuffer(A.ARRAY_BUFFER,Kn(c.device.fallbackVertexBuffer));try{for(var x=Rn(l.vertexBufferDescriptors),P=x.next();!P.done;P=x.next()){var B=P.value,D=B.stepMode,k=B.attributes;try{for(var z=(o=void 0,Rn(k)),K=z.next();!K.done;K=z.next()){var H=K.value,w=H.shaderLocation,v=H.format,C=H.divisor,I=C===void 0?1:C,$=ie(A)?w:(f=p.attributes[w])===null||f===void 0?void 0:f.location,S=_R(v);if(H.vertexFormat=S,!St($)){ep(v);var O=S.size,M=S.type,U=S.normalized;A.vertexAttribPointer($,O,M,U,0,0),D===Cn.INSTANCE&&(ie(A)?A.vertexAttribDivisor($,I):u.ANGLE_instanced_arrays.vertexAttribDivisorANGLE($,I)),A.enableVertexAttribArray($)}}}catch(L){o={error:L}}finally{try{K&&!K.done&&(s=z.return)&&s.call(z)}finally{if(o)throw o.error}}}}catch(L){r={error:L}}finally{try{P&&!P.done&&(i=x.return)&&i.call(x)}finally{if(r)throw r.error}}return ie(A)?A.bindVertexArray(null):u.OES_vertex_array_object.bindVertexArrayOES(null),c.vertexBufferDescriptors=h,c.vao=T,c.indexBufferFormat=d,c.indexBufferType=_,c.indexBufferCompByteSize=g,c.program=p,c}return e.prototype.destroy=function(){t.prototype.destroy.call(this),this.device.currentBoundVAO===this.vao&&(ie(this.device.gl)?(this.device.gl.bindVertexArray(null),this.device.gl.deleteVertexArray(this.vao)):(this.device.OES_vertex_array_object.bindVertexArrayOES(null),this.device.OES_vertex_array_object.deleteVertexArrayOES(this.vao)),this.device.currentBoundVAO=null)},e})(Ct),ha=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=n.fake,a=t.call(this,{id:r,device:i})||this;a.type=ye.Texture,o=Ie({dimension:pe.TEXTURE_2D,depthOrArrayLayers:1,mipLevelCount:1},o);var u=a.device.gl,l,f,c=a.clampmipLevelCount(o);if(a.immutable=o.usage===et.RENDER_TARGET,a.pixelStore=o.pixelStore,a.format=o.format,a.dimension=o.dimension,a.formatKind=jd(o.format),a.width=o.width,a.height=o.height,a.depthOrArrayLayers=o.depthOrArrayLayers,a.mipmaps=c>=1,!s){f=a.device.ensureResourceExists(u.createTexture());var h=a.device.translateTextureType(o.format),d=a.device.translateTextureInternalFormat(o.format);if(a.device.setActiveTexture(u.TEXTURE0),a.device.currentTextures[0]=null,a.preprocessImage(),o.dimension===pe.TEXTURE_2D){if(l=b.TEXTURE_2D,u.bindTexture(l,f),a.immutable)if(ie(u))u.texStorage2D(l,c,d,o.width,o.height);else{var p=(d===b.DEPTH_COMPONENT||a.isNPOT(),0);(a.format===F.D32F||a.format===F.D24_S8)&&!ie(u)&&!i.WEBGL_depth_texture||(u.texImage2D(l,p,d,o.width,o.height,0,d,h,null),a.mipmaps&&(a.mipmaps=!1,u.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),u.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),u.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE)))}ce(o.depthOrArrayLayers===1)}else if(o.dimension===pe.TEXTURE_2D_ARRAY)l=b.TEXTURE_2D_ARRAY,u.bindTexture(l,f),a.immutable&&ie(u)&&u.texStorage3D(l,c,d,o.width,o.height,o.depthOrArrayLayers);else if(o.dimension===pe.TEXTURE_3D)l=b.TEXTURE_3D,u.bindTexture(l,f),a.immutable&&ie(u)&&u.texStorage3D(l,c,d,o.width,o.height,o.depthOrArrayLayers);else if(o.dimension===pe.TEXTURE_CUBE_MAP)l=b.TEXTURE_CUBE_MAP,u.bindTexture(l,f),a.immutable&&ie(u)&&u.texStorage2D(l,c,d,o.width,o.height),ce(o.depthOrArrayLayers===6);else throw new Error("whoops")}return a.gl_texture=f,a.gl_target=l,a.mipLevelCount=c,a}return e.prototype.setImageData=function(n,r){r===void 0&&(r=0);var i=this.device.gl;Jd(this.format);var o=this.gl_target===b.TEXTURE_3D||this.gl_target===b.TEXTURE_2D_ARRAY,s=this.gl_target===b.TEXTURE_CUBE_MAP,a=aR(n[0]);this.device.setActiveTexture(i.TEXTURE0),this.device.currentTextures[0]=null;var u=n[0],l,f;a?(l=this.width,f=this.height):(l=u.width,f=u.height,this.width=l,this.height=f),i.bindTexture(this.gl_target,this.gl_texture);var c=this.device.translateTextureFormat(this.format),h=ie(i)?this.device.translateInternalTextureFormat(this.format):c,d=this.device.translateTextureType(this.format);this.preprocessImage();for(var p=0;p<this.depthOrArrayLayers;p++){var _=n[p],g=this.gl_target;s&&(g=b.TEXTURE_CUBE_MAP_POSITIVE_X+p%6),this.immutable?i.texSubImage2D(g,r,0,0,l,f,c,d,_):ie(i)?o?i.texImage3D(g,r,h,l,f,this.depthOrArrayLayers,0,c,d,_):i.texImage2D(g,r,h,l,f,0,c,d,_):a?i.texImage2D(g,r,c,l,f,0,c,d,_):i.texImage2D(g,r,c,c,d,_)}this.mipmaps&&this.generateMipmap(o)},e.prototype.destroy=function(){t.prototype.destroy.call(this),this.device.gl.deleteTexture(zn(this))},e.prototype.clampmipLevelCount=function(n){if(n.dimension===pe.TEXTURE_2D_ARRAY&&n.depthOrArrayLayers>1){var r=kt(n.format);if(r===Z.BC1)for(var i=n.width,o=n.height,s=0;s<n.mipLevelCount;s++){if(i<=2||o<=2)return s-1;i=Math.max(i/2|0,1),o=Math.max(o/2|0,1)}}return n.mipLevelCount},e.prototype.preprocessImage=function(){var n=this.device.gl;this.pixelStore&&(this.pixelStore.unpackFlipY&&n.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,!0),this.pixelStore.packAlignment&&n.pixelStorei(b.PACK_ALIGNMENT,this.pixelStore.packAlignment),this.pixelStore.unpackAlignment&&n.pixelStorei(b.UNPACK_ALIGNMENT,this.pixelStore.unpackAlignment))},e.prototype.generateMipmap=function(n){n===void 0&&(n=!1);var r=this.device.gl;return!ie(r)&&this.isNPOT()?this:(this.gl_texture&&this.gl_target&&(r.bindTexture(this.gl_target,this.gl_texture),n?(r.texParameteri(this.gl_target,b.TEXTURE_BASE_LEVEL,0),r.texParameteri(this.gl_target,b.TEXTURE_MAX_LEVEL,Math.log2(this.width)),r.texParameteri(this.gl_target,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_LINEAR),r.texParameteri(this.gl_target,b.TEXTURE_MAG_FILTER,b.LINEAR)):r.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.NEAREST_MIPMAP_LINEAR),r.generateMipmap(this.gl_target),r.bindTexture(this.gl_target,null)),this)},e.prototype.isNPOT=function(){var n=this.device.gl;return ie(n)?!1:!_o(this.width)||!_o(this.height)},e})(Ct),AR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.RenderTarget,s.gl_renderbuffer=null,s.texture=null;var a=s.device.gl,u=o.format,l=o.width,f=o.height,c=o.sampleCount,h=c===void 0?1:c,d=o.texture,p=!1;if((u===F.D32F||u===F.D24_S8)&&d&&!ie(a)&&!i.WEBGL_depth_texture&&(d.destroy(),s.texture=null,p=!0),!p&&d)s.texture=d;else{s.gl_renderbuffer=s.device.ensureResourceExists(a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,s.gl_renderbuffer);var _=s.device.translateTextureInternalFormat(u,!0);ie(a)&&h>1?a.renderbufferStorageMultisample(b.RENDERBUFFER,h,_,l,f):a.renderbufferStorage(b.RENDERBUFFER,_,l,f)}return s.format=u,s.width=l,s.height=f,s.sampleCount=h,s}return e.prototype.destroy=function(){t.prototype.destroy.call(this),this.gl_renderbuffer!==null&&this.device.gl.deleteRenderbuffer(this.gl_renderbuffer),this.texture&&this.texture.destroy()},e})(Ct),st;(function(t){t[t.NeedsCompile=0]="NeedsCompile",t[t.Compiling=1]="Compiling",t[t.NeedsBind=2]="NeedsBind",t[t.ReadyToUse=3]="ReadyToUse"})(st||(st={}));var TR=(function(t){Ne(e,t);function e(n,r){var i=n.id,o=n.device,s=n.descriptor,a=t.call(this,{id:i,device:o})||this;a.rawVertexGLSL=r,a.type=ye.Program,a.uniformSetters={},a.attributes=[];var u=a.device.gl;return a.descriptor=s,a.gl_program=a.device.ensureResourceExists(u.createProgram()),a.gl_shader_vert=null,a.gl_shader_frag=null,a.compileState=st.NeedsCompile,a.tryCompileProgram(),a}return e.prototype.destroy=function(){t.prototype.destroy.call(this),this.device.gl.deleteProgram(this.gl_program),this.device.gl.deleteShader(this.gl_shader_vert),this.device.gl.deleteShader(this.gl_shader_frag)},e.prototype.tryCompileProgram=function(){ce(this.compileState===st.NeedsCompile);var n=this.descriptor,r=n.vertex,i=n.fragment,o=this.device.gl;r!=null&&r.glsl&&(i!=null&&i.glsl)&&(this.gl_shader_vert=this.compileShader(r.postprocess?r.postprocess(r.glsl):r.glsl,o.VERTEX_SHADER),this.gl_shader_frag=this.compileShader(i.postprocess?i.postprocess(i.glsl):i.glsl,o.FRAGMENT_SHADER),o.attachShader(this.gl_program,this.gl_shader_vert),o.attachShader(this.gl_program,this.gl_shader_frag),o.linkProgram(this.gl_program),this.compileState=st.Compiling,ie(o)||(this.readUniformLocationsFromLinkedProgram(),this.readAttributesFromLinkedProgram()))},e.prototype.readAttributesFromLinkedProgram=function(){for(var n,r=this.device.gl,i=r.getProgramParameter(this.gl_program,r.ACTIVE_ATTRIBUTES),o=uR(this.descriptor.vertex.glsl),s=lR(this.rawVertexGLSL,o),a=function(f){var c=r.getActiveAttrib(u.gl_program,f),h=c.name,d=c.type,p=c.size,_=r.getAttribLocation(u.gl_program,h),g=(n=s.find(function(A){return A.name===h}))===null||n===void 0?void 0:n.location;_>=0&&!St(g)&&(u.attributes[g]={name:h,location:_,type:d,size:p})},u=this,l=0;l<i;l++)a(l)},e.prototype.readUniformLocationsFromLinkedProgram=function(){for(var n=this.device.gl,r=n.getProgramParameter(this.gl_program,n.ACTIVE_UNIFORMS),i=0;i<r;i++){var o=n.getActiveUniform(this.gl_program,i),s=tR(o.name).name,a=n.getUniformLocation(this.gl_program,s);if(this.uniformSetters[s]=If(n,a,o),o&&o.size>1)for(var u=0;u<o.size;u++)a=n.getUniformLocation(this.gl_program,"".concat(s,"[").concat(u,"]")),this.uniformSetters["".concat(s,"[").concat(u,"]")]=If(n,a,o)}},e.prototype.compileShader=function(n,r){var i=this.device.gl,o=this.device.ensureResourceExists(i.createShader(r));return i.shaderSource(o,n),i.compileShader(o),o},e.prototype.setUniformsLegacy=function(n){n===void 0&&(n={});var r=this.device.gl;if(!ie(r)){var i=!1;for(var o in n){i||(r.useProgram(this.gl_program),i=!0);var s=n[o],a=this.uniformSetters[o];if(a){var u=s;u instanceof ha&&(u=u.textureIndex),a(u)}}}return this},e})(Ct),SR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.QueryPool;var a=s.device.gl;if(ie(a)){var u=o.elemCount,l=o.type;s.gl_query=N3(u,function(){return s.device.ensureResourceExists(a.createQuery())}),s.gl_query_type=gR(l)}return s}return e.prototype.queryResultOcclusion=function(n){var r=this.device.gl;if(ie(r)){var i=this.gl_query[n];return r.getQueryParameter(i,r.QUERY_RESULT_AVAILABLE)?!!r.getQueryParameter(i,r.QUERY_RESULT):null}return null},e.prototype.destroy=function(){t.prototype.destroy.call(this);var n=this.device.gl;if(ie(n))for(var r=0;r<this.gl_query.length;r++)n.deleteQuery(this.gl_query[r])},e})(Ct),RR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=t.call(this,{id:r,device:i})||this;return o.type=ye.Readback,o.gl_pbo=null,o.gl_sync=null,o}return e.prototype.clientWaitAsync=function(n,r,i){r===void 0&&(r=0),i===void 0&&(i=10);var o=this.device.gl;return new Promise(function(s,a){function u(){var l=o.clientWaitSync(n,r,0);if(l==o.WAIT_FAILED){a();return}if(l==o.TIMEOUT_EXPIRED){setTimeout(u,C3(i,0,o.MAX_CLIENT_WAIT_TIMEOUT_WEBGL));return}s()}u()})},e.prototype.getBufferSubDataAsync=function(n,r,i,o,s,a){return Zn(this,void 0,void 0,function(){var u;return Gn(this,function(l){switch(l.label){case 0:return u=this.device.gl,ie(u)?(this.gl_sync=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),[4,this.clientWaitAsync(this.gl_sync,0,10)]):[3,2];case 1:return l.sent(),u.bindBuffer(n,r),u.getBufferSubData(n,i,o,s,a),u.bindBuffer(n,null),[2,o];case 2:return[2]}})})},e.prototype.readTexture=function(n,r,i,o,s,a,u,l){return u===void 0&&(u=0),l===void 0&&(l=a.byteLength||0),Zn(this,void 0,void 0,function(){var f,c,h,d,p;return Gn(this,function(_){return f=this.device.gl,c=n,h=this.device.translateTextureFormat(c.format),d=this.device.translateTextureType(c.format),p=O3(c.format),ie(f)?(this.gl_pbo=this.device.ensureResourceExists(f.createBuffer()),f.bindBuffer(f.PIXEL_PACK_BUFFER,this.gl_pbo),f.bufferData(f.PIXEL_PACK_BUFFER,l,f.STREAM_READ),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.bindFramebuffer(b.READ_FRAMEBUFFER,this.device.readbackFramebuffer),f.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,c.gl_texture,0),f.bindBuffer(f.PIXEL_PACK_BUFFER,this.gl_pbo),f.readPixels(r,i,o,s,h,d,u*p),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),[2,this.getBufferSubDataAsync(f.PIXEL_PACK_BUFFER,this.gl_pbo,0,a,u,0)]):[2,this.readTextureSync(n,r,i,o,s,a,u,l)]})})},e.prototype.readTextureSync=function(n,r,i,o,s,a,u,l){l===void 0&&(l=a.byteLength||0);var f=this.device.gl,c=n,h=this.device.translateTextureType(c.format);return f.bindFramebuffer(b.FRAMEBUFFER,this.device.readbackFramebuffer),f.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,c.gl_texture,0),f.pixelStorei(f.PACK_ALIGNMENT,4),f.readPixels(r,i,o,s,f.RGBA,h,a),a},e.prototype.readBuffer=function(n,r,i,o,s){return Zn(this,void 0,void 0,function(){var a;return Gn(this,function(u){return a=this.device.gl,ie(a)?[2,this.getBufferSubDataAsync(a.ARRAY_BUFFER,Kn(n,r),r,i,o,s)]:[2,Promise.reject()]})})},e.prototype.destroy=function(){t.prototype.destroy.call(this),ie(this.device.gl)&&(this.gl_sync!==null&&this.device.gl.deleteSync(this.gl_sync),this.gl_pbo!==null&&this.device.gl.deleteBuffer(this.gl_pbo))},e})(Ct),CR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s,a,u=t.call(this,{id:r,device:i})||this;return u.type=ye.RenderPipeline,u.drawMode=hR((s=o.topology)!==null&&s!==void 0?s:Be.TRIANGLES),u.program=o.program,u.inputLayout=o.inputLayout,u.megaState=Ie(Ie({},er(tr)),o.megaStateDescriptor),u.colorAttachmentFormats=o.colorAttachmentFormats.slice(),u.depthStencilAttachmentFormat=o.depthStencilAttachmentFormat,u.sampleCount=(a=o.sampleCount)!==null&&a!==void 0?a:1,u}return e})(Ct),xR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;return s.type=ye.ComputePipeline,s.descriptor=o,s}return e})(Ct),bR=(function(){function t(){this.liveObjects=new Set,this.creationStacks=new Map,this.deletionStacks=new Map}return t.prototype.trackResourceCreated=function(e){this.creationStacks.set(e,new Error().stack),this.liveObjects.add(e)},t.prototype.trackResourceDestroyed=function(e){this.deletionStacks.has(e)&&console.warn("Object double freed:",e,`

Creation stack: `,this.creationStacks.get(e),`

Deletion stack: `,this.deletionStacks.get(e),`

This stack: `,new Error().stack),this.deletionStacks.set(e,new Error().stack),this.liveObjects.delete(e)},t.prototype.checkForLeaks=function(){var e,n;try{for(var r=Rn(this.liveObjects.values()),i=r.next();!i.done;i=r.next()){var o=i.value;console.warn("Object leaked:",o,"Creation stack:",this.creationStacks.get(o))}}catch(s){e={error:s}}finally{try{i&&!i.done&&(n=r.return)&&n.call(r)}finally{if(e)throw e.error}}},t.prototype.setResourceLeakCheck=function(e,n){n?this.liveObjects.add(e):this.liveObjects.delete(e)},t})(),IR=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s,a,u=t.call(this,{id:r,device:i})||this;u.type=ye.Sampler;var l=u.device.gl;if(ie(l)){var f=u.device.ensureResourceExists(l.createSampler());l.samplerParameteri(f,b.TEXTURE_WRAP_S,Or(o.addressModeU)),l.samplerParameteri(f,b.TEXTURE_WRAP_T,Or(o.addressModeV)),l.samplerParameteri(f,b.TEXTURE_WRAP_R,Or((s=o.addressModeW)!==null&&s!==void 0?s:o.addressModeU)),l.samplerParameteri(f,b.TEXTURE_MIN_FILTER,Pi(o.minFilter,o.mipmapFilter)),l.samplerParameteri(f,b.TEXTURE_MAG_FILTER,Pi(o.magFilter,Ue.NO_MIP)),o.lodMinClamp!==void 0&&l.samplerParameterf(f,b.TEXTURE_MIN_LOD,o.lodMinClamp),o.lodMaxClamp!==void 0&&l.samplerParameterf(f,b.TEXTURE_MAX_LOD,o.lodMaxClamp),o.compareFunction!==void 0&&(l.samplerParameteri(f,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.samplerParameteri(f,l.TEXTURE_COMPARE_FUNC,o.compareFunction));var c=(a=o.maxAnisotropy)!==null&&a!==void 0?a:1;c>1&&u.device.EXT_texture_filter_anisotropic!==null&&(ce(o.minFilter===Fe.BILINEAR&&o.magFilter===Fe.BILINEAR&&o.mipmapFilter===Ue.LINEAR),l.samplerParameterf(f,u.device.EXT_texture_filter_anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,c)),u.gl_sampler=f}else u.descriptor=o;return u}return e.prototype.setTextureParameters=function(n,r,i){var o,s=this.device.gl,a=this.descriptor;this.isNPOT(r,i)?s.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR):s.texParameteri(n,b.TEXTURE_MIN_FILTER,Pi(a.minFilter,a.mipmapFilter)),s.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,Or(a.addressModeU)),s.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,Or(a.addressModeV)),s.texParameteri(n,b.TEXTURE_MAG_FILTER,Pi(a.magFilter,Ue.NO_MIP));var u=(o=a.maxAnisotropy)!==null&&o!==void 0?o:1;u>1&&this.device.EXT_texture_filter_anisotropic!==null&&(ce(a.minFilter===Fe.BILINEAR&&a.magFilter===Fe.BILINEAR&&a.mipmapFilter===Ue.LINEAR),s.texParameteri(n,this.device.EXT_texture_filter_anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,u))},e.prototype.destroy=function(){t.prototype.destroy.call(this),ie(this.device.gl)&&this.device.gl.deleteSampler(fa(this))},e.prototype.isNPOT=function(n,r){return!_o(n)||!_o(r)},e})(Ct),OR=(function(){function t(){}return t.prototype.dispatchWorkgroups=function(e,n,r){},t.prototype.dispatchWorkgroupsIndirect=function(e,n){},t.prototype.setPipeline=function(e){},t.prototype.setBindings=function(e){},t.prototype.pushDebugGroup=function(e){},t.prototype.popDebugGroup=function(){},t.prototype.insertDebugMarker=function(e){},t})(),MR=(function(t){Ne(e,t);function e(){var n=t!==null&&t.apply(this,arguments)||this;return n.type=ye.RenderBundle,n.commands=[],n}return e.prototype.push=function(n){this.commands.push(n)},e.prototype.replay=function(){this.commands.forEach(function(n){return n()})},e})(Ct),Ff=65536,PR=/uniform(?:\s+)(\w+)(?:\s?){([^]*?)}/g,NR=(function(){function t(e,n){n===void 0&&(n={}),this.shaderDebug=!1,this.OES_vertex_array_object=null,this.ANGLE_instanced_arrays=null,this.OES_texture_float=null,this.OES_draw_buffers_indexed=null,this.WEBGL_draw_buffers=null,this.WEBGL_depth_texture=null,this.WEBGL_color_buffer_float=null,this.EXT_color_buffer_half_float=null,this.WEBGL_compressed_texture_s3tc=null,this.WEBGL_compressed_texture_s3tc_srgb=null,this.EXT_texture_compression_rgtc=null,this.EXT_texture_filter_anisotropic=null,this.KHR_parallel_shader_compile=null,this.EXT_texture_norm16=null,this.EXT_color_buffer_float=null,this.OES_texture_float_linear=null,this.OES_texture_half_float_linear=null,this.scTexture=null,this.scPlatformFramebuffer=null,this.currentActiveTexture=null,this.currentBoundVAO=null,this.currentProgram=null,this.resourceCreationTracker=null,this.resourceUniqueId=0,this.currentColorAttachments=[],this.currentColorAttachmentLevels=[],this.currentColorResolveTos=[],this.currentColorResolveToLevels=[],this.currentSampleCount=-1,this.currentIndexBufferByteOffset=null,this.currentMegaState=er(tr),this.currentSamplers=[],this.currentTextures=[],this.currentUniformBuffers=[],this.currentUniformBufferByteOffsets=[],this.currentUniformBufferByteSizes=[],this.currentScissorEnabled=!1,this.currentStencilRef=null,this.currentRenderPassDescriptor=null,this.currentRenderPassDescriptorStack=[],this.debugGroupStack=[],this.resolveColorAttachmentsChanged=!1,this.resolveDepthStencilAttachmentsChanged=!1,this.explicitBindingLocations=!1,this.separateSamplerTextures=!1,this.viewportOrigin=wt.LOWER_LEFT,this.clipSpaceNearZ=ti.NEGATIVE_ONE,this.supportMRT=!1,this.inBlitRenderPass=!1,this.supportedSampleCounts=[],this.occlusionQueriesRecommended=!1,this.computeShadersSupported=!1,this.gl=e,this.contextAttributes=En(e.getContextAttributes()),ie(e)?(this.EXT_texture_norm16=e.getExtension("EXT_texture_norm16"),this.EXT_color_buffer_float=e.getExtension("EXT_color_buffer_float")):(this.OES_vertex_array_object=e.getExtension("OES_vertex_array_object"),this.ANGLE_instanced_arrays=e.getExtension("ANGLE_instanced_arrays"),this.OES_texture_float=e.getExtension("OES_texture_float"),this.WEBGL_draw_buffers=e.getExtension("WEBGL_draw_buffers"),this.WEBGL_depth_texture=e.getExtension("WEBGL_depth_texture"),this.WEBGL_color_buffer_float=e.getExtension("WEBGL_color_buffer_float"),this.EXT_color_buffer_half_float=e.getExtension("EXT_color_buffer_half_float"),e.getExtension("EXT_frag_depth"),e.getExtension("OES_element_index_uint"),e.getExtension("OES_standard_derivatives")),this.WEBGL_compressed_texture_s3tc=e.getExtension("WEBGL_compressed_texture_s3tc"),this.WEBGL_compressed_texture_s3tc_srgb=e.getExtension("WEBGL_compressed_texture_s3tc_srgb"),this.EXT_texture_compression_rgtc=e.getExtension("EXT_texture_compression_rgtc"),this.EXT_texture_filter_anisotropic=e.getExtension("EXT_texture_filter_anisotropic"),this.EXT_texture_norm16=e.getExtension("EXT_texture_norm16"),this.OES_texture_float_linear=e.getExtension("OES_texture_float_linear"),this.OES_texture_half_float_linear=e.getExtension("OES_texture_half_float_linear"),this.KHR_parallel_shader_compile=e.getExtension("KHR_parallel_shader_compile"),ie(e)?(this.platformString="WebGL2",this.glslVersion="#version 300 es"):(this.platformString="WebGL1",this.glslVersion="#version 100"),this.scTexture=new ha({id:this.getNextUniqueId(),device:this,descriptor:{width:0,height:0,depthOrArrayLayers:1,dimension:pe.TEXTURE_2D,mipLevelCount:1,usage:et.RENDER_TARGET,format:this.contextAttributes.alpha===!1?F.U8_RGB_RT:F.U8_RGBA_RT},fake:!0}),this.scTexture.formatKind=Me.Float,this.scTexture.gl_target=null,this.scTexture.gl_texture=null,this.resolveColorReadFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.resolveColorDrawFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.resolveDepthStencilReadFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.resolveDepthStencilDrawFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.renderPassDrawFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.readbackFramebuffer=this.ensureResourceExists(e.createFramebuffer()),this.fallbackTexture2D=this.createFallbackTexture(pe.TEXTURE_2D,Me.Float),this.fallbackTexture2DDepth=this.createFallbackTexture(pe.TEXTURE_2D,Me.Depth),this.fallbackVertexBuffer=this.createBuffer({viewOrSize:1,usage:Re.VERTEX,hint:Nt.STATIC}),ie(e)&&(this.fallbackTexture2DArray=this.createFallbackTexture(pe.TEXTURE_2D_ARRAY,Me.Float),this.fallbackTexture3D=this.createFallbackTexture(pe.TEXTURE_3D,Me.Float),this.fallbackTextureCube=this.createFallbackTexture(pe.TEXTURE_CUBE_MAP,Me.Float)),this.currentMegaState.depthCompare=Te.LESS,this.currentMegaState.depthWrite=!1,this.currentMegaState.attachmentsState[0].channelWriteMask=Ve.ALL,e.enable(e.DEPTH_TEST),e.enable(e.STENCIL_TEST),this.checkLimits(),n.shaderDebug&&(this.shaderDebug=!0),n.trackResources&&(this.resourceCreationTracker=new bR)}return t.prototype.destroy=function(){this.blitBindings&&this.blitBindings.destroy(),this.blitInputLayout&&this.blitInputLayout.destroy(),this.blitRenderPipeline&&this.blitRenderPipeline.destroy(),this.blitVertexBuffer&&this.blitVertexBuffer.destroy(),this.blitProgram&&this.blitProgram.destroy()},t.prototype.createFallbackTexture=function(e,n){var r=e===pe.TEXTURE_CUBE_MAP?6:1,i=n===Me.Depth?F.D32F:F.U8_RGBA_NORM,o=this.createTexture({dimension:e,format:i,usage:et.SAMPLED,width:1,height:1,depthOrArrayLayers:r,mipLevelCount:1});return n===Me.Float&&o.setImageData([new Uint8Array(4*r)]),zn(o)},t.prototype.getNextUniqueId=function(){return++this.resourceUniqueId},t.prototype.checkLimits=function(){var e=this.gl;if(this.maxVertexAttribs=e.getParameter(b.MAX_VERTEX_ATTRIBS),ie(e)){this.uniformBufferMaxPageByteSize=Math.min(e.getParameter(b.MAX_UNIFORM_BLOCK_SIZE),Ff),this.uniformBufferWordAlignment=e.getParameter(e.UNIFORM_BUFFER_OFFSET_ALIGNMENT)/4;var n=e.getInternalformatParameter(e.RENDERBUFFER,e.DEPTH32F_STENCIL8,e.SAMPLES);this.supportedSampleCounts=n?xr([],It(n),!1):[],this.occlusionQueriesRecommended=!0}else this.uniformBufferWordAlignment=64,this.uniformBufferMaxPageByteSize=Ff;this.uniformBufferMaxPageWordSize=this.uniformBufferMaxPageByteSize/4,this.supportedSampleCounts.includes(1)||this.supportedSampleCounts.push(1),this.supportedSampleCounts.sort(function(r,i){return r-i})},t.prototype.configureSwapChain=function(e,n,r){var i=this.scTexture;i.width=e,i.height=n,this.scPlatformFramebuffer=P3(r)},t.prototype.getDevice=function(){return this},t.prototype.getCanvas=function(){return this.gl.canvas},t.prototype.getOnscreenTexture=function(){return this.scTexture},t.prototype.beginFrame=function(){},t.prototype.endFrame=function(){},t.prototype.translateTextureInternalFormat=function(e,n){switch(n===void 0&&(n=!1),e){case F.ALPHA:return b.ALPHA;case F.U8_LUMINANCE:case F.F16_LUMINANCE:case F.F32_LUMINANCE:return b.LUMINANCE;case F.F16_R:return b.R16F;case F.F16_RG:return b.RG16F;case F.F16_RGB:return b.RGB16F;case F.F16_RGBA:return b.RGBA16F;case F.F32_R:return b.R32F;case F.F32_RG:return b.RG32F;case F.F32_RGB:return b.RGB32F;case F.F32_RGBA:return ie(this.gl)?b.RGBA32F:n?this.WEBGL_color_buffer_float.RGBA32F_EXT:b.RGBA;case F.U8_R_NORM:return b.R8;case F.U8_RG_NORM:return b.RG8;case F.U8_RGB_NORM:case F.U8_RGB_RT:return b.RGB8;case F.U8_RGB_SRGB:return b.SRGB8;case F.U8_RGBA_NORM:case F.U8_RGBA_RT:return ie(this.gl)?b.RGBA8:n?b.RGBA4:b.RGBA;case F.U8_RGBA:return b.RGBA;case F.U8_RGBA_SRGB:case F.U8_RGBA_RT_SRGB:return b.SRGB8_ALPHA8;case F.U16_R:return b.R16UI;case F.U16_R_NORM:return this.EXT_texture_norm16.R16_EXT;case F.U16_RG_NORM:return this.EXT_texture_norm16.RG16_EXT;case F.U16_RGBA_NORM:return this.EXT_texture_norm16.RGBA16_EXT;case F.U16_RGBA_5551:return b.RGB5_A1;case F.U16_RGB_565:return b.RGB565;case F.U32_R:return b.R32UI;case F.S8_RGBA_NORM:return b.RGBA8_SNORM;case F.S8_RG_NORM:return b.RG8_SNORM;case F.BC1:return this.WEBGL_compressed_texture_s3tc.COMPRESSED_RGBA_S3TC_DXT1_EXT;case F.BC1_SRGB:return this.WEBGL_compressed_texture_s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;case F.BC2:return this.WEBGL_compressed_texture_s3tc.COMPRESSED_RGBA_S3TC_DXT3_EXT;case F.BC2_SRGB:return this.WEBGL_compressed_texture_s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;case F.BC3:return this.WEBGL_compressed_texture_s3tc.COMPRESSED_RGBA_S3TC_DXT5_EXT;case F.BC3_SRGB:return this.WEBGL_compressed_texture_s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;case F.BC4_UNORM:return this.EXT_texture_compression_rgtc.COMPRESSED_RED_RGTC1_EXT;case F.BC4_SNORM:return this.EXT_texture_compression_rgtc.COMPRESSED_SIGNED_RED_RGTC1_EXT;case F.BC5_UNORM:return this.EXT_texture_compression_rgtc.COMPRESSED_RED_GREEN_RGTC2_EXT;case F.BC5_SNORM:return this.EXT_texture_compression_rgtc.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;case F.D32F_S8:return ie(this.gl)?b.DEPTH32F_STENCIL8:this.WEBGL_depth_texture?b.DEPTH_STENCIL:b.DEPTH_COMPONENT16;case F.D24_S8:return ie(this.gl)?b.DEPTH24_STENCIL8:this.WEBGL_depth_texture?b.DEPTH_STENCIL:b.DEPTH_COMPONENT16;case F.D32F:return ie(this.gl)?b.DEPTH_COMPONENT32F:this.WEBGL_depth_texture?b.DEPTH_COMPONENT:b.DEPTH_COMPONENT16;case F.D24:return ie(this.gl)?b.DEPTH_COMPONENT24:this.WEBGL_depth_texture?b.DEPTH_COMPONENT:b.DEPTH_COMPONENT16;default:throw new Error("whoops")}},t.prototype.translateTextureType=function(e){var n=kt(e);switch(n){case Z.U8:return b.UNSIGNED_BYTE;case Z.U16:return b.UNSIGNED_SHORT;case Z.U32:return b.UNSIGNED_INT;case Z.S8:return b.BYTE;case Z.F16:return b.HALF_FLOAT;case Z.F32:return b.FLOAT;case Z.U16_PACKED_5551:return b.UNSIGNED_SHORT_5_5_5_1;case Z.D32F:return ie(this.gl)?b.FLOAT:this.WEBGL_depth_texture?b.UNSIGNED_INT:b.UNSIGNED_BYTE;case Z.D24:return ie(this.gl)?b.UNSIGNED_INT_24_8:this.WEBGL_depth_texture?b.UNSIGNED_SHORT:b.UNSIGNED_BYTE;case Z.D24S8:return ie(this.gl)?b.UNSIGNED_INT_24_8:this.WEBGL_depth_texture?b.UNSIGNED_INT_24_8_WEBGL:b.UNSIGNED_BYTE;case Z.D32FS8:return b.FLOAT_32_UNSIGNED_INT_24_8_REV;default:throw new Error("whoops")}},t.prototype.translateInternalTextureFormat=function(e){switch(e){case F.F32_R:return b.R32F;case F.F32_RG:return b.RG32F;case F.F32_RGB:return b.RGB32F;case F.F32_RGBA:return b.RGBA32F;case F.F16_R:return b.R16F;case F.F16_RG:return b.RG16F;case F.F16_RGB:return b.RGB16F;case F.F16_RGBA:return b.RGBA16F}return this.translateTextureFormat(e)},t.prototype.translateTextureFormat=function(e){if(Jd(e)||e===F.F32_LUMINANCE||e===F.U8_LUMINANCE)return this.translateTextureInternalFormat(e);var n=ie(this.gl)||!ie(this.gl)&&!!this.WEBGL_depth_texture;switch(e){case F.D24_S8:case F.D32F_S8:return n?b.DEPTH_STENCIL:b.RGBA;case F.D24:case F.D32F:return n?b.DEPTH_COMPONENT:b.RGBA}var r=ep(e),i=Wa(e);switch(i){case ne.A:return b.ALPHA;case ne.R:return r?b.RED_INTEGER:b.RED;case ne.RG:return r?b.RG_INTEGER:b.RG;case ne.RGB:return r?b.RGB_INTEGER:b.RGB;case ne.RGBA:return b.RGBA}},t.prototype.setActiveTexture=function(e){this.currentActiveTexture!==e&&(this.gl.activeTexture(e),this.currentActiveTexture=e)},t.prototype.bindVAO=function(e){this.currentBoundVAO!==e&&(ie(this.gl)?this.gl.bindVertexArray(e):this.OES_vertex_array_object.bindVertexArrayOES(e),this.currentBoundVAO=e)},t.prototype.programCompiled=function(e){ce(e.compileState!==st.NeedsCompile),e.compileState===st.Compiling&&(e.compileState=st.NeedsBind,this.shaderDebug&&this.checkProgramCompilationForErrors(e))},t.prototype.useProgram=function(e){this.currentProgram!==e&&(this.programCompiled(e),this.gl.useProgram(e.gl_program),this.currentProgram=e)},t.prototype.ensureResourceExists=function(e){if(e===null){var n=this.gl.getError();throw new Error("Created resource is null; GL error encountered: ".concat(n))}else return e},t.prototype.createBuffer=function(e){return new ER({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createTexture=function(e){return new ha({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createSampler=function(e){return new IR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createRenderTarget=function(e){return new AR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createRenderTargetFromTexture=function(e){var n=e,r=n.format,i=n.width,o=n.height,s=n.mipLevelCount;return ce(s===1),this.createRenderTarget({format:r,width:i,height:o,sampleCount:1,texture:e})},t.prototype.createProgram=function(e){var n,r,i,o=(n=e.vertex)===null||n===void 0?void 0:n.glsl;return!((r=e.vertex)===null||r===void 0)&&r.glsl&&(e.vertex.glsl=Eo(this.queryVendorInfo(),"vert",e.vertex.glsl)),!((i=e.fragment)===null||i===void 0)&&i.glsl&&(e.fragment.glsl=Eo(this.queryVendorInfo(),"frag",e.fragment.glsl)),this.createProgramSimple(e,o)},t.prototype.createProgramSimple=function(e,n){var r=new TR({id:this.getNextUniqueId(),device:this,descriptor:e},n);return r},t.prototype.createBindings=function(e){return new cR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createInputLayout=function(e){return new yR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createRenderPipeline=function(e){return new CR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createComputePass=function(){return new OR},t.prototype.createComputePipeline=function(e){return new xR({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createReadback=function(){return new RR({id:this.getNextUniqueId(),device:this})},t.prototype.createQueryPool=function(e,n){return new SR({id:this.getNextUniqueId(),device:this,descriptor:{type:e,elemCount:n}})},t.prototype.formatRenderPassDescriptor=function(e){var n,r,i,o,s,a,u=e.colorAttachment;e.depthClearValue=(n=e.depthClearValue)!==null&&n!==void 0?n:"load",e.stencilClearValue=(r=e.stencilClearValue)!==null&&r!==void 0?r:"load";for(var l=0;l<u.length;l++)e.colorAttachmentLevel||(e.colorAttachmentLevel=[]),e.colorAttachmentLevel[l]=(i=e.colorAttachmentLevel[l])!==null&&i!==void 0?i:0,e.colorResolveToLevel||(e.colorResolveToLevel=[]),e.colorResolveToLevel[l]=(o=e.colorResolveToLevel[l])!==null&&o!==void 0?o:0,e.colorClearColor||(e.colorClearColor=[]),e.colorClearColor[l]=(s=e.colorClearColor[l])!==null&&s!==void 0?s:"load",e.colorStore||(e.colorStore=[]),e.colorStore[l]=(a=e.colorStore[l])!==null&&a!==void 0?a:!1},t.prototype.createRenderBundle=function(){return new MR({id:this.getNextUniqueId(),device:this})},t.prototype.beginBundle=function(e){this.renderBundle=e},t.prototype.endBundle=function(){this.renderBundle=void 0},t.prototype.executeBundles=function(e){e.forEach(function(n){n.replay()})},t.prototype.createRenderPass=function(e){this.currentRenderPassDescriptor!==null&&this.currentRenderPassDescriptorStack.push(this.currentRenderPassDescriptor),this.currentRenderPassDescriptor=e,this.formatRenderPassDescriptor(e);var n=e.colorAttachment,r=e.colorAttachmentLevel,i=e.colorClearColor,o=e.colorResolveTo,s=e.colorResolveToLevel,a=e.depthStencilAttachment,u=e.depthClearValue,l=e.stencilClearValue,f=e.depthStencilResolveTo,c=o&&o.length===1&&o[0]===this.scTexture;this.setRenderPassParametersBegin(n.length,c);for(var h=0;h<n.length;h++)this.setRenderPassParametersColor(h,n[h],r[h],o[h],s[h],c);this.setRenderPassParametersDepthStencil(a,f,c),this.validateCurrentAttachments();for(var h=0;h<n.length;h++){var d=i[h];d!=="load"&&this.setRenderPassParametersClearColor(h,d.r,d.g,d.b,d.a)}return this.setRenderPassParametersClearDepthStencil(u,l),this},t.prototype.submitPass=function(e){ce(this.currentRenderPassDescriptor!==null),this.endPass(),this.currentRenderPassDescriptorStack.length?this.currentRenderPassDescriptor=this.currentRenderPassDescriptorStack.pop():this.currentRenderPassDescriptor=null},t.prototype.copySubTexture2D=function(e,n,r,i,o,s){var a=this.gl,u=e,l=i;if(ce(l.mipLevelCount===1),ce(u.mipLevelCount===1),ie(a))u===this.scTexture?a.bindFramebuffer(a.DRAW_FRAMEBUFFER,this.scPlatformFramebuffer):(a.bindFramebuffer(a.DRAW_FRAMEBUFFER,this.resolveColorDrawFramebuffer),this.bindFramebufferAttachment(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,u,0)),a.bindFramebuffer(a.READ_FRAMEBUFFER,this.resolveColorReadFramebuffer),this.bindFramebufferAttachment(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,l,0),a.blitFramebuffer(o,s,o+l.width,s+l.height,n,r,n+l.width,r+l.height,a.COLOR_BUFFER_BIT,a.LINEAR),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null);else if(u===this.scTexture){var f=this.createRenderTargetFromTexture(i);this.submitBlitRenderPass(f,u)}},t.prototype.queryLimits=function(){return this},t.prototype.queryTextureFormatSupported=function(e,n,r){switch(e){case F.BC1_SRGB:case F.BC2_SRGB:case F.BC3_SRGB:return this.WEBGL_compressed_texture_s3tc_srgb!==null?ys(n,r,4,4):!1;case F.BC1:case F.BC2:case F.BC3:return this.WEBGL_compressed_texture_s3tc!==null?ys(n,r,4,4):!1;case F.BC4_UNORM:case F.BC4_SNORM:case F.BC5_UNORM:case F.BC5_SNORM:return this.EXT_texture_compression_rgtc!==null?ys(n,r,4,4):!1;case F.U16_R_NORM:case F.U16_RG_NORM:case F.U16_RGBA_NORM:return this.EXT_texture_norm16!==null;case F.F32_R:case F.F32_RG:case F.F32_RGB:case F.F32_RGBA:return this.OES_texture_float_linear!==null;case F.F16_R:case F.F16_RG:case F.F16_RGB:case F.F16_RGBA:return this.OES_texture_half_float_linear!==null;default:return!0}},t.prototype.queryProgramReady=function(e){var n=this.gl;if(e.compileState===st.NeedsCompile)throw new Error("whoops");if(e.compileState===st.Compiling){var r=void 0;return this.KHR_parallel_shader_compile!==null?r=n.getProgramParameter(e.gl_program,this.KHR_parallel_shader_compile.COMPLETION_STATUS_KHR):r=!0,r&&this.programCompiled(e),r}return e.compileState===st.NeedsBind||e.compileState===st.ReadyToUse},t.prototype.queryPlatformAvailable=function(){return this.gl.isContextLost()},t.prototype.queryVendorInfo=function(){return this},t.prototype.queryRenderPass=function(e){return this.currentRenderPassDescriptor},t.prototype.queryRenderTarget=function(e){var n=e;return n},t.prototype.setResourceName=function(e,n){if(e.name=n,e.type===ye.Buffer)for(var r=e.gl_buffer_pages,i=0;i<r.length;i++)Mr(r[i],"".concat(n," Page ").concat(i));else if(e.type===ye.Texture)Mr(zn(e),n);else if(e.type===ye.Sampler)Mr(fa(e),n);else if(e.type===ye.RenderTarget){var o=e.gl_renderbuffer;o!==null&&Mr(o,n)}else e.type===ye.InputLayout&&Mr(e.vao,n)},t.prototype.setResourceLeakCheck=function(e,n){this.resourceCreationTracker!==null&&this.resourceCreationTracker.setResourceLeakCheck(e,n)},t.prototype.checkForLeaks=function(){this.resourceCreationTracker!==null&&this.resourceCreationTracker.checkForLeaks()},t.prototype.pushDebugGroup=function(e){},t.prototype.popDebugGroup=function(){},t.prototype.insertDebugMarker=function(e){},t.prototype.programPatched=function(e,n){ce(this.shaderDebug)},t.prototype.getBufferData=function(e,n,r){r===void 0&&(r=0);var i=this.gl;ie(i)&&(i.bindBuffer(i.COPY_READ_BUFFER,Kn(e,r*4)),i.getBufferSubData(i.COPY_READ_BUFFER,r*4,n))},t.prototype.debugGroupStatisticsDrawCall=function(e){e===void 0&&(e=1);for(var n=this.debugGroupStack.length-1;n>=0;n--)this.debugGroupStack[n].drawCallCount+=e},t.prototype.debugGroupStatisticsBufferUpload=function(e){e===void 0&&(e=1);for(var n=this.debugGroupStack.length-1;n>=0;n--)this.debugGroupStack[n].bufferUploadCount+=e},t.prototype.debugGroupStatisticsTextureBind=function(e){e===void 0&&(e=1);for(var n=this.debugGroupStack.length-1;n>=0;n--)this.debugGroupStack[n].textureBindCount+=e},t.prototype.debugGroupStatisticsTriangles=function(e){for(var n=this.debugGroupStack.length-1;n>=0;n--)this.debugGroupStack[n].triangleCount+=e},t.prototype.reportShaderError=function(e,n){var r=this.gl,i=r.getShaderParameter(e,r.COMPILE_STATUS);if(!i){console.error(F3(n));var o=r.getExtension("WEBGL_debug_shaders");o&&console.error(o.getTranslatedShaderSource(e)),console.error(r.getShaderInfoLog(e))}return i},t.prototype.checkProgramCompilationForErrors=function(e){var n=this.gl,r=e.gl_program;if(!n.getProgramParameter(r,n.LINK_STATUS)){var i=e.descriptor;if(!this.reportShaderError(e.gl_shader_vert,i.vertex.glsl)||!this.reportShaderError(e.gl_shader_frag,i.fragment.glsl))return;console.error(n.getProgramInfoLog(e.gl_program))}},t.prototype.bindFramebufferAttachment=function(e,n,r,i){var o=this.gl;if(St(r))o.framebufferRenderbuffer(e,n,o.RENDERBUFFER,null);else if(r.type===ye.RenderTarget)r.gl_renderbuffer!==null?o.framebufferRenderbuffer(e,n,o.RENDERBUFFER,r.gl_renderbuffer):r.texture!==null&&o.framebufferTexture2D(e,n,b.TEXTURE_2D,zn(r.texture),i);else if(r.type===ye.Texture){var s=zn(r);r.dimension===pe.TEXTURE_2D?o.framebufferTexture2D(e,n,b.TEXTURE_2D,s,i):ie(o)&&(r.dimension,pe.TEXTURE_2D_ARRAY)}},t.prototype.bindFramebufferDepthStencilAttachment=function(e,n){var r=this.gl,i=St(n)?ee.Depth|ee.Stencil:Jn(n.format),o=!!(i&ee.Depth),s=!!(i&ee.Stencil);if(o&&s){var a=ie(this.gl)||!ie(this.gl)&&!!this.WEBGL_depth_texture;a?this.bindFramebufferAttachment(e,r.DEPTH_STENCIL_ATTACHMENT,n,0):this.bindFramebufferAttachment(e,r.DEPTH_ATTACHMENT,n,0)}else o?(this.bindFramebufferAttachment(e,r.DEPTH_ATTACHMENT,n,0),this.bindFramebufferAttachment(e,r.STENCIL_ATTACHMENT,null,0)):s&&(this.bindFramebufferAttachment(e,r.STENCIL_ATTACHMENT,n,0),this.bindFramebufferAttachment(e,r.DEPTH_ATTACHMENT,null,0))},t.prototype.validateCurrentAttachments=function(){for(var e=-1,n=-1,r=-1,i=0;i<this.currentColorAttachments.length;i++){var o=this.currentColorAttachments[i];o!==null&&(e===-1?(e=o.sampleCount,n=o.width,r=o.height):(ce(e===o.sampleCount),ce(n===o.width),ce(r===o.height)))}this.currentDepthStencilAttachment&&(e===-1?e=this.currentDepthStencilAttachment.sampleCount:(ce(e===this.currentDepthStencilAttachment.sampleCount),ce(n===this.currentDepthStencilAttachment.width),ce(r===this.currentDepthStencilAttachment.height))),this.currentSampleCount=e},t.prototype.setRenderPassParametersBegin=function(e,n){n===void 0&&(n=!1);var r=this.gl;if(n)r.bindFramebuffer(b.FRAMEBUFFER,null);else if(ie(r)?r.bindFramebuffer(b.DRAW_FRAMEBUFFER,this.renderPassDrawFramebuffer):this.inBlitRenderPass||r.bindFramebuffer(b.FRAMEBUFFER,this.renderPassDrawFramebuffer),ie(r)?r.drawBuffers([b.COLOR_ATTACHMENT0,b.COLOR_ATTACHMENT1,b.COLOR_ATTACHMENT2,b.COLOR_ATTACHMENT3]):!this.inBlitRenderPass&&this.WEBGL_draw_buffers&&this.WEBGL_draw_buffers.drawBuffersWEBGL([b.COLOR_ATTACHMENT0_WEBGL,b.COLOR_ATTACHMENT1_WEBGL,b.COLOR_ATTACHMENT2_WEBGL,b.COLOR_ATTACHMENT3_WEBGL]),!this.inBlitRenderPass)for(var i=e;i<this.currentColorAttachments.length;i++){var o=ie(r)?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,s=ie(r)?b.COLOR_ATTACHMENT0:b.COLOR_ATTACHMENT0_WEBGL;r.framebufferRenderbuffer(o,s+i,b.RENDERBUFFER,null),r.framebufferTexture2D(o,s+i,b.TEXTURE_2D,null,0)}this.currentColorAttachments.length=e},t.prototype.setRenderPassParametersColor=function(e,n,r,i,o,s){s===void 0&&(s=!1);var a=this.gl,u=ie(a);(this.currentColorAttachments[e]!==n||this.currentColorAttachmentLevels[e]!==r)&&(this.currentColorAttachments[e]=n,this.currentColorAttachmentLevels[e]=r,!s&&(u||!u&&this.WEBGL_draw_buffers)&&this.bindFramebufferAttachment(u?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,(u?b.COLOR_ATTACHMENT0:b.COLOR_ATTACHMENT0_WEBGL)+e,n,r),this.resolveColorAttachmentsChanged=!0),(this.currentColorResolveTos[e]!==i||this.currentColorResolveToLevels[e]!==o)&&(this.currentColorResolveTos[e]=i,this.currentColorResolveToLevels[e]=o,i!==null&&(this.resolveColorAttachmentsChanged=!0))},t.prototype.setRenderPassParametersDepthStencil=function(e,n,r){r===void 0&&(r=!1);var i=this.gl;this.currentDepthStencilAttachment!==e&&(this.currentDepthStencilAttachment=e,!r&&!this.inBlitRenderPass&&this.bindFramebufferDepthStencilAttachment(ie(i)?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,this.currentDepthStencilAttachment),this.resolveDepthStencilAttachmentsChanged=!0),this.currentDepthStencilResolveTo!==n&&(this.currentDepthStencilResolveTo=n,n&&(this.resolveDepthStencilAttachmentsChanged=!0))},t.prototype.setRenderPassParametersClearColor=function(e,n,r,i,o){var s=this.gl;if(this.OES_draw_buffers_indexed!==null){var a=this.currentMegaState.attachmentsState[e];a&&a.channelWriteMask!==Ve.ALL&&(this.OES_draw_buffers_indexed.colorMaskiOES(e,!0,!0,!0,!0),a.channelWriteMask=Ve.ALL)}else{var a=this.currentMegaState.attachmentsState[0];a&&a.channelWriteMask!==Ve.ALL&&(s.colorMask(!0,!0,!0,!0),a.channelWriteMask=Ve.ALL)}this.setScissorRectEnabled(!1),ie(s)?s.clearBufferfv(s.COLOR,e,[n,r,i,o]):(s.clearColor(n,r,i,o),s.clear(s.COLOR_BUFFER_BIT))},t.prototype.setRenderPassParametersClearDepthStencil=function(e,n){e===void 0&&(e="load"),n===void 0&&(n="load");var r=this.gl;e!=="load"&&(ce(!!this.currentDepthStencilAttachment),this.currentMegaState.depthWrite||(r.depthMask(!0),this.currentMegaState.depthWrite=!0),ie(r)?r.clearBufferfv(r.DEPTH,0,[e]):(r.clearDepth(e),r.clear(r.DEPTH_BUFFER_BIT))),n!=="load"&&(ce(!!this.currentDepthStencilAttachment),this.currentMegaState.stencilWrite||(r.enable(r.STENCIL_TEST),r.stencilMask(255),this.currentMegaState.stencilWrite=!0),ie(r)?r.clearBufferiv(r.STENCIL,0,[n]):(r.clearStencil(n),r.clear(r.STENCIL_BUFFER_BIT)))},t.prototype.setBindings=function(e){var n=this,r;if(this.renderBundle){this.renderBundle.push(function(){return n.setBindings(e)});return}var i=this.gl,o=e,s=o.uniformBufferBindings,a=o.samplerBindings,u=o.bindingLayouts;ce(0<u.bindingLayoutTables.length);var l=u.bindingLayoutTables[0];ce(s.length>=l.numUniformBuffers),ce(a.length>=l.numSamplers);for(var f=0;f<s.length;f++){var c=s[f];if(c.size!==0){var h=l.firstUniformBuffer+f,d=c.buffer,p=c.offset||0,_=c.size||d.byteSize;if(d!==this.currentUniformBuffers[h]||p!==this.currentUniformBufferByteOffsets[h]||_!==this.currentUniformBufferByteSizes[h]){var g=p%d.pageByteSize,A=d.gl_buffer_pages[p/d.pageByteSize|0];ce(g+_<=d.pageByteSize),ie(i)&&i.bindBufferRange(i.UNIFORM_BUFFER,h,A,g,_),this.currentUniformBuffers[h]=d,this.currentUniformBufferByteOffsets[h]=p,this.currentUniformBufferByteSizes[h]=_}}}for(var f=0;f<l.numSamplers;f++){var c=a[f],T=l.firstSampler+f,x=c!==null&&c.sampler!==null?fa(c.sampler):null,P=c!==null&&c.texture!==null?zn(c.texture):null;if(this.currentSamplers[T]!==x&&(ie(i)&&i.bindSampler(T,x),this.currentSamplers[T]=x),this.currentTextures[T]!==P){if(this.setActiveTexture(i.TEXTURE0+T),P!==null){var B=En(c).texture,D=B.gl_target,k=B.width,z=B.height;c.texture.textureIndex=T,i.bindTexture(D,P),ie(i)||(r=c.sampler)===null||r===void 0||r.setTextureParameters(D,k,z),this.debugGroupStatisticsTextureBind()}else{var K=Ie(Ie({},c),qd),H=K.dimension,w=K.formatKind,D=mR(H);i.bindTexture(D,this.getFallbackTexture(Ie({gl_target:D,formatKind:w},K)))}this.currentTextures[T]=P}}},t.prototype.setViewport=function(e,n,r,i){var o=this.gl;o.viewport(e,n,r,i)},t.prototype.setScissorRect=function(e,n,r,i){var o=this.gl;this.setScissorRectEnabled(!0),o.scissor(e,n,r,i)},t.prototype.applyAttachmentStateIndexed=function(e,n,r){var i=this.gl,o=this.OES_draw_buffers_indexed;n.channelWriteMask!==r.channelWriteMask&&(o.colorMaskiOES(e,!!(r.channelWriteMask&Ve.RED),!!(r.channelWriteMask&Ve.GREEN),!!(r.channelWriteMask&Ve.BLUE),!!(r.channelWriteMask&Ve.ALPHA)),n.channelWriteMask=r.channelWriteMask);var s=n.rgbBlendState.blendMode!==r.rgbBlendState.blendMode||n.alphaBlendState.blendMode!==r.alphaBlendState.blendMode,a=n.rgbBlendState.blendSrcFactor!==r.rgbBlendState.blendSrcFactor||n.alphaBlendState.blendSrcFactor!==r.alphaBlendState.blendSrcFactor||n.rgbBlendState.blendDstFactor!==r.rgbBlendState.blendDstFactor||n.alphaBlendState.blendDstFactor!==r.alphaBlendState.blendDstFactor;(a||s)&&(tn(n.rgbBlendState)&&tn(n.alphaBlendState)?o.enableiOES(e,i.BLEND):tn(r.rgbBlendState)&&tn(r.alphaBlendState)&&o.disableiOES(e,i.BLEND)),s&&(o.blendEquationSeparateiOES(e,r.rgbBlendState.blendMode,r.alphaBlendState.blendMode),n.rgbBlendState.blendMode=r.rgbBlendState.blendMode,n.alphaBlendState.blendMode=r.alphaBlendState.blendMode),a&&(o.blendFuncSeparateiOES(e,r.rgbBlendState.blendSrcFactor,r.rgbBlendState.blendDstFactor,r.alphaBlendState.blendSrcFactor,r.alphaBlendState.blendDstFactor),n.rgbBlendState.blendSrcFactor=r.rgbBlendState.blendSrcFactor,n.alphaBlendState.blendSrcFactor=r.alphaBlendState.blendSrcFactor,n.rgbBlendState.blendDstFactor=r.rgbBlendState.blendDstFactor,n.alphaBlendState.blendDstFactor=r.alphaBlendState.blendDstFactor)},t.prototype.applyAttachmentState=function(e,n){var r=this.gl;e.channelWriteMask!==n.channelWriteMask&&(r.colorMask(!!(n.channelWriteMask&Ve.RED),!!(n.channelWriteMask&Ve.GREEN),!!(n.channelWriteMask&Ve.BLUE),!!(n.channelWriteMask&Ve.ALPHA)),e.channelWriteMask=n.channelWriteMask);var i=e.rgbBlendState.blendMode!==n.rgbBlendState.blendMode||e.alphaBlendState.blendMode!==n.alphaBlendState.blendMode,o=e.rgbBlendState.blendSrcFactor!==n.rgbBlendState.blendSrcFactor||e.alphaBlendState.blendSrcFactor!==n.alphaBlendState.blendSrcFactor||e.rgbBlendState.blendDstFactor!==n.rgbBlendState.blendDstFactor||e.alphaBlendState.blendDstFactor!==n.alphaBlendState.blendDstFactor;(o||i)&&(tn(e.rgbBlendState)&&tn(e.alphaBlendState)?r.enable(r.BLEND):tn(n.rgbBlendState)&&tn(n.alphaBlendState)&&r.disable(r.BLEND)),i&&(r.blendEquationSeparate(n.rgbBlendState.blendMode,n.alphaBlendState.blendMode),e.rgbBlendState.blendMode=n.rgbBlendState.blendMode,e.alphaBlendState.blendMode=n.alphaBlendState.blendMode),o&&(r.blendFuncSeparate(n.rgbBlendState.blendSrcFactor,n.rgbBlendState.blendDstFactor,n.alphaBlendState.blendSrcFactor,n.alphaBlendState.blendDstFactor),e.rgbBlendState.blendSrcFactor=n.rgbBlendState.blendSrcFactor,e.alphaBlendState.blendSrcFactor=n.alphaBlendState.blendSrcFactor,e.rgbBlendState.blendDstFactor=n.rgbBlendState.blendDstFactor,e.alphaBlendState.blendDstFactor=n.alphaBlendState.blendDstFactor)},t.prototype.setMegaState=function(e){var n=this.gl,r=this.currentMegaState;if(this.OES_draw_buffers_indexed!==null)for(var i=0;i<e.attachmentsState.length;i++)this.applyAttachmentStateIndexed(i,r.attachmentsState[0],e.attachmentsState[0]);else ce(e.attachmentsState.length===1),this.applyAttachmentState(r.attachmentsState[0],e.attachmentsState[0]);$d(r.blendConstant,e.blendConstant)||(n.blendColor(e.blendConstant.r,e.blendConstant.g,e.blendConstant.b,e.blendConstant.a),Yd(r.blendConstant,e.blendConstant)),r.depthCompare!==e.depthCompare&&(n.depthFunc(e.depthCompare),r.depthCompare=e.depthCompare),!!r.depthWrite!=!!e.depthWrite&&(n.depthMask(e.depthWrite),r.depthWrite=e.depthWrite),!!r.stencilWrite!=!!e.stencilWrite&&(n.stencilMask(e.stencilWrite?255:0),r.stencilWrite=e.stencilWrite);var o=!1;if(!mo(r.stencilFront,e.stencilFront)){o=!0;var s=e.stencilFront,a=s.passOp,u=s.failOp,l=s.depthFailOp,f=s.compare;(r.stencilFront.passOp!==a||r.stencilFront.failOp!==u||r.stencilFront.depthFailOp!==l)&&(n.stencilOpSeparate(n.FRONT,u,l,a),r.stencilFront.passOp=a,r.stencilFront.failOp=u,r.stencilFront.depthFailOp=l),r.stencilFront.compare!==f&&(this.setStencilReference(0),r.stencilFront.compare=f)}if(!mo(r.stencilBack,e.stencilBack)){o=!0;var c=e.stencilBack,a=c.passOp,u=c.failOp,l=c.depthFailOp,f=c.compare;(r.stencilBack.passOp!==a||r.stencilBack.failOp!==u||r.stencilBack.depthFailOp!==l)&&(n.stencilOpSeparate(n.BACK,u,l,a),r.stencilBack.passOp=a,r.stencilBack.failOp=u,r.stencilBack.depthFailOp=l),r.stencilBack.compare!==f&&(this.setStencilReference(0),r.stencilBack.compare=f)}(r.stencilFront.mask!==e.stencilFront.mask||r.stencilBack.mask!==e.stencilBack.mask)&&(o=!0,r.stencilFront.mask=e.stencilFront.mask,r.stencilBack.mask=e.stencilBack.mask),o&&this.applyStencil(),r.cullMode!==e.cullMode&&(r.cullMode===lt.NONE?n.enable(n.CULL_FACE):e.cullMode===lt.NONE&&n.disable(n.CULL_FACE),e.cullMode===lt.BACK?n.cullFace(n.BACK):e.cullMode===lt.FRONT?n.cullFace(n.FRONT):e.cullMode===lt.FRONT_AND_BACK&&n.cullFace(n.FRONT_AND_BACK),r.cullMode=e.cullMode),r.frontFace!==e.frontFace&&(n.frontFace(e.frontFace),r.frontFace=e.frontFace),r.polygonOffset!==e.polygonOffset&&(e.polygonOffset?n.enable(n.POLYGON_OFFSET_FILL):n.disable(n.POLYGON_OFFSET_FILL),r.polygonOffset=e.polygonOffset),(r.polygonOffsetFactor!==e.polygonOffsetFactor||r.polygonOffsetUnits!==e.polygonOffsetUnits)&&(n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits),r.polygonOffsetFactor=e.polygonOffsetFactor,r.polygonOffsetUnits=e.polygonOffsetUnits)},t.prototype.validatePipelineFormats=function(e){for(var n=0;n<this.currentColorAttachments.length;n++)var r=this.currentColorAttachments[n];this.currentDepthStencilAttachment&&ce(this.currentDepthStencilAttachment.format===e.depthStencilAttachmentFormat),this.currentSampleCount!==-1&&ce(this.currentSampleCount===e.sampleCount)},t.prototype.setPipeline=function(e){var n=this;if(this.renderBundle){this.renderBundle.push(function(){return n.setPipeline(e)});return}this.currentPipeline=e,this.validatePipelineFormats(this.currentPipeline),this.setMegaState(this.currentPipeline.megaState);var r=this.currentPipeline.program;if(this.useProgram(r),r.compileState===st.NeedsBind){var i=this.gl,o=r.gl_program,s=r.descriptor,a=Nf(s.vertex.glsl,PR);if(ie(i))for(var u=0;u<a.length;u++){var l=It(a[u],2),f=l[1],c=i.getUniformBlockIndex(o,f);c!==-1&&c!==4294967295&&i.uniformBlockBinding(o,c,u)}for(var h=Nf(s.fragment.glsl,/^uniform .*sampler\S+ (\w+);\s* \/\/ BINDING=(\d+)$/gm),u=0;u<h.length;u++){var d=It(h[u],3),p=d[1],_=d[2],g=i.getUniformLocation(o,p);i.uniform1i(g,parseInt(_))}r.compileState=st.ReadyToUse}},t.prototype.setVertexInput=function(e,n,r){var i,o,s=this,a;if(this.renderBundle){this.renderBundle.push(function(){return s.setVertexInput(e,n,r)});return}if(e!==null){ce(this.currentPipeline.inputLayout===e);var u=e;this.bindVAO(u.vao);for(var l=this.gl,f=0;f<u.vertexBufferDescriptors.length;f++){var c=u.vertexBufferDescriptors[f],h=c.arrayStride,d=c.attributes;try{for(var p=(i=void 0,Rn(d)),_=p.next();!_.done;_=p.next()){var g=_.value,A=g.shaderLocation,T=g.offset,x=ie(l)?A:(a=u.program.attributes[A])===null||a===void 0?void 0:a.location;if(!St(x)){var P=n[f];if(P===null)continue;var B=g.vertexFormat;l.bindBuffer(l.ARRAY_BUFFER,Kn(P.buffer));var D=(P.offset||0)+T;l.vertexAttribPointer(x,B.size,B.type,B.normalized,h,D)}}}catch(z){i={error:z}}finally{try{_&&!_.done&&(o=p.return)&&o.call(p)}finally{if(i)throw i.error}}}if(ce(r!==null==(u.indexBufferFormat!==null)),r!==null){var k=r.buffer;ce(k.usage===Re.INDEX),l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,Kn(k)),this.currentIndexBufferByteOffset=r.offset||0}else this.currentIndexBufferByteOffset=null}else ce(this.currentPipeline.inputLayout===null),ce(r===null),this.bindVAO(null),this.currentIndexBufferByteOffset=0},t.prototype.setStencilReference=function(e){this.currentStencilRef!==e&&(this.currentStencilRef=e,this.applyStencil())},t.prototype.draw=function(e,n,r,i){var o,s=this;if(this.renderBundle){this.renderBundle.push(function(){return s.draw(e,n,r,i)});return}var a=this.gl,u=this.currentPipeline;if(n){var l=[u.drawMode,r||0,e,n];ie(a)?a.drawArraysInstanced.apply(a,xr([],It(l),!1)):(o=this.ANGLE_instanced_arrays).drawArraysInstancedANGLE.apply(o,xr([],It(l),!1))}else a.drawArrays(u.drawMode,r,e);this.debugGroupStatisticsDrawCall(),this.debugGroupStatisticsTriangles(e/3*Math.max(n,1))},t.prototype.drawIndexed=function(e,n,r,i,o){var s,a=this;if(this.renderBundle){this.renderBundle.push(function(){return a.drawIndexed(e,n,r,i,o)});return}var u=this.gl,l=this.currentPipeline,f=En(l.inputLayout),c=En(this.currentIndexBufferByteOffset)+r*f.indexBufferCompByteSize;if(n){var h=[l.drawMode,e,f.indexBufferType,c,n];ie(u)?u.drawElementsInstanced.apply(u,xr([],It(h),!1)):(s=this.ANGLE_instanced_arrays).drawElementsInstancedANGLE.apply(s,xr([],It(h),!1))}else u.drawElements(l.drawMode,e,f.indexBufferType,c);this.debugGroupStatisticsDrawCall(),this.debugGroupStatisticsTriangles(e/3*Math.max(n,1))},t.prototype.drawIndirect=function(e,n){},t.prototype.drawIndexedIndirect=function(e,n){},t.prototype.beginOcclusionQuery=function(e){var n=this.gl;if(ie(n)){var r=this.currentRenderPassDescriptor.occlusionQueryPool;n.beginQuery(r.gl_query_type,r.gl_query[e])}},t.prototype.endOcclusionQuery=function(){var e=this.gl;if(ie(e)){var n=this.currentRenderPassDescriptor.occlusionQueryPool;e.endQuery(n.gl_query_type)}},t.prototype.pipelineQueryReady=function(e){var n=e;return this.queryProgramReady(n.program)},t.prototype.pipelineForceReady=function(e){},t.prototype.endPass=function(){for(var e=this.gl,n=ie(e),r=this.currentColorResolveTos.length===1&&this.currentColorResolveTos[0]===this.scTexture,i=!1,o=0;o<this.currentColorAttachments.length;o++){var s=this.currentColorAttachments[o];if(s!==null){var a=this.currentColorResolveTos[o],u=!1;a!==null&&(ce(s.width===a.width&&s.height===a.height),this.setScissorRectEnabled(!1),r||(n&&e.bindFramebuffer(e.READ_FRAMEBUFFER,this.resolveColorReadFramebuffer),this.resolveColorAttachmentsChanged&&n&&this.bindFramebufferAttachment(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,s,this.currentColorAttachmentLevels[o])),u=!0,r||(a===this.scTexture?e.bindFramebuffer(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,this.scPlatformFramebuffer):(e.bindFramebuffer(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,this.resolveColorDrawFramebuffer),this.resolveColorAttachmentsChanged&&e.framebufferTexture2D(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a.gl_texture,this.currentColorResolveToLevels[o]))),r||(n?(e.blitFramebuffer(0,0,s.width,s.height,0,0,a.width,a.height,e.COLOR_BUFFER_BIT,e.LINEAR),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)):this.submitBlitRenderPass(s,a)),i=!0),this.currentRenderPassDescriptor.colorStore[o]||!r&&!u&&(e.bindFramebuffer(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,this.resolveColorReadFramebuffer),this.resolveColorAttachmentsChanged&&this.bindFramebufferAttachment(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,e.COLOR_ATTACHMENT0,s,this.currentColorAttachmentLevels[o])),r||e.bindFramebuffer(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,null)}}this.resolveColorAttachmentsChanged=!1;var l=this.currentDepthStencilAttachment;if(l){var f=this.currentDepthStencilResolveTo,u=!1;f&&(ce(l.width===f.width&&l.height===f.height),this.setScissorRectEnabled(!1),r||(e.bindFramebuffer(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,this.resolveDepthStencilReadFramebuffer),e.bindFramebuffer(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,this.resolveDepthStencilDrawFramebuffer),this.resolveDepthStencilAttachmentsChanged&&(this.bindFramebufferDepthStencilAttachment(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,l),this.bindFramebufferDepthStencilAttachment(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,f))),u=!0,r||(n&&e.blitFramebuffer(0,0,l.width,l.height,0,0,f.width,f.height,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,null)),i=!0),!r&&!this.currentRenderPassDescriptor.depthStencilStore&&(u||(e.bindFramebuffer(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,this.resolveDepthStencilReadFramebuffer),this.resolveDepthStencilAttachmentsChanged&&this.bindFramebufferDepthStencilAttachment(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,l),u=!0),n&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[e.DEPTH_STENCIL_ATTACHMENT])),!r&&u&&e.bindFramebuffer(n?b.READ_FRAMEBUFFER:b.FRAMEBUFFER,null),this.resolveDepthStencilAttachmentsChanged=!1}!r&&!i&&e.bindFramebuffer(n?b.DRAW_FRAMEBUFFER:b.FRAMEBUFFER,null)},t.prototype.setScissorRectEnabled=function(e){if(this.currentScissorEnabled!==e){var n=this.gl;e?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),this.currentScissorEnabled=e}},t.prototype.applyStencil=function(){St(this.currentStencilRef)||(this.gl.stencilFuncSeparate(b.FRONT,this.currentMegaState.stencilFront.compare,this.currentStencilRef,this.currentMegaState.stencilFront.mask||255),this.gl.stencilFuncSeparate(b.BACK,this.currentMegaState.stencilBack.compare,this.currentStencilRef,this.currentMegaState.stencilBack.mask||255))},t.prototype.getFallbackTexture=function(e){var n=e.gl_target,r=e.formatKind;if(n===b.TEXTURE_2D)return r===Me.Depth?this.fallbackTexture2DDepth:this.fallbackTexture2D;if(n===b.TEXTURE_2D_ARRAY)return this.fallbackTexture2DArray;if(n===b.TEXTURE_3D)return this.fallbackTexture3D;if(n===b.TEXTURE_CUBE_MAP)return this.fallbackTextureCube;throw new Error("whoops")},t.prototype.submitBlitRenderPass=function(e,n){this.blitRenderPipeline||(this.blitProgram=this.createProgram({vertex:{glsl:`layout(location = 0) in vec2 a_Position;
out vec2 v_TexCoord;
void main() {
  v_TexCoord = 0.5 * (a_Position + 1.0);
  gl_Position = vec4(a_Position, 0., 1.);

  #ifdef VIEWPORT_ORIGIN_TL
    v_TexCoord.y = 1.0 - v_TexCoord.y;
  #endif
}`},fragment:{glsl:`uniform sampler2D u_Texture;
in vec2 v_TexCoord;
out vec4 outputColor;
void main() {
  outputColor = texture(SAMPLER_2D(u_Texture), v_TexCoord);
}`}}),this.blitVertexBuffer=this.createBuffer({usage:Re.VERTEX|Re.COPY_DST,viewOrSize:new Float32Array([-4,-4,4,-4,0,4])}),this.blitInputLayout=this.createInputLayout({vertexBufferDescriptors:[{arrayStride:8,stepMode:Cn.VERTEX,attributes:[{format:F.F32_RG,offset:0,shaderLocation:0}]}],indexBufferFormat:null,program:this.blitProgram}),this.blitRenderPipeline=this.createRenderPipeline({topology:Be.TRIANGLES,sampleCount:1,program:this.blitProgram,colorAttachmentFormats:[F.U8_RGBA_RT],depthStencilAttachmentFormat:null,inputLayout:this.blitInputLayout,megaStateDescriptor:er(tr)}),this.blitBindings=this.createBindings({samplerBindings:[{sampler:null,texture:e.texture}],uniformBufferBindings:[]}),this.blitProgram.setUniformsLegacy({u_Texture:e}));var r=this.currentRenderPassDescriptor;this.currentRenderPassDescriptor=null,this.inBlitRenderPass=!0;var i=this.createRenderPass({colorAttachment:[e],colorResolveTo:[n],colorClearColor:[M3]}),o=this.getCanvas(),s=o.width,a=o.height;i.setPipeline(this.blitRenderPipeline),i.setBindings(this.blitBindings),i.setVertexInput(this.blitInputLayout,[{buffer:this.blitVertexBuffer}],null),i.setViewport(0,0,s,a),this.gl.disable(this.gl.BLEND),i.draw(3,0),this.gl.enable(this.gl.BLEND),this.currentRenderPassDescriptor=r,this.inBlitRenderPass=!1},t})(),FR=(function(){function t(e){this.pluginOptions=e}return t.prototype.createSwapChain=function(e){return Zn(this,void 0,void 0,function(){var n,r,i,o,s,a,u,l,f,c,h,d,p;return Gn(this,function(_){return n=this.pluginOptions,r=n.targets,i=n.xrCompatible,o=n.antialias,s=o===void 0?!1:o,a=n.preserveDrawingBuffer,u=a===void 0?!1:a,l=n.premultipliedAlpha,f=l===void 0?!0:l,c=n.shaderDebug,h=n.trackResources,d={antialias:s,preserveDrawingBuffer:u,stencil:!0,premultipliedAlpha:f,xrCompatible:i},this.handleContextEvents(e),r.includes("webgl2")&&(p=e.getContext("webgl2",d)||e.getContext("experimental-webgl2",d)),!p&&r.includes("webgl1")&&(p=e.getContext("webgl",d)||e.getContext("experimental-webgl",d)),[2,new NR(p,{shaderDebug:c,trackResources:h})]})})},t.prototype.handleContextEvents=function(e){var n=this.pluginOptions,r=n.onContextLost,i=n.onContextRestored,o=n.onContextCreationError;o&&e.addEventListener("webglcontextcreationerror",o,!1),r&&e.addEventListener("webglcontextlost",r,!1),i&&e.addEventListener("webglcontextrestored",i,!1)},t})();let Oe;const tp=typeof TextDecoder<"u"?new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}):{decode:()=>{throw Error("TextDecoder not available")}};typeof TextDecoder<"u"&&tp.decode();let wr=null;function ji(){return(wr===null||wr.byteLength===0)&&(wr=new Uint8Array(Oe.memory.buffer)),wr}function yo(t,e){return t=t>>>0,tp.decode(ji().subarray(t,t+e))}const $t=new Array(128).fill(void 0);$t.push(void 0,null,!0,!1);let Xr=$t.length;function BR(t){Xr===$t.length&&$t.push($t.length+1);const e=Xr;return Xr=$t[e],$t[e]=t,e}function $i(t){return $t[t]}function DR(t){t<132||($t[t]=Xr,Xr=t)}function LR(t){const e=$i(t);return DR(t),e}let nr=0;const Yi=typeof TextEncoder<"u"?new TextEncoder("utf-8"):{encode:()=>{throw Error("TextEncoder not available")}},wR=typeof Yi.encodeInto=="function"?function(t,e){return Yi.encodeInto(t,e)}:function(t,e){const n=Yi.encode(t);return e.set(n),{read:t.length,written:n.length}};function Ao(t,e,n){if(n===void 0){const a=Yi.encode(t),u=e(a.length,1)>>>0;return ji().subarray(u,u+a.length).set(a),nr=a.length,u}let r=t.length,i=e(r,1)>>>0;const o=ji();let s=0;for(;s<r;s++){const a=t.charCodeAt(s);if(a>127)break;o[i+s]=a}if(s!==r){s!==0&&(t=t.slice(s)),i=n(i,r,r=s+t.length*3,1)>>>0;const a=ji().subarray(i+s,i+r),u=wR(t,a);s+=u.written}return nr=s,i}let Ur=null;function To(){return(Ur===null||Ur.byteLength===0)&&(Ur=new Int32Array(Oe.memory.buffer)),Ur}function UR(t,e,n){let r,i;try{const a=Oe.__wbindgen_add_to_stack_pointer(-16),u=Ao(t,Oe.__wbindgen_malloc,Oe.__wbindgen_realloc),l=nr,f=Ao(e,Oe.__wbindgen_malloc,Oe.__wbindgen_realloc),c=nr;Oe.glsl_compile(a,u,l,f,c,n);var o=To()[a/4+0],s=To()[a/4+1];return r=o,i=s,yo(o,s)}finally{Oe.__wbindgen_add_to_stack_pointer(16),Oe.__wbindgen_free(r,i,1)}}class ni{static __wrap(e){e=e>>>0;const n=Object.create(ni.prototype);return n.__wbg_ptr=e,n}__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,e}free(){const e=this.__destroy_into_raw();Oe.__wbg_wgslcomposer_free(e)}constructor(){const e=Oe.wgslcomposer_new();return ni.__wrap(e)}load_composable(e){const n=Ao(e,Oe.__wbindgen_malloc,Oe.__wbindgen_realloc),r=nr;Oe.wgslcomposer_load_composable(this.__wbg_ptr,n,r)}wgsl_compile(e){let n,r;try{const s=Oe.__wbindgen_add_to_stack_pointer(-16),a=Ao(e,Oe.__wbindgen_malloc,Oe.__wbindgen_realloc),u=nr;Oe.wgslcomposer_wgsl_compile(s,this.__wbg_ptr,a,u);var i=To()[s/4+0],o=To()[s/4+1];return n=i,r=o,yo(i,o)}finally{Oe.__wbindgen_add_to_stack_pointer(16),Oe.__wbindgen_free(n,r,1)}}}async function kR(t,e){if(typeof Response=="function"&&t instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(t,e)}catch(r){if(t.headers.get("Content-Type")!="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",r);else throw r}const n=await t.arrayBuffer();return await WebAssembly.instantiate(n,e)}else{const n=await WebAssembly.instantiate(t,e);return n instanceof WebAssembly.Instance?{instance:n,module:t}:n}}function zR(){const t={};return t.wbg={},t.wbg.__wbindgen_string_new=function(e,n){const r=yo(e,n);return BR(r)},t.wbg.__wbindgen_object_drop_ref=function(e){LR(e)},t.wbg.__wbg_log_1d3ae0273d8f4f8a=function(e){console.log($i(e))},t.wbg.__wbg_log_576ca876af0d4a77=function(e,n){console.log($i(e),$i(n))},t.wbg.__wbindgen_throw=function(e,n){throw new Error(yo(e,n))},t}function VR(t,e){return Oe=t.exports,np.__wbindgen_wasm_module=e,Ur=null,wr=null,Oe}async function np(t){if(Oe!==void 0)return Oe;const e=zR();(typeof t=="string"||typeof Request=="function"&&t instanceof Request||typeof URL=="function"&&t instanceof URL)&&(t=fetch(t));const{instance:n,module:r}=await kR(await t,e);return VR(n,r)}var we;(function(t){t[t.COPY_SRC=1]="COPY_SRC",t[t.COPY_DST=2]="COPY_DST",t[t.TEXTURE_BINDING=4]="TEXTURE_BINDING",t[t.STORAGE_BINDING=8]="STORAGE_BINDING",t[t.STORAGE=8]="STORAGE",t[t.RENDER_ATTACHMENT=16]="RENDER_ATTACHMENT"})(we||(we={}));var da;(function(t){t[t.READ=1]="READ",t[t.WRITE=2]="WRITE"})(da||(da={}));function HR(t){var e=0;return t&et.SAMPLED&&(e|=we.TEXTURE_BINDING|we.COPY_DST|we.COPY_SRC),t&et.STORAGE&&(e|=we.TEXTURE_BINDING|we.STORAGE_BINDING|we.COPY_SRC|we.COPY_DST),t&et.RENDER_TARGET&&(e|=we.RENDER_ATTACHMENT|we.TEXTURE_BINDING|we.COPY_SRC|we.COPY_DST),e}function $a(t){if(t===F.U8_R_NORM)return"r8unorm";if(t===F.S8_R_NORM)return"r8snorm";if(t===F.U8_RG_NORM)return"rg8unorm";if(t===F.S8_RG_NORM)return"rg8snorm";if(t===F.U32_R)return"r32uint";if(t===F.S32_R)return"r32sint";if(t===F.F32_R)return"r32float";if(t===F.U16_RG)return"rg16uint";if(t===F.S16_RG)return"rg16sint";if(t===F.F16_RG)return"rg16float";if(t===F.U8_RGBA_RT)return"bgra8unorm";if(t===F.U8_RGBA_RT_SRGB)return"bgra8unorm-srgb";if(t===F.U8_RGBA_NORM)return"rgba8unorm";if(t===F.U8_RGBA_SRGB)return"rgba8unorm-srgb";if(t===F.S8_RGBA_NORM)return"rgba8snorm";if(t===F.U32_RG)return"rg32uint";if(t===F.S32_RG)return"rg32sint";if(t===F.F32_RG)return"rg32float";if(t===F.U16_RGBA)return"rgba16uint";if(t===F.S16_RGBA)return"rgba16sint";if(t===F.F16_RGBA)return"rgba16float";if(t===F.F32_RGBA)return"rgba32float";if(t===F.U32_RGBA)return"rgba32uint";if(t===F.S32_RGBA)return"rgba32sint";if(t===F.D24)return"depth24plus";if(t===F.D24_S8)return"depth24plus-stencil8";if(t===F.D32F)return"depth32float";if(t===F.D32F_S8)return"depth32float-stencil8";if(t===F.BC1)return"bc1-rgba-unorm";if(t===F.BC1_SRGB)return"bc1-rgba-unorm-srgb";if(t===F.BC2)return"bc2-rgba-unorm";if(t===F.BC2_SRGB)return"bc2-rgba-unorm-srgb";if(t===F.BC3)return"bc3-rgba-unorm";if(t===F.BC3_SRGB)return"bc3-rgba-unorm-srgb";if(t===F.BC4_SNORM)return"bc4-r-snorm";if(t===F.BC4_UNORM)return"bc4-r-unorm";if(t===F.BC5_SNORM)return"bc5-rg-snorm";if(t===F.BC5_UNORM)return"bc5-rg-unorm";throw"whoops"}function XR(t){if(t===pe.TEXTURE_2D)return"2d";if(t===pe.TEXTURE_CUBE_MAP)return"2d";if(t===pe.TEXTURE_2D_ARRAY)return"2d";if(t===pe.TEXTURE_3D)return"3d";throw new Error("whoops")}function WR(t){if(t===pe.TEXTURE_2D)return"2d";if(t===pe.TEXTURE_CUBE_MAP)return"cube";if(t===pe.TEXTURE_2D_ARRAY)return"2d-array";if(t===pe.TEXTURE_3D)return"3d";throw new Error("whoops")}function jR(t){var e=0;return t&Re.INDEX&&(e|=GPUBufferUsage.INDEX),t&Re.VERTEX&&(e|=GPUBufferUsage.VERTEX),t&Re.UNIFORM&&(e|=GPUBufferUsage.UNIFORM),t&Re.STORAGE&&(e|=GPUBufferUsage.STORAGE),t&Re.COPY_SRC&&(e|=GPUBufferUsage.COPY_SRC),t&Re.INDIRECT&&(e|=GPUBufferUsage.INDIRECT),e|=GPUBufferUsage.COPY_DST,e}function As(t){if(t===it.CLAMP_TO_EDGE)return"clamp-to-edge";if(t===it.REPEAT)return"repeat";if(t===it.MIRRORED_REPEAT)return"mirror-repeat";throw new Error("whoops")}function Bf(t){if(t===Fe.BILINEAR)return"linear";if(t===Fe.POINT)return"nearest";throw new Error("whoops")}function $R(t){if(t===Ue.LINEAR)return"linear";if(t===Ue.NEAREST)return"nearest";if(t===Ue.NO_MIP)return"nearest";throw new Error("whoops")}function Wn(t){var e=t;return e.gpuBuffer}function YR(t){var e=t;return e.gpuSampler}function ZR(t){var e=t;return e.querySet}function GR(t){if(t===po.OcclusionConservative)return"occlusion";throw new Error("whoops")}function KR(t){switch(t){case Be.TRIANGLES:return"triangle-list";case Be.POINTS:return"point-list";case Be.TRIANGLE_STRIP:return"triangle-strip";case Be.LINES:return"line-list";case Be.LINE_STRIP:return"line-strip";default:throw new Error("Unknown primitive topology mode")}}function qR(t){if(t===lt.NONE)return"none";if(t===lt.FRONT)return"front";if(t===lt.BACK)return"back";throw new Error("whoops")}function QR(t){if(t===ei.CCW)return"ccw";if(t===ei.CW)return"cw";throw new Error("whoops")}function JR(t,e){return{topology:KR(t),cullMode:qR(e.cullMode),frontFace:QR(e.frontFace)}}function Df(t){if(t===de.ZERO)return"zero";if(t===de.ONE)return"one";if(t===de.SRC)return"src";if(t===de.ONE_MINUS_SRC)return"one-minus-src";if(t===de.DST)return"dst";if(t===de.ONE_MINUS_DST)return"one-minus-dst";if(t===de.SRC_ALPHA)return"src-alpha";if(t===de.ONE_MINUS_SRC_ALPHA)return"one-minus-src-alpha";if(t===de.DST_ALPHA)return"dst-alpha";if(t===de.ONE_MINUS_DST_ALPHA)return"one-minus-dst-alpha";if(t===de.CONST)return"constant";if(t===de.ONE_MINUS_CONSTANT)return"one-minus-constant";if(t===de.SRC_ALPHA_SATURATE)return"src-alpha-saturated";throw new Error("whoops")}function eC(t){if(t===He.ADD)return"add";if(t===He.SUBSTRACT)return"subtract";if(t===He.REVERSE_SUBSTRACT)return"reverse-subtract";if(t===He.MIN)return"min";if(t===He.MAX)return"max";throw new Error("whoops")}function Lf(t){return{operation:eC(t.blendMode),srcFactor:Df(t.blendSrcFactor),dstFactor:Df(t.blendDstFactor)}}function wf(t){return t.blendMode===He.ADD&&t.blendSrcFactor===de.ONE&&t.blendDstFactor===de.ZERO}function tC(t){if(!(wf(t.rgbBlendState)&&wf(t.alphaBlendState)))return{color:Lf(t.rgbBlendState),alpha:Lf(t.alphaBlendState)}}function nC(t,e){return{format:$a(e),blend:tC(t),writeMask:t.channelWriteMask}}function rC(t,e){return e.attachmentsState.map(function(n,r){return nC(n,t[r])})}function Zi(t){if(t===Te.NEVER)return"never";if(t===Te.LESS)return"less";if(t===Te.EQUAL)return"equal";if(t===Te.LEQUAL)return"less-equal";if(t===Te.GREATER)return"greater";if(t===Te.NOTEQUAL)return"not-equal";if(t===Te.GEQUAL)return"greater-equal";if(t===Te.ALWAYS)return"always";throw new Error("whoops")}function Ln(t){if(t===Pe.KEEP)return"keep";if(t===Pe.REPLACE)return"replace";if(t===Pe.ZERO)return"zero";if(t===Pe.DECREMENT_CLAMP)return"decrement-clamp";if(t===Pe.DECREMENT_WRAP)return"decrement-wrap";if(t===Pe.INCREMENT_CLAMP)return"increment-clamp";if(t===Pe.INCREMENT_WRAP)return"increment-wrap";if(t===Pe.INVERT)return"invert";throw new Error("whoops")}function iC(t,e){if(!St(t))return{format:$a(t),depthWriteEnabled:!!e.depthWrite,depthCompare:Zi(e.depthCompare),depthBias:e.polygonOffset?e.polygonOffsetUnits:0,depthBiasSlopeScale:e.polygonOffset?e.polygonOffsetFactor:0,stencilFront:{compare:Zi(e.stencilFront.compare),passOp:Ln(e.stencilFront.passOp),failOp:Ln(e.stencilFront.failOp),depthFailOp:Ln(e.stencilFront.depthFailOp)},stencilBack:{compare:Zi(e.stencilBack.compare),passOp:Ln(e.stencilBack.passOp),failOp:Ln(e.stencilBack.failOp),depthFailOp:Ln(e.stencilBack.depthFailOp)},stencilReadMask:4294967295,stencilWriteMask:4294967295}}function oC(t){if(t!==null){if(t===F.U16_R)return"uint16";if(t===F.U32_R)return"uint32";throw new Error("whoops")}}function sC(t){if(t===Cn.VERTEX)return"vertex";if(t===Cn.INSTANCE)return"instance";throw new Error("whoops")}function aC(t){if(t===F.U8_R)return"uint8x2";if(t===F.U8_RG)return"uint8x2";if(t===F.U8_RGB)return"uint8x4";if(t===F.U8_RGBA)return"uint8x4";if(t===F.U8_RG_NORM)return"unorm8x2";if(t===F.U8_RGBA_NORM)return"unorm8x4";if(t===F.S8_RGB_NORM)return"snorm8x4";if(t===F.S8_RGBA_NORM)return"snorm8x4";if(t===F.U16_RG_NORM)return"unorm16x2";if(t===F.U16_RGBA_NORM)return"unorm16x4";if(t===F.S16_RG_NORM)return"snorm16x2";if(t===F.S16_RGBA_NORM)return"snorm16x4";if(t===F.S16_RG)return"uint16x2";if(t===F.F16_RG)return"float16x2";if(t===F.F16_RGBA)return"float16x4";if(t===F.F32_R)return"float32";if(t===F.F32_RG)return"float32x2";if(t===F.F32_RGB)return"float32x3";if(t===F.F32_RGBA)return"float32x4";throw"whoops"}function uC(t){var e=kt(t);switch(e){case Z.BC1:case Z.BC2:case Z.BC3:case Z.BC4_SNORM:case Z.BC4_UNORM:case Z.BC5_SNORM:case Z.BC5_UNORM:return!0;default:return!1}}function lC(t){var e=kt(t);switch(e){case Z.BC1:case Z.BC2:case Z.BC3:case Z.BC4_SNORM:case Z.BC4_UNORM:case Z.BC5_SNORM:case Z.BC5_UNORM:return 4;default:return 1}}function Uf(t,e,n,r){switch(n===void 0&&(n=!1),t){case F.S8_R:case F.S8_R_NORM:case F.S8_RG_NORM:case F.S8_RGB_NORM:case F.S8_RGBA_NORM:{var i=e instanceof ArrayBuffer?new Int8Array(e):new Int8Array(e);return r&&i.set(new Int8Array(r)),i}case F.U8_R:case F.U8_R_NORM:case F.U8_RG:case F.U8_RG_NORM:case F.U8_RGB:case F.U8_RGB_NORM:case F.U8_RGB_SRGB:case F.U8_RGBA:case F.U8_RGBA_NORM:case F.U8_RGBA_SRGB:{var o=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e);return r&&o.set(new Uint8Array(r)),o}case F.S16_R:case F.S16_RG:case F.S16_RG_NORM:case F.S16_RGB_NORM:case F.S16_RGBA:case F.S16_RGBA_NORM:{var s=e instanceof ArrayBuffer?new Int16Array(e):new Int16Array(n?e/2:e);return r&&s.set(new Int16Array(r)),s}case F.U16_R:case F.U16_RGB:case F.U16_RGBA_5551:case F.U16_RGBA_NORM:case F.U16_RG_NORM:case F.U16_R_NORM:{var a=e instanceof ArrayBuffer?new Uint16Array(e):new Uint16Array(n?e/2:e);return r&&a.set(new Uint16Array(r)),a}case F.S32_R:{var u=e instanceof ArrayBuffer?new Int32Array(e):new Int32Array(n?e/4:e);return r&&u.set(new Int32Array(r)),u}case F.U32_R:case F.U32_RG:{var l=e instanceof ArrayBuffer?new Uint32Array(e):new Uint32Array(n?e/4:e);return r&&l.set(new Uint32Array(r)),l}case F.F32_R:case F.F32_RG:case F.F32_RGB:case F.F32_RGBA:{var f=e instanceof ArrayBuffer?new Float32Array(e):new Float32Array(n?e/4:e);return r&&f.set(new Float32Array(r)),f}}var c=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e);return r&&c.set(new Uint8Array(r)),c}function cC(t){var e=(t&32768)>>15,n=(t&31744)>>10,r=t&1023;return n===0?(e?-1:1)*Math.pow(2,-14)*(r/Math.pow(2,10)):n==31?r?NaN:(e?-1:1)*(1/0):(e?-1:1)*Math.pow(2,n-15)*(1+r/Math.pow(2,10))}function rp(t){switch(t){case"r8unorm":case"r8snorm":case"r8uint":case"r8sint":return{width:1,height:1,length:1};case"r16uint":case"r16sint":case"r16float":case"rg8unorm":case"rg8snorm":case"rg8uint":case"rg8sint":return{width:1,height:1,length:2};case"r32uint":case"r32sint":case"r32float":case"rg16uint":case"rg16sint":case"rg16float":case"rgba8unorm":case"rgba8unorm-srgb":case"rgba8snorm":case"rgba8uint":case"rgba8sint":case"bgra8unorm":case"bgra8unorm-srgb":case"rgb9e5ufloat":case"rgb10a2unorm":case"rg11b10ufloat":return{width:1,height:1,length:4};case"rg32uint":case"rg32sint":case"rg32float":case"rgba16uint":case"rgba16sint":case"rgba16float":return{width:1,height:1,length:8};case"rgba32uint":case"rgba32sint":case"rgba32float":return{width:1,height:1,length:16};case"stencil8":throw new Error("No fixed size for Stencil8 format!");case"depth16unorm":return{width:1,height:1,length:2};case"depth24plus":throw new Error("No fixed size for Depth24Plus format!");case"depth24plus-stencil8":throw new Error("No fixed size for Depth24PlusStencil8 format!");case"depth32float":return{width:1,height:1,length:4};case"depth32float-stencil8":return{width:1,height:1,length:5};case"bc7-rgba-unorm":case"bc7-rgba-unorm-srgb":case"bc6h-rgb-ufloat":case"bc6h-rgb-float":case"bc2-rgba-unorm":case"bc2-rgba-unorm-srgb":case"bc3-rgba-unorm":case"bc3-rgba-unorm-srgb":case"bc5-rg-unorm":case"bc5-rg-snorm":return{width:4,height:4,length:16};case"bc4-r-unorm":case"bc4-r-snorm":case"bc1-rgba-unorm":case"bc1-rgba-unorm-srgb":return{width:4,height:4,length:8};default:return{width:1,height:1,length:4}}}var Ft=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=t.call(this)||this;return o.id=r,o.device=i,o}return e.prototype.destroy=function(){},e})(Hd),fC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s,a,u=t.call(this,{id:r,device:i})||this;u.type=ye.Bindings;var l=o.pipeline;ce(!!l);var f=o.uniformBufferBindings,c=o.storageBufferBindings,h=o.samplerBindings,d=o.storageTextureBindings;u.numUniformBuffers=(f==null?void 0:f.length)||0;var p=[[],[],[],[]],_=0;if(f&&f.length)for(var g=0;g<f.length;g++){var A=o.uniformBufferBindings[g],T=A.binding,x=A.size,P=A.offset,B=A.buffer,D={buffer:Wn(B),offset:P??0,size:x};p[0].push({binding:T??_++,resource:D})}if(h&&h.length){_=0;for(var g=0;g<h.length;g++){var k=Ie(Ie({},h[g]),qd),T=o.samplerBindings[g],z=T.texture!==null?T.texture:u.device.getFallbackTexture(k);k.dimension=z.dimension,k.formatKind=jd(z.format);var K=z.gpuTextureView;if(p[1].push({binding:(s=T.textureBinding)!==null&&s!==void 0?s:_++,resource:K}),T.samplerBinding!==-1){var H=T.sampler!==null?T.sampler:u.device.getFallbackSampler(k),w=YR(H);p[1].push({binding:(a=T.samplerBinding)!==null&&a!==void 0?a:_++,resource:w})}}}if(c&&c.length){_=0;for(var g=0;g<c.length;g++){var v=o.storageBufferBindings[g],T=v.binding,x=v.size,P=v.offset,B=v.buffer,D={buffer:Wn(B),offset:P??0,size:x};p[2].push({binding:T??_++,resource:D})}}if(d&&d.length){_=0;for(var g=0;g<d.length;g++){var C=o.storageTextureBindings[g],T=C.binding,z=C.texture,K=z.gpuTextureView;p[3].push({binding:T??_++,resource:K})}}var I=p.findLastIndex(function($){return!!$.length});return u.gpuBindGroup=p.map(function($,S){return S<=I&&u.device.device.createBindGroup({layout:l.getBindGroupLayout(S),entries:$})}),u}return e})(Ft),hC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.Buffer;var a=o.usage,u=o.viewOrSize,l=!!(a&Re.MAP_READ);s.usage=jR(a),l&&(s.usage=Re.MAP_READ|Re.COPY_DST);var f=!Hn(u);if(s.view=Hn(u)?null:u,s.size=Hn(u)?vo(u,4):vo(u.byteLength,4),Hn(u))s.gpuBuffer=s.device.device.createBuffer({usage:s.usage,size:s.size,mappedAtCreation:l?f:!1});else{s.gpuBuffer=s.device.device.createBuffer({usage:s.usage,size:s.size,mappedAtCreation:!0});var c=u&&u.constructor||Float32Array;new c(s.gpuBuffer.getMappedRange()).set(u),s.gpuBuffer.unmap()}return s}return e.prototype.setSubData=function(n,r,i,o){i===void 0&&(i=0),o===void 0&&(o=0);var s=this.gpuBuffer;o=o||r.byteLength,o=Math.min(o,this.size-n);var a=r.byteOffset+i,u=a+o,l=o+3&-4;if(l!==o){var f=new Uint8Array(r.buffer.slice(a,u));r=new Uint8Array(l),r.set(f),i=0,a=0,u=l,o=l}for(var c=1024*1024*15,h=0;u-(a+h)>c;)this.device.device.queue.writeBuffer(s,n+h,r.buffer,a+h,c),h+=c;this.device.device.queue.writeBuffer(s,n+h,r.buffer,a+h,o-h)},e.prototype.destroy=function(){t.prototype.destroy.call(this),this.gpuBuffer.destroy()},e})(Ft),kf=(function(){function t(){this.gpuComputePassEncoder=null}return t.prototype.dispatchWorkgroups=function(e,n,r){this.gpuComputePassEncoder.dispatchWorkgroups(e,n,r)},t.prototype.dispatchWorkgroupsIndirect=function(e,n){this.gpuComputePassEncoder.dispatchWorkgroupsIndirect(e.gpuBuffer,n)},t.prototype.finish=function(){this.gpuComputePassEncoder.end(),this.gpuComputePassEncoder=null,this.frameCommandEncoder=null},t.prototype.beginComputePass=function(e){ce(this.gpuComputePassEncoder===null),this.frameCommandEncoder=e,this.gpuComputePassEncoder=this.frameCommandEncoder.beginComputePass(this.gpuComputePassDescriptor)},t.prototype.setPipeline=function(e){var n=e,r=En(n.gpuComputePipeline);this.gpuComputePassEncoder.setPipeline(r)},t.prototype.setBindings=function(e){var n=this,r=e;r.gpuBindGroup.forEach(function(i,o){i&&n.gpuComputePassEncoder.setBindGroup(o,r.gpuBindGroup[o])})},t.prototype.pushDebugGroup=function(e){this.gpuComputePassEncoder.pushDebugGroup(e)},t.prototype.popDebugGroup=function(){this.gpuComputePassEncoder.popDebugGroup()},t.prototype.insertDebugMarker=function(e){this.gpuComputePassEncoder.insertDebugMarker(e)},t})(),dC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.ComputePipeline,s.gpuComputePipeline=null,s.descriptor=o;var a=o.program,u=a.computeStage;if(u===null)return s;var l={layout:"auto",compute:Ie({},u)};return s.gpuComputePipeline=s.device.device.createComputePipeline(l),s.name!==void 0&&(s.gpuComputePipeline.label=s.name),s}return e.prototype.getBindGroupLayout=function(n){return this.gpuComputePipeline.getBindGroupLayout(n)},e})(Ft),pC=(function(t){Ne(e,t);function e(n){var r,i,o,s,a=n.id,u=n.device,l=n.descriptor,f=t.call(this,{id:a,device:u})||this;f.type=ye.InputLayout;var c=[];try{for(var h=Rn(l.vertexBufferDescriptors),d=h.next();!d.done;d=h.next()){var p=d.value,_=p.arrayStride,g=p.stepMode,A=p.attributes;c.push({arrayStride:_,stepMode:sC(g),attributes:[]});try{for(var T=(o=void 0,Rn(A)),x=T.next();!x.done;x=T.next()){var P=x.value,B=P.shaderLocation,D=P.format,k=P.offset;c[c.length-1].attributes.push({shaderLocation:B,format:aC(D),offset:k})}}catch(z){o={error:z}}finally{try{x&&!x.done&&(s=T.return)&&s.call(T)}finally{if(o)throw o.error}}}}catch(z){r={error:z}}finally{try{d&&!d.done&&(i=h.return)&&i.call(h)}finally{if(r)throw r.error}}return f.indexFormat=oC(l.indexBufferFormat),f.buffers=c,f}return e})(Ft),zf=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;return s.type=ye.Program,s.vertexStage=null,s.fragmentStage=null,s.computeStage=null,s.descriptor=o,o.vertex&&(s.vertexStage=s.createShaderStage(o.vertex,"vertex")),o.fragment&&(s.fragmentStage=s.createShaderStage(o.fragment,"fragment")),o.compute&&(s.computeStage=s.createShaderStage(o.compute,"compute")),s}return e.prototype.setUniformsLegacy=function(n){},e.prototype.createShaderStage=function(n,r){var i,o,s=n.glsl,a=n.wgsl,u=n.entryPoint,l=n.postprocess,f=!1,c=a;if(!c)try{c=this.device.glsl_compile(s,r,f)}catch(A){throw console.error(A,s),new Error("whoops")}var h=function(A){if(!c.includes(A))return"continue";c=c.replace("var T_".concat(A,": texture_2d<f32>;"),"var T_".concat(A,": texture_depth_2d;")),c=c.replace(new RegExp("textureSample\\(T_".concat(A,"(.*)\\);$"),"gm"),function(T,x){return"vec4<f32>(textureSample(T_".concat(A).concat(x,"), 0.0, 0.0, 0.0);")})};try{for(var d=Rn(["u_TextureFramebufferDepth"]),p=d.next();!p.done;p=d.next()){var _=p.value;h(_)}}catch(A){i={error:A}}finally{try{p&&!p.done&&(o=d.return)&&o.call(d)}finally{if(i)throw i.error}}l&&(c=l(c));var g=this.device.device.createShaderModule({code:c});return{module:g,entryPoint:u||"main"}},e})(Ft),_C=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;s.type=ye.QueryPool;var a=o.elemCount,u=o.type;return s.querySet=s.device.device.createQuerySet({type:GR(u),count:a}),s.resolveBuffer=s.device.device.createBuffer({size:a*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),s.cpuBuffer=s.device.device.createBuffer({size:a*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s.results=null,s}return e.prototype.queryResultOcclusion=function(n){return this.results===null?null:this.results[n]!==BigInt(0)},e.prototype.destroy=function(){t.prototype.destroy.call(this),this.querySet.destroy(),this.resolveBuffer.destroy(),this.cpuBuffer.destroy()},e})(Ft),vC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=t.call(this,{id:r,device:i})||this;return o.type=ye.Readback,o}return e.prototype.readTexture=function(n,r,i,o,s,a,u,l){return u===void 0&&(u=0),Zn(this,void 0,void 0,function(){var f,c,h,d,p,_,g,A;return Gn(this,function(T){return f=n,c=0,h=rp(f.gpuTextureformat),d=Math.ceil(o/h.width)*h.length,p=Math.ceil(d/256)*256,_=p*s,g=this.device.createBuffer({usage:Re.STORAGE|Re.MAP_READ|Re.COPY_DST,hint:Nt.STATIC,viewOrSize:_}),A=this.device.device.createCommandEncoder(),A.copyTextureToBuffer({texture:f.gpuTexture,mipLevel:0,origin:{x:r,y:i,z:Math.max(c,0)}},{buffer:g.gpuBuffer,offset:0,bytesPerRow:p},{width:o,height:s,depthOrArrayLayers:1}),this.device.device.queue.submit([A.finish()]),[2,this.readBuffer(g,0,a.byteLength===_?a:null,u,_,f.format,!0,!1,d,p,s)]})})},e.prototype.readTextureSync=function(n,r,i,o,s,a,u,l){throw new Error("ERROR_MSG_METHOD_NOT_IMPLEMENTED")},e.prototype.readBuffer=function(n,r,i,o,s,a,u,l,f,c,h){var d=this;r===void 0&&(r=0),i===void 0&&(i=null),s===void 0&&(s=0),a===void 0&&(a=F.U8_RGB),u===void 0&&(u=!1),f===void 0&&(f=0),c===void 0&&(c=0),h===void 0&&(h=0);var p=n,_=s||p.size,g=i||p.view,A=g&&g.constructor&&g.constructor.BYTES_PER_ELEMENT||Wd(a),T=p;if(!(p.usage&Re.MAP_READ&&p.usage&Re.COPY_DST)){var x=this.device.device.createCommandEncoder();T=this.device.createBuffer({usage:Re.STORAGE|Re.MAP_READ|Re.COPY_DST,hint:Nt.STATIC,viewOrSize:_}),x.copyBufferToBuffer(p.gpuBuffer,r,T.gpuBuffer,0,_),this.device.device.queue.submit([x.finish()])}return new Promise(function(P,B){T.gpuBuffer.mapAsync(da.READ,r,_).then(function(){var D=T.gpuBuffer.getMappedRange(r,_),k=g;if(u)k===null?k=Uf(a,_,!0,D):k=Uf(a,k.buffer,void 0,D);else if(k===null)switch(A){case 1:k=new Uint8Array(_),k.set(new Uint8Array(D));break;case 2:k=d.getHalfFloatAsFloatRGBAArrayBuffer(_/2,D);break;case 4:k=new Float32Array(_/4),k.set(new Float32Array(D));break}else switch(A){case 1:k=new Uint8Array(k.buffer),k.set(new Uint8Array(D));break;case 2:k=d.getHalfFloatAsFloatRGBAArrayBuffer(_/2,D,g);break;case 4:var z=g&&g.constructor||Float32Array;k=new z(k.buffer),k.set(new z(D));break}if(f!==c){A===1&&!u&&(f*=2,c*=2);for(var K=new Uint8Array(k.buffer),H=f,w=0,v=1;v<h;++v){w=v*c;for(var C=0;C<f;++C)K[H++]=K[w++]}A!==0&&!u?k=new Float32Array(K.buffer,0,H/4):k=new Uint8Array(K.buffer,0,H)}T.gpuBuffer.unmap(),P(k)},function(D){return B(D)})})},e.prototype.getHalfFloatAsFloatRGBAArrayBuffer=function(n,r,i){i||(i=new Float32Array(n));for(var o=new Uint16Array(r);n--;)i[n]=cC(o[n]);return i},e})(Ft),Vf=(function(){function t(e){this.device=e,this.gpuRenderPassEncoder=null,this.gfxColorAttachment=[],this.gfxColorAttachmentLevel=[],this.gfxColorResolveTo=[],this.gfxColorResolveToLevel=[],this.gfxDepthStencilAttachment=null,this.gfxDepthStencilResolveTo=null,this.gpuColorAttachments=[],this.gpuDepthStencilAttachment={view:null,depthLoadOp:"load",depthStoreOp:"store",stencilLoadOp:"load",stencilStoreOp:"store"},this.gpuRenderPassDescriptor={colorAttachments:this.gpuColorAttachments,depthStencilAttachment:this.gpuDepthStencilAttachment}}return t.prototype.getEncoder=function(){var e;return((e=this.renderBundle)===null||e===void 0?void 0:e.renderBundleEncoder)||this.gpuRenderPassEncoder},t.prototype.getTextureView=function(e,n){return ce(n<e.mipLevelCount),e.mipLevelCount===1?e.gpuTextureView:e.gpuTexture.createView({baseMipLevel:n,mipLevelCount:1})},t.prototype.setRenderPassDescriptor=function(e){var n,r,i,o,s,a;this.descriptor=e,this.gpuRenderPassDescriptor.colorAttachments=this.gpuColorAttachments;var u=e.colorAttachment.length;this.gfxColorAttachment.length=u,this.gfxColorResolveTo.length=u;for(var l=0;l<e.colorAttachment.length;l++){var f=e.colorAttachment[l],c=e.colorResolveTo[l];if(f===null&&c!==null&&(f=c,c=null),this.gfxColorAttachment[l]=f,this.gfxColorResolveTo[l]=c,this.gfxColorAttachmentLevel[l]=((n=e.colorAttachmentLevel)===null||n===void 0?void 0:n[l])||0,this.gfxColorResolveToLevel[l]=((r=e.colorResolveToLevel)===null||r===void 0?void 0:r[l])||0,f!==null){this.gpuColorAttachments[l]===void 0&&(this.gpuColorAttachments[l]={});var h=this.gpuColorAttachments[l];h.view=this.getTextureView(f,((i=this.gfxColorAttachmentLevel)===null||i===void 0?void 0:i[l])||0);var d=(s=(o=e.colorClearColor)===null||o===void 0?void 0:o[l])!==null&&s!==void 0?s:"load";d==="load"?h.loadOp="load":(h.loadOp="clear",h.clearValue=d),h.storeOp=!((a=e.colorStore)===null||a===void 0)&&a[l]?"store":"discard",h.resolveTarget=void 0,c!==null&&(f.sampleCount>1?h.resolveTarget=this.getTextureView(c,this.gfxColorResolveToLevel[l]):h.storeOp="store")}else{this.gpuColorAttachments.length=l,this.gfxColorAttachment.length=l,this.gfxColorResolveTo.length=l;break}}if(this.gfxDepthStencilAttachment=e.depthStencilAttachment,this.gfxDepthStencilResolveTo=e.depthStencilResolveTo,e.depthStencilAttachment){var p=e.depthStencilAttachment,h=this.gpuDepthStencilAttachment;h.view=p.gpuTextureView;var _=!!(Jn(p.format)&ee.Depth);_?(e.depthClearValue==="load"?h.depthLoadOp="load":(h.depthLoadOp="clear",h.depthClearValue=e.depthClearValue),e.depthStencilStore||this.gfxDepthStencilResolveTo!==null?h.depthStoreOp="store":h.depthStoreOp="discard"):(h.depthLoadOp=void 0,h.depthStoreOp=void 0);var g=!!(Jn(p.format)&ee.Stencil);g?(e.stencilClearValue==="load"?h.stencilLoadOp="load":(h.stencilLoadOp="clear",h.stencilClearValue=e.stencilClearValue),e.depthStencilStore||this.gfxDepthStencilResolveTo!==null?h.stencilStoreOp="store":h.stencilStoreOp="discard"):(h.stencilLoadOp=void 0,h.stencilStoreOp=void 0),this.gpuRenderPassDescriptor.depthStencilAttachment=this.gpuDepthStencilAttachment}else this.gpuRenderPassDescriptor.depthStencilAttachment=void 0;this.gpuRenderPassDescriptor.occlusionQuerySet=St(e.occlusionQueryPool)?void 0:ZR(e.occlusionQueryPool)},t.prototype.beginRenderPass=function(e,n){ce(this.gpuRenderPassEncoder===null),this.setRenderPassDescriptor(n),this.frameCommandEncoder=e,this.gpuRenderPassEncoder=this.frameCommandEncoder.beginRenderPass(this.gpuRenderPassDescriptor)},t.prototype.flipY=function(e,n){var r=this.device.swapChainHeight;return r-e-n},t.prototype.setViewport=function(e,n,r,i,o,s){o===void 0&&(o=0),s===void 0&&(s=1),this.gpuRenderPassEncoder.setViewport(e,this.flipY(n,i),r,i,o,s)},t.prototype.setScissorRect=function(e,n,r,i){this.gpuRenderPassEncoder.setScissorRect(e,this.flipY(n,i),r,i)},t.prototype.setPipeline=function(e){var n=e,r=En(n.gpuRenderPipeline);this.getEncoder().setPipeline(r)},t.prototype.setVertexInput=function(e,n,r){if(e!==null){var i=this.getEncoder(),o=e;r!==null&&i.setIndexBuffer(Wn(r.buffer),En(o.indexFormat),r.offset);for(var s=0;s<n.length;s++){var a=n[s];a!==null&&i.setVertexBuffer(s,Wn(a.buffer),a.offset)}}},t.prototype.setBindings=function(e){var n=e,r=this.getEncoder();n.gpuBindGroup.forEach(function(i,o){i&&r.setBindGroup(o,n.gpuBindGroup[o])})},t.prototype.setStencilReference=function(e){this.gpuRenderPassEncoder.setStencilReference(e)},t.prototype.draw=function(e,n,r,i){this.getEncoder().draw(e,n,r,i)},t.prototype.drawIndexed=function(e,n,r,i,o){this.getEncoder().drawIndexed(e,n,r,i,o)},t.prototype.drawIndirect=function(e,n){this.getEncoder().drawIndirect(Wn(e),n)},t.prototype.drawIndexedIndirect=function(e,n){this.getEncoder().drawIndexedIndirect(Wn(e),n)},t.prototype.beginOcclusionQuery=function(e){this.gpuRenderPassEncoder.beginOcclusionQuery(e)},t.prototype.endOcclusionQuery=function(){this.gpuRenderPassEncoder.endOcclusionQuery()},t.prototype.pushDebugGroup=function(e){this.gpuRenderPassEncoder.pushDebugGroup(e)},t.prototype.popDebugGroup=function(){this.gpuRenderPassEncoder.popDebugGroup()},t.prototype.insertDebugMarker=function(e){this.gpuRenderPassEncoder.insertDebugMarker(e)},t.prototype.beginBundle=function(e){this.renderBundle=e},t.prototype.endBundle=function(){this.renderBundle.finish()},t.prototype.executeBundles=function(e){this.gpuRenderPassEncoder.executeBundles(e.map(function(n){return n.renderBundle}))},t.prototype.finish=function(){var e;(e=this.gpuRenderPassEncoder)===null||e===void 0||e.end(),this.gpuRenderPassEncoder=null;for(var n=0;n<this.gfxColorAttachment.length;n++){var r=this.gfxColorAttachment[n],i=this.gfxColorResolveTo[n];r!==null&&i!==null&&r.sampleCount===1&&this.copyAttachment(i,this.gfxColorAttachmentLevel[n],r,this.gfxColorResolveToLevel[n])}this.gfxDepthStencilAttachment&&this.gfxDepthStencilResolveTo&&(this.gfxDepthStencilAttachment.sampleCount>1||this.copyAttachment(this.gfxDepthStencilResolveTo,0,this.gfxDepthStencilAttachment,0)),this.frameCommandEncoder=null},t.prototype.copyAttachment=function(e,n,r,i){ce(r.sampleCount===1);var o={texture:r.gpuTexture,mipLevel:i},s={texture:e.gpuTexture,mipLevel:n};ce(r.width>>>i===e.width>>>n),ce(r.height>>>i===e.height>>>n),ce(!!(r.usage&we.COPY_SRC)),ce(!!(e.usage&we.COPY_DST)),this.frameCommandEncoder.copyTextureToTexture(o,s,[e.width,e.height,1])},t})(),gC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=t.call(this,{id:r,device:i})||this;return s.type=ye.RenderPipeline,s.isCreatingAsync=!1,s.gpuRenderPipeline=null,s.descriptor=o,s.device.createRenderPipelineInternal(s,!1),s}return e.prototype.getBindGroupLayout=function(n){return this.gpuRenderPipeline.getBindGroupLayout(n)},e})(Ft),mC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s,a,u=t.call(this,{id:r,device:i})||this;u.type=ye.Sampler;var l=o.lodMinClamp,f=o.mipmapFilter===Ue.NO_MIP?o.lodMinClamp:o.lodMaxClamp,c=(s=o.maxAnisotropy)!==null&&s!==void 0?s:1;return c>1&&ce(o.minFilter===Fe.BILINEAR&&o.magFilter===Fe.BILINEAR&&o.mipmapFilter===Ue.LINEAR),u.gpuSampler=u.device.device.createSampler({addressModeU:As(o.addressModeU),addressModeV:As(o.addressModeV),addressModeW:As((a=o.addressModeW)!==null&&a!==void 0?a:o.addressModeU),lodMinClamp:l,lodMaxClamp:f,minFilter:Bf(o.minFilter),magFilter:Bf(o.magFilter),mipmapFilter:$R(o.mipmapFilter),compare:o.compareFunction!==void 0?Zi(o.compareFunction):void 0,maxAnisotropy:c}),u}return e})(Ft),Ni=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=n.descriptor,s=n.skipCreate,a=n.sampleCount,u=t.call(this,{id:r,device:i})||this;u.type=ye.Texture,u.flipY=!1;var l=o.format,f=o.dimension,c=o.width,h=o.height,d=o.depthOrArrayLayers,p=o.mipLevelCount,_=o.usage,g=o.pixelStore;return u.flipY=!!(g!=null&&g.unpackFlipY),u.device.createTextureShared({format:l,dimension:f??pe.TEXTURE_2D,width:c,height:h,depthOrArrayLayers:d??1,mipLevelCount:p??1,usage:_,sampleCount:a??1},u,s),u}return e.prototype.textureFromImageBitmapOrCanvas=function(n,r,i){for(var o=r[0].width,s=r[0].height,a={size:{width:o,height:s,depthOrArrayLayers:i},format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT},u=n.createTexture(a),l=0;l<r.length;l++)n.queue.copyExternalImageToTexture({source:r[l],flipY:this.flipY},{texture:u,origin:[0,0,l]},[o,s]);return[u,o,s]},e.prototype.isImageBitmapOrCanvases=function(n){var r=n[0];return r instanceof ImageBitmap||r instanceof HTMLCanvasElement||r instanceof OffscreenCanvas},e.prototype.isVideo=function(n){var r=n[0];return r instanceof HTMLVideoElement},e.prototype.setImageData=function(n,r){var i,o=this,s=this.device.device,a,u,l;if(this.isImageBitmapOrCanvases(n))i=It(this.textureFromImageBitmapOrCanvas(s,n,this.depthOrArrayLayers),3),a=i[0],u=i[1],l=i[2];else if(this.isVideo(n))a=s.importExternalTexture({source:n[0]});else{var f=rp(this.gpuTextureformat),c=Math.ceil(this.width/f.width)*f.length;n.forEach(function(h){s.queue.writeTexture({texture:o.gpuTexture},h,{bytesPerRow:c},{width:o.width,height:o.height})})}this.width=u,this.height=l,a&&(this.gpuTexture=a),this.gpuTextureView=this.gpuTexture.createView({dimension:WR(this.dimension)})},e.prototype.destroy=function(){t.prototype.destroy.call(this),this.gpuTexture.destroy()},e})(Ft),EC=(function(t){Ne(e,t);function e(n){var r=n.id,i=n.device,o=t.call(this,{id:r,device:i})||this;return o.type=ye.RenderBundle,o.renderBundleEncoder=o.device.device.createRenderBundleEncoder({colorFormats:[o.device.swapChainFormat]}),o}return e.prototype.finish=function(){this.renderBundle=this.renderBundleEncoder.finish()},e})(Ft),yC=(function(){function t(e,n,r,i,o,s){this.swapChainWidth=0,this.swapChainHeight=0,this.swapChainTextureUsage=we.RENDER_ATTACHMENT|we.COPY_DST,this._resourceUniqueId=0,this.renderPassPool=[],this.computePassPool=[],this.frameCommandEncoderPool=[],this.featureTextureCompressionBC=!1,this.platformString="WebGPU",this.glslVersion="#version 440",this.explicitBindingLocations=!0,this.separateSamplerTextures=!0,this.viewportOrigin=wt.UPPER_LEFT,this.clipSpaceNearZ=ti.ZERO,this.supportsSyncPipelineCompilation=!1,this.supportMRT=!0,this.device=n,this.canvas=r,this.canvasContext=i,this.glsl_compile=o,this.WGSLComposer=s,this.fallbackTexture2D=this.createFallbackTexture(pe.TEXTURE_2D,Me.Float),this.setResourceName(this.fallbackTexture2D,"Fallback Texture2D"),this.fallbackTexture2DDepth=this.createFallbackTexture(pe.TEXTURE_2D,Me.Depth),this.setResourceName(this.fallbackTexture2DDepth,"Fallback Depth Texture2D"),this.fallbackTexture2DArray=this.createFallbackTexture(pe.TEXTURE_2D_ARRAY,Me.Float),this.setResourceName(this.fallbackTexture2DArray,"Fallback Texture2DArray"),this.fallbackTexture3D=this.createFallbackTexture(pe.TEXTURE_3D,Me.Float),this.setResourceName(this.fallbackTexture3D,"Fallback Texture3D"),this.fallbackTextureCube=this.createFallbackTexture(pe.TEXTURE_CUBE_MAP,Me.Float),this.setResourceName(this.fallbackTextureCube,"Fallback TextureCube"),this.fallbackSamplerFiltering=this.createSampler({addressModeU:it.REPEAT,addressModeV:it.REPEAT,minFilter:Fe.POINT,magFilter:Fe.POINT,mipmapFilter:Ue.NEAREST}),this.setResourceName(this.fallbackSamplerFiltering,"Fallback Sampler Filtering"),this.fallbackSamplerComparison=this.createSampler({addressModeU:it.REPEAT,addressModeV:it.REPEAT,minFilter:Fe.POINT,magFilter:Fe.POINT,mipmapFilter:Ue.NEAREST,compareFunction:Te.ALWAYS}),this.setResourceName(this.fallbackSamplerComparison,"Fallback Sampler Comparison Filtering"),this.device.features&&(this.featureTextureCompressionBC=this.device.features.has("texture-compression-bc")),this.device.onuncapturederror=function(a){console.error(a.error)},this.swapChainFormat=navigator.gpu.getPreferredCanvasFormat(),this.canvasContext.configure({device:this.device,format:this.swapChainFormat,usage:this.swapChainTextureUsage,alphaMode:"premultiplied"})}return t.prototype.destroy=function(){},t.prototype.configureSwapChain=function(e,n){this.swapChainWidth===e&&this.swapChainHeight===n||(this.swapChainWidth=e,this.swapChainHeight=n)},t.prototype.getOnscreenTexture=function(){var e=this.canvasContext.getCurrentTexture(),n=e.createView(),r=new Ni({id:0,device:this,descriptor:{format:F.U8_RGBA_RT,width:this.swapChainWidth,height:this.swapChainHeight,depthOrArrayLayers:0,dimension:pe.TEXTURE_2D,mipLevelCount:1,usage:this.swapChainTextureUsage},skipCreate:!0});return r.depthOrArrayLayers=1,r.sampleCount=1,r.gpuTexture=e,r.gpuTextureView=n,r.name="Onscreen",this.setResourceName(r,"Onscreen Texture"),r},t.prototype.getDevice=function(){return this},t.prototype.getCanvas=function(){return this.canvas},t.prototype.beginFrame=function(){ce(this.frameCommandEncoderPool.length===0)},t.prototype.endFrame=function(){ce(this.frameCommandEncoderPool.every(function(e){return e!==null})),this.device.queue.submit(this.frameCommandEncoderPool.map(function(e){return e.finish()})),this.frameCommandEncoderPool=[]},t.prototype.getNextUniqueId=function(){return++this._resourceUniqueId},t.prototype.createBuffer=function(e){return new hC({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createTexture=function(e){return new Ni({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createSampler=function(e){return new mC({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createRenderTarget=function(e){var n=new Ni({id:this.getNextUniqueId(),device:this,descriptor:Ie(Ie({},e),{dimension:pe.TEXTURE_2D,mipLevelCount:1,depthOrArrayLayers:1,usage:et.RENDER_TARGET}),sampleCount:e.sampleCount});return n.depthOrArrayLayers=1,n.type=ye.RenderTarget,n},t.prototype.createRenderTargetFromTexture=function(e){var n=e,r=n.format,i=n.width,o=n.height,s=n.depthOrArrayLayers,a=n.sampleCount,u=n.mipLevelCount,l=n.gpuTexture,f=n.gpuTextureView,c=n.usage;ce(!!(c&we.RENDER_ATTACHMENT));var h=new Ni({id:this.getNextUniqueId(),device:this,descriptor:{format:r,width:i,height:o,depthOrArrayLayers:s,dimension:pe.TEXTURE_2D,mipLevelCount:u,usage:c},skipCreate:!0});return h.depthOrArrayLayers=s,h.sampleCount=a,h.gpuTexture=l,h.gpuTextureView=f,h},t.prototype.createProgram=function(e){var n,r;return!((n=e.vertex)===null||n===void 0)&&n.glsl&&(e.vertex.glsl=Eo(this.queryVendorInfo(),"vert",e.vertex.glsl)),!((r=e.fragment)===null||r===void 0)&&r.glsl&&(e.fragment.glsl=Eo(this.queryVendorInfo(),"frag",e.fragment.glsl)),new zf({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createProgramSimple=function(e){return new zf({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createTextureShared=function(e,n,r){var i={width:e.width,height:e.height,depthOrArrayLayers:e.depthOrArrayLayers},o=e.mipLevelCount,s=$a(e.format),a=XR(e.dimension),u=HR(e.usage);if(n.gpuTextureformat=s,n.dimension=e.dimension,n.format=e.format,n.width=e.width,n.height=e.height,n.depthOrArrayLayers=e.depthOrArrayLayers,n.mipLevelCount=o,n.usage=u,n.sampleCount=e.sampleCount,!r){var l=this.device.createTexture({size:i,mipLevelCount:o,format:s,dimension:a,sampleCount:e.sampleCount,usage:u}),f=l.createView();n.gpuTexture=l,n.gpuTextureView=f}},t.prototype.getFallbackSampler=function(e){var n=e.formatKind;return n===Me.Depth&&e.comparison?this.fallbackSamplerComparison:this.fallbackSamplerFiltering},t.prototype.getFallbackTexture=function(e){var n=e.dimension,r=e.formatKind;if(n===pe.TEXTURE_2D)return r===Me.Depth?this.fallbackTexture2DDepth:this.fallbackTexture2D;if(n===pe.TEXTURE_2D_ARRAY)return this.fallbackTexture2DArray;if(n===pe.TEXTURE_3D)return this.fallbackTexture3D;if(n===pe.TEXTURE_CUBE_MAP)return this.fallbackTextureCube;throw new Error("whoops")},t.prototype.createFallbackTexture=function(e,n){var r=e===pe.TEXTURE_CUBE_MAP?6:1,i=n===Me.Float?F.U8_RGBA_NORM:F.D24;return this.createTexture({dimension:e,format:i,usage:et.SAMPLED,width:1,height:1,depthOrArrayLayers:r,mipLevelCount:1})},t.prototype.createBindings=function(e){return new fC({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createInputLayout=function(e){return new pC({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createComputePipeline=function(e){return new dC({id:this.getNextUniqueId(),device:this,descriptor:e})},t.prototype.createRenderPipeline=function(e){return new gC({id:this.getNextUniqueId(),device:this,descriptor:Ie({},e)})},t.prototype.createQueryPool=function(e,n){return new _C({id:this.getNextUniqueId(),device:this,descriptor:{type:e,elemCount:n}})},t.prototype.createRenderPipelineInternal=function(e,n){var r;if(e.gpuRenderPipeline===null){var i=e.descriptor,o=i.program,s=o.vertexStage,a=o.fragmentStage;if(!(s===null||a===null)){var u=i.megaStateDescriptor||{},l=u.stencilBack,f=u.stencilFront,c=x3(u,["stencilBack","stencilFront"]),h=er(tr);i.megaStateDescriptor=Ie(Ie(Ie({},h),{stencilBack:Ie(Ie({},h.stencilBack),l),stencilFront:Ie(Ie({},h.stencilFront),f)}),c);var d=i.megaStateDescriptor.attachmentsState[0];i.colorAttachmentFormats.forEach(function(P,B){i.megaStateDescriptor.attachmentsState[B]||(i.megaStateDescriptor.attachmentsState[B]=Gd(void 0,d))});var p=JR((r=i.topology)!==null&&r!==void 0?r:Be.TRIANGLES,i.megaStateDescriptor),_=rC(i.colorAttachmentFormats,i.megaStateDescriptor),g=iC(i.depthStencilAttachmentFormat,i.megaStateDescriptor),A=void 0;i.inputLayout!==null&&(A=i.inputLayout.buffers);var T=i.sampleCount,x={layout:"auto",vertex:Ie(Ie({},s),{buffers:A}),primitive:p,depthStencil:g,multisample:{count:T},fragment:Ie(Ie({},a),{targets:_})};e.gpuRenderPipeline=this.device.createRenderPipeline(x)}}},t.prototype.createReadback=function(){return new vC({id:this.getNextUniqueId(),device:this})},t.prototype.createRenderBundle=function(){return new EC({id:this.getNextUniqueId(),device:this})},t.prototype.createRenderPass=function(e){var n=this.renderPassPool.pop();n===void 0&&(n=new Vf(this));var r=this.frameCommandEncoderPool.pop();return r===void 0&&(r=this.device.createCommandEncoder()),n.beginRenderPass(r,e),n},t.prototype.createComputePass=function(){var e=this.computePassPool.pop();e===void 0&&(e=new kf);var n=this.frameCommandEncoderPool.pop();return n===void 0&&(n=this.device.createCommandEncoder()),e.beginComputePass(n),e},t.prototype.submitPass=function(e){var n=e;n instanceof Vf?(this.frameCommandEncoderPool.push(n.frameCommandEncoder),n.finish(),this.renderPassPool.push(n)):n instanceof kf&&(this.frameCommandEncoderPool.push(n.frameCommandEncoder),n.finish(),this.computePassPool.push(n))},t.prototype.copySubTexture2D=function(e,n,r,i,o,s,a){var u=this.device.createCommandEncoder(),l=e,f=i,c={texture:f.gpuTexture,origin:[o,s,0],mipLevel:0,aspect:"all"},h={texture:l.gpuTexture,origin:[n,r,0],mipLevel:0,aspect:"all"};ce(!!(f.usage&we.COPY_SRC)),ce(!!(l.usage&we.COPY_DST)),u.copyTextureToTexture(c,h,[f.width,f.height,a||1]),this.device.queue.submit([u.finish()])},t.prototype.queryLimits=function(){return{uniformBufferMaxPageWordSize:this.device.limits.maxUniformBufferBindingSize>>>2,uniformBufferWordAlignment:this.device.limits.minUniformBufferOffsetAlignment>>>2,supportedSampleCounts:[1],occlusionQueriesRecommended:!0,computeShadersSupported:!0}},t.prototype.queryTextureFormatSupported=function(e,n,r){if(uC(e)){if(!this.featureTextureCompressionBC)return!1;var i=lC(e);return n%i!==0||r%i!==0?!1:this.featureTextureCompressionBC}switch(e){case F.U16_RGBA_NORM:return!1;case F.F32_RGBA:return!1}return!0},t.prototype.queryPlatformAvailable=function(){return!0},t.prototype.queryVendorInfo=function(){return this},t.prototype.queryRenderPass=function(e){var n=e;return n.descriptor},t.prototype.queryRenderTarget=function(e){var n=e;return n},t.prototype.setResourceName=function(e,n){if(e.name=n,e.type===ye.Buffer){var r=e;r.gpuBuffer.label=n}else if(e.type===ye.Texture){var r=e;r.gpuTexture.label=n,r.gpuTextureView.label=n}else if(e.type===ye.RenderTarget){var r=e;r.gpuTexture.label=n,r.gpuTextureView.label=n}else if(e.type===ye.Sampler){var r=e;r.gpuSampler.label=n}else if(e.type===ye.RenderPipeline){var r=e;r.gpuRenderPipeline!==null&&(r.gpuRenderPipeline.label=n)}},t.prototype.setResourceLeakCheck=function(e,n){},t.prototype.checkForLeaks=function(){},t.prototype.programPatched=function(e){},t.prototype.pipelineQueryReady=function(e){var n=e;return n.gpuRenderPipeline!==null},t.prototype.pipelineForceReady=function(e){var n=e;this.createRenderPipelineInternal(n,!1)},t})(),AC=(function(){function t(e){this.pluginOptions=e}return t.prototype.createSwapChain=function(e){return Zn(this,void 0,void 0,function(){var n,r,i,o,s,a,u,l;return Gn(this,function(f){switch(f.label){case 0:if(globalThis.navigator.gpu===void 0)return[2,null];n=null,f.label=1;case 1:return f.trys.push([1,3,,4]),r=this.pluginOptions.xrCompatible,[4,globalThis.navigator.gpu.requestAdapter({xrCompatible:r})];case 2:return n=f.sent(),[3,4];case 3:return i=f.sent(),console.log(i),[3,4];case 4:return n===null?[2,null]:(o=["depth32float-stencil8","texture-compression-bc","float32-filterable"],s=o.filter(function(c){return n.features.has(c)}),[4,n.requestDevice({requiredFeatures:s})]);case 5:if(a=f.sent(),a&&(u=this.pluginOptions.onContextLost,a.lost.then(function(){u&&u()})),a===null)return[2,null];if(l=e.getContext("webgpu"),!l)return[2,null];f.label=6;case 6:return f.trys.push([6,8,,9]),[4,np(this.pluginOptions.shaderCompilerPath)];case 7:return f.sent(),[3,9];case 8:return f.sent(),[3,9];case 9:return[2,new yC(n,a,e,l,UR,ni&&new ni)]}})})},t})(),TC=class{constructor(t,e){const{buffer:n,offset:r,stride:i,normalized:o,size:s,divisor:a,shaderLocation:u}=e;this.buffer=n,this.attribute={shaderLocation:u,buffer:n.get(),offset:r||0,stride:i||0,normalized:o||!1,divisor:a||0},s&&(this.attribute.size=s)}get(){return this.buffer}updateBuffer(t){this.buffer.subData(t)}destroy(){this.buffer.destroy()}},So={[y.FLOAT]:Float32Array,[y.UNSIGNED_BYTE]:Uint8Array,[y.SHORT]:Int16Array,[y.UNSIGNED_SHORT]:Uint16Array,[y.INT]:Int32Array,[y.UNSIGNED_INT]:Uint32Array},SC={[y.POINTS]:Be.POINTS,[y.LINES]:Be.LINES,[y.LINE_LOOP]:Be.LINES,[y.LINE_STRIP]:Be.LINE_STRIP,[y.TRIANGLES]:Be.TRIANGLES,[y.TRIANGLE_FAN]:Be.TRIANGLES,[y.TRIANGLE_STRIP]:Be.TRIANGLE_STRIP},RC={1:F.F32_R,2:F.F32_RG,3:F.F32_RGB,4:F.F32_RGBA},CC={[y.STATIC_DRAW]:Nt.STATIC,[y.DYNAMIC_DRAW]:Nt.DYNAMIC,[y.STREAM_DRAW]:Nt.DYNAMIC},Hf={[y.REPEAT]:it.REPEAT,[y.CLAMP_TO_EDGE]:it.CLAMP_TO_EDGE,[y.MIRRORED_REPEAT]:it.MIRRORED_REPEAT},xC={[y.NEVER]:Te.NEVER,[y.ALWAYS]:Te.ALWAYS,[y.LESS]:Te.LESS,[y.LEQUAL]:Te.LEQUAL,[y.GREATER]:Te.GREATER,[y.GEQUAL]:Te.GEQUAL,[y.EQUAL]:Te.EQUAL,[y.NOTEQUAL]:Te.NOTEQUAL},bC={[y.FRONT]:lt.FRONT,[y.BACK]:lt.BACK},Xf={[y.FUNC_ADD]:He.ADD,[y.MIN_EXT]:He.MIN,[y.MAX_EXT]:He.MAX,[y.FUNC_SUBTRACT]:He.SUBSTRACT,[y.FUNC_REVERSE_SUBTRACT]:He.REVERSE_SUBSTRACT},Fi={[y.ZERO]:de.ZERO,[y.ONE]:de.ONE,[y.SRC_COLOR]:de.SRC,[y.ONE_MINUS_SRC_COLOR]:de.ONE_MINUS_SRC,[y.SRC_ALPHA]:de.SRC_ALPHA,[y.ONE_MINUS_SRC_ALPHA]:de.ONE_MINUS_SRC_ALPHA,[y.DST_COLOR]:de.DST,[y.ONE_MINUS_DST_COLOR]:de.ONE_MINUS_DST,[y.DST_ALPHA]:de.DST_ALPHA,[y.ONE_MINUS_DST_ALPHA]:de.ONE_MINUS_DST_ALPHA,[y.CONSTANT_COLOR]:de.CONST,[y.ONE_MINUS_CONSTANT_COLOR]:de.ONE_MINUS_CONSTANT,[y.CONSTANT_ALPHA]:de.CONST,[y.ONE_MINUS_CONSTANT_ALPHA]:de.ONE_MINUS_CONSTANT,[y.SRC_ALPHA_SATURATE]:de.SRC_ALPHA_SATURATE},wn={[y.REPLACE]:Pe.REPLACE,[y.KEEP]:Pe.KEEP,[y.ZERO]:Pe.ZERO,[y.INVERT]:Pe.INVERT,[y.INCR]:Pe.INCREMENT_CLAMP,[y.DECR]:Pe.DECREMENT_CLAMP,[y.INCR_WRAP]:Pe.INCREMENT_WRAP,[y.DECR_WRAP]:Pe.DECREMENT_WRAP},IC={[y.ALWAYS]:Te.ALWAYS,[y.EQUAL]:Te.EQUAL,[y.GEQUAL]:Te.GEQUAL,[y.GREATER]:Te.GREATER,[y.LEQUAL]:Te.LEQUAL,[y.LESS]:Te.LESS,[y.NEVER]:Te.NEVER,[y.NOTEQUAL]:Te.NOTEQUAL},OC={"[object Int8Array]":5120,"[object Int16Array]":5122,"[object Int32Array]":5124,"[object Uint8Array]":5121,"[object Uint8ClampedArray]":5121,"[object Uint16Array]":5123,"[object Uint32Array]":5125,"[object Float32Array]":5126,"[object Float64Array]":5121,"[object ArrayBuffer]":5121};function Ro(t){return Object.prototype.toString.call(t)in OC}function MC(t,e){const n=t.length,r=Math.ceil(n/3),i=n+r,o=new Float32Array(i);for(let s=0;s<i;s+=4)o[s]=t[s/4*3],o[s+1]=t[s/4*3+1],o[s+2]=t[s/4*3+2],o[s+3]=e;return o}var PC=class{constructor(t,e){this.isDestroyed=!1;const{data:n,usage:r,type:i,isUBO:o,label:s}=e;let a;Ro(n)?a=n:a=new So[this.type||y.FLOAT](n),this.type=i,this.size=a.byteLength,this.buffer=t.createBuffer({viewOrSize:a,usage:o?Re.UNIFORM:Re.VERTEX,hint:CC[r||y.STATIC_DRAW]}),s&&t.setResourceName(this.buffer,s)}get(){return this.buffer}destroy(){this.isDestroyed||this.buffer.destroy(),this.isDestroyed=!0}subData({data:t,offset:e}){let n;Ro(t)?n=t:n=new So[this.type||y.FLOAT](t),this.buffer.setSubData(e,new Uint8Array(n.buffer))}};function Se(t,e=0){return t+=e,t+=t<<10,t+=t>>>6,t>>>0}function ip(t){return t+=t<<3,t^=t>>>11,t+=t<<15,t>>>0}function Wf(){return 0}var NC=class{constructor(){this.keys=[],this.values=[]}},Bi=class{constructor(t,e){this.keyEqualFunc=t,this.keyHashFunc=e,this.buckets=new Map}findBucketIndex(t,e){for(let n=0;n<t.keys.length;n++)if(this.keyEqualFunc(e,t.keys[n]))return n;return-1}findBucket(t){const e=this.keyHashFunc(t);return this.buckets.get(e)}get(t){const e=this.findBucket(t);if(e===void 0)return null;const n=this.findBucketIndex(e,t);return n<0?null:e.values[n]}add(t,e){const n=this.keyHashFunc(t);this.buckets.get(n)===void 0&&this.buckets.set(n,new NC);const r=this.buckets.get(n);r.keys.push(t),r.values.push(e)}delete(t){const e=this.findBucket(t);if(e===void 0)return;const n=this.findBucketIndex(e,t);n!==-1&&(e.keys.splice(n,1),e.values.splice(n,1))}clear(){this.buckets.clear()}size(){let t=0;for(const e of this.buckets.values())t+=e.values.length;return t}*values(){for(const t of this.buckets.values())for(let e=t.values.length-1;e>=0;e--)yield t.values[e]}};function jf(t,e){return t=Se(t,e.blendMode),t=Se(t,e.blendSrcFactor),t=Se(t,e.blendDstFactor),t}function FC(t,e){return t=jf(t,e.rgbBlendState),t=jf(t,e.alphaBlendState),t=Se(t,e.channelWriteMask),t}function BC(t,e){return t=Se(t,e.r<<24|e.g<<16|e.b<<8|e.a),t}function DC(t,e){var n,r,i,o,s,a,u,l;for(let f=0;f<e.attachmentsState.length;f++)t=FC(t,e.attachmentsState[f]);return t=BC(t,e.blendConstant||No),t=Se(t,e.depthCompare),t=Se(t,e.depthWrite?1:0),t=Se(t,(n=e.stencilFront)==null?void 0:n.compare),t=Se(t,(r=e.stencilFront)==null?void 0:r.passOp),t=Se(t,(i=e.stencilFront)==null?void 0:i.failOp),t=Se(t,(o=e.stencilFront)==null?void 0:o.depthFailOp),t=Se(t,(s=e.stencilBack)==null?void 0:s.compare),t=Se(t,(a=e.stencilBack)==null?void 0:a.passOp),t=Se(t,(u=e.stencilBack)==null?void 0:u.failOp),t=Se(t,(l=e.stencilBack)==null?void 0:l.depthFailOp),t=Se(t,e.stencilWrite?1:0),t=Se(t,e.cullMode),t=Se(t,e.frontFace?1:0),t=Se(t,e.polygonOffset?1:0),t}function LC(t){let e=0;e=Se(e,t.program.id),t.inputLayout!==null&&(e=Se(e,t.inputLayout.id)),e=DC(e,t.megaStateDescriptor);for(let n=0;n<t.colorAttachmentFormats.length;n++)e=Se(e,t.colorAttachmentFormats[n]||0);return e=Se(e,t.depthStencilAttachmentFormat||0),ip(e)}function wC(t){let e=0;if(t.samplerBindings)for(let n=0;n<t.samplerBindings.length;n++){const r=t.samplerBindings[n];r!==null&&r.texture!==null&&(e=Se(e,r.texture.id))}if(t.uniformBufferBindings)for(let n=0;n<t.uniformBufferBindings.length;n++){const r=t.uniformBufferBindings[n];r!==null&&r.buffer!==null&&(e=Se(e,r.buffer.id),e=Se(e,r.binding),e=Se(e,r.offset),e=Se(e,r.size))}if(t.storageBufferBindings)for(let n=0;n<t.storageBufferBindings.length;n++){const r=t.storageBufferBindings[n];r!==null&&r.buffer!==null&&(e=Se(e,r.buffer.id),e=Se(e,r.binding),e=Se(e,r.offset),e=Se(e,r.size))}if(t.storageTextureBindings)for(let n=0;n<t.storageTextureBindings.length;n++){const r=t.storageTextureBindings[n];r!==null&&r.texture!==null&&(e=Se(e,r.texture.id),e=Se(e,r.binding))}return ip(e)}function UC(t,e){var n,r,i,o;return((n=t.vertex)==null?void 0:n.glsl)===((r=e.vertex)==null?void 0:r.glsl)&&((i=t.fragment)==null?void 0:i.glsl)===((o=e.fragment)==null?void 0:o.glsl)}function kC(t){var e,n;return{vertex:{glsl:(e=t.vertex)==null?void 0:e.glsl},fragment:{glsl:(n=t.fragment)==null?void 0:n.glsl}}}var zC=class{constructor(t){this.device=t,this.bindingsCache=new Bi(k3,wC),this.renderPipelinesCache=new Bi(X3,LC),this.inputLayoutsCache=new Bi($3,Wf),this.programCache=new Bi(UC,Wf)}createBindings(t){var e;let n=this.bindingsCache.get(t);if(n===null){const r=G3(t);r.uniformBufferBindings=(e=r.uniformBufferBindings)==null?void 0:e.filter(({size:i})=>i&&i>0),n=this.device.createBindings(r),this.bindingsCache.add(r,n)}return n}createRenderPipeline(t){let e=this.renderPipelinesCache.get(t);if(e===null){const n=K3(t);n.colorAttachmentFormats=n.colorAttachmentFormats.filter(r=>r),e=this.device.createRenderPipeline(n),this.renderPipelinesCache.add(n,e)}return e}createInputLayout(t){t.vertexBufferDescriptors=t.vertexBufferDescriptors.filter(n=>!!n);let e=this.inputLayoutsCache.get(t);if(e===null){const n=J3(t);e=this.device.createInputLayout(n),this.inputLayoutsCache.add(n,e)}return e}createProgram(t){let e=this.programCache.get(t);if(e===null){const n=kC(t);e=this.device.createProgram(t),this.programCache.add(n,e)}return e}destroy(){for(const t of this.bindingsCache.values())t.destroy();for(const t of this.renderPipelinesCache.values())t.destroy();for(const t of this.inputLayoutsCache.values())t.destroy();for(const t of this.programCache.values())t.destroy();this.bindingsCache.clear(),this.renderPipelinesCache.clear(),this.inputLayoutsCache.clear(),this.programCache.clear()}},VC=class{constructor(t,e){const{data:n,type:r,count:i=0}=e;let o;Ro(n)?o=n:o=new So[this.type||y.UNSIGNED_INT](n),this.type=r,this.count=i,this.indexBuffer=t.createBuffer({viewOrSize:o,usage:Re.INDEX})}get(){return this.indexBuffer}subData({data:t}){let e;Ro(t)?e=t:e=new So[this.type||y.UNSIGNED_INT](t),this.indexBuffer.setSubData(0,new Uint8Array(e.buffer))}destroy(){this.indexBuffer.destroy()}};function $f(t){return!!(t&&t.texture)}var op=class{constructor(t,e){this.device=t,this.options=e,this.isDestroy=!1;const{wrapS:n=y.CLAMP_TO_EDGE,wrapT:r=y.CLAMP_TO_EDGE,aniso:i,mag:o=y.NEAREST,min:s=y.NEAREST}=e;this.createTexture(e),this.sampler=t.createSampler({addressModeU:Hf[n],addressModeV:Hf[r],minFilter:s===y.NEAREST?Fe.POINT:Fe.BILINEAR,magFilter:o===y.NEAREST?Fe.POINT:Fe.BILINEAR,mipmapFilter:Ue.NO_MIP,maxAnisotropy:i})}createTexture(t){const{type:e=y.UNSIGNED_BYTE,width:n,height:r,flipY:i=!1,format:o=y.RGBA,alignment:s=1,usage:a=Kr.SAMPLED,unorm:u=!1,label:l}=t;let{data:f}=t;this.width=n,this.height=r;let c=F.U8_RGBA_RT;if(e===y.UNSIGNED_BYTE&&o===y.RGBA)c=u?F.U8_RGBA_NORM:F.U8_RGBA_RT;else if(e===y.UNSIGNED_BYTE&&o===y.LUMINANCE)c=F.U8_LUMINANCE;else if(e===y.FLOAT&&o===y.LUMINANCE)c=F.F32_LUMINANCE;else if(e===y.FLOAT&&o===y.RGB)this.device.queryVendorInfo().platformString==="WebGPU"?(f&&(f=MC(f,0)),c=F.F32_RGBA):c=F.F32_RGB;else if(e===y.FLOAT&&o===y.RGBA)c=F.F32_RGBA;else if(e===y.FLOAT&&o===y.RED)c=F.F32_R;else throw new Error(`create texture error, type: ${e}, format: ${o}`);this.texture=this.device.createTexture({format:c,width:n,height:r,usage:a===Kr.SAMPLED?et.SAMPLED:et.RENDER_TARGET,pixelStore:{unpackFlipY:i,packAlignment:s},mipLevelCount:1}),l&&this.device.setResourceName(this.texture,l),f&&this.texture.setImageData([f])}get(){return this.texture}update(t){const{data:e}=t;this.texture.setImageData([e])}bind(){}resize({width:t,height:e}){(this.width!==t||this.height!==e)&&this.destroy(),this.options.width=t,this.options.height=e,this.createTexture(this.options),this.isDestroy=!1}getSize(){return[this.width,this.height]}destroy(){var t;!this.isDestroy&&!this.texture.destroyed&&((t=this.texture)==null||t.destroy()),this.isDestroy=!0}},sp=class{constructor(t,e){this.device=t,this.options=e,this.createColorRenderTarget(),this.createDepthRenderTarget()}createColorRenderTarget(t=!1){const{width:e,height:n,color:r}=this.options;r&&($f(r)?(t&&r.resize({width:e,height:n}),this.colorTexture=r.get(),this.colorRenderTarget=this.device.createRenderTargetFromTexture(this.colorTexture),this.width=r.width,this.height=r.height):e&&n&&(this.colorTexture=this.device.createTexture({format:F.U8_RGBA_RT,usage:et.RENDER_TARGET,width:e,height:n}),this.colorRenderTarget=this.device.createRenderTargetFromTexture(this.colorTexture),this.width=e,this.height=n))}createDepthRenderTarget(t=!1){const{width:e,height:n,depth:r}=this.options;r&&($f(r)?(t&&r.resize({width:e,height:n}),this.depthTexture=r.get(),this.depthRenderTarget=this.device.createRenderTargetFromTexture(this.depthTexture),this.width=r.width,this.height=r.height):e&&n&&(this.depthTexture=this.device.createTexture({format:F.D24_S8,usage:et.RENDER_TARGET,width:e,height:n}),this.depthRenderTarget=this.device.createRenderTargetFromTexture(this.depthTexture),this.width=e,this.height=n))}get(){return this.colorRenderTarget}destroy(){var t,e;(t=this.colorRenderTarget)==null||t.destroy(),(e=this.depthRenderTarget)==null||e.destroy()}resize({width:t,height:e}){(this.width!==t||this.height!==e)&&(this.destroy(),this.colorTexture.destroyed=!0,this.depthTexture.destroyed=!0,this.options.width=t,this.options.height=e,this.createColorRenderTarget(!0),this.createDepthRenderTarget(!0))}},HC=Object.defineProperty,XC=Object.defineProperties,WC=Object.getOwnPropertyDescriptors,Yf=Object.getOwnPropertySymbols,jC=Object.prototype.hasOwnProperty,$C=Object.prototype.propertyIsEnumerable,Zf=(t,e,n)=>e in t?HC(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,gn=(t,e)=>{for(var n in e||(e={}))jC.call(e,n)&&Zf(t,n,e[n]);if(Yf)for(var n of Yf(e))$C.call(e,n)&&Zf(t,n,e[n]);return t},YC=(t,e)=>XC(t,WC(e)),{isPlainObject:Gf,isTypedArray:ZC,isNil:Kf}=Le,GC=class{constructor(t,e,n){this.device=t,this.options=e,this.service=n,this.destroyed=!1,this.uniforms={},this.vertexBuffers=[],this.pipelineCache=new Map,this.currentPipelineKey="";const{vs:r,fs:i,attributes:o,uniforms:s,count:a,elements:u,diagnosticDerivativeUniformityEnabled:l}=e;this.options=e;const f=l?"":this.service.viewportOrigin===wt.UPPER_LEFT?"diagnostic(off,derivative_uniformity);":"";this.program=n.renderCache.createProgram({vertex:{glsl:r},fragment:{glsl:i,postprocess:_=>f+_}}),s&&(this.uniforms=this.extractUniforms(s));const c=[];let h=0;Object.keys(o).forEach(_=>{const g=o[_],A=g.get();this.vertexBuffers.push(A.get());const{offset:T=0,stride:x=0,size:P=1,divisor:B=0,shaderLocation:D=0}=g.attribute;c.push({arrayStride:x||P*4,stepMode:Cn.VERTEX,attributes:[{format:RC[P],shaderLocation:D,offset:T,divisor:B}]}),h=A.size/P}),a||(this.options.count=h),u&&(this.indexBuffer=u.get());const d=n.renderCache.createInputLayout({vertexBufferDescriptors:c,indexBufferFormat:u?F.U32_R:null,program:this.program});this.inputLayout=d,this.pipeline=this.createPipeline(e);const p=this.getPipelineKey(e);this.pipelineCache.set(p,this.pipeline),this.currentPipelineKey=p}getPipelineKey(t,e){var n,r,i,o,s,a,u,l,f,c,h,d,p,_,g,A,T,x,P,B,D,k,z,K,H,w,v,C,I,$,S,O,M,U,L,X;const{primitive:j=y.TRIANGLES,depth:G,cull:te,blend:J,stencil:le}=t;let ue;le!=null&&le.enable?ue=[1,(n=le.mask)!=null?n:4294967295,(i=(r=le.func)==null?void 0:r.cmp)!=null?i:y.ALWAYS,(s=(o=le.func)==null?void 0:o.ref)!=null?s:0,(u=(a=le.func)==null?void 0:a.mask)!=null?u:4294967295,(f=(l=le.opFront)==null?void 0:l.fail)!=null?f:y.KEEP,(h=(c=le.opFront)==null?void 0:c.zfail)!=null?h:y.KEEP,(p=(d=le.opFront)==null?void 0:d.zpass)!=null?p:y.KEEP,(g=(_=le.opBack)==null?void 0:_.fail)!=null?g:y.KEEP,(T=(A=le.opBack)==null?void 0:A.zfail)!=null?T:y.KEEP,(P=(x=le.opBack)==null?void 0:x.zpass)!=null?P:y.KEEP].join(","):ue="0";let fe;return J!=null&&J.enable?fe=[1,(D=(B=J.func)==null?void 0:B.srcRGB)!=null?D:y.SRC_ALPHA,(z=(k=J.func)==null?void 0:k.dstRGB)!=null?z:y.ONE_MINUS_SRC_ALPHA,(H=(K=J.func)==null?void 0:K.srcAlpha)!=null?H:y.SRC_ALPHA,(v=(w=J.func)==null?void 0:w.dstAlpha)!=null?v:y.ONE_MINUS_SRC_ALPHA,(I=(C=J.equation)==null?void 0:C.rgb)!=null?I:y.FUNC_ADD,(S=($=J.equation)==null?void 0:$.alpha)!=null?S:y.FUNC_ADD].join(","):fe="0",[`primitive:${j}`,`pick:${!!e}`,`depth:${(O=G==null?void 0:G.enable)!=null?O:!0}:${(M=G==null?void 0:G.func)!=null?M:y.LESS}:${(U=G==null?void 0:G.mask)!=null?U:!0}`,`cull:${(L=te==null?void 0:te.enable)!=null?L:!1}:${(X=te==null?void 0:te.face)!=null?X:y.BACK}`,`blend:${fe}`,`stencil:${ue}`].join("|")}createPipeline(t,e){var n;const{primitive:r=y.TRIANGLES,depth:i,cull:o,blend:s,stencil:a}=t,u=this.initDepthDrawParams({depth:i}),l=!!(u&&u.enable),f=this.initCullDrawParams({cull:o}),c=!!(f&&f.enable),h=this.getBlendDrawParams({blend:s}),d=!!(h&&h.enable),p=this.getStencilDrawParams({stencil:a}),_=!!(p&&p.enable),g=this.device.createRenderPipeline({inputLayout:this.inputLayout,program:this.program,topology:SC[r],colorAttachmentFormats:[F.U8_RGBA_RT],depthStencilAttachmentFormat:F.D24_S8,megaStateDescriptor:{attachmentsState:[e?{channelWriteMask:Ve.ALL,rgbBlendState:{blendMode:He.ADD,blendSrcFactor:de.ONE,blendDstFactor:de.ZERO},alphaBlendState:{blendMode:He.ADD,blendSrcFactor:de.ONE,blendDstFactor:de.ZERO}}:{channelWriteMask:_&&p.opFront.zpass===Pe.REPLACE?Ve.NONE:Ve.ALL,rgbBlendState:{blendMode:d&&h.equation.rgb||He.ADD,blendSrcFactor:d&&h.func.srcRGB||de.SRC_ALPHA,blendDstFactor:d&&h.func.dstRGB||de.ONE_MINUS_SRC_ALPHA},alphaBlendState:{blendMode:d&&h.equation.alpha||He.ADD,blendSrcFactor:d&&h.func.srcAlpha||de.ONE,blendDstFactor:d&&h.func.dstAlpha||de.ONE}}],blendConstant:d?No:void 0,depthWrite:l,depthCompare:l&&u.func||Te.LESS,cullMode:c&&f.face||lt.NONE,stencilWrite:_,stencilFront:{compare:_?p.func.cmp:Te.ALWAYS,passOp:p.opFront.zpass,failOp:p.opFront.fail,depthFailOp:p.opFront.zfail,mask:p.opFront.mask},stencilBack:{compare:_?p.func.cmp:Te.ALWAYS,passOp:p.opBack.zpass,failOp:p.opBack.fail,depthFailOp:p.opBack.zfail,mask:p.opBack.mask}}});return _&&!Kf((n=a==null?void 0:a.func)==null?void 0:n.ref)&&(g.stencilFuncReference=a.func.ref),g}updateAttributesAndElements(){}updateAttributes(){}addUniforms(t){this.uniforms=gn(gn({},this.uniforms),this.extractUniforms(t))}draw(t,e){const n=gn(gn({},this.options),t),{count:r=0,instances:i,elements:o,uniforms:s={},uniformBuffers:a,textures:u}=n;this.uniforms=gn(gn({},this.uniforms),this.extractUniforms(s));const{renderPass:l,currentFramebuffer:f,width:c,height:h}=this.service,d=this.getPipelineKey(n,e);let p=this.pipelineCache.get(d);p||(p=this.createPipeline(n,e),this.pipelineCache.set(d,p)),this.pipeline=p,this.currentPipelineKey=d;const _=this.service.device,g=_.swapChainHeight;_.swapChainHeight=(f==null?void 0:f.height)||h,l.setViewport(0,0,(f==null?void 0:f.width)||c,(f==null?void 0:f.height)||h),_.swapChainHeight=g,l.setPipeline(this.pipeline);const A=this.pipeline;if(Kf(A.stencilFuncReference)||l.setStencilReference(A.stencilFuncReference),l.setVertexInput(this.inputLayout,this.vertexBuffers.map(T=>({buffer:T})),o?{buffer:this.indexBuffer,offset:0}:null),a&&(this.bindings=_.createBindings({pipeline:this.pipeline,uniformBufferBindings:a.map((T,x)=>{const P=T;return{binding:x,buffer:P.get(),size:P.size}}),samplerBindings:u==null?void 0:u.map(T=>({texture:T.texture,sampler:T.sampler}))})),this.bindings&&(l.setBindings(this.bindings),Object.keys(this.uniforms).forEach(T=>{const x=this.uniforms[T];if(x instanceof op)this.uniforms[T]=x.get();else if(x instanceof sp){const P=x.get();this.uniforms[T]=P.texture}}),this.program.setUniformsLegacy(this.uniforms)),o){const T=o.count;T===0?l.draw(r,i):l.drawIndexed(T,i)}else l.draw(r,i)}destroy(){var t,e,n;(t=this.vertexBuffers)==null||t.forEach(r=>r.destroy()),(e=this.indexBuffer)==null||e.destroy(),(n=this.bindings)==null||n.destroy(),this.pipelineCache.forEach(r=>r.destroy()),this.pipelineCache.clear(),this.destroyed=!0}initDepthDrawParams({depth:t}){if(t)return{enable:t.enable===void 0?!0:!!t.enable,mask:t.mask===void 0?!0:!!t.mask,func:xC[t.func||y.LESS],range:t.range||[0,1]}}getBlendDrawParams({blend:t}){const{enable:e,func:n,equation:r,color:i=[0,0,0,0]}=t||{};return{enable:!!e,func:{srcRGB:Fi[n&&n.srcRGB||y.SRC_ALPHA],srcAlpha:Fi[n&&n.srcAlpha||y.SRC_ALPHA],dstRGB:Fi[n&&n.dstRGB||y.ONE_MINUS_SRC_ALPHA],dstAlpha:Fi[n&&n.dstAlpha||y.ONE_MINUS_SRC_ALPHA]},equation:{rgb:Xf[r&&r.rgb||y.FUNC_ADD],alpha:Xf[r&&r.alpha||y.FUNC_ADD]},color:i}}getStencilDrawParams({stencil:t}){const{enable:e,mask:n=4294967295,func:r={cmp:y.ALWAYS,ref:0,mask:4294967295},opFront:i={fail:y.KEEP,zfail:y.KEEP,zpass:y.KEEP},opBack:o={fail:y.KEEP,zfail:y.KEEP,zpass:y.KEEP}}=t||{};return{enable:!!e,mask:n,func:YC(gn({},r),{cmp:IC[r.cmp]}),opFront:{fail:wn[i.fail],zfail:wn[i.zfail],zpass:wn[i.zpass],mask:r.mask},opBack:{fail:wn[o.fail],zfail:wn[o.zfail],zpass:wn[o.zpass],mask:r.mask}}}initCullDrawParams({cull:t}){if(t){const{enable:e,face:n=y.BACK}=t;return{enable:!!e,face:bC[n]}}}extractUniforms(t){const e={};return Object.keys(t).forEach(n=>{this.extractUniformsRecursively(n,t[n],e,"")}),e}extractUniformsRecursively(t,e,n,r){if(e===null||typeof e=="string"||typeof e=="number"||typeof e=="boolean"||Array.isArray(e)&&typeof e[0]=="number"||ZC(e)||e!==null&&typeof e=="object"&&"resize"in e){n[`${r&&r+"."}${t}`]=e;return}if(Gf(e)){const o=e;Object.keys(o).forEach(s=>{this.extractUniformsRecursively(s,o[s],n,`${r&&r+"."}${t}`)})}Array.isArray(e)&&e.forEach((o,s)=>{if(Gf(o)){const a=o;Object.keys(a).forEach(u=>{this.extractUniformsRecursively(u,a[u],n,`${r&&r+"."}${t}[${s}]`)})}})}};function KC(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:!!(t&&t._version===2)}var Ts=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),{isUndefined:Di}=Le,qC=class{constructor(){this.uniformBuffers=[],this.queryVerdorInfo=()=>this.device.queryVendorInfo().platformString,this.createModel=t=>new GC(this.device,t,this),this.createAttribute=t=>new TC(this.device,t),this.createBuffer=t=>new PC(this.device,t),this.createElements=t=>new VC(this.device,t),this.createTexture2D=t=>new op(this.device,t),this.createFramebuffer=t=>new sp(this.device,t),this.useFramebuffer=(t,e)=>{this.currentFramebuffer=t,this.beginFrame(),e(),this.endFrame(),this.currentFramebuffer=null},this.useFramebufferAsync=(t,e)=>Ts(this,null,function*(){this.currentFramebuffer=t,this.preRenderPass=this.renderPass,this.beginFrame(),yield e(),this.endFrame(),this.currentFramebuffer=null,this.renderPass=this.preRenderPass}),this.clear=t=>{const{color:e,depth:n,stencil:r,framebuffer:i=null}=t;if(i)i.clearOptions={color:e,depth:n,stencil:r};else{const o=this.queryVerdorInfo();if(o==="WebGL1"){const s=this.getGLContext();Di(r)?Di(n)||(s.clearDepth(n),s.clear(s.DEPTH_BUFFER_BIT)):(s.clearStencil(r),s.clear(s.STENCIL_BUFFER_BIT))}else if(o==="WebGL2"){const s=this.getGLContext();Di(r)?Di(n)||s.clearBufferfv(s.DEPTH,0,[n]):s.clearBufferiv(s.STENCIL,0,[r])}}},this.viewport=({width:t,height:e})=>{this.swapChain.configureSwapChain(t,e),this.createMainColorDepthRT(t,e),this.width=t,this.height=e},this.readPixels=t=>{const{framebuffer:e,x:n,y:r,width:i,height:o}=t,s=this.device.createReadback(),a=e.colorTexture,u=s.readTextureSync(a,n,this.viewportOrigin===wt.LOWER_LEFT?r:this.height-r,i,o,new Uint8Array(i*o*4));if(this.viewportOrigin!==wt.LOWER_LEFT)for(let l=0;l<u.length;l+=4){const f=u[l];u[l]=u[l+2],u[l+2]=f}return s.destroy(),u},this.readPixelsAsync=t=>Ts(this,null,function*(){const{framebuffer:e,x:n,y:r,width:i,height:o}=t,s=this.device.createReadback(),a=e.colorTexture,u=yield s.readTexture(a,n,this.viewportOrigin===wt.LOWER_LEFT?r:this.height-r,i,o,new Uint8Array(i*o*4));if(this.viewportOrigin!==wt.LOWER_LEFT)for(let l=0;l<u.length;l+=4){const f=u[l];u[l]=u[l+2],u[l+2]=f}return s.destroy(),u}),this.getViewportSize=()=>({width:this.width,height:this.height}),this.getContainer=()=>{var t;return(t=this.canvas)==null?void 0:t.parentElement},this.getCanvas=()=>this.canvas,this.getGLContext=()=>this.device.gl,this.destroy=()=>{var t;this.canvas=null,(t=this.uniformBuffers)==null||t.forEach(e=>{e.destroy()}),this.device.destroy(),this.renderCache.destroy()}}init(t,e){return Ts(this,null,function*(){const{enableWebGPU:n,shaderCompilerPath:r,antialias:i}=e;this.canvas=t;const s=yield(n?new AC({shaderCompilerPath:r}):new FR({targets:["webgl2","webgl1"],antialias:i,onContextLost(u){console.warn("context lost",u)},onContextCreationError(u){console.warn("context creation error",u)},onContextRestored(u){console.warn("context restored",u)}})).createSwapChain(t);s.configureSwapChain(t.width,t.height),this.device=s.getDevice(),this.swapChain=s,this.renderCache=new zC(this.device),this.currentFramebuffer=null,this.viewportOrigin=this.device.queryVendorInfo().viewportOrigin;const a=this.device.gl;this.extensionObject={OES_texture_float:!KC(a)&&this.device.OES_texture_float},this.createMainColorDepthRT(t.width,t.height)})}createMainColorDepthRT(t,e){this.mainColorRT&&this.mainColorRT.destroy(),this.mainDepthRT&&this.mainDepthRT.destroy(),this.mainColorRT=this.device.createRenderTargetFromTexture(this.device.createTexture({format:F.U8_RGBA_RT,width:t,height:e,usage:et.RENDER_TARGET})),this.mainDepthRT=this.device.createRenderTargetFromTexture(this.device.createTexture({format:F.D24_S8,width:t,height:e,usage:et.RENDER_TARGET}))}beginFrame(){this.device.beginFrame();const{currentFramebuffer:t,swapChain:e,mainColorRT:n,mainDepthRT:r}=this,i=t?t.colorRenderTarget:n,o=t?null:e.getOnscreenTexture(),s=t?t.depthRenderTarget:r,{color:a=[0,0,0,0],depth:u=1,stencil:l=0}=(t==null?void 0:t.clearOptions)||{},f=i?si(a[0]*255,a[1]*255,a[2]*255,a[3]):No,c=s?u:void 0,h=s?l:void 0,d=this.device.createRenderPass({colorAttachment:[i],colorResolveTo:[o],colorClearColor:[f],colorStore:[!0],depthStencilAttachment:s,depthClearValue:c,stencilClearValue:h});this.renderPass=d}endFrame(){this.device.submitPass(this.renderPass),this.device.endFrame()}getPointSizeRange(){const t=this.device.gl;return t.getParameter(t.ALIASED_POINT_SIZE_RANGE)}testExtension(t){return!!this.getGLContext().getExtension(t)}setState(){const t=this.getGLContext();t&&(t.disable(t.CULL_FACE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA))}setBaseState(){const t=this.getGLContext();t&&(t.disable(t.CULL_FACE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA))}setCustomLayerDefaults(){const t=this.getGLContext();t&&t.disable(t.CULL_FACE)}setDirty(t){this.isDirty=t}getDirty(){return this.isDirty}},Ss=["selectstart","selecting","selectend"],QC=class extends ot.EventEmitter{constructor(t,e={}){super(),this.isEnable=!1,this.onDragStart=n=>{n.target&&n.stopPropagation&&n.stopPropagation(),this.box.style.display="block",this.startEvent=this.endEvent=n,this.syncBoxBound(),this.emit("selectstart",this.getLngLatBox(),this.startEvent,this.endEvent)},this.onDragging=n=>{n.target&&n.stopPropagation&&n.stopPropagation(),this.endEvent=n,this.syncBoxBound(),this.emit("selecting",this.getLngLatBox(),this.startEvent,this.endEvent)},this.onDragEnd=n=>{n.target&&n.stopPropagation&&n.stopPropagation(),this.endEvent=n,this.box.style.display="none",this.emit("selectend",this.getLngLatBox(),this.startEvent,this.endEvent)},this.scene=t,this.options=e}get container(){return this.scene.getMapService().getMarkerContainer()}enable(){if(this.isEnable)return;const{className:t}=this.options;if(this.scene.setMapStatus({dragEnable:!1}),this.container.style.cursor="crosshair",!this.box){const e=oe.create("div",void 0,this.container);e.classList.add("l7-select-box"),t&&e.classList.add(t),e.style.display="none",this.box=e}this.scene.on("dragstart",this.onDragStart),this.scene.on("dragging",this.onDragging),this.scene.on("dragend",this.onDragEnd),this.isEnable=!0}disable(){this.isEnable&&(this.scene.setMapStatus({dragEnable:!0}),this.container.style.cursor="auto",this.scene.off("dragstart",this.onDragStart),this.scene.off("dragging",this.onDragging),this.scene.off("dragend",this.onDragEnd),this.isEnable=!1)}syncBoxBound(){const{x:t,y:e}=this.startEvent,{x:n,y:r}=this.endEvent,i=Math.min(t,n),o=Math.min(e,r),s=Math.abs(t-n),a=Math.abs(e-r);this.box.style.top=`${o}px`,this.box.style.left=`${i}px`,this.box.style.width=`${s}px`,this.box.style.height=`${a}px`}getLngLatBox(){const{lngLat:{lng:t,lat:e}}=this.startEvent,{lngLat:{lng:n,lat:r}}=this.endEvent;return f0([[t,e],[n,r]])}},JC=Object.defineProperty,ex=Object.defineProperties,tx=Object.getOwnPropertyDescriptors,qf=Object.getOwnPropertySymbols,nx=Object.prototype.hasOwnProperty,rx=Object.prototype.propertyIsEnumerable,Qf=(t,e,n)=>e in t?JC(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,ix=(t,e)=>{for(var n in e||(e={}))nx.call(e,n)&&Qf(t,n,e[n]);if(qf)for(var n of qf(e))rx.call(e,n)&&Qf(t,n,e[n]);return t},ox=(t,e)=>ex(t,tx(e)),Pr=(t,e,n)=>new Promise((r,i)=>{var o=u=>{try{a(n.next(u))}catch(l){i(l)}},s=u=>{try{a(n.throw(u))}catch(l){i(l)}},a=u=>u.done?r(u.value):Promise.resolve(u.value).then(o,s);a((n=n.apply(t,e)).next())}),Ex=class{constructor(t){const{id:e,map:n}=t,r=c1();this.container=r,n.setContainer(r,e),r.rendererService=new qC,this.sceneService=r.sceneService,this.mapService=r.mapService,this.iconService=r.iconService,this.fontService=r.fontService,this.controlService=r.controlService,this.layerService=r.layerService,this.debugService=r.debugService,this.debugService.setEnable(t.debug),this.markerService=r.markerService,this.interactionService=r.interactionService,this.popupService=r.popupService,this.boxSelect=new QC(this,{}),this.initComponent(e),this.sceneService.init(t),this.initControl()}get map(){return this.mapService.map}get loaded(){return this.sceneService.loaded}getServiceContainer(){return this.container}getSize(){return this.mapService.getSize()}getMinZoom(){return this.mapService.getMinZoom()}getMaxZoom(){return this.mapService.getMaxZoom()}getType(){return this.mapService.getType()}getMapContainer(){return this.mapService.getMapContainer()}getMapCanvasContainer(){return this.mapService.getMapCanvasContainer()}getMapService(){return this.mapService}getDebugService(){return this.debugService}exportPng(t){return Pr(this,null,function*(){return this.sceneService.exportPng(t)})}exportMap(t){return Pr(this,null,function*(){return this.sceneService.exportPng(t)})}registerRenderService(t){this.sceneService.loaded?new t(this).init():this.on("loaded",()=>{new t(this).init()})}setBgColor(t){this.mapService.setBgColor(t)}addLayer(t){this.loaded?this.preAddLayer(t):this.once("loaded",()=>{this.preAddLayer(t)})}preAddLayer(t){const e=Vr(this.container);if(t.setContainer(e),this.sceneService.addLayer(t),t.inited){this.initTileLayer(t);const n=this.initMask(t);this.addMask(n,t.id)}else t.on("inited",()=>{this.initTileLayer(t);const n=this.initMask(t);this.addMask(n,t.id)})}initMask(t){const{mask:e,maskfence:n,maskColor:r="#000",maskOpacity:i=0}=t.getLayerConfig();return!e||!n?void 0:new Ld().source(n).shape("fill").style({color:r,opacity:i})}addMask(t,e){if(!t)return;const n=this.getLayer(e);if(n){const r=Vr(this.container);t.setContainer(r),n.addMaskLayer(t),this.sceneService.addMask(t)}else console.warn("parent layer not find!")}getPickedLayer(){return this.layerService.pickedLayerId}getLayers(){return this.layerService.getLayers()}getLayer(t){return this.layerService.getLayer(t)}getLayerByName(t){return this.layerService.getLayerByName(t)}removeLayer(t,e){return Pr(this,null,function*(){yield this.layerService.remove(t,e)})}removeAllLayer(){return Pr(this,null,function*(){yield this.layerService.removeAllLayers()})}render(){this.sceneService.render()}setEnableRender(t){this.layerService.setEnableRender(t)}addIconFont(t,e){this.fontService.addIconFont(t,e)}addIconFonts(t){t.forEach(([e,n])=>{this.fontService.addIconFont(e,n)})}addFontFace(t,e){this.fontService.once("fontloaded",n=>{this.emit("fontloaded",n)}),this.fontService.addFontFace(t,e)}addImage(t,e){return Pr(this,null,function*(){yield this.iconService.addImage(t,e)})}hasImage(t){return this.iconService.hasImage(t)}removeImage(t){this.iconService.removeImage(t)}addIconFontGlyphs(t,e){this.fontService.addIconGlyphs(e)}addControl(t){this.controlService.addControl(t,this.container)}removeControl(t){this.controlService.removeControl(t)}getControlByName(t){return this.controlService.getControlByName(t)}addMarker(t){this.markerService.addMarker(t)}addMarkerLayer(t){this.markerService.addMarkerLayer(t)}removeMarkerLayer(t){this.markerService.removeMarkerLayer(t)}removeAllMarkers(){this.markerService.removeAllMarkers()}removeAllMakers(){console.warn("removeAllMakers 已废弃，请使用 removeAllMarkers"),this.markerService.removeAllMarkers()}addPopup(t){this.popupService.addPopup(t)}removePopup(t){this.popupService.removePopup(t)}on(t,e){var n;Ss.includes(t)?(n=this.boxSelect)==null||n.on(t,e):yi.includes(t)?this.sceneService.on(t,e):this.mapService.on(t,e)}once(t,e){var n;Ss.includes(t)?(n=this.boxSelect)==null||n.once(t,e):yi.includes(t)?this.sceneService.once(t,e):this.mapService.once(t,e)}emit(t,...e){yi.includes(t)?this.sceneService.emit(t,...e):this.mapService.emit(t,...e)}off(t,e){var n;Ss.includes(t)?(n=this.boxSelect)==null||n.off(t,e):yi.includes(t)?this.sceneService.off(t,e):this.mapService.off(t,e)}getZoom(){return this.mapService.getZoom()}getCenter(t){return this.mapService.getCenter(t)}setCenter(t,e){return this.mapService.setCenter(t,e)}getPitch(){return this.mapService.getPitch()}setPitch(t){return this.mapService.setPitch(t)}getRotation(){return this.mapService.getRotation()}getBounds(){return this.mapService.getBounds()}setRotation(t){this.mapService.setRotation(t)}zoomIn(){this.mapService.zoomIn()}zoomOut(){this.mapService.zoomOut()}panTo(t){this.mapService.panTo(t)}panBy(t,e){this.mapService.panBy(t,e)}getContainer(){return this.mapService.getContainer()}setZoom(t){this.mapService.setZoom(t)}fitBounds(t,e){const{fitBoundsOptions:n,animate:r}=this.sceneService.getSceneConfig();this.mapService.fitBounds(t,e||ox(ix({},n),{animate:r}))}setZoomAndCenter(t,e){this.mapService.setZoomAndCenter(t,e)}setMapStyle(t){this.mapService.setMapStyle(t)}setMapStatus(t){this.mapService.setMapStatus(t)}pixelToLngLat(t){return this.mapService.pixelToLngLat(t)}lngLatToPixel(t){return this.mapService.lngLatToPixel(t)}containerToLngLat(t){return this.mapService.containerToLngLat(t)}lngLatToContainer(t){return this.mapService.lngLatToContainer(t)}destroy(){this.sceneService.destroy()}registerPostProcessingPass(t,e){const n=new t;n.setName(e),this.container.postProcessingPass[e]=n}enableShaderPick(){this.layerService.enableShaderPick()}disableShaderPick(){this.layerService.disableShaderPick()}diasbleShaderPick(){console.warn("diasbleShaderPick 已废弃，请使用 disableShaderPick"),this.layerService.disableShaderPick()}enableBoxSelect(t=!0){this.boxSelect.enable(),t&&this.boxSelect.once("selectend",()=>{this.disableBoxSelect()})}disableBoxSelect(){this.boxSelect.disable()}static addProtocol(t,e){Li.REGISTERED_PROTOCOLS[t]=e}static removeProtocol(t){delete Li.REGISTERED_PROTOCOLS[t]}getProtocol(t){return Li.REGISTERED_PROTOCOLS[t]}startAnimate(){this.layerService.startAnimate()}stopAnimate(){this.layerService.stopAnimate()}getPointSizeRange(){return this.sceneService.getPointSizeRange()}initComponent(t){this.controlService.init({container:oe.getContainer(t)},this.container),this.markerService.init(this.container),this.popupService.init(this.container)}initControl(){const{logoVisible:t,logoPosition:e}=this.sceneService.getSceneConfig();t&&this.addControl(new qy({position:e}))}initTileLayer(t){t.getSource().isTile&&(t.tileLayer=new j2(t))}};export{mx as G,Sd as L,ux as M,ea as P,Ex as S,gx as a,Fd as b};
