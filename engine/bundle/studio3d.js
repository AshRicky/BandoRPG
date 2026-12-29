var RPG3D=(()=>{var nd=Object.defineProperty;var wv=Object.getOwnPropertyDescriptor;var Tv=Object.getOwnPropertyNames;var Ev=Object.prototype.hasOwnProperty;var Av=(s,e)=>{for(var t in e)nd(s,t,{get:e[t],enumerable:!0})},Rv=(s,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Tv(e))!Ev.call(s,n)&&n!==t&&nd(s,n,{get:()=>e[n],enumerable:!(i=wv(e,n))||i.enumerable});return s};var Cv=s=>Rv(nd({},"__esModule",{value:!0}),s);var pA={};Av(pA,{Lenis:()=>Wg,Relic:()=>Xf,ScrollTrigger:()=>dt,Stage:()=>qf,Studio:()=>id,gsap:()=>ih,play:()=>Zg,setSound:()=>Yg});function Cs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Km(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var ln={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},tl={duration:.5,overwrite:!1,delay:0},vd,Pi,Wt,Nn=1e8,Lt=1/Nn,ud=Math.PI*2,Pv=ud/4,Iv=0,Qm=Math.sqrt,Lv=Math.cos,Dv=Math.sin,vi=function(e){return typeof e=="string"},ii=function(e){return typeof e=="function"},Is=function(e){return typeof e=="number"},Zc=function(e){return typeof e>"u"},hs=function(e){return typeof e=="object"},an=function(e){return e!==!1},yd=function(){return typeof window<"u"},Oc=function(e){return ii(e)||vi(e)},jm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Oi=Array.isArray,Nv=/random\([^)]+\)/g,Uv=/,\s*/g,Vm=/(?:-?\.?\d|\.)+/gi,Md=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,$r=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,sd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Sd=/[+-]=-?[.\d]+/,Fv=/[^,'"\[\]\s]+/gi,Ov=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Yt,ls,fd,bd,_n={},Hc={},e0,t0=function(e){return(Hc=Lo(e,_n))&&Bi},$c=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},il=function(e,t){return!t&&console.warn(e)},i0=function(e,t){return e&&(_n[e]=t)&&Hc&&(Hc[e]=t)||_n},nl=function(){return 0},Bv={suppressEvents:!0,isStart:!0,kill:!1},Bc={suppressEvents:!0,kill:!1},kv={suppressEvents:!0},wd={},cr=[],dd={},n0,rn={},rd={},Wm=30,kc=[],Td="",Ed=function(e){var t=e[0],i,n;if(hs(t)||ii(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=kc.length;n--&&!kc[n].targetTest(t););i=kc[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new Pd(e[n],i)))||e.splice(n,1);return e},hr=function(e){return e._gsap||Ed(Un(e))[0]._gsap},Ad=function(e,t,i){return(i=e[t])&&ii(i)?e[t]():Zc(i)&&e.getAttribute&&e.getAttribute(t)||i},Zi=function(e,t){return(e=e.split(",")).forEach(t)||e},ni=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},Jr=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},zv=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Gc=function(){var e=cr.length,t=cr.slice(0),i,n;for(dd={},cr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Rd=function(e){return!!(e._initted||e._startAt||e.add)},s0=function(e,t,i,n){cr.length&&!Pi&&Gc(),e.render(t,i,n||!!(Pi&&t<0&&Rd(e))),cr.length&&!Pi&&Gc()},r0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Fv).length<2?t:vi(e)?e.trim():e},o0=function(e){return e},xn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Hv=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Lo=function(e,t){for(var i in t)e[i]=t[i];return e},Xm=function s(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=hs(t[i])?s(e[i]||(e[i]={}),t[i]):t[i]);return e},Vc=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},Qa=function(e){var t=e.parent||Yt,i=e.keyframes?Hv(Oi(e.keyframes)):xn;if(an(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},Gv=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},a0=function(e,t,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},Jc=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=t._prev,o=t._next;r?r._next=o:e[i]===t&&(e[i]=o),o?o._prev=r:e[n]===t&&(e[n]=r),t._next=t._prev=t.parent=null},ur=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},Vv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},pd=function(e,t,i,n){return e._startAt&&(Pi?e._startAt.revert(Bc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},Wv=function s(e){return!e||e._ts&&s(e.parent)},qm=function(e){return e._repeat?Do(e._tTime,e=e.duration()+e._rDelay)*e:0},Do=function(e,t){var i=Math.floor(e=qt(e/t));return e&&i===e?i-1:i},Wc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Kc=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Qc=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=qt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Kc(e),i._dirty||qr(i,e)),e},l0=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Wc(e.rawTime(),t),(!t._dur||al(0,t.totalDuration(),i)-t._tTime>Lt)&&t.render(i,!0)),qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Lt}},cs=function(e,t,i,n){return t.parent&&ur(t),t._start=qt((Is(i)?i:!i&&Xc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Yt?Dn(e,i,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),a0(e,t,"_first","_last",e._sort?"_start":0),Xc(t)||(e._recent=t),n||l0(e,t),e._ts<0&&Qc(e,e._tTime),e},c0=function(e,t){return(_n.ScrollTrigger||$c("scrollTrigger",t))&&_n.ScrollTrigger.create(t,e)},h0=function(e,t,i,n,r){if(Dd(e,t,r),!e._initted)return 1;if(!i&&e._pt&&!Pi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&n0!==on.frame)return cr.push(e),e._lazy=[r,n],1},Xv=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Xc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},qv=function(e,t,i,n){var r=e.ratio,o=t<0||!t&&(!e._start&&Xv(e)&&!(!e._initted&&Xc(e))||(e._ts<0||e._dp._ts<0)&&!Xc(e))?0:1,a=e._rDelay,l=0,c,h,u;if(a&&e._repeat&&(l=al(0,e._tDur,t),h=Do(l,a),e._yoyo&&h&1&&(o=1-o),h!==Do(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Pi||n||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&h0(e,t,n,i,l))return;for(u=e._zTime,e._zTime=t||(i?Lt:0),i||(i=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&pd(e,t,i,!0),e._onUpdate&&!i&&gn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&gn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ur(e,1),!i&&!Pi&&(gn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Yv=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},No=function(e,t,i,n){var r=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:qt(o*(r+1)+e._rDelay*r):o,a>0&&!n&&Qc(e,e._tTime=e._tDur*a),e.parent&&Kc(e),i||qr(e.parent,e),e},Ym=function(e){return e instanceof Fi?qr(e):No(e,e._dur)},Zv={_start:0,endTime:nl,totalDuration:nl},Dn=function s(e,t,i){var n=e.labels,r=e._recent||Zv,o=e.duration()>=Nn?r.endTime(!1):e._dur,a,l,c;return vi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Oi(i)?i[0]:i).totalDuration()),a>1?s(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},ja=function(e,t,i){var n=Is(t[1]),r=(n?2:1)+(e<2?0:1),o=t[r],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=an(l.vars.inherit)&&l.parent;o.immediateRender=an(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new oi(t[0],o,t[r+1])},fr=function(e,t){return e||e===0?t(e):t},al=function(e,t,i){return i<e?e:i>t?t:i},Ii=function(e,t){return!vi(e)||!(t=Ov.exec(e))?"":t[1]},$v=function(e,t,i){return fr(i,function(n){return al(e,t,n)})},md=[].slice,u0=function(e,t){return e&&hs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&hs(e[0]))&&!e.nodeType&&e!==ls},Jv=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var r;return vi(n)&&!t||u0(n,1)?(r=i).push.apply(r,Un(n)):i.push(n)})||i},Un=function(e,t,i){return Wt&&!t&&Wt.selector?Wt.selector(e):vi(e)&&!i&&(fd||!Uo())?md.call((t||bd).querySelectorAll(e),0):Oi(e)?Jv(e,i):u0(e)?md.call(e,0):e?[e]:[]},gd=function(e){return e=Un(e)[0]||il("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Un(t,i.querySelectorAll?i:i===e?il("Invalid scope")||bd.createElement("div"):e)}},f0=function(e){return e.sort(function(){return .5-Math.random()})},d0=function(e){if(ii(e))return e;var t=hs(e)?e:{each:e},i=Yr(t.ease),n=t.from||0,r=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,u=n;return vi(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(f,d,p){var g=(p||t).length,m=o[g],x,y,w,v,S,M,_,b,T;if(!m){if(T=t.grid==="auto"?0:(t.grid||[1,Nn])[1],!T){for(_=-Nn;_<(_=p[T++].getBoundingClientRect().left)&&T<g;);T<g&&T--}for(m=o[g]=[],x=l?Math.min(T,g)*h-.5:n%T,y=T===Nn?0:l?g*u/T-.5:n/T|0,_=0,b=Nn,M=0;M<g;M++)w=M%T-x,v=y-(M/T|0),m[M]=S=c?Math.abs(c==="y"?v:w):Qm(w*w+v*v),S>_&&(_=S),S<b&&(b=S);n==="random"&&f0(m),m.max=_-b,m.min=b,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(T>g?g-1:c?c==="y"?g/T:T:Math.max(T,g/T))||0)*(n==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Ii(t.amount||t.each)||0,i=i&&g<0?cy(i):i}return g=(m[f]-m.min)/m.max||0,qt(m.b+(i?i(g):g)*m.v)+m.u}},_d=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=qt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Is(i)?0:Ii(i))}},p0=function(e,t){var i=Oi(e),n,r;return!i&&hs(e)&&(n=i=e.radius||Nn,e.values?(e=Un(e.values),(r=!Is(e[0]))&&(n*=n)):e=_d(e.increment)),fr(t,i?ii(e)?function(o){return r=e(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Nn,h=0,u=e.length,f,d;u--;)r?(f=e[u].x-a,d=e[u].y-l,f=f*f+d*d):f=Math.abs(e[u]-a),f<c&&(c=f,h=u);return h=!n||c<=n?e[h]:o,r||h===o||Is(o)?h:h+Ii(o)}:_d(e))},m0=function(e,t,i,n){return fr(Oi(e)?!t:i===!0?!!(i=0):!n,function(){return Oi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},Kv=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(r,o){return o(r)},n)}},Qv=function(e,t){return function(i){return e(parseFloat(i))+(t||Ii(i))}},jv=function(e,t,i){return _0(e,t,0,1,i)},g0=function(e,t,i){return fr(i,function(n){return e[~~t(n)]})},ey=function s(e,t,i){var n=t-e;return Oi(e)?g0(e,s(0,e.length),t):fr(i,function(r){return(n+(r-e)%n)%n+e})},ty=function s(e,t,i){var n=t-e,r=n*2;return Oi(e)?g0(e,s(0,e.length-1),t):fr(i,function(o){return o=(r+(o-e)%r)%r||0,e+(o>n?r-o:o)})},Fo=function(e){return e.replace(Nv,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(Uv);return m0(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},_0=function(e,t,i,n,r){var o=t-e,a=n-i;return fr(r,function(l){return i+((l-e)/o*a||0)})},iy=function s(e,t,i,n){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=vi(e),a={},l,c,h,u,f;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(Oi(e)&&!Oi(t)){for(h=[],u=e.length,f=u-2,c=1;c<u;c++)h.push(s(e[c-1],e[c]));u--,r=function(p){p*=u;var g=Math.min(f,~~p);return h[g](p-g)},i=t}else n||(e=Lo(Oi(e)?[]:{},e));if(!h){for(l in t)Id.call(a,e,l,"get",t[l]);r=function(p){return Fd(p,a)||(o?e.p:e)}}}return fr(i,r)},Zm=function(e,t,i){var n=e.labels,r=Nn,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},gn=function(e,t,i){var n=e.vars,r=n[t],o=Wt,a=e._ctx,l,c,h;if(r)return l=n[t+"Params"],c=n.callbackScope||e,i&&cr.length&&Gc(),a&&(Wt=a),h=l?r.apply(c,l):r.call(c),Wt=o,h},Ja=function(e){return ur(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Pi),e.progress()<1&&gn(e,"onInterrupt"),e},Io,x0=[],v0=function(e){if(e)if(e=!e.name&&e.default||e,yd()||e.headless){var t=e.name,i=ii(e),n=t&&!i&&e.init?function(){this._props=[]}:e,r={init:nl,render:Fd,add:Id,kill:vy,modifier:xy,rawVars:0},o={targetTest:0,get:0,getSetter:jc,aliases:{},register:0};if(Uo(),e!==n){if(rn[t])return;xn(n,xn(Vc(e,r),o)),Lo(n.prototype,Lo(r,Vc(e,o))),rn[n.prop=t]=n,e.targetTest&&(kc.push(n),wd[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}i0(t,n),e.register&&e.register(Bi,n,$i)}else x0.push(e)},Ft=255,Ka={aqua:[0,Ft,Ft],lime:[0,Ft,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ft],navy:[0,0,128],white:[Ft,Ft,Ft],olive:[128,128,0],yellow:[Ft,Ft,0],orange:[Ft,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ft,0,0],pink:[Ft,192,203],cyan:[0,Ft,Ft],transparent:[Ft,Ft,Ft,0]},od=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ft+.5|0},y0=function(e,t,i){var n=e?Is(e)?[e>>16,e>>8&Ft,e&Ft]:0:Ka.black,r,o,a,l,c,h,u,f,d,p;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ka[e])n=Ka[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Ft,n&Ft,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Ft,e&Ft]}else if(e.substr(0,3)==="hsl"){if(n=p=e.match(Vm),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=od(l+1/3,r,o),n[1]=od(l,r,o),n[2]=od(l-1/3,r,o);else if(~e.indexOf("="))return n=e.match(Md),i&&n.length<4&&(n[3]=1),n}else n=e.match(Vm)||Ka.transparent;n=n.map(Number)}return t&&!p&&(r=n[0]/Ft,o=n[1]/Ft,a=n[2]/Ft,u=Math.max(r,o,a),f=Math.min(r,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===r?(o-a)/d+(o<a?6:0):u===o?(a-r)/d+2:(r-o)/d+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},M0=function(e){var t=[],i=[],n=-1;return e.split(Ps).forEach(function(r){var o=r.match($r)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},$m=function(e,t,i){var n="",r=(e+n).match(Ps),o=t?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return e;if(r=r.map(function(f){return(f=y0(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=M0(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(Ps,"1").split($r),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=e.split(Ps),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},Ps=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ka)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),ny=/hsl[a]?\(/,Cd=function(e){var t=e.join(" "),i;if(Ps.lastIndex=0,Ps.test(t))return i=ny.test(t),e[1]=$m(e[1],i),e[0]=$m(e[0],i,M0(e[1])),!0},sl,on=(function(){var s=Date.now,e=500,t=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,f,d,p=function g(m){var x=s()-n,y=m===!0,w,v,S,M;if((x>e||x<0)&&(i+=x-t),n+=x,S=n-i,w=S-o,(w>0||y)&&(M=++u.frame,f=S-u.time*1e3,u.time=S=S/1e3,o+=w+(w>=r?0:r-w),v=1),y||(l=c(g)),v)for(d=0;d<a.length;d++)a[d](S,f,M,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){e0&&(!fd&&yd()&&(ls=fd=window,bd=ls.document||{},_n.gsap=Bi,(ls.gsapVersions||(ls.gsapVersions=[])).push(Bi.version),t0(Hc||ls.GreenSockGlobals||!ls.gsap&&ls||{}),x0.forEach(v0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},sl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),sl=0,c=nl},lagSmoothing:function(m,x){e=m||1/0,t=Math.min(x||33,e)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,x,y){var w=x?function(v,S,M,_){m(v,S,M,_),u.remove(w)}:m;return u.remove(m),a[y?"unshift":"push"](w),Uo(),w},remove:function(m,x){~(x=a.indexOf(m))&&a.splice(x,1)&&d>=x&&d--},_listeners:a},u})(),Uo=function(){return!sl&&on.wake()},vt={},sy=/^[\d.\-M][\d.\-,\s]/,ry=/["']/g,oy=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(ry,"").trim():+c,n=l.substr(a+1).trim();return t},ay=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},ly=function(e){var t=(e+"").split("("),i=vt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[oy(t[1])]:ay(e).split(",").map(r0)):vt._CE&&sy.test(e)?vt._CE("",e):i},cy=function(e){return function(t){return 1-e(1-t)}},Yr=function(e,t){return e&&(ii(e)?e:vt[e]||ly(e))||t},Kr=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:i,easeInOut:n},o;return Zi(e,function(a){vt[a]=_n[a]=r,vt[o=a.toLowerCase()]=i;for(var l in r)vt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=vt[a+"."+l]=r[l]}),r},S0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ad=function s(e,t,i){var n=t>=1?t:1,r=(i||(e?.3:.45))/(t<1?t:1),o=r/ud*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*Dv((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:S0(a);return r=ud/r,l.config=function(c,h){return s(e,c,h)},l},ld=function s(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(r){return 1-i(1-r)}:S0(i);return n.config=function(r){return s(e,r)},n};Zi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Kr(s+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});vt.Linear.easeNone=vt.none=vt.Linear.easeIn;Kr("Elastic",ad("in"),ad("out"),ad());(function(s,e){var t=1/e,i=2*t,n=2.5*t,r=function(a){return a<t?s*a*a:a<i?s*Math.pow(a-1.5/e,2)+.75:a<n?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Kr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Kr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Kr("Circ",function(s){return-(Qm(1-s*s)-1)});Kr("Sine",function(s){return s===1?1:-Lv(s*Pv)+1});Kr("Back",ld("in"),ld("out"),ld());vt.SteppedEase=vt.steps=_n.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),r=t?1:0,o=1-Lt;return function(a){return((n*al(0,o,a)|0)+r)*i}}};tl.ease=vt["quad.out"];Zi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Td+=s+","+s+"Params,"});var Pd=function(e,t){this.id=Iv++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ad,this.set=t?t.getSetter:jc},rl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,No(this,+t.duration,1,1),this.data=t.data,Wt&&(this._ctx=Wt,Wt.data.push(this)),sl||on.wake()}var e=s.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,No(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(Uo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Qc(this,i),!r._dp||r.parent||l0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&cs(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Lt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),s0(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+qm(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+qm(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Do(this._tTime,r)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Wc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Lt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(al(-Math.abs(this._delay),a,r),n!==!1),Kc(this),Vv(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Uo(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Lt,o;if(r)for(this._tTime-=Lt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Lt){r=!1;break}o=o._next}this.totalTime(n,r)}return this},e.startTime=function(i){if(arguments.length){this._start=qt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&cs(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(an(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wc(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=kv);var n=Pi;return Pi=i,Rd(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Pi=n,this},e.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Ym(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Ym(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(Dn(this,i),an(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,an(n)),this._dur||(this._zTime=-Lt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Lt)},e.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=ii(i)?i:o0,l=function(){var h=n.then;n.then=null,r&&r(),ii(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Ja(this)},s})();xn(rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});var Fi=(function(s){Km(e,s);function e(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=an(i.sortChildren),Yt&&cs(i.parent||Yt,Cs(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&c0(Cs(r),i.scrollTrigger),r}var t=e.prototype;return t.to=function(n,r,o){return ja(0,arguments,this),this},t.from=function(n,r,o){return ja(1,arguments,this),this},t.fromTo=function(n,r,o,a){return ja(2,arguments,this),this},t.set=function(n,r,o){return r.duration=0,r.parent=this,Qa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new oi(n,r,Dn(this,o),1),this},t.call=function(n,r,o){return cs(this,oi.delayedCall(0,n,r),o)},t.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new oi(n,o,Dn(this,l)),this},t.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,Qa(o).immediateRender=an(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},t.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,Qa(a).immediateRender=an(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},t.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:qt(n),u=this._zTime<0!=n<0&&(this._initted||!c),f,d,p,g,m,x,y,w,v,S,M,_;if(this!==Yt&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,v=this._start,w=this._ts,x=!w,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,o);if(f=qt(h%m),h===l?(g=this._repeat,f=c):(S=qt(h/m),g=~~S,g&&g===S&&(f=c,g--),f>c&&(f=c)),S=Do(this._tTime,m),!a&&this._tTime&&S!==g&&this._tTime-S*m-this._dur<=0&&(S=g),M&&g&1&&(f=c-f,_=1),g!==S&&!this._lock){var b=M&&S&1,T=b===(M&&g&1);if(g<S&&(b=!b),a=b?0:h%c?c:h,this._lock=1,this.render(a||(_?0:qt(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&gn(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,S=g),a&&a!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,T&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Yv(this,qt(a),qt(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!S&&(gn(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(n,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!x){y=0,p&&(h+=this._zTime=-Lt);break}}d=p}else{d=this._last;for(var E=n<0?n:f;d;){if(p=d._prev,(d._act||E<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(n,r,o);if(d.render(d._ts>0?(E-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(E-d._start)*d._ts,r,o||Pi&&Rd(d)),f!==this._time||!this._ts&&!x){y=0,p&&(h+=this._zTime=E?-Lt:Lt);break}}d=p}}if(y&&!r&&(this.pause(),y.render(f>=a?0:-Lt)._zTime=f>=a?1:-1,this._ts))return this._start=v,Kc(this),this.render(n,r,o);this._onUpdate&&!r&&gn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ur(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(gn(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,r){var o=this;if(Is(r)||(r=Dn(this,r,n)),!(n instanceof rl)){if(Oi(n))return n.forEach(function(a){return o.add(a,r)}),this;if(vi(n))return this.addLabel(n,r);if(ii(n))n=oi.delayedCall(0,n);else return this}return this!==n?cs(this,n,r):this},t.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Nn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof oi?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},t.remove=function(n){return vi(n)?this.removeLabel(n):ii(n)?this.killTweensOf(n):(n.parent===this&&Jc(this,n),n===this._recent&&(this._recent=this._last),qr(this))},t.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(on.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},t.addLabel=function(n,r){return this.labels[n]=Dn(this,r),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,r,o){var a=oi.delayedCall(0,r||nl,o);return a.data="isPause",this._hasPause=1,cs(this,a,Dn(this,n))},t.removePause=function(n){var r=this._first;for(n=Dn(this,n);r;)r._start===n&&r.data==="isPause"&&ur(r),r=r._next},t.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)lr!==a[l]&&a[l].kill(n,r);return this},t.getTweensOf=function(n,r){for(var o=[],a=Un(n),l=this._first,c=Is(r),h;l;)l instanceof oi?zv(l._targets,a)&&(c?(!lr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(n,r){r=r||{};var o=this,a=Dn(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,p=oi.to(o,xn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&No(p,m,0,1).render(p._time,!0,!0),d=1}h&&h.apply(p,u||[])}},r));return f?p.render(0):p},t.tweenFromTo=function(n,r,o){return this.tweenTo(r,xn({startAt:{time:Dn(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Zm(this,Dn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Zm(this,Dn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=qt(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return qr(this)},t.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),qr(this)},t.totalDuration=function(n){var r=0,o=this,a=o._last,l=Nn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cs(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=qt(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;No(o,o===Yt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if(Yt._ts&&(s0(Yt,Wc(n,Yt)),n0=on.frame),on.frame>=Wm){Wm+=ln.autoSleep||120;var r=Yt._first;if((!r||!r._ts)&&ln.autoSleep&&on._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||on.sleep()}}},e})(rl);xn(Fi.prototype,{_lock:0,_hasPause:0,_forcing:0});var hy=function(e,t,i,n,r,o,a){var l=new $i(this._pt,e,t,0,1,Ud,null,r),c=0,h=0,u,f,d,p,g,m,x,y;for(l.b=i,l.e=n,i+="",n+="",(x=~n.indexOf("random("))&&(n=Fo(n)),o&&(y=[i,n],o(y,e,t),i=y[0],n=y[1]),f=i.match(sd)||[];u=sd.exec(n);)p=u[0],g=n.substring(c,u.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Jr(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=sd.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Sd.test(n)||x)&&(l.e=0),this._pt=l,l},Id=function(e,t,i,n,r,o,a,l,c,h){ii(n)&&(n=n(r||0,e,o));var u=e[t],f=i!=="get"?i:ii(u)?c?e[t.indexOf("set")||!ii(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():u,d=ii(u)?c?my:w0:Nd,p;if(vi(n)&&(~n.indexOf("random(")&&(n=Fo(n)),n.charAt(1)==="="&&(p=Jr(f,n)+(Ii(f)||0),(p||p===0)&&(n=p))),!h||f!==n||xd)return!isNaN(f*n)&&n!==""?(p=new $i(this._pt,e,t,+f||0,n-(f||0),typeof u=="boolean"?_y:T0,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!u&&!(t in e)&&$c(t,n),hy.call(this,e,t,f,n,d,l||ln.stringFilter,c))},uy=function(e,t,i,n,r){if(ii(e)&&(e=el(e,r,t,i,n)),!hs(e)||e.style&&e.nodeType||Oi(e)||jm(e))return vi(e)?el(e,r,t,i,n):e;var o={},a;for(a in e)o[a]=el(e[a],r,t,i,n);return o},Ld=function(e,t,i,n,r,o){var a,l,c,h;if(rn[e]&&(a=new rn[e]).init(r,a.rawVars?t[e]:uy(t[e],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new $i(i._pt,r,e,0,1,a.render,a,0,a.priority),i!==Io))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},lr,xd,Dd=function s(e,t,i){var n=e.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,f=n.keyframes,d=n.autoRevert,p=e._dur,g=e._startAt,m=e._targets,x=e.parent,y=x&&x.data==="nested"?x.vars.targets:m,w=e._overwrite==="auto"&&!vd,v=e.timeline,S=n.easeReverse||u,M,_,b,T,E,F,U,D,$,Q,ne,J,te;if(v&&(!f||!r)&&(r="none"),e._ease=Yr(r,tl.ease),e._rEase=S&&(Yr(S)||e._ease),e._from=!v&&!!n.runBackwards,e._from&&(e.ratio=1),!v||f&&!n.stagger){if(D=m[0]?hr(m[0]).harness:0,J=D&&n[D.prop],M=Vc(n,wd),g&&(g._zTime<0&&g.progress(1),t<0&&h&&a&&!d?g.render(-1,!0):g.revert(h&&p?Bc:Bv),g._lazy=0),o){if(ur(e._startAt=oi.set(m,xn({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!g&&an(l),startAt:null,delay:0,onUpdate:c&&function(){return gn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pi||!a&&!d)&&e._startAt.revert(Bc),a&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&p&&!g){if(t&&(a=!1),b=xn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&an(l),immediateRender:a,stagger:0,parent:x},M),J&&(b[D.prop]=J),ur(e._startAt=oi.set(m,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pi?e._startAt.revert(Bc):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&an(l)||l&&!p,_=0;_<m.length;_++){if(E=m[_],U=E._gsap||Ed(m)[_]._gsap,e._ptLookup[_]=Q={},dd[U.id]&&cr.length&&Gc(),ne=y===m?_:y.indexOf(E),D&&($=new D).init(E,J||M,e,ne,y)!==!1&&(e._pt=T=new $i(e._pt,E,$.name,0,1,$.render,$,0,$.priority),$._props.forEach(function(G){Q[G]=T}),$.priority&&(F=1)),!D||J)for(b in M)rn[b]&&($=Ld(b,M,e,ne,E,y))?$.priority&&(F=1):Q[b]=T=Id.call(e,E,b,"get",M[b],ne,y,0,n.stringFilter);e._op&&e._op[_]&&e.kill(E,e._op[_]),w&&e._pt&&(lr=e,Yt.killTweensOf(E,Q,e.globalTime(t)),te=!e.parent,lr=0),e._pt&&l&&(dd[U.id]=1)}F&&Od(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!te,f&&t<=0&&v.render(Nn,!0,!0)},fy=function(e,t,i,n,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,u,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(h=f[d][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return xd=1,e.vars[t]="+=0",Dd(e,a),xd=0,l?il(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=ni(i)+Ii(u.e)),u.b&&(u.b=h.s+Ii(u.b))},dy=function(e,t){var i=e[0]?hr(e[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return t;r=Lo({},t);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},py=function(e,t,i,n){var r=t.ease||n||"power1.inOut",o,a;if(Oi(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},el=function(e,t,i,n,r){return ii(e)?e.call(t,i,n,r):vi(e)&&~e.indexOf("random(")?Fo(e):e},qc=Td+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",b0={};Zi(qc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return b0[s]=1});qc=qc.split(",");var oi=(function(s){Km(e,s);function e(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:Qa(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,x=n.parent||Yt,y=(Oi(i)||jm(i)?Is(i[0]):"length"in n)?[i]:Un(i),w,v,S,M,_,b,T,E;if(a._targets=y.length?Ed(y):il("GSAP target "+i+" not found. https://gsap.com",!ln.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||f||Oc(c)||Oc(h)){n=a.vars;var F=n.easeReverse||n.yoyoEase;if(w=a.timeline=new Fi({data:"nested",defaults:g||{},targets:x&&x.data==="nested"?x.vars.targets:y}),w.kill(),w.parent=w._dp=Cs(a),w._start=0,f||Oc(c)||Oc(h)){if(M=y.length,T=f&&d0(f),hs(f))for(_ in f)~qc.indexOf(_)&&(E||(E={}),E[_]=f[_]);for(v=0;v<M;v++)S=Vc(n,b0),S.stagger=0,F&&(S.easeReverse=F),E&&Lo(S,E),b=y[v],S.duration=+el(c,Cs(a),v,b,y),S.delay=(+el(h,Cs(a),v,b,y)||0)-a._delay,!f&&M===1&&S.delay&&(a._delay=h=S.delay,a._start+=h,S.delay=0),w.to(b,S,T?T(v,b,y):0),w._ease=vt.none;w.duration()?c=h=0:a.timeline=0}else if(p){Qa(xn(w.vars.defaults,{ease:"none"})),w._ease=Yr(p.ease||n.ease||"none");var U=0,D,$,Q;if(Oi(p))p.forEach(function(ne){return w.to(y,ne,">")}),w.duration();else{S={};for(_ in p)_==="ease"||_==="easeEach"||py(_,p[_],S,p.easeEach);for(_ in S)for(D=S[_].sort(function(ne,J){return ne.t-J.t}),U=0,v=0;v<D.length;v++)$=D[v],Q={ease:$.e,duration:($.t-(v?D[v-1].t:0))/100*c},Q[_]=$.v,w.to(y,Q,U),U+=Q.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return d===!0&&!vd&&(lr=Cs(a),Yt.killTweensOf(y),lr=0),cs(x,Cs(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!p&&a._start===qt(x._time)&&an(u)&&Wv(Cs(a))&&x.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-h)||0)),m&&c0(Cs(a),m),a}var t=e.prototype;return t.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-Lt&&!h?l:n<Lt?0:n,f,d,p,g,m,x,y,w;if(!c)qv(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,w=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,r,o);if(f=qt(u%g),u===l?(p=this._repeat,f=c):(m=qt(u/g),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),x=this._yoyo&&p&1,x&&(f=c-f),m=Do(this._tTime,g),f===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(qt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(h0(this,h?n:f,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var S=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(v?-1:1)/S:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(gn(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;w&&w.render(n<0?n:w._dur*w._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&pd(this,n,r,o),gn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&gn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&pd(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&ur(this,1),!r&&!(h&&!a)&&(u||a||x)&&(gn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},t.resetTo=function(n,r,o,a,l){sl||on.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Dd(this,c),h=this._ease(c/this._dur),fy(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(Qc(this,0),this.parent||a0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Pi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,lr&&lr.vars.overwrite!==!0)._first||Ja(this),this.parent&&o!==this.timeline.totalDuration()&&No(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Un(n):a,c=this._ptLookup,h=this._pt,u,f,d,p,g,m,x;if((!r||r==="all")&&Gv(a,l))return r==="all"&&(this._pt=0),Ja(this);for(u=this._op=this._op||[],r!=="all"&&(vi(r)&&(g={},Zi(r,function(y){return g[y]=1}),r=g),r=dy(a,r)),x=a.length;x--;)if(~l.indexOf(a[x])){f=c[x],r==="all"?(u[x]=r,p=f,d={}):(d=u[x]=u[x]||{},p=r);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Jc(this,m,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&h&&Ja(this),this},e.to=function(n,r){return new e(n,r,arguments[2])},e.from=function(n,r){return ja(1,arguments)},e.delayedCall=function(n,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,r,o){return ja(2,arguments)},e.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(n,r)},e.killTweensOf=function(n,r,o){return Yt.killTweensOf(n,r,o)},e})(rl);xn(oi.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Zi("staggerTo,staggerFrom,staggerFromTo",function(s){oi[s]=function(){var e=new Fi,t=md.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Nd=function(e,t,i){return e[t]=i},w0=function(e,t,i){return e[t](i)},my=function(e,t,i,n){return e[t](n.fp,i)},gy=function(e,t,i){return e.setAttribute(t,i)},jc=function(e,t){return ii(e[t])?w0:Zc(e[t])&&e.setAttribute?gy:Nd},T0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_y=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ud=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},Fd=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},xy=function(e,t,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(e,t,i),r=o},vy=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Jc(this,t,"_pt"):t.dep||(i=1),t=n;return!i},yy=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Od=function(e){for(var t=e._pt,i,n,r,o;t;){for(i=t._next,n=r;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:r=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=r},$i=(function(){function s(t,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||T0,this.d=l||this,this.set=c||Nd,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=yy,this.m=i,this.mt=r,this.tween=n},s})();Zi(Td+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return wd[s]=1});_n.TweenMax=_n.TweenLite=oi;_n.TimelineLite=_n.TimelineMax=Fi;Yt=new Fi({sortChildren:!1,defaults:tl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ln.stringFilter=Cd;var Zr=[],zc={},My=[],Jm=0,Sy=0,cd=function(e){return(zc[e]||My).map(function(t){return t()})},ol=function(){var e=Date.now(),t=[];e-Jm>2&&(cd("matchMediaInit"),Zr.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=ls.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),cd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Jm=e,cd("matchMedia"))},E0=(function(){function s(t,i){this.selector=i&&gd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Sy++,t&&this.add(t)}var e=s.prototype;return e.add=function(i,n,r){ii(i)&&(r=n,n=i,i=ii);var o=this,a=function(){var c=Wt,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=gd(r)),Wt=o,u=n.apply(o,arguments),ii(u)&&o._r.push(u),Wt=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===ii?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Wt;Wt=null,i(this),Wt=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof oi&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Fi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof oi)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Zr.length;o--;)Zr[o].id===this.id&&Zr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ol):a.removeEventListener("change",ol)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},s})(),by=(function(){function s(t){this.contexts=[],this.scope=t,Wt&&Wt.data.push(this)}var e=s.prototype;return e.add=function(i,n,r){hs(i)||(i={matches:i});var o=new E0(0,r||this.scope),a=o.conditions={},l,c,h;Wt&&!o.selector&&(o.selector=Wt.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=ls.matchMedia(i[c]),l&&(Zr.indexOf(o)<0&&Zr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(ol):l.addEventListener("change",ol),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Yc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return v0(n)})},timeline:function(e){return new Fi(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,i,n){vi(e)&&(e=Un(e)[0]);var r=hr(e||{}).get,o=i?o0:r0;return i==="native"&&(i=""),e&&(t?o((rn[t]&&rn[t].get||r)(e,t,i,n)):function(a,l,c){return o((rn[a]&&rn[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Un(e),e.length>1){var n=e.map(function(h){return Bi.quickSetter(h,t,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}e=e[0]||{};var o=rn[t],a=hr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var u=new o;Io._pt=0,u.init(e,i?h+i:h,Io,0,[e]),u.render(1,u),Io._pt&&Fd(1,Io)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,r=Bi.to(e,xn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(t,l,c,h)};return o.tween=r,o},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yr(e.ease,tl.ease)),Xm(tl,e||{})},config:function(e){return Xm(ln,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,r=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!rn[a]&&!_n[a]&&il(t+" effect requires "+a+" plugin.")}),rd[t]=function(a,l,c){return i(Un(a),xn(l||{},r),c)},o&&(Fi.prototype[t]=function(a,l,c){return this.add(rd[t](a,hs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){vt[e]=Yr(t)},parseEase:function(e,t){return arguments.length?Yr(e,t):vt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Fi(e),n,r;for(i.smoothChildTiming=an(e.smoothChildTiming),Yt.remove(i),i._dp=0,i._time=i._tTime=Yt._time,n=Yt._first;n;)r=n._next,(t||!(!n._dur&&n instanceof oi&&n.vars.onComplete===n._targets[0]))&&cs(i,n,n._start-n._delay),n=r;return cs(Yt,i,0),i},context:function(e,t){return e?new E0(e,t):Wt},matchMedia:function(e){return new by(e)},matchMediaRefresh:function(){return Zr.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||ol()},addEventListener:function(e,t){var i=zc[e]||(zc[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=zc[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:ey,wrapYoyo:ty,distribute:d0,random:m0,snap:p0,normalize:jv,getUnit:Ii,clamp:$v,splitColor:y0,toArray:Un,selector:gd,mapRange:_0,pipe:Kv,unitize:Qv,interpolate:iy,shuffle:f0},install:t0,effects:rd,ticker:on,updateRoot:Fi.updateRoot,plugins:rn,globalTimeline:Yt,core:{PropTween:$i,globals:i0,Tween:oi,Timeline:Fi,Animation:rl,getCache:hr,_removeLinkedListItem:Jc,reverting:function(){return Pi},context:function(e){return e&&Wt&&(Wt.data.push(e),e._ctx=Wt),Wt},suppressOverwrites:function(e){return vd=e}}};Zi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Yc[s]=oi[s]});on.add(Fi.updateRoot);Io=Yc.to({},{duration:0});var wy=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Ty=function(e,t){var i=e._targets,n,r,o;for(n in t)for(r=i.length;r--;)o=e._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=wy(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[r],n))},hd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(vi(r)&&(l={},Zi(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Ty(a,r)}}}},Bi=Yc.registerPlugin({name:"attr",init:function(e,t,i,n,r){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Pi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},hd("roundProps",_d),hd("modifiers"),hd("snap",p0))||Yc;oi.version=Fi.version=Bi.version="3.15.1";e0=1;yd()&&Uo();var Ey=vt.Power0,Ay=vt.Power1,Ry=vt.Power2,Cy=vt.Power3,Py=vt.Power4,Iy=vt.Linear,Ly=vt.Quad,Dy=vt.Cubic,Ny=vt.Quart,Uy=vt.Quint,Fy=vt.Strong,Oy=vt.Elastic,By=vt.Back,ky=vt.SteppedEase,zy=vt.Bounce,Hy=vt.Sine,Gy=vt.Expo,Vy=vt.Circ;var A0,dr,Bo,Vd,to,Wy,R0,Wd,Xy=function(){return typeof window<"u"},Ds={},eo=180/Math.PI,ko=Math.PI/180,Oo=Math.atan2,C0=1e8,Xd=/([A-Z])/g,qy=/(left|right|width|margin|padding|x)/i,Yy=/[\s,\(]\S/,us={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},kd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Zy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},$y=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Jy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ky=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},O0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},B0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Qy=function(e,t,i){return e.style[t]=i},jy=function(e,t,i){return e.style.setProperty(t,i)},eM=function(e,t,i){return e._gsap[t]=i},tM=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},iM=function(e,t,i,n,r){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},nM=function(e,t,i,n,r){var o=e._gsap;o[t]=i,o.renderTransform(r,o)},Zt="transform",cn=Zt+"Origin",sM=function s(e,t){var i=this,n=this.target,r=n.style,o=n._gsap;if(e in Ds&&r){if(this.tfm=this.tfm||{},e!=="transform")e=us[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Ls(n,a)}):this.tfm[e]=o.x?o[e]:Ls(n,e),e===cn&&(this.tfm.zOrigin=o.zOrigin);else return us.transform.split(",").forEach(function(a){return s.call(i,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(cn,t,"")),e=Zt}(r||t)&&this.props.push(e,t,r[e])},k0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},rM=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?i[e[r]]=e[r+2]:i.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Xd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Wd(),(!r||!r.isStart)&&!i[Zt]&&(k0(i),n.zOrigin&&i[cn]&&(i[cn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},z0=function(e,t){var i={target:e,props:[],revert:rM,save:sM};return e._gsap||Bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},H0,zd=function(e,t){var i=dr.createElementNS?dr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):dr.createElement(e);return i&&i.style?i:dr.createElement(e)},vn=function s(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(Xd,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&s(e,zo(t)||t,1)||""},P0="O,Moz,ms,Ms,Webkit".split(","),zo=function(e,t,i){var n=t||to,r=n.style,o=5;if(e in r&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(P0[o]+e in r););return o<0?null:(o===3?"ms":o>=0?P0[o]:"")+e},Hd=function(){Xy()&&window.document&&(A0=window,dr=A0.document,Bo=dr.documentElement,to=zd("div")||{style:{}},Wy=zd("div"),Zt=zo(Zt),cn=Zt+"Origin",to.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",H0=!!zo("perspective"),Wd=Bi.core.reverting,Vd=1)},I0=function(e){var t=e.ownerSVGElement,i=zd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Bo.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Bo.removeChild(i),r},L0=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},G0=function(e){var t,i;try{t=e.getBBox()}catch{t=I0(e),i=1}return t&&(t.width||t.height)||i||(t=I0(e)),t&&!t.width&&!t.x&&!t.y?{x:+L0(e,["x","cx","x1"])||0,y:+L0(e,["y","cy","y1"])||0,width:0,height:0}:t},V0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&G0(e))},mr=function(e,t){if(t){var i=e.style,n;t in Ds&&t!==cn&&(t=Zt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(Xd,"-$1").toLowerCase())):i.removeAttribute(t)}},pr=function(e,t,i,n,r,o){var a=new $i(e._pt,t,i,0,1,o?B0:O0);return e._pt=a,a.b=n,a.e=r,e._props.push(i),a},D0={deg:1,rad:1,turn:1},oM={grid:1,flex:1},gr=function s(e,t,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=to.style,l=qy.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=n==="px",d=n==="%",p,g,m,x;if(n===o||!r||D0[n]||D0[o])return r;if(o!=="px"&&!f&&(r=s(e,t,i,"px")),x=e.getCTM&&V0(e),(d||o==="%")&&(Ds[t]||~t.indexOf("adius")))return p=x?e.getBBox()[l?"width":"height"]:e[h],ni(d?r/p*u:r/100*p);if(a[l?"width":"height"]=u+(f?o:n),g=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===dr||!g.appendChild)&&(g=dr.body),m=g._gsap,m&&d&&m.width&&l&&m.time===on.time&&!m.uncache)return ni(r/m.width*u);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=u+n,p=e[h],y?e.style[t]=y:mr(e,t)}else(d||o==="%")&&!oM[vn(g,"display")]&&(a.position=vn(e,"position")),g===e&&(a.position="static"),g.appendChild(to),p=to[h],g.removeChild(to),a.position="absolute";return l&&d&&(m=hr(g),m.time=on.time,m.width=g[h]),ni(f?p*r/u:p&&r?u/p*r:0)},Ls=function(e,t,i,n){var r;return Vd||Hd(),t in us&&t!=="transform"&&(t=us[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ds[t]&&t!=="transform"?(r=hl(e,n),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:th(vn(e,cn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=eh[t]&&eh[t](e,t,i)||vn(e,t)||Ad(e,t)||(t==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?gr(e,t,r,i)+i:r},aM=function(e,t,i,n){if(!i||i==="none"){var r=zo(t,e,1),o=r&&vn(e,r,1);o&&o!==i?(t=r,i=o):t==="borderColor"&&(i=vn(e,"borderTopColor"))}var a=new $i(this._pt,e.style,t,0,1,Ud),l=0,c=0,h,u,f,d,p,g,m,x,y,w,v,S;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=vn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=e.style[t],e.style[t]=n,n=vn(e,t)||n,g?e.style[t]=g:mr(e,t)),h=[i,n],Cd(h),i=h[0],n=h[1],f=i.match($r)||[],S=n.match($r)||[],S.length){for(;u=$r.exec(n);)m=u[0],y=n.substring(l,u.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=f[c++]||"")&&(d=parseFloat(g)||0,v=g.substr((d+"").length),m.charAt(1)==="="&&(m=Jr(d,m)+v),x=parseFloat(m),w=m.substr((x+"").length),l=$r.lastIndex-w.length,w||(w=w||ln.units[t]||v,l===n.length&&(n+=w,a.e+=w)),v!==w&&(d=gr(e,t,g,w)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:x-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?B0:O0;return Sd.test(n)&&(a.e=0),this._pt=a,a},N0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},lM=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=N0[i]||i,t[1]=N0[n]||n,t.join(" ")},cM=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,r=t.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ds[a]&&(l=1,a=a==="transformOrigin"?cn:Zt),mr(i,a);l&&(mr(i,Zt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",hl(i,1),o.uncache=1,k0(n)))}},eh={clearProps:function(e,t,i,n,r){if(r.data!=="isFromStart"){var o=e._pt=new $i(e._pt,t,i,0,0,cM);return o.u=n,o.pr=-10,o.tween=r,e._props.push(i),1}}},cl=[1,0,0,1,0,0],W0={},X0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},U0=function(e){var t=vn(e,Zt);return X0(t)?cl:t.substr(7).match(Md).map(ni)},qd=function(e,t){var i=e._gsap||hr(e),n=e.style,r=U0(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?cl:r):(r===cl&&!e.offsetParent&&e!==Bo&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Bo.appendChild(e)),r=U0(e),l?n.display=l:mr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Bo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Gd=function(e,t,i,n,r,o){var a=e._gsap,l=r||qd(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],p=l[1],g=l[2],m=l[3],x=l[4],y=l[5],w=t.split(" "),v=parseFloat(w[0])||0,S=parseFloat(w[1])||0,M,_,b,T;i?l!==cl&&(_=d*m-p*g)&&(b=v*(m/_)+S*(-g/_)+(g*y-m*x)/_,T=v*(-p/_)+S*(d/_)-(d*y-p*x)/_,v=b,S=T):(M=G0(e),v=M.x+(~w[0].indexOf("%")?v/100*M.width:v),S=M.y+(~(w[1]||w[0]).indexOf("%")?S/100*M.height:S)),n||n!==!1&&a.smooth?(x=v-c,y=S-h,a.xOffset=u+(x*d+y*g)-x,a.yOffset=f+(x*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=S,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[cn]="0px 0px",o&&(pr(o,a,"xOrigin",c,v),pr(o,a,"yOrigin",h,S),pr(o,a,"xOffset",u,a.xOffset),pr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+S)},hl=function(e,t){var i=e._gsap||new Pd(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=vn(e,cn)||"0",h,u,f,d,p,g,m,x,y,w,v,S,M,_,b,T,E,F,U,D,$,Q,ne,J,te,G,L,pe,we,Ve,le,Me;return h=u=f=g=m=x=y=w=v=0,d=p=1,i.svg=!!(e.getCTM&&V0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Zt]!=="none"?l[Zt]:"")),n.scale=n.rotate=n.translate="none"),_=qd(e,i.svg),i.svg&&(i.uncache?(te=e.getBBox(),c=i.xOrigin-te.x+"px "+(i.yOrigin-te.y)+"px",J=""):J=!t&&e.getAttribute("data-svg-origin"),Gd(e,J||c,!!J||i.originIsAbsolute,i.smooth!==!1,_)),S=i.xOrigin||0,M=i.yOrigin||0,_!==cl&&(F=_[0],U=_[1],D=_[2],$=_[3],h=Q=_[4],u=ne=_[5],_.length===6?(d=Math.sqrt(F*F+U*U),p=Math.sqrt($*$+D*D),g=F||U?Oo(U,F)*eo:0,y=D||$?Oo(D,$)*eo+g:0,y&&(p*=Math.abs(Math.cos(y*ko))),i.svg&&(h-=S-(S*F+M*D),u-=M-(S*U+M*$))):(Me=_[6],Ve=_[7],L=_[8],pe=_[9],we=_[10],le=_[11],h=_[12],u=_[13],f=_[14],b=Oo(Me,we),m=b*eo,b&&(T=Math.cos(-b),E=Math.sin(-b),J=Q*T+L*E,te=ne*T+pe*E,G=Me*T+we*E,L=Q*-E+L*T,pe=ne*-E+pe*T,we=Me*-E+we*T,le=Ve*-E+le*T,Q=J,ne=te,Me=G),b=Oo(-D,we),x=b*eo,b&&(T=Math.cos(-b),E=Math.sin(-b),J=F*T-L*E,te=U*T-pe*E,G=D*T-we*E,le=$*E+le*T,F=J,U=te,D=G),b=Oo(U,F),g=b*eo,b&&(T=Math.cos(b),E=Math.sin(b),J=F*T+U*E,te=Q*T+ne*E,U=U*T-F*E,ne=ne*T-Q*E,F=J,Q=te),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,x=180-x),d=ni(Math.sqrt(F*F+U*U+D*D)),p=ni(Math.sqrt(ne*ne+Me*Me)),b=Oo(Q,ne),y=Math.abs(b)>2e-4?b*eo:0,v=le?1/(le<0?-le:le):0),i.svg&&(J=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!X0(vn(e,Zt)),J&&e.setAttribute("transform",J))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(d*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=ni(d),i.scaleY=ni(p),i.rotation=ni(g)+a,i.rotationX=ni(m)+a,i.rotationY=ni(x)+a,i.skewX=y+a,i.skewY=w+a,i.transformPerspective=v+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[cn]=th(c)),i.xOffset=i.yOffset=0,i.force3D=ln.force3D,i.renderTransform=i.svg?uM:H0?q0:hM,i.uncache=0,i},th=function(e){return(e=e.split(" "))[0]+" "+e[1]},Bd=function(e,t,i){var n=Ii(t);return ni(parseFloat(t)+parseFloat(gr(e,"x",i+"px",n)))+n},hM=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,q0(e,t)},Qr="0deg",ll="0px",jr=") ",q0=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,f=i.skewX,d=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,x=i.force3D,y=i.target,w=i.zOrigin,v="",S=x==="auto"&&e&&e!==1||x===!0;if(w&&(u!==Qr||h!==Qr)){var M=parseFloat(h)*ko,_=Math.sin(M),b=Math.cos(M),T;M=parseFloat(u)*ko,T=Math.cos(M),o=Bd(y,o,_*T*-w),a=Bd(y,a,-Math.sin(M)*-w),l=Bd(y,l,b*T*-w+w)}m!==ll&&(v+="perspective("+m+jr),(n||r)&&(v+="translate("+n+"%, "+r+"%) "),(S||o!==ll||a!==ll||l!==ll)&&(v+=l!==ll||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+jr),c!==Qr&&(v+="rotate("+c+jr),h!==Qr&&(v+="rotateY("+h+jr),u!==Qr&&(v+="rotateX("+u+jr),(f!==Qr||d!==Qr)&&(v+="skew("+f+", "+d+jr),(p!==1||g!==1)&&(v+="scale("+p+", "+g+jr),y.style[Zt]=v||"translate(0, 0)"},uM=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,f=i.scaleY,d=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,x=i.yOffset,y=i.forceCSS,w=parseFloat(o),v=parseFloat(a),S,M,_,b,T;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ko,c*=ko,S=Math.cos(l)*u,M=Math.sin(l)*u,_=Math.sin(l-c)*-f,b=Math.cos(l-c)*f,c&&(h*=ko,T=Math.tan(c-h),T=Math.sqrt(1+T*T),_*=T,b*=T,h&&(T=Math.tan(h),T=Math.sqrt(1+T*T),S*=T,M*=T)),S=ni(S),M=ni(M),_=ni(_),b=ni(b)):(S=u,b=f,M=_=0),(w&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(w=gr(d,"x",o,"px"),v=gr(d,"y",a,"px")),(p||g||m||x)&&(w=ni(w+p-(p*S+g*_)+m),v=ni(v+g-(p*M+g*b)+x)),(n||r)&&(T=d.getBBox(),w=ni(w+n/100*T.width),v=ni(v+r/100*T.height)),T="matrix("+S+","+M+","+_+","+b+","+w+","+v+")",d.setAttribute("transform",T),y&&(d.style[Zt]=T)},fM=function(e,t,i,n,r){var o=360,a=vi(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?eo:1),c=l-n,h=n+c+"deg",u,f;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*C0)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*C0)%o-~~(c/o)*o)),e._pt=f=new $i(e._pt,t,i,n,c,Zy),f.e=h,f.u="deg",e._props.push(i),f},F0=function(e,t){for(var i in t)e[i]=t[i];return e},dM=function(e,t,i){var n=F0({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,f,d,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Zt]=t,a=hl(i,1),mr(i,Zt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Zt],o[Zt]=t,a=hl(i,1),o[Zt]=c);for(l in Ds)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(d=Ii(c),p=Ii(h),u=d!==p?gr(i,l,c,p):parseFloat(c),f=parseFloat(h),e._pt=new $i(e._pt,a,l,u,f-u,kd),e._pt.u=p||0,e._props.push(l));F0(a,n)};Zi("padding,margin,Width,Radius",function(s,e){var t="Top",i="Right",n="Bottom",r="Left",o=(e<3?[t,i,n,r]:[t+r,t+i,n+i,n+r]).map(function(a){return e<2?s+a:"border"+a+s});eh[e>1?"border"+s:s]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(p){return Ls(a,p,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(p,g){return d[p]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(l,d,u)}});var Yd={name:"css",register:Hd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,r){var o=this._props,a=e.style,l=i.vars.startAt,c,h,u,f,d,p,g,m,x,y,w,v,S,M,_,b,T;Vd||Hd(),this.styles=this.styles||z0(e),b=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(h=t[g],!(rn[g]&&Ld(g,t,i,n,e,r)))){if(d=typeof h,p=eh[g],d==="function"&&(h=h.call(i,n,e,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=Fo(h)),p)p(this,e,g,h,i)&&(_=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),h+="",Ps.lastIndex=0,Ps.test(c)||(m=Ii(c),x=Ii(h),x?m!==x&&(c=gr(e,g,c,x)+x):m&&(h+=m)),this.add(a,"setProperty",c,h,n,r,0,0,g),o.push(g),b.push(g,0,a[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,e,r):l[g],vi(c)&&~c.indexOf("random(")&&(c=Fo(c)),Ii(c+"")||c==="auto"||(c+=ln.units[g]||Ii(Ls(e,g))||""),(c+"").charAt(1)==="="&&(c=Ls(e,g))):c=Ls(e,g),f=parseFloat(c),y=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),u=parseFloat(h),g in us&&(g==="autoAlpha"&&(f===1&&Ls(e,"visibility")==="hidden"&&u&&(f=0),b.push("visibility",0,a.visibility),pr(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=us[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in Ds,w){if(this.styles.save(g),T=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=vn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=h,h=vn(e,"perspective"),E?e.style.perspective=E:mr(e,"perspective")}u=parseFloat(h)}if(v||(S=e._gsap,S.renderTransform&&!t.parseTransform||hl(e,t.parseTransform),M=t.smoothOrigin!==!1&&S.smooth,v=this._pt=new $i(this._pt,a,Zt,0,1,S.renderTransform,S,0,-1),v.dep=1),g==="scale")this._pt=new $i(this._pt,S,"scaleY",S.scaleY,(y?Jr(S.scaleY,y+u):u)-S.scaleY||0,kd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){b.push(cn,0,a[cn]),h=lM(h),S.svg?Gd(e,h,0,M,0,this):(x=parseFloat(h.split(" ")[2])||0,x!==S.zOrigin&&pr(this,S,"zOrigin",S.zOrigin,x),pr(this,a,g,th(c),th(h)));continue}else if(g==="svgOrigin"){Gd(e,h,1,M,0,this);continue}else if(g in W0){fM(this,S,g,f,y?Jr(f,y+h):h);continue}else if(g==="smoothOrigin"){pr(this,S,"smooth",S.smooth,h);continue}else if(g==="force3D"){S[g]=h;continue}else if(g==="transform"){dM(this,h,e);continue}}else g in a||(g=zo(g)||g);if(w||(u||u===0)&&(f||f===0)&&!Yy.test(h)&&g in a)m=(c+"").substr((f+"").length),u||(u=0),x=Ii(h)||(g in ln.units?ln.units[g]:m),m!==x&&(f=gr(e,g,c,x)),this._pt=new $i(this._pt,w?S:a,g,f,(y?Jr(f,y+u):u)-f,!w&&(x==="px"||g==="zIndex")&&t.autoRound!==!1?Ky:kd),this._pt.u=x||0,w&&T!==h?(this._pt.b=c,this._pt.e=T,this._pt.r=Jy):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=$y);else if(g in a)aM.call(this,e,g,c,y?y+h:h);else if(g in e)this.add(e,g,c||e[g],y?y+h:h,n,r);else if(g!=="parseTransform"){$c(g,h);continue}w||(g in a?b.push(g,0,a[g]):typeof e[g]=="function"?b.push(g,2,e[g]()):b.push(g,1,c||e[g])),o.push(g)}}_&&Od(this)},render:function(e,t){if(t.tween._time||!Wd())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Ls,aliases:us,getSetter:function(e,t,i){var n=us[t];return n&&n.indexOf(",")<0&&(t=n),t in Ds&&t!==cn&&(e._gsap.x||Ls(e,"x"))?i&&R0===i?t==="scale"?tM:eM:(R0=i||{})&&(t==="scale"?iM:nM):e.style&&!Zc(e.style[t])?Qy:~t.indexOf("-")?jy:jc(e,t)},core:{_removeProperty:mr,_getMatrix:qd}};Bi.utils.checkPrefix=zo;Bi.core.getStyleSaver=z0;(function(s,e,t,i){var n=Zi(s+","+e+","+t,function(r){Ds[r]=1});Zi(e,function(r){ln.units[r]="deg",W0[r]=1}),us[n[13]]=s+","+e,Zi(i,function(r){var o=r.split(":");us[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Zi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ln.units[s]="px"});Bi.registerPlugin(Yd);var ih=Bi.registerPlugin(Yd)||Bi,bA=ih.core.Tween;function Y0(s,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(s,i.key,i)}}function pM(s,e,t){return e&&Y0(s.prototype,e),t&&Y0(s,t),s}var Li,rh,mM,hn,_r,xr,Go,$0,io,Vo,J0,Ns,Xn,K0,Q0=function(){return Li||typeof window<"u"&&(Li=window.gsap)&&Li.registerPlugin&&Li},j0=1,Ho=[],lt=[],qn=[],fl=Date.now,Zd=function(e,t){return t},gM=function(){var e=Vo.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,lt),n.push.apply(n,qn),lt=i,qn=n,Zd=function(o,a){return t[o](a)}},Fs=function(e,t){return~qn.indexOf(e)&&qn[qn.indexOf(e)+1][t]},dl=function(e){return!!~J0.indexOf(e)},Ki=function(e,t,i,n,r){return e.addEventListener(t,i,{passive:n!==!1,capture:!!r})},Ji=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},nh="scrollLeft",sh="scrollTop",$d=function(){return Ns&&Ns.isPressed||lt.cache++},oh=function(e,t){var i=function n(r){if(r||r===0){j0&&hn.history.scrollRestoration!=="manual"&&(hn.history.scrollRestoration="manual");var o=Ns&&Ns.isPressed;r=n.v=Math.round(r)||(Ns&&Ns.iOS?1:0),e(r),n.cacheID=lt.cache,o&&Zd("ss",r)}else(t||lt.cache!==n.cacheID||Zd("ref"))&&(n.cacheID=lt.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},ki={s:nh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:oh(function(s){return arguments.length?hn.scrollTo(s,hi.sc()):hn.pageXOffset||_r[nh]||xr[nh]||Go[nh]||0})},hi={s:sh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ki,sc:oh(function(s){return arguments.length?hn.scrollTo(ki.sc(),s):hn.pageYOffset||_r[sh]||xr[sh]||Go[sh]||0})},Qi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Li.utils.toArray)(e)[0]||(typeof e=="string"&&Li.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},_M=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},Us=function(e,t){var i=t.s,n=t.sc;dl(e)&&(e=_r.scrollingElement||xr);var r=lt.indexOf(e),o=n===hi.sc?1:2;!~r&&(r=lt.push(e)-1),lt[r+o]||Ki(e,"scroll",$d);var a=lt[r+o],l=a||(lt[r+o]=oh(Fs(e,i),!0)||(dl(e)?n:oh(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=Li.getProperty(e,"scrollBehavior")==="smooth"),l},ah=function(e,t,i){var n=e,r=e,o=fl(),a=o,l=t||50,c=Math.max(500,l*3),h=function(p,g){var m=fl();g||m-o>l?(r=n,n=p,a=o,o=m):i?n+=p:n=r+(p-r)/(m-a)*(o-a)},u=function(){r=n=i?0:n,a=o=0},f=function(p){var g=a,m=r,x=fl();return(p||p===0)&&p!==n&&h(p),o===a||x-a>c?0:(n+(i?m:-m))/((i?x:o)-g)*1e3};return{update:h,reset:u,getVelocity:f}},ul=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Z0=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},eg=function(){Vo=Li.core.globals().ScrollTrigger,Vo&&Vo.core&&gM()},tg=function(e){return Li=e||Q0(),!rh&&Li&&typeof document<"u"&&document.body&&(hn=window,_r=document,xr=_r.documentElement,Go=_r.body,J0=[hn,_r,xr,Go],mM=Li.utils.clamp,K0=Li.core.context||function(){},io="onpointerenter"in Go?"pointer":"mouse",$0=si.isTouch=hn.matchMedia&&hn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xn=si.eventTypes=("ontouchstart"in xr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in xr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return j0=0},500),rh=1),Vo||eg(),rh};ki.op=hi;lt.cache=0;var si=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(i){rh||tg(Li)||console.warn("Please gsap.registerPlugin(Observer)"),Vo||eg();var n=i.tolerance,r=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,h=i.preventDefault,u=i.onStop,f=i.onStopDelay,d=i.ignore,p=i.wheelSpeed,g=i.event,m=i.onDragStart,x=i.onDragEnd,y=i.onDrag,w=i.onPress,v=i.onRelease,S=i.onRight,M=i.onLeft,_=i.onUp,b=i.onDown,T=i.onChangeX,E=i.onChangeY,F=i.onChange,U=i.onToggleX,D=i.onToggleY,$=i.onHover,Q=i.onHoverEnd,ne=i.onMove,J=i.ignoreCheck,te=i.isNormalizer,G=i.onGestureStart,L=i.onGestureEnd,pe=i.onWheel,we=i.onEnable,Ve=i.onDisable,le=i.onClick,Me=i.scrollSpeed,Le=i.capture,Ue=i.allowClicks,P=i.lockAxis,k=i.onLockAxis;this.target=a=Qi(a)||xr,this.vars=i,d&&(d=Li.utils.toArray(d)),n=n||1e-9,r=r||0,p=p||1,Me=Me||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(hn.getComputedStyle(Go).lineHeight)||22);var B,Y,ee,K,N,O,z,C=this,X=0,se=0,ue=i.passive||!h&&i.passive!==!1,W=Us(a,ki),Z=Us(a,hi),_e=W(),q=Z(),Ye=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Xn[0]==="pointerdown",Qe=dl(a),qe=a.ownerDocument||_r,he=[0,0,0],Ze=[0,0,0],Ne=0,Be=function(){return Ne=fl()},I=function(Re,ge){return(C.event=Re)&&d&&_M(Re.target,d)||ge&&Ye&&Re.pointerType!=="touch"||J&&J(Re,ge)},A=function(){C._vx.reset(),C._vy.reset(),Y.pause(),u&&u(C)},ie=function(){var Re=C.deltaX=Z0(he),ge=C.deltaY=Z0(Ze),Se=Math.abs(Re)>=n,Ee=Math.abs(ge)>=n;F&&(Se||Ee)&&F(C,Re,ge,he,Ze),Se&&(S&&C.deltaX>0&&S(C),M&&C.deltaX<0&&M(C),T&&T(C),U&&C.deltaX<0!=X<0&&U(C),X=C.deltaX,he[0]=he[1]=he[2]=0),Ee&&(b&&C.deltaY>0&&b(C),_&&C.deltaY<0&&_(C),E&&E(C),D&&C.deltaY<0!=se<0&&D(C),se=C.deltaY,Ze[0]=Ze[1]=Ze[2]=0),(K||ee)&&(ne&&ne(C),ee&&(m&&ee===1&&m(C),y&&y(C),ee=0),K=!1),O&&!(O=!1)&&k&&k(C),N&&(pe(C),N=!1),B=0},be=function(Re,ge,Se){he[Se]+=Re,Ze[Se]+=ge,C._vx.update(Re),C._vy.update(ge),c?B||(B=requestAnimationFrame(ie)):ie()},xe=function(Re,ge){P&&!z&&(C.axis=z=Math.abs(Re)>Math.abs(ge)?"x":"y",O=!0),z!=="y"&&(he[2]+=Re,C._vx.update(Re,!0)),z!=="x"&&(Ze[2]+=ge,C._vy.update(ge,!0)),c?B||(B=requestAnimationFrame(ie)):ie()},Ce=function(Re){if(!I(Re,1)){Re=ul(Re,h);var ge=Re.clientX,Se=Re.clientY,Ee=ge-C.x,ve=Se-C.y,Oe=C.isDragging;C.x=ge,C.y=Se,(Oe||(Ee||ve)&&(Math.abs(C.startX-ge)>=r||Math.abs(C.startY-Se)>=r))&&(ee||(ee=Oe?2:1),Oe||(C.isDragging=!0),xe(Ee,ve))}},De=C.onPress=function(ye){I(ye,1)||ye&&ye.button||(C.axis=z=null,Y.pause(),C.isPressed=!0,ye=ul(ye),X=se=0,C.startX=C.x=ye.clientX,C.startY=C.y=ye.clientY,C._vx.reset(),C._vy.reset(),Ki(te?a:qe,Xn[1],Ce,ue,!0),C.deltaX=C.deltaY=0,w&&w(C))},oe=C.onRelease=function(ye){if(!I(ye,1)){Ji(te?a:qe,Xn[1],Ce,!0);var Re=!isNaN(C.y-C.startY),ge=C.isDragging,Se=ge&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),Ee=ul(ye);!Se&&Re&&(C._vx.reset(),C._vy.reset(),h&&Ue&&Li.delayedCall(.08,function(){if(fl()-Ne>300&&!ye.defaultPrevented){if(ye.target.click)ye.target.click();else if(qe.createEvent){var ve=qe.createEvent("MouseEvents");ve.initMouseEvent("click",!0,!0,hn,1,Ee.screenX,Ee.screenY,Ee.clientX,Ee.clientY,!1,!1,!1,!1,0,null),ye.target.dispatchEvent(ve)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,u&&ge&&!te&&Y.restart(!0),ee&&ie(),x&&ge&&x(C),v&&v(C,Se)}},me=function(Re){return Re.touches&&Re.touches.length>1&&(C.isGesturing=!0)&&G(Re,C.isDragging)},Pe=function(){return(C.isGesturing=!1)||L(C)},He=function(Re){if(!I(Re)){var ge=W(),Se=Z();be((ge-_e)*Me,(Se-q)*Me,1),_e=ge,q=Se,u&&Y.restart(!0)}},H=function(Re){if(!I(Re)){Re=ul(Re,h),pe&&(N=!0);var ge=(Re.deltaMode===1?l:Re.deltaMode===2?hn.innerHeight:1)*p;be(Re.deltaX*ge,Re.deltaY*ge,0),u&&!te&&Y.restart(!0)}},de=function(Re){if(!I(Re)){var ge=Re.clientX,Se=Re.clientY,Ee=ge-C.x,ve=Se-C.y;C.x=ge,C.y=Se,K=!0,u&&Y.restart(!0),(Ee||ve)&&xe(Ee,ve)}},Te=function(Re){C.event=Re,$(C)},Ae=function(Re){C.event=Re,Q(C)},Fe=function(Re){return I(Re)||ul(Re,h)&&le(C)};Y=C._dc=Li.delayedCall(f||.25,A).pause(),C.deltaX=C.deltaY=0,C._vx=ah(0,50,!0),C._vy=ah(0,50,!0),C.scrollX=W,C.scrollY=Z,C.isDragging=C.isGesturing=C.isPressed=!1,K0(this),C.enable=function(ye){return C.isEnabled||(Ki(Qe?qe:a,"scroll",$d),o.indexOf("scroll")>=0&&Ki(Qe?qe:a,"scroll",He,ue,Le),o.indexOf("wheel")>=0&&Ki(a,"wheel",H,ue,Le),(o.indexOf("touch")>=0&&$0||o.indexOf("pointer")>=0)&&(Ki(a,Xn[0],De,ue,Le),Ki(qe,Xn[2],oe),Ki(qe,Xn[3],oe),Ue&&Ki(a,"click",Be,!0,!0),le&&Ki(a,"click",Fe),G&&Ki(qe,"gesturestart",me),L&&Ki(qe,"gestureend",Pe),$&&Ki(a,io+"enter",Te),Q&&Ki(a,io+"leave",Ae),ne&&Ki(a,io+"move",de)),C.isEnabled=!0,C.isDragging=C.isGesturing=C.isPressed=K=ee=!1,C._vx.reset(),C._vy.reset(),_e=W(),q=Z(),ye&&ye.type&&De(ye),we&&we(C)),C},C.disable=function(){C.isEnabled&&(Ho.filter(function(ye){return ye!==C&&dl(ye.target)}).length||Ji(Qe?qe:a,"scroll",$d),C.isPressed&&(C._vx.reset(),C._vy.reset(),Ji(te?a:qe,Xn[1],Ce,!0)),Ji(Qe?qe:a,"scroll",He,Le),Ji(a,"wheel",H,Le),Ji(a,Xn[0],De,Le),Ji(qe,Xn[2],oe),Ji(qe,Xn[3],oe),Ji(a,"click",Be,!0),Ji(a,"click",Fe),Ji(qe,"gesturestart",me),Ji(qe,"gestureend",Pe),Ji(a,io+"enter",Te),Ji(a,io+"leave",Ae),Ji(a,io+"move",de),C.isEnabled=C.isPressed=C.isDragging=!1,Ve&&Ve(C))},C.kill=C.revert=function(){C.disable();var ye=Ho.indexOf(C);ye>=0&&Ho.splice(ye,1),Ns===C&&(Ns=0)},Ho.push(C),te&&dl(a)&&(Ns=C),C.enable(g)},pM(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();si.version="3.15.1";si.create=function(s){return new si(s)};si.register=tg;si.getAll=function(){return Ho.slice()};si.getById=function(s){return Ho.filter(function(e){return e.vars.id===s})[0]};Q0()&&Li.registerPlugin(si);var $e,Yo,ft,Ct,Sn,Rt,cp,bh,El,yl,ml,lh,zi,Eh,ip,en,ig,ng,Zo,vg,Jd,yg,ji,np,Mg,Sg,vr,sp,hp,$o,up,yr,rp,Kd,ch=1,Hi=Date.now,Qd=Hi(),Bn=0,gl=0,sg=function(e,t,i){var n=Mn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},rg=function(e,t){return t&&(!Mn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},xM=function s(){return gl&&requestAnimationFrame(s)},og=function(){return Eh=1},ag=function(){return Eh=0},fs=function(e){return e},_l=function(e){return Math.round(e*1e5)/1e5||0},bg=function(){return typeof window<"u"},wg=function(){return $e||bg()&&($e=window.gsap)&&$e.registerPlugin&&$e},lo=function(e){return!!~cp.indexOf(e)},Tg=function(e){return(e==="Height"?up:ft["inner"+e])||Sn["client"+e]||Rt["client"+e]},Eg=function(e){return Fs(e,"getBoundingClientRect")||(lo(e)?function(){return Sh.width=ft.innerWidth,Sh.height=up,Sh}:function(){return Os(e)})},vM=function(e,t,i){var n=i.d,r=i.d2,o=i.a;return(o=Fs(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?Tg(r):e["client"+r])||0}},yM=function(e,t){return!t||~qn.indexOf(e)?Eg(e):function(){return Sh}},ds=function(e,t){var i=t.s,n=t.d2,r=t.d,o=t.a;return Math.max(0,(i="scroll"+n)&&(o=Fs(e,i))?o()-Eg(e)()[r]:lo(e)?(Sn[i]||Rt[i])-Tg(n):e[i]-e["offset"+n])},hh=function(e,t){for(var i=0;i<Zo.length;i+=3)(!t||~t.indexOf(Zo[i+1]))&&e(Zo[i],Zo[i+1],Zo[i+2])},Mn=function(e){return typeof e=="string"},Gi=function(e){return typeof e=="function"},xl=function(e){return typeof e=="number"},no=function(e){return typeof e=="object"},pl=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},Wo=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},Xo=Math.abs,Ag="left",Rg="top",fp="right",dp="bottom",ro="width",oo="height",Ml="Right",Sl="Left",bl="Top",wl="Bottom",ui="padding",Fn="margin",Ko="Width",pp="Height",yi="px",On=function(e){return ft.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},MM=function(e){var t=On(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},lg=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Os=function(e,t){var i=t&&On(e)[ip]!=="matrix(1, 0, 0, 1, 0, 0)"&&$e.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},wh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},Cg=function(e){var t=[],i=e.labels,n=e.duration(),r;for(r in i)t.push(i[r]/n);return t},SM=function(e){return function(t){return $e.utils.snap(Cg(e),t)}},mp=function(e){var t=$e.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,r){return n-r});return i?function(n,r,o){o===void 0&&(o=.001);var a;if(!r)return t(n);if(r>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,r,o){o===void 0&&(o=.001);var a=t(n);return!r||Math.abs(a-n)<o||a-n<0==r<0?a:t(r<0?n-e:n+e)}},bM=function(e){return function(t,i){return mp(Cg(e))(t,i.direction)}},uh=function(e,t,i,n){return i.split(",").forEach(function(r){return e(t,r,n)})},Ai=function(e,t,i,n,r){return e.addEventListener(t,i,{passive:!n,capture:!!r})},Ei=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},fh=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},cg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},dh={toggleActions:"play",anticipatePin:0},Th={top:0,left:0,center:.5,bottom:1,right:1},xh=function(e,t){if(Mn(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in Th?Th[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ph=function(e,t,i,n,r,o,a,l){var c=r.startColor,h=r.endColor,u=r.fontSize,f=r.indent,d=r.fontWeight,p=Ct.createElement("div"),g=lo(i)||Fs(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,x=g?Rt:i.tagName==="IFRAME"?i.contentDocument.body:i,y=e.indexOf("start")!==-1,w=y?c:h,v="border-color:"+w+";font-size:"+u+";color:"+w+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(v+=(n===hi?fp:dp)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,x.children[0]?x.insertBefore(p,x.children[0]):x.appendChild(p),p._offset=p["offset"+n.op.d2],vh(p,0,n,y),p},vh=function(e,t,i,n){var r={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];e._isFlipped=n,r[i.a+"Percent"]=n?-100:0,r[i.a]=n?"1px":0,r["border"+o+Ko]=1,r["border"+a+Ko]=0,r[i.p]=t+"px",$e.set(e,r)},ut=[],op={},Al,hg=function(){return Hi()-Bn>34&&(Al||(Al=requestAnimationFrame(Bs)))},qo=function(){(!ji||!ji.isPressed||ji.startX>Rt.clientWidth)&&(lt.cache++,ji?Al||(Al=requestAnimationFrame(Bs)):Bs(),Bn||ho("scrollStart"),Bn=Hi())},jd=function(){Sg=ft.innerWidth,Mg=ft.innerHeight},vl=function(e){lt.cache++,(e===!0||!zi&&!yg&&!Ct.fullscreenElement&&!Ct.webkitFullscreenElement&&(!np||Sg!==ft.innerWidth||Math.abs(ft.innerHeight-Mg)>ft.innerHeight*.25))&&bh.restart(!0)},co={},wM=[],Pg=function s(){return Ei(dt,"scrollEnd",s)||so(!0)},ho=function(e){return co[e]&&co[e].map(function(t){return t()})||wM},yn=[],Ig=function(e){for(var t=0;t<yn.length;t+=5)(!e||yn[t+4]&&yn[t+4].query===e)&&(yn[t].style.cssText=yn[t+1],yn[t].getBBox&&yn[t].setAttribute("transform",yn[t+2]||""),yn[t+3].uncache=1)},Lg=function(){lt.cache++,lt.forEach(function(e){return Gi(e)&&(e.rec=e())})},gp=function(e,t){var i;for(en=0;en<ut.length;en++)i=ut[en],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));yr=!0,t&&Ig(t),t||ho("revert")},Dg=function(e,t){lt.cache++,(t||!tn)&&lt.forEach(function(i){return Gi(i)&&i.cacheID++&&(i.rec=0)}),Mn(e)&&(hp=e,ft.history.scrollRestoration!==e&&(ft.history.scrollRestoration=e))},tn,ao=0,ug,TM=function(){if(ug!==ao){var e=ug=ao;requestAnimationFrame(function(){return e===ao&&so(!0)})}},Ng=function(){Rt.appendChild($o),up=!ji&&$o.offsetHeight||ft.innerHeight,Rt.removeChild($o)},fg=function(e){return El(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},so=function(e,t){if(Sn=Ct.documentElement,Rt=Ct.body,cp=[ft,Ct,Sn,Rt],Bn&&!e&&!yr){Ai(dt,"scrollEnd",Pg);return}Ng(),tn=dt.isRefreshing=!0,yr||Lg();var i=ho("refreshInit");vg&&dt.sort(),t||gp(),lt.forEach(function(n){Gi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),ut.slice(0).forEach(function(n){return n.refresh()}),yr=!1,ut.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-o),n.refresh()}}),rp=1,fg(!0),ut.forEach(function(n){var r=ds(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>r,a=n._startClamp&&n.start>=r;(o||a)&&n.setPositions(a?r-1:n.start,o?Math.max(a?r:n.start+1,r):n.end,!0)}),fg(!1),rp=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),lt.forEach(function(n){Gi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),Dg(hp,1),bh.pause(),ao++,tn=2,Bs(2),ut.forEach(function(n){return Gi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),tn=dt.isRefreshing=!1,ho("refresh")},ap=0,yh=1,Tl,Bs=function(e){if(e===2||!tn&&!yr){dt.isUpdating=!0,Tl&&Tl.update(0);var t=ut.length,i=Hi(),n=i-Qd>=50,r=t&&ut[0].scroll();if(yh=ap>r?-1:1,tn||(ap=r),n&&(Bn&&!Eh&&i-Bn>200&&(Bn=0,ho("scrollEnd")),ml=Qd,Qd=i),yh<0){for(en=t;en-- >0;)ut[en]&&ut[en].update(0,n);yh=1}else for(en=0;en<t;en++)ut[en]&&ut[en].update(0,n);dt.isUpdating=!1}Al=0},lp=[Ag,Rg,dp,fp,Fn+wl,Fn+Ml,Fn+bl,Fn+Sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Mh=lp.concat([ro,oo,"boxSizing","max"+Ko,"max"+pp,"position",Fn,ui,ui+bl,ui+Ml,ui+wl,ui+Sl]),EM=function(e,t,i){Jo(i);var n=e._gsap;if(n.spacerIsNative)Jo(n.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},ep=function(e,t,i,n){if(!e._gsap.swappedIn){for(var r=lp.length,o=t.style,a=e.style,l;r--;)l=lp[r],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[dp]=a[fp]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ro]=wh(e,ki)+yi,o[oo]=wh(e,hi)+yi,o[ui]=a[Fn]=a[Rg]=a[Ag]="0",Jo(n),a[ro]=a["max"+Ko]=i[ro],a[oo]=a["max"+pp]=i[oo],a[ui]=i[ui],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},AM=/([A-Z])/g,Jo=function(e){if(e){var t=e.t.style,i=e.length,n=0,r,o;for((e.t._gsap||$e.core.getCache(e.t)).uncache=1;n<i;n+=2)o=e[n+1],r=e[n],o?t[r]=o:t[r]&&t.removeProperty(r.replace(AM,"-$1").toLowerCase())}},mh=function(e){for(var t=Mh.length,i=e.style,n=[],r=0;r<t;r++)n.push(Mh[r],i[Mh[r]]);return n.t=e,n},RM=function(e,t,i){for(var n=[],r=e.length,o=i?8:0,a;o<r;o+=2)a=e[o],n.push(a,a in t?t[a]:e[o+1]);return n.t=e.t,n},Sh={left:0,top:0},dg=function(e,t,i,n,r,o,a,l,c,h,u,f,d,p){Gi(e)&&(e=e(l)),Mn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?xh("0"+e.substr(3),i):0));var g=d?d.time():0,m,x,y;if(d&&d.seek(0),isNaN(e)||(e=+e),xl(e))d&&(e=$e.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&vh(a,i,n,!0);else{Gi(t)&&(t=t(l));var w=(e||"0").split(" "),v,S,M,_;y=Qi(t,l)||Rt,v=Os(y)||{},(!v||!v.left&&!v.top)&&On(y).display==="none"&&(_=y.style.display,y.style.display="block",v=Os(y),_?y.style.display=_:y.style.removeProperty("display")),S=xh(w[0],v[n.d]),M=xh(w[1]||"0",i),e=v[n.p]-c[n.p]-h+S+r-M,a&&vh(a,M,n,i-M<20||a._isStart&&M>20),i-=i-M}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var b=e+i,T=o._isStart;m="scroll"+n.d2,vh(o,b,n,T&&b>20||!T&&(u?Math.max(Rt[m],Sn[m]):o.parentNode[m])<=b+1),u&&(c=Os(a),u&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+yi))}return d&&y&&(m=Os(y),d.seek(f),x=Os(y),d._caScrollDist=m[n.p]-x[n.p],e=e/d._caScrollDist*f),d&&d.seek(g),d?e:Math.round(e)},CM=/(webkit|moz|length|cssText|inset)/i,pg=function(e,t,i,n){if(e.parentNode!==t){var r=e.style,o,a;if(t===Rt){e._stOrig=r.cssText,a=On(e);for(o in a)!+o&&!CM.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=i,r.left=n}else r.cssText=e._stOrig;$e.core.getCache(e).uncache=1,t.appendChild(e)}},Ug=function(e,t,i){var n=t,r=n;return function(o){var a=Math.round(e());return a!==n&&a!==r&&Math.abs(a-n)>3&&Math.abs(a-r)>3&&(o=a,i&&i()),r=n,n=Math.round(o),n}},gh=function(e,t,i){var n={};n[t.p]="+="+i,$e.set(e,n)},mg=function(e,t){var i=Us(e,t),n="_scroll"+t.p2,r=function o(a,l,c,h,u){var f=o.tween,d=l.onComplete,p={};c=c||i();var g=Ug(i,c,function(){f.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,f&&f.kill(),l[n]=a,l.inherit=!1,l.modifiers=p,p[n]=function(){return g(c+h*f.ratio+u*f.ratio*f.ratio)},l.onUpdate=function(){lt.cache++,o.tween&&Bs()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=$e.to(e,l),f};return e[n]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Ai(e,"wheel",i.wheelHandler),dt.isTouch&&Ai(e,"touchmove",i.wheelHandler),r},dt=(function(){function s(t,i){Yo||s.register($e)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),sp(this),this.init(t,i)}var e=s.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!gl){this.update=this.refresh=this.kill=fs;return}i=lg(Mn(i)||xl(i)||i.nodeType?{trigger:i}:i,dh);var r=i,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,u=r.scrub,f=r.trigger,d=r.pin,p=r.pinSpacing,g=r.invalidateOnRefresh,m=r.anticipatePin,x=r.onScrubComplete,y=r.onSnapComplete,w=r.once,v=r.snap,S=r.pinReparent,M=r.pinSpacer,_=r.containerAnimation,b=r.fastScrollEnd,T=r.preventOverlaps,E=i.horizontal||i.containerAnimation&&i.horizontal!==!1?ki:hi,F=!u&&u!==0,U=Qi(i.scroller||ft),D=$e.core.getCache(U),$=lo(U),Q=("pinType"in i?i.pinType:Fs(U,"pinType")||$&&"fixed")==="fixed",ne=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],J=F&&i.toggleActions.split(" "),te="markers"in i?i.markers:dh.markers,G=$?0:parseFloat(On(U)["border"+E.p2+Ko])||0,L=this,pe=i.onRefreshInit&&function(){return i.onRefreshInit(L)},we=vM(U,$,E),Ve=yM(U,$),le=0,Me=0,Le=0,Ue=Us(U,E),P,k,B,Y,ee,K,N,O,z,C,X,se,ue,W,Z,_e,q,Ye,Qe,qe,he,Ze,Ne,Be,I,A,ie,be,xe,Ce,De,oe,me,Pe,He,H,de,Te,Ae;if(L._startClamp=L._endClamp=!1,L._dir=E,m*=45,L.scroller=U,L.scroll=_?_.time.bind(_):Ue,Y=Ue(),yr&&Ue.rec==null&&(Ue.rec=Y),L.vars=i,n=n||i.animation,"refreshPriority"in i&&(vg=1,i.refreshPriority===-9999&&(Tl=L)),D.tweenScroll=D.tweenScroll||{top:mg(U,hi),left:mg(U,ki)},L.tweenTo=P=D.tweenScroll[E.p],L.scrubDuration=function(Se){me=xl(Se)&&Se,me?oe?oe.duration(Se):oe=$e.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:me,paused:!0,onComplete:function(){return x&&x(L)}}):(oe&&oe.progress(1).kill(),oe=0)},n&&(n.vars.lazy=!1,n._initted&&!L.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),L.animation=n.pause(),n.scrollTrigger=L,L.scrubDuration(u),Ce=0,l||(l=n.vars.id)),v&&((!no(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Rt.style&&$e.set($?[Rt,Sn]:U,{scrollBehavior:"auto"}),lt.forEach(function(Se){return Gi(Se)&&Se.target===($?Ct.scrollingElement||Sn:U)&&(Se.smooth=!1)}),B=Gi(v.snapTo)?v.snapTo:v.snapTo==="labels"?SM(n):v.snapTo==="labelsDirectional"?bM(n):v.directional!==!1?function(Se,Ee){return mp(v.snapTo)(Se,Hi()-Me<500?0:Ee.direction)}:$e.utils.snap(v.snapTo),Pe=v.duration||{min:.1,max:2},Pe=no(Pe)?yl(Pe.min,Pe.max):yl(Pe,Pe),He=$e.delayedCall(v.delay||me/2||.1,function(){var Se=Ue(),Ee=Hi()-Me<500,ve=P.tween;if((Ee||Math.abs(L.getVelocity())<10)&&!ve&&!Eh&&le!==Se){var Oe=(Se-K)/W,ht=n&&!F?n.totalProgress():Oe,ot=Ee?0:(ht-De)/(Hi()-ml)*1e3||0,Gt=$e.utils.clamp(-Oe,1-Oe,Xo(ot/2)*ot/.185),li=Oe+(v.inertia===!1?0:Gt),Vt,Dt,At=v,mi=At.onStart,Nt=At.onInterrupt,Di=At.onComplete;if(Vt=B(li,L),xl(Vt)||(Vt=li),Dt=Math.max(0,Math.round(K+Vt*W)),Se<=N&&Se>=K&&Dt!==Se){if(ve&&!ve._initted&&ve.data<=Xo(Dt-Se))return;v.inertia===!1&&(Gt=Vt-Oe),P(Dt,{duration:Pe(Xo(Math.max(Xo(li-ht),Xo(Vt-ht))*.185/ot/.05||0)),ease:v.ease||"power3",data:Xo(Dt-Se),onInterrupt:function(){return He.restart(!0)&&Nt&&Wo(L,Nt)},onComplete:function(){L.update(),le=Ue(),n&&!F&&(oe?oe.resetTo("totalProgress",Vt,n._tTime/n._tDur):n.progress(Vt)),Ce=De=n&&!F?n.totalProgress():L.progress,y&&y(L),Di&&Wo(L,Di)}},Se,Gt*W,Dt-Se-Gt*W),mi&&Wo(L,mi,P.tween)}}else L.isActive&&le!==Se&&He.restart(!0)}).pause()),l&&(op[l]=L),f=L.trigger=Qi(f||d!==!0&&d),Ae=f&&f._gsap&&f._gsap.stRevert,Ae&&(Ae=Ae(L)),d=d===!0?f:Qi(d),Mn(a)&&(a={targets:f,className:a}),d&&(p===!1||p===Fn||(p=!p&&d.parentNode&&d.parentNode.style&&On(d.parentNode).display==="flex"?!1:ui),L.pin=d,k=$e.core.getCache(d),k.spacer?Z=k.pinState:(M&&(M=Qi(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),k.spacerIsNative=!!M,M&&(k.spacerState=mh(M))),k.spacer=Ye=M||Ct.createElement("div"),Ye.classList.add("pin-spacer"),l&&Ye.classList.add("pin-spacer-"+l),k.pinState=Z=mh(d)),i.force3D!==!1&&$e.set(d,{force3D:!0}),L.spacer=Ye=k.spacer,xe=On(d),Be=xe[p+E.os2],qe=$e.getProperty(d),he=$e.quickSetter(d,E.a,yi),ep(d,Ye,xe),q=mh(d)),te){se=no(te)?lg(te,cg):cg,C=ph("scroller-start",l,U,E,se,0),X=ph("scroller-end",l,U,E,se,0,C),Qe=C["offset"+E.op.d2];var Fe=Qi(Fs(U,"content")||U);O=this.markerStart=ph("start",l,Fe,E,se,Qe,0,_),z=this.markerEnd=ph("end",l,Fe,E,se,Qe,0,_),_&&(Te=$e.quickSetter([O,z],E.a,yi)),!Q&&!(qn.length&&Fs(U,"fixedMarkers")===!0)&&(MM($?Rt:U),$e.set([C,X],{force3D:!0}),A=$e.quickSetter(C,E.a,yi),be=$e.quickSetter(X,E.a,yi))}if(_){var ye=_.vars.onUpdate,Re=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){L.update(0,0,1),ye&&ye.apply(_,Re||[])})}if(L.previous=function(){return ut[ut.indexOf(L)-1]},L.next=function(){return ut[ut.indexOf(L)+1]},L.revert=function(Se,Ee){if(!Ee)return L.kill(!0);var ve=Se!==!1||!L.enabled,Oe=zi;ve!==L.isReverted&&(ve&&(H=Math.max(Ue(),L.scroll.rec||0),Le=L.progress,de=n&&n.progress()),O&&[O,z,C,X].forEach(function(ht){return ht.style.display=ve?"none":"block"}),ve&&(zi=L,L.update(ve)),d&&(!S||!L.isActive)&&(ve?EM(d,Ye,Z):ep(d,Ye,On(d),I)),ve||L.update(ve),zi=Oe,L.isReverted=ve)},L.refresh=function(Se,Ee,ve,Oe){if(!((zi||!L.enabled)&&!Ee)){if(d&&Se&&Bn){Ai(s,"scrollEnd",Pg);return}!tn&&pe&&pe(L),zi=L,P.tween&&!ve&&(P.tween.kill(),P.tween=0),oe&&oe.pause(),g&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(re){return re.vars.immediateRender&&re.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var ht=we(),ot=Ve(),Gt=_?_.duration():ds(U,E),li=W<=.01||!W,Vt=0,Dt=Oe||0,At=no(ve)?ve.end:i.end,mi=i.endTrigger||f,Nt=no(ve)?ve.start:i.start||(i.start===0||!f?0:d?"0 0":"0 100%"),Di=L.pinnedContainer=i.pinnedContainer&&Qi(i.pinnedContainer,L),pn=f&&Math.max(0,ut.indexOf(L))||0,jt=pn,ci,gi,mn,Po,_i,ei,Ln,$a,Uc,or,R,j,fe;for(te&&no(ve)&&(j=$e.getProperty(C,E.p),fe=$e.getProperty(X,E.p));jt-- >0;)ei=ut[jt],ei.end||ei.refresh(0,1)||(zi=L),Ln=ei.pin,Ln&&(Ln===f||Ln===d||Ln===Di)&&!ei.isReverted&&(or||(or=[]),or.unshift(ei),ei.revert(!0,!0)),ei!==ut[jt]&&(pn--,jt--);for(Gi(Nt)&&(Nt=Nt(L)),Nt=sg(Nt,"start",L),K=dg(Nt,f,ht,E,Ue(),O,C,L,ot,G,Q,Gt,_,L._startClamp&&"_startClamp")||(d?-.001:0),Gi(At)&&(At=At(L)),Mn(At)&&!At.indexOf("+=")&&(~At.indexOf(" ")?At=(Mn(Nt)?Nt.split(" ")[0]:"")+At:(Vt=xh(At.substr(2),ht),At=Mn(Nt)?Nt:(_?$e.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,K):K)+Vt,mi=f)),At=sg(At,"end",L),N=Math.max(K,dg(At||(mi?"100% 0":Gt),mi,ht,E,Ue()+Vt,z,X,L,ot,G,Q,Gt,_,L._endClamp&&"_endClamp"))||-.001,Vt=0,jt=pn;jt--;)ei=ut[jt]||{},Ln=ei.pin,Ln&&ei.start-ei._pinPush<=K&&!_&&ei.end>0&&(ci=ei.end-(L._startClamp?Math.max(0,ei.start):ei.start),(Ln===f&&ei.start-ei._pinPush<K||Ln===Di)&&isNaN(Nt)&&(Vt+=ci*(1-ei.progress)),Ln===d&&(Dt+=ci));if(K+=Vt,N+=Vt,L._startClamp&&(L._startClamp+=Vt),L._endClamp&&!tn&&(L._endClamp=N||-.001,N=Math.min(N,ds(U,E))),W=N-K||(K-=.01)&&.001,li&&(Le=$e.utils.clamp(0,1,$e.utils.normalize(K,N,H))),L._pinPush=Dt,O&&Vt&&(ci={},ci[E.a]="+="+Vt,Di&&(ci[E.p]="-="+Ue()),$e.set([O,z],ci)),d&&!(rp&&L.end>=ds(U,E)))ci=On(d),Po=E===hi,mn=Ue(),Ze=parseFloat(qe(E.a))+Dt,!Gt&&N>1&&(R=($?Ct.scrollingElement||Sn:U).style,R={style:R,value:R["overflow"+E.a.toUpperCase()]},$&&On(Rt)["overflow"+E.a.toUpperCase()]!=="scroll"&&(R.style["overflow"+E.a.toUpperCase()]="scroll")),ep(d,Ye,ci),q=mh(d),gi=Os(d,!0),$a=Q&&Us(U,Po?ki:hi)(),p?(I=[p+E.os2,W+Dt+yi],I.t=Ye,jt=p===ui?wh(d,E)+W+Dt:0,jt&&(I.push(E.d,jt+yi),Ye.style.flexBasis!=="auto"&&(Ye.style.flexBasis=jt+yi)),Jo(I),Di&&ut.forEach(function(re){re.pin===Di&&re.vars.pinSpacing!==!1&&(re._subPinOffset=!0)}),Q&&Ue(H)):(jt=wh(d,E),jt&&Ye.style.flexBasis!=="auto"&&(Ye.style.flexBasis=jt+yi)),Q&&(_i={top:gi.top+(Po?mn-K:$a)+yi,left:gi.left+(Po?$a:mn-K)+yi,boxSizing:"border-box",position:"fixed"},_i[ro]=_i["max"+Ko]=Math.ceil(gi.width)+yi,_i[oo]=_i["max"+pp]=Math.ceil(gi.height)+yi,_i[Fn]=_i[Fn+bl]=_i[Fn+Ml]=_i[Fn+wl]=_i[Fn+Sl]="0",_i[ui]=ci[ui],_i[ui+bl]=ci[ui+bl],_i[ui+Ml]=ci[ui+Ml],_i[ui+wl]=ci[ui+wl],_i[ui+Sl]=ci[ui+Sl],_e=RM(Z,_i,S),tn&&Ue(0)),n?(Uc=n._initted,Jd(1),n.render(n.duration(),!0,!0),Ne=qe(E.a)-Ze+W+Dt,ie=Math.abs(W-Ne)>1,Q&&ie&&_e.splice(_e.length-2,2),n.render(0,!0,!0),Uc||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Jd(0)):Ne=W,R&&(R.value?R.style["overflow"+E.a.toUpperCase()]=R.value:R.style.removeProperty("overflow-"+E.a));else if(f&&Ue()&&!_)for(gi=f.parentNode;gi&&gi!==Rt;)gi._pinOffset&&(K-=gi._pinOffset,N-=gi._pinOffset),gi=gi.parentNode;or&&or.forEach(function(re){return re.revert(!1,!0)}),L.start=K,L.end=N,Y=ee=tn?H:Ue(),!_&&!tn&&!yr&&(Y<H&&Ue(H),L.scroll.rec=0),L.revert(!1,!0),Me=Hi(),He&&(le=-1,He.restart(!0)),zi=0,n&&F&&(n._initted||de)&&n.progress()!==de&&n.progress(de||0,!0).render(n.time(),!0,!0),(li||Le!==L.progress||_||g||n&&!n._initted)&&(n&&!F&&(n._initted||Le||n.vars.immediateRender!==!1)&&n.totalProgress(_&&K<-.001&&!Le?$e.utils.normalize(K,N,0):Le,!0),L.progress=li||(Y-K)/W===Le?0:Le),d&&p&&(Ye._pinOffset=Math.round(L.progress*Ne)),oe&&oe.invalidate(),isNaN(j)||(j-=$e.getProperty(C,E.p),fe-=$e.getProperty(X,E.p),gh(C,E,j),gh(O,E,j-(Oe||0)),gh(X,E,fe),gh(z,E,fe-(Oe||0))),li&&!tn&&L.update(),h&&!tn&&!ue&&(ue=!0,h(L),ue=!1)}},L.getVelocity=function(){return(Ue()-ee)/(Hi()-ml)*1e3||0},L.endAnimation=function(){pl(L.callbackAnimation),n&&(oe?oe.progress(1):n.paused()?F||pl(n,L.direction<0,1):pl(n,n.reversed()))},L.labelToScroll=function(Se){return n&&n.labels&&(K||L.refresh()||K)+n.labels[Se]/n.duration()*W||0},L.getTrailing=function(Se){var Ee=ut.indexOf(L),ve=L.direction>0?ut.slice(0,Ee).reverse():ut.slice(Ee+1);return(Mn(Se)?ve.filter(function(Oe){return Oe.vars.preventOverlaps===Se}):ve).filter(function(Oe){return L.direction>0?Oe.end<=K:Oe.start>=N})},L.update=function(Se,Ee,ve){if(!(_&&!ve&&!Se)){var Oe=tn===!0?H:L.scroll(),ht=Se?0:(Oe-K)/W,ot=ht<0?0:ht>1?1:ht||0,Gt=L.progress,li,Vt,Dt,At,mi,Nt,Di,pn;if(Ee&&(ee=Y,Y=_?Ue():Oe,v&&(De=Ce,Ce=n&&!F?n.totalProgress():ot)),m&&d&&!zi&&!ch&&Bn&&(!ot&&K<Oe+(Oe-ee)/(Hi()-ml)*m?ot=1e-4:ot===1&&N>Oe+(Oe-ee)/(Hi()-ml)*m&&(ot=.9999)),ot!==Gt&&L.enabled){if(li=L.isActive=!!ot&&ot<1,Vt=!!Gt&&Gt<1,Nt=li!==Vt,mi=Nt||!!ot!=!!Gt,L.direction=ot>Gt?1:-1,L.progress=ot,mi&&!zi&&(Dt=ot&&!Gt?0:ot===1?1:Gt===1?2:3,F&&(At=!Nt&&J[Dt+1]!=="none"&&J[Dt+1]||J[Dt],pn=n&&(At==="complete"||At==="reset"||At in n))),T&&(Nt||pn)&&(pn||u||!n)&&(Gi(T)?T(L):L.getTrailing(T).forEach(function(mn){return mn.endAnimation()})),F||(oe&&!zi&&!ch?(oe._dp._time-oe._start!==oe._time&&oe.render(oe._dp._time-oe._start),oe.resetTo?oe.resetTo("totalProgress",ot,n._tTime/n._tDur):(oe.vars.totalProgress=ot,oe.invalidate().restart())):n&&n.totalProgress(ot,!!(zi&&(Me||Se)))),d){if(Se&&p&&(Ye.style[p+E.os2]=Be),!Q)he(_l(Ze+Ne*ot));else if(mi){if(Di=!Se&&ot>Gt&&N+1>Oe&&Oe+1>=ds(U,E),S)if(!Se&&(li||Di)){var jt=Os(d,!0),ci=Oe-K;pg(d,Rt,jt.top+(E===hi?ci:0)+yi,jt.left+(E===hi?0:ci)+yi)}else pg(d,Ye);Jo(li||Di?_e:q),ie&&ot<1&&li||he(Ze+(ot===1&&!Di?Ne:0))}}v&&!P.tween&&!zi&&!ch&&He.restart(!0),a&&(Nt||w&&ot&&(ot<1||!Kd))&&El(a.targets).forEach(function(mn){return mn.classList[li||w?"add":"remove"](a.className)}),o&&!F&&!Se&&o(L),mi&&!zi?(F&&(pn&&(At==="complete"?n.pause().totalProgress(1):At==="reset"?n.restart(!0).pause():At==="restart"?n.restart(!0):n[At]()),o&&o(L)),(Nt||!Kd)&&(c&&Nt&&Wo(L,c),ne[Dt]&&Wo(L,ne[Dt]),w&&(ot===1?L.kill(!1,1):ne[Dt]=0),Nt||(Dt=ot===1?1:3,ne[Dt]&&Wo(L,ne[Dt]))),b&&!li&&Math.abs(L.getVelocity())>(xl(b)?b:2500)&&(pl(L.callbackAnimation),oe?oe.progress(1):pl(n,At==="reverse"?1:!ot,1))):F&&o&&!zi&&o(L)}if(be){var gi=_?Oe/_.duration()*(_._caScrollDist||0):Oe;A(gi+(C._isFlipped?1:0)),be(gi)}Te&&Te(-Oe/_.duration()*(_._caScrollDist||0))}},L.enable=function(Se,Ee){L.enabled||(L.enabled=!0,Ai(U,"resize",vl),$||Ai(U,"scroll",qo),pe&&Ai(s,"refreshInit",pe),Se!==!1&&(L.progress=Le=0,Y=ee=le=Ue()),Ee!==!1&&L.refresh())},L.getTween=function(Se){return Se&&P?P.tween:oe},L.setPositions=function(Se,Ee,ve,Oe){if(_){var ht=_.scrollTrigger,ot=_.duration(),Gt=ht.end-ht.start;Se=ht.start+Gt*Se/ot,Ee=ht.start+Gt*Ee/ot}L.refresh(!1,!1,{start:rg(Se,ve&&!!L._startClamp),end:rg(Ee,ve&&!!L._endClamp)},Oe),L.update()},L.adjustPinSpacing=function(Se){if(I&&Se){var Ee=I.indexOf(E.d)+1;I[Ee]=parseFloat(I[Ee])+Se+yi,I[1]=parseFloat(I[1])+Se+yi,Jo(I)}},L.disable=function(Se,Ee){if(Se!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Ee||oe&&oe.pause(),H=0,k&&(k.uncache=1),pe&&Ei(s,"refreshInit",pe),He&&(He.pause(),P.tween&&P.tween.kill()&&(P.tween=0)),!$)){for(var ve=ut.length;ve--;)if(ut[ve].scroller===U&&ut[ve]!==L)return;Ei(U,"resize",vl),$||Ei(U,"scroll",qo)}},L.kill=function(Se,Ee){L.disable(Se,Ee),oe&&!Ee&&oe.kill(),l&&delete op[l];var ve=ut.indexOf(L);ve>=0&&ut.splice(ve,1),ve===en&&yh>0&&en--,ve=0,ut.forEach(function(Oe){return Oe.scroller===L.scroller&&(ve=1)}),ve||tn||yr||(L.scroll.rec=0),n&&(n.scrollTrigger=null,Se&&n.revert({kill:!1}),Ee||n.kill()),O&&[O,z,C,X].forEach(function(Oe){return Oe.parentNode&&Oe.parentNode.removeChild(Oe)}),Tl===L&&(Tl=0),d&&(k&&(k.uncache=1),ve=0,ut.forEach(function(Oe){return Oe.pin===d&&ve++}),ve||(k.spacer=0)),i.onKill&&i.onKill(L)},ut.push(L),L.enable(!1,!1),Ae&&Ae(L),n&&n.add&&!W){var ge=L.update;L.update=function(){L.update=ge,lt.cache++,K||N||L.refresh()},$e.delayedCall(.01,L.update),W=.01,K=N=0}else L.refresh();d&&TM()},s.register=function(i){return Yo||($e=i||wg(),bg()&&window.document&&s.enable(),Yo=gl),Yo},s.defaults=function(i){if(i)for(var n in i)dh[n]=i[n];return dh},s.disable=function(i,n){gl=0,ut.forEach(function(o){return o[n?"kill":"disable"](i)}),Ei(ft,"wheel",qo),Ei(Ct,"scroll",qo),clearInterval(lh),Ei(Ct,"touchcancel",fs),Ei(Rt,"touchstart",fs),uh(Ei,Ct,"pointerdown,touchstart,mousedown",og),uh(Ei,Ct,"pointerup,touchend,mouseup",ag),bh.kill(),hh(Ei);for(var r=0;r<lt.length;r+=3)fh(Ei,lt[r],lt[r+1]),fh(Ei,lt[r],lt[r+2])},s.enable=function(){if(ft=window,Ct=document,Sn=Ct.documentElement,Rt=Ct.body,$e){if(El=$e.utils.toArray,yl=$e.utils.clamp,sp=$e.core.context||fs,Jd=$e.core.suppressOverwrites||fs,hp=ft.history.scrollRestoration||"auto",ap=ft.pageYOffset||0,$e.core.globals("ScrollTrigger",s),Rt){gl=1,$o=document.createElement("div"),$o.style.height="100vh",$o.style.position="absolute",Ng(),xM(),si.register($e),s.isTouch=si.isTouch,vr=si.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),np=si.isTouch===1,Ai(ft,"wheel",qo),cp=[ft,Ct,Sn,Rt],$e.matchMedia?(s.matchMedia=function(h){var u=$e.matchMedia(),f;for(f in h)u.add(f,h[f]);return u},$e.addEventListener("matchMediaInit",function(){Lg(),gp()}),$e.addEventListener("matchMediaRevert",function(){return Ig()}),$e.addEventListener("matchMedia",function(){so(0,1),ho("matchMedia")}),$e.matchMedia().add("(orientation: portrait)",function(){return jd(),jd})):console.warn("Requires GSAP 3.11.0 or later"),jd(),Ai(Ct,"scroll",qo);var i=Rt.hasAttribute("style"),n=Rt.style,r=n.borderTopStyle,o=$e.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Os(Rt),hi.m=Math.round(a.top+hi.sc())||0,ki.m=Math.round(a.left+ki.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),i||(Rt.setAttribute("style",""),Rt.removeAttribute("style")),lh=setInterval(hg,250),$e.delayedCall(.5,function(){return ch=0}),Ai(Ct,"touchcancel",fs),Ai(Rt,"touchstart",fs),uh(Ai,Ct,"pointerdown,touchstart,mousedown",og),uh(Ai,Ct,"pointerup,touchend,mouseup",ag),ip=$e.utils.checkPrefix("transform"),Mh.push(ip),Yo=Hi(),bh=$e.delayedCall(.2,so).pause(),Zo=[Ct,"visibilitychange",function(){var h=ft.innerWidth,u=ft.innerHeight;Ct.hidden?(ig=h,ng=u):(ig!==h||ng!==u)&&vl()},Ct,"DOMContentLoaded",so,ft,"load",so,ft,"resize",vl],hh(Ai),ut.forEach(function(h){return h.enable(0,1)}),l=0;l<lt.length;l+=3)fh(Ei,lt[l],lt[l+1]),fh(Ei,lt[l],lt[l+2])}else if(Ct){var c=function h(){s.enable(),Ct.removeEventListener("DOMContentLoaded",h)};Ct.addEventListener("DOMContentLoaded",c)}}},s.config=function(i){"limitCallbacks"in i&&(Kd=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(lh)||(lh=n)&&setInterval(hg,n),"ignoreMobileResize"in i&&(np=s.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(hh(Ei)||hh(Ai,i.autoRefreshEvents||"none"),yg=(i.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(i,n){var r=Qi(i),o=lt.indexOf(r),a=lo(r);~o&&lt.splice(o,a?6:2),n&&(a?qn.unshift(ft,n,Rt,n,Sn,n):qn.unshift(r,n))},s.clearMatchMedia=function(i){ut.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},s.isInViewport=function(i,n,r){var o=(Mn(i)?Qi(i):i).getBoundingClientRect(),a=o[r?ro:oo]*n||0;return r?o.right-a>0&&o.left+a<ft.innerWidth:o.bottom-a>0&&o.top+a<ft.innerHeight},s.positionInViewport=function(i,n,r){Mn(i)&&(i=Qi(i));var o=i.getBoundingClientRect(),a=o[r?ro:oo],l=n==null?a/2:n in Th?Th[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return r?(o.left+l)/ft.innerWidth:(o.top+l)/ft.innerHeight},s.killAll=function(i){if(ut.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var n=co.killAll||[];co={},n.forEach(function(r){return r()})}},s})();dt.version="3.15.1";dt.saveStyles=function(s){return s?El(s).forEach(function(e){if(e&&e.style){var t=yn.indexOf(e);t>=0&&yn.splice(t,5),yn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),$e.core.getCache(e),sp())}}):yn};dt.revert=function(s,e){return gp(!s,e)};dt.create=function(s,e){return new dt(s,e)};dt.refresh=function(s){return s?vl(!0):(Yo||dt.register())&&so(!0)};dt.update=function(s){return++lt.cache&&Bs(s===!0?2:0)};dt.clearScrollMemory=Dg;dt.maxScroll=function(s,e){return ds(s,e?ki:hi)};dt.getScrollFunc=function(s,e){return Us(Qi(s),e?ki:hi)};dt.getById=function(s){return op[s]};dt.getAll=function(){return ut.filter(function(s){return s.vars.id!=="ScrollSmoother"})};dt.isScrolling=function(){return!!Bn};dt.snapDirectional=mp;dt.addEventListener=function(s,e){var t=co[s]||(co[s]=[]);~t.indexOf(e)||t.push(e)};dt.removeEventListener=function(s,e){var t=co[s],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};dt.batch=function(s,e){var t=[],i={},n=e.interval||.016,r=e.batchMax||1e9,o=function(c,h){var u=[],f=[],d=$e.delayedCall(n,function(){h(u,f),u=[],f=[]}).pause();return function(p){u.length||d.restart(!0),u.push(p.trigger),f.push(p),r<=u.length&&d.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&Gi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Gi(r)&&(r=r(),Ai(dt,"refresh",function(){return r=e.batchMax()})),El(s).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,t.push(dt.create(c))}),t};var gg=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},tp=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(si.isTouch?" pinch-zoom":""):"none",e===Sn&&s(Rt,t)},_h={auto:1,scroll:1},PM=function(e){var t=e.event,i=e.target,n=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||$e.core.getCache(r),a=Hi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Rt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(_h[(l=On(r)).overflowY]||_h[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==i&&!lo(r)&&(_h[(l=On(r)).overflowY]||_h[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Fg=function(e,t,i,n){return si.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&PM,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&Ai(Ct,si.eventTypes[0],xg,!1,!0)},onDisable:function(){return Ei(Ct,si.eventTypes[0],xg,!0)}})},IM=/(input|label|select|textarea)/i,_g,xg=function(e){var t=IM.test(e.target.tagName);(t||_g)&&(e._gsapAllow=!0,_g=t)},LM=function(e){no(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Qi(e.target)||Sn,h=$e.core.globals().ScrollSmoother,u=h&&h.get(),f=vr&&(e.content&&Qi(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),d=Us(c,hi),p=Us(c,ki),g=1,m=(si.isTouch&&ft.visualViewport?ft.visualViewport.scale*ft.visualViewport.width:ft.outerWidth)/ft.innerWidth,x=0,y=Gi(n)?function(){return n(a)}:function(){return n||2.8},w,v,S=Fg(c,e.type,!0,r),M=function(){return v=!1},_=fs,b=fs,T=function(){l=ds(c,hi),b=yl(vr?1:0,l),i&&(_=yl(0,ds(c,ki))),w=ao},E=function(){f._gsap.y=_l(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},F=function(){if(v){requestAnimationFrame(M);var te=_l(a.deltaY/2),G=b(d.v-te);if(f&&G!==d.v+d.offset){d.offset=G-d.v;var L=_l((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",d.cacheID=lt.cache,Bs()}return!0}d.offset&&E(),v=!0},U,D,$,Q,ne=function(){T(),U.isActive()&&U.vars.scrollY>l&&(d()>l?U.progress(1)&&d(l):U.resetTo("scrollY",l))};return f&&$e.set(f,{y:"+=0"}),e.ignoreCheck=function(J){return vr&&J.type==="touchmove"&&F(J)||g>1.05&&J.type!=="touchstart"||a.isGesturing||J.touches&&J.touches.length>1},e.onPress=function(){v=!1;var J=g;g=_l((ft.visualViewport&&ft.visualViewport.scale||1)/m),U.pause(),J!==g&&tp(c,g>1.01?!0:i?!1:"x"),D=p(),$=d(),T(),w=ao},e.onRelease=e.onGestureStart=function(J,te){if(d.offset&&E(),!te)Q.restart(!0);else{lt.cache++;var G=y(),L,pe;i&&(L=p(),pe=L+G*.05*-J.velocityX/.227,G*=gg(p,L,pe,ds(c,ki)),U.vars.scrollX=_(pe)),L=d(),pe=L+G*.05*-J.velocityY/.227,G*=gg(d,L,pe,ds(c,hi)),U.vars.scrollY=b(pe),U.invalidate().duration(G).play(.01),(vr&&U.vars.scrollY>=l||L>=l-1)&&$e.to({},{onUpdate:ne,duration:G})}o&&o(J)},e.onWheel=function(){U._ts&&U.pause(),Hi()-x>1e3&&(w=0,x=Hi())},e.onChange=function(J,te,G,L,pe){if(ao!==w&&T(),te&&i&&p(_(L[2]===te?D+(J.startX-J.x):p()+te-L[1])),G){d.offset&&E();var we=pe[2]===G,Ve=we?$+J.startY-J.y:d()+G-pe[1],le=b(Ve);we&&Ve!==le&&($+=le-Ve),d(le)}(G||te)&&Bs()},e.onEnable=function(){tp(c,i?!1:"x"),dt.addEventListener("refresh",ne),Ai(ft,"resize",ne),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),S.enable()},e.onDisable=function(){tp(c,!0),Ei(ft,"resize",ne),dt.removeEventListener("refresh",ne),S.kill()},e.lockAxis=e.lockAxis!==!1,a=new si(e),a.iOS=vr,vr&&!d()&&d(1),vr&&$e.ticker.add(fs),Q=a._dc,U=$e.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ug(d,d(),function(){return U.pause()})},onUpdate:Bs,onComplete:Q.vars.onComplete}),a};dt.sort=function(s){if(Gi(s))return ut.sort(s);var e=ft.pageYOffset||0;return dt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ft.innerHeight}),ut.sort(s||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};dt.observe=function(s){return new si(s)};dt.normalizeScroll=function(s){if(typeof s>"u")return ji;if(s===!0&&ji)return ji.enable();if(s===!1){ji&&ji.kill(),ji=s;return}var e=s instanceof si?s:LM(s);return ji&&ji.target===e.target&&ji.kill(),lo(e.target)&&(ji=e),e};dt.core={_getVelocityProp:ah,_inputObserver:Fg,_scrollers:lt,_proxies:qn,bridge:{ss:function(){Bn||ho("scrollStart"),Bn=Hi()},ref:function(){return zi}}};wg()&&$e.registerPlugin(dt);var Og="1.3.32";function Gg(s,e,t){return Math.max(s,Math.min(e,t))}function DM(s,e,t){return(1-t)*s+t*e}function NM(s,e,t,i){return DM(s,e,1-Math.exp(-t*i))}function Bg(s,e){return(s%e+e)%e}var UM=.05,FM=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(s){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let t=Gg(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=NM(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<UM&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function OM(s,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,i)},e)}}var BM=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(s,e,{autoResize:t=!0,debounce:i=250}={}){this.wrapper=s,this.content=e,t&&(this.debouncedResize=OM(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Vg=class{events={};emit(s,...e){let t=this.events[s]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{this.events[s]=this.events[s]?.filter(t=>e!==t)}}off(s,e){this.events[s]=this.events[s]?.filter(t=>e!==t)}destroy(){this.events={}}},kg=40,kM=.875,zM=new Set(["button","checkbox","image","reset","submit"]);function HM(s,e){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&zM.has(s.type)?e===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function GM({key:s,shiftKey:e},t,i,n){if(e&&s!==" ")return;let r=t*kM;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:kg};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:kg,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:e?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}var VM=100/6,Mr={passive:!1};function zg(s,e){return s===1?VM:s===2?e:1}var WM=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Vg;constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Mr),this.element.addEventListener("touchstart",this.onTouchStart,Mr),this.element.addEventListener("touchmove",this.onTouchMove,Mr),this.element.addEventListener("touchend",this.onTouchEnd,Mr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Mr),this.element.removeEventListener("touchstart",this.onTouchStart,Mr),this.element.removeEventListener("touchmove",this.onTouchMove,Mr),this.element.removeEventListener("touchend",this.onTouchEnd,Mr)}onTouchStart=s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})};onTouchMove=s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})};onTouchEnd=s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})};onWheel=s=>{let{deltaMode:e}=s,{deltaX:t,deltaY:i}=s,n=zg(e,this.window.width),r=zg(e,this.window.height);t*=n,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:s})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Hg=s=>Math.min(1,1.001-2**(-10*s)),Rl=new WeakMap,Wg=class Xg{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new FM;emitter=new Vg;dimensions;virtualScroll;static get(e){return Rl.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:x,virtualScroll:y,overscroll:w=!0,autoRaf:v=!1,anchors:S=!1,autoToggle:M=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:T=b,stopInertiaOnNavigate:E=!1,respectReducedMotion:F=!0,smoothKeyboard:U=!1}={}){window.lenisVersion=Og,window.lenis||(window.lenis={}),window.lenis.version=Og,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Hg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:p,wheelMultiplier:g,autoResize:m,prevent:x,virtualScroll:y,overscroll:w,autoRaf:v,anchors:S,autoToggle:M,allowNestedScroll:_,naiveDimensions:T,stopInertiaOnNavigate:E,respectReducedMotion:F,smoothKeyboard:U},this.dimensions=new BM(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new WM(i,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Rl.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Rl.get(this.rootElement)===this&&Rl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(HM(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let n=GM(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Bg(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,g=M=>typeof p=="function"&&p?.(M)||M.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),m=d.find(M=>M instanceof HTMLElement&&(g(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:i,deltaY:n})));if(m){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(m)).some(M=>M instanceof HTMLElement&&g(M))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(h)return;let x=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,y=!x&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!x){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let w=n;this.options.gestureOrientation==="both"?w=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(w=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:n)>0||this.animatedScroll===this.limit&&(this._adopter?w:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let v=o&&this.options.syncTouch,S=o&&r.type==="touchend";S&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...v?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=e,p=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let g=null;if(typeof d=="string"?(g=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),g||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(g=d),g){if(this.options.wrapper!==window){let S=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?S.left:S.top}let m=g.getBoundingClientRect(),x=getComputedStyle(g),y=this.isHorizontal?Number.parseFloat(x.scrollMarginLeft):Number.parseFloat(x.scrollMarginTop),w=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof d=="number"){if(d+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let g=d-this.animatedScroll;g>this.limit/2?d-=this.limit:g<-this.limit/2&&(d+=this.limit)}}else d=Gg(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=Hg:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),r&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Rl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Xg({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,u,f,d,p,g;if(n-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(e);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),u=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,d=e.scrollHeight,p=e.clientWidth,g=e.clientHeight,l=f>p,c=d>g,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=p,r.clientHeight=g,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,p=r.clientWidth,g=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",x,y,w,v,S,M;if(m==="horizontal")x=Math.round(e.scrollLeft),y=f-p,w=t,v=o,S=l,M=h;else if(m==="vertical")x=Math.round(e.scrollTop),y=d-g,w=i,v=a,S=c,M=u;else return!1;return!M&&(x>=y||x<=0)?!0:(w>0?x<y:x>0)&&v&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Bg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var bn,Ah;function Yg(s){if(s&&!bn){bn=new AudioContext,Ah=bn.createGain(),Ah.gain.value=.16;let e=bn.createDynamicsCompressor();Ah.connect(e).connect(bn.destination)}bn&&(s?bn.resume():bn.suspend())}var qg={hover:[[4,0,.05,.12]],tab_change:[[0,0,.12,.5],[2,.05,.16,.4]],item_equipped:[[1,0,.12,.7],[3,.07,.22,.6]],medal_earned:[[2,0,.3,.6],[4,.08,.5,.5]],achievement_unlocked:[[0,0,.2,.6],[2,.09,.2,.6],[4,.18,.5,.6]],gate_cleared:[[0,0,.5,.9],[1,.12,.6,.7]],event_complete:[[0,0,.4,.8],[2,.12,.4,.7],[3,.24,.7,.7]],level_up:[[0,0,.5,.9],[1,.13,.5,.8],[2,.26,.5,.8],[4,.39,1.3,.9]]};function Zg(s,e){if(!(!bn||bn.state!=="running"))for(let[t,i,n,r]of qg[s]??qg.hover){let o=bn.createOscillator(),a=bn.createGain(),l=bn.currentTime+i,c=n*e.decay;o.type=e.wave,o.frequency.value=e.root_hz*e.ratios[t%e.ratios.length],a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(r,l+.006),a.gain.exponentialRampToValueAtTime(8e-4,l+c),o.connect(a).connect(Ah),o.start(l),o.stop(l+c+.05)}}var k_=0,rm=1,z_=2;var uc=1,H_=2,Na=3,Cn=0,ri=1,wt=2,js=0,Ua=1,ws=2,om=3,am=4,er=5;var tr=100,G_=101,V_=102,W_=103,X_=104,wo=200,nn=201,q_=202,Y_=203,fc=204,dc=205,Z_=206,$_=207,J_=208,K_=209,Q_=210,j_=211,ex=212,tx=213,ix=214,fu=0,du=1,pu=2,ma=3,mu=4,gu=5,_u=6,xu=7,Zu=0,nx=1,sx=2,Ts=0,pc=1,mc=2,gc=3,_c=4,xc=5,vc=6,To=7;var lm=300,ir=301,Ur=302,yc=303,Mc=304,ga=1e3,zn=1001,_a=1002,Kt=1003,$u=1004;var cm=1005;var Mi=1006,rx=1007;var ns=1008;var fn=1009,hm=1010,um=1011,Fa=1012,Ju=1013,ss=1014,sn=1015,Si=1016,Ku=1017,Qu=1018,Eo=1020,fm=35902,dm=35899,pm=1021,mm=1022,rs=1023,_s=1026,Es=1027,ju=1028,ef=1029,Fr=1030,tf=1031;var nf=1033,Sc=33776,bc=33777,wc=33778,Tc=33779,sf=35840,rf=35841,of=35842,af=35843,lf=36196,cf=37492,hf=37496,uf=37488,ff=37489,Ec=37490,df=37491,pf=37808,mf=37809,gf=37810,_f=37811,xf=37812,vf=37813,yf=37814,Mf=37815,Sf=37816,bf=37817,wf=37818,Tf=37819,Ef=37820,Af=37821,Rf=36492,Cf=36494,Pf=36495,If=36283,Lf=36284,Ac=36285,Df=36286;var kl=2300,vu=2301,cu=2302,Xp=2303,qp=2400,Yp=2401,Zp=2402;var ox=3200;var Rc=0,ax=1,os="",Xt="srgb",zl="srgb-linear",Hl="linear",St="srgb";var hu=7680;var lx=519,cx=512,hx=513,ux=514,gm=515,fx=516,dx=517,_m=518,xm=519,px=35044;var vm="300 es",Hn=2e3,xa=2001;function XM(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var qM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qM.Float16Array=Float16Array);function YM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function va(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mx(){let s=va("canvas");return s.style.display="block",s}var $g={},ya=null;function ym(...s){let e="THREE."+s.shift();ya?ya("log",e,...s):console.log(e,...s)}function gx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function it(...s){s=gx(s);let e="THREE."+s.shift();if(ya)ya("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function st(...s){s=gx(s);let e="THREE."+s.shift();if(ya)ya("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function gs(...s){let e=s.join(" ");e in $g||($g[e]=!0,it(...s))}function _x(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var xx={[fu]:fu,[pu]:_u,[mu]:mu,[ma]:gu,[du]:du,[_u]:pu,[xu]:xu,[gu]:ma},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},Vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uu=Math.PI/180,yu=180/Math.PI;function Oa(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vi[s&255]+Vi[s>>8&255]+Vi[s>>16&255]+Vi[s>>24&255]+"-"+Vi[e&255]+Vi[e>>8&255]+"-"+Vi[e>>16&15|64]+Vi[e>>24&255]+"-"+Vi[t&63|128]+Vi[t>>8&255]+"-"+Vi[t>>16&255]+Vi[t>>24&255]+Vi[i&255]+Vi[i>>8&255]+Vi[i>>16&255]+Vi[i>>24&255]).toLowerCase()}function pt(s,e,t){return Math.max(e,Math.min(t,s))}function ZM(s,e){return(s%e+e)%e}function _p(s,e,t){return(1-t)*s+t*e}function Nf(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Mm(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $M(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Mm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function JM(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Mm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vs=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-r*n),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xp.copy(this).projectOnVector(e),this.sub(xp)}reflect(e){return this.sub(xp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xp=new V,Jg=new vs,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c)}set(e,t,i,n,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],g=n[0],m=n[3],x=n[6],y=n[1],w=n[4],v=n[7],S=n[2],M=n[5],_=n[8];return r[0]=o*g+a*y+l*S,r[3]=o*m+a*w+l*M,r[6]=o*x+a*v+l*_,r[1]=c*g+h*y+u*S,r[4]=c*m+h*w+u*M,r[7]=c*x+h*v+u*_,r[2]=f*g+d*y+p*S,r[5]=f*m+d*w+p*M,r[8]=f*x+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(a*i-n*o)*g,e[3]=f*g,e[4]=(h*t-n*l)*g,e[5]=(n*r-a*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vp.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vp.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vp=new et,Kg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function KM(){let s={enabled:!0,workingColorSpace:zl,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(n.r=Xs(n.r),n.g=Xs(n.g),n.b=Xs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(n.r=da(n.r),n.g=da(n.g),n.b=da(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===os?Hl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[zl]:{primaries:e,whitePoint:i,transfer:Hl,toXYZ:Kg,fromXYZ:Qg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Kg,fromXYZ:Qg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),s}var _t=KM();function Xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function da(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qo,Mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qo===void 0&&(Qo=va("canvas")),Qo.width=e.width,Qo.height=e.height;let n=Qo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Qo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},QM=0,Ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(yp(n[o].image)):r.push(yp(n[o]))}else r=yp(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function yp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var jM=0,Mp=new V,Ri=class s extends xs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=zn,n=zn,r=Mi,o=ns,a=rs,l=fn,c=s.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Oa(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mp).x}get height(){return this.source.getSize(Mp).y}get depth(){return this.source.getSize(Mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=lm;Ri.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(d+1)/2,S=(x+1)/2,M=(h+f)/4,_=(u+g)/4,b=(p+m)/4;return w>v&&w>S?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=M/i,r=_/i):v>S?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=M/n,r=b/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=_/r,n=b/r),this.set(i,n,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ri({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ma(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Su{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Gl=class extends Ri{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Ri{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,o,a,l,c,h,u,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c,h,u,f,d,p,g,m)}set(e,t,i,n,r,o,a,l,c,h,u,f,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=n,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/jo.setFromMatrixColumn(e,0).length(),r=1/jo.setFromMatrixColumn(e,1).length(),o=1/jo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eS,e,tS)}lookAt(e,t,i){let n=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Sr.crossVectors(i,wn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Sr.crossVectors(i,wn)),Sr.normalize(),Rh.crossVectors(wn,Sr),n[0]=Sr.x,n[4]=Rh.x,n[8]=wn.x,n[1]=Sr.y,n[5]=Rh.y,n[9]=wn.y,n[2]=Sr.z,n[6]=Rh.z,n[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],x=i[14],y=i[3],w=i[7],v=i[11],S=i[15],M=n[0],_=n[4],b=n[8],T=n[12],E=n[1],F=n[5],U=n[9],D=n[13],$=n[2],Q=n[6],ne=n[10],J=n[14],te=n[3],G=n[7],L=n[11],pe=n[15];return r[0]=o*M+a*E+l*$+c*te,r[4]=o*_+a*F+l*Q+c*G,r[8]=o*b+a*U+l*ne+c*L,r[12]=o*T+a*D+l*J+c*pe,r[1]=h*M+u*E+f*$+d*te,r[5]=h*_+u*F+f*Q+d*G,r[9]=h*b+u*U+f*ne+d*L,r[13]=h*T+u*D+f*J+d*pe,r[2]=p*M+g*E+m*$+x*te,r[6]=p*_+g*F+m*Q+x*G,r[10]=p*b+g*U+m*ne+x*L,r[14]=p*T+g*D+m*J+x*pe,r[3]=y*M+w*E+v*$+S*te,r[7]=y*_+w*F+v*Q+S*G,r[11]=y*b+w*U+v*ne+S*L,r[15]=y*T+w*D+v*J+S*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15],y=l*d-c*f,w=a*d-c*u,v=a*f-l*u,S=o*d-c*h,M=o*f-l*h,_=o*u-a*h;return t*(g*y-m*w+x*v)-i*(p*y-m*S+x*M)+n*(p*w-g*S+x*_)-r*(p*v-g*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],y=t*a-i*o,w=t*l-n*o,v=t*c-r*o,S=i*l-n*a,M=i*c-r*a,_=n*c-r*l,b=h*g-u*p,T=h*m-f*p,E=h*x-d*p,F=u*m-f*g,U=u*x-d*g,D=f*x-d*m,$=y*D-w*U+v*F+S*E-M*T+_*b;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/$;return e[0]=(a*D-l*U+c*F)*Q,e[1]=(n*U-i*D-r*F)*Q,e[2]=(g*_-m*M+x*S)*Q,e[3]=(f*M-u*_-d*S)*Q,e[4]=(l*E-o*D-c*T)*Q,e[5]=(t*D-n*E+r*T)*Q,e[6]=(m*v-p*_-x*w)*Q,e[7]=(h*_-f*v+d*w)*Q,e[8]=(o*U-a*E+c*b)*Q,e[9]=(i*E-t*U-r*b)*Q,e[10]=(p*M-g*v+x*y)*Q,e[11]=(u*v-h*M-d*y)*Q,e[12]=(a*T-o*F-l*b)*Q,e[13]=(t*F-i*T+n*b)*Q,e[14]=(g*w-p*S-m*y)*Q,e[15]=(h*S-u*w+f*y)*Q,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,g=o*h,m=o*u,x=a*u,y=l*c,w=l*h,v=l*u,S=i.x,M=i.y,_=i.z;return n[0]=(1-(g+x))*S,n[1]=(d+v)*S,n[2]=(p-w)*S,n[3]=0,n[4]=(d-v)*M,n[5]=(1-(f+x))*M,n[6]=(m+y)*M,n[7]=0,n[8]=(p+w)*_,n[9]=(m-y)*_,n[10]=(1-(f+g))*_,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=jo.set(n[0],n[1],n[2]).length(),a=jo.set(n[4],n[5],n[6]).length(),l=jo.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,u=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=Hn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Hn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===xa)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jo=new V,Yn=new Et,eS=new V(0,0,0),tS=new V(1,1,1),Sr=new V,Rh=new V,wn=new V,jg=new Et,e_=new vs,ys=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return e_.setFromEuler(this),this.setFromQuaternion(e_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iS=0,t_=new V,ea=new vs,ks=new Et,Ch=new V,Cl=new V,nS=new V,sS=new vs,i_=new V(1,0,0),n_=new V(0,1,0),s_=new V(0,0,1),r_={type:"added"},rS={type:"removed"},ta={type:"childadded",child:null},Sp={type:"childremoved",child:null},bp=!0,wp=!0,Ci=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iS++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new ys,i=new vs,n=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Et},normalMatrix:{value:new et}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=bp,this.matrixWorldAutoUpdate=wp,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(i_,e)}rotateY(e){return this.rotateOnAxis(n_,e)}rotateZ(e){return this.rotateOnAxis(s_,e)}translateOnAxis(e,t){return t_.copy(e).applyQuaternion(this.quaternion),this.position.add(t_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(i_,e)}translateY(e){return this.translateOnAxis(n_,e)}translateZ(e){return this.translateOnAxis(s_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ch.copy(e):Ch.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(Cl,Ch,this.up):ks.lookAt(Ch,Cl,this.up),this.quaternion.setFromRotationMatrix(ks),n&&(ks.extractRotation(n.matrixWorld),ea.setFromRotationMatrix(ks),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r_),ta.child=e,this.dispatchEvent(ta),ta.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rS),Sp.child=e,this.dispatchEvent(Sp),Sp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r_),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,e,nS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,sS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wp=e}};Ci.DEFAULT_UP=new V(0,1,0);var mt=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},oS={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oS)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Tp(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=_t.workingColorSpace){if(e=ZM(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Tp(o,r,e+1/3),this.g=Tp(o,r,e),this.b=Tp(o,r,e-1/3)}return _t.colorSpaceToWorking(this,n),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=vx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return _t.workingToColorSpace(Wi.copy(this),e),Math.round(pt(Wi.r*255,0,255))*65536+Math.round(pt(Wi.g*255,0,255))*256+Math.round(pt(Wi.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Wi.copy(this),t);let i=Wi.r,n=Wi.g,r=Wi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Wi.copy(this),t),e.r=Wi.r,e.g=Wi.g,e.b=Wi.b,e}getStyle(e=Xt){_t.workingToColorSpace(Wi.copy(this),e);let t=Wi.r,i=Wi.g,n=Wi.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(uo),Zn.s===0&&(Zn.h=uo.h),uo.s===0&&(uo.h=Zn.h);let i=_p(Zn.h,uo.h,t),n=_p(Zn.s,uo.s,t),r=_p(Zn.l,uo.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new Ie;Ie.NAMES=vx;var Qn=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new V,zs=new V,Ep=new V,Hs=new V,ia=new V,na=new V,o_=new V,Ap=new V,Rp=new V,Cp=new V,Pp=new Pt,Ip=new Pt,Lp=new Pt,Er=class s{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),$n.subVectors(e,t),n.cross($n);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){$n.subVectors(n,t),zs.subVectors(i,t),Ep.subVectors(e,t);let o=$n.dot($n),a=$n.dot(zs),l=$n.dot(Ep),c=zs.dot(zs),h=zs.dot(Ep),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,i,n,r,o,a,l){return this.getBarycoord(e,t,i,n,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(o,Hs.y),l.addScaledVector(a,Hs.z),l)}static getInterpolatedAttribute(e,t,i,n,r,o){return Pp.setScalar(0),Ip.setScalar(0),Lp.setScalar(0),Pp.fromBufferAttribute(e,t),Ip.fromBufferAttribute(e,i),Lp.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Pp,r.x),o.addScaledVector(Ip,r.y),o.addScaledVector(Lp,r.z),o}static isFrontFacing(e,t,i,n){return $n.subVectors(i,t),zs.subVectors(e,t),$n.cross(zs).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),$n.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;ia.subVectors(n,i),na.subVectors(r,i),Ap.subVectors(e,i);let l=ia.dot(Ap),c=na.dot(Ap);if(l<=0&&c<=0)return t.copy(i);Rp.subVectors(e,n);let h=ia.dot(Rp),u=na.dot(Rp);if(h>=0&&u<=h)return t.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ia,o);Cp.subVectors(e,r);let d=ia.dot(Cp),p=na.dot(Cp);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(na,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return o_.subVectors(r,n),a=(u-h)/(u-h+(d-p)),t.copy(n).addScaledVector(o_,a);let x=1/(m+g+f);return o=g*x,a=f*x,t.copy(i).addScaledVector(ia,o).addScaledVector(na,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ph.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ph.copy(i.boundingBox)),Ph.applyMatrix4(e.matrixWorld),this.union(Ph)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pl),Ih.subVectors(this.max,Pl),sa.subVectors(e.a,Pl),ra.subVectors(e.b,Pl),oa.subVectors(e.c,Pl),!Dp(aS,sa,ra,oa,Ih)))return!1;br.subVectors(ra,sa),wr.subVectors(oa,ra),fo.subVectors(sa,oa);let t=[0,-br.z,br.y,0,-wr.z,wr.y,0,-fo.z,fo.y,br.z,0,-br.x,wr.z,0,-wr.x,fo.z,0,-fo.x,-br.y,br.x,0,-wr.y,wr.x,0,-fo.y,fo.x,0];return Dp(t,sa,ra,oa,Ih)?(Lh.crossVectors(br,wr),t=[Lh.x,Lh.y,Lh.z],Dp(t,sa,ra,oa,Ih)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gs=[new V,new V,new V,new V,new V,new V,new V,new V],Jn=new V,Ph=new Ms,sa=new V,ra=new V,oa=new V,br=new V,wr=new V,fo=new V,Pl=new V,Ih=new V,Lh=new V,po=new V,aS=[1,0,0,0,1,0,0,0,1];function Dp(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){po.fromArray(s,r);let a=n.x*Math.abs(po.x)+n.y*Math.abs(po.y)+n.z*Math.abs(po.z),l=e.dot(po),c=t.dot(po),h=i.dot(po);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fi=new V,Dh=new ae,lS=0,Jt=class extends xs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=px,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Mm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dh.fromBufferAttribute(this,t),Dh.applyMatrix3(e),this.setXY(t,Dh.x,Dh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$M(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):JM(e,this.array)}};var wa=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},cS=new Ms,Il=new V,Np=new V,Ss=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cS.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Il.subVectors(e,this.center);let t=Il.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Il,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Np.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Il.copy(e.center).add(Np)),this.expandByPoint(Il.copy(e.center).sub(Np))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hS=0,kn=new Et,Up=new Ci,aa=new V,Tn=new Ms,Ll=new Ms,ps=new V,Nh=new V,Uh=new V,Mt=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(XM(e)?Ta:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Up.lookAt(e),Up.updateMatrix(),this.applyMatrix4(Up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nh.addVectors(this.boundingBox.min,Tn.min),Uh.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Nh),this.boundingBox.expandByPoint(Uh)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ll.setFromBufferAttribute(a),this.morphTargetsRelative?(Nh.addVectors(Tn.min,Ll.min),Uh.addVectors(Tn.max,Ll.max),Tn.expandByPoint(Nh),Tn.expandByPoint(Uh)):(Tn.expandByPoint(Ll.min),Tn.expandByPoint(Ll.max))}Tn.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)ps.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ps));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ps.fromBufferAttribute(a,c),l&&(aa.fromBufferAttribute(e,c),ps.add(aa)),n=Math.max(n,i.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new V,l[T]=new V;let h=new V,u=new V,f=new V,d=new ae,p=new ae,g=new ae,m=new V,x=new V;function y(T,E,F){c[T]=c[E]=c[F]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,F),u.sub(h),f.sub(h),p.sub(d),g.sub(d);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[T].add(m),a[E].add(m),a[F].add(m),l[T].add(x),l[E].add(x),l[F].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,E=w.length;T<E;++T){let F=w[T],U=F.start,D=F.count;for(let $=U,Q=Math.min(e.count,U+D);$<Q;$+=3)y(e.getX($+0),e.getX($+1),e.getX($+2))}let v=new V,S=new V,M=new V,_=new V;function b(T){M.fromBufferAttribute(n,T),_.copy(M);let E=a[T];v.copy(E),v.sub(M.multiplyScalar(M.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),S.crossVectors(_,E);let U=S.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,U)}for(let T=0,E=i.count;T<E;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Jt(f,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fp=new V,uS=new V,fS=new et,Kn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Fp.subVectors(i,t).cross(uS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Fp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fS.getNormalMatrix(e),n=this.coplanarPoint(Fp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dS=0,jn=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=Ua,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hu,this.stencilZFail=hu,this.stencilZPass=hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Kn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vs=new V,Op=new V,Fh=new V,Oh=new V,_o=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Op.copy(e).add(t).multiplyScalar(.5),Fh.copy(t).sub(e).normalize(),Oh.copy(this.origin).sub(Op);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fh),a=Oh.dot(this.direction),l=-Oh.dot(Fh),c=Oh.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Op).addScaledVector(Fh,f),d}intersectSphere(e,t){if(e.radius<0)return null;Vs.subVectors(e.center,this.origin);let i=Vs.dot(this.direction),n=Vs.dot(Vs)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,x=i.x-o.x,y=i.y-o.y,w=i.z-o.z,v=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,b,T,E,F,U,D,$,Q,ne,J,te;if(v>=S&&v>=M?(T=l,U=u,Q=p,te=x,l>=0?(_=c,b=h,E=f,F=d,D=g,$=m,ne=y,J=w):(_=h,b=c,E=d,F=f,D=m,$=g,ne=w,J=y)):S>=M?(T=c,U=f,Q=g,te=y,c>=0?(_=h,b=l,E=d,F=u,D=m,$=p,ne=w,J=x):(_=l,b=h,E=u,F=d,D=p,$=m,ne=x,J=w)):(T=h,U=d,Q=m,te=w,h>=0?(_=l,b=c,E=u,F=f,D=p,$=g,ne=x,J=y):(_=c,b=l,E=f,F=u,D=g,$=p,ne=y,J=x)),T===0)return null;let G=_/T,L=b/T,pe=1/T,we=E-G*U,Ve=F-L*U,le=D-G*Q,Me=$-L*Q,Le=ne-G*te,Ue=J-L*te,P=Le*Me-Ue*le,k=we*Ue-Ve*Le,B=le*Ve-Me*we;if(n){if(P<0||k<0||B<0)return null}else if((P<0||k<0||B<0)&&(P>0||k>0||B>0))return null;let Y=P+k+B;if(Y===0)return null;let ee=pe*(P*U+k*Q+B*te);return(Y>0?ee<0:ee>0)?null:this.at(ee/Y,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},a_=new Et,mo=new _o,Bh=new Ss,l_=new V,kh=new V,zh=new V,Hh=new V,c_=new V,h_=new V,u_=new V,Gh=new ae,Vh=new ae,Wh=new ae,Bp=new Pt,Xh=new Pt,f_=new V,qh=new V,Xe=class extends Ci{constructor(e=new Mt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Bp.fromBufferAttribute(o[c],t),a?Xh.addScaledVector(Bp,u):Xh.addScaledVector(Bp.sub(i),u))}i.add(Xh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bh.copy(i.boundingSphere),Bh.applyMatrix4(r),mo.copy(e.ray).recast(e.near),!(Bh.containsPoint(mo.origin)===!1&&(mo.intersectSphere(Bh,l_)===null||mo.origin.distanceToSquared(l_)>(e.far-e.near)**2))&&(a_.copy(r).invert(),mo.copy(e.ray).applyMatrix4(a_),!(i.boundingBox!==null&&mo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mo)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=w;v<S;v+=3){let M=a.getX(v),_=a.getX(v+1),b=a.getX(v+2);n=Yh(this,x,e,i,c,h,u,M,_,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);n=Yh(this,o,e,i,c,h,u,y,w,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=w;v<S;v+=3){let M=v,_=v+1,b=v+2;n=Yh(this,x,e,i,c,h,u,M,_,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=m,w=m+1,v=m+2;n=Yh(this,o,e,i,c,h,u,y,w,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function pS(s,e,t,i,n,r,o,a){let l;if(e.side===ri?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,e.side===Cn,a),l===null)return null;qh.copy(a),qh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qh);return c<t.near||c>t.far?null:{distance:c,point:qh.clone(),object:s}}function Yh(s,e,t,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,kh),s.getVertexAttribute("position",l,zh),s.getVertexAttribute("position",c,Hh);let h=pS(s,e,t,i,kh,zh,Hh,f_);if(h){let u=new V;Er.getBarycoord(f_,kh,zh,Hh,u),n&&(s.getVertexAttribute("uv",a,Gh),s.getVertexAttribute("uv",l,Vh),s.getVertexAttribute("uv",c,Wh),h.uv=new ae().addScaledVector(Gh,u.x).addScaledVector(Vh,u.y).addScaledVector(Wh,u.z)),r&&(s.getVertexAttribute("uv1",a,Gh),s.getVertexAttribute("uv1",l,Vh),s.getVertexAttribute("uv1",c,Wh),h.uv1=new ae().addScaledVector(Gh,u.x).addScaledVector(Vh,u.y).addScaledVector(Wh,u.z)),o&&(s.getVertexAttribute("normal",a,c_),s.getVertexAttribute("normal",l,h_),s.getVertexAttribute("normal",c,u_),h.normal=new V().addScaledVector(c_,u.x).addScaledVector(h_,u.y).addScaledVector(u_,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Er.getNormal(kh,zh,Hh,f.normal),h.face=f,h.barycoord=u}return h}var Vl=class extends Ri{constructor(e=null,t=1,i=1,n,r,o,a,l,c=Kt,h=Kt,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends Jt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new Et,d_=new Et,Zh=[],p_=new Ms,mS=new Et,Dl=new Xe,Nl=new Ss,Wl=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),p_.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(p_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),Nl.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Dl.geometry=this.geometry,Dl.material=this.material,Dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(i),e.ray.intersectsSphere(Nl)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,la),d_.multiplyMatrices(i,la),Dl.matrixWorld=d_,Dl.raycast(e,Zh);for(let o=0,a=Zh.length;o<a;o++){let l=Zh[o];l.instanceId=r,l.object=this,t.push(l)}Zh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vl(new Float32Array(n*this.count),n,this.count,ju,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},go=new Ss,gS=new ae(.5,.5),$h=new V,Ar=class{constructor(e=new Kn,t=new Kn,i=new Kn,n=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],y=r[12],w=r[13],v=r[14],S=r[15];if(n[0].setComponents(c-o,d-h,x-p,S-y).normalize(),n[1].setComponents(c+o,d+h,x+p,S+y).normalize(),n[2].setComponents(c+a,d+u,x+g,S+w).normalize(),n[3].setComponents(c-a,d-u,x-g,S-w).normalize(),i)n[4].setComponents(l,f,m,v).normalize(),n[5].setComponents(c-l,d-f,x-m,S-v).normalize();else if(n[4].setComponents(c-l,d-f,x-m,S-v).normalize(),t===Hn)n[5].setComponents(c+l,d+f,x+m,S+v).normalize();else if(t===xa)n[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),go.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),go.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(go)}intersectsSprite(e){go.center.set(0,0,0);let t=gS.distanceTo(e.center);return go.radius=.7071067811865476+t,go.applyMatrix4(e.matrixWorld),this.intersectsSphere(go)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if($h.x=n.normal.x>0?e.max.x:e.min.x,$h.y=n.normal.y>0?e.max.y:e.min.y,$h.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint($h)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m_=new Et,wu=class s{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];m_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ar),i[n].setFromProjectionMatrix(m_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Ar),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var xo=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tu=new V,Eu=new V,g_=new Et,Ul=new _o,Jh=new Ss,kp=new V,__=new V,Au=class extends Ci{constructor(e=new Mt,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Tu.fromBufferAttribute(t,n-1),Eu.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Tu.distanceTo(Eu);e.setAttribute("lineDistance",new nt(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jh.copy(i.boundingSphere),Jh.applyMatrix4(n),Jh.radius+=r,e.ray.intersectsSphere(Jh)===!1)return;g_.copy(n).invert(),Ul.copy(e.ray).applyMatrix4(g_);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=h.getX(g),y=h.getX(g+1),w=Kh(this,e,Ul,l,x,y,g);w&&t.push(w)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=Kh(this,e,Ul,l,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=Kh(this,e,Ul,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Kh(this,e,Ul,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kh(s,e,t,i,n,r,o){let a=s.geometry.attributes.position;if(Tu.fromBufferAttribute(a,n),Eu.fromBufferAttribute(a,r),t.distanceSqToSegment(Tu,Eu,kp,__)>i)return;kp.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(kp);if(!(c<e.near||c>e.far))return{distance:c,point:__.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var x_=new V,v_=new V,Rr=class extends Au{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)x_.fromBufferAttribute(t,n),v_.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+x_.distanceTo(v_);e.setAttribute("lineDistance",new nt(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ru=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},y_=new Et,$p=new _o,Qh=new Ss,jh=new V,qs=class extends Ci{constructor(e=new Mt,t=new Ru){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qh.copy(i.boundingSphere),Qh.applyMatrix4(n),Qh.radius+=r,e.ray.intersectsSphere(Qh)===!1)return;y_.copy(n).invert(),$p.copy(e.ray).applyMatrix4(y_);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let m=c.getX(p);jh.fromBufferAttribute(u,m),M_(jh,m,l,n,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++)jh.fromBufferAttribute(u,p),M_(jh,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function M_(s,e,t,i,n,r,o){let a=$p.distanceSqToPoint(s);if(a<t){let l=new V;$p.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xl=class extends Ri{constructor(e=[],t=ir,i,n,r,o,a,l,c,h){super(e,t,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gn=class extends Ri{constructor(e,t,i,n,r,o,a,l,c){super(e,t,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends Ri{constructor(e,t,i=ss,n,r,o,a=Kt,l=Kt,c,h=_s,u=1){if(h!==_s&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ql=class extends Ys{constructor(e,t=ss,i=ir,n,r,o=Kt,a=Kt,l,c=_s){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yl=class extends Ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class s extends Mt{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,n,o,2),p("x","z","y",1,-1,e,i,-t,n,o,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(g,m,x,y,w,v,S,M,_,b,T){let E=v/_,F=S/b,U=v/2,D=S/2,$=M/2,Q=_+1,ne=b+1,J=0,te=0,G=new V;for(let L=0;L<ne;L++){let pe=L*F-D;for(let we=0;we<Q;we++){let Ve=we*E-U;G[g]=Ve*y,G[m]=pe*w,G[x]=$,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[x]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(we/_),u.push(1-L/b),J+=1}}for(let L=0;L<b;L++)for(let pe=0;pe<_;pe++){let we=f+pe+Q*L,Ve=f+pe+Q*(L+1),le=f+(pe+1)+Q*(L+1),Me=f+(pe+1)+Q*L;l.push(we,Ve,Me),l.push(Ve,le,Me),te+=6}a.addGroup(d,te,T),d+=te,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zl=class s extends Mt{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,g=n+1,m=new V,x=new V;for(let y=0;y<=p;y++){let w=0,v=0,S=0,M=0;if(y<=i){let T=y/i,E=T*Math.PI/2;v=-h-e*Math.cos(E),S=e*Math.sin(E),M=-e*Math.cos(E),w=T*u}else if(y<=i+r){let T=(y-i)/r;v=-h+T*t,S=e,M=0,w=u+T*f}else{let T=(y-i-r)/i,E=T*Math.PI/2;v=h+e*Math.sin(E),S=e*Math.cos(E),M=e*Math.sin(E),w=u+f+T*u}let _=Math.max(0,Math.min(1,w/d)),b=0;y===0?b=-.5/n:y===p&&(b=.5/n);for(let T=0;T<=n;T++){let E=T/n,F=E*Math.PI*2,U=Math.sin(F),D=Math.cos(F);x.x=-S*D,x.y=v,x.z=S*U,a.push(x.x,x.y,x.z),m.set(-S*D,M,S*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+b,_)}if(y>0){let T=(y-1)*g;for(let E=0;E<n;E++){let F=T+E,U=T+E+1,D=y*g+E,$=y*g+E+1;o.push(F,U,D),o.push(U,$,D)}}}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var kt=class s extends Mt{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],m=i/2,x=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function y(){let v=new V,S=new V,M=0,_=(t-e)/i;for(let b=0;b<=r;b++){let T=[],E=b/r,F=E*(t-e)+e;for(let U=0;U<=n;U++){let D=U/n,$=D*l+a,Q=Math.sin($),ne=Math.cos($);S.x=F*Q,S.y=-E*i+m,S.z=F*ne,u.push(S.x,S.y,S.z),v.set(Q,_,ne).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-E),T.push(p++)}g.push(T)}for(let b=0;b<n;b++)for(let T=0;T<r;T++){let E=g[T][b],F=g[T+1][b],U=g[T+1][b+1],D=g[T][b+1];(e>0||T!==0)&&(h.push(E,F,D),M+=3),(t>0||T!==r-1)&&(h.push(F,U,D),M+=3)}c.addGroup(x,M,0),x+=M}function w(v){let S=p,M=new ae,_=new V,b=0,T=v===!0?e:t,E=v===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),p++;let F=p;for(let U=0;U<=n;U++){let $=U/n*l+a,Q=Math.cos($),ne=Math.sin($);_.x=T*ne,_.y=m*E,_.z=T*Q,u.push(_.x,_.y,_.z),f.push(0,E,0),M.x=Q*.5+.5,M.y=ne*.5*E+.5,d.push(M.x,M.y),p++}for(let U=0;U<n;U++){let D=S+U,$=F+U;v===!0?h.push($,$+1,D):h.push($+1,$,D),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zs=class s extends kt{constructor(e=1,t=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cu=class s extends Mt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new V,v=new V,S=new V;for(let M=0;M<t.length;M+=3)d(t[M+0],w),d(t[M+1],v),d(t[M+2],S),l(w,v,S,y)}function l(y,w,v,S){let M=S+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let T=y.clone().lerp(v,b/M),E=w.clone().lerp(v,b/M),F=M-b;for(let U=0;U<=F;U++)U===0&&b===M?_[b][U]=T:_[b][U]=T.clone().lerp(E,U/F)}for(let b=0;b<M;b++)for(let T=0;T<2*(M-b)-1;T++){let E=Math.floor(T/2);T%2===0?(f(_[b][E+1]),f(_[b+1][E]),f(_[b][E])):(f(_[b][E+1]),f(_[b+1][E+1]),f(_[b+1][E]))}}function c(y){let w=new V;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new V;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=m(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],S=o[y+4],M=Math.max(w,v,S),_=Math.min(w,v,S);M>.9&&_<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,w){let v=y*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function p(){let y=new V,w=new V,v=new V,S=new V,M=new ae,_=new ae,b=new ae;for(let T=0,E=0;T<r.length;T+=9,E+=6){y.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),S.copy(y).add(w).add(v).divideScalar(3);let F=m(S);g(M,E+0,y,F),g(_,E+2,w,F),g(b,E+4,v,F)}}function g(y,w,v,S){S<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var eu=new V,tu=new V,zp=new V,iu=new Er,Aa=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(uu*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:x}=iu;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),iu.getNormal(zp),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let w=(y+1)%3,v=u[y],S=u[w],M=iu[h[y]],_=iu[h[w]],b=`${v}_${S}`,T=`${S}_${v}`,E=f.get(T);E?(zp.dot(E.normal)<=r&&(d.push(M.x,M.y,M.z),d.push(_.x,_.y,_.z)),f.set(T,null)):f.has(b)||f.set(b,{index0:c[y],index1:c[w],normal:zp.clone()})}}for(let p of f.values())if(p){let{index0:g,index1:m}=p;eu.fromBufferAttribute(a,g),tu.fromBufferAttribute(a,m),d.push(eu.x,eu.y,eu.z),d.push(tu.x,tu.y,tu.z)}this.setAttribute("position",new nt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=t||(o.isVector2?new ae:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,n=[],r=[],o=[],a=new V,l=new Et;for(let d=0;d<=e;d++){let p=d/e;n[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,n[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends An{constructor(e=0,t=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pu=class extends Ra{constructor(e,t,i,n,r,o){super(e,t,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sm(){let s=0,e=0,t=0,i=0;function n(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+i*a}}}var S_=new V,b_=new V,Hp=new Sm,Gp=new Sm,Vp=new Sm,$s=class extends An{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new V){let i=t,n=this.points,r=n.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(b_.subVectors(n[0],n[1]).add(n[0]),c=b_);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(S_.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=S_),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Hp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,m),Gp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,m),Vp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Hp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Hp.calc(l),Gp.calc(l),Vp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w_(s,e,t,i,n){let r=(i-e)*.5,o=(n-t)*.5,a=s*s,l=s*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*s+t}function _S(s,e){let t=1-s;return t*t*e}function xS(s,e){return 2*(1-s)*s*e}function vS(s,e){return s*s*e}function Ol(s,e,t,i){return _S(s,e)+xS(s,t)+vS(s,i)}function yS(s,e){let t=1-s;return t*t*t*e}function MS(s,e){let t=1-s;return 3*t*t*s*e}function SS(s,e){return 3*(1-s)*s*s*e}function bS(s,e){return s*s*s*e}function Bl(s,e,t,i,n){return yS(s,e)+MS(s,t)+SS(s,i)+bS(s,n)}var $l=class extends An{constructor(e=new ae,t=new ae,i=new ae,n=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ae){let i=t,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bl(e,n.x,r.x,o.x,a.x),Bl(e,n.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends An{constructor(e=new V,t=new V,i=new V,n=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new V){let i=t,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bl(e,n.x,r.x,o.x,a.x),Bl(e,n.y,r.y,o.y,a.y),Bl(e,n.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends An{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends An{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends An{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,n=this.v0,r=this.v1,o=this.v2;return i.set(Ol(e,n.x,r.x,o.x),Ol(e,n.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends An{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,n=this.v0,r=this.v1,o=this.v2;return i.set(Ol(e,n.x,r.x,o.x),Ol(e,n.y,r.y,o.y),Ol(e,n.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,n=this.points,r=(n.length-1)*e,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(w_(a,l.x,c.x,h.x,u.x),w_(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ae().fromArray(n))}return this}},Du=Object.freeze({__proto__:null,ArcCurve:Pu,CatmullRomCurve3:$s,CubicBezierCurve:$l,CubicBezierCurve3:Iu,EllipseCurve:Ra,LineCurve:Jl,LineCurve3:Lu,QuadraticBezierCurve:Kl,QuadraticBezierCurve3:Ql,SplineCurve:jl}),Nu=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Du[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Du[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bs=class extends Nu{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Jl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Kl(this.currentPoint.clone(),new ae(e,t),new ae(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,o){let a=new $l(this.currentPoint.clone(),new ae(e,t),new ae(i,n),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new jl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,r,o),this}absarc(e,t,i,n,r,o){return this.absellipse(e,t,i,i,n,r,o),this}ellipse(e,t,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,o,a,l),this}absellipse(e,t,i,n,r,o,a,l){let c=new Ra(e,t,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends bs{constructor(e){super(e),this.uuid=Oa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new bs().fromJSON(n))}return this}};function wS(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=yx(s,0,n,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=CS(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let f=t;f<n;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ec(r,o,t,a,l,c,0),o}function yx(s,e,t,i,n){let r;if(n===zS(s,e,t,i)>0)for(let o=e;o<t;o+=i)r=T_(o/i|0,s[o],s[o+1],r);else for(let o=t-i;o>=e;o-=i)r=T_(o/i|0,s[o],s[o+1],r);return r&&Ca(r,r.next)&&(ic(r),r=r.next),r}function vo(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||$t(t.prev,t,t.next)===0)){if(ic(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ec(s,e,t,i,n,r,o){if(!s)return;!o&&r&&NS(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?ES(s,i,n,r):TS(s)){e.push(l.i,s.i,c.i),ic(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=AS(vo(s),e),ec(s,e,t,i,n,r,2)):o===2&&RS(s,e,t,i,n,r):ec(vo(s),e,t,i,n,r,1);break}}}function TS(s){let e=s.prev,t=s,i=s.next;if($t(e,t,i)>=0)return!1;let n=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),f=Math.max(n,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Fl(n,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ES(s,e,t,i){let n=s.prev,r=s,o=s.next;if($t(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),g=Math.max(a,l,c),m=Math.max(h,u,f),x=Jp(d,p,e,t,i),y=Jp(g,m,e,t,i),w=s.prevZ,v=s.nextZ;for(;w&&w.z>=x&&v&&v.z<=y;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==n&&w!==o&&Fl(a,h,l,u,c,f,w.x,w.y)&&$t(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&Fl(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==n&&w!==o&&Fl(a,h,l,u,c,f,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&Fl(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function AS(s,e){let t=s;do{let i=t.prev,n=t.next.next;!Ca(i,n)&&Sx(i,t,t.next,n)&&tc(i,n)&&tc(n,i)&&(e.push(i.i,t.i,n.i),ic(t),ic(t.next),t=s=n),t=t.next}while(t!==s);return vo(t)}function RS(s,e,t,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&OS(o,a)){let l=bx(o,a);o=vo(o,o.next),l=vo(l,l.next),ec(o,e,t,i,n,r,0),ec(l,e,t,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function CS(s,e,t,i){let n=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:s.length,c=yx(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(FS(c))}n.sort(PS);for(let r=0;r<n.length;r++)t=IS(n[r],t);return t}function PS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function IS(s,e){let t=LS(s,e);if(!t)return e;let i=bx(t,s);return vo(i,i.next),vo(t,t.next)}function LS(s,e){let t=e,i=s.x,n=s.y,r=-1/0,o;if(Ca(s,t))return t;do{if(Ca(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Mx(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);tc(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&DS(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function DS(s,e){return $t(s.prev,s,e.prev)<0&&$t(e.next,s,s.next)<0}function NS(s,e,t,i){let n=s;do n.z===0&&(n.z=Jp(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,US(n)}function US(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,t*=2}while(e>1);return s}function Jp(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function FS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Mx(s,e,t,i,n,r,o,a){return(n-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(n-o)*(i-a)}function Fl(s,e,t,i,n,r,o,a){return!(s===o&&e===a)&&Mx(s,e,t,i,n,r,o,a)}function OS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!BS(s,e)&&(tc(s,e)&&tc(e,s)&&kS(s,e)&&($t(s.prev,s,e.prev)||$t(s,e.prev,e))||Ca(s,e)&&$t(s.prev,s,s.next)>0&&$t(e.prev,e,e.next)>0)}function $t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ca(s,e){return s.x===e.x&&s.y===e.y}function Sx(s,e,t,i){let n=su($t(s,e,t)),r=su($t(s,e,i)),o=su($t(t,i,s)),a=su($t(t,i,e));return!!(n!==r&&o!==a||n===0&&nu(s,t,e)||r===0&&nu(s,i,e)||o===0&&nu(t,s,i)||a===0&&nu(t,e,i))}function nu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function su(s){return s>0?1:s<0?-1:0}function BS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function tc(s,e){return $t(s.prev,s,s.next)<0?$t(s,e,s.next)>=0&&$t(s,s.prev,e)>=0:$t(s,e,s.prev)<0||$t(s,s.next,e)<0}function kS(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function bx(s,e){let t=Kp(s.i,s.x,s.y),i=Kp(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function T_(s,e,t,i){let n=Kp(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ic(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zS(s,e,t,i){let n=0;for(let r=e,o=t-i;r<t;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var Qp=class{static triangulate(e,t,i=2){return wS(e,t,i)}},En=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];E_(e),A_(i,e);let o=e.length;t.forEach(E_);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,A_(i,t[l]);let a=Qp.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function E_(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function A_(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Js=class s extends Mt{constructor(e=new es([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(n,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:HS,w,v=!1,S,M,_,b;if(x){w=x.getSpacedPoints(h),v=!0,f=!1;let N=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,N),M=new V,_=new V,b=new V}f||(m=0,d=0,p=0,g=0);let T=a.extractPoints(c),E=T.shape,F=T.holes;!En.isClockWise(E)&&(E=E.reverse());for(let N=0,O=F.length;N<O;N++){let z=F[N];En.isClockWise(z)&&(F[N]=z.reverse())}function D(N){let z=10000000000000001e-36,C=N[0];for(let X=1;X<=N.length;X++){let se=X%N.length,ue=N[se],W=ue.x-C.x,Z=ue.y-C.y,_e=W*W+Z*Z,q=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(C.x),Math.abs(C.y)),Ye=z*q*q;if(_e<=Ye){N.splice(se,1),X--;continue}C=ue}}D(E),F.forEach(D);let $=F.length,Q=E;for(let N=0;N<$;N++){let O=F[N];E=E.concat(O)}function ne(N,O,z){return O||st("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(O,z)}let J=E.length;function te(N,O,z){let C,X,se,ue=N.x-O.x,W=N.y-O.y,Z=z.x-N.x,_e=z.y-N.y,q=ue*ue+W*W,Ye=ue*_e-W*Z;if(Math.abs(Ye)>Number.EPSILON){let Qe=Math.sqrt(q),qe=Math.sqrt(Z*Z+_e*_e),he=O.x-W/Qe,Ze=O.y+ue/Qe,Ne=z.x-_e/qe,Be=z.y+Z/qe,I=((Ne-he)*_e-(Be-Ze)*Z)/(ue*_e-W*Z);C=he+ue*I-N.x,X=Ze+W*I-N.y;let A=C*C+X*X;if(A<=2)return new ae(C,X);se=Math.sqrt(A/2)}else{let Qe=!1;ue>Number.EPSILON?Z>Number.EPSILON&&(Qe=!0):ue<-Number.EPSILON?Z<-Number.EPSILON&&(Qe=!0):Math.sign(W)===Math.sign(_e)&&(Qe=!0),Qe?(C=-W,X=ue,se=Math.sqrt(q)):(C=ue,X=W,se=Math.sqrt(q/2))}return new ae(C/se,X/se)}let G=[];for(let N=0,O=Q.length,z=O-1,C=N+1;N<O;N++,z++,C++)z===O&&(z=0),C===O&&(C=0),G[N]=te(Q[N],Q[z],Q[C]);let L=[],pe,we=G.concat();for(let N=0,O=$;N<O;N++){let z=F[N];pe=[];for(let C=0,X=z.length,se=X-1,ue=C+1;C<X;C++,se++,ue++)se===X&&(se=0),ue===X&&(ue=0),pe[C]=te(z[C],z[se],z[ue]);L.push(pe),we=we.concat(pe)}let Ve;if(m===0)Ve=En.triangulateShape(Q,F);else{let N=[],O=[];for(let z=0;z<m;z++){let C=z/m,X=d*Math.cos(C*Math.PI/2),se=p*Math.sin(C*Math.PI/2)+g;for(let ue=0,W=Q.length;ue<W;ue++){let Z=ne(Q[ue],G[ue],se);k(Z.x,Z.y,-X),C===0&&N.push(Z)}for(let ue=0,W=$;ue<W;ue++){let Z=F[ue];pe=L[ue];let _e=[];for(let q=0,Ye=Z.length;q<Ye;q++){let Qe=ne(Z[q],pe[q],se);k(Qe.x,Qe.y,-X),C===0&&_e.push(Qe)}C===0&&O.push(_e)}}Ve=En.triangulateShape(N,O)}let le=Ve.length,Me=p+g;for(let N=0;N<J;N++){let O=f?ne(E[N],we[N],Me):E[N];v?(_.copy(S.normals[0]).multiplyScalar(O.x),M.copy(S.binormals[0]).multiplyScalar(O.y),b.copy(w[0]).add(_).add(M),k(b.x,b.y,b.z)):k(O.x,O.y,0)}for(let N=1;N<=h;N++)for(let O=0;O<J;O++){let z=f?ne(E[O],we[O],Me):E[O];v?(_.copy(S.normals[N]).multiplyScalar(z.x),M.copy(S.binormals[N]).multiplyScalar(z.y),b.copy(w[N]).add(_).add(M),k(b.x,b.y,b.z)):k(z.x,z.y,u/h*N)}for(let N=m-1;N>=0;N--){let O=N/m,z=d*Math.cos(O*Math.PI/2),C=p*Math.sin(O*Math.PI/2)+g;for(let X=0,se=Q.length;X<se;X++){let ue=ne(Q[X],G[X],C);k(ue.x,ue.y,u+z)}for(let X=0,se=F.length;X<se;X++){let ue=F[X];pe=L[X];for(let W=0,Z=ue.length;W<Z;W++){let _e=ne(ue[W],pe[W],C);v?k(_e.x,_e.y+w[h-1].y,w[h-1].x+z):k(_e.x,_e.y,u+z)}}}Le(),Ue();function Le(){let N=n.length/3;if(f){let O=0,z=J*O;for(let C=0;C<le;C++){let X=Ve[C];B(X[2]+z,X[1]+z,X[0]+z)}O=h+m*2,z=J*O;for(let C=0;C<le;C++){let X=Ve[C];B(X[0]+z,X[1]+z,X[2]+z)}}else{for(let O=0;O<le;O++){let z=Ve[O];B(z[2],z[1],z[0])}for(let O=0;O<le;O++){let z=Ve[O];B(z[0]+J*h,z[1]+J*h,z[2]+J*h)}}i.addGroup(N,n.length/3-N,0)}function Ue(){let N=n.length/3,O=0;P(Q,O),O+=Q.length;for(let z=0,C=F.length;z<C;z++){let X=F[z];P(X,O),O+=X.length}i.addGroup(N,n.length/3-N,1)}function P(N,O){let z=N.length;for(;--z>=0;){let C=z,X=z-1;X<0&&(X=N.length-1);for(let se=0,ue=h+m*2;se<ue;se++){let W=J*se,Z=J*(se+1),_e=O+C+W,q=O+X+W,Ye=O+X+Z,Qe=O+C+Z;Y(_e,q,Ye,Qe)}}}function k(N,O,z){l.push(N),l.push(O),l.push(z)}function B(N,O,z){ee(N),ee(O),ee(z);let C=n.length/3,X=y.generateTopUV(i,n,C-3,C-2,C-1);K(X[0]),K(X[1]),K(X[2])}function Y(N,O,z,C){ee(N),ee(O),ee(C),ee(O),ee(z),ee(C);let X=n.length/3,se=y.generateSideWallUV(i,n,X-6,X-3,X-2,X-1);K(se[0]),K(se[1]),K(se[3]),K(se[1]),K(se[2]),K(se[3])}function ee(N){n.push(l[N*3+0]),n.push(l[N*3+1]),n.push(l[N*3+2])}function K(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return GS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Du[n.type]().fromJSON(n)),new s(i,e.options)}},HS={generateTopUV:function(s,e,t,i,n){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[n*3],d=e[n*3+1],p=e[n*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(f,1-p),new ae(g,1-x)]:[new ae(a,1-l),new ae(h,1-u),new ae(d,1-p),new ae(m,1-x)]}};function GS(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nc=class s extends Mt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=pt(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,f=new ae,d=new V,p=new V,g=new V,m=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let y=0;y<=t;y++){let w=i+y*h*n,v=Math.sin(w),S=Math.cos(w);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let _=l[3*M+0]*v,b=l[3*M+1],T=l[3*M+0]*S;c.push(_,b,T)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let v=w+y*e.length,S=v,M=v+e.length,_=v+e.length+1,b=v+1;r.push(S,M,b),r.push(_,b,M)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ks=class s extends Cu{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ot=class s extends Mt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let y=x*f-o;for(let w=0;w<c;w++){let v=w*u-r;p.push(v,-y,0),g.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let w=y+c*x,v=y+c*(x+1),S=y+1+c*(x+1),M=y+1+c*x;d.push(w,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var sc=class s extends Mt{constructor(e=new es([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new nt(n,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function c(h){let u=n.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;En.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let y=p[m];En.isClockWise(y)===!0&&(p[m]=y.reverse())}let g=En.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let y=p[m];d=d.concat(y)}for(let m=0,x=d.length;m<x;m++){let y=d[m];n.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,x=g.length;m<x;m++){let y=g[m],w=y[0]+u,v=y[1]+u,S=y[2]+u;i.push(w,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return VS(t,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let o=t[e.shapes[n]];i.push(o)}return new s(i,e.curveSegments)}};function VS(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,i=s.length;t<i;t++){let n=s[t];e.shapes.push(n.uuid)}else e.shapes.push(s.uuid);return e}var un=class s extends Mt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,d=[],p=[],g=[],m=[];for(let x=0;x<=i;x++){let y=[],w=x/i,v=o+w*a,S=e*Math.cos(v),M=Math.sqrt(e*e-S*S),_=0;x===0&&o===0?_=.5/t:x===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t,E=n+T*r;u.x=-M*Math.cos(E),u.y=S,u.z=M*Math.sin(E),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(T+_,1-w),y.push(c++)}h.push(y)}for(let x=0;x<i;x++)for(let y=0;y<t;y++){let w=h[x][y+1],v=h[x][y],S=h[x+1][y],M=h[x+1][y+1];(x!==0||o>0)&&d.push(w,v,M),(x!==i-1||l<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xi=class s extends Mt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new V,d=new V,p=new V;for(let g=0;g<=i;g++){let m=o+g/i*a;for(let x=0;x<=n;x++){let y=x/n*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/n),u.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=n;m++){let x=(n+1)*g+m-1,y=(n+1)*(g-1)+m-1,w=(n+1)*(g-1)+m,v=(n+1)*g+m;l.push(x,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Cr=class s extends Mt{constructor(e=new Ql(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new ae,h=new V,u=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function g(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),y(),x()}function m(w){h=e.getPointAt(w/t,h);let v=o.normals[w],S=o.binormals[w];for(let M=0;M<=n;M++){let _=M/n*Math.PI*2,b=Math.sin(_),T=-Math.cos(_);l.x=T*v.x+b*S.x,l.y=T*v.y+b*S.y,l.z=T*v.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=t;w++)for(let v=1;v<=n;v++){let S=(n+1)*(w-1)+(v-1),M=(n+1)*w+(v-1),_=(n+1)*w+v,b=(n+1)*(w-1)+v;p.push(S,M,b),p.push(M,_,b)}}function y(){for(let w=0;w<=t;w++)for(let v=0;v<=n;v++)c.x=w/t,c.y=v/n,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Du[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ao(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(R_(n))n.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(R_(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function qi(s){let e={};for(let t=0;t<s.length;t++){let i=Ao(s[t]);for(let n in i)e[n]=i[n]}return e}function R_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function WS(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var nr={clone:Ao,merge:qi},XS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XS,this.fragmentShader=qS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=WS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(n.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(n.value);break;case"v3":this.uniforms[i].value=new V().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new et().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends at{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ts=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rc=class extends jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Zu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uu=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fu=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ru(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ou=class extends Pr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qp,endingEnd:qp}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yp:r=e,a=2*t-i;break;case Zp:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yp:o=e,l=2*i-t;break;case Zp:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*g+.5*p,v=d*m-d*g;for(let S=0;S!==a;++S)r[S]=x*o[h+S]+y*o[c+S]+w*o[l+S]+v*o[u+S];return r}},Bu=class extends Pr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ku=class extends Pr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},zu=class extends Pr{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=d*f+p*2,y=u[x],w=u[x+1],v=e*f+p*2,S=h[v],M=h[v+1],_=ZS(i,t,y,S,n);r[p]=wx(_,g,w,M,m)}return r}};function wx(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function YS(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function ZS(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=wx(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let l=YS(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),ru(e.settings)&&(i.settings={inTangents:ca(e.settings.inTangents,Array),outTangents:ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kl:t=this.InterpolantFactoryMethodDiscrete;break;case vu:t=this.InterpolantFactoryMethodLinear;break;case cu:t=this.InterpolantFactoryMethodSmooth;break;case Xp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kl;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return cu;case this.InterpolantFactoryMethodBezier:return Xp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;ru(this.settings)&&(C_(this.settings.inTangents,e),C_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;ru(this.settings)&&(P_(this.settings.inTangents,e),P_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&YM(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===cu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let g=t[u+p];if(g!==t[f+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,ru(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function C_(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function P_(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=vu;var Ir=class extends Rn{constructor(e,t,i){super(e,t,i)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=kl;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends Rn{constructor(e,t,i,n){super(e,t,i,n)}};Hu.prototype.ValueTypeName="color";var Gu=class extends Rn{constructor(e,t,i,n){super(e,t,i,n)}};Gu.prototype.ValueTypeName="number";var Vu=class extends Pr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)vs.slerpFlat(r,0,o,c-a,o,c,l);return r}},oc=class extends Rn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Vu(this.times,this.values,this.getValueSize(),e)}};oc.prototype.ValueTypeName="quaternion";oc.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Rn{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=kl;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends Rn{constructor(e,t,i,n){super(e,t,i,n)}};Wu.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(I_(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!I_(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function I_(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xu=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tx=new Xu,Qs=class{constructor(e){this.manager=e!==void 0?e:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws={},jp=class extends Error{constructor(e,t){super(e),this.response=t}},ac=class extends Qs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pa.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ws[e]!==void 0){Ws[e].push({onLoad:t,onProgress:i,onError:n});return}Ws[e]=[],Ws[e].push({onLoad:t,onProgress:i,onError:n});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ws[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,m=new ReadableStream({start(x){y();function y(){u.read().then(({done:w,value:v})=>{if(w)x.close();else{g+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let M=0,_=h.length;M<_;M++){let b=h[M];b.onProgress&&b.onProgress(S)}x.enqueue(v),y()}},w=>{x.error(w)})}}});return new Response(m)}else throw new jp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{pa.add(`file:${e}`,c);let h=Ws[e];delete Ws[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ws[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ws[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=new WeakMap,qu=class extends Qs{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ha.get(o);u===void 0&&(u=[],ha.set(o,u)),u.push({onLoad:t,onError:n})}return o}let a=va("img");function l(){h(),t&&t(this);let u=ha.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ha.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),pa.remove(`image:${e}`);let f=ha.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}ha.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Dr=class extends Qs{constructor(e){super(e)}load(e,t,i,n){let r=new Ri,o=new qu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Ia=class extends Ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends Ia{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wp=new Et,L_=new V,D_=new V,lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;L_.setFromMatrixPosition(e.matrixWorld),t.position.copy(L_),D_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(D_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===xa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ou=new V,au=new vs,ms=new V,cc=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ou,au,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ou,au,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,ms.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Tr=new V,N_=new ae,U_=new ae,di=class extends cc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yu*2*Math.atan(Math.tan(uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,N_,U_),t.subVectors(U_,N_)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uu*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var em=class extends lc{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}},Mo=class extends Ia{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},So=class extends cc{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tm=class extends lc{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ua=-90,fa=1,La=class extends Ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(ua,fa,e,t);n.layers=this.layers,this.add(n);let r=new di(ua,fa,e,t);r.layers=this.layers,this.add(r);let o=new di(ua,fa,e,t);o.layers=this.layers,this.add(o);let a=new di(ua,fa,e,t);a.layers=this.layers,this.add(a);let l=new di(ua,fa,e,t);l.layers=this.layers,this.add(l);let c=new di(ua,fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yu=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$S.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $S(){this._document.hidden===!1&&this.reset()}var wm="\\[\\]\\.:\\/",JS=new RegExp("["+wm+"]","g"),Tm="[^"+wm+"]",KS="[^"+wm.replace("\\.","")+"]",QS=/((?:WC+[\/:])*)/.source.replace("WC",Tm),jS=/(WCOD+)?/.source.replace("WCOD",KS),eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tm),tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tm),ib=new RegExp("^"+QS+jS+eb+tb+"$"),nb=["material","materials","bones","map"],lu=["__proto__","constructor","prototype"],im=class{constructor(e,t,i){let n=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(JS,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);nb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(lu.includes(i)||lu.includes(t.objectIndex)||lu.includes(n)||lu.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=im;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NA=new Float32Array(1);var F_=new Et,bo=class{constructor(e,t,i=0,n=1/0){this.ray=new _o(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return F_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(F_),this}intersectObject(e,t=!0,i=[]){return nm(e,this,i,t),i.sort(O_),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)nm(e[n],this,i,t);return i.sort(O_),i}};function O_(s,e){return s.distance-e.distance}function nm(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)nm(r[o],e,t,!0)}}var sm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}},B_=new ae,Da=class{constructor(e=new ae(1/0,1/0),t=new ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=B_.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,B_).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var is=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new bs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,n){return this.currentPath.quadraticCurveTo(e,t,i,n),this}bezierCurveTo(e,t,i,n,r,o){return this.currentPath.bezierCurveTo(e,t,i,n,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],g=c[d];p.y>l.y!=g.y>l.y&&l.x<(g.x-p.x)*(l.y-p.y)/(g.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ae);if(e(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let g=l[p],m=l[(p+1)%d];if(g.y>u!=m.y>u){let x=g.x+(u-g.y)*(m.x-g.x)/(m.y-g.y);f.push(x)}}return f.length>1&&(f.sort((p,g)=>p-g),h.x=(f[0]+f[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(it('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let n=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=En.area(c);if(h===0)continue;let u=new Da;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}n(c.winding)===n(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new es;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new bs;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function Em(s,e,t,i){let n=sb(i);switch(t){case pm:return s*e;case ju:return s*e/n.components*n.byteLength;case ef:return s*e/n.components*n.byteLength;case Fr:return s*e*2/n.components*n.byteLength;case tf:return s*e*2/n.components*n.byteLength;case mm:return s*e*3/n.components*n.byteLength;case rs:return s*e*4/n.components*n.byteLength;case nf:return s*e*4/n.components*n.byteLength;case Sc:case bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rf:case af:return Math.max(s,16)*Math.max(e,8)/4;case sf:case of:return Math.max(s,8)*Math.max(e,8)/2;case lf:case cf:case uf:case ff:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hf:case Ec:case df:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case gf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case _f:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case xf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Sf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Af:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rf:case Cf:case Pf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case If:case Lf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ac:case Df:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sb(s){switch(s){case fn:case hm:return{byteLength:1,components:1};case Fa:case um:case Si:return{byteLength:2,components:1};case Ku:case Qu:return{byteLength:2,components:4};case ss:case Ju:case sn:return{byteLength:4,components:1};case fm:case dm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yx(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fb(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let d=0;for(let p=1;p<f.length;p++){let g=f[d],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Eb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ab=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ob=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,u1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,K1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ew=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ow=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,aw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ww=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ew=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Aw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ow=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ww=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:db,alphahash_pars_fragment:pb,alphamap_fragment:mb,alphamap_pars_fragment:gb,alphatest_fragment:_b,alphatest_pars_fragment:xb,aomap_fragment:vb,aomap_pars_fragment:yb,batching_pars_vertex:Mb,batching_vertex:Sb,begin_vertex:bb,beginnormal_vertex:wb,bsdfs:Tb,iridescence_fragment:Eb,bumpmap_pars_fragment:Ab,clipping_planes_fragment:Rb,clipping_planes_pars_fragment:Cb,clipping_planes_pars_vertex:Pb,clipping_planes_vertex:Ib,color_fragment:Lb,color_pars_fragment:Db,color_pars_vertex:Nb,color_vertex:Ub,common:Fb,defaultnormal_vertex:Ob,displacementmap_pars_vertex:Bb,displacementmap_vertex:kb,emissivemap_fragment:zb,emissivemap_pars_fragment:Hb,colorspace_fragment:Gb,colorspace_pars_fragment:Vb,envmap_fragment:Wb,envmap_common_pars_fragment:Xb,envmap_pars_fragment:qb,envmap_pars_vertex:Yb,envmap_physical_pars_fragment:s1,envmap_vertex:Zb,fog_vertex:$b,fog_pars_vertex:Jb,fog_fragment:Kb,fog_pars_fragment:Qb,gradientmap_pars_fragment:jb,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:i1,lights_pars_begin:n1,lights_toon_fragment:r1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:v1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:S1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:E1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:P1,normal_fragment_maps:I1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:N1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:k1,opaque_fragment:z1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:$1,shadowmap_vertex:J1,shadowmask_pars_fragment:K1,skinbase_vertex:Q1,skinning_pars_vertex:j1,skinning_vertex:ew,skinnormal_vertex:tw,specularmap_fragment:iw,specularmap_pars_fragment:nw,tonemapping_fragment:sw,tonemapping_pars_fragment:rw,transmission_fragment:ow,transmission_pars_fragment:aw,uv_pars_fragment:lw,uv_pars_vertex:cw,uv_vertex:hw,worldpos_vertex:uw,background_vert:fw,background_frag:dw,backgroundCube_vert:pw,backgroundCube_frag:mw,cube_vert:gw,cube_frag:_w,depth_vert:xw,depth_frag:vw,distance_vert:yw,distance_frag:Mw,equirect_vert:Sw,equirect_frag:bw,linedashed_vert:ww,linedashed_frag:Tw,meshbasic_vert:Ew,meshbasic_frag:Aw,meshlambert_vert:Rw,meshlambert_frag:Cw,meshmatcap_vert:Pw,meshmatcap_frag:Iw,meshnormal_vert:Lw,meshnormal_frag:Dw,meshphong_vert:Nw,meshphong_frag:Uw,meshphysical_vert:Fw,meshphysical_frag:Ow,meshtoon_vert:Bw,meshtoon_frag:kw,points_vert:zw,points_frag:Hw,shadow_vert:Gw,shadow_frag:Vw,sprite_vert:Ww,sprite_frag:Xw},Ic=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Xl(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new bt(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:js});r.uniforms.tEquirect.value=t;let o=new Xe(n,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=Mi),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}},Of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new La(1,10,null),this._boxMesh=new Xe(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ir||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ax(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ex(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ax(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ex(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bf(s,e,t){return new Ic(s,{minFilter:ns,generateMipmaps:e,type:Si,colorSpace:zl,depthBuffer:t})}function za(s,e,t){return new at({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:ri,blending:js,depthTest:!1,depthWrite:!1})}function Ex(s){return za(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ax(s){return za(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qw=256,Rx=256,Yw=512,Cm=class{constructor(e){this._cubeMapGenerator=new Of(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Nf(6/r),16),qw),a=Math.min(2*o,Rx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Bf(o,!1,!1),i.texture.minFilter=Mi);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zw());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===ir||e.mapping===Ur?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nf(n),Rx),Yw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zw(){return za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ge={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Rs={basic:{uniforms:qi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:qi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:qi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:qi([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:qi([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:qi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:qi([Ge.points,Ge.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:qi([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:qi([Ge.common,Ge.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:qi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:qi([Ge.sprite,Ge.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:qi([Ge.common,Ge.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:qi([Ge.lights,Ge.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Rs.physical={uniforms:qi([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Uf={r:0,b:0,g:0},$w=new Et,Zx=new et;Zx.set(-1,0,0,0,1,0,0,0,1);function Jw(s,e,t,i,n,r){let o=new Ie(0),a=n===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function g(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ir||_===Ur||_===yc||_===Mc)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=e.get(M)}return M}function m(S){let M=S.background,_=d.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(S,_));let b=S.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Cm(s)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function x(S){let M=!1,_=g(S);_===null?w(o,a):_&&_.isColor&&(w(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,M){let _=g(M);_&&_.isCubeTexture?(c===void 0&&(c=new Xe(new bt(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:Ao(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($w.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zx),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==St,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new Ot(2,2),new at({name:"BackgroundMaterial",uniforms:Ao(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,M){S.getRGB(Uf,bm(s)),t.buffers.color.setClear(Uf.r,Uf.g,Uf.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,w(o,a)},render:x,addToRenderList:y,dispose:v}}function Kw(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(F,U,D,$,Q){let ne=!1,J=u(F,$,D,U);r!==J&&(r=J,c(r.object)),ne=d(F,$,D,Q),ne&&p(F,$,D,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,v(F,U,D,$),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function u(F,U,D,$){let Q=$.wireframe===!0,ne=i[U.id];ne===void 0&&(ne={},i[U.id]=ne);let J=F.isInstancedMesh===!0?F.id:0,te=ne[J];te===void 0&&(te={},ne[J]=te);let G=te[D.id];G===void 0&&(G={},te[D.id]=G);let L=G[Q];return L===void 0&&(L=f(l()),G[Q]=L),L}function f(F){let U=[],D=[],$=[];for(let Q=0;Q<t;Q++)U[Q]=0,D[Q]=0,$[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:$,object:F,attributes:{},index:null}}function d(F,U,D,$){let Q=r.attributes,ne=U.attributes,J=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let pe=Q[G],we=ne[G];if(we===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;J++}return r.attributesNum!==J||r.index!==$}function p(F,U,D,$){let Q={},ne=U.attributes,J=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let pe=ne[G];pe===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(pe=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(pe=F.instanceColor));let we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),Q[G]=we,J++}r.attributes=Q,r.attributesNum=J,r.index=$}function g(){let F=r.newAttributes;for(let U=0,D=F.length;U<D;U++)F[U]=0}function m(F){x(F,0)}function x(F,U){let D=r.newAttributes,$=r.enabledAttributes,Q=r.attributeDivisors;D[F]=1,$[F]===0&&(s.enableVertexAttribArray(F),$[F]=1),Q[F]!==U&&(s.vertexAttribDivisor(F,U),Q[F]=U)}function y(){let F=r.newAttributes,U=r.enabledAttributes;for(let D=0,$=U.length;D<$;D++)U[D]!==F[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function w(F,U,D,$,Q,ne,J){J===!0?s.vertexAttribIPointer(F,U,D,Q,ne):s.vertexAttribPointer(F,U,D,$,Q,ne)}function v(F,U,D,$){g();let Q=$.attributes,ne=D.getAttributes(),J=U.defaultAttributeValues;for(let te in ne){let G=ne[te];if(G.location>=0){let L=Q[te];if(L===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(L=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(L=F.instanceColor)),L!==void 0){let pe=L.normalized,we=L.itemSize,Ve=e.get(L);if(Ve===void 0)continue;let le=Ve.buffer,Me=Ve.type,Le=Ve.bytesPerElement,Ue=Me===s.INT||Me===s.UNSIGNED_INT||L.gpuType===Ju;if(L.isInterleavedBufferAttribute){let P=L.data,k=P.isInterleavedBuffer===!0?P.stride:P.itemSize,B=L.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)x(G.location+Y,P.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Y=0;Y<G.locationSize;Y++)m(G.location+Y);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Y=0;Y<G.locationSize;Y++)w(G.location+Y,we/G.locationSize,Me,pe,k*Le,(B+we/G.locationSize*Y)*Le,Ue)}else{if(L.isInstancedBufferAttribute){for(let P=0;P<G.locationSize;P++)x(G.location+P,L.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let P=0;P<G.locationSize;P++)m(G.location+P);s.bindBuffer(s.ARRAY_BUFFER,le);for(let P=0;P<G.locationSize;P++)w(G.location+P,we/G.locationSize,Me,pe,we*Le,we/G.locationSize*P*Le,Ue)}}else if(J!==void 0){let pe=J[te];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(G.location,pe);break;case 3:s.vertexAttrib3fv(G.location,pe);break;case 4:s.vertexAttrib4fv(G.location,pe);break;default:s.vertexAttrib1fv(G.location,pe)}}}}y()}function S(){T();for(let F in i){let U=i[F];for(let D in U){let $=U[D];for(let Q in $){let ne=$[Q];for(let J in ne)h(ne[J].object),delete ne[J];delete $[Q]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let U=i[F.id];for(let D in U){let $=U[D];for(let Q in $){let ne=$[Q];for(let J in ne)h(ne[J].object),delete ne[J];delete $[Q]}}delete i[F.id]}function _(F){for(let U in i){let D=i[U];for(let $ in D){let Q=D[$];if(Q[F.id]===void 0)continue;let ne=Q[F.id];for(let J in ne)h(ne[J].object),delete ne[J];delete Q[F.id]}}}function b(F){for(let U in i){let D=i[U],$=F.isInstancedMesh===!0?F.id:0,Q=D[$];if(Q!==void 0){for(let ne in Q){let J=Q[ne];for(let te in J)h(J[te].object),delete J[te];delete Q[ne]}delete D[$],Object.keys(D).length===0&&delete i[U]}}}function T(){E(),o=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Qw(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jw(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==rs&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==fn&&_!==sn&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:M}}function eT(s){let e=this,t=null,i=0,n=!1,r=!1,o=new Kn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,v=x.clippingState||null;l.value=v,v=h(p,f,w,d);for(let S=0;S!==w;++S)v[S]=t[S];x.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,v=d;w!==g;++w,v+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Cx=256,tT=3,iT=20,$x=256,Jx=16,nT=3,sT=new V,rT=new Ie,ka=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Of(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=sT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(rT));let m=new La(i,n,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cx,Nf(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Ur?this._setSize(e.image.length===0?Cx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bf(e,!1,!1),i=Math.log2(e)-tT;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oT(),this._integrationMaterial=aT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jx);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-nT)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($x*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lT());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function oT(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$x}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function aT(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lT(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cT(s){let e=new WeakMap,t=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===yc||d===Mc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Ic(p.height);return g.fromEquirectangularTexture(s,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===yc||d===Mc,g=d===ir||d===Ur;if(p||g){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new ka(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new ka(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===yc?f.mapping=ir:d===Mc&&(f.mapping=Ur),f}function l(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function hT(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&gs("WebGLRenderer: "+i+" extension not supported."),n}}}function uT(s,e,t,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",a),n[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,w=m.count>=65535?Ta:wa,v=new w(Math.ceil(y/3)*6,1),S=v.array;if(g!==null){let _=g.array;x=g.version;for(let b=0,T=0;b<y;b+=3){let E=_[b+0],F=_[b+1],U=_[b+2];S[T++]=E,S[T++]=F,S[T++]=F,S[T++]=U,S[T++]=U,S[T++]=E}}else{x=m.version;for(let _=0,b=0;_<y;_+=3){let T=_+0,E=_+1,F=_+2;S[b++]=T,S[b++]=E,S[b++]=E,S[b++]=F,S[b++]=F,S[b++]=T}}v.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function fT(s,e,t){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dT(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function pT(s,e,t){let i=new WeakMap,n=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let v=a.attributes.position.count*w,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*S*4*u),_=new Gl(M,v,S,u);_.type=sn,_.needsUpdate=!0;let b=w*4;for(let E=0;E<u;E++){let F=m[E],U=x[E],D=y[E],$=v*S*4*E;for(let Q=0;Q<F.count;Q++){let ne=Q*b;d===!0&&(n.fromBufferAttribute(F,Q),M[$+ne+0]=n.x,M[$+ne+1]=n.y,M[$+ne+2]=n.z,M[$+ne+3]=0),p===!0&&(n.fromBufferAttribute(U,Q),M[$+ne+4]=n.x,M[$+ne+5]=n.y,M[$+ne+6]=n.z,M[$+ne+7]=0),g===!0&&(n.fromBufferAttribute(D,Q),M[$+ne+8]=n.x,M[$+ne+9]=n.y,M[$+ne+10]=n.z,M[$+ne+11]=D.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new ae(v,S)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function mT(s,e,t,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var gT={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[_c]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[To]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function _T(s,e,t,i,n,r){let o=new ai(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Mt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),d=new So(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,w=[],v=!1,S=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<w.length;b++){let T=w[b];T.setSize&&T.setSize(M,_)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let _=o.width,b=o.height;w.length>0&&a===null&&(a=new ai(_,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new ai(_,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&w.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ys(_,b),r===!0&&(c.format=Es,c.type=Eo)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<w.length;E++){let F=w[E];F.setSize&&F.setSize(_,b),T&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Ts&&w.length===0)return!1;if(y=_,_!==null){let b=_.width,T=_.height;(o.width!==b||o.height!==T)&&this.setSize(b,T)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Ts,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,m=!0;let _=performance.now(),b=(_-S)/1e3;S=_;let T=o,E=a;for(let F=0;F<w.length;F++){let U=w[F];U.enabled!==!1&&(U.render(M,E,T,b),U.needsSwap!==!1&&(T=E,E=E===a?l:a))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,u.defines={},_t.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let F=gT[g];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(y),M.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Kx=new Ri,Qx=new Ys(1,1),jx=new ql(1),ev=new Gl,tv=new bu,iv=new Xl,Px=[],Ix=[],Lx=new Float32Array(16),Dx=new Float32Array(9),Nx=new Float32Array(4);function Ha(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Px[n];if(r===void 0&&(r=new Float32Array(n),Px[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function bi(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function wi(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function kf(s,e){let t=Ix[e];t===void 0&&(t=new Int32Array(e),Ix[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function xT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bi(t,e))return;s.uniform2fv(this.addr,e),wi(t,e)}}function yT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bi(t,e))return;s.uniform3fv(this.addr,e),wi(t,e)}}function MT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bi(t,e))return;s.uniform4fv(this.addr,e),wi(t,e)}}function ST(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(bi(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wi(t,e)}else{if(bi(t,i))return;Nx.set(i),s.uniformMatrix2fv(this.addr,!1,Nx),wi(t,i)}}function bT(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(bi(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wi(t,e)}else{if(bi(t,i))return;Dx.set(i),s.uniformMatrix3fv(this.addr,!1,Dx),wi(t,i)}}function wT(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(bi(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wi(t,e)}else{if(bi(t,i))return;Lx.set(i),s.uniformMatrix4fv(this.addr,!1,Lx),wi(t,i)}}function TT(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ET(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bi(t,e))return;s.uniform2iv(this.addr,e),wi(t,e)}}function AT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bi(t,e))return;s.uniform3iv(this.addr,e),wi(t,e)}}function RT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bi(t,e))return;s.uniform4iv(this.addr,e),wi(t,e)}}function CT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function PT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bi(t,e))return;s.uniform2uiv(this.addr,e),wi(t,e)}}function IT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bi(t,e))return;s.uniform3uiv(this.addr,e),wi(t,e)}}function LT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bi(t,e))return;s.uniform4uiv(this.addr,e),wi(t,e)}}function zf(s){return s.version===0&&(s.compareFunction=xm,s.needsUpdate=!0),s}function DT(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=zf(Qx):r=Kx,t.setTexture2D(e||r,n)}function NT(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||tv,n)}function UT(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zf(jx):r=iv,t.setTextureCube(e||r,n)}function FT(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ev,n)}function OT(s){switch(s){case 5126:return xT;case 35664:return vT;case 35665:return yT;case 35666:return MT;case 35674:return ST;case 35675:return bT;case 35676:return wT;case 5124:case 35670:return TT;case 35667:case 35671:return ET;case 35668:case 35672:return AT;case 35669:case 35673:return RT;case 5125:return CT;case 36294:return PT;case 36295:return IT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return DT;case 35679:case 36299:case 36307:return NT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return FT}}function BT(s,e){s.uniform1fv(this.addr,e)}function kT(s,e){let t=Ha(e,this.size,2);s.uniform2fv(this.addr,t)}function zT(s,e){let t=Ha(e,this.size,3);s.uniform3fv(this.addr,t)}function HT(s,e){let t=Ha(e,this.size,4);s.uniform4fv(this.addr,t)}function GT(s,e){let t=Ha(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function VT(s,e){let t=Ha(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function WT(s,e){let t=Ha(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function XT(s,e){s.uniform1iv(this.addr,e)}function qT(s,e){s.uniform2iv(this.addr,e)}function YT(s,e){s.uniform3iv(this.addr,e)}function ZT(s,e){s.uniform4iv(this.addr,e)}function $T(s,e){s.uniform1uiv(this.addr,e)}function JT(s,e){s.uniform2uiv(this.addr,e)}function KT(s,e){s.uniform3uiv(this.addr,e)}function QT(s,e){s.uniform4uiv(this.addr,e)}function jT(s,e,t){let i=this.cache,n=e.length,r=kf(t,n);bi(i,r)||(s.uniform1iv(this.addr,r),wi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=zf(Qx):o=Kx;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function eE(s,e,t){let i=this.cache,n=e.length,r=kf(t,n);bi(i,r)||(s.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||tv,r[o])}function tE(s,e,t){let i=this.cache,n=e.length,r=kf(t,n);bi(i,r)||(s.uniform1iv(this.addr,r),wi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=zf(jx):o=iv;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,r[a])}function iE(s,e,t){let i=this.cache,n=e.length,r=kf(t,n);bi(i,r)||(s.uniform1iv(this.addr,r),wi(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||ev,r[o])}function nE(s){switch(s){case 5126:return BT;case 35664:return kT;case 35665:return zT;case 35666:return HT;case 35674:return GT;case 35675:return VT;case 35676:return WT;case 5124:case 35670:return XT;case 35667:case 35671:return qT;case 35668:case 35672:return YT;case 35669:case 35673:return ZT;case 5125:return $T;case 36294:return JT;case 36295:return KT;case 36296:return QT;case 35678:case 36198:case 36298:case 36306:case 35682:return jT;case 35679:case 36299:case 36307:return eE;case 35680:case 36300:case 36308:case 36293:return tE;case 36289:case 36303:case 36311:case 36292:return iE}}var Pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=OT(t.type)}},Im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nE(t.type)}},Lm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},Am=/(\w+)(\])?(\[|\.)?/g;function Ux(s,e){s.seq.push(e),s.map[e.id]=e}function sE(s,e,t){let i=s.name,n=i.length;for(Am.lastIndex=0;;){let r=Am.exec(i),o=Am.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Ux(t,c===void 0?new Pm(a,s,e):new Im(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Lm(a),Ux(t,u)),t=u}}}var Ba=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sE(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function Fx(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var rE=37297,oE=0;function aE(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ox=new et;function lE(s){_t._getMatrix(Ox,_t.workingColorSpace,s);let e=`mat3( ${Ox.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(s)){case Hl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bx(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+aE(s.getShaderSource(e),a)}else return r}function cE(s,e){let t=lE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hE={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[_c]:"ACESFilmic",[vc]:"AgX",[To]:"Neutral",[xc]:"Custom"};function uE(s,e){let t=hE[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ff=new V;function fE(){_t.getLuminanceCoefficients(Ff);let s=Ff.x.toFixed(4),e=Ff.y.toFixed(4),t=Ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pc).join(`
`)}function pE(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mE(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Pc(s){return s!==""}function kx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dm(s){return s.replace(gE,_E)}function _E(s,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dm(t)}var xE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hx(s){return s.replace(xE,vE)}function vE(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Gx(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yE={[uc]:"SHADOWMAP_TYPE_PCF",[Na]:"SHADOWMAP_TYPE_VSM"};function ME(s){return yE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SE={[Ur]:"ENVMAP_MODE_REFRACTION"};function bE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":SE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wE={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[nx]:"ENVMAP_BLENDING_MIX",[sx]:"ENVMAP_BLENDING_ADD"};function TE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wE[s.combine]||"ENVMAP_BLENDING_NONE"}function EE(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ME(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bE(t),u=TE(t),f=dE(t),d=pE(r),p=n.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pc).join(`
`),m.length>0&&(m+=`
`)):(g=[Gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pc).join(`
`),m=[Gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?ct.tonemapping_pars_fragment:"",t.toneMapping!==Ts?uE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,cE("linearToOutputTexel",t.outputColorSpace),fE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pc).join(`
`)),o=Dm(o),o=kx(o,t),o=zx(o,t),a=Dm(a),a=kx(a,t),a=zx(a,t),o=Hx(o),a=Hx(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,w=x+m+a,v=Fx(n,n.VERTEX_SHADER,y),S=Fx(n,n.FRAGMENT_SHADER,w);n.attachShader(p,v),n.attachShader(p,S),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(E){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(v)||"",D=n.getShaderInfoLog(S)||"",$=F.trim(),Q=U.trim(),ne=D.trim(),J=!0,te=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,S);else{let G=Bx(n,v,"vertex"),L=Bx(n,S,"fragment");st("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+G+`
`+L)}else $!==""?it("WebGLProgram: Program Info Log:",$):(Q===""||ne==="")&&(te=!1);te&&(E.diagnostics={runnable:J,programLog:$,vertexShader:{log:Q,prefix:g},fragmentShader:{log:ne,prefix:m}})}n.deleteShader(v),n.deleteShader(S),_=new Ba(n,p),b=mE(n,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(p,rE)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var AE=0,Nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Um(e),t.set(e,i)),i}},Um=class{constructor(e){this.id=AE++,this.code=e,this.usedTimes=0}};function RE(s){return s===Fr||s===Ec||s===Ac}function CE(s,e,t,i,n,r){let o=new Sa,a=new Nm,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,T,E,F,U){let D=E.fog,$=F.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,J=e.get(_.envMap||Q,ne),te=f[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let L=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pe=L!==void 0?L.length:0,we=0;$.morphAttributes.position!==void 0&&(we=1),$.morphAttributes.normal!==void 0&&(we=2),$.morphAttributes.color!==void 0&&(we=3);let Ve,le,Me,Le;if(te){let ve=Rs[te];Ve=ve.vertexShader,le=ve.fragmentShader}else{Ve=_.vertexShader,le=_.fragmentShader;let ve=a.getVertexShaderStage(_),Oe=a.getFragmentShaderStage(_);a.update(_,ve,Oe),Me=ve.id,Le=Oe.id}let Ue=s.getRenderTarget(),P=s.state.buffers.depth.getReversed(),k=F.isInstancedMesh===!0,B=F.isBatchedMesh===!0,Y=!!_.map,ee=!!_.matcap,K=!!J,N=K&&J.isPMREMTexture===!0,O=!!_.aoMap,z=!!_.lightMap,C=!!_.bumpMap&&_.wireframe===!1,X=!!_.normalMap,se=!!_.displacementMap,ue=!!_.emissiveMap,W=!!_.metalnessMap,Z=!!_.roughnessMap,_e=_.anisotropy>0,q=_.clearcoat>0,Ye=_.diffuseRoughness>0,Qe=_.dispersion>0,qe=_.retroreflectivity>0,he=_.iridescence>0,Ze=_.sheen>0,Ne=_.transmission>0,Be=_e&&!!_.anisotropyMap,I=q&&!!_.clearcoatMap,A=q&&!!_.clearcoatNormalMap,ie=q&&!!_.clearcoatRoughnessMap,be=Ye&&!!_.diffuseRoughnessMap,xe=he&&!!_.iridescenceMap,Ce=he&&!!_.iridescenceThicknessMap,De=Ze&&!!_.sheenColorMap,oe=Ze&&!!_.sheenRoughnessMap,me=!!_.specularMap,Pe=!!_.specularColorMap,He=!!_.specularIntensityMap,H=Ne&&!!_.transmissionMap,de=Ne&&!!_.thicknessMap,Te=!!_.gradientMap,Ae=!!_.alphaMap,Fe=_.alphaTest>0,ye=!!_.alphaHash,Re=!!_.extensions,ge=Ts;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ge=s.toneMapping);let Se=N?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ee={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:le,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:B,batchingColor:B&&F._colorsTexture!==null,instancing:k,instancingColor:k&&F.instanceColor!==null,instancingMorph:k&&F.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:ee,envMap:K,envMapMode:K&&J.mapping,envMapPMREM:N,envMapMaxLod:N?Se.length-1:null,envMapSize:N?Se[0].width:null,aoMap:O,lightMap:z,bumpMap:C,normalMap:X,displacementMap:se,emissiveMap:ue,normalMapObjectSpace:X&&_.normalMapType===ax,normalMapTangentSpace:X&&_.normalMapType===Rc,packedNormalMap:X&&_.normalMapType===Rc&&RE(_.normalMap.format),metalnessMap:W,roughnessMap:Z,anisotropy:_e,anisotropyMap:Be,clearcoat:q,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ie,diffuseRoughness:Ye,diffuseRoughnessMap:be,dispersion:Qe,retroreflection:qe,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Ce,sheen:Ze,sheenColorMap:De,sheenRoughnessMap:oe,specularMap:me,specularColorMap:Pe,specularIntensityMap:He,transmission:Ne,transmissionMap:H,thicknessMap:de,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Ua&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Fe,alphaHash:ye,combine:_.combine,mapUv:Y&&d(_.map.channel),aoMapUv:O&&d(_.aoMap.channel),lightMapUv:z&&d(_.lightMap.channel),bumpMapUv:C&&d(_.bumpMap.channel),normalMapUv:X&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:ue&&d(_.emissiveMap.channel),metalnessMapUv:W&&d(_.metalnessMap.channel),roughnessMapUv:Z&&d(_.roughnessMap.channel),anisotropyMapUv:Be&&d(_.anisotropyMap.channel),clearcoatMapUv:I&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(_.sheenRoughnessMap.channel),specularMapUv:me&&d(_.specularMap.channel),specularColorMapUv:Pe&&d(_.specularColorMap.channel),specularIntensityMapUv:He&&d(_.specularIntensityMap.channel),transmissionMapUv:H&&d(_.transmissionMap.channel),thicknessMapUv:de&&d(_.thicknessMap.channel),alphaMapUv:Ae&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(X||_e),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(Y||Ae),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&X===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:P,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wt,flipSided:_.side===ri,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&_.extensions.multiDraw===!0||B)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(b,_),x(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function x(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=f[_.type],T;if(b){let E=Rs[b];T=nr.clone(E.uniforms)}else T=_.uniforms;return T}function w(_,b){let T=h.get(b);return T!==void 0?++T.usedTimes:(T=new EE(s,b,_,n),c.push(T),h.set(b,T)),T}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:M}}function PE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function IE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Vx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wx(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,m,x){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function l(f,d,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let w=a(f,d,p,g,m,x);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):t.push(w)}function c(f,d,p,g,m,x){let y=a(f,d,p,g,m,x);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||IE),i.length>1&&i.sort(d||Vx),n.length>1&&n.sort(d||Vx)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function LE(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Wx,s.set(i,[o])):n>=r.length?(o=new Wx,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function DE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ie};break;case"SpotLight":t={position:new V,direction:new V,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function NE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var UE=0;function FE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function OE(s){let e=new DE,t=NE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new V,r=new Et,o=new Et;function a(c){let h=0,u=0,f=0,d=0,p=0,g=0,m=0,x=0,y=0,w=0,v=0,S=0,M=0,_=0,b=0,T=0;c.sort(FE);for(let F=0,U=c.length;F<U;F++){let D=c[F],$=D.color,Q=D.intensity,ne=D.distance,J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Fr?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=$.r*Q,u+=$.g*Q,f+=$.b*Q;else if(D.isSunLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,L=t.get(D);L.shadowIntensity=G.intensity,L.shadowBias=G.bias,L.shadowNormalBias=G.normalBias,L.shadowRadius=G.radius,L.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=L,i.sunShadowMap[p]=J;let pe=G.getViewportCount();for(let we=0;we<pe;we++)i.sunShadowMatrix[g+we]=G.getMatrix(we),i.sunShadowCascade[g+we]=G._cascadeData[we];g+=pe,p++}i.sun[d]=te,d++}else if(D.isDirectionalLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,L=t.get(D);L.shadowIntensity=G.intensity,L.shadowBias=G.bias,L.shadowNormalBias=G.normalBias,L.shadowRadius=G.radius,L.shadowMapSize=G.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=J,i.directionalShadowMatrix[m]=D.shadow.matrix,S++}i.directional[m]=te,m++}else if(D.isSpotLight){let te=e.get(D);te.position.setFromMatrixPosition(D.matrixWorld),te.color.copy($).multiplyScalar(Q),te.distance=ne,te.coneCos=Math.cos(D.angle),te.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),te.decay=D.decay,i.spot[y]=te;let G=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,G.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[y]=G.matrix,D.castShadow){let L=t.get(D);L.shadowIntensity=G.intensity,L.shadowBias=G.bias,L.shadowNormalBias=G.normalBias,L.shadowRadius=G.radius,L.shadowMapSize=G.mapSize,i.spotShadow[y]=L,i.spotShadowMap[y]=J,_++}y++}else if(D.isRectAreaLight){let te=e.get(D);te.color.copy($).multiplyScalar(Q),te.halfWidth.set(D.width*.5,0,0),te.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=te,w++}else if(D.isPointLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),te.distance=D.distance,te.decay=D.decay,D.castShadow){let G=D.shadow,L=t.get(D);L.shadowIntensity=G.intensity,L.shadowBias=G.bias,L.shadowNormalBias=G.normalBias,L.shadowRadius=G.radius,L.shadowMapSize=G.mapSize,L.shadowCameraNear=G.camera.near,L.shadowCameraFar=G.camera.far,i.pointShadow[x]=L,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=D.shadow.matrix,M++}i.point[x]=te,x++}else if(D.isHemisphereLight){let te=e.get(D);te.skyColor.copy(D.color).multiplyScalar(Q),te.groundColor.copy(D.groundColor).multiplyScalar(Q),i.hemi[v]=te,v++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=x,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,E.sunLength=d,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,i.version=UE++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(x),f++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Xx(s){let e=new OE(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function BE(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new Xx(s),e.set(n,[a])):r>=o.length?(a=new Xx(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var kE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HE=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],GE=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qx=new Et,Cc=new V,Rm=new V;function VE(s,e,t){let i=new Ar,n=new ae,r=new ae,o=new Pt,a=new Uu,l=new Fu,c={},h=t.maxTextureSize,u={[Cn]:ri,[ri]:Cn,[wt]:wt},f=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:kE,fragmentShader:zE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let x=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===H_&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uc);let T=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),U=s.state;U.setBlending(js),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(Q=>Q.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,Q=M.length;$<Q;$++){let ne=M[$],J=ne.shadow;if(J===void 0){it("WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let te=J.getFrameExtents();n.multiply(te),r.copy(J.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/te.x),n.x=r.x*te.x,J.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/te.y),n.y=r.y*te.y,J.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(J.camera._reversedDepth=G,J.map===null||D===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Na){if(ne.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ai(n.x,n.y,{format:Fr,type:Si,minFilter:Mi,magFilter:Mi,generateMipmaps:!1}),J.map.texture.name=ne.name+".shadowMap",J.map.depthTexture=new Ys(n.x,n.y,sn),J.map.depthTexture.name=ne.name+".shadowMapDepth",J.map.depthTexture.format=_s,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Kt,J.map.depthTexture.magFilter=Kt}else ne.isPointLight?(J.map=new Ic(n.x),J.map.depthTexture=new ql(n.x,ss)):(J.map=new ai(n.x,n.y),J.map.depthTexture=new Ys(n.x,n.y,ss)),J.map.depthTexture.name=ne.name+".shadowMap",J.map.depthTexture.format=_s,this.type===uc?(J.map.depthTexture.compareFunction=G?_m:gm,J.map.depthTexture.minFilter=Mi,J.map.depthTexture.magFilter=Mi):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Kt,J.map.depthTexture.magFilter=Kt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==n.x||J.map.height!==n.y)&&J.map.setSize(n.x,n.y);let L=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ne.isPointLight!==!0&&J.updateMatrices(ne,b);let pe=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let we=0;we<L;we++){let Ve=J.getCamera(we);if(ne.isPointLight){let le=J.camera,Me=J.matrix,Le=ne.distance||le.far;Le!==le.far&&(le.far=Le,le.updateProjectionMatrix()),Cc.setFromMatrixPosition(ne.matrixWorld),le.position.copy(Cc),Rm.copy(le.position),Rm.add(HE[we]),le.up.copy(GE[we]),le.lookAt(Rm),le.updateMatrixWorld(),Me.makeTranslation(-Cc.x,-Cc.y,-Cc.z),qx.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),J._frustum.setFromProjectionMatrix(qx,le.coordinateSystem,le.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)s.setRenderTarget(J.map,we),s.clear();else{we===0&&(s.setRenderTarget(J.map),s.clear());let le=J.getViewport(we);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),U.viewport(o)}i=J.getFrustum(we),v(_,b,Ve,ne,pe,this.type)}J.isPointLightShadow!==!0&&this.type===Na&&y(J,b),J.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(T,E,F)};function y(M,_){let b=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ai(n.x,n.y,{format:Fr,type:Si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(_,null,b,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(_,null,b,d,g,null)}function w(M,_,b,T){let E=null,F=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)E=F;else if(E=b.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=E.uuid,D=_.uuid,$=c[U];$===void 0&&($={},c[U]=$);let Q=$[D];Q===void 0&&(Q=E.clone(),$[D]=Q,_.addEventListener("dispose",S)),E=Q}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Na?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=s.properties.get(E);U.light=b}return E}function v(M,_,b,T,E,F){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Na)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let $=e.update(M),Q=M.material;if(Array.isArray(Q)){let ne=$.groups;for(let J=0,te=ne.length;J<te;J++){let G=ne[J],L=Q[G.materialIndex];if(L&&L.visible){let pe=w(M,L,T,F);M.onBeforeShadow(s,M,_,b,$,pe,G),s.renderBufferDirect(b,null,$,pe,M,G),M.onAfterShadow(s,M,_,b,$,pe,G)}}}else if(Q.visible){let ne=w(M,Q,T,F);M.onBeforeShadow(s,M,_,b,$,ne,null),s.renderBufferDirect(b,null,$,ne,M,null),M.onAfterShadow(s,M,_,b,$,ne,null)}}let D=M.children;for(let $=0,Q=D.length;$<Q;$++)v(D[$],_,b,T,E,F)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let T=c[b],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function WE(s,e){function t(){let H=!1,de=new Pt,Te=null,Ae=new Pt(0,0,0,0);return{setMask:function(Fe){Te!==Fe&&!H&&(s.colorMask(Fe,Fe,Fe,Fe),Te=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,ye,Re,ge,Se){Se===!0&&(Fe*=ge,ye*=ge,Re*=ge),de.set(Fe,ye,Re,ge),Ae.equals(de)===!1&&(s.clearColor(Fe,ye,Re,ge),Ae.copy(de))},reset:function(){H=!1,Te=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,de=!1,Te=null,Ae=null,Fe=null;return{setReversed:function(ye){if(de!==ye){let Re=e.get("EXT_clip_control");ye?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),de=ye;let ge=Fe;Fe=null,this.setClear(ge)}},getReversed:function(){return de},setTest:function(ye){ye?P(s.DEPTH_TEST):k(s.DEPTH_TEST)},setMask:function(ye){Te!==ye&&!H&&(s.depthMask(ye),Te=ye)},setFunc:function(ye){if(de&&(ye=xx[ye]),Ae!==ye){switch(ye){case fu:s.depthFunc(s.NEVER);break;case du:s.depthFunc(s.ALWAYS);break;case pu:s.depthFunc(s.LESS);break;case ma:s.depthFunc(s.LEQUAL);break;case mu:s.depthFunc(s.EQUAL);break;case gu:s.depthFunc(s.GEQUAL);break;case _u:s.depthFunc(s.GREATER);break;case xu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=ye}},setLocked:function(ye){H=ye},setClear:function(ye){Fe!==ye&&(Fe=ye,de&&(ye=1-ye),s.clearDepth(ye))},reset:function(){H=!1,Te=null,Ae=null,Fe=null,de=!1}}}function n(){let H=!1,de=null,Te=null,Ae=null,Fe=null,ye=null,Re=null,ge=null,Se=null;return{setTest:function(Ee){H||(Ee?P(s.STENCIL_TEST):k(s.STENCIL_TEST))},setMask:function(Ee){de!==Ee&&!H&&(s.stencilMask(Ee),de=Ee)},setFunc:function(Ee,ve,Oe){(Te!==Ee||Ae!==ve||Fe!==Oe)&&(s.stencilFunc(Ee,ve,Oe),Te=Ee,Ae=ve,Fe=Oe)},setOp:function(Ee,ve,Oe){(ye!==Ee||Re!==ve||ge!==Oe)&&(s.stencilOp(Ee,ve,Oe),ye=Ee,Re=ve,ge=Oe)},setLocked:function(Ee){H=Ee},setClear:function(Ee){Se!==Ee&&(s.clearStencil(Ee),Se=Ee)},reset:function(){H=!1,de=null,Te=null,Ae=null,Fe=null,ye=null,Re=null,ge=null,Se=null}}}let r=new t,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,w=null,v=null,S=null,M=null,_=null,b=new Ie(0,0,0),T=0,E=!1,F=null,U=null,D=null,$=null,Q=null,ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,te=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),J=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),J=te>=2);let L=null,pe={},we=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),le=new Pt().fromArray(we),Me=new Pt().fromArray(Ve);function Le(H,de,Te,Ae){let Fe=new Uint8Array(4),ye=s.createTexture();s.bindTexture(H,ye),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<Te;Re++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(de+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return ye}let Ue={};Ue[s.TEXTURE_2D]=Le(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(s.DEPTH_TEST),o.setFunc(ma),X(!1),se(rm),P(s.CULL_FACE),z(js);function P(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function k(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function B(H,de){return H===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===de&&f[s.READ_FRAMEBUFFER]===de?!1:(s.bindFramebuffer(s.FRAMEBUFFER,de),f[s.DRAW_FRAMEBUFFER]=de,f[s.READ_FRAMEBUFFER]=de,!0):f[H]===de?!1:(s.bindFramebuffer(H,de),f[H]=de,!0)}function Y(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),f[H]||null}function ee(H,de){let Te=p,Ae=!1;if(H){Te=d.get(de),Te===void 0&&(Te=[],d.set(de,Te));let Fe=H.textures;if(Te.length!==Fe.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Re=Fe.length;ye<Re;ye++)Te[ye]=s.COLOR_ATTACHMENT0+ye;Te.length=Fe.length,Ae=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Te)}function K(H){return g!==H?(s.useProgram(H),g=H,!0):!1}let N={[tr]:s.FUNC_ADD,[G_]:s.FUNC_SUBTRACT,[V_]:s.FUNC_REVERSE_SUBTRACT};N[W_]=s.MIN,N[X_]=s.MAX;let O={[wo]:s.ZERO,[nn]:s.ONE,[q_]:s.SRC_COLOR,[fc]:s.SRC_ALPHA,[Q_]:s.SRC_ALPHA_SATURATE,[J_]:s.DST_COLOR,[Z_]:s.DST_ALPHA,[Y_]:s.ONE_MINUS_SRC_COLOR,[dc]:s.ONE_MINUS_SRC_ALPHA,[K_]:s.ONE_MINUS_DST_COLOR,[$_]:s.ONE_MINUS_DST_ALPHA,[j_]:s.CONSTANT_COLOR,[ex]:s.ONE_MINUS_CONSTANT_COLOR,[tx]:s.CONSTANT_ALPHA,[ix]:s.ONE_MINUS_CONSTANT_ALPHA};function z(H,de,Te,Ae,Fe,ye,Re,ge,Se,Ee){if(H===js){m===!0&&(k(s.BLEND),m=!1);return}if(m===!1&&(P(s.BLEND),m=!0),H!==er){if(H!==x||Ee!==E){if((y!==tr||S!==tr)&&(s.blendEquation(s.FUNC_ADD),y=tr,S=tr),Ee)switch(H){case Ua:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ws:s.blendFunc(s.ONE,s.ONE);break;case om:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case Ua:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case om:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case am:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}w=null,v=null,M=null,_=null,b.set(0,0,0),T=0,x=H,E=Ee}return}Fe=Fe||de,ye=ye||Te,Re=Re||Ae,(de!==y||Fe!==S)&&(s.blendEquationSeparate(N[de],N[Fe]),y=de,S=Fe),(Te!==w||Ae!==v||ye!==M||Re!==_)&&(s.blendFuncSeparate(O[Te],O[Ae],O[ye],O[Re]),w=Te,v=Ae,M=ye,_=Re),(ge.equals(b)===!1||Se!==T)&&(s.blendColor(ge.r,ge.g,ge.b,Se),b.copy(ge),T=Se),x=H,E=!1}function C(H,de){H.side===wt?k(s.CULL_FACE):P(s.CULL_FACE);let Te=H.side===ri;de&&(Te=!Te),X(Te),H.blending===Ua&&H.transparent===!1?z(js):z(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),W(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?P(s.SAMPLE_ALPHA_TO_COVERAGE):k(s.SAMPLE_ALPHA_TO_COVERAGE)}function X(H){F!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),F=H)}function se(H){H!==k_?(P(s.CULL_FACE),H!==U&&(H===rm?s.cullFace(s.BACK):H===z_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):k(s.CULL_FACE),U=H}function ue(H){H!==D&&(J&&s.lineWidth(H),D=H)}function W(H,de,Te){H?(P(s.POLYGON_OFFSET_FILL),($!==de||Q!==Te)&&($=de,Q=Te,o.getReversed()&&(de=-de,Te=-Te),s.polygonOffset(de,Te))):k(s.POLYGON_OFFSET_FILL)}function Z(H){H?P(s.SCISSOR_TEST):k(s.SCISSOR_TEST)}function _e(H){H===void 0&&(H=s.TEXTURE0+ne-1),L!==H&&(s.activeTexture(H),L=H)}function q(H,de,Te){Te===void 0&&(L===null?Te=s.TEXTURE0+ne-1:Te=L);let Ae=pe[Te];Ae===void 0&&(Ae={type:void 0,texture:void 0},pe[Te]=Ae),(Ae.type!==H||Ae.texture!==de)&&(L!==Te&&(s.activeTexture(Te),L=Te),s.bindTexture(H,de||Ue[H]),Ae.type=H,Ae.texture=de)}function Ye(){let H=pe[L];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Qe(){try{s.compressedTexImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function qe(){try{s.compressedTexImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function he(){try{s.texSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Ze(){try{s.texSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function Ne(){try{s.compressedTexSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Be(){try{s.compressedTexSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function I(){try{s.texStorage2D(...arguments)}catch(H){st("WebGLState:",H)}}function A(){try{s.texStorage3D(...arguments)}catch(H){st("WebGLState:",H)}}function ie(){try{s.texImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function be(){try{s.texImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function xe(H){return u[H]!==void 0?u[H]:s.getParameter(H)}function Ce(H,de){u[H]!==de&&(s.pixelStorei(H,de),u[H]=de)}function De(H){le.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),le.copy(H))}function oe(H){Me.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Me.copy(H))}function me(H,de){let Te=c.get(de);Te===void 0&&(Te=new WeakMap,c.set(de,Te));let Ae=Te.get(H);Ae===void 0&&(Ae=s.getUniformBlockIndex(de,H.name),s.uniformBlockBinding(de,Ae,Ae),Te.set(H,Ae))}function Pe(H,de,Te){let Fe=c.get(de).get(H);l[Fe]!==Te&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,Te),l[Fe]=Te)}function He(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,pe={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,w=null,v=null,S=null,M=null,_=null,b=new Ie(0,0,0),T=0,E=!1,F=null,U=null,D=null,$=null,Q=null,le.set(0,0,s.canvas.width,s.canvas.height),Me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:k,bindFramebuffer:B,getBoundFramebuffer:Y,drawBuffers:ee,useProgram:K,setBlending:z,setMaterial:C,setFlipSided:X,setCullFace:se,setLineWidth:ue,setPolygonOffset:W,setScissorTest:Z,activeTexture:_e,bindTexture:q,unbindTexture:Ye,compressedTexImage2D:Qe,compressedTexImage3D:qe,texImage2D:ie,texImage3D:be,pixelStorei:Ce,getParameter:xe,updateUBOMapping:me,uniformBlockBinding:Pe,texStorage2D:I,texStorage3D:A,texSubImage2D:he,texSubImage3D:Ze,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Be,scissor:De,viewport:oe,reset:He}}function XE(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return m?new OffscreenCanvas(I,A):va("canvas")}function y(I,A,ie){let be=1,xe=Be(I);if((xe.width>ie||xe.height>ie)&&(be=ie/Math.max(xe.width,xe.height)),be<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ce=Math.floor(be*xe.width),De=Math.floor(be*xe.height);f===void 0&&(f=x(Ce,De));let oe=A?x(Ce,De):f;return oe.width=Ce,oe.height=De,oe.getContext("2d").drawImage(I,0,0,Ce,De),it("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ce+"x"+De+")."),oe}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),I;return I}function w(I){return I.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,A,ie,be,xe,Ce=!1){if(I!==null){if(s[I]!==void 0)return s[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let De;be&&(De=e.get("EXT_texture_norm16"),De||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===s.RED&&(ie===s.FLOAT&&(oe=s.R32F),ie===s.HALF_FLOAT&&(oe=s.R16F),ie===s.UNSIGNED_BYTE&&(oe=s.R8),ie===s.UNSIGNED_SHORT&&De&&(oe=De.R16_EXT),ie===s.SHORT&&De&&(oe=De.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(oe=s.R8UI),ie===s.UNSIGNED_SHORT&&(oe=s.R16UI),ie===s.UNSIGNED_INT&&(oe=s.R32UI),ie===s.BYTE&&(oe=s.R8I),ie===s.SHORT&&(oe=s.R16I),ie===s.INT&&(oe=s.R32I)),A===s.RG&&(ie===s.FLOAT&&(oe=s.RG32F),ie===s.HALF_FLOAT&&(oe=s.RG16F),ie===s.UNSIGNED_BYTE&&(oe=s.RG8),ie===s.UNSIGNED_SHORT&&De&&(oe=De.RG16_EXT),ie===s.SHORT&&De&&(oe=De.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(oe=s.RG8UI),ie===s.UNSIGNED_SHORT&&(oe=s.RG16UI),ie===s.UNSIGNED_INT&&(oe=s.RG32UI),ie===s.BYTE&&(oe=s.RG8I),ie===s.SHORT&&(oe=s.RG16I),ie===s.INT&&(oe=s.RG32I)),A===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),ie===s.UNSIGNED_INT&&(oe=s.RGB32UI),ie===s.BYTE&&(oe=s.RGB8I),ie===s.SHORT&&(oe=s.RGB16I),ie===s.INT&&(oe=s.RGB32I)),A===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),ie===s.UNSIGNED_INT&&(oe=s.RGBA32UI),ie===s.BYTE&&(oe=s.RGBA8I),ie===s.SHORT&&(oe=s.RGBA16I),ie===s.INT&&(oe=s.RGBA32I)),A===s.RGB&&(ie===s.UNSIGNED_SHORT&&De&&(oe=De.RGB16_EXT),ie===s.SHORT&&De&&(oe=De.RGB16_SNORM_EXT),ie===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(oe=s.R11F_G11F_B10F)),A===s.RGBA){let me=Ce?Hl:_t.getTransfer(xe);ie===s.FLOAT&&(oe=s.RGBA32F),ie===s.HALF_FLOAT&&(oe=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(oe=me===St?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT&&De&&(oe=De.RGBA16_EXT),ie===s.SHORT&&De&&(oe=De.RGBA16_SNORM_EXT),ie===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(I,A){let ie;return I?A===null||A===ss||A===Eo?ie=s.DEPTH24_STENCIL8:A===sn?ie=s.DEPTH32F_STENCIL8:A===Fa&&(ie=s.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===Eo?ie=s.DEPTH_COMPONENT24:A===sn?ie=s.DEPTH_COMPONENT32F:A===Fa&&(ie=s.DEPTH_COMPONENT16),ie}function b(I,A){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=new WeakRef(I);i.get(I).__ref=A,p.add(A),g.register(I,A,A)}function E(I){let A=i.get(I).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function F(I){D(I.target)}function U(I){$(I.target)}function D(I){I.removeEventListener("dispose",F),E(I),ne(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function $(I){I.removeEventListener("dispose",U),E(I),te(I)}function Q(){for(let I of p){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?$(A):D(A))}p.clear(),u.clear()}function ne(I){let A=i.get(I);if(A.__webglInit===void 0)return;let ie=I.source,be=d.get(ie);if(be){let xe=be[A.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&J(I),Object.keys(be).length===0&&d.delete(ie)}i.remove(I)}function J(I){let A=i.get(I);s.deleteTexture(A.__webglTexture);let ie=I.source,be=d.get(ie);delete be[A.__cacheKey],o.memory.textures--}function te(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ie=I.depthTexture;if(ie&&ie.renderTarget===I&&D(ie),I.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(A.__webglFramebuffer[xe]))for(let Ce=0;Ce<A.__webglFramebuffer[xe].length;Ce++)s.deleteFramebuffer(A.__webglFramebuffer[xe][Ce]);else s.deleteFramebuffer(A.__webglFramebuffer[xe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[xe])}else{if(Array.isArray(A.__webglFramebuffer))for(let xe=0;xe<A.__webglFramebuffer.length;xe++)s.deleteFramebuffer(A.__webglFramebuffer[xe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let xe=0;xe<A.__webglColorRenderbuffer.length;xe++)A.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[xe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let be=I.textures;for(let xe=0,Ce=be.length;xe<Ce;xe++){let De=i.get(be[xe]);De.__webglTexture&&(s.deleteTexture(De.__webglTexture),o.memory.textures--),i.remove(be[xe])}i.remove(I)}let G=0;function L(){G=0}function pe(){return G}function we(I){G=I}function Ve(){let I=G;return I>=n.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,I}function le(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Me(I,A){let ie=i.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ie.__version!==I.version){let be=I.image;if(be===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{z(ie,I,A);return}}else I.isExternalTexture&&(ie.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+A)}function Le(I,A){let ie=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){z(ie,I,A);return}else I.isExternalTexture&&(ie.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+A)}function Ue(I,A){let ie=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){z(ie,I,A);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+A)}function P(I,A){let ie=i.get(I);if(I.version>0&&ie.__version!==I.version){C(ie,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+A)}let k={[ga]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[_a]:s.MIRRORED_REPEAT},B={[Kt]:s.NEAREST,[$u]:s.NEAREST_MIPMAP_NEAREST,[cm]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[rx]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},Y={[cx]:s.NEVER,[xm]:s.ALWAYS,[hx]:s.LESS,[gm]:s.LEQUAL,[ux]:s.EQUAL,[_m]:s.GEQUAL,[fx]:s.GREATER,[dx]:s.NOTEQUAL};function ee(I,A){let ie=A.magFilter,be=A.minFilter;if(A.type===sn&&A.format!==_s&&A.format!==Es&&e.has("OES_texture_float_linear")===!1&&((ie!==Kt||be!==Kt&&be!==$u)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Kt,be=be!==Kt&&be!==Mi&&A.mipmaps.length>0?$u:Kt),s.texParameteri(I,s.TEXTURE_WRAP_S,k[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,k[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,k[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,B[ie]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,B[be]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==cm&&A.minFilter!==ns||A.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function K(I,A){let ie=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",F),T(A));let be=A.source,xe=d.get(be);xe===void 0&&(xe={},d.set(be,xe));let Ce=le(A);if(Ce!==I.__cacheKey){xe[Ce]===void 0&&(xe[Ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),xe[Ce].usedTimes++;let De=xe[I.__cacheKey];De!==void 0&&(xe[I.__cacheKey].usedTimes--,De.usedTimes===0&&J(A)),I.__cacheKey=Ce,I.__webglTexture=xe[Ce].texture}return ie}function N(I,A,ie){return Math.floor(Math.floor(I/ie)/A)}function O(I,A,ie,be){let Ce=I.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ie,be,A.data);else{Ce.sort((He,H)=>He.start-H.start);let De=0;for(let He=1;He<Ce.length;He++){let H=Ce[De],de=Ce[He],Te=H.start+H.count,Ae=N(de.start,A.width,4),Fe=N(H.start,A.width,4);de.start<=Te+1&&Ae===Fe&&N(de.start+de.count-1,A.width,4)===Ae?H.count=Math.max(H.count,de.start+de.count-H.start):(++De,Ce[De]=de)}Ce.length=De+1;let oe=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let He=0,H=Ce.length;He<H;He++){let de=Ce[He],Te=Math.floor(de.start/4),Ae=Math.ceil(de.count/4),Fe=Te%A.width,ye=Math.floor(Te/A.width),Re=Ae,ge=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,Fe,ye,Re,ge,ie,be,A.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,oe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function z(I,A,ie){let be=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(be=s.TEXTURE_3D);let xe=K(I,A),Ce=A.source;t.bindTexture(be,I.__webglTexture,s.TEXTURE0+ie);let De=i.get(Ce);if(Ce.version!==De.__version||xe===!0){if(t.activeTexture(s.TEXTURE0+ie),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ge=_t.getPrimaries(_t.workingColorSpace),Se=A.colorSpace===os?null:_t.getPrimaries(A.colorSpace),Ee=A.colorSpace===os||ge===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let me=y(A.image,!1,n.maxTextureSize);me=Ne(A,me);let Pe=r.convert(A.format,A.colorSpace),He=r.convert(A.type),H=M(A.internalFormat,Pe,He,A.normalized,A.colorSpace,A.isVideoTexture);ee(be,A);let de,Te=A.mipmaps,Ae=A.isVideoTexture!==!0,Fe=De.__version===void 0||xe===!0,ye=Ce.dataReady,Re=b(A,me);if(A.isDepthTexture)H=_(A.format===Es,A.type),Fe&&(Ae?t.texStorage2D(s.TEXTURE_2D,1,H,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,H,me.width,me.height,0,Pe,He,null));else if(A.isDataTexture)if(Te.length>0){Ae&&Fe&&t.texStorage2D(s.TEXTURE_2D,Re,H,Te[0].width,Te[0].height);for(let ge=0,Se=Te.length;ge<Se;ge++)de=Te[ge],Ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,de.width,de.height,Pe,He,de.data):t.texImage2D(s.TEXTURE_2D,ge,H,de.width,de.height,0,Pe,He,de.data);A.generateMipmaps=!1}else Ae?(Fe&&t.texStorage2D(s.TEXTURE_2D,Re,H,me.width,me.height),ye&&O(A,me,Pe,He)):t.texImage2D(s.TEXTURE_2D,0,H,me.width,me.height,0,Pe,He,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ae&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,H,Te[0].width,Te[0].height,me.depth);for(let ge=0,Se=Te.length;ge<Se;ge++)if(de=Te[ge],A.format!==rs)if(Pe!==null)if(Ae){if(ye)if(A.layerUpdates.size>0){let Ee=Em(de.width,de.height,A.format,A.type);for(let ve of A.layerUpdates){let Oe=de.data.subarray(ve*Ee/de.data.BYTES_PER_ELEMENT,(ve+1)*Ee/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,ve,de.width,de.height,1,Pe,Oe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,de.width,de.height,me.depth,Pe,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,H,de.width,de.height,me.depth,0,de.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,de.width,de.height,me.depth,Pe,He,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,H,de.width,de.height,me.depth,0,Pe,He,de.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ae&&Fe&&t.texStorage2D(s.TEXTURE_2D,Re,H,Te[0].width,Te[0].height);for(let ge=0,Se=Te.length;ge<Se;ge++)de=Te[ge],A.format!==rs?Pe!==null?Ae?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,de.width,de.height,Pe,de.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,H,de.width,de.height,0,de.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,de.width,de.height,Pe,He,de.data):t.texImage2D(s.TEXTURE_2D,ge,H,de.width,de.height,0,Pe,He,de.data)}else if(A.isDataArrayTexture)if(Ae){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,H,me.width,me.height,me.depth),ye)if(A.layerUpdates.size>0){let ge=Em(me.width,me.height,A.format,A.type);for(let Se of A.layerUpdates){let Ee=me.data.subarray(Se*ge/me.data.BYTES_PER_ELEMENT,(Se+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Se,me.width,me.height,1,Pe,He,Ee)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Pe,He,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,H,me.width,me.height,me.depth,0,Pe,He,me.data);else if(A.isData3DTexture)Ae?(Fe&&t.texStorage3D(s.TEXTURE_3D,Re,H,me.width,me.height,me.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Pe,He,me.data)):t.texImage3D(s.TEXTURE_3D,0,H,me.width,me.height,me.depth,0,Pe,He,me.data);else if(A.isFramebufferTexture){if(Fe)if(Ae)t.texStorage2D(s.TEXTURE_2D,Re,H,me.width,me.height);else{let ge=me.width,Se=me.height;for(let Ee=0;Ee<Re;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,H,ge,Se,0,Pe,He,null),ge>>=1,Se>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ge=s.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==ge){ge.appendChild(me),u.add(A),ge.onpaint=Oe=>{let ht=Oe.changedElements;for(let ot of u)ht.includes(ot.image)&&(ot.needsUpdate=!0)},ge.requestPaint();return}let Se;try{Se=ge.getElementImageDefaultSize(me)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;ge.requestPaint();return}let Ee=Math.ceil(Se.width),ve=Math.ceil(Se.height);if(Ee===0||ve===0)return;(Fe||I.__width!==Ee||I.__height!==ve)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ee,ve,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ee,I.__height=ve),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,me,{width:Ee,height:ve}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ae&&Fe){let ge=Be(Te[0]);t.texStorage2D(s.TEXTURE_2D,Re,H,ge.width,ge.height)}for(let ge=0,Se=Te.length;ge<Se;ge++)de=Te[ge],Ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Pe,He,de):t.texImage2D(s.TEXTURE_2D,ge,H,Pe,He,de);A.generateMipmaps=!1}else if(Ae){if(Fe){let ge=Be(me);t.texStorage2D(s.TEXTURE_2D,Re,H,ge.width,ge.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,He,me)}else t.texImage2D(s.TEXTURE_2D,0,H,Pe,He,me);w(A)&&A.mipmapsAutoUpdate===!0&&v(be),De.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function C(I,A,ie){if(A.image.length!==6)return;let be=K(I,A),xe=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ie);let Ce=i.get(xe);if(xe.version!==Ce.__version||be===!0){t.activeTexture(s.TEXTURE0+ie);let De=_t.getPrimaries(_t.workingColorSpace),oe=A.colorSpace===os?null:_t.getPrimaries(A.colorSpace),me=A.colorSpace===os||De===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,He=A.image[0]&&A.image[0].isDataTexture,H=[];for(let ve=0;ve<6;ve++)!Pe&&!He?H[ve]=y(A.image[ve],!0,n.maxCubemapSize):H[ve]=He?A.image[ve].image:A.image[ve],H[ve]=Ne(A,H[ve]);let de=H[0],Te=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),Fe=M(A.internalFormat,Te,Ae,A.normalized,A.colorSpace),ye=A.isVideoTexture!==!0,Re=Ce.__version===void 0||be===!0,ge=xe.dataReady,Se=b(A,de);ee(s.TEXTURE_CUBE_MAP,A);let Ee;if(A.isDepthTexture){if(Fe=_(A.format===Es,A.type),Re)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,de.width,de.height);else for(let ve=0;ve<6;ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Fe,de.width,de.height,0,Te,Ae,null)}else if(Pe){ye&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Fe,de.width,de.height);for(let ve=0;ve<6;ve++){Ee=H[ve].mipmaps;for(let Oe=0;Oe<Ee.length;Oe++){let ht=Ee[Oe];A.format!==rs?Te!==null?ye?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,ht.width,ht.height,Te,ht.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Fe,ht.width,ht.height,0,ht.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,ht.width,ht.height,Te,Ae,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Fe,ht.width,ht.height,0,Te,Ae,ht.data)}}}else{if(Ee=A.mipmaps,ye&&Re){Ee.length>0&&Se++;let ve=Be(H[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(He){ye?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,H[ve].width,H[ve].height,Te,Ae,H[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Fe,H[ve].width,H[ve].height,0,Te,Ae,H[ve].data);for(let Oe=0;Oe<Ee.length;Oe++){let ot=Ee[Oe].image[ve].image;ye?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,ot.width,ot.height,Te,Ae,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Fe,ot.width,ot.height,0,Te,Ae,ot.data)}}else{ye?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Te,Ae,H[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Fe,Te,Ae,H[ve]);for(let Oe=0;Oe<Ee.length;Oe++){let ht=Ee[Oe];ye?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,Te,Ae,ht.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Fe,Te,Ae,ht.image[ve])}}}w(A)&&A.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),Ce.__version=xe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function X(I,A,ie,be,xe,Ce){let De=r.convert(ie.format,ie.colorSpace),oe=r.convert(ie.type),me=M(ie.internalFormat,De,oe,ie.normalized,ie.colorSpace),Pe=i.get(A),He=i.get(ie);if(He.__renderTarget=A,!Pe.__hasExternalTextures){let H=Math.max(1,A.width>>Ce),de=Math.max(1,A.height>>Ce);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,Ce,me,H,de,A.depth,0,De,oe,null):t.texImage2D(xe,Ce,me,H,de,0,De,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),he(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,xe,He.__webglTexture,0,qe(A)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,xe,He.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(I,A,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let be=A.depthTexture,xe=be&&be.isDepthTexture?be.type:null,Ce=_(A.stencilBuffer,xe),De=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(A),Ce,A.width,A.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(A),Ce,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,I)}else{let be=A.textures;for(let xe=0;xe<be.length;xe++){let Ce=be[xe],De=r.convert(Ce.format,Ce.colorSpace),oe=r.convert(Ce.type),me=M(Ce.internalFormat,De,oe,Ce.normalized,Ce.colorSpace);he(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(A),me,A.width,A.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(A),me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(I,A,ie){let be=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=i.get(A.depthTexture);xe.__renderTarget=A;let Ce=be?A.depthTexture.image[0]:A.depthTexture.image;(!xe.__webglTexture||Ce.width!==A.width||Ce.height!==A.height)&&(Ce.width=A.width,Ce.height=A.height,A.depthTexture.needsUpdate=!0),be?P(A.depthTexture,0):Me(A.depthTexture,0);let De=xe.__webglTexture,oe=qe(A),me=be?s.TEXTURE_CUBE_MAP_POSITIVE_X+ie:s.TEXTURE_2D,Pe=A.depthTexture.format===Es?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===_s)he(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,me,De,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,me,De,0);else if(A.depthTexture.format===Es)he(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,me,De,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,me,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(I){let A=i.get(I),ie=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let be=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),be){let xe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,be.removeEventListener("dispose",xe)};be.addEventListener("dispose",xe),A.__depthDisposeCallback=xe}A.__boundDepthTexture=be}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ie)for(let be=0;be<6;be++)ue(A.__webglFramebuffer[be],I,be);else I.texture.mipmaps.length>0?ue(A.__webglFramebuffer[0],I,0):ue(A.__webglFramebuffer,I,0);else if(ie){A.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[be]),A.__webglDepthbuffer[be]===void 0)A.__webglDepthbuffer[be]=s.createRenderbuffer(),se(A.__webglDepthbuffer[be],I,!1);else{let xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),se(A.__webglDepthbuffer,I,!1);else{let xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(I,A,ie){let be=i.get(I);A!==void 0&&X(be.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&W(I)}function _e(I){let A=I.texture,ie=i.get(I),be=i.get(A);I.addEventListener("dispose",U),T(I);let xe=I.textures,Ce=I.isWebGLCubeRenderTarget===!0,De=xe.length>1;if(De||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=A.version,o.memory.textures++),Ce){ie.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){ie.__webglFramebuffer[oe]=[];for(let me=0;me<A.mipmaps.length;me++)ie.__webglFramebuffer[oe][me]=s.createFramebuffer()}else ie.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)ie.__webglFramebuffer[oe]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(De)for(let oe=0,me=xe.length;oe<me;oe++){let Pe=i.get(xe[oe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&he(I)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let oe=0;oe<xe.length;oe++){let me=xe[oe];ie.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[oe]);let Pe=r.convert(me.format,me.colorSpace),He=r.convert(me.type),H=M(me.internalFormat,Pe,He,me.normalized,me.colorSpace,I.isXRRenderTarget===!0),de=qe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,de,H,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,ie.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),se(ie.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),ee(s.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)X(ie.__webglFramebuffer[oe][me],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,me);else X(ie.__webglFramebuffer[oe],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(A)?v(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(De){for(let oe=0,me=xe.length;oe<me;oe++){let Pe=xe[oe],He=i.get(Pe),H=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(H,He.__webglTexture),ee(H,Pe),X(ie.__webglFramebuffer,I,Pe,s.COLOR_ATTACHMENT0+oe,H,0),w(Pe)&&v(H)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,be.__webglTexture),ee(oe,A),A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)X(ie.__webglFramebuffer[me],I,A,s.COLOR_ATTACHMENT0,oe,me);else X(ie.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,oe,0);w(A)?v(oe):A.mipmaps.length>0&&s.texParameteri(oe,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&W(I)}function q(I){let A=I.textures;for(let ie=0,be=A.length;ie<be;ie++){let xe=A[ie];if(w(xe)&&xe.mipmapsAutoUpdate===!0){let Ce=S(I),De=i.get(xe).__webglTexture;t.bindTexture(Ce,De),v(Ce),t.unbindTexture()}}}let Ye=[];function Qe(I){if(I.samples>0){if(he(I)===!1){let A=I.textures,ie=I.width,be=I.height,xe=s.COLOR_BUFFER_BIT,Ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=i.get(I),oe=A.length>1;if(oe)for(let Pe=0;Pe<A.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let He=i.get(A[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,He,0)}s.blitFramebuffer(0,0,ie,be,0,0,ie,be,xe,s.NEAREST),l===!0&&(Ye.length=0,Ye.push(s.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ye.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let Pe=0;Pe<A.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let He=i.get(A[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,He,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function qe(I){return Math.min(n.maxSamples,I.samples)}function he(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ne(I,A){let ie=I.colorSpace,be=I.format,xe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ie!==zl&&ie!==os&&(_t.getTransfer(ie)===St?(be!==rs||xe!==fn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",ie)),A}function Be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=L,this.getTextureUnits=pe,this.setTextureUnits=we,this.setTexture2D=Me,this.setTexture2DArray=Le,this.setTexture3D=Ue,this.setTextureCube=P,this.rebindTextures=Z,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=X,this.useMultisampledRTT=he,this.dispose=Q}function qE(s,e){function t(i,n=os){let r,o=_t.getTransfer(n);if(i===fn)return s.UNSIGNED_BYTE;if(i===Ku)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qu)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fm)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===dm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===hm)return s.BYTE;if(i===um)return s.SHORT;if(i===Fa)return s.UNSIGNED_SHORT;if(i===Ju)return s.INT;if(i===ss)return s.UNSIGNED_INT;if(i===sn)return s.FLOAT;if(i===Si)return s.HALF_FLOAT;if(i===pm)return s.ALPHA;if(i===mm)return s.RGB;if(i===rs)return s.RGBA;if(i===_s)return s.DEPTH_COMPONENT;if(i===Es)return s.DEPTH_STENCIL;if(i===ju)return s.RED;if(i===ef)return s.RED_INTEGER;if(i===Fr)return s.RG;if(i===tf)return s.RG_INTEGER;if(i===nf)return s.RGBA_INTEGER;if(i===Sc||i===bc||i===wc||i===Tc)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sf||i===rf||i===of||i===af)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===of)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===af)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lf||i===cf||i===hf||i===uf||i===ff||i===Ec||i===df)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lf||i===cf)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uf)return r.COMPRESSED_R11_EAC;if(i===ff)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ec)return r.COMPRESSED_RG11_EAC;if(i===df)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pf||i===mf||i===gf||i===_f||i===xf||i===vf||i===yf||i===Mf||i===Sf||i===bf||i===wf||i===Tf||i===Ef||i===Af)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_f)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tf)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ef)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Af)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rf||i===Cf||i===Pf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rf)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===If||i===Lf||i===Ac||i===Df)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===If)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var YE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new at({vertexShader:YE,fragmentShader:ZE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Om=class extends xs{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Fm,x={},y=t.getContextAttributes(),w=null,v=null,S=[],M=[],_=new ae,b=null,T=null,E=new di;E.viewport=new Pt;let F=new di;F.viewport=new Pt;let U=[E,F],D=new Yu,$=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Me=S[le];return Me===void 0&&(Me=new ba,S[le]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(le){let Me=S[le];return Me===void 0&&(Me=new ba,S[le]=Me),Me.getGripSpace()},this.getHand=function(le){let Me=S[le];return Me===void 0&&(Me=new ba,S[le]=Me),Me.getHandSpace()};function ne(le){let Me=M.indexOf(le.inputSource);if(Me===-1)return;let Le=S[Me];Le!==void 0&&(Le.update(le.inputSource,le.frame,c||o),Le.dispatchEvent({type:le.type,data:le.inputSource}))}function J(){n.removeEventListener("select",ne),n.removeEventListener("selectstart",ne),n.removeEventListener("selectend",ne),n.removeEventListener("squeeze",ne),n.removeEventListener("squeezestart",ne),n.removeEventListener("squeezeend",ne),n.removeEventListener("end",J),n.removeEventListener("inputsourceschange",te);for(let le=0;le<S.length;le++){let Me=M[le];Me!==null&&(M[le]=null,S[le].disconnect(Me))}$=null,Q=null,m.reset();for(let le in x)delete x[le];if(e.setRenderTarget(w),d=null,f=null,u=null,n=null,v=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),T!==null){let le=T.camera;le.fov=T.fov,le.zoom=T.zoom,le.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(le){if(n=le,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",ne),n.addEventListener("selectstart",ne),n.addEventListener("selectend",ne),n.addEventListener("squeeze",ne),n.addEventListener("squeezestart",ne),n.addEventListener("squeezeend",ne),n.addEventListener("end",J),n.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ue=null,P=null;y.depth&&(P=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?Es:_s,Ue=y.stencil?Eo:ss);let k={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(k),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ai(f.textureWidth,f.textureHeight,{format:rs,type:fn,depthTexture:new Ys(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,t,Le),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ai(d.framebufferWidth,d.framebufferHeight,{format:rs,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ve.setContext(n),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(le){for(let Me=0;Me<le.removed.length;Me++){let Le=le.removed[Me],Ue=M.indexOf(Le);Ue>=0&&(M[Ue]=null,S[Ue].disconnect(Le))}for(let Me=0;Me<le.added.length;Me++){let Le=le.added[Me],Ue=M.indexOf(Le);if(Ue===-1){for(let k=0;k<S.length;k++)if(k>=M.length){M.push(Le),Ue=k;break}else if(M[k]===null){M[k]=Le,Ue=k;break}if(Ue===-1)break}let P=S[Ue];P&&P.connect(Le)}}function G(le,Me){Me===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Me.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(n===null)return;let Me=le.near,Le=le.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),D.near=F.near=E.near=Me,D.far=F.far=E.far=Le,($!==D.near||Q!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),$=D.near,Q=D.far),D.layers.mask=le.layers.mask|6,E.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Ue=le.parent,P=D.cameras;G(D,Ue);for(let k=0;k<P.length;k++)G(P[k],Ue);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&le.isPerspectiveCamera&&(T={camera:le,fov:le.fov,zoom:le.zoom}),L(le,D,Ue)};function L(le,Me,Le){Le===null?le.matrix.copy(Me.matrixWorld):(le.matrix.copy(Le.matrixWorld),le.matrix.invert(),le.matrix.multiply(Me.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Me.projectionMatrix),le.projectionMatrixInverse.copy(Me.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=yu*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(le){l=le,f!==null&&(f.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(le){return x[le]};let pe=null;function we(le,Me){if(h=Me.getViewerPose(c||o),p=Me,h!==null){let Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ue=!1;Le.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let Y=0;Y<Le.length;Y++){let ee=Le[Y],K=null;if(d!==null)K=d.getViewport(ee);else{let O=u.getViewSubImage(f,ee);K=O.viewport,Y===0&&(e.setRenderTargetTextures(v,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(v))}let N=U[Y];N===void 0&&(N=new di,N.layers.enable(Y),N.viewport=new Pt,U[Y]=N),N.matrix.fromArray(ee.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ee.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(K.x,K.y,K.width,K.height),Y===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(N)}let P=n.enabledFeatures;if(P&&P.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Y=u.getDepthInformation(Le[0]);Y&&Y.isValid&&Y.texture&&m.init(Y,n.renderState)}if(P&&P.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let Y=0;Y<Le.length;Y++){let ee=Le[Y].camera;if(ee){let K=x[ee];K||(K=new Yl,x[ee]=K);let N=u.getCameraImage(ee);K.sourceTexture=N}}}}for(let Le=0;Le<S.length;Le++){let Ue=M[Le],P=S[Le];Ue!==null&&P!==void 0&&P.update(Ue,Me,c||o)}pe&&pe(le,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),p=null}let Ve=new Yx;Ve.setAnimationLoop(we),this.setAnimationLoop=function(le){pe=le},this.dispose=function(){}}},$E=new Et,nv=new et;nv.set(-1,0,0,0,1,0,0,0,1);function JE(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,bm(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function n(m,x,y,w,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ri&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ri&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4($E.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nv),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=w*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ri&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function KE(s,e,t,i){let n={},r={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,n[y.id])}function a(y,w){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let S=w.program;i.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=s.createBuffer(),v=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,_=v.length;M<_;M++){let b=v[M];if(Array.isArray(b))for(let T=0,E=b.length;T<E;T++)h(b[T],M,T,S);else h(b,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,v,S){if(f(y,w,v,S)===!0){let M=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let T=0;T<_.length;T++){let E=_[T],F=g(E,!0);u(E,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function u(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function f(y,w,v,S){let M=y.value,_=w+"_"+v;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let b=S[_],T=!1;for(let E=0;E<M.length;E++)d(M[E],b,E)===!0&&(T=!0);return T}return d(M,S,_)}function d(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let S=w[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let w=y.uniforms,v=0,S=16;for(let _=0,b=w.length;_<b;_++){let T=Array.isArray(w[_])?w[_]:[w[_]];for(let E=0,F=T.length;E<F;E++){let U=T[E],D=Array.isArray(U.value)?U.value:[U.value],$=Array.isArray(w[_])||Array.isArray(U.value),Q=v;for(let J=0,te=D.length;J<te;J++){let G=D[J],L=g(G,$),pe=v%S,we=pe%L.boundary,Ve=pe+we;v+=we,Ve!==0&&S-Ve<L.storage&&(v+=S-Ve),J===0&&(Q=v),v+=L.storage}let ne=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ne((v-Q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Q}}let M=v%S;return M>0&&(v+=S-M),y.__size=v,y.__cache={},this}function g(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function x(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:x}}var QE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function jE(){return As===null&&(As=new Vl(QE,16,16,Fr,Si),As.name="DFG_LUT",As.minFilter=Mi,As.magFilter=Mi,As.wrapS=zn,As.wrapT=zn,As.generateMipmaps=!1,As.needsUpdate=!0),As}var Or=class{constructor(e={}){let{canvas:t=mx(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=fn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,m=new Set([nf,tf,ef]),x=new Set([fn,ss,Fa,Eo,Ku,Qu]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,_=[],b=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,U=null,D=null,$=null,Q=null;this._outputColorSpace=Xt;let ne=0,J=0,te=null,G=-1,L=null,pe=new Pt,we=new Pt,Ve=null,le=new Ie(0),Me=0,Le=t.width,Ue=t.height,P=1,k=null,B=null,Y=new Pt(0,0,Le,Ue),ee=new Pt(0,0,Le,Ue),K=!1,N=new Ar,O=new wu,z=!1,C=!1,X=new Et,se=new V,ue=new Pt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function _e(){return te===null?P:1}let q=i;function Ye(R,j){return t.getContext(R,j)}let Qe,qe,he,Ze,Ne,Be,I,A,ie,be,xe,Ce,De,oe,me,Pe,He,H,de,Te,Ae,Fe,ye;try{let R={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ve,!1),q===null){let j="webgl2";if(q=Ye(j,R),q===null)throw Ye(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(R){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),st("WebGLRenderer: "+R.message),R}function Re(){Qe=new hT(q),Qe.init(),Ae=new qE(q,Qe),qe=new jw(q,Qe,e,Ae),he=new WE(q,Qe),qe.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),D=q.createFramebuffer(),$=q.createFramebuffer(),Q=q.createFramebuffer(),Ze=new dT(q),Ne=new PE,Be=new XE(q,Qe,he,Ne,qe,Ae,Ze),I=new cT(E),A=new fb(q),Fe=new Kw(q,A),ie=new uT(q,A,Ze,Fe),be=new mT(q,ie,A,Fe,Ze),H=new pT(q,qe,Be),me=new eT(Ne),xe=new CE(E,I,Qe,qe,Fe,me),Ce=new JE(E,Ne),De=new LE,oe=new BE(Qe),He=new Jw(E,I,he,be,p,l),Pe=new VE(E,be,qe),ye=new KE(q,Ze,qe,he),de=new Qw(q,Qe,Ze),Te=new fT(q,Qe,Ze),Ze.programs=xe.programs,E.capabilities=qe,E.extensions=Qe,E.properties=Ne,E.renderLists=De,E.shadowMap=Pe,E.state=he,E.info=Ze}g!==fn&&(T=new _T(g,t.width,t.height,a,n,r));let ge=new Om(E,q);this.xr=ge,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=Qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R===void 0||R===P||(P=R,this.setSize(Le,Ue,!1))},this.getSize=function(R){return R.set(Le,Ue)},this.setSize=function(R,j,fe=!0){if(ge.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=R,Ue=j,t.width=Math.floor(R*P),t.height=Math.floor(j*P),fe===!0&&(t.style.width=R+"px",t.style.height=j+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(Le*P,Ue*P).floor()},this.setDrawingBufferSize=function(R,j,fe){Le=R,Ue=j,P=fe,t.width=Math.floor(R*fe),t.height=Math.floor(j*fe),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(g===fn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(pe)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,j,fe,re){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,j,fe,re),he.viewport(pe.copy(Y).multiplyScalar(_e()).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,j,fe,re){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,j,fe,re),he.scissor(we.copy(ee).multiplyScalar(_e()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){he.setScissorTest(K=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){B=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,fe=!0){let re=0;if(R){let ce=!1;if(te!==null){let ke=te.texture.format;ce=m.has(ke)}if(ce){let ke=te.texture.type,Je=x.has(ke),ze=He.getClearColor(),We=He.getClearAlpha(),tt=ze.r,rt=ze.g,xt=ze.b;Je?(y[0]=tt,y[1]=rt,y[2]=xt,y[3]=We,q.clearBufferuiv(q.COLOR,0,y)):(w[0]=tt,w[1]=rt,w[2]=xt,w[3]=We,q.clearBufferiv(q.COLOR,0,w))}else re|=q.COLOR_BUFFER_BIT}j&&(re|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&q.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),T!==null&&T.dispose(),He.dispose(),De.dispose(),oe.dispose(),Be.dispose(),Ne.dispose(),I.dispose(),be.dispose(),ie.dispose(),Fe.dispose(),ye.dispose(),xe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Dt),ge.removeEventListener("sessionend",At),mi.stop()};function Se(R){R.preventDefault(),ym("WebGLRenderer: Context Lost."),F=!0}function Ee(){ym("WebGLRenderer: Context Restored."),F=!1;let R=Ze.autoReset,j=Pe.enabled,fe=Pe.autoUpdate,re=Pe.needsUpdate,ce=Pe.type;Re(),Ze.autoReset=R,Pe.enabled=j,Pe.autoUpdate=fe,Pe.needsUpdate=re,Pe.type=ce}function ve(R){st("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){let j=R.target;j.removeEventListener("dispose",Oe),ht(j)}function ht(R){ot(R),Ne.remove(R)}function ot(R){let j=Ne.get(R).programs;j!==void 0&&(j.forEach(function(fe){xe.releaseProgram(fe)}),(R.isShaderMaterial||R.isNodeMaterial)&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,fe,re,ce,ke){j===null&&(j=W);let Je=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,ze=Ln(R,j,fe,re,ce);he.setMaterial(re,Je);let We=fe.index,tt=1;if(re.wireframe===!0){if(We=ie.getWireframeAttribute(fe),We===void 0)return;tt=2}let rt=fe.drawRange,xt=fe.attributes.position,je=rt.start*tt,gt=(rt.start+rt.count)*tt;ke!==null&&(je=Math.max(je,ke.start*tt),gt=Math.min(gt,(ke.start+ke.count)*tt)),We!==null?(je=Math.max(je,0),gt=Math.min(gt,We.count)):xt!=null&&(je=Math.max(je,0),gt=Math.min(gt,xt.count));let ti=gt-je;if(ti<0||ti===1/0)return;Fe.setup(ce,re,ze,fe,We);let Bt,Ut=de;if(We!==null&&(Bt=A.get(We),Ut=Te,Ut.setIndex(Bt)),ce.isMesh)re.wireframe===!0?(he.setLineWidth(re.wireframeLinewidth*_e()),Ut.setMode(q.LINES)):Ut.setMode(q.TRIANGLES);else if(ce.isLine){let Ni=re.linewidth;Ni===void 0&&(Ni=1),he.setLineWidth(Ni*_e()),ce.isLineSegments?Ut.setMode(q.LINES):ce.isLineLoop?Ut.setMode(q.LINE_LOOP):Ut.setMode(q.LINE_STRIP)}else ce.isPoints?Ut.setMode(q.POINTS):ce.isSprite&&Ut.setMode(q.TRIANGLES);if(ce.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Ni=ce._multiDrawStarts,Ke=ce._multiDrawCounts,Yi=ce._multiDrawCount,Tt=We?A.get(We).bytesPerElement:1,Wr=Ne.get(re).currentProgram.getUniforms();for(let Ui=0;Ui<Yi;Ui++)Wr.setValue(q,"_gl_DrawID",Ui),Ut.render(Ni[Ui]/Tt,Ke[Ui])}else if(ce.isInstancedMesh)Ut.renderInstances(je,ti,ce.count);else if(fe.isInstancedBufferGeometry){let Ni=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ke=Math.min(fe.instanceCount,Ni);Ut.renderInstances(je,ti,Ke)}else Ut.render(je,ti)};function Gt(R,j,fe,re){U!==null&&R.isNodeMaterial&&U.setObject(re,R),z===!0&&me.setState(R,fe,!1),R.transparent===!0&&R.side===wt&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,mn(R,j,re),R.side=Cn,R.needsUpdate=!0,mn(R,j,re),R.side=wt):mn(R,j,re)}this.compile=function(R,j,fe=null){fe===null&&(fe=R),U!==null&&U.renderStart(R,j,fe),M=oe.get(fe),M.init(j),b.push(M),fe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(j.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),R!==fe&&R.traverseVisible(function(ce){ce.isLight&&ce.layers.test(j.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),C=this.localClippingEnabled,z=me.init(this.clippingPlanes,C),z===!0&&me.setGlobalState(this.clippingPlanes,j),U!==null&&Pe.render(M.state.shadowsArray,fe,j);let re=new Set;return R.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let ke=ce.material;if(ke)if(Array.isArray(ke))for(let Je=0;Je<ke.length;Je++){let ze=ke[Je];Gt(ze,fe,j,ce),re.add(ze)}else Gt(ke,fe,j,ce),re.add(ke)}),M=b.pop(),U!==null&&U.renderEnd(),re},this.compileAsync=function(R,j,fe=null){let re=this.compile(R,j,fe);return new Promise(ce=>{function ke(){if(re.forEach(function(Je){let We=Ne.get(Je).currentProgram;(We===void 0||We.isReady())&&re.delete(Je)}),re.size===0){ce(R);return}setTimeout(ke,10)}Qe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let li=null;function Vt(R){li&&li(R)}function Dt(){mi.stop()}function At(){mi.start()}let mi=new Yx;mi.setAnimationLoop(Vt),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){li=R,ge.setAnimationLoop(R),R===null?mi.stop():mi.start()},ge.addEventListener("sessionstart",Dt),ge.addEventListener("sessionend",At),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(R,j);let fe=ge.enabled===!0&&ge.isPresenting===!0,re=T!==null&&(te===null||fe)&&T.begin(E,te);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(j),j=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,j,te),M=oe.get(R,b.length),M.init(j),M.state.textureUnits=Be.getTextureUnits(),b.push(M),X.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?O.setFromArrayCamera(j):N.setFromProjectionMatrix(X,Hn,j.reversedDepth),C=this.localClippingEnabled,z=me.init(this.clippingPlanes,C),S=De.get(R,_.length),S.init(),_.push(S),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Je=E.xr.getDepthSensingMesh();Je!==null&&Nt(Je,j,-1/0,E.sortObjects)}Nt(R,j,0,E.sortObjects),S.finish(),U!==null&&U.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(k,B),Z=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Z&&He.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),z===!0&&me.beginShadows();let ce=M.state.shadowsArray;if(Pe.render(ce,R,j),z===!0&&me.endShadows(),(re&&T.hasRenderPass())===!1){let Je=S.opaque,ze=S.transmissive;if(M.setupLights(),j.isArrayCamera){let We=j.cameras;if(ze.length>0)for(let tt=0,rt=We.length;tt<rt;tt++){let xt=We[tt];pn(Je,ze,R,xt)}Z&&He.render(R);for(let tt=0,rt=We.length;tt<rt;tt++){let xt=We[tt];Di(S,R,xt,xt.viewport)}}else ze.length>0&&pn(Je,ze,R,j),Z&&He.render(R),Di(S,R,j)}te!==null&&J===0&&(Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te)),re&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,j),Fe.resetDefaultState(),G=-1,L=null,b.pop(),b.length>0?(M=b[b.length-1],Be.setTextureUnits(M.state.textureUnits),z===!0&&me.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,U!==null&&U.renderEnd()};function Nt(R,j,fe,re){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Je=j.isArrayCamera?O:N;if(!R.frustumCulled||R.intersectsFrustum(Je)){re&&ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let ze=be.update(R),We=R.material;We.visible&&S.push(R,ze,We,fe,ue.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){let Je=j.isArrayCamera?O:N;if(!R.frustumCulled||R.intersectsFrustum(Je)){let ze=be.update(R),We=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ue.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ue.copy(ze.boundingSphere.center)),ue.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(We)){let tt=ze.groups;for(let rt=0,xt=tt.length;rt<xt;rt++){let je=tt[rt],gt=We[je.materialIndex];gt&&gt.visible&&S.push(R,ze,gt,fe,ue.z,je,j)}}else We.visible&&S.push(R,ze,We,fe,ue.z,null,j)}}}let ke=R.children;for(let Je=0,ze=ke.length;Je<ze;Je++)Nt(ke[Je],j,fe,re)}function Di(R,j,fe,re){let{opaque:ce,transmissive:ke,transparent:Je}=R;M.setupLightsView(fe),z===!0&&me.setGlobalState(E.clippingPlanes,fe),re&&he.viewport(pe.copy(re)),ce.length>0&&jt(ce,j,fe),ke.length>0&&jt(ke,j,fe),Je.length>0&&jt(Je,j,fe),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function pn(R,j,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[re.id]===void 0){let je=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[re.id]=new ai(1,1,{generateMipmaps:!0,type:je?Si:fn,minFilter:ns,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ke=M.state.transmissionRenderTarget[re.id],Je=re.viewport||pe;ke.setSize(Je.z*E.transmissionResolutionScale,Je.w*E.transmissionResolutionScale);let ze=E.getRenderTarget(),We=E.getActiveCubeFace(),tt=E.getActiveMipmapLevel();E.setRenderTarget(ke),E.getClearColor(le),Me=E.getClearAlpha(),Me<1&&E.setClearColor(16777215,.5),E.clear(),Z&&He.render(fe);let rt=E.toneMapping;E.toneMapping=Ts;let xt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),M.setupLightsView(re),z===!0&&me.setGlobalState(E.clippingPlanes,re),jt(R,fe,re),Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,ti=j.length;gt<ti;gt++){let Bt=j[gt],{object:Ut,geometry:Ni,material:Ke,group:Yi}=Bt;if(Ke.side===wt&&Ut.layers.test(re.layers)){let Tt=Ke.side;Ke.side=ri,Ke.needsUpdate=!0,ci(Ut,fe,re,Ni,Ke,Yi),Ke.side=Tt,Ke.needsUpdate=!0,je=!0}}je===!0&&(Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke))}E.setRenderTarget(ze,We,tt),E.setClearColor(le,Me),xt!==void 0&&(re.viewport=xt),E.toneMapping=rt}function jt(R,j,fe){let re=j.isScene===!0?j.overrideMaterial:null;for(let ce=0,ke=R.length;ce<ke;ce++){let Je=R[ce],{object:ze,geometry:We,group:tt}=Je,rt=Je.material;rt.allowOverride===!0&&re!==null&&(rt=re),ze.layers.test(fe.layers)&&ci(ze,j,fe,We,rt,tt)}}function ci(R,j,fe,re,ce,ke){U!==null&&ce.isNodeMaterial&&U.setObject(R,ce),R.onBeforeRender(E,j,fe,re,ce,ke),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ce.onBeforeRender(E,j,fe,re,R,ke),ce.transparent===!0&&ce.side===wt&&ce.forceSinglePass===!1?(ce.side=ri,ce.needsUpdate=!0,E.renderBufferDirect(fe,j,re,ce,R,ke),ce.side=Cn,ce.needsUpdate=!0,E.renderBufferDirect(fe,j,re,ce,R,ke),ce.side=wt):E.renderBufferDirect(fe,j,re,ce,R,ke),R.onAfterRender(E,j,fe,re,ce,ke)}function gi(R){let j=0;for(let fe of R)fe.texture!==null&&j++;return j}function mn(R,j,fe){j.isScene!==!0&&(j=W);let re=Ne.get(R),ce=M.state.lights,ke=M.state.shadowsArray,Je=ce.state.version,ze=xe.getParameters(R,ce.state,ke,j,fe,M.state.lightProbeGridArray),We=xe.getProgramCacheKey(ze),tt=re.programs;re.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,re.fog=j.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;re.envMap=I.get(R.envMap||re.environment,rt),re.envMapRotation=re.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",Oe),tt=new Map,re.programs=tt,re.programVariants=new Map);let xt=tt.get(We);if(xt!==void 0){if(re.currentProgram===xt&&re.lightsStateVersion===Je)return ei(R,ze),xt}else ze.uniforms=xe.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,fe,ze),R.onBeforeCompile(ze,E),xt=xe.acquireProgram(ze,We),tt.set(We,xt),re.uniforms=ze.uniforms;let je=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(je.clippingPlanes=me.uniform),ei(R,ze),re.needsLights=Uc(R),re.lightsStateVersion=Je,re.needsLights&&(je.ambientLightColor.value=ce.state.ambient,je.sunLights.value=ce.state.sun,je.sunLightShadows.value=ce.state.sunShadow,je.directionalLights.value=ce.state.directional,je.directionalLightShadows.value=ce.state.directionalShadow,je.spotLights.value=ce.state.spot,je.spotLightShadows.value=ce.state.spotShadow,je.rectAreaLights.value=ce.state.rectArea,je.ltc_1.value=ce.state.rectAreaLTC1,je.ltc_2.value=ce.state.rectAreaLTC2,je.pointLights.value=ce.state.point,je.pointLightShadows.value=ce.state.pointShadow,je.hemisphereLights.value=ce.state.hemi,je.sunShadowMatrix.value=ce.state.sunShadowMatrix,je.sunShadowCascade.value=ce.state.sunShadowCascade,je.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,je.spotLightMatrix.value=ce.state.spotLightMatrix,je.spotLightMap.value=ce.state.spotLightMap,je.pointShadowMatrix.value=ce.state.pointShadowMatrix),re.numLightProbeGrids=gi(M.state.lightProbeGridArray),re.currentProgram=xt,re.uniformsList=null,xt}function Po(R,j,fe,re,ce){let ke=Ne.get(R),Je=ke.currentProgram.id+","+re+","+ce,ze=ke.programVariants.get(Je);return ze===void 0?(ze=mn(R,j,fe),ke.programVariants.set(Je,ze)):(ke.currentProgram=ze,ke.uniformsList=null,ke.outputColorSpace=re,ke.toneMapping=ce),ze}function _i(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=Ba.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ei(R,j){let fe=Ne.get(R);fe.outputColorSpace=j.outputColorSpace,fe.batching=j.batching,fe.batchingColor=j.batchingColor,fe.instancing=j.instancing,fe.instancingColor=j.instancingColor,fe.instancingMorph=j.instancingMorph,fe.skinning=j.skinning,fe.morphTargets=j.morphTargets,fe.morphNormals=j.morphNormals,fe.morphColors=j.morphColors,fe.morphTargetsCount=j.morphTargetsCount,fe.numClippingPlanes=j.numClippingPlanes,fe.numIntersection=j.numClipIntersection,fe.vertexAlphas=j.vertexAlphas,fe.vertexTangents=j.vertexTangents,fe.toneMapping=j.toneMapping}function Ln(R,j,fe,re,ce){j.isScene!==!0&&(j=W),Be.resetTextureUnits();let ke=j.fog,Je=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?j.environment:null,ze=te===null?E.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_t.workingColorSpace,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,tt=I.get(re.envMap||Je,We),rt=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,xt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),je=!!fe.morphAttributes.position,gt=!!fe.morphAttributes.normal,ti=!!fe.morphAttributes.color,Bt=Ts;re.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Bt=E.toneMapping);let Ut=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ni=Ut!==void 0?Ut.length:0,Ke=Ne.get(re),Yi=M.state.lights;if(z===!0&&(C===!0||R!==L)){let zt=R===L&&re.id===G;me.setState(re,R,zt)}let Tt=!1,Wr=!1;re.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Yi.state.version||ce.isBatchedMesh&&Ke.batching===!1||!ce.isBatchedMesh&&Ke.batching===!0||ce.isBatchedMesh&&Ke.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ke.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ke.instancing===!1||!ce.isInstancedMesh&&Ke.instancing===!0||ce.isSkinnedMesh&&Ke.skinning===!1||!ce.isSkinnedMesh&&Ke.skinning===!0||ce.isInstancedMesh&&Ke.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ke.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ke.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ke.instancingMorph===!1&&ce.morphTexture!==null||Ke.envMap!==tt||re.fog===!0&&Ke.fog!==ke||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==me.numPlanes||Ke.numIntersection!==me.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==xt||Ke.morphTargets!==je||Ke.morphNormals!==gt||Ke.morphColors!==ti||Ke.morphTargetsCount!==Ni||Ke.numLightProbeGrids!==gi(M.state.lightProbeGridArray)?Tt=!0:(Ke.outputColorSpace!==ze||Ke.toneMapping!==Bt)&&(Wr=!0):(Tt=!0,Ke.__version=re.version);let Ui=Ke.currentProgram;(Tt===!0||Wr===!0)&&(Ui=Wr===!0?Po(re,j,ce,ze,Bt):mn(re,j,ce),U&&re.isNodeMaterial&&U.onUpdateProgram(re,Ui,Ke));let Fc=!1,ar=!1,Xr=!1,yt=Ui.getUniforms(),Ti=Ke.uniforms;if(he.useProgram(Ui.program)&&(Fc=!0,ar=!0,Xr=!0),re.id!==G&&(G=re.id,ar=!0),Fc||L!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),yt.setValue(q,"projectionMatrix",R.projectionMatrix),yt.setValue(q,"viewMatrix",R.matrixWorldInverse);let xi=yt.map.cameraPosition;xi!==void 0&&xi.setValue(q,se.setFromMatrixPosition(R.matrixWorld)),qe.logarithmicDepthBuffer&&yt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&yt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),L!==R&&(L=R,ar=!0,Xr=!0)}if(Ke.needsLights&&(Yi.state.sunShadowMap.length>0&&yt.setValue(q,"sunShadowMap",Yi.state.sunShadowMap,Be),Yi.state.directionalShadowMap.length>0&&yt.setValue(q,"directionalShadowMap",Yi.state.directionalShadowMap,Be),Yi.state.spotShadowMap.length>0&&yt.setValue(q,"spotShadowMap",Yi.state.spotShadowMap,Be),Yi.state.pointShadowMap.length>0&&yt.setValue(q,"pointShadowMap",Yi.state.pointShadowMap,Be)),ce.isSkinnedMesh){yt.setOptional(q,ce,"bindMatrix"),yt.setOptional(q,ce,"bindMatrixInverse");let zt=ce.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(q,"boneTexture",zt.boneTexture,Be))}ce.isBatchedMesh&&(yt.setOptional(q,ce,"batchingTexture"),yt.setValue(q,"batchingTexture",ce._matricesTexture,Be),yt.setOptional(q,ce,"batchingIdTexture"),yt.setValue(q,"batchingIdTexture",ce._indirectTexture,Be),yt.setOptional(q,ce,"batchingColorTexture"),ce._colorsTexture!==null&&yt.setValue(q,"batchingColorTexture",ce._colorsTexture,Be));let Wn=fe.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&H.update(ce,fe,Ui),(ar||Ke.receiveShadow!==ce.receiveShadow)&&(Ke.receiveShadow=ce.receiveShadow,yt.setValue(q,"receiveShadow",ce.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&j.environment!==null&&(Ti.envMapIntensity.value=j.environmentIntensity),Ti.dfgLUT!==void 0&&(Ti.dfgLUT.value=jE()),ar){if(yt.setValue(q,"toneMappingExposure",E.toneMappingExposure),Ke.needsLights&&$a(Ti,Xr),ke&&re.fog===!0&&Ce.refreshFogUniforms(Ti,ke),Ce.refreshMaterialUniforms(Ti,re,P,Ue,M.state.transmissionRenderTarget[R.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let zt=v,xi=0;for(let as of M.state.lightProbeGridArray)as.texture!==null&&(zt.textures[xi]=as.texture,zt.min[xi]=as.boundingBox.min,zt.max[xi]=as.boundingBox.max,zt.resolution[xi]=as.resolution,zt.intensity[xi]=as.intensity,xi++);for(let as in zt)zt[as].length=xi;Ti.probesSH.value=zt.textures,Ti.probesMin.value=zt.min,Ti.probesMax.value=zt.max,Ti.probesResolution.value=zt.resolution,Ti.probesIntensity.value=zt.intensity}Ba.upload(q,_i(Ke),Ti,Be)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ba.upload(q,_i(Ke),Ti,Be),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&yt.setValue(q,"center",ce.center),yt.setValue(q,"modelViewMatrix",ce.modelViewMatrix),yt.setValue(q,"normalMatrix",ce.normalMatrix),yt.setValue(q,"modelMatrix",ce.matrixWorld),re.uniformsGroups!==void 0){let zt=re.uniformsGroups;for(let xi=0,as=zt.length;xi<as;xi++){let Gm=zt[xi];ye.update(Gm,Ui),ye.bind(Gm,Ui)}}return Ui}function $a(R,j){R.ambientLightColor.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Uc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(R,j,fe){let re=Ne.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ne.get(R.texture).__webglTexture=j,Ne.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){let fe=Ne.get(R);fe.__webglFramebuffer=j,fe.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,fe=0){te=R,ne=j,J=fe;let re=null,ce=!1,ke=!1;if(R){let ze=Ne.get(R);if(ze.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(q.FRAMEBUFFER,ze.__webglFramebuffer),pe.copy(R.viewport),we.copy(R.scissor),Ve=R.scissorTest,he.viewport(pe),he.scissor(we),he.setScissorTest(Ve),G=-1;return}else if(ze.__webglFramebuffer===void 0)Be.setupRenderTarget(R);else if(ze.__hasExternalTextures)Be.rebindTextures(R,Ne.get(R.texture).__webglTexture,Ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let rt=R.depthTexture;if(ze.__boundDepthTexture!==rt){if(rt!==null&&Ne.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ke=!0);let tt=Ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[j])?re=tt[j][fe]:re=tt[j],ce=!0):R.samples>0&&Be.useMultisampledRTT(R)===!1?re=Ne.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?re=tt[fe]:re=tt,pe.copy(R.viewport),we.copy(R.scissor),Ve=R.scissorTest}else pe.copy(Y).multiplyScalar(P).round(),we.copy(ee).multiplyScalar(P).round(),Ve=K;if(fe!==0&&(re=D),he.bindFramebuffer(q.FRAMEBUFFER,re)&&he.drawBuffers(R,re),he.viewport(pe),he.scissor(we),he.setScissorTest(Ve),ce){let ze=Ne.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+j,ze.__webglTexture,fe)}else if(ke){let ze=j;for(let We=0;We<R.textures.length;We++){let tt=Ne.get(R.textures[We]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+We,tt.__webglTexture,fe,ze)}}else if(R!==null&&fe!==0){let ze=Ne.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ze.__webglTexture,fe)}G=-1};function or(R){let j=Ne.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=qe.textureFormatReadable(R.format),j.__typeReadable=qe.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,fe,re,ce,ke,Je,ze=0){if(!(R&&R.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(We=We[Je]),Array.isArray(We)&&(We=We[0]),We){let tt=he.getBoundFramebuffer(q.READ_FRAMEBUFFER);he.bindFramebuffer(q.READ_FRAMEBUFFER,We);try{let rt=R.textures[ze],xt=rt.format,je=rt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ze);let gt=or(rt);if(gt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-re&&fe>=0&&fe<=R.height-ce&&q.readPixels(j,fe,re,ce,Ae.convert(xt),Ae.convert(je),ke)}finally{he.bindFramebuffer(q.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,j,fe,re,ce,ke,Je,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(We=We[Je]),Array.isArray(We)&&(We=We[0]),We)if(j>=0&&j<=R.width-re&&fe>=0&&fe<=R.height-ce){let tt=he.getBoundFramebuffer(q.READ_FRAMEBUFFER);he.bindFramebuffer(q.READ_FRAMEBUFFER,We);let rt=R.textures[ze],xt=rt.format,je=rt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ze);let gt=or(rt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ti=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ti),q.bufferData(q.PIXEL_PACK_BUFFER,ke.byteLength,q.STREAM_READ),q.readPixels(j,fe,re,ce,Ae.convert(xt),Ae.convert(je),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(q.READ_FRAMEBUFFER,tt);let Bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await _x(q,Bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ti),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ke),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ti),q.deleteSync(Bt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,fe=0){let re=Math.pow(2,-fe),ce=Math.floor(R.image.width*re),ke=Math.floor(R.image.height*re),Je=j!==null?j.x:0,ze=j!==null?j.y:0;Be.setTexture2D(R,0),he.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,fe,0,0,Je,ze,ce,ke),he.unbindTexture()},this.copyTextureToTexture=function(R,j,fe=null,re=null,ce=0,ke=0){let Je,ze,We,tt,rt,xt,je,gt,ti,Bt=R.isCompressedTexture?R.mipmaps[ke]:R.image;if(fe!==null)Je=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,tt=fe.min.x,rt=fe.min.y,xt=fe.isBox3?fe.min.z:0;else{let yt=Math.pow(2,-ce);Je=Math.floor(R.width*yt),ze=Math.floor(R.height*yt),R.isDataArrayTexture?We=Bt.depth:R.isData3DTexture?We=Math.floor(Bt.depth*yt):We=1,tt=0,rt=0,xt=0}re!==null?(je=re.x,gt=re.y,ti=re.z):(je=0,gt=0,ti=0);let Ut=Ae.convert(j.format),Ni=Ae.convert(j.type),Ke;j.isData3DTexture?(Be.setTexture3D(j,0),Ke=q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Be.setTexture2DArray(j,0),Ke=q.TEXTURE_2D_ARRAY):(Be.setTexture2D(j,0),Ke=q.TEXTURE_2D),he.activeTexture(q.TEXTURE0),he.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,j.flipY),he.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),he.pixelStorei(q.UNPACK_ALIGNMENT,j.unpackAlignment);let Yi=he.getParameter(q.UNPACK_ROW_LENGTH),Tt=he.getParameter(q.UNPACK_IMAGE_HEIGHT),Wr=he.getParameter(q.UNPACK_SKIP_PIXELS),Ui=he.getParameter(q.UNPACK_SKIP_ROWS),Fc=he.getParameter(q.UNPACK_SKIP_IMAGES);he.pixelStorei(q.UNPACK_ROW_LENGTH,Bt.width),he.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Bt.height),he.pixelStorei(q.UNPACK_SKIP_PIXELS,tt),he.pixelStorei(q.UNPACK_SKIP_ROWS,rt),he.pixelStorei(q.UNPACK_SKIP_IMAGES,xt);let ar=R.isDataArrayTexture||R.isData3DTexture,Xr=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let yt=Ne.get(R),Ti=Ne.get(j),Wn=Ne.get(yt.__renderTarget),zt=Ne.get(Ti.__renderTarget);he.bindFramebuffer(q.READ_FRAMEBUFFER,Wn.__webglFramebuffer),he.bindFramebuffer(q.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let xi=0;xi<We;xi++)ar&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(R).__webglTexture,ce,xt+xi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(j).__webglTexture,ke,ti+xi)),q.blitFramebuffer(tt,rt,tt+Je,rt+ze,je,gt,je+Je,gt+ze,q.DEPTH_BUFFER_BIT,q.NEAREST);he.bindFramebuffer(q.READ_FRAMEBUFFER,null),he.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ce!==0||R.isRenderTargetTexture||Ne.has(R)){let yt=Ne.get(R),Ti=Ne.get(j);he.bindFramebuffer(q.READ_FRAMEBUFFER,$),he.bindFramebuffer(q.DRAW_FRAMEBUFFER,Q);for(let Wn=0;Wn<We;Wn++)ar?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,yt.__webglTexture,ce,xt+Wn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,ce),Xr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ti.__webglTexture,ke,ti+Wn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ti.__webglTexture,ke),ce!==0?q.blitFramebuffer(tt,rt,tt+Je,rt+ze,je,gt,je+Je,gt+ze,q.COLOR_BUFFER_BIT,q.NEAREST):Xr?q.copyTexSubImage3D(Ke,ke,je,gt,ti+Wn,tt,rt,Je,ze):q.copyTexSubImage2D(Ke,ke,je,gt,tt,rt,Je,ze);he.bindFramebuffer(q.READ_FRAMEBUFFER,null),he.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Xr?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Ke,ke,je,gt,ti,Je,ze,We,Ut,Ni,Bt.data):j.isCompressedArrayTexture?q.compressedTexSubImage3D(Ke,ke,je,gt,ti,Bt.width,Bt.height,We,Ut,Bt.data):q.texSubImage3D(Ke,ke,je,gt,ti,Je,ze,We,Ut,Ni,Bt):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ke,je,gt,Je,ze,Ut,Ni,Bt.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ke,je,gt,Bt.width,Bt.height,Ut,Bt.data):q.texSubImage2D(q.TEXTURE_2D,ke,je,gt,Je,ze,Ut,Ni,Bt);he.pixelStorei(q.UNPACK_ROW_LENGTH,Yi),he.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Tt),he.pixelStorei(q.UNPACK_SKIP_PIXELS,Wr),he.pixelStorei(q.UNPACK_SKIP_ROWS,Ui),he.pixelStorei(q.UNPACK_SKIP_IMAGES,Fc),ke===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&q.generateMipmap(Ke),he.unbindTexture()},this.initRenderTarget=function(R){Ne.get(R).__webglFramebuffer===void 0&&Be.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Be.setTextureCube(R,0):R.isData3DTexture?Be.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Be.setTexture2DArray(R,0):Be.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){ne=0,J=0,te=null,he.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Qt=new Er,Hf=new V,sv=new ae,rv=new ae,ov=new ae,Gf=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,i=this.weightAttribute,n=e?e.count/3:t.count/3,r=new Float32Array(n);for(let l=0;l<n;l++){let c=1,h=3*l,u=3*l+1,f=3*l+2;e&&(h=e.getX(h),u=e.getX(u),f=e.getX(f)),i&&(c=i.getX(h)+i.getX(u)+i.getX(f)),Qt.a.fromBufferAttribute(t,h),Qt.b.fromBufferAttribute(t,u),Qt.c.fromBufferAttribute(t,f),c*=Qt.getArea(),r[l]=c}let o=new Float32Array(n),a=0;for(let l=0;l<n;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,i,n){let r=this._sampleFaceIndex();return this._sampleFace(r,e,t,i,n)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,i=0,n=t.length-1,r=-1;for(;i<=n;){let o=Math.ceil((i+n)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?n=o-1:i=o+1}return r}_sampleFace(e,t,i,n,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),Qt.a.fromBufferAttribute(this.positionAttribute,c),Qt.b.fromBufferAttribute(this.positionAttribute,h),Qt.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)),i!==void 0&&(this.normalAttribute!==void 0?(Qt.a.fromBufferAttribute(this.normalAttribute,c),Qt.b.fromBufferAttribute(this.normalAttribute,h),Qt.c.fromBufferAttribute(this.normalAttribute,u),i.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)).normalize()):Qt.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(Qt.a.fromBufferAttribute(this.colorAttribute,c),Qt.b.fromBufferAttribute(this.colorAttribute,h),Qt.c.fromBufferAttribute(this.colorAttribute,u),Hf.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)),n.r=Hf.x,n.g=Hf.y,n.b=Hf.z),r!==void 0&&this.uvAttribute!==void 0&&(sv.fromBufferAttribute(this.uvAttribute,c),rv.fromBufferAttribute(this.uvAttribute,h),ov.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(sv,o).addScaledVector(rv,a).addScaledVector(ov,1-(o+a))),this}};function kr(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=av(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let p=av(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function av(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?sn:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Jt(o,t,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else o.set(h.array,l);l+=h.count*t}return n!==void 0&&(a.gpuType=n),a}var eA=new Float64Array(1),T2=new Int32Array(eA.buffer);var Lc=Xt,Ga=class s extends Qs{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,n){let r=this,o=new ac(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){n?n(l):console.error(l),r.manager.itemError(e)}},i,n)}parse(e){let t=this;function i(P,k){if(P.nodeType!==1||(k=g(P,k),k.display==="none"))return;P.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let B=S(P),Y=!1,ee=null;switch(P.nodeName){case"path":P.hasAttribute("d")&&(ee=n(P));break;case"rect":ee=l(P);break;case"polygon":ee=c(P);break;case"polyline":ee=h(P);break;case"circle":ee=u(P);break;case"ellipse":ee=f(P);break;case"line":ee=d(P);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":Y=!0;break;case"use":let O=(P.getAttributeNS("http://www.w3.org/1999/xlink","href")||P.getAttribute("href")||"").substring(1),z=P.viewportElement.getElementById(O);z?i(z,k):console.warn("SVGLoader: 'use node' references non-existent node id: "+O);break;default:}if(ee){lv.test(k.fill)&&(k.fill=k.color),lv.test(k.stroke)&&(k.stroke=k.color),k.fill!==void 0&&k.fill!=="none"&&!k.fill.startsWith("url")&&ee.color.setStyle(k.fill,Lc),b(ee,Me),Q.push(ee);let N=Object.assign({},k);N.strokeWidth=k.strokeWidth*D(Me),ee.userData={node:P,style:N,transform:Me.clone(),gradients:J}}let K=P.childNodes;for(let N=0;N<K.length;N++){let O=K[N];Y||O.nodeName!=="symbol"&&i(O,k)}B&&(te.pop(),te.length>0?Me.copy(te[te.length-1]):Me.identity())}function n(P){let k=new is,B=new ae,Y=new ae,ee=new ae,K=!1,N=P.getAttribute("d");if(N===""||N==="none")return null;let O=N.match(/[a-df-z][^a-df-z]*/ig);for(let z=0,C=O.length;z<C;z++){let X=O[z],se=X.charAt(0),ue=X.slice(1).trim();K===!0&&(se!=="M"&&se!=="m"&&se!=="Z"&&se!=="z"&&k.moveTo(ee.x,ee.y),K=!1);let W;switch(se){case"M":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2)B.x=W[Z+0],B.y=W[Z+1],Y.x=B.x,Y.y=B.y,Z===0?k.moveTo(B.x,B.y):k.lineTo(B.x,B.y),Z===0&&ee.copy(B);break;case"H":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z++)B.x=W[Z],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"V":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z++)B.y=W[Z],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"L":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2)B.x=W[Z+0],B.y=W[Z+1],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"C":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=6)k.bezierCurveTo(W[Z+0],W[Z+1],W[Z+2],W[Z+3],W[Z+4],W[Z+5]),Y.x=W[Z+2],Y.y=W[Z+3],B.x=W[Z+4],B.y=W[Z+5];break;case"S":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=4)k.bezierCurveTo(m(B.x,Y.x),m(B.y,Y.y),W[Z+0],W[Z+1],W[Z+2],W[Z+3]),Y.x=W[Z+0],Y.y=W[Z+1],B.x=W[Z+2],B.y=W[Z+3];break;case"Q":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=4)k.quadraticCurveTo(W[Z+0],W[Z+1],W[Z+2],W[Z+3]),Y.x=W[Z+0],Y.y=W[Z+1],B.x=W[Z+2],B.y=W[Z+3];break;case"T":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2){let q=m(B.x,Y.x),Ye=m(B.y,Y.y);k.quadraticCurveTo(q,Ye,W[Z+0],W[Z+1]),Y.x=q,Y.y=Ye,B.x=W[Z+0],B.y=W[Z+1]}break;case"A":W=x(ue,[3,4],7);for(let Z=0,_e=W.length;Z<_e;Z+=7){if(W[Z+5]==B.x&&W[Z+6]==B.y)continue;let q=B.clone();B.x=W[Z+5],B.y=W[Z+6],Y.x=B.x,Y.y=B.y,o(k,W[Z],W[Z+1],W[Z+2],W[Z+3],W[Z+4],q,B)}break;case"m":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2)B.x+=W[Z+0],B.y+=W[Z+1],Y.x=B.x,Y.y=B.y,Z===0?k.moveTo(B.x,B.y):k.lineTo(B.x,B.y),Z===0&&ee.copy(B);break;case"h":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z++)B.x+=W[Z],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"v":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z++)B.y+=W[Z],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"l":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2)B.x+=W[Z+0],B.y+=W[Z+1],Y.x=B.x,Y.y=B.y,k.lineTo(B.x,B.y);break;case"c":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=6)k.bezierCurveTo(B.x+W[Z+0],B.y+W[Z+1],B.x+W[Z+2],B.y+W[Z+3],B.x+W[Z+4],B.y+W[Z+5]),Y.x=B.x+W[Z+2],Y.y=B.y+W[Z+3],B.x+=W[Z+4],B.y+=W[Z+5];break;case"s":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=4)k.bezierCurveTo(m(B.x,Y.x),m(B.y,Y.y),B.x+W[Z+0],B.y+W[Z+1],B.x+W[Z+2],B.y+W[Z+3]),Y.x=B.x+W[Z+0],Y.y=B.y+W[Z+1],B.x+=W[Z+2],B.y+=W[Z+3];break;case"q":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=4)k.quadraticCurveTo(B.x+W[Z+0],B.y+W[Z+1],B.x+W[Z+2],B.y+W[Z+3]),Y.x=B.x+W[Z+0],Y.y=B.y+W[Z+1],B.x+=W[Z+2],B.y+=W[Z+3];break;case"t":W=x(ue);for(let Z=0,_e=W.length;Z<_e;Z+=2){let q=m(B.x,Y.x),Ye=m(B.y,Y.y);k.quadraticCurveTo(q,Ye,B.x+W[Z+0],B.y+W[Z+1]),Y.x=q,Y.y=Ye,B.x=B.x+W[Z+0],B.y=B.y+W[Z+1]}break;case"a":W=x(ue,[3,4],7);for(let Z=0,_e=W.length;Z<_e;Z+=7){if(W[Z+5]==0&&W[Z+6]==0)continue;let q=B.clone();B.x+=W[Z+5],B.y+=W[Z+6],Y.x=B.x,Y.y=B.y,o(k,W[Z],W[Z+1],W[Z+2],W[Z+3],W[Z+4],q,B)}break;case"Z":case"z":k.currentPath.autoClose=!0,k.currentPath.curves.length>0&&(B.copy(ee),k.currentPath.currentPoint.copy(B),K=!0);break;default:console.warn(X)}}return k}function r(P){if(!(!P.sheet||!P.sheet.cssRules||!P.sheet.cssRules.length))for(let k=0;k<P.sheet.cssRules.length;k++){let B=P.sheet.cssRules[k];if(B.type!==1)continue;let Y=B.selectorText.split(/,/gm).filter(Boolean).map(K=>K.trim()),ee={};for(let K=0;K<B.style.length;K++){let N=B.style[K];ee[N]=B.style.getPropertyValue(N)}for(let K=0;K<Y.length;K++)ne.set(Y[K],Object.assign(ne.get(Y[K])||{},ee))}}function o(P,k,B,Y,ee,K,N,O){if(k==0||B==0){P.lineTo(O.x,O.y);return}Y=Y*Math.PI/180,k=Math.abs(k),B=Math.abs(B);let z=(N.x-O.x)/2,C=(N.y-O.y)/2,X=Math.cos(Y)*z+Math.sin(Y)*C,se=-Math.sin(Y)*z+Math.cos(Y)*C,ue=k*k,W=B*B,Z=X*X,_e=se*se,q=Z/ue+_e/W;if(q>1){let ie=Math.sqrt(q);k=ie*k,B=ie*B,ue=k*k,W=B*B}let Ye=ue*_e+W*Z,Qe=(ue*W-Ye)/Ye,qe=Math.sqrt(Math.max(0,Qe));ee===K&&(qe=-qe);let he=qe*k*se/B,Ze=-qe*B*X/k,Ne=Math.cos(Y)*he-Math.sin(Y)*Ze+(N.x+O.x)/2,Be=Math.sin(Y)*he+Math.cos(Y)*Ze+(N.y+O.y)/2,I=a(1,0,(X-he)/k,(se-Ze)/B),A=a((X-he)/k,(se-Ze)/B,(-X-he)/k,(-se-Ze)/B)%(Math.PI*2);P.currentPath.absellipse(Ne,Be,k,B,I,I+A,K===0,Y)}function a(P,k,B,Y){let ee=P*B+k*Y,K=Math.sqrt(P*P+k*k)*Math.sqrt(B*B+Y*Y),N=Math.acos(Math.max(-1,Math.min(1,ee/K)));return P*Y-k*B<0&&(N=-N),N}function l(P){let k=v(P.getAttribute("x")||0),B=v(P.getAttribute("y")||0),Y=v(P.getAttribute("width")),ee=v(P.getAttribute("height")),K=Math.min(v(P.getAttribute("rx")||P.getAttribute("ry")||0),Y/2),N=Math.min(v(P.getAttribute("ry")||P.getAttribute("rx")||0),ee/2);if(Y<=0||ee<=0)return null;let O=1-.551915024494,z=new is;return z.moveTo(k+K,B),z.lineTo(k+Y-K,B),(K!==0||N!==0)&&z.bezierCurveTo(k+Y-K*O,B,k+Y,B+N*O,k+Y,B+N),z.lineTo(k+Y,B+ee-N),(K!==0||N!==0)&&z.bezierCurveTo(k+Y,B+ee-N*O,k+Y-K*O,B+ee,k+Y-K,B+ee),z.lineTo(k+K,B+ee),(K!==0||N!==0)&&z.bezierCurveTo(k+K*O,B+ee,k,B+ee-N*O,k,B+ee-N),z.lineTo(k,B+N),(K!==0||N!==0)&&z.bezierCurveTo(k,B+N*O,k+K*O,B,k+K,B),z}function c(P){function k(K,N,O){let z=v(N),C=v(O);ee===0?Y.moveTo(z,C):Y.lineTo(z,C),ee++}let B=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,Y=new is,ee=0;return P.getAttribute("points").replace(B,k),Y.currentPath.autoClose=!0,Y}function h(P){function k(K,N,O){let z=v(N),C=v(O);ee===0?Y.moveTo(z,C):Y.lineTo(z,C),ee++}let B=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,Y=new is,ee=0;return P.getAttribute("points").replace(B,k),Y.currentPath.autoClose=!1,Y}function u(P){let k=v(P.getAttribute("cx")||0),B=v(P.getAttribute("cy")||0),Y=v(P.getAttribute("r")||0);if(Y===0)return null;let ee=new bs;ee.absarc(k,B,Y,0,Math.PI*2);let K=new is;return K.subPaths.push(ee),K}function f(P){let k=v(P.getAttribute("cx")||0),B=v(P.getAttribute("cy")||0),Y=v(P.getAttribute("rx")||0),ee=v(P.getAttribute("ry")||0);if(Y===0||ee===0)return null;let K=new bs;K.absellipse(k,B,Y,ee,0,Math.PI*2);let N=new is;return N.subPaths.push(K),N}function d(P){let k=v(P.getAttribute("x1")||0),B=v(P.getAttribute("y1")||0),Y=v(P.getAttribute("x2")||0),ee=v(P.getAttribute("y2")||0),K=new is;return K.moveTo(k,B),K.lineTo(Y,ee),K.currentPath.autoClose=!1,K}function p(P){let k="http://www.w3.org/1999/xlink",B=P.querySelectorAll("linearGradient, radialGradient"),Y=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ee=new Map;for(let N of B){let O=N.getAttribute("id");if(!O)continue;let z={type:N.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},C=N.getAttributeNS(k,"href")||N.getAttribute("href")||"";C.startsWith("#")&&(z.href=C.substring(1));for(let se of Y)N.hasAttribute(se)&&(z.attrs[se]=N.getAttribute(se));let X=N.querySelectorAll("stop");if(X.length>0){z.stops=[];for(let se of X){let ue=se.getAttribute("stop-color");!ue&&se.style&&(ue=se.style["stop-color"]),ue||(ue="#000");let W=se.getAttribute("stop-opacity");(W===null||W==="")&&se.style&&(W=se.style["stop-opacity"]),W=W===null||W===""||W===void 0?1:Math.max(0,Math.min(1,parseFloat(W)));let Z=se.getAttribute("offset")||"0",_e=Math.max(0,Math.min(1,parseFloat(Z)/(Z.trim().endsWith("%")?100:1)));z.stops.push({offset:_e,color:ue,opacity:W})}}ee.set(O,z)}function K(N,O){let z=ee.get(N);if(!z||O.has(N))return z;if(O.add(N),z.href&&ee.has(z.href)){let C=K(z.href,O);if(C){z.stops||(z.stops=C.stops);for(let X in C.attrs)X in z.attrs||(z.attrs[X]=C.attrs[X])}}return z}for(let N of ee.keys())K(N,new Set);for(let[N,O]of ee){let se=function(ue){return typeof ue!="string"?0:ue.endsWith("%")?parseFloat(ue)/100:v(ue)},z=O.attrs,C=z.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",X={type:O.type,gradientUnits:C,spreadMethod:z.spreadMethod==="reflect"||z.spreadMethod==="repeat"?z.spreadMethod:"pad",gradientTransform:null,stops:(O.stops||[]).slice().sort((ue,W)=>ue.offset-W.offset)};if(z.gradientTransform&&(X.gradientTransform=new et,_(z.gradientTransform,X.gradientTransform)),O.type==="linearGradient")X.x1=z.x1!==void 0?se(z.x1):0,X.y1=z.y1!==void 0?se(z.y1):0,X.x2=z.x2!==void 0?se(z.x2):C==="objectBoundingBox"?1:0,X.y2=z.y2!==void 0?se(z.y2):0;else{let ue=C==="objectBoundingBox"?.5:0,W=C==="objectBoundingBox"?.5:0;X.cx=z.cx!==void 0?se(z.cx):ue,X.cy=z.cy!==void 0?se(z.cy):ue,X.r=z.r!==void 0?se(z.r):W,X.fx=z.fx!==void 0?se(z.fx):X.cx,X.fy=z.fy!==void 0?se(z.fy):X.cy}J[N]=X}}function g(P,k){k=Object.assign({},k);let B={};if(P.hasAttribute("class")){let N=P.getAttribute("class").split(/\s/).filter(Boolean).map(O=>O.trim());for(let O=0;O<N.length;O++)B=Object.assign(B,ne.get("."+N[O]))}P.hasAttribute("id")&&(B=Object.assign(B,ne.get("#"+P.getAttribute("id"))));function Y(N,O,z){z===void 0&&(z=function(X){return X}),P.hasAttribute(N)&&(k[O]=z(P.getAttribute(N))),B[N]&&(k[O]=z(B[N])),P.style&&P.style[N]!==""&&(k[O]=z(P.style[N]))}function ee(N){return Math.max(0,Math.min(1,v(N)))}function K(N){return Math.max(0,v(N))}return Y("color","color"),Y("fill","fill"),Y("fill-opacity","fillOpacity",ee),Y("fill-rule","fillRule"),Y("opacity","opacity",ee),Y("stroke","stroke"),Y("stroke-opacity","strokeOpacity",ee),Y("stroke-width","strokeWidth",K),Y("stroke-linejoin","strokeLineJoin"),Y("stroke-linecap","strokeLineCap"),Y("stroke-miterlimit","strokeMiterLimit",K),Y("visibility","visibility"),Y("display","display"),k}function m(P,k){return P-(k-P)}function x(P,k,B){if(typeof P!="string")throw new TypeError("Invalid input: "+typeof P);let Y={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ee=0,K=1,N=2,O=3,z=ee,C=!0,X="",se="",ue=[];function W(Ye,Qe,qe){let he=new SyntaxError('Unexpected character "'+Ye+'" at index '+Qe+".");throw he.partial=qe,he}function Z(){X!==""&&(se===""?ue.push(Number(X)):ue.push(Number(X)*Math.pow(10,Number(se)))),X="",se=""}let _e,q=P.length;for(let Ye=0;Ye<q;Ye++){if(_e=P[Ye],Array.isArray(k)&&k.includes(ue.length%B)&&Y.FLAGS.test(_e)){z=K,X=_e,Z();continue}if(z===ee){if(Y.WHITESPACE.test(_e))continue;if(Y.DIGIT.test(_e)||Y.SIGN.test(_e)){z=K,X=_e;continue}if(Y.POINT.test(_e)){z=N,X=_e;continue}Y.COMMA.test(_e)&&(C&&W(_e,Ye,ue),C=!0)}if(z===K){if(Y.DIGIT.test(_e)){X+=_e;continue}if(Y.POINT.test(_e)){X+=_e,z=N;continue}if(Y.EXP.test(_e)){z=O;continue}Y.SIGN.test(_e)&&X.length===1&&Y.SIGN.test(X[0])&&W(_e,Ye,ue)}if(z===N){if(Y.DIGIT.test(_e)){X+=_e;continue}if(Y.EXP.test(_e)){z=O;continue}Y.POINT.test(_e)&&X[X.length-1]==="."&&W(_e,Ye,ue)}if(z===O){if(Y.DIGIT.test(_e)){se+=_e;continue}if(Y.SIGN.test(_e)){if(se===""){se+=_e;continue}se.length===1&&Y.SIGN.test(se)&&W(_e,Ye,ue)}}Y.WHITESPACE.test(_e)?(Z(),z=ee,C=!1):Y.COMMA.test(_e)?(Z(),z=ee,C=!0):Y.SIGN.test(_e)?(Z(),z=K,X=_e):Y.POINT.test(_e)?(Z(),z=N,X=_e):W(_e,Ye,ue)}return Z(),ue}let y=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(P){let k="px";if(typeof P=="string"||P instanceof String)for(let Y=0,ee=y.length;Y<ee;Y++){let K=y[Y];if(P.endsWith(K)){k=K,P=P.substring(0,P.length-K.length);break}}let B;return k==="px"&&t.defaultUnit!=="px"?B=w.in[t.defaultUnit]/t.defaultDPI:(B=w[k][t.defaultUnit],B<0&&(B=w[k].in*t.defaultDPI)),B*parseFloat(P)}function S(P){if(!(P.hasAttribute("transform")||P.nodeName==="use"&&(P.hasAttribute("x")||P.hasAttribute("y"))))return null;let k=M(P);return te.length>0&&k.premultiply(te[te.length-1]),Me.copy(k),te.push(k),k}function M(P){let k=new et;if(P.nodeName==="use"&&(P.hasAttribute("x")||P.hasAttribute("y"))){let B=v(P.getAttribute("x")||0),Y=v(P.getAttribute("y")||0);k.makeTranslation(B,Y)}return P.hasAttribute("transform")&&_(P.getAttribute("transform"),k),k}function _(P,k){let B=G,Y=P.split(")");for(let ee=Y.length-1;ee>=0;ee--){let K=Y[ee].trim();if(K==="")continue;let N=K.indexOf("("),O=K.length;if(N>0&&N<O){let z=K.slice(ee>0&&K[0]===","?1:0,N).trim(),C=x(K.slice(N+1));switch(B.identity(),z){case"translate":if(C.length>=1){let X=C[0],se=0;C.length>=2&&(se=C[1]),B.makeTranslation(X,se)}break;case"rotate":if(C.length>=1){let X=0,se=0,ue=0;X=C[0]*Math.PI/180,C.length>=3&&(se=C[1],ue=C[2]),L.makeTranslation(-se,-ue),pe.makeRotation(X),we.multiplyMatrices(pe,L),L.makeTranslation(se,ue),B.multiplyMatrices(L,we)}break;case"scale":if(C.length>=1){let X=C[0],se=X;C.length>=2&&(se=C[1]),B.makeScale(X,se)}break;case"skewX":C.length===1&&B.set(1,Math.tan(C[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":C.length===1&&B.set(1,0,0,Math.tan(C[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":C.length===6&&B.set(C[0],C[2],C[4],C[1],C[3],C[5],0,0,1);break}k.premultiply(B)}}return k}function b(P,k){function B(N){le.set(N.x,N.y,1).applyMatrix3(k),N.set(le.x,le.y)}function Y(N){let O=N.xRadius,z=N.yRadius,C=Math.cos(N.aRotation),X=Math.sin(N.aRotation),se=new V(O*C,O*X,0),ue=new V(-z*X,z*C,0),W=se.applyMatrix3(k),Z=ue.applyMatrix3(k),_e=G.set(W.x,Z.x,0,W.y,Z.y,0,0,0,1),q=L.copy(_e).invert(),qe=pe.copy(q).transpose().multiply(q).elements,he=$(qe[0],qe[1],qe[4]),Ze=Math.sqrt(he.rt1),Ne=Math.sqrt(he.rt2);if(N.xRadius=1/Ze,N.yRadius=1/Ne,N.aRotation=Math.atan2(he.sn,he.cs),!((N.aEndAngle-N.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let I=L.set(Ze,0,0,0,Ne,0,0,0,1),A=pe.set(he.cs,he.sn,0,-he.sn,he.cs,0,0,0,1),ie=I.multiply(A).multiply(_e),be=xe=>{let{x:Ce,y:De}=new V(Math.cos(xe),Math.sin(xe),0).applyMatrix3(ie);return Math.atan2(De,Ce)};N.aStartAngle=be(N.aStartAngle),N.aEndAngle=be(N.aEndAngle),T(k)&&(N.aClockwise=!N.aClockwise)}}function ee(N){let O=F(k),z=U(k);N.xRadius*=O,N.yRadius*=z;let C=O>Number.EPSILON?Math.atan2(k.elements[1],k.elements[0]):Math.atan2(-k.elements[3],k.elements[4]);N.aRotation+=C,T(k)&&(N.aStartAngle*=-1,N.aEndAngle*=-1,N.aClockwise=!N.aClockwise)}let K=P.subPaths;for(let N=0,O=K.length;N<O;N++){let C=K[N].curves;for(let X=0;X<C.length;X++){let se=C[X];se.isLineCurve?(B(se.v1),B(se.v2)):se.isCubicBezierCurve?(B(se.v0),B(se.v1),B(se.v2),B(se.v3)):se.isQuadraticBezierCurve?(B(se.v0),B(se.v1),B(se.v2)):se.isEllipseCurve&&(Ve.set(se.aX,se.aY),B(Ve),se.aX=Ve.x,se.aY=Ve.y,E(k)?Y(se):ee(se))}}}function T(P){let k=P.elements;return k[0]*k[4]-k[1]*k[3]<0}function E(P){let k=P.elements,B=k[0]*k[3]+k[1]*k[4];if(B===0)return!1;let Y=F(P),ee=U(P);return Math.abs(B/(Y*ee))>Number.EPSILON}function F(P){let k=P.elements;return Math.sqrt(k[0]*k[0]+k[1]*k[1])}function U(P){let k=P.elements;return Math.sqrt(k[3]*k[3]+k[4]*k[4])}function D(P){let k=P.elements,B=k[0]*k[4]-k[1]*k[3];return Math.sqrt(Math.abs(B))}function $(P,k,B){let Y,ee,K,N,O,z=P+B,C=P-B,X=Math.sqrt(C*C+4*k*k);return z>0?(Y=.5*(z+X),O=1/Y,ee=P*O*B-k*O*k):z<0?ee=.5*(z-X):(Y=.5*X,ee=-.5*X),C>0?K=C+X:K=C-X,Math.abs(K)>2*Math.abs(k)?(O=-2*k/K,N=1/Math.sqrt(1+O*O),K=O*N):Math.abs(k)===0?(K=1,N=0):(O=-.5*K/k,K=1/Math.sqrt(1+O*O),N=O*K),C>0&&(O=K,K=-N,N=O),{rt1:Y,rt2:ee,cs:K,sn:N}}let Q=[],ne=new Map,J=Object.create(null),te=[],G=new et,L=new et,pe=new et,we=new et,Ve=new ae,le=new V,Me=new et,Le=new DOMParser().parseFromString(e,"image/svg+xml");return p(Le),Le.querySelectorAll("style").forEach(r),i(Le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:Q,gradients:J,xml:Le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let i=e.color,n=null,r=cv.exec(t.fill);if(r){let a=e.userData.gradients&&e.userData.gradients[r[1]];n=tA(a,e)}let o=new It({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:wt,depthWrite:!1});return n!==null?o.map=n:o.color=i,o}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(cv.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new It({color:new Ie().setStyle(t.stroke,Lc),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:wt,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,i,n,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",n=n!==void 0?n:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:n,strokeMiterLimit:r}}static pointsToStroke(e,t,i,n){let r=[],o=[],a=[];if(s.pointsToStrokeWithBuffers(e,t,i,n,r,o,a)===0)return null;let l=new Mt;return l.setAttribute("position",new nt(r,3)),l.setAttribute("normal",new nt(o,3)),l.setAttribute("uv",new nt(a,2)),l}static pointsToStrokeWithBuffers(e,t,i,n,r,o,a,l){let c=new ae,h=new ae,u=new ae,f=new ae,d=new ae,p=new ae,g=new ae,m=new ae,x=new ae,y=new ae,w=new ae,v=new ae,S=new ae,M=new ae,_=new ae,b=new ae,T=new ae;i=i!==void 0?i:12,n=n!==void 0?n:.001,l=l!==void 0?l:0,e=N(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ae(e[0].x+n,e[0].y)]);let F=e.length;if(F<2)return 0;let U=e[0].equals(e[F-1]),D,$=e[0],Q,ne=t.strokeWidth/2,J=1/(F-1),te=0,G,L,pe,we,Ve=!1,le=0,Me=l*3,Le=l*2;Ue(e[0],e[1],c).multiplyScalar(ne),m.copy(e[0]).sub(c),x.copy(e[0]).add(c),y.copy(m),w.copy(x);for(let O=1;O<F;O++){D=e[O],O===F-1?U?Q=e[1]:Q=void 0:Q=e[O+1];let z=c;if(Ue($,D,z),u.copy(z).multiplyScalar(ne),v.copy(D).sub(u),S.copy(D).add(u),G=te+J,L=!1,Q!==void 0){Ue(D,Q,h),u.copy(h).multiplyScalar(ne),M.copy(D).sub(u),_.copy(D).add(u),pe=!0,u.subVectors(Q,$),z.dot(u)<0&&(pe=!1),O===1&&(Ve=pe),u.subVectors(Q,D),u.normalize();let C=Math.abs(z.dot(u));if(C>Number.EPSILON){let X=ne/C;u.multiplyScalar(-X),f.subVectors(D,$),d.copy(f).setLength(X).add(u),b.copy(d).negate();let se=d.length(),ue=f.length();f.divideScalar(ue),p.subVectors(Q,D);let W=p.length();if(p.divideScalar(W),-f.dot(b)<ue&&p.dot(b)<W&&(L=!0),T.copy(d).add(D),b.add(D),L){let Z=pe?x:m,_e=(T.x-Z.x)*(b.y-Z.y)-(T.y-Z.y)*(b.x-Z.x);(pe&&_e<0||!pe&&_e>0)&&b.copy(Z)}switch(we=!1,L?pe?(_.copy(b),S.copy(b)):(M.copy(b),v.copy(b)):B(),t.strokeLineJoin){case"bevel":Y(pe,L,G);break;case"round":ee(pe,L),pe?k(D,v,M,G,0):k(D,_,S,G,1);break;default:let Z=ne*t.strokeMiterLimit/se;if(Z<1)if(t.strokeLineJoin!=="miter-clip"){Y(pe,L,G);break}else ee(pe,L),pe?(p.subVectors(T,v).multiplyScalar(Z).add(v),g.subVectors(T,M).multiplyScalar(Z).add(M),P(v,G,0),P(p,G,0),P(D,G,.5),P(D,G,.5),P(p,G,0),P(g,G,0),P(D,G,.5),P(g,G,0),P(M,G,0)):(p.subVectors(T,S).multiplyScalar(Z).add(S),g.subVectors(T,_).multiplyScalar(Z).add(_),P(S,G,1),P(D,G,.5),P(p,G,1),P(D,G,.5),P(g,G,1),P(p,G,1),P(D,G,.5),P(_,G,1),P(g,G,1));else L?(pe?(P(x,te,1),P(m,te,0),P(T,G,0),P(x,te,1),P(T,G,0),P(b,G,1)):(P(x,te,1),P(m,te,0),P(T,G,1),P(m,te,0),P(b,G,0),P(T,G,1)),pe?M.copy(T):_.copy(T)):pe?(P(v,G,0),P(T,G,0),P(D,G,.5),P(D,G,.5),P(T,G,0),P(M,G,0)):(P(S,G,1),P(D,G,.5),P(T,G,1),P(D,G,.5),P(_,G,1),P(T,G,1)),we=!0;break}}else B()}else B();!U&&O===F-1&&K(e[0],y,w,pe,!0,te),te=G,$=D,m.copy(M),x.copy(_)}if(!U)K(D,v,S,pe,!1,G);else if(L&&r){let O=T,z=b;Ve!==pe&&(O=b,z=T),pe?(we||Ve)&&(z.toArray(r,0),z.toArray(r,9),we&&O.toArray(r,3)):(we||!Ve)&&(z.toArray(r,3),z.toArray(r,9),we&&O.toArray(r,0))}if(r){let O=[new ae,new ae,new ae],z=l*3;for(let C=z;C<Me;C+=9)O[0].set(r[C],r[C+1]),O[1].set(r[C+3],r[C+4]),O[2].set(r[C+6],r[C+7]),En.area(O)<0&&(r[C+3]=O[0].x,r[C+4]=O[0].y)}return le;function Ue(O,z,C){return C.subVectors(z,O),C.set(-C.y,C.x).normalize()}function P(O,z,C){r&&(r[Me]=O.x,r[Me+1]=O.y,r[Me+2]=0,o&&(o[Me]=0,o[Me+1]=0,o[Me+2]=1),Me+=3,a&&(a[Le]=z,a[Le+1]=C,Le+=2)),le+=3}function k(O,z,C,X,se){c.copy(z).sub(O).normalize(),h.copy(C).sub(O).normalize();let ue=Math.PI,W=c.dot(h);Math.abs(W)<1&&(ue=Math.abs(Math.acos(W))),ue/=i,u.copy(z);for(let Z=0,_e=i-1;Z<_e;Z++)f.copy(u).rotateAround(O,ue),P(u,X,se),P(f,X,se),P(O,X,.5),u.copy(f);P(u,X,se),P(C,X,se),P(O,X,.5)}function B(){P(x,te,1),P(m,te,0),P(v,G,0),P(x,te,1),P(v,G,0),P(S,G,1)}function Y(O,z,C){z?O?(P(x,te,1),P(m,te,0),P(v,G,0),P(x,te,1),P(v,G,0),P(b,G,1),P(v,C,0),P(M,C,0),P(b,C,.5)):(P(x,te,1),P(m,te,0),P(S,G,1),P(m,te,0),P(b,G,0),P(S,G,1),P(S,C,1),P(b,C,0),P(_,C,1)):O?(P(v,C,0),P(M,C,0),P(D,C,.5)):(P(S,C,1),P(D,C,.5),P(_,C,1))}function ee(O,z){z&&(O?(P(x,te,1),P(m,te,0),P(v,G,0),P(x,te,1),P(v,G,0),P(b,G,1),P(v,te,0),P(D,G,.5),P(b,G,1),P(D,G,.5),P(M,te,0),P(b,G,1)):(P(x,te,1),P(m,te,0),P(S,G,1),P(m,te,0),P(b,G,0),P(S,G,1),P(S,te,1),P(b,G,0),P(D,G,.5),P(D,G,.5),P(b,G,0),P(_,te,1)))}function K(O,z,C,X,se,ue){switch(t.strokeLineCap){case"round":se?k(O,C,z,ue,.5):k(O,z,C,ue,.5);break;case"square":if(se)c.subVectors(z,O),h.set(c.y,-c.x),u.addVectors(c,h).add(O),f.subVectors(h,c).add(O),X?(u.toArray(r,3),f.toArray(r,0),f.toArray(r,9)):(u.toArray(r,3),a[7]===1?f.toArray(r,9):u.toArray(r,9),f.toArray(r,0));else{c.subVectors(C,O),h.set(c.y,-c.x),u.addVectors(c,h).add(O),f.subVectors(h,c).add(O);let W=r.length;X?(u.toArray(r,W-3),f.toArray(r,W-6),f.toArray(r,W-12)):(f.toArray(r,W-6),u.toArray(r,W-3),f.toArray(r,W-12))}break;default:break}}function N(O){let z=!1;for(let X=1,se=O.length-1;X<se;X++)if(O[X].distanceTo(O[X+1])<n){z=!0;break}if(!z)return O;let C=[];C.push(O[0]);for(let X=1,se=O.length-1;X<se;X++)O[X].distanceTo(O[X+1])>=n&&C.push(O[X]);return C.push(O[O.length-1]),C}}},lv=/^\s*currentcolor\s*$/i,cv=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function tA(s,e,t=256){if(!s||!Array.isArray(s.stops)||s.stops.length===0)return null;let i=e.userData.transform,n=s.gradientUnits==="objectBoundingBox",r=null;if(n&&(r=iA(e,i),r===null))return null;function o(u,f,d){d.set(u,f,1),s.gradientTransform&&d.applyMatrix3(s.gradientTransform),n&&d.set(r.minX+d.x*r.width,r.minY+d.y*r.height,1),i&&d.applyMatrix3(i)}let a=document.createElement("canvas"),l;if(s.type==="linearGradient"){a.width=t,a.height=1;let u=a.getContext("2d"),f=u.createLinearGradient(0,0,t,0);hv(f,s.stops),u.fillStyle=f,u.fillRect(0,0,t,1);let d=new V,p=new V;o(s.x1,s.y1,d),o(s.x2,s.y2,p);let g=p.x-d.x,m=p.y-d.y,x=g*g+m*m||1e-20,y=g/x,w=m/x,v=-(y*d.x+w*d.y);l=new et().set(y,w,v,0,0,.5,0,0,1)}else{let{cx:u,cy:f,fx:d,fy:p,r:g}=s;if(g<=0)return null;a.width=t,a.height=t;let m=a.getContext("2d"),x=u-g,y=f-g,w=2*g,v=t/w;m.setTransform(v,0,0,v,-x*v,-y*v);let S=m.createRadialGradient(d,p,0,u,f,g);hv(S,s.stops),m.fillStyle=S,m.fillRect(x,y,w,w);let M=i?i.clone():new et;if(n&&M.multiply(new et().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),s.gradientTransform&&M.multiply(s.gradientTransform),M.determinant()===0)return null;l=new et().set(1/w,0,-x/w,0,1/w,-y/w,0,0,1).multiply(M.invert())}let c=new Gn(a);c.colorSpace=Lc,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=s.spreadMethod==="reflect"?_a:s.spreadMethod==="repeat"?ga:zn;return c.wrapS=h,c.wrapT=h,s.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=Mi),c}function iA(s,e){let t=e?e.clone().invert():null,i=new ae,n=new Da;for(let r of s.subPaths)for(let o of r.getPoints())i.copy(o),t&&i.applyMatrix3(t),n.expandByPoint(i);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function hv(s,e){let t=new Ie;for(let i of e){let n=i.color;if(i.opacity<1){t.setStyle(i.color,Lc);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(Lc));r&&(n=`rgba(${r[1]},${i.opacity})`)}s.addColorStop(Math.max(0,Math.min(1,i.offset)),n)}}var Vn=`
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
`;function Ro(s){return new Promise((e,t)=>{let i=new Image;i.onload=()=>{let n=new Ri(i);n.colorSpace=Xt,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=ns,n.needsUpdate=!0,e(n)},i.onerror=()=>t(new Error("Card art could not be loaded")),i.src=s})}var uv=new Ga;function Co(s,e=6){let t=/<path d="([^"]+)"/.exec(s)?.[1]??"M8 8h32v32H8z",{paths:i}=uv.parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#fff" fill-rule="evenodd" d="${t}"/></svg>`),n=i.flatMap(c=>c.toShapes()),r=new Js(n,{depth:e,bevelEnabled:!0,bevelSize:.7,bevelThickness:1,bevelSegments:2,curveSegments:8});r.translate(-24,-24,-e/2),r.scale(1/48,-1/48,1/48);let o=r.attributes.position,a=r.attributes.normal,l=r.attributes.uv;for(let c=0;c<o.count;c+=3)for(let h of[o,a,l])for(let u=0;u<h.itemSize;u++){let f=h.getComponent(c+1,u);h.setComponent(c+1,u,h.getComponent(c+2,u)),h.setComponent(c+2,u,f)}return r.computeVertexNormals(),r}function Vf(s,e=6){let t=Ga.getStrokeStyle(1.7,"#000","round","round",4),i=[];for(let n of uv.parse(s.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" ').replace(/ (fill|stroke)="[^"]*"/g,"")).paths)for(let r of n.subPaths){let o=Ga.pointsToStroke(r.getPoints(10),t);if(o)for(let a of[-1,1])i.push(o.clone().translate(-24,-24,a*(e/2+1.15)).scale(1/48,-1/48,1/48))}return i.length?kr(i):null}function sr(s){s.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())if(t){for(let i of[...Object.values(t),...Object.values(t.uniforms??{}).map(n=>n?.value)])i?.isTexture&&i.dispose();t.dispose()}e.dispose?.()})}var fv=s=>()=>(s=s*16807%2147483647,(s-1)/2147483646),dn=(s,e,t,i)=>s+(e-s)*(1-Math.exp(-t*i));var pi=(s,e,t,i,n=0,r=0,o=0)=>(n&&s.rotateX(n),r&&s.rotateY(r),o&&s.rotateZ(o),s.translate(e,t,i)),nA=s=>{let e=s.index?s.toNonIndexed():s;return e.deleteAttribute("uv"),e},dv=(s,e)=>new Xe(kr(s.map(nA)),e);function Wf(s,e,t){let i=s.scene_3d,n=i.boss,r=new mt,o=new mt;r.add(o);let a=new ts({color:n.armor_color,metalness:.85,roughness:.38,flatShading:!0}),l=new It({color:new Ie(n.eye_color).multiplyScalar(1.6)}),c=[],h=i.world==="neon_city";if(h){let g=x=>new at({uniforms:{...e,kind:{value:x},c:{value:new Ie(n.eye_color)},d:{value:new Ie(n.shard_color)}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float time, kind; uniform vec3 c, d; ${Vn} float bar(vec2 p, vec2 b){ vec2 q = abs(p) - b; return step(max(q.x, q.y), 0.); }
        void main(){ float t = floor(time * 14.); vec2 q = v; q.x += (hash(vec2(floor(v.y * 26.), t)) - .5) * .09 * step(.8, hash(vec2(floor(v.y * 9.), t))); float n = hash(floor(q * vec2(90., 64.)) + t); vec3 k = vec3(n * n) * mix(d * .5, vec3(.55), n) * (.5 + kind * .3); vec2 p = q - .5; p.x = abs(p.x);
          if (kind < .5) { float a = -.42; vec2 e = mat2(cos(a), -sin(a), sin(a), cos(a)) * (p - vec2(.22, .13)); float on = bar(e, vec2(.155, .062)); k = mix(k * .55, c * 3.2, on); k = mix(k, vec3(1.) * 2.4, bar(e - vec2(-.03, 0.), vec2(.03, .035))); float z = abs(fract(q.x * 7.) - .5) * .17; float m = step(abs(q.y - .235 + z - .04), .035) * step(abs(q.x - .5), .33); k = mix(k, c * 2.8, m); }
          else if (kind > 1.5) { k = mix(k, c * 2.2, bar(p, vec2(.3, .07)) + bar(q - .5, vec2(.07, .3))); }
          k *= .72 + .28 * sin(v.y * 190.); k *= smoothstep(.0, .06, min(min(v.x, 1. - v.x), min(v.y, 1. - v.y))); gl_FragColor = vec4(k, 1.); }`}),m=(x,y,w,v,S,M,_,b,T)=>{c.push(pi(new bt(v,S,M),x,y,w,0,b,_),pi(new bt(v*.72,S*.72,M*.5),x,y,w-M*.6,0,b,_));for(let[F,U,D,$]of[[0,S/2,v,.09],[0,-S/2,v,.09],[-v/2,0,.09,S],[v/2,0,.09,S]])c.push(pi(new bt(D+.05,$+.05,.16).translate(F,U,M/2+.03),x,y,w,0,b,_));let E=new Xe(pi(new Ot(v*.93,S*.92).translate(0,0,M/2+.02),x,y,w,0,b,_),g(T));o.add(E)};m(0,.35,.1,2.7,2,1.3,0,0,0),m(-1.95,.75,-.25,1.05,.85,.8,.2,.3,1),m(1.95,.85,-.25,1.1,.8,.8,-.18,-.3,1),m(-1.72,-.3,-.1,.85,.7,.7,-.12,.35,2),m(1.75,-.22,-.1,.8,.75,.7,.14,-.35,1),m(-.6,1.75,-.2,.95,.65,.7,.1,.1,1),m(.62,1.8,-.25,.9,.7,.7,-.12,-.1,2),m(0,-1.12,0,1.5,.6,.9,0,0,1);for(let x of[-1,1])c.push(pi(new kt(.03,.05,1.7,5),x*.95,2.75,-.2,0,0,-x*.55),pi(new kt(.025,.04,1.1,5),x*2.3,1.75,-.3,0,0,-x*.8)),o.add(new Xe(pi(new Ks(.11),x*1.4,3.48,-.2),l));for(let x=0;x<9;x++){let y=-1.5+x*.38,w=.9+x*7%5*.28;o.add(new Xe(new Cr(new $s([[y,-1.1,-.2],[y+.18,-1.5,.1],[y-.12,-1.4-w*.6,.05],[y+.1,-1.4-w,.1]].map(v=>new V(...v))),14,.035,5),new It({color:new Ie([n.eye_color,n.shard_color,"#ffd400"][x%3]).multiplyScalar(.7)})))}}else{c.push(new kt(1.12,1.25,2.1,10),pi(new un(1.12,10,6,0,Math.PI*2,0,Math.PI/2),0,1.05,0),pi(new bt(.2,2.3,.3),0,.15,1.12),pi(new Zs(.75,1.1,5),0,-1.35,.35,Math.PI),pi(new Xi(1.24,.12,6,10),0,.95,0,Math.PI/2));for(let g of[-1,1]){let m=new $s([[.9,1.1,0],[1.9,1.75,-.2],[2.55,1.2,.1],[2.45,.35,.55],[1.95,.25,.95]].map(([v,S,M])=>new V(v*g,S,M))),x=new Cr(m,22,.34,7),y=x.attributes.position,w=8;for(let v=0;v<y.count;v++){let S=Math.floor(v/w)/22,M=m.getPointAt(S),_=1-S*.92;y.setXYZ(v,M.x+(y.getX(v)-M.x)*_,M.y+(y.getY(v)-M.y)*_,M.z+(y.getZ(v)-M.z)*_)}x.computeVertexNormals(),c.push(x)}for(let g of[-1,1])o.add(new Xe(pi(new bt(.66,.15,.12),g*.5,.42,1.1,0,g*.42,g*.26),l));for(let g=0;g<3;g++)for(let m of[-1,1])o.add(new Xe(pi(new bt(.045,.42,.1),m*(.34+g*.17),-.42,1.13-g*.07,0,m*.4),new It({color:new Ie(n.eye_color).multiplyScalar(.8)})))}let u=dv(c,a);o.add(u),o.add(new Rr(new Aa(u.geometry,28),new xo({color:h?n.shard_color:n.eye_color,transparent:!0,opacity:h?.3:.18})));let f=t.map((g,m)=>{let x=g.status==="cleared",y=g.status==="active",w=new Xe(h?new bt(.72,1,.1):new Ks(.6).scale(.72,1.15,.24),new ts({color:n.shard_color,metalness:.5,roughness:.2,transparent:!0,opacity:.88,emissive:y?n.eye_color:n.shard_color,emissiveIntensity:y?1.4:.35}));return w.visible=!x,w.userData={a:m/t.length*Math.PI*2,hit:0},r.add(w),w}),d=new Mo(n.eye_color,9,12);d.position.set(0,0,3.4),r.add(d);let p=0;return{group:r,shards:f,hit(){p=1},update(g,m,x,y){let w=y?0:1;p*=Math.exp(-m*5),o.position.y=Math.sin(g*.8)*.16*w,o.rotation.set(-x.y*.16+p*Math.sin(g*50)*.12,x.x*.4+p*Math.sin(g*43)*.2,0);for(let v of f){let S=v.userData.a+g*.28*w;v.position.set(Math.cos(S)*3.35,-1.15*Math.sin(S)+Math.sin(S*2+g*.4*w)*.2,Math.sin(S)*2.1),v.rotation.y=-S+Math.PI/2;let M=1+p*.25;v.scale.setScalar(M)}l.color.set(n.eye_color).multiplyScalar(1.5+Math.sin(g*2.1)*.35*w+p*4)}}}function pv(s,e,t){let i=s.scene_3d.world==="neon_city",n=new mt,r=5.4,o=t.map((a,l)=>{let c=new Ie(a.color),h=new mt;h.position.x=(l-1.5)*2.35,n.add(h);let u=r*Math.min(6,a.rank+(a.next?a.pct/100:0))/6,f=new at({uniforms:{...e,color:{value:c},rise:{value:0},h:{value:u},base:{value:new Ie(s.scene_3d.structure_color)}},vertexShader:"varying vec3 p, n; uniform float rise; void main(){ p = position; n = normal; vec3 q = position; q.y *= rise; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }",fragmentShader:`varying vec3 p, n; uniform vec3 color, base; uniform float h, time; ${Vn} void main(){ float side = abs(n.x) > .5 ? p.z : p.x; vec2 g = vec2(side * ${i?"9.":"4."}, p.y * ${i?"7.":"3."}); vec2 f = fract(g) - .5; float on = step(.42, hash(floor(g) + floor(p.x) * 7.)); float win = ${i?"step(abs(f.x), .36) * step(abs(f.y), .25)":"step(abs(f.x) + max(f.y, 0.) * .6, .2) * step(abs(f.y), .34)"} * on * step(abs(n.y), .5);
        vec3 c = base * (.6 + .5 * n.x + .4 * n.z) + color * .14; c += color * win * (1.3 + .3 * sin(time * 2. + hash(floor(g)) * 30.)); c += color * smoothstep(.1, 0., h - p.y) * 1.6 * step(p.y, h + .01); gl_FragColor = vec4(c, 1.); }`}),d=.62,p=[pi(new bt(d*2,u,d*2),0,u/2,0)];if(i)p.push(pi(new bt(d*1.2,.16,d*1.2),0,u+.08,0),pi(new kt(.02,.03,.7,6),.2,u+.45,0));else{for(let m of[-1,1])for(let x of[-1,1])p.push(pi(new kt(.17,.19,u+.3,8),m*d,(u+.3)/2,x*d),pi(new Zs(.24,.62,8),m*d,u+.6,x*d));p.push(pi(new Zs(d*1.05,1.05,4),0,u+.5,0,0,Math.PI/4))}h.add(dv(p,f));let g=new Rr(new Aa(pi(new bt(d*2,r,d*2),0,r/2,0)),new xo({color:c,transparent:!0,opacity:.28}));return h.add(g),{...a,mat:f,h:u,anchor:new V(h.position.x,u+(i?.5:1.1),0)}});return{group:n,items:o,update(a,l){for(let[c,h]of o.entries())h.mat.uniforms.rise.value+=((a?1:.02)-h.mat.uniforms.rise.value)*(1-Math.exp(-l*(3.4-c*.5)))}}}var Va=5200,zr=s=>new Ie(s),sA=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),rr=(s,e,t)=>sA((s-e)/(t-e)),rA={hero:[[.045,-.12,.9],[0,1.5,.72]],gear:[[-.04,-.3,1.02],[0,.35,.66]],stats:[[0,.15,1],[0,.35,.48]],road:[[0,-1.35,.95],[0,-1.2,.7]],medals:[[-.6,.12,1],[0,.95,.72]],boss:[[0,-.42,.62],[0,.35,.42]],events:[[.3,1.72,.42],[.2,2,.3]],vault:[[.76,1.72,.44],[.6,2,.3]],end:[[0,1.45,.62],[0,1.6,.5]]},Xf=class{constructor(e,{calm:t=!1}={}){this.canvas=e,this.calm=t,this.pointer=new ae,this.seg={a:"hero",b:"hero",k:0},this.k=0,this.time=0,this.walked=0,this.renderer=new Or({canvas:e,alpha:!0,antialias:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.camera=new di(36,1,.1,60),this.camera.position.z=8}load(e,t){this.unload(),this.theme=e;let i=this.r=e.scene_3d.relic,n=e.scene_3d.world==="neon_city",r=this.scene=new Qn;this.u={time:{value:0},light:{value:new V(.5,.8,.7).normalize()},glow:{value:zr(i.glow)}},this.stages={},this.key="",r.add(new yo("#ffffff","#403050",1.6));let o=new Nr("#fff",3);o.position.set(3,5,6),r.add(o);let a=this.u,l=[],c=(S,M={})=>{let _=new at({side:M.side??Cn,uniforms:{...a,color:{value:zr(S)},gone:{value:0},gloss:{value:M.gloss??.4},lit:{value:M.lit??0},p:{value:M.p??0},ink:{value:zr(i.ink)},iris:{value:zr(i.iris)},deep:{value:zr(i.iris_deep)},dye:{value:0}},vertexShader:`varying vec3 vN, vV, vP; varying vec2 vUv; uniform float time; void main(){ vec3 p = position; ${M.warp??""} vP = p; vUv = uv; vec4 q = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -q.xyz; gl_Position = projectionMatrix * q; }`,fragmentShader:`varying vec3 vN, vV, vP; varying vec2 vUv; uniform vec3 color, light, glow, ink, iris, deep; uniform float gone, gloss, lit, time, p, dye; ${Vn}
        void main(){ float n = fbm(vP.xy * 2.6 + vP.z * 2.1 + 3.) * 1.25; float cut = gone * 1.2 - .1; if (n < cut) discard; vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(vV), c = color; ${M.paint??""}
          float d = dot(N, light) * .5 + .5; c *= mix(.5 + .3 * smoothstep(.38, .46, d) + .32 * smoothstep(.66, .74, d), 1., lit); c += pow(max(dot(reflect(-light, N), V), 0.), 40.) * gloss * 1.4 + glow * pow(1. - max(dot(N, V), 0.), 3.) * .35 * (1. - lit);
          c += glow * smoothstep(.09, 0., n - cut) * step(.001, gone) * 2.; gl_FragColor = vec4(c, 1.); 
#include <colorspace_fragment>
 }`});return l.push(_),_},h=new at({side:ri,uniforms:{c:{value:zr("#0a0610")}},vertexShader:"void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); v.xyz += normalize(normalMatrix * normal) * .022; gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.); }"});this.line=h;let u=(S,M,_,b=!0)=>{let T=new Xe(M,_);if(S.add(T),b){let E=new Xe(M,h);E.userData.edge=!0,T.add(E)}return T},f=(S,M,_)=>{let b=new mt,T=l.length,E=M(b)??{};b.visible=!1,r.add(b),this.stages[S]={g:b,mats:l.slice(T),parts:E,update:_,solid:E.solid}},d=`vec3 q = normalize(vP); if (q.z > 0.) { float e = length(q.xy) / .56; float a = atan(q.y, q.x); if (e < 1.) { float f = noise(vec2(a * 9., e * 3.)) * .6 + noise(vec2(a * 26., e * 2.)) * .4; vec3 i = mix(iris * 1.25, deep, smoothstep(.25, 1., e + f * .35 - .15)); i += glow * smoothstep(.55, .42, abs(e - .46) * 4.) * f * .5; ${n?"i = mix(i, iris * 1.6, step(.86, fract(e * 5. - time * .25)) * step(.4, e)); i *= .75 + .4 * step(.5, fract(a * 3.82 + time * .12));":""} float pu = .4 + p * .1; i = mix(i, vec3(.01, .008, .02), smoothstep(pu, pu - .05, e)); i *= smoothstep(1.02, .9, e) * .7 + .3; c = i; } else { c = mix(vec3(1., .985, .96), vec3(.93, .62, .6), smoothstep(.74, .8, noise(vec2(a * 7., e * 4.))) * .35 * smoothstep(1.1, 1.7, e)); } float h = smoothstep(.12, .09, distance(q.xy, vec2(-.17, .21))) + smoothstep(.055, .04, distance(q.xy, vec2(.2, -.16))) * .7; c = mix(c, vec3(1.), h); }`,p=S=>{let M=u(S,new un(1,48,36),c("#fff",{paint:d,gloss:.9})),_=[];for(let b of[1,-1]){let T=new mt;S.add(T),u(T,new un(1.07,40,18,0,Math.PI*2,0,Math.PI/2).rotateX(b>0?0:Math.PI),c(i.cover,{side:wt,gloss:.5})),u(T,new Xi(1.075,.05,8,60).rotateX(Math.PI/2),c(i.metal,{gloss:1}),!1);let E=[];for(let F=0;F<9;F++){let U=Math.PI*(.18+F/8*.64);E.push(new Zs(.045,.36+Math.sin(F/8*Math.PI)*.16,6).translate(0,.2,0).rotateX(Math.PI/2-b*.5).rotateY(Math.PI/2-U).translate(Math.cos(U)*1.08,0,Math.sin(U)*1.08))}u(T,kr(E),c(i.metal,{gloss:1}),!1),_.push(T)}return{ball:M,lids:_}},g=(S,M,_)=>{let{ball:b,lids:T}=S.parts,E=this.pointer,F=Math.sin(M*.9)>.985&&!this.calm?0:1,U=_*F;b.rotation.set(-E.y*.42,E.x*.6,0),S.o=dn(S.o??U,U,14,.016),T[0].rotation.x=-.16-S.o*.62,T[1].rotation.x=.16+S.o*.55,S.o<.1&&(T[0].rotation.x=.02,T[1].rotation.x=.02)};f("hero",p,(S,M)=>{g(S,M,1),S.g.rotation.set(0,Math.sin(M*.6)*.12,Math.sin(M*.8)*.05)}),f("end",p,(S,M,_)=>{g(S,M,_>.96?0:.7),S.g.rotation.z=Math.sin(M*.7)*.05});let m="vec2 g = vec2(vUv.x, vUv.y); float rule = smoothstep(.035, .0, abs(fract(g.y * 15.) - .5) - .02) * step(.1, g.x) * step(g.x, .1 + .8 * (.55 + .45 * hash(vec2(floor(g.y * 15.), 2.)))) * step(.08, g.y) * step(g.y, .92); c = mix(c, ink, rule * .42); vec2 b = vec2(p > 0. ? g.x : 1. - g.x, (g.y - .5) * 1.4); float R = length(b), A = atan(b.y, b.x); float blot = dye * (.66 + .3 * noise(vec2(A * 3., 1.)) + .16 * noise(vec2(A * 11., 4.))); float in_ = smoothstep(blot, blot - .03, R); c = mix(c, ink, in_); if (p > 0.) { vec2 q = vec2(g.x - .47, (g.y - .5) * 1.4) * (1. + (1. - dye) * 1.5); float lid = .26 - q.x * q.x * 1.9; float edge = abs(q.y) - lid; float in2 = step(.55, dye) * step(abs(q.x), .4) * step(R, blot); float r2 = length(q); c = mix(c, iris, in2 * smoothstep(.022, .008, abs(edge))); c = mix(c, iris, in2 * step(edge, 0.) * (smoothstep(.02, .008, abs(r2 - .19)) + step(r2, .19) * step(.09, r2) * step(.45, fract(atan(q.y, q.x) * 3.82)) * .75 + step(r2, .06))); float lash = step(0., edge) * step(edge, .075) * step(.78, fract(q.x * 13.)) * step(0., q.y) * step(abs(q.x), .3); c = mix(c, iris, in2 * lash); }";f("gear",S=>{let M=[];for(let _ of[-1,1]){let b=new mt;S.add(b),u(b,new bt(1.42,.09,1.95).translate(_*.72,-.13,0),c(i.cover,{gloss:.3}));for(let U of[-.86,.86])u(b,new bt(.26,.12,.26).translate(_*1.32,-.13,U),c(i.metal,{gloss:1}),!1);let T=new Ot(1.3,1.78,20,1).rotateX(-Math.PI/2).translate(_*.65,0,0),E=T.attributes.position;for(let U=0;U<E.count;U++){let D=Math.abs(E.getX(U))/1.3;E.setY(U,.05+Math.sin(Math.min(1,D*1.2)*Math.PI)*.12*(1-D*.4)+(D<.05?-.06:0))}T.computeVertexNormals();let F=c(i.page,{side:wt,paint:m,p:_,gloss:.05});b.userData.page=F,u(b,T,F,!1),u(b,new bt(1.27,.12,1.75).translate(_*.65,-.03,0),c("#d8c49c",{gloss:0}),!1),M.push(b)}return u(S,new kt(.1,.1,1.95,12).rotateX(Math.PI/2).translate(0,-.16,0),c(i.cover)),u(S,new bt(.1,.02,2.5).translate(.12,.09,.34),c(i.metal),!1),{halves:M}},(S,M,_,b)=>{let T=Math.sin(M*1.1)*.03;S.parts.halves[0].rotation.z=-.12-T,S.parts.halves[1].rotation.z=.12+T;for(let E of S.parts.halves)E.userData.page.uniforms.dye.value=b;S.g.rotation.set(.95-this.pointer.y*.12,this.pointer.x*.25+Math.sin(M*.5)*.06,-.05)}),f("vault",S=>{u(S,new bt(1.7,2.2,.5),c(i.cover)),u(S,new bt(1.62,2.1,.36).translate(.09,0,0),c(i.page,{gloss:0}),!1);for(let[M,_]of[[-.72,.97],[.72,.97],[-.72,-.97],[.72,-.97]])u(S,new bt(.32,.32,.56).translate(M,_,0),c(i.metal,{gloss:1}),!1);u(S,new bt(1.76,.24,.56),c(i.metal,{gloss:1}),!1),u(S,new kt(.3,.3,.2,24).rotateX(Math.PI/2).translate(0,0,.32),c(i.metal,{gloss:1})),u(S,new un(.17,24,16).translate(0,0,.4),c("#fff",{paint:"vec3 q = vP - vec3(0., 0., .4); float e = length(q.xy) / .12; c = mix(iris, deep, smoothstep(.3, 1., e)); c = mix(c, vec3(.01), step(e, .42));"}))},(S,M)=>{S.g.rotation.set(.12,-.45+Math.sin(M*.7)*.25+this.pointer.x*.3,.12)}),f("stats",S=>({drops:t.stats.map((_,b)=>{let T=new mt;S.add(T);let E=Array.from({length:22},(F,U)=>{let D=U/21;return new ae(Math.sin(Math.PI*D)*.46*(1-D*.62)+(U?0:.001),-.46+D*1.35)});return E[21].x=.001,u(T,new nc(E,28),c(_.color,{gloss:1.2,paint:"c = mix(ink * 1.6, color, smoothstep(-.45, .35, vP.y + sin(vP.x * 9. + time * 2.) * .05));"})),u(T,new Xi(.62,.02,6,40).rotateX(Math.PI/2).translate(0,-.72,0),c(_.color,{lit:1}),!1),T})}),(S,M)=>{let _=this.phone?1.15:this.half*.47;S.parts.drops.forEach((b,T)=>{b.position.set((T-1.5)*_,Math.sin(M*1.5+T*1.3)*.13,0),b.rotation.y=M*.6+T;let E=1+Math.sin(M*3+T)*.035;b.scale.set(1/E,E,1/E)})}),f("road",S=>{let M=new mt;S.add(M);let _=T=>{let E=new Mt;return E.setAttribute("position",new nt(T.flat(2),3)),E.setAttribute("uv",new nt(T.flatMap(F=>F.flatMap(U=>[U[0]*.4+.5,U[1]*.4+.5])),2)),E.computeVertexNormals(),E},b=c(i.page,{side:wt,gloss:.05,paint:"c *= .92 + .1 * step(.5, fract(vP.x * 6. + vP.y * 3.)); c = mix(c, ink, smoothstep(.03, .0, abs(fract(vP.y * 7.) - .5) - .03) * .22);"});if(n){let T=[1.3,.1,0];u(M,_([[T,[-1.1,.32,-.95],[-.9,.1,-.1]],[T,[-.9,.1,.1],[-1.1,.32,.95]],[T,[-.9,.1,-.1],[-.95,-.42,0]],[T,[-.95,-.42,0],[-.9,.1,.1]]]),b,!1),u(M,_([[[1.3,.12,.01],[-1.1,.35,.95],[-1.1,.35,.8]],[[1.3,.12,-.01],[-1.1,.35,-.95],[-1.1,.35,-.8]]]),c(i.cover,{side:wt,lit:.6}),!1)}else{let T=[1.35,.42,0],E=[-1.35,.42,0];for(let F of[-1,1])u(M,_([[T,[.62,-.32,0],[0,.12,F*.5]],[[.62,-.32,0],[-.62,-.32,0],[0,.12,F*.5]],[[-.62,-.32,0],E,[0,.12,F*.5]],[[.62,.12,F*.12],[0,1.05,0],[-.62,.12,F*.12]]]),b,!1)}return u(S,new Ot(26,.62,160,6).rotateX(-Math.PI/2).translate(0,-.42,0),c(i.ink,{side:wt,gloss:.12,lit:.8,warp:"p.y += sin(p.x * 1.15 + time * 1.7) * .16 + sin(p.x * 2.7 - time * 2.3) * .05; p.z += sin(p.x * .7 + time) * .12;",paint:"c = mix(c, iris, smoothstep(.06, .0, min(vUv.y, 1. - vUv.y)) * .9 + step(.93, noise(vec2(vUv.x * 60. - time * 2., vUv.y * 5.))) * .6);"}),!1),{craft:M}},(S,M)=>{let _=S.parts.craft;_.position.set((this.walked-.5)*this.half*.8,.16+Math.sin(M*1.7)*.12,0),_.rotation.set(.12,.42+Math.sin(M*.6)*.1,Math.cos(M*1.7)*.09)}),f("medals",S=>{this.coin=S},(S,M)=>{let _=S.g.userData;_.spin=(_.spin??0)*.965,_.r=(_.r??0)+_.spin,S.g.rotation.set(-this.pointer.y*.3,_.r+this.pointer.x*.6+Math.sin(M*.7)*.25,0)}),this.matter=c,this.add=u,this.all=l,f("boss",S=>(this.foe=Wf(e,{time:a.time},t.gates),S.add(this.foe.group),{solid:!0}),(S,M)=>this.foe.update(M,.016,this.pointer,this.calm)),f("events",S=>({list:t.rewards.map((_,b)=>{let T=u(S,Co(_.svg_icon,6),c(e.palette.rarity_colors[_.rarity],{gloss:1}));return T.scale.setScalar(1.5),T})}),(S,M)=>S.parts.list.forEach((_,b)=>{let T=M*.5+b*Math.PI*2/3;_.position.set(Math.cos(T)*1.8,Math.sin(M*1.4+b*2)*.12,Math.sin(T)*1.1),_.rotation.y=Math.sin(M*.8+b)*.7})),this.showMedal(t.medal);let y=new Mt,w=fv(99),v=new Float32Array(Va);for(let S=0;S<Va;S++)v[S]=w();for(let S of["position","to","ca","cb"])y.setAttribute(S,new Jt(new Float32Array(Va*3),3));y.setAttribute("seed",new Jt(v,1)),this.dust=new qs(y,new at({transparent:!0,depthWrite:!1,uniforms:{...a,k:{value:0},dpr:{value:1},wet:{value:0},ink:{value:zr(i.ink)}},vertexShader:"attribute vec3 to, ca, cb; attribute float seed; uniform float k, dpr, time, wet; varying vec3 c; varying float o; void main(){ float q = clamp(k * 1.55 - seed * .55, 0., 1.); float e = q * q * (3. - 2. * q); vec3 p = mix(position, to, e); float s = sin(3.1416 * q), a = seed * 47. + e * 5.; p += vec3(cos(a) * (.35 + seed), sin(a * 1.3) * .5 + (seed - .3) * .9 * (1. - wet) , sin(a) * .8) * s * .85; c = mix(ca, cb, e); o = smoothstep(.0, .12, k) * smoothstep(1., .86, k) * step(.001, s); vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = (2.4 + seed * 6. * (1. + wet * .8)) * dpr * (8. / -v.z) * (.55 + s * .6); }",fragmentShader:`varying vec3 c; varying float o; uniform vec3 ink; uniform float wet; void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || o < .01) discard; vec3 q = mix(c * (1.25 - d), ink * 1.4 + smoothstep(.2, .0, distance(gl_PointCoord, vec2(.36))) * .7, wet * .75); gl_FragColor = vec4(q, o * smoothstep(.5, .4, d)); 
#include <colorspace_fragment>
 }`})),this.dust.frustumCulled=!1,this.dust.renderOrder=5,r.add(this.dust),this.resize(),this.ready=!0}showMedal(e){if(!this.coin||!e)return;for(let l of[...this.coin.children])this.coin.remove(l),sr(l);let t=this.stages.medals,i=this.all.length,n=this.theme.scene_3d.world==="neon_city",r=e.earned?this.theme.palette.rarity_colors[e.rarity]:"#77738a",o=zr(r).multiplyScalar(.45),a=this.matter;this.add(this.coin,new kt(1.2,1.2,.18,n?6:48).rotateX(Math.PI/2),a(o));for(let l of[-.09,.09])this.add(this.coin,new Xi(1.16,.08,10,n?6:56).rotateZ(n?Math.PI/6:0).translate(0,0,l),a(r,{gloss:1.2}),!1);for(let l of[0,Math.PI]){let c=Co(e.svg_icon,5).scale(1.4,1.4,1.4).translate(0,0,.14).rotateY(l);this.add(this.coin,c,a(r,{gloss:1.2}))}t&&(t.mats=this.all.slice(i),this.key="",this.coin.userData.spin=.32)}poseOf(e){let[t,i,n]=rA[e][this.phone?1:0];return[t*this.half,i,n]}sample(e,t,i){let n=this.stages[e];n.g.position.set(...this.poseOf(e).slice(0,2),0),n.g.scale.setScalar(this.poseOf(e)[2]),n.update(n,this.time,1,e==="gear"?1:0),n.g.updateMatrixWorld(!0);let r=[];n.g.traverse(h=>{if(h.isMesh&&!h.userData.edge&&h.geometry.attributes.position&&h.visible){h.geometry.computeBoundingBox();let u=h.geometry.boundingBox,f=u.max.clone().sub(u.min),d=(f.x*f.y+f.y*f.z+f.x*f.z)*h.getWorldScale(new V).x**2;r.push({o:h,w:d})}});let o=r.reduce((h,u)=>h+u.w,0),a=new V,l=new Ie,c=0;r.forEach((h,u)=>{let f=u===r.length-1?Va-c:Math.min(Va-c,Math.round(h.w/o*Va)),d=new Gf(h.o).build(),p=h.o.material.uniforms?.color?.value??h.o.material.color??l.set(this.r.metal);for(let g=0;g<f;g++,c++){d.sample(a),a.applyMatrix4(h.o.matrixWorld),t.setXYZ(c,a.x,a.y,a.z);let m=.8+Math.random()*.5;i.setXYZ(c,p.r*m,p.g*m,p.b*m)}}),t.needsUpdate=i.needsUpdate=!0}resize(){let e=innerWidth,t=innerHeight;this.phone=e<820,this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.25)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.half=Math.tan(this.camera.fov*Math.PI/360)*8*this.camera.aspect,this.key="",this.dust&&(this.dust.material.uniforms.dpr.value=this.renderer.getPixelRatio())}goto(e,t,i,n){this.seg={a:e,b:t,k:i},n!==void 0&&(this.walked=n)}start(){this.renderer.setAnimationLoop(e=>this.frame(e))}frame(e){if(!this.ready||document.hidden)return;let t=Math.min(.05,(e-(this.last??e))/1e3);this.last=e,this.calm||(this.time+=t);let i=this.time,{a:n,b:r}=this.seg,o=this.stages;this.u.time.value=i;let a=`${n}>${r}`;if(a!==this.key&&(this.k=this.key?this.seg.k>.5?1:0:this.seg.k,this.key=a,n!==r)){let u=this.dust.geometry.attributes;this.sample(n,u.position,u.ca),this.sample(r,u.to,u.cb)}this.k=this.calm?this.seg.k>.5?1:0:dn(this.k,this.seg.k,9,t);let l=n===r?0:this.k,c=n==="hero"&&r==="gear";for(let[u,f]of Object.entries(o)){let d=u===n;if(!(d||u===r)){f.g.visible=!1;continue}let[g,m,x]=this.poseOf(u),y=n===r?0:d?rr(l,.04,.42):1-rr(l,.58,.97),w=g,v=m,S=x,M=u==="gear"?1:0;if(c){let[_,b]=this.poseOf("gear");if(d){let T=rr(l,.3,.72);y=0,w=g+(_-g)*T,v=m+(b+.1-m)*T*T+Math.sin(T*Math.PI)*.75,S=x*(1-rr(l,.52,.78))}else y=1-rr(l,.02,.34),M=rr(l,.7,1)}n==="gear"&&d&&(M=1-rr(l,0,.3)*.7),f.solid&&(S=x*(1-y),y=0),f.g.visible=y<.999&&S>.004&&!(this.flatMedal&&u==="medals"),f.g.position.set(w,v,c&&d?.9:0),f.g.scale.setScalar(Math.max(S,.001));for(let _ of f.mats)_.uniforms.gone.value=y;f.g.traverse(_=>{_.userData.edge&&(_.visible=y<.02)}),f.update(f,i,d?1-l:l,M),c&&d&&(f.g.rotation.x+=rr(l,.3,.7)*1.1)}let h=this.dust;h.visible=n!==r&&!this.calm&&l>.01&&l<.99,h.material.uniforms.k.value=c?rr(l,.55,1):l,h.material.uniforms.wet.value=dn(h.material.uniforms.wet.value,n==="hero"||n==="gear"||n==="stats"?1:0,9,t),this.renderer.render(this.scene,this.camera)}poke(){this.seg.k<.5&&this.seg.a==="medals"&&(this.coin.userData.spin=.34),this.stages.boss.g.visible&&this.foe.hit()}unload(){this.ready=!1,this.scene&&(sr(this.scene),this.line.dispose()),this.scene=this.dust=this.coin=null}dispose(){this.renderer.setAnimationLoop(null),this.unload(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var mv=(s,e)=>new Promise((t,i)=>new Dr().load(s,n=>{e&&(n.colorSpace=Xt),n.generateMipmaps=e,n.minFilter=e?ns:Mi,n.anisotropy=4,t(n)},void 0,i)),oA=`uniform sampler2D uMap; uniform float uT, uDepth; uniform vec2 uLook, uHead, uSize; varying vec2 vU; varying float vD;
void main() { vU = uv; vec2 p = vec2(uv.x, 1.0 - uv.y); vec4 m = texture2D(uMap, uv); vD = m.r; vec3 q = position; float b = sin(uT * 1.5);
  float chest = smoothstep(0.17, 0.25, p.y) * (1.0 - smoothstep(0.36, 0.47, p.y)), above = 1.0 - smoothstep(0.30, 0.46, p.y), head = 1.0 - smoothstep(uHead.y - 0.012, uHead.y + 0.045, p.y);
  q.y += b * 0.0065 * above * uSize.y * 0.5; q.x += (uv.x - 0.42) * 0.014 * b * chest; q.z += 0.012 * b * chest;
  q.x += sin(uT * 0.52) * 0.006 * (1.0 - smoothstep(0.2, 0.95, p.y));
  float a = -uLook.x * 0.035 * head + sin(uT * 0.47 + 1.0) * 0.012 * head; vec2 neck = vec2((uHead.x - 0.5) * uSize.x, (0.5 - uHead.y) * uSize.y); vec2 r = q.xy - neck; q.xy = neck + mat2(cos(a), -sin(a), sin(a), cos(a)) * r; q.x += uLook.x * 0.016 * head * (0.4 + m.r); q.y += uLook.y * 0.008 * head;
  float w = m.g; q.x += (sin(uT * 1.15 + p.y * 9.0 - p.x * 4.0) * 0.045 + sin(uT * 2.1 + p.x * 14.0) * 0.012 + 0.015) * w * w; q.y += (sin(uT * 1.4 + p.x * 11.0) * 0.022) * w; q.z += sin(uT * 1.15 + p.x * 10.0) * 0.05 * w;
  float h = m.b * (1.0 - smoothstep(0.02, 0.12, p.y)); q.x += sin(uT * 1.7 + p.x * 30.0) * 0.0045 * h; q.y += sin(uT * 2.2 + p.x * 22.0) * 0.0025 * h;
  q.z += (m.r - 0.5) * uDepth; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0); }`,aA=`uniform sampler2D uArt, uMap; uniform float uT, uPulse, uBlink, uRim, uFade; uniform vec4 uEye[2]; uniform vec2 uPx, uLook; varying vec2 vU; varying float vD;
void main() { vec2 u = vU, p = vec2(vU.x, 1.0 - vU.y);
  for (int i = 0; i < 2; i++) { vec4 e = uEye[i]; vec2 d = (p - e.xy) / (e.zw * vec2(1.35, 1.75)); float in_ = 1.0 - smoothstep(0.55, 1.0, length(d)); if (in_ > 0.0) { float s = sign(d.y), a = abs(d.y), lid = mix(a, pow(a, 0.10), uBlink); float y = e.y + s * lid * e.w * 1.75; p.y = mix(p.y, y, in_); p.x -= uLook.x * e.z * 0.10 * in_ * (1.0 - uBlink) * (1.0 - smoothstep(0.0, 0.6, length(d))); } }
  u = vec2(p.x, 1.0 - p.y); vec4 c = texture2D(uArt, u); if (c.a < 0.02) discard; vec3 k = c.rgb; vec4 m = texture2D(uMap, vU);
  vec2 g = vec2(texture2D(uMap, vU + vec2(uPx.x, 0.0)).r - texture2D(uMap, vU - vec2(uPx.x, 0.0)).r, texture2D(uMap, vU + vec2(0.0, uPx.y)).r - texture2D(uMap, vU - vec2(0.0, uPx.y)).r); vec3 n = normalize(vec3(-g * 2.6, 0.55));
  float key = clamp(dot(n, normalize(vec3(-0.45, 0.75, 0.62))), 0.0, 1.0), low = smoothstep(1.0, 0.35, p.y); vec3 light = mix(vec3(0.40, 0.44, 0.60), vec3(1.12, 0.98, 0.82), key * (0.42 + 0.58 * low)); vec3 o = k * light * 1.16;
  float e1 = 1.0 - texture2D(uArt, u + vec2(0.0075, 0.0012)).a, e2 = 1.0 - texture2D(uArt, u + vec2(-0.0065, 0.0016)).a; o += (vec3(0.42, 0.62, 1.0) * e1 * 0.85 + vec3(1.0, 0.74, 0.42) * e2 * 0.7) * (0.35 + 0.65 * low) * uRim * (0.25 + dot(k, vec3(0.5)));
  float hi = max(k.r, max(k.g, k.b)), glass = m.g * smoothstep(0.05, 0.5, hi) * (1.0 - smoothstep(0.62, 0.70, p.x + (p.y - 0.42) * -0.9)); glass = m.g * smoothstep(0.06, 0.45, hi - min(k.b * 0.35, 0.2)); float wave = 0.62 + 0.38 * sin(uT * 1.3 + p.y * 16.0 + p.x * 7.0); o += k * glass * (1.15 * wave + 1.6 * uPulse); o += k * uPulse * 0.35;
  gl_FragColor = vec4(o, 1.0); gl_FragColor = linearToOutputTexel(gl_FragColor); gl_FragColor.rgb *= c.a * uFade; gl_FragColor.a = c.a * uFade; }`;async function Bm(s,e,t=1.92){let[i,n]=await Promise.all([mv(s.art,!0),mv(s.map,!1)]),r=t/e.tall,o=r*e.ratio,a=p=>new Pt(...p),l={uArt:{value:i},uMap:{value:n},uT:{value:0},uDepth:{value:.04},uLook:{value:new ae},uHead:{value:new ae(...e.head)},uSize:{value:new ae(o,r)},uPulse:{value:0},uBlink:{value:0},uRim:{value:1},uFade:{value:1},uEye:{value:(e.eyes.length?e.eyes:[[-9,-9,.01,.01],[-9,-9,.01,.01]]).map(a)},uPx:{value:new ae(3/384,3/820)}},c=new Xe(new Ot(o,r,70,150),new at({uniforms:l,vertexShader:oA,fragmentShader:aA,transparent:!0,premultipliedAlpha:!0,blending:er,blendSrc:nn,blendDst:dc,toneMapped:!1,side:wt}));c.position.y=r*(e.feet-.5),c.frustumCulled=!1,c.renderOrder=2;let h=document.createElement("canvas");h.width=256,h.height=64;let u=h.getContext("2d");for(let[p,g,m]of[[78,40,52],[170,26,52]]){let x=u.createRadialGradient(p,g,2,p,g,m);x.addColorStop(0,"#000c"),x.addColorStop(1,"#0000"),u.fillStyle=x,u.fillRect(0,0,256,64)}let f=new Xe(new Ot(1,.42),new It({map:new Gn(h),transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(-.13,.012,.03),f.renderOrder=1;let d=new mt;return d.add(f,c),d.userData={u:l,mesh:c,W:o,H:r,shade:f,off:(.5-(e.axis??.335))*o},c.position.x=d.userData.off,d}var gv=(s,e,t)=>Math.max(e,Math.min(t,s)),_v=s=>s*s*(3-2*s),Hr=Math.sin,lA=[1,5,10,15,20],xv=.93,cA=2.28,qf=class{constructor(e,{calm:t=!1,onSlow:i}={}){this.calm=t,this.onSlow=i,(this.renderer=new Or({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})).setPixelRatio(Math.min(devicePixelRatio,1.75)),this.scene=new Qn,this.camera=new di(24,1,.1,60),this.pointer=new ae,this.look=new ae,this.yaw=0,this.spin=0,this.tilt=0,this.zoom=this.zoomTo=1,this.idle=9,this.t=0,this.wind={value:0},this.box={x:0,y:0,h:.8},this.want={x:0,y:0,h:.8},this.slow=[],this.resize()}async load({level:e,avatar:t,stone:i,pets:n}){this.herd=n?.art??{},this.places=n?.places??{},this.setLevel(e);let[r,o]=await Promise.all([Bm(t.art,t.info),new Dr().loadAsync(i.src)]);this.man=r,this.scene.add(r),this.views=[{at:0,g:r}];for(let[f,d]of(t.info.views??[]).entries()){let p=await Bm(t.art.views[f],d);p.userData.shade.visible=!1,p.visible=!1,this.scene.add(p),this.views.push({at:d.at,g:p})}this.far=Math.min(...this.views.map(f=>f.at))*(Math.PI/180),o.colorSpace=Xt,o.anisotropy=4;let[a,l]=i.info.size,c=.64/i.info.radius,h=c*l/a,u=this.base=new Xe(new Ot(c,h),new It({map:o,transparent:!0,depthWrite:!1,toneMapped:!1}));u.position.set(0,h*(i.info.middle-.5),-.05),u.renderOrder=0,this.scene.add(u),this.rays(),this.beam.renderOrder=-1,this.renderer.compile(this.scene,this.camera),this.renderer.render(this.scene,this.camera),this.renderer.clear(),this.ready=!0}async pet(e){if(this.petId===e)return;this.petId=e;let t=this.friend;this.friend=null,t&&(this.scene.remove(t),t.traverse(p=>{p.geometry?.dispose(),p.material?.map?.dispose(),p.material?.dispose()}));let i=this.places[e],n=this.herd?.[e];if(!i||!n)return;let r=await new Dr().loadAsync(n);if(this.petId!==e)return r.dispose();r.colorSpace=Xt,r.anisotropy=4;let[o,a,l,c,h]=i,u=c*r.image.width/r.image.height,f=new mt,d=new Xe(new Ot(u,c).translate(0,c/2,0),new It({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,color:"#d9d3dc"}));if(d.renderOrder=l<0?1:4,f.add(d),f.position.set(o,a,l),f.userData={way:h,body:d,x:o,y:a},a<.5){let p=document.createElement("canvas");p.width=128,p.height=32;let g=p.getContext("2d"),m=g.createRadialGradient(64,16,1,64,16,60);m.addColorStop(0,"#000b"),m.addColorStop(1,"#0000"),g.setTransform(1,0,0,.27,0,11.7),g.fillStyle=m,g.fillRect(0,-44,128,120);let x=new Xe(new Ot(u*.95,u*.24),new It({map:new Gn(p),transparent:!0,depthWrite:!1}));x.position.set(0,.015,-.01),x.renderOrder=d.renderOrder-.5,f.add(x)}this.scene.add(f),this.friend=f,f.userData.in=0}setLevel(e){this.level=e,this.tier=lA.filter(t=>e>=t).length}rays(){let e=new at({side:wt,depthWrite:!1,transparent:!0,...vv,uniforms:{uT:this.wind,uK:{value:.4+.05*this.tier},uC:{value:new Ie("#ffd9a0")}},vertexShader:"varying vec2 vU; varying vec3 vN; varying vec3 vV; void main() { vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec3 vN; varying vec3 vV; uniform float uT, uK; uniform vec3 uC; void main() { float e = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float b = 0.62 + 0.38 * sin(vU.x * 44.0 + uT * 0.21) * sin(vU.x * 17.0 - uT * 0.13); gl_FragColor = vec4(uC * e * b * uK * smoothstep(0.0, 0.16, vU.y) * (0.35 + 0.65 * vU.y), 1.0); }"}),t=this.beam=new Xe(new kt(.2,.92,4.6,40,1,!0),e);t.position.set(-.9,2.05,-.3),t.rotation.set(-.1,0,.42),this.scene.add(t);let i=new Float32Array(450),n=new Float32Array(150);for(let o=0;o<150;o++)i[o*3]=(Math.random()-.5)*1.9,i[o*3+1]=Math.random()*2.7,i[o*3+2]=(Math.random()-.5)*1.7,n[o]=Math.random()*6.28;let r=new Mt;r.setAttribute("position",new Jt(i,3)),r.setAttribute("aP",new Jt(n,1)),this.dust=new qs(r,new at({transparent:!0,depthWrite:!1,...vv,uniforms:{uT:this.wind,uS:{value:innerHeight*Math.min(devicePixelRatio,1.75)}},vertexShader:"attribute float aP; uniform float uT, uS; varying float vA; void main() { vec3 p = position; p.y = mod(p.y - uT * 0.045 * (0.6 + fract(aP)), 2.7) - 0.05; p.x += sin(uT * 0.3 + aP) * 0.1; p.z += cos(uT * 0.24 + aP * 2.0) * 0.1; vA = (0.4 + 0.6 * sin(uT * 1.3 + aP * 3.0)) * smoothstep(0.0, 0.3, p.y) * (1.0 - smoothstep(2.1, 2.65, p.y)); vec4 v = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = uS * (0.011 + 0.012 * fract(aP * 7.0)) / -v.z; }",fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.84, 0.58) * pow(max(0.0, 1.0 - d), 2.0) * vA * 0.8, 1.0); }"})),this.scene.add(this.dust)}hall(e,t,i){let n=_v(i),r=!this.shown;this.shown=!0,this.want={x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,h:e.h+(t.h-e.h)*n},(r||Math.abs(this.want.x-this.box.x)>.9)&&(this.box={...this.want})}drag(){}scale(e){this.zoomTo=gv(this.zoomTo*e,.75,2.6),this.idle=0}reset(){this.zoomTo=1,this.idle=99}hit(e,t){if(!this.ready)return!1;let i=this.ray??=new bo;return i.setFromCamera(new ae(e/innerWidth*2-1,1-t/innerHeight*2),this.camera),this.views.some(n=>n.g.visible&&i.intersectObject(n.g.userData.mesh,!0).length>0)}greet(){this.pulse=1}frame(e){let t=Math.min(.05,(e-(this.ms??e))/1e3);if(this.ms=e,!this.ready||document.hidden)return;this.t+=t,this.wind.value=this.calm?0:this.t,this.idle+=t;let i=1-Math.exp(-t*9),n=this.calm?0:1;this.zoom+=(this.zoomTo-this.zoom)*i;for(let f of["x","y","h"])this.box[f]+=(this.want[f]-this.box[f])*(this.calm?1:i);this.look.lerp(this.pointer,1-Math.exp(-t*5)),this.pulse=Math.max(0,(this.pulse??0)-t*1.1),this.wink=(this.wink??2.5)-t;let r=n&&this.wink<.2?1-Math.abs(this.wink-.1)/.1:0;this.wink<0&&(this.wink=Math.random()<.2?.35:2.2+Math.random()*4);let o=this.views[0];for(let f of this.views){let{u:d}=f.g.userData,p=f===o?1:0;f.k=f.k===void 0?p:f.k+(p-f.k)*(1-Math.exp(-t*16)),f.g.visible=f.k>.02,f.g.visible&&(d.uT.value=this.t*n,d.uLook.value.set(this.look.x*n*(f.at?.4:1),this.look.y*n),d.uPulse.value=this.pulse,d.uBlink.value=r,d.uFade.value=f.k)}if(this.man.userData.shade.visible=!0,this.man.visible?this.man.userData.mesh.visible=this.views[0].k>.02:(this.man.visible=!0,this.man.userData.mesh.visible=!1),this.friend){let f=this.friend.userData,d=this.t*n;f.in=Math.min(1,(f.in??0)+t*2.2);let p=_v(f.in),g=f.body;g.material.opacity=p,g.scale.set(1,1+.012*Hr(d*1.7),1),f.way==="flutter"?(g.scale.x=.62+.38*Math.abs(Hr(d*5.2)),this.friend.position.set(f.x+.05*Hr(d*.8),f.y+.05*Hr(d*1.9),this.friend.position.z)):f.way==="hop"?this.friend.position.y=f.y+.0065*Hr(d*1.5):f.way==="loom"&&g.scale.set(1+.008*Hr(d*1.1),1+.014*Hr(d*1.1),1)}this.beam.material.uniforms.uK.value=.4+.05*this.tier+.03*Hr(this.t*.6)+.35*this.pulse;let a=this.camera,l=cA/(2*Math.tan(a.fov*Math.PI/360)*this.box.h)/this.zoom,c=.085+this.tilt,h=gv((this.zoom-1)/1.4,0,1),u=xv+(1.58-xv)*h;if(a.position.set(0,u+Math.sin(c)*l,Math.cos(c)*l),a.lookAt(0,u,0),a.setViewOffset(innerWidth,innerHeight,-this.box.x*innerWidth/2,this.box.y*innerHeight/2,innerWidth,innerHeight),this.renderer.render(this.scene,a),this.onFrame?.(),t>0&&this.onSlow&&(this.slow.push(t),this.slow.length>240)){let f=240/this.slow.reduce((d,p)=>d+p,0);if(this.slow=[],this.low=f<40?(this.low??0)+1:0,this.low===2){let d=this.onSlow;this.onSlow=null,d(Math.round(f))}}}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight,!1)}start(){this.on||(this.on=!0,this.ms=void 0,this.renderer.setAnimationLoop(e=>this.frame(e)))}stop(){this.on&&(this.on=!1,this.renderer.setAnimationLoop(null),this.renderer.clear())}dispose(){this.stop(),this.scene.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat()){t?.map?.dispose();for(let i of Object.values(t?.uniforms??{}))i?.value?.isTexture&&i.value.dispose();t?.dispose()}}),this.renderer.dispose(),this.renderer.forceContextLoss()}},vv={blending:er,blendSrc:nn,blendDst:nn,blendSrcAlpha:wo,blendDstAlpha:nn,transparent:!0};var Wa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hA=new So(-1,1,1,-1,0,1),km=class extends Mt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},uA=new km,Gr=class{constructor(e){this._mesh=new Xe(uA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xa=class extends Pn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof at?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nr.clone(e.uniforms),this.material=new at({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Dc=class extends Pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Yf=class extends Pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xa(Wa),this.copyPass.material.blending=js,this.timer=new hc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?i=!0:o instanceof Yf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $f=class extends Pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=nr.clone(Nc.uniforms),this.material=new Pa({name:Nc.name,uniforms:this.uniforms,vertexShader:Nc.vertexShader,fragmentShader:Nc.fragmentShader}),this._fsQuad=new Gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===To?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jf=class extends Pn{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}};var yv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qa=class s extends Pn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:Si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ai(r,o,{type:Si,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new ai(r,o,{type:Si,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=yv;this.highPassUniforms=nr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new at({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nr.clone(Wa.uniforms),this.blendMaterial=new at({uniforms:this.copyUniforms,vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,premultipliedAlpha:!0,blending:ws,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new Gr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new at({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new at({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qa.BlurDirectionX=new ae(1,0);qa.BlurDirectionY=new ae(0,1);var Kf=class extends Qn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bt;e.deleteAttribute("uv");let t=new ts({side:ri}),i=new ts,n=new Mo(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Wl(e,i,6),a=new Ci;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Xe(e,Ya(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xe(e,Ya(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xe(e,Ya(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xe(e,Ya(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Xe(e,Ya(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Xe(e,Ya(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ya(s){return new rc({color:0,emissive:16777215,emissiveIntensity:s})}var Za={w:2.1,h:2.8},Qf=`
  varying vec2 vUv; varying vec3 vView; varying float vDome;
`,zm=`
  float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
  float cardAlpha(vec2 uv){ vec2 p = (uv - .5) * vec2(2.1, 2.8); return 1. - smoothstep(-.006, .006, box(p, vec2(1.05, 1.4), .07)); }
  // 1 on the printed border and the edition label, which stay in front of the figure.
  float frameArea(vec2 uv){
    vec2 d = min(uv, 1. - uv); float edge = 1. - smoothstep(.036, .048, min(d.x, d.y * 1.333));
    float label = step(.705, uv.x) * step(uv.y, .088);
    return max(edge, label);
  }
`;async function Mv(s,e,t,i){let[n,r,o]=await Promise.all([Ro(e.art),Ro(e.bg),Ro(e.mask)]);i.push(n,r,o);let a=s.svg_ornaments.portrait_aura,l=s.scene_3d.card,c=new mt,h=new mt;c.add(h);let u={map:{value:n},bg:{value:r},mask:{value:o},time:{value:0},light:{value:new ae},flash:{value:0},inner:{value:new Ie(a.inner_color)},outer:{value:new Ie(a.outer_color)},rarity:{value:new Ie(t)},power:{value:a.intensity},foil:{value:l.foil_strength},depth:{value:l.depth},style:{value:{wisps:0,echo:1,halo:2}[a.style]},opacity:{value:1}},f=$=>`
    ${Qf} uniform sampler2D mask; uniform float depth;
    void main(){
      vUv = uv; vec3 p = position; vDome = 0.;
      ${$?"vDome = textureLod(mask, uv, 4.5).r * .55 + textureLod(mask, uv, 5.8).r * .45; vDome *= smoothstep(0., .1, uv.y); p.z += vDome * .34 * depth;":""}
      vec4 w = modelMatrix * vec4(p, 1.);
      vView = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - p;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,d=new at({uniforms:u,transparent:!0,vertexShader:f(!1),fragmentShader:`
      ${Qf} ${zm} ${Vn}
      uniform sampler2D map, bg, mask; uniform float time, power, foil, depth, style, opacity, flash; uniform vec3 inner, outer; uniform vec2 light;
      vec2 back(float d){ vec2 s = vView.xy / max(vView.z, .4) * d * depth; return vUv - s / vec2(2.1, 2.8); }
      void main(){
        vec2 u = (back(.85) - .5) * .86 + .5;
        vec3 col = texture2D(bg, clamp(u, .002, .998)).rgb;
        col *= .92 + .3 * smoothstep(.9, .1, distance(vUv, vec2(.5, .62)));
        vec2 m = back(.3), q = m;
        float glow = 0.;
        if (style < .5) {                                   // flames that climb from the outline
          float n = fbm(vec2(m.x * 5., m.y * 3.2 - time * .55)), n2 = fbm(vec2(m.x * 11. + 4., m.y * 6. - time * 1.1));
          q += vec2((n - .5) * .13, -.05 - n * .1 - n2 * .035);
          float a1 = textureLod(mask, q, 2.5).r, a2 = textureLod(mask, q + vec2(0., -.05), 4.5).r;
          glow = a1 * .85 + a2 * .55 * n2; col += mix(outer, inner, smoothstep(.3, .95, a1 * n * 1.7)) * glow * power * (.75 + n2 * .7);
        } else if (style < 1.5) {                           // split signal copies
          float line = floor(m.y * 46.), j = (hash(vec2(line, floor(time * 9.))) - .5) * step(.86, hash(vec2(line * 3.1, floor(time * 5.)))) * .16;
          float l = textureLod(mask, m + vec2(.036 + j, 0.), 2.2).r, r = textureLod(mask, m - vec2(.036 - j, 0.), 2.2).r, h = textureLod(mask, m, 5.).r;
          float scan = .72 + .28 * sin(m.y * 420. - time * 6.);
          col += (inner * l + outer * r) * power * .95 * scan + mix(inner, outer, m.x) * h * .5 * power;
        } else col += mix(outer, inner, textureLod(mask, m, 3.).r) * textureLod(mask, m, 4.8).r * power * 1.2;
        for (int i = 0; i < 3; i++) {                       // motes at three depths
          float f = float(i); vec2 g = back(.15 + f * .25) * (9. + f * 5.) + vec2(sin(time * .3 + f) * .4, -time * (.35 + f * .12)); vec2 id = floor(g); float h = hash(id + f * 17.);
          col += mix(inner, outer, h) * smoothstep(.09 * h, 0., length(fract(g) - .5 - (vec2(hash(id + 3.), hash(id + 7.)) - .5) * .7)) * step(.62, h) * 1.6;
        }
        col *= .45 + .55 * smoothstep(0., .16, min(min(vUv.x, 1. - vUv.x), min(vUv.y, 1. - vUv.y)));  // inner shadow of the frame
        gl_FragColor = vec4(col + flash * inner, cardAlpha(vUv) * opacity);
      }`}),p=new at({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:f(!0),fragmentShader:`
      ${Qf} ${zm} ${Vn}
      uniform sampler2D map, mask; uniform float time, power, opacity, foil, flash; uniform vec3 inner, outer; uniform vec2 light;
      void main(){
        float a = texture2D(mask, vUv).r; if (a < .02) discard;
        float keep = 1. - frameArea(vUv) * step(vUv.y, .9); a = smoothstep(.12, .75, a) * keep;
        vec2 e = vec2(.012, .009);
        vec2 slope = vec2(textureLod(mask, vUv - vec2(e.x, 0.), 4.).r - textureLod(mask, vUv + vec2(e.x, 0.), 4.).r, textureLod(mask, vUv - vec2(0., e.y), 4.).r - textureLod(mask, vUv + vec2(0., e.y), 4.).r) * 3.2;
        vec3 n = normalize(vec3(slope, .75)), v = normalize(vView), l = normalize(vec3(light * 1.6, .8));
        vec3 col = texture2D(map, vUv).rgb;
        col *= .8 + .34 * max(dot(n, l), 0.);
        float rim = pow(1. - max(dot(n, v), 0.), 2.2);
        col += mix(outer, inner, smoothstep(-.4, .5, slope.y + slope.x * .4)) * rim * power * .85;
        float spec = pow(max(dot(reflect(-l, n), v), 0.), 18.) * dot(col, vec3(.33)); col += spec * .8;
        gl_FragColor = vec4(col + flash * .4, a * opacity);
      }`}),g=new at({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:f(!1),fragmentShader:`
      ${Qf} ${zm}
      uniform sampler2D map; uniform vec3 rarity; uniform float foil, opacity, time; uniform vec2 light;
      vec3 rainbow(float t){ return .5 + .5 * cos(6.283 * (t + vec3(0., .33, .67))); }
      void main(){
        vec3 v = normalize(vView); float ang = v.x * 1.3 + v.y * .9;
        vec3 col = texture2D(map, vUv).rgb * 1.15; float f = frameArea(vUv), lum = dot(col, vec3(.33));
        float band = vUv.x * .9 + vUv.y * .55 + ang * 1.6;
        col += rainbow(band * 1.6) * lum * foil * 1.5;
        float sheen = smoothstep(.12, 0., abs(fract(band * .5 + .15) - .5) - .02);
        float a = f, glass = sheen * .1 * foil + pow(max(0., 1. - abs(v.z)), 3.) * .5;   // light sweeping over the glass
        col = mix(mix(rarity, rainbow(band), .5), col, f); a = max(f, glass);
        gl_FragColor = vec4(col, a * cardAlpha(vUv) * opacity);
      }`}),m=new Ot(Za.w,Za.h),x=new Xe(m,d),y=new Xe(new Ot(Za.w,Za.h,60,80),p),w=new Xe(m,g);y.position.z=.015,w.position.z=.09,x.renderOrder=10,y.renderOrder=12,w.renderOrder=11;let v=new es,S=Za.w/2+.035,M=Za.h/2+.035,_=.1;v.moveTo(-S+_,-M).lineTo(S-_,-M).quadraticCurveTo(S,-M,S,-M+_).lineTo(S,M-_).quadraticCurveTo(S,M,S-_,M).lineTo(-S+_,M).quadraticCurveTo(-S,M,-S,M-_).lineTo(-S,-M+_).quadraticCurveTo(-S,-M,-S+_,-M);let b=new Xe(new Js(v,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),[new It({color:"#0a0709"}),new It({color:new Ie(t).multiplyScalar(1.7)})]);b.position.z=-.075;let T=new Gn(document.createElement("canvas"));T.colorSpace=Xt,i.push(T);let E=new Xe(m,new It({map:T,transparent:!0}));E.rotation.y=Math.PI,E.position.z=-.095,h.add(b,x,w,y,E);let F=0,U=0,D=0;return{group:c,tilt:h,hit:b,setBack($){let Q=T.image;Q.width=840,Q.height=1120,$(Q.getContext("2d"),Q.width,Q.height),T.dispose(),T.needsUpdate=!0},flip(){return F^=1,D=1,!!F},flash(){D=1.4},update($,Q,ne,J){u.time.value=J?1.5:$,u.light.value.lerp(ne,.08),D*=Math.exp(-Q*4),u.flash.value=D*.5;let te=1-Math.exp(-Q*7);U+=(F*Math.PI-U)*(1-Math.exp(-Q*6));let G=J?0:1;h.rotation.y+=(ne.x*.42+Math.sin($*.6)*.07*G-h.userData.y||0)*te,h.userData.y=h.rotation.y,h.rotation.x+=(-ne.y*.26+Math.sin($*.8)*.03*G-h.rotation.x)*te,c.rotation.y=(c.userData.base??0)+U,h.position.y=Math.sin($*.9)*.035*G}}}var Hm=(s,e,t)=>new V(s,e,t),Sv=2.05,jf=.29,In=(s,e,t,i,n=0,r=0,o=0)=>(n&&s.rotateX(n),r&&s.rotateY(r),o&&s.rotateZ(o),s.translate(e,t,i)),ed=s=>kr(s.map(e=>{let t=e.index?e.toNonIndexed():e;for(let i of Object.keys(t.attributes))i!=="position"&&i!=="normal"&&t.deleteAttribute(i);return t})),Vr=(s,e,t=24,i=8)=>new Cr(new $s(s.map(n=>Hm(...n))),t,e,i),td=(s,e,t=.04)=>{let i=new es(s.map(([n,r])=>new ae(n,r)));return new Js(i,{depth:e,bevelEnabled:!0,bevelSize:t,bevelThickness:t,bevelSegments:2}).translate(0,0,-e/2)};async function bv(s,e,t){let i=s.scene_3d.chibi,n=s.scene_3d,r=i.ride==="hover_bike",o=async ee=>{let K=e[ee]??e.laugh,[N,O]=await Promise.all([Ro(K.art),Ro(K.depth)]);return O.colorSpace=os,t.push(N,O),{art:N,depth:O}},a={},l=ee=>a[ee]??=o(ee),c=await l(i.idle[0]),h={key:{value:new Ie(n.key_light)},rim:{value:new Ie(i.rim)},fill:{value:new Ie(n.fill_light)},lightDir:{value:Hm(.45,.75,.6).normalize()},rimPower:{value:1},time:{value:0}},u=(ee,K={})=>new at({side:K.side??Cn,transparent:!!K.alpha,depthWrite:!K.alpha,defines:{...K.cloth?{CLOTH:1}:{},...K.planks?{PLANKS:1}:{},...K.panels?{PANELS:1}:{}},uniforms:{...h,color:{value:new Ie(ee)},second:{value:new Ie(K.second??ee)},emissive:{value:new Ie(K.emissive??"#000")},gloss:{value:K.gloss??.15},sway:{value:0},alpha:{value:K.alpha??1}},vertexShader:`varying vec3 vN, vV, vP; varying vec2 vUv; uniform float time, sway;
      void main(){ vec3 p = position; vP = p; vUv = uv;
        #ifdef CLOTH
        float b = sin(uv.x * 3.14) * sin(uv.y * 3.14); p.x += b * (.34 + sway * .3) + sin(time * 2.6 + uv.y * 5. + uv.x * 4.) * .035 * (1. - uv.y);
        #endif
        vec4 v = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -v.xyz; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec3 vN, vV, vP; varying vec2 vUv; uniform vec3 color, second, key, rim, fill, lightDir, emissive; uniform float gloss, rimPower, alpha, time; ${Vn}
      void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 v = normalize(vV), l = normalize((viewMatrix * vec4(lightDir, 0.)).xyz), base = color;
        #ifdef PLANKS
        float q = vUv.y * 9.; base *= .78 + .3 * hash(vec2(floor(q), floor(vUv.x * 5. + hash(vec2(floor(q), 3.)) * 3.))); base *= 1. - .55 * smoothstep(.1, .0, min(fract(q), 1. - fract(q))); base *= .85 + .3 * noise(vec2(vUv.x * 40., q * 4.)); base = mix(base, second, step(8., q));
        #endif
        #ifdef PANELS
        float s2 = vP.x * .8 + vP.y * 1.6; base = mix(base, second, step(.62, fract(s2 * .55 + .1))); base = mix(base, vec3(.02), smoothstep(.03, .0, abs(fract(s2 * .55 + .1) - .62)) * .9);
        #endif
        #ifdef CLOTH
        base = mix(base, second, step(.5, fract(vUv.x * 3. + .25)) * .75); base *= .8 + .3 * vUv.y;
        #endif
        float d = dot(n, l) * .5 + .5, s = smoothstep(.42, .47, d) * .62 + smoothstep(.72, .78, d) * .2; vec3 col = base * (fill * .7 + key * s);
        float r = pow(1. - max(dot(n, v), 0.), 2.4); col += rim * smoothstep(.3, .6, r) * rimPower * .55; col += key * smoothstep(1. - gloss * .35, 1.02 - gloss * .3, dot(reflect(-l, n), v)) * gloss; col += emissive;
        gl_FragColor = vec4(col, alpha); }`}),f=new at({side:ri,uniforms:{c:{value:new Ie(i.outline)}},vertexShader:"void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); v.xyz += normalize(normalMatrix * normal) * .016 * clamp(-v.z / 6., .6, 1.6); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.); }"}),d=new It({color:i.outline,side:wt}),p=(ee,K=2.2)=>new It({color:new Ie(ee).multiplyScalar(K)}),g=(ee,K,N,O=!0)=>{let z=new Xe(K,N);return ee.add(z),O&&z.add(new Xe(K,f)),z},m={...h,a:{value:c.art},b:{value:c.art},da:{value:c.depth},db:{value:c.depth},k:{value:1},turn:{value:new ae},tilt:{value:0},squash:{value:0},wind:{value:0},light:{value:Hm(.4,.6,.8).normalize()},edgeA:{value:new Ie(n.window_color)},edgeB:{value:new Ie(n.window_color_2)},hair:{value:new Ie("#1b1a1c")},shirt:{value:new Ie("#20243a")}},x=ee=>new at({transparent:!0,uniforms:m,side:ee?ri:Cn,vertexShader:`varying vec2 vUv; varying float vD; uniform sampler2D da, db; uniform float k, time, tilt, squash, wind; uniform vec2 turn;
      void main(){ vUv = uv; float e = smoothstep(.3, .7, k); vec2 q = mix(texture2D(da, uv).rg, texture2D(db, uv).rg, e); vD = q.r; vec3 p = position;
        p.z = ${ee?"-q.r * .24":"q.r * .27 + smoothstep(.4, .9, q.g) * (.12 + .02 * sin(time * 3.))"}; p.y += smoothstep(.4, .9, q.g) * sin(time * 2.4) * .012;
        p.y -= ${jf-.5}; float w = smoothstep(-.05, .07, p.y); vec3 h = p;            // bend the head around the neck
        float cx = cos(turn.y), sx = sin(turn.y), cy = cos(turn.x), sy = sin(turn.x), cz = cos(tilt), sz = sin(tilt);
        h = vec3(h.x * cz - h.y * sz, h.x * sz + h.y * cz, h.z); h = vec3(h.x, h.y * cx - h.z * sx, h.y * sx + h.z * cx); h = vec3(h.x * cy + h.z * sy, h.y, -h.x * sy + h.z * cy);
        h.x += (sin(time * 2.1 + h.y * 9.) * .006 - wind * .06) * smoothstep(.3, .7, h.y); p = mix(p, h, w); p.y += ${jf};
        p.y *= 1. - squash; p.xz *= 1. + squash * .6; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec2 vUv; varying float vD; uniform sampler2D a, b, da, db; uniform float k, time, rimPower; uniform vec3 light, rim, key, fill, edgeA, edgeB, hair, shirt; ${Vn}
      vec4 pick(vec2 q, out vec3 hot){ hot = vec3(0.);
        ${r?"float n = hash(vec2(floor(q.y * 22.), floor(time * 24.))); float on = step(.001, k) * step(k, .999); vec2 o = vec2((n - .5) * .16 * on, 0.); vec4 c = n < k ? texture2D(b, q + o) : texture2D(a, q + o); float r = n < k ? texture2D(b, q + o + .02 * on).a : texture2D(a, q + o + .02 * on).a; hot = edgeA * max(r - c.a, 0.) * on * 1.4; c.a = max(c.a, r * on); return c;":"float n = fbm(q * 7.) * .8 + q.y * .25, e = k * 1.3 - .15; vec4 c = n < e ? texture2D(b, q) : texture2D(a, q); hot = edgeA * smoothstep(.07, 0., abs(n - e)) * step(.001, k) * step(k, .999) * 2.4; return c;"} }
      void main(){ vec3 hot; vec4 c = pick(vUv, hot); if (c.a < .28) discard; vec2 e = vec2(.012, 0.);
        vec2 s = mix(vec2(texture2D(da, vUv - e).r - texture2D(da, vUv + e).r, texture2D(da, vUv - e.yx).r - texture2D(da, vUv + e.yx).r), vec2(texture2D(db, vUv - e).r - texture2D(db, vUv + e).r, texture2D(db, vUv - e.yx).r - texture2D(db, vUv + e.yx).r), step(.5, k));
        vec3 n = normalize(vec3(s * 3.2, 1.));
        ${ee?`vec3 col = mix(shirt, hair, smoothstep(${jf-.02}, ${jf+.03}, vUv.y)) * (.7 + .5 * vD); col = mix(col, c.rgb, smoothstep(.2, .05, vD)); n.xy *= -1.;`:"vec3 col = c.rgb;"}
        float d = dot(n, light); col *= mix(vec3(1.), key, .22) * (.84 + .26 * smoothstep(.3, .8, d)); col += col * fill * .12;
        col += rim * smoothstep(.45, 1., length(s) * 3.4) * smoothstep(-.6, .5, n.y - abs(n.x) * .2) * .5 * rimPower; col += pow(max(dot(n, normalize(light + vec3(0., 0., 1.))), 0.), 60.) * .16;
        gl_FragColor = vec4(col + hot, 1.); }`}),y=new mt,w=new mt,v=new mt,S=new mt,M=new mt,_=new Ot(1,1,80,80);y.add(w),w.add(v,S),S.add(M),M.scale.setScalar(Sv);for(let ee of[!0,!1]){let K=new Xe(_,x(ee));K.frustumCulled=!1,K.renderOrder=ee?4:6,M.add(K)}let b=new Xe(new un(.42,12,10).translate(0,.62,0),new It({visible:!1}));M.add(b);let T=new mt;T.rotation.y=-Math.PI/2,v.add(T);let E=new mt,F=new mt,U=new mt,D=new mt,$=[],Q=[];U.add(D),y.add(U),S.add(F);let ne,J;if(r){ne=.34;let ee=u(i.ride_color,{gloss:.7,panels:!0,second:i.ride_trim}),K=u("#17131f",{gloss:.6}),N=u("#6d7390",{gloss:.9});Q.push(ee),g(T,td([[-1.5,.62],[-.72,.36],[-.5,.28],[.32,.34],[.62,.66],[.98,.74],[1.28,.42],[1.42,.12],[1.02,.04],[.66,-.12],[-.5,-.16],[-.86,.12],[-1.22,.4]],.42,.07),ee),g(T,td([[-.62,-.1],[.62,-.06],[.42,-.34],[-.4,-.36]],.5,.05),K),g(T,td([[-1.12,.5],[-.62,.36],[.1,.34],[.12,.43],[-.6,.47],[-1.1,.62]],.36,.04),K);for(let C of[-.33,.33])g(T,td([[.5,.36],[1.1,.5],[1.2,.22],[.72,.06]],.07,.03).translate(0,0,C),u(i.ride_trim,{gloss:.8}));for(let C of[-1.02,1.12]){let X=new mt;X.position.set(C,-.12,0),T.add(X),$.push(X),g(X,new Xi(.47,.115,12,40),K),X.add(new Xe(new Xi(.345,.026,8,40),p(i.ride_glow,2.6)));for(let se of[-.12,.12])X.add(new Xe(new Xi(.47,.012,6,40).translate(0,0,se),p(i.ride_glow,1.6)));for(let se=0;se<6;se++)X.add(new Xe(In(new bt(.1,.05,.27),0,.565,0,0,0,0).rotateZ(se*Math.PI/3),K))}for(let C of[-.2,.2])g(T,Vr([[.86,.5,C],[1,.2,C*1.1],[1.12,-.12,C]],.045),N);for(let C of[-.2,.2])g(T,Vr([[-.45,.05,C],[-.75,0,C*1.1],[-1.02,-.12,C]],.05),N);g(T,Vr([[.52,.86,-.46],[.66,.92,-.2],[.68,.86,0],[.66,.92,.2],[.52,.86,.46]],.035),N);for(let C of[-.43,.43])g(T,In(new Zl(.055,.12,4,10),.53,.86,C,Math.PI/2),K);let O=u(i.ride_glow,{alpha:.3,gloss:1,side:wt,emissive:new Ie(i.ride_glow).multiplyScalar(.12)});g(T,new kt(.26,.36,.34,20,1,!0,Math.PI*.14,Math.PI*.72).rotateZ(.7).translate(.72,.84,0),O,!1).renderOrder=7,J=new Xe(In(new bt(.05,.09,.44),1.37,.36,0,0,0,.5),p("#fff6d8",3)),T.add(J),T.add(new Xe(In(new bt(.05,.06,.34),-1.5,.58,0,0,0,.3),p(n.rim_light,3)));for(let[C,X,se]of[[.12,.24,"#ff3355"],[.05,.27,i.ride_glow],[-.02,.25,"#ffd23f"]])for(let ue of[-1,1])g(T,Vr([[.6,C+.12,ue*X],[.2,C-.12,ue*(X+.06)],[-.3,C+.02,ue*(X+.05)],[-.74,C+.2,ue*X]],.017,20,6),u(se,{gloss:.8}),!1);E.position.set(.86,.35,.42),E.rotation.y=0;let z=new at({transparent:!0,depthWrite:!1,side:wt,blending:ws,uniforms:{time:h.time,go:m.wind,a:{value:new Ie(i.ride_glow)},b:{value:new Ie(n.rim_light)}},vertexShader:"varying vec2 v; uniform float time; void main(){ v = uv; vec3 p = position; p.y += sin(p.x * 3. + time * 7.) * .03 * (1. - uv.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec2 v; uniform float time, go; uniform vec3 a, b; ${Vn} void main(){ float e = smoothstep(.5, .1, abs(v.y - .5)); float s = noise(vec2(v.x * 9. + time * 9., v.y * 6.)); gl_FragColor = vec4(mix(b, a, step(.5, v.y)) * e * pow(v.x, 2.) * (.35 + s) * (.18 + go * 1.6), 1.); }`});for(let C of[-.13,.13]){let X=new Xe(new Ot(2.6,.2,20,1).translate(-2.7,.5,C),z);X.renderOrder=5,T.add(X)}}else{ne=.16;let ee=u(i.ride_color,{planks:!0,second:i.ride_trim,side:wt}),K=u(i.ride_trim,{gloss:.3}),N=u("#d9a548",{gloss:.9}),O=3,z=40,C=18,X=new Ot(1,1,z,C),se=X.attributes.position,ue=he=>.62*Math.sin(Math.PI*Math.min(1,he*.86+.13))**.75*(1-he**7),W=he=>.1+1.15*Math.abs(he-.45)**2.3*(he>.45?2.2:1.6);for(let he=0;he<se.count;he++){let Ze=se.getX(he)+.5,Ne=se.getY(he)*2,Be=ue(Ze);se.setXYZ(he,(Ze-.5)*O+(1-Math.abs(Ne))*(Ze>.8?-.18:0),W(Ze)-.62*(1-Math.abs(Ne)**2.4)*Math.sin(Math.PI*Math.min(1,Ze*.9+.08))**.5,Math.sign(Ne)*Be*Math.abs(Ne)**.62),X.attributes.uv.setXY(he,Ze,Math.abs(Ne))}X.computeVertexNormals(),g(T,X,ee,!1);let Z=X.clone(),_e=new Xe(Z,f);T.add(_e);for(let he of[-1,1])g(T,Vr(Array.from({length:13},(Ze,Ne)=>{let Be=Ne/12;return[(Be-.5)*O,W(Be)+.02,he*ue(Be)]}),.045,40),K);let q=new es(Array.from({length:25},(he,Ze)=>{let Ne=Ze/24;return new ae((Ne-.5)*O*.92,ue(Ne)*.93)}).concat(Array.from({length:25},(he,Ze)=>{let Ne=1-Ze/24;return new ae((Ne-.5)*O*.92,-ue(Ne)*.93)})));g(T,new sc(q).rotateX(-Math.PI/2).translate(0,0,0),u("#2c1c14",{side:wt}),!1),g(T,Vr([[1.44,1,0],[1.62,1.32,0],[1.6,1.62,0],[1.38,1.72,0],[1.24,1.56,0],[1.36,1.44,0]],.07,40),K),g(T,Vr([[-1.42,.55,0],[-1.62,.82,0],[-1.6,1.05,0],[-1.46,1.08,0]],.06,24),K),g(T,ed([In(new kt(.035,.055,2.9,8),-.62,1.45,0),In(new kt(.03,.03,1.9,8),-.6,2.62,0,Math.PI/2)]),K),g(T,In(new Ks(.1),-.62,2.98,0),N);let Ye=u("#888",{cloth:!0,side:wt});Q.push(Ye),g(T,new Ot(1.75,1.85,16,16).rotateY(Math.PI/2).translate(-.57,1.68,0),Ye,!1);for(let he of[-.86,.86])g(T,Vr([[-.6,2.6,he],[-.9,1.5,he*.8],[-1.2,.4,he*.45]],.012,12,5),K,!1);J=new Xe(new un(.09,12,10).translate(1.18,1.1,0),p(n.window_color,2.8)),T.add(J),g(T,ed([In(new kt(.02,.13,.1,6),1.18,1.26,0),In(new kt(.11,.08,.06,6),1.18,.98,0),In(new kt(.008,.008,.32,4),1.18,1.44,0),...[0,1,2,3].map(he=>In(new kt(.009,.009,.24,4),1.18+Math.cos(he*1.57)*.1,1.12,Math.sin(he*1.57)*.1))]),N,!1);for(let he of[-.75,0,.75])for(let Ze of[-1,1]){let Ne=new Xe(In(new Ks(.1).scale(.8,1.2,.5),he,-.18,Ze*(.5-Math.abs(he)*.12)),p(i.ride_glow,1.8));T.add(Ne)}let Qe=[],qe=[];for(let he=0;he<26;he++){let Ze=.12+he/26*.74,Ne=he%2?1:-1,Be=(Ze-.5)*O,I=W(Ze),A=Ne*(ue(Ze)+.03);for(let ie=0;ie<3;ie++)Qe.push(In(new un(.055,6,5).scale(1,.5,.7),Be+ie*.05,I-ie*.09-he%5*.02,A,.4*ie,he,ie));if(he%3!==1)for(let ie=0;ie<5;ie++)qe.push(new un(.032,6,5).translate(Math.cos(ie*1.256)*.045,Math.sin(ie*1.256)*.045,0).translate(Be,I+.05,A+Ne*.04))}g(T,ed(Qe),u("#3f8a4c")),g(T,ed(qe),u("#fff0e2",{emissive:"#2a1c18"}),!1),E.position.set(-.13,1.72,0),E.rotation.y=Math.PI/2}T.add(E),S.position.y=ne;let te=(ee,K,N,O)=>{for(let ue of[...ee.children])ee.remove(ue),ue.traverse(W=>W.geometry?.dispose()),ue.material.dispose();if(!K)return;let z=new Ie(s.palette.rarity_colors[K.rarity]),C=Co(K.svg_icon,5),X=new Xe(C,u(z.clone().multiplyScalar(.8),{gloss:.6,emissive:z.multiplyScalar(O)}));X.add(new Xe(C,f));let se=Vf(K.svg_icon,5);return se&&X.add(new Xe(se,d)),X.scale.setScalar(N),ee.add(X),X},G=i.idle[0],L=G,pe=1,we=null,Ve=0,le=6,Me=0,Le=1,Ue=!0,P=0,k={x:0,y:0},B=async ee=>{L=ee;let K=await l(ee);L!==ee||G===ee||(G=ee,m.a.value=m.b.value,m.da.value=m.db.value,m.b.value=K.art,m.db.value=K.depth,pe=0,P=.1)},Y={root:y,shared:h,hit:y,warm(ee){let K=0,N=Object.keys(e),O=async()=>{if(K>=N.length||Y.dead)return;let z=await l(N[K++]);Y.dead||(ee.initTexture(z.art),ee.initTexture(z.depth),setTimeout(O,120))};O()},setMood(ee){Ue=ee==="idle",le=(Y.t??0)+3.5,B(Ue?i.idle[Me%i.idle.length]:ee)},get mood(){return G},act(ee,K=1.6,N){we={name:ee,t:0,seconds:K,then:N}},wear(ee,K,N){if(ee==="weapon"){let O=te(F,K,1.15,.1);O.rotation.z=.35}if(ee==="pet"&&te(D,K,.6,.25),ee==="crest"){let O=te(E,K,r?.32:.75,.15);O.scale.z*=.4}if(ee==="cloak"){let O=n.cloak_colors[N];for(let z of Q)z.uniforms.color.value.set(O.main),z.uniforms.second.value.set(O.second),z.uniforms.emissive.value.set(O.glow).multiplyScalar(.06)}},update(ee,K,N,O,z,C){let X=z?0:1,se=Math.sin;Y.t=ee,h.time.value=z?0:ee,pe=Math.min(1,pe+K*(z?99:2.6)),m.k.value=pe,Ve=dn(Ve,O,6,K),m.wind.value=Ve,Ue&&!z&&!we&&ee>le&&(le=ee+4.5,Me++,B(i.idle[Me%i.idle.length]));let ue=se(ee*1.7)*.05*X,W=0,Z=se(ee*1.1)*.03*X,_e=se(ee*1.3)*.03*X,q=-Ve*.1;if(P*=Math.exp(-K*7),we){we.t+=K;let Be=Math.min(1,we.t/we.seconds),I=se(Be*Math.PI);if(we.name==="wave"&&(_e+=se(ee*9)*.14*I,ue+=I*.12),we.name==="cheer"&&(ue+=Math.abs(se(Be*Math.PI*3))*.42,_e+=se(ee*12)*.08*I,P=Math.max(P,.08*(1-Math.abs(se(Be*Math.PI*3))))),we.name==="spin"&&(W=Be*Be*(3-2*Be)*Math.PI*2,ue+=I*.35,Z+=I*.3),we.name==="poke"&&(P=Math.max(P,se(Be*24)*.1*(1-Be)),_e+=se(Be*25)*.2*(1-Be)),Be>=1){let A=we.then;we=null,A&&Y.setMood(A)}}w.position.y=(r?.62:.72)+ue,v.rotation.set(q,W,Z),J.scale.setScalar(1+se(ee*3.1)*.04*X),k.x=dn(k.x,N.x,6,K),k.y=dn(k.y,N.y,6,K);let Ye=se(C),Qe=Ye>.18?-1:Ye<-.18?1:Le;Le=Qe,M.scale.x=dn(M.scale.x,Sv*Qe,10,K),Math.abs(M.scale.x)<.05&&(M.scale.x=.05*Qe),S.rotation.y=Ye*.32+k.x*.22-C,m.turn.value.set(k.x*.42*Qe,-k.y*.3),m.tilt.value=_e*Qe,m.squash.value=P,S.position.y=ne+se(ee*1.7+.6)*.012*X+0,S.rotation.z=-Z*.5;let qe=!r;F.position.set(qe?1.02:.62,(qe?1.3:.95)+se(ee*1.4)*.03*X,qe?.3:-.34),F.rotation.set(0,se(ee*.9)*.2*X,(qe?-.55:-.15)+se(ee*1.2)*.05*X);for(let Be of $)Be.rotation.z-=K*(1.2+Ve*14)*X;let he=-C,Ze=-1.12+se(ee*.7)*.08*X,Ne=.95;U.position.set(Ze*Math.cos(he)+Ne*se(he),2.72+se(ee*1.9)*.09*X,-Ze*se(he)+Ne*Math.cos(he)),D.rotation.set(0,se(ee*1.2)*.5*X-C,se(ee*2.6)*.08*X);for(let Be of Q)Be.uniforms.sway.value=Ve},dispose(){Y.dead=!0,sr(y),f.dispose(),d.dispose()}};return Y}var fA={hero:{pos:[0,1.75,8.2],look:[0,2.05,0],fov:42,chibi:[.42,1.5,-.95,.74]},gear:{pos:[0,1.6,7.4],look:[-.12,1.5,0],fov:39,chibi:[0,.9,-.8]},stats:{pos:[-18,2.5,13.5],look:[-18,1.75,0],fov:42,chibi:[-23.3,1.2,.9]},road_a:{pos:[-9,1.7,10.5],look:[-9,3.15,0],fov:44,chibi:[-9,1.4,1.35]},road_b:{pos:[9.5,1.7,10.5],look:[9.5,3.15,0],fov:44,chibi:[9.5,1.4,1.35]},medals:{pos:[15.4,2,7.4],look:[15.4,2,0],fov:40,chibi:[6,-1,1]},boss:{pos:[27.1,2.2,10.8],look:[27.1,3.55,0],fov:46,chibi:[25.5,3.1,1,.62]},events:{pos:[27.1,5.6,8.5],look:[27.1,6.6,-4],fov:46,chibi:[25.5,3.1,1,.62]},vault:{pos:[0,8.2,14],look:[0,9,-40],fov:40,chibi:[0,.9,0]},end:{pos:[0,1.15,6.4],look:[0,.9,-6],fov:56,chibi:[-4.6,-1.4,.8]}},dA={hero:{pos:[0,1.9,10.6],look:[0,1.15,0],fov:42,chibi:[-.82,1.1,.35,.5,1.6]},gear:{pos:[0,1.3,8.8],look:[0,.8,0],fov:44,chibi:[0,.9,-.6]},stats:{pos:[-16.3,3,21],look:[-16.3,1.2,0],fov:42,chibi:[-19.2,3,.7]},medals:{pos:[12.6,2,10],look:[12.6,.1,0],fov:42,chibi:[11.6,2.2,.6]},boss:{pos:[27.1,2.2,17],look:[27.1,1.4,0],fov:46,chibi:[25.2,4.2,1]}},id=class{constructor(e,{calm:t=!1,onSlow:i}={}){this.canvas=e,this.calm=t,this.onSlow=i,this.pointer=new ae,this.dead=!1,this.textures=[],this.frames=[],this.renderer=new Or({canvas:e,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=To,this.renderer.info.autoReset=!1,this.renderer.setClearColor(0,0),this.camera=new di(42,1,.1,500),this.shot={a:"hero",b:"hero",k:0},this.now=null,this.time=0,this.scale=1,this.good=0,this.drag=0,this.dragTo=0,this.pmrem=new ka(this.renderer),this.env=this.pmrem.fromScene(new Kf,.04).texture}async load(e,t){this.unload();let i=this.token={},n=e.scene_3d,r=this.textures=[],o=this.scene=new Qn;o.environment=this.env,o.environmentIntensity=.75,this.theme=e,this.data=t,this.renderer.toneMappingExposure=n.exposure;let a=this.u={time:{value:0},tint:{value:new Ie(t.zones[0])},fogc:{value:new Ie(n.fog_color)},density:{value:n.fog_density}};o.add(new yo(n.fill_light,n.ground_color,1.4));let l=new Nr(n.key_light,2.2);l.position.set(4,6,6),o.add(l);let c=new Nr(n.rim_light,2.6);if(c.position.set(-4,3,-6),o.add(c),this.chibi=await bv(e,t.chibi,r),this.token===i){o.add(this.chibi.root),this.chibi.root.position.set(.2,0,1.2),this.shadow=new Xe(new Ot(3.6,2.4).rotateX(-Math.PI/2),new at({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., 0., .6 * smoothstep(.5, .1, distance(v, vec2(.5)))); }"})),o.add(this.shadow),this.towers=pv(e,a,t.stats),this.towers.group.position.set(-16.3,0,0),o.add(this.towers.group),this.boss=Wf(e,a,t.gates),this.boss.group.position.set(27.1,2.65,-.9),this.boss.group.scale.setScalar(.9),o.add(this.boss.group),this.coin=new mt,this.coin.position.set(12.75,1.95,.6),this.coin.scale.setScalar(.92),o.add(this.coin);for(let[h,u]of Object.entries(t.wear))this.chibi.wear(h,u.item,u.index);await this.setCard(t.art,t.cardRarity),this.token===i&&(this.weather(e,a),this.showMedal(t.medal),this.clear(o),this.compose(e),this.resize(),this.place(!0),this.since=void 0,this.ready=!0,this.chibi.warm(this.renderer))}}async setCard(e,t){let i=this.token,n=await Mv(this.theme,e,this.theme.palette.rarity_colors[t],this.textures);this.token===i&&(this.card&&(this.scene.remove(this.card.group),sr(this.card.group)),this.card=n,this.scene.add(n.group),n.setBack(this.data.drawBack),n.flash(),this.clear(n.group),this.layoutCard())}layoutCard(){if(!this.card)return;let e=this.card.group;this.phone?(e.position.set(.48,2.6,0),e.scale.setScalar(.8)):(e.position.set(Math.min(2.75,1.75*this.camera.aspect*.86),1.98,1.1),e.scale.setScalar(1.2)),e.userData.base=this.phone?0:-.16}clear(e){e.traverse(t=>{for(let i of[t.material].flat())i?.blending===ws&&Object.assign(i,{blending:er,blendEquation:tr,blendSrc:i.premultipliedAlpha?nn:fc,blendDst:nn,blendSrcAlpha:wo,blendDstAlpha:nn,needsUpdate:!0})})}weather(e,t){let i=e.canvas_ambient_fx,n=i.particle_type==="rain",r=Math.round(i.density*(n?11:5)),o=new Float32Array(r*3*(n?2:1)),a=new Float32Array(r*(n?2:1)),l=new Float32Array(r*(n?2:1));for(let u=0;u<r;u++){let f=[Math.random(),Math.random(),Math.random()],d=Math.random();for(let p=0;p<(n?2:1);p++){let g=n?u*2+p:u;o.set(f,g*3),a[g]=d,l[g]=p}}let c=new Mt;c.setAttribute("position",new Jt(o,3)),c.setAttribute("seed",new Jt(a,1)),c.setAttribute("end",new Jt(l,1));let h=new at({transparent:!0,depthWrite:!1,blending:ws,uniforms:{time:t.time,cam:{value:new V},a:{value:new Ie(i.particle_color)},b:{value:new Ie(i.secondary_color)},size:{value:i.size_max_px},dpr:{value:1},speed:{value:i.speed},drift:{value:i.drift_x},opacity:{value:i.opacity}},vertexShader:`attribute float seed, end; uniform float time, size, dpr, speed, drift; uniform vec3 cam; varying float v; varying float s; void main(){ s = seed; vec3 box = vec3(20., 13., 15.); vec3 p = position * box; ${n?"float fall = time * (17. + seed * 9.) * speed; p.y -= fall; p.x -= fall * .24 * sign(drift);":i.particle_type==="embers"?"p.y += time * (.35 + seed * .8) * speed; p.x += sin(time * (.5 + seed) + seed * 40.) * .7 + time * drift * .3; p.z += cos(time * .4 + seed * 20.) * .5;":"p.y -= time * (.25 + seed * .4) * speed; p.x += sin(time * .5 + seed * 30.) * .5 + time * drift * .3;"}
          vec3 o = cam - vec3(10., 5., 14.); p = mod(p - o, box) + o; ${n?"p.y += end * (.3 + seed * .5); p.x += end * .24 * (.3 + seed * .5) * sign(drift);":""} vec4 q = viewMatrix * vec4(p, 1.); v = smoothstep(.4, 2.5, -q.z) * smoothstep(17., 9., -q.z) * (.35 + .65 * seed) ${n?"* (1. - end * .8)":"* (.6 + .4 * sin(time * (2. + seed * 5.) + seed * 60.))"} * step(.02, p.y); gl_Position = projectionMatrix * q; gl_PointSize = size * (1. + seed) * dpr * 9. / -q.z; }`,fragmentShader:`uniform vec3 a, b; uniform float opacity; varying float v, s; void main(){ float k = ${n?"1.":"exp(-pow(length(gl_PointCoord - .5) * 4.4, 2.))"}; vec3 c = mix(a, b, step(.68, s)); gl_FragColor = vec4(c * k * v * opacity * ${n?"1.":"2.2"}, 1.); }`});this.rain=n?new Rr(c,h):new qs(c,h),this.rain.frustumCulled=!1,this.rain.renderOrder=20,this.scene.add(this.rain)}showMedal(e){if(!this.coin||!e)return;for(let a of[...this.coin.children])this.coin.remove(a),sr(a);let t=e.earned?this.theme.palette.rarity_colors[e.rarity]:"#5b5866",i=this.theme.scene_3d.world==="neon_city",n=i?6:48,r=(a,l,c=0)=>new ts({color:a,metalness:.92,roughness:l,emissive:a,emissiveIntensity:c,flatShading:i}),o=new Xe(new kt(1.2,1.2,.16,n).rotateX(Math.PI/2).rotateZ(i?Math.PI/6:0),r(new Ie(t).multiplyScalar(.34),.42));this.coin.add(o);for(let a of[-.09,.09])this.coin.add(new Xe(new Xi(1.18,.075,10,n).translate(0,0,a),r(t,.2,e.earned?.22:0))),this.coin.add(new Xe(new Xi(.98,.022,6,n).translate(0,0,a),r(t,.25,e.earned?.5:0)));for(let a of[0,Math.PI]){let l=new Xe(Co(e.svg_icon,5),r(t,.2,e.earned?.3:.04)),c=Vf(e.svg_icon,5);c&&l.add(new Xe(c,new It({color:"#0c0709",side:wt}))),l.scale.setScalar(1.45),l.rotation.y=a,l.position.z=a?-.13:.13,this.coin.add(l)}this.coin.userData.spin=9}compose(e){this.composer?.dispose();let t=e.scene_3d,i=new ai(4,4,{type:Si,samples:2});this.composer=new Zf(this.renderer,i),this.composer.addPass(new Jf(this.scene,this.camera)),this.bloom=new qa(new ae(4,4),t.bloom,.55,.92),Object.assign(this.bloom.blendMaterial,{blending:er,blendSrc:nn,blendDst:nn,blendSrcAlpha:wo,blendDstAlpha:nn}),this.composer.addPass(this.bloom),this.composer.addPass(new $f),this.grade=new Xa({uniforms:{tDiffuse:{value:null},time:{value:0},split:{value:t.lens_split},sat:{value:t.saturation},dim:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float time, split, dim, sat; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } void main(){ vec2 d = v - .5; float r = dot(d, d); vec2 o = d * r * split; vec3 c = vec3(texture2D(tDiffuse, v + o).r, texture2D(tDiffuse, v).g, texture2D(tDiffuse, v - o).b); c = max(vec3(0.), mix(vec3(dot(c, vec3(.3, .59, .11))), c, sat)); c *= 1. - r * .7; c *= 1. - dim; c += (h(v * 900. + fract(time)) - .5) * .014 * texture2D(tDiffuse, v).a; gl_FragColor = vec4(c, texture2D(tDiffuse, v).a); }"}),this.composer.addPass(this.grade)}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,1.5,Math.sqrt(23e5/(e*t)))*this.scale;this.phone=e<820,this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.composer&&(this.composer.setPixelRatio(i),this.composer.setSize(e,t),this.bloom.setSize(e*i/3,t*i/3)),this.rain&&(this.rain.material.uniforms.dpr.value=i),this.layoutCard(),this.now=null}goto(e,t,i){this.shot={a:e,b:t,k:i}}shotNear(e){return this.shot.a===e&&this.shot.k<.98||this.shot.b===e&&this.shot.k>.02}place(e,t=0){let i=d=>{let p=this.phone&&dA[d]||fA[d];return{...p,chibi:[...p.chibi,...[1,0].slice(p.chibi.length-3)]}},n=i(this.shot.a),r=i(this.shot.b),o=this.shot.k,a=o*o*(3-2*o),l=(d,p)=>d.map((g,m)=>g+(p[m]-g)*a),c=Math.max(0,1.5-this.camera.aspect)*(this.phone?0:3.4),h={pos:l(n.pos,r.pos),look:l(n.look,r.look),fov:n.fov+(r.fov-n.fov)*a,chibi:l(n.chibi,r.chibi)};if(h.pos[2]+=c,!this.now||e||this.calm)this.now=structuredClone(h);else{let d=1-Math.exp(-t*6.5);for(let p of["pos","look","chibi"])this.now[p]=this.now[p].map((g,m)=>g+(h[p][m]-g)*d);this.now.fov+=(h.fov-this.now.fov)*d}let u=this.now,f=this.calm?{x:0,y:0}:this.pointer;this.camera.position.set(u.pos[0]+f.x*.32,u.pos[1]+f.y*.14,u.pos[2]),this.camera.lookAt(u.look[0]+f.x*.08,u.look[1],u.look[2]),this.camera.fov!==u.fov&&(this.camera.fov=u.fov),this.camera.updateProjectionMatrix()}start(){this.renderer.setAnimationLoop(e=>this.frame(e))}stop(){this.renderer.setAnimationLoop(null)}frame(e){if(!this.ready||document.hidden){this.last=e;return}let t=(e-(this.last??e))/1e3,i=Math.min(.05,t);this.last=e,this.calm||(this.time+=i);let n=this.time,r=this.pointer,o=this.now?.chibi[0]??0,a=this.now?.chibi[1]??0;this.place(!1,i);let[l,c,h,u,f]=this.now.chibi,d=(l-o)/Math.max(i,.004),p=(c-a)/Math.max(i,.004),g=Math.hypot(d,p),m=0,x=this.chibi.root;x.scale.setScalar(u),x.position.set(l,dn(x.position.y,m+f,10,i),c),this.dragTo*=this.shotNear("gear")?1:.9,this.drag=dn(this.drag,this.dragTo,8,i);let w=(g>.6?Math.atan2(d,p):h)+this.drag-x.rotation.y;g>.6&&(w=Math.atan2(Math.sin(w),Math.cos(w))),x.rotation.y+=w*(1-Math.exp(-i*8)),this.shadow.position.set(l,x.position.y+.015,c);let v=this.calm?0:Math.min(1,g/2.2);this.chibi.shared.rimPower.value=this.shotNear("end")?1.7:1,this.chibi.update(n,i,r,v,this.calm,x.rotation.y);let S=this.shotNear("hero");if(this.card.group.visible=S,S){let _=this.shot.a==="hero"?this.shot.k:0;this.card.group.position.y=(this.phone?2.6:1.98)+_*_*4.5,this.card.update(n,i,r,this.calm)}if(this.towers.group.visible=this.shotNear("stats"),this.towers.update(this.shot.b==="stats"&&this.shot.k>.5||this.shot.a==="stats"&&this.shot.k<.7,this.calm?9:i),this.coin.visible=!this.flatMedal&&this.shotNear("medals"),this.coin.visible){let _=this.coin.userData;_.spin=(_.spin??0)*Math.exp(-i*1.7),_.r=(_.r??0)+_.spin*i;let b=Math.round(_.r/(Math.PI*2))*Math.PI*2;_.spin<1&&(_.r=dn(_.r,b,3,i)),this.coin.rotation.set(-r.y*.3,_.r+r.x*.6+Math.sin(n*.7)*.15,0),this.coin.position.y=1.95+Math.sin(n)*.05}this.boss.group.visible=this.shotNear("boss")||this.shotNear("events"),this.boss.group.visible&&this.boss.update(n,i,r,this.calm),this.u.time.value=n,this.u.tint.value.lerp(this.tint??=new Ie(this.data.zones[0]),1-Math.exp(-i*2.5)),this.rain.material.uniforms.cam.value.copy(this.camera.position),this.grade.uniforms.time.value=n;let M=this.dim??0;this.grade.uniforms.dim.value=dn(this.grade.uniforms.dim.value,M,5,i),this.renderer.info.reset(),this.composer.render(),this.onFrame?.(n,i),this.watch(t,e)}watch(e,t){if(e>.25||(this.since??=t,t-this.since<2500))return;let i=this.frames;if(i.push(e),i.length<75)return;let n=i.length/i.reduce((a,l)=>a+l,0);this.fps=n,i.length=0;let r=this.fails??={},o=a=>{this.scale=Math.round(a*100)/100,this.resize(),i.length=0};if(n<54)this.good=0,r[this.scale]=(r[this.scale]??0)+1,this.scale>.6&&o(Math.max(.6,this.scale-.1));else if(n>58&&this.scale<1&&++this.good>=3){this.good=0;let a=Math.min(1,Math.round((this.scale+.1)*100)/100);(r[a]??0)<2&&o(a)}this.slow=n<45?(this.slow??0)+75/n:0,this.slow>3&&this.scale<=.6&&(this.slow=-1e9,this.onSlow?.(Math.round(n)))}setTint(e){(this.tint??=new Ie).set(e)}project(e,t){let i=e.clone().project(this.camera);return t.x=(i.x*.5+.5)*innerWidth,t.y=(-i.y*.5+.5)*innerHeight,t}pick(e,t){let i=this.ray??=new bo;i.setFromCamera(new ae(e/innerWidth*2-1,-(t/innerHeight)*2+1),this.camera);let n=r=>r?.visible!==!1&&i.intersectObject(r,!0).length>0;return this.card?.group.visible&&n(this.card.hit)?"card":n(this.chibi.root)?"chibi":this.boss.group.visible&&n(this.boss.group)?"boss":this.coin.visible&&n(this.coin)?"coin":null}unload(){if(this.ready=!1,this.tint=null,this.token=null,this.scene){this.chibi?.dispose(),sr(this.scene);for(let e of this.textures)e.dispose();for(let e of this.composer?.passes??[])e.dispose?.();this.composer?.dispose()}this.card=this.scene=this.composer=this.rain=null}dispose(){this.stop(),this.unload(),this.env.dispose(),this.pmrem.dispose(),this.renderer.dispose()}};ih.registerPlugin(dt);return Cv(pA);})();
/*! For license information please see studio3d.js.LEGAL.txt */
