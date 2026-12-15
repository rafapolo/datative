var yl=Object.create;var{getPrototypeOf:xl,defineProperty:ci,getOwnPropertyNames:_l}=Object;var hi=Object.prototype.hasOwnProperty;function Tl(e){return this[e]}var Sl,El,Ia=(e,a,t)=>{var n=e!=null&&typeof e==="object";if(n){var r=a?Sl??=new WeakMap:El??=new WeakMap,i=r.get(e);if(i)return i}t=e!=null?yl(xl(e)):{};let o=a||!e||!e.__esModule||!hi.call(e,"default")?ci(t,"default",{value:e,enumerable:!0}):t;if(e&&typeof e==="object"||typeof e==="function"){for(let s of _l(e))if(!hi.call(o,s))ci(o,s,{get:Tl.bind(e,s),enumerable:!0})}if(n)r.set(e,o);return o};var Lt=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var ea=Lt(function(jg,ao){ao.exports=function(a){return a!==null&&typeof a==="object"&&typeof a.addUndirectedEdgeWithKey==="function"&&typeof a.dropNode==="function"&&typeof a.multi==="boolean"}});var Ts=Lt(function(vf){function gf(e){if(typeof e!=="number"||isNaN(e))return 1;return e}function pf(e,a){var t={},n=function(o){if(typeof o>"u")return a;return o};if(typeof a==="function")n=a;var r=function(o){return n(o[e])},i=function(){return n(void 0)};if(typeof e==="string")t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return r(s)};else if(typeof e==="function")t.fromAttributes=function(){throw Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return n(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return n(e(o,s))};else t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i;return t}function _s(e,a){var t={},n=function(o){if(typeof o>"u")return a;return o};if(typeof a==="function")n=a;var r=function(o){return n(o[e])},i=function(){return n(void 0)};if(typeof e==="string")t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return r(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry;else if(typeof e==="function")t.fromAttributes=function(){throw Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return n(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,d,c,u,f){return n(e(o,s,l,d,c,u,f))},t.fromPartialEntry=function(o,s,l,d){return n(e(o,s,l,d))},t.fromMinimalEntry=function(o,s){return n(e(o,s))};else t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i,t.fromMinimalEntry=i;return t}vf.createNodeValueGetter=pf;vf.createEdgeValueGetter=_s;vf.createEdgeWeightGetter=function(e){return _s(e,gf)}});var As=Lt(function(Hp,Rs){var fe=0,le=1,ee=2,te=3,Qe=4,Je=5,ne=6,Ss=7,Sa=8,Es=9,xf=0,_f=1,Tf=2,ve=0,ze=1,xe=2,wt=3,ut=4,de=5,_e=6,Ve=7,je=8,ws=3,Be=10,Sf=3,ye=9,zr=10;Rs.exports=function(a,t,n){var r,i,o,s,l,d,c,u,f,h,g=t.length,p=n.length,m=a.adjustSizes,v=a.barnesHutTheta*a.barnesHutTheta,b,x,_,y,T,D,R,E=[];for(o=0;o<g;o+=Be)t[o+Qe]=t[o+ee],t[o+Je]=t[o+te],t[o+ee]=0,t[o+te]=0;if(a.outboundAttractionDistribution){b=0;for(o=0;o<g;o+=Be)b+=t[o+ne];b/=g/Be}if(a.barnesHutOptimize){var P=1/0,S=-1/0,A=1/0,C=-1/0,w,k,I;for(o=0;o<g;o+=Be)P=Math.min(P,t[o+fe]),S=Math.max(S,t[o+fe]),A=Math.min(A,t[o+le]),C=Math.max(C,t[o+le]);var F=S-P,M=C-A;if(F>M)A-=(F-M)/2,C=A+F;else P-=(M-F)/2,S=P+M;E[0+ve]=-1,E[0+ze]=(P+S)/2,E[0+xe]=(A+C)/2,E[0+wt]=Math.max(S-P,C-A),E[0+ut]=-1,E[0+de]=-1,E[0+_e]=0,E[0+Ve]=0,E[0+je]=0,r=1;for(o=0;o<g;o+=Be){i=0,I=ws;while(!0)if(E[i+de]>=0){if(t[o+fe]<E[i+ze])if(t[o+le]<E[i+xe])w=E[i+de];else w=E[i+de]+ye;else if(t[o+le]<E[i+xe])w=E[i+de]+ye*2;else w=E[i+de]+ye*3;E[i+Ve]=(E[i+Ve]*E[i+_e]+t[o+fe]*t[o+ne])/(E[i+_e]+t[o+ne]),E[i+je]=(E[i+je]*E[i+_e]+t[o+le]*t[o+ne])/(E[i+_e]+t[o+ne]),E[i+_e]+=t[o+ne],i=w;continue}else if(E[i+ve]<0){E[i+ve]=o;break}else{if(E[i+de]=r*ye,u=E[i+wt]/2,f=E[i+de],E[f+ve]=-1,E[f+ze]=E[i+ze]-u,E[f+xe]=E[i+xe]-u,E[f+wt]=u,E[f+ut]=f+ye,E[f+de]=-1,E[f+_e]=0,E[f+Ve]=0,E[f+je]=0,f+=ye,E[f+ve]=-1,E[f+ze]=E[i+ze]-u,E[f+xe]=E[i+xe]+u,E[f+wt]=u,E[f+ut]=f+ye,E[f+de]=-1,E[f+_e]=0,E[f+Ve]=0,E[f+je]=0,f+=ye,E[f+ve]=-1,E[f+ze]=E[i+ze]+u,E[f+xe]=E[i+xe]-u,E[f+wt]=u,E[f+ut]=f+ye,E[f+de]=-1,E[f+_e]=0,E[f+Ve]=0,E[f+je]=0,f+=ye,E[f+ve]=-1,E[f+ze]=E[i+ze]+u,E[f+xe]=E[i+xe]+u,E[f+wt]=u,E[f+ut]=E[i+ut],E[f+de]=-1,E[f+_e]=0,E[f+Ve]=0,E[f+je]=0,r+=4,t[E[i+ve]+fe]<E[i+ze])if(t[E[i+ve]+le]<E[i+xe])w=E[i+de];else w=E[i+de]+ye;else if(t[E[i+ve]+le]<E[i+xe])w=E[i+de]+ye*2;else w=E[i+de]+ye*3;if(E[i+_e]=t[E[i+ve]+ne],E[i+Ve]=t[E[i+ve]+fe],E[i+je]=t[E[i+ve]+le],E[w+ve]=E[i+ve],E[i+ve]=-1,t[o+fe]<E[i+ze])if(t[o+le]<E[i+xe])k=E[i+de];else k=E[i+de]+ye;else if(t[o+le]<E[i+xe])k=E[i+de]+ye*2;else k=E[i+de]+ye*3;if(w===k)if(I--){i=w;continue}else{I=ws;break}E[k+ve]=o;break}}}if(a.barnesHutOptimize){x=a.scalingRatio;for(o=0;o<g;o+=Be){i=0;while(!0)if(E[i+de]>=0)if(D=Math.pow(t[o+fe]-E[i+Ve],2)+Math.pow(t[o+le]-E[i+je],2),h=E[i+wt],4*h*h/D<v){if(_=t[o+fe]-E[i+Ve],y=t[o+le]-E[i+je],m===!0){if(D>0)R=x*t[o+ne]*E[i+_e]/D,t[o+ee]+=_*R,t[o+te]+=y*R;else if(D<0)R=-x*t[o+ne]*E[i+_e]/Math.sqrt(D),t[o+ee]+=_*R,t[o+te]+=y*R}else if(D>0)R=x*t[o+ne]*E[i+_e]/D,t[o+ee]+=_*R,t[o+te]+=y*R;if(i=E[i+ut],i<0)break;continue}else{i=E[i+de];continue}else{if(d=E[i+ve],d>=0&&d!==o){if(_=t[o+fe]-t[d+fe],y=t[o+le]-t[d+le],D=_*_+y*y,m===!0){if(D>0)R=x*t[o+ne]*t[d+ne]/D,t[o+ee]+=_*R,t[o+te]+=y*R;else if(D<0)R=-x*t[o+ne]*t[d+ne]/Math.sqrt(D),t[o+ee]+=_*R,t[o+te]+=y*R}else if(D>0)R=x*t[o+ne]*t[d+ne]/D,t[o+ee]+=_*R,t[o+te]+=y*R}if(i=E[i+ut],i<0)break;continue}}}else{x=a.scalingRatio;for(s=0;s<g;s+=Be)for(l=0;l<s;l+=Be)if(_=t[s+fe]-t[l+fe],y=t[s+le]-t[l+le],m===!0){if(D=Math.sqrt(_*_+y*y)-t[s+Sa]-t[l+Sa],D>0)R=x*t[s+ne]*t[l+ne]/D/D,t[s+ee]+=_*R,t[s+te]+=y*R,t[l+ee]-=_*R,t[l+te]-=y*R;else if(D<0)R=100*x*t[s+ne]*t[l+ne],t[s+ee]+=_*R,t[s+te]+=y*R,t[l+ee]-=_*R,t[l+te]-=y*R}else if(D=Math.sqrt(_*_+y*y),D>0)R=x*t[s+ne]*t[l+ne]/D/D,t[s+ee]+=_*R,t[s+te]+=y*R,t[l+ee]-=_*R,t[l+te]-=y*R}f=a.gravity/a.scalingRatio,x=a.scalingRatio;for(o=0;o<g;o+=Be){if(R=0,_=t[o+fe],y=t[o+le],D=Math.sqrt(Math.pow(_,2)+Math.pow(y,2)),a.strongGravityMode){if(D>0)R=x*t[o+ne]*f}else if(D>0)R=x*t[o+ne]*f/D;t[o+ee]-=_*R,t[o+te]-=y*R}x=1*(a.outboundAttractionDistribution?b:1);for(c=0;c<p;c+=Sf){if(s=n[c+xf],l=n[c+_f],u=n[c+Tf],T=Math.pow(u,a.edgeWeightInfluence),_=t[s+fe]-t[l+fe],y=t[s+le]-t[l+le],m===!0){if(D=Math.sqrt(_*_+y*y)-t[s+Sa]-t[l+Sa],a.linLogMode){if(a.outboundAttractionDistribution){if(D>0)R=-x*T*Math.log(1+D)/D/t[s+ne]}else if(D>0)R=-x*T*Math.log(1+D)/D}else if(a.outboundAttractionDistribution){if(D>0)R=-x*T/t[s+ne]}else if(D>0)R=-x*T}else if(D=Math.sqrt(Math.pow(_,2)+Math.pow(y,2)),a.linLogMode){if(a.outboundAttractionDistribution){if(D>0)R=-x*T*Math.log(1+D)/D/t[s+ne]}else if(D>0)R=-x*T*Math.log(1+D)/D}else if(a.outboundAttractionDistribution)D=1,R=-x*T/t[s+ne];else D=1,R=-x*T;if(D>0)t[s+ee]+=_*R,t[s+te]+=y*R,t[l+ee]-=_*R,t[l+te]-=y*R}var z,N,H,W,X,V;if(m===!0){for(o=0;o<g;o+=Be)if(t[o+Es]!==1){if(z=Math.sqrt(Math.pow(t[o+ee],2)+Math.pow(t[o+te],2)),z>zr)t[o+ee]=t[o+ee]*zr/z,t[o+te]=t[o+te]*zr/z;N=t[o+ne]*Math.sqrt((t[o+Qe]-t[o+ee])*(t[o+Qe]-t[o+ee])+(t[o+Je]-t[o+te])*(t[o+Je]-t[o+te])),H=Math.sqrt((t[o+Qe]+t[o+ee])*(t[o+Qe]+t[o+ee])+(t[o+Je]+t[o+te])*(t[o+Je]+t[o+te]))/2,W=0.1*Math.log(1+H)/(1+Math.sqrt(N)),X=t[o+fe]+t[o+ee]*(W/a.slowDown),t[o+fe]=X,V=t[o+le]+t[o+te]*(W/a.slowDown),t[o+le]=V}}else for(o=0;o<g;o+=Be)if(t[o+Es]!==1)N=t[o+ne]*Math.sqrt((t[o+Qe]-t[o+ee])*(t[o+Qe]-t[o+ee])+(t[o+Je]-t[o+te])*(t[o+Je]-t[o+te])),H=Math.sqrt((t[o+Qe]+t[o+ee])*(t[o+Qe]+t[o+ee])+(t[o+Je]+t[o+te])*(t[o+Je]+t[o+te]))/2,W=t[o+Ss]*Math.log(1+H)/(1+Math.sqrt(N)),t[o+Ss]=Math.min(1,Math.sqrt(W*(Math.pow(t[o+ee],2)+Math.pow(t[o+te],2))/(1+Math.sqrt(N)))),X=t[o+fe]+t[o+ee]*(W/a.slowDown),t[o+fe]=X,V=t[o+le]+t[o+te]*(W/a.slowDown),t[o+le]=V;return{}}});var Ls=Lt(function(Ef){var kn=10,Ds=3;Ef.assign=function(e){e=e||{};var a=Array.prototype.slice.call(arguments).slice(1),t,n,r;for(t=0,r=a.length;t<r;t++){if(!a[t])continue;for(n in a[t])e[n]=a[t][n]}return e};Ef.validateSettings=function(e){if("linLogMode"in e&&typeof e.linLogMode!=="boolean")return{message:"the `linLogMode` setting should be a boolean."};if("outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!=="boolean")return{message:"the `outboundAttractionDistribution` setting should be a boolean."};if("adjustSizes"in e&&typeof e.adjustSizes!=="boolean")return{message:"the `adjustSizes` setting should be a boolean."};if("edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!=="number")return{message:"the `edgeWeightInfluence` setting should be a number."};if("scalingRatio"in e&&!(typeof e.scalingRatio==="number"&&e.scalingRatio>=0))return{message:"the `scalingRatio` setting should be a number >= 0."};if("strongGravityMode"in e&&typeof e.strongGravityMode!=="boolean")return{message:"the `strongGravityMode` setting should be a boolean."};if("gravity"in e&&!(typeof e.gravity==="number"&&e.gravity>=0))return{message:"the `gravity` setting should be a number >= 0."};if("slowDown"in e&&!(typeof e.slowDown==="number"||e.slowDown>=0))return{message:"the `slowDown` setting should be a number >= 0."};if("barnesHutOptimize"in e&&typeof e.barnesHutOptimize!=="boolean")return{message:"the `barnesHutOptimize` setting should be a boolean."};if("barnesHutTheta"in e&&!(typeof e.barnesHutTheta==="number"&&e.barnesHutTheta>=0))return{message:"the `barnesHutTheta` setting should be a number >= 0."};return null};Ef.graphToByteArrays=function(e,a){var{order:t,size:n}=e,r={},i,o=new Float32Array(t*kn),s=new Float32Array(n*Ds);return i=0,e.forEachNode(function(l,d){r[l]=i,o[i]=d.x,o[i+1]=d.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=d.size||1,o[i+9]=d.fixed?1:0,i+=kn}),i=0,e.forEachEdge(function(l,d,c,u,f,h,g){var p=r[c],m=r[u],v=a(l,d,c,u,f,h,g);o[p+6]+=v,o[m+6]+=v,s[i]=p,s[i+1]=m,s[i+2]=v,i+=Ds}),{nodes:o,edges:s}};Ef.assignLayoutChanges=function(e,a,t){var n=0;e.updateEachNodeAttributes(function(r,i){return i.x=a[n],i.y=a[n+1],n+=kn,t?t(r,i):i})};Ef.readGraphPositions=function(e,a){var t=0;e.forEachNode(function(n,r){a[t]=r.x,a[t+1]=r.y,t+=kn})};Ef.collectLayoutChanges=function(e,a,t){var n=e.nodes(),r={};for(var i=0,o=0,s=a.length;i<s;i+=kn){if(t){var l=Object.assign({},e.getNodeAttributes(n[o]));l.x=a[i],l.y=a[i+1],l=t(n[o],l),r[n[o]]={x:l.x,y:l.y}}else r[n[o]]={x:a[i],y:a[i+1]};o++}return r};Ef.createWorker=function(a){var t=window.URL||window.webkitURL,n=a.toString(),r=t.createObjectURL(new Blob(["("+n+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return t.revokeObjectURL(r),i}});var Cs=Lt(function(Vp,ks){ks.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:0.5}});var Fs=Lt(function(jp,Is){var Pf=ea(),If=Ts().createEdgeWeightGetter,Ff=As(),Cn=Ls(),zf=Cs();function Ps(e,a,t){if(!Pf(a))throw Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");if(typeof t==="number")t={iterations:t};var n=t.iterations;if(typeof n!=="number")throw Error("graphology-layout-forceatlas2: invalid number of iterations.");if(n<=0)throw Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=If("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,i=typeof t.outputReducer==="function"?t.outputReducer:null,o=Cn.assign({},zf,t.settings),s=Cn.validateSettings(o);if(s)throw Error("graphology-layout-forceatlas2: "+s.message);var l=Cn.graphToByteArrays(a,r),d;for(d=0;d<n;d++)Ff(o,l.nodes,l.edges);if(e){Cn.assignLayoutChanges(a,l.nodes,i);return}return Cn.collectLayoutChanges(a,l.nodes)}function Mf(e){var a=typeof e==="number"?e:e.order;return{barnesHutOptimize:a>2000,strongGravityMode:!0,gravity:0.05,scalingRatio:10,slowDown:1+Math.log(a)}}var Mr=Ps.bind(null,!1);Mr.assign=Ps.bind(null,!0);Mr.inferSettings=Mf;Is.exports=Mr});var za=Symbol.for,gt=Symbol("kCapture"),vi=za("events.errorMonitor"),wl=Symbol("events.maxEventTargetListeners"),Rl=Symbol("events.maxEventTargetListenersWarned"),fi=za("nodejs.rejection"),Al=za("nodejs.rejection"),gi=Array.prototype.slice,pt=10,De=function(e){if(this._events===void 0||this._events===this.__proto__._events)this._events={__proto__:null},this._eventsCount=0;if(this._maxListeners??=void 0,this[gt]=e?.captureRejections?Boolean(e?.captureRejections):ie[gt])this.emit=Cl},ie=De.prototype={};ie._events=void 0;ie._eventsCount=0;ie._maxListeners=void 0;ie.setMaxListeners=function(e){return Ma(e,"setMaxListeners",0),this._maxListeners=e,this};ie.constructor=De;ie.getMaxListeners=function(){return this?._maxListeners??pt};function mi(e,a){var{_events:t}=e;if(a[0]??=Error("Unhandled error."),!t)throw a[0];var n=t[vi];if(n)for(var r of gi.call(n))r.apply(e,a);var i=t.error;if(!i)throw a[0];for(var r of gi.call(i))r.apply(e,a);return!0}function Dl(e,a,t,n){a.then(void 0,function(r){queueMicrotask(()=>Ll(e,r,t,n))})}function Ll(e,a,t,n){if(typeof e[fi]==="function")e[fi](a,t,...n);else try{e[gt]=!1,e.emit("error",a)}finally{e[gt]=!0}}var kl=function(e,...a){if(e==="error")return mi(this,a);var{_events:t}=this;if(t===void 0)return!1;var n=t[e];if(n===void 0)return!1;let r=n.length>1?n.slice():n;for(let i=0,{length:o}=r;i<o;i++){let s=r[i];switch(a.length){case 0:s.call(this);break;case 1:s.call(this,a[0]);break;case 2:s.call(this,a[0],a[1]);break;case 3:s.call(this,a[0],a[1],a[2]);break;default:s.apply(this,a);break}}return!0},Cl=function(e,...a){if(e==="error")return mi(this,a);var{_events:t}=this;if(t===void 0)return!1;var n=t[e];if(n===void 0)return!1;let r=n.length>1?n.slice():n;for(let i=0,{length:o}=r;i<o;i++){let s=r[i],l;switch(a.length){case 0:l=s.call(this);break;case 1:l=s.call(this,a[0]);break;case 2:l=s.call(this,a[0],a[1]);break;case 3:l=s.call(this,a[0],a[1],a[2]);break;default:l=s.apply(this,a);break}if(l!==void 0&&typeof l?.then==="function"&&l.then===Promise.prototype.then)Dl(this,l,e,a)}return!0};ie.emit=kl;ie.addListener=function(e,a){sn(a);var t=this._events;if(!t)t=this._events={__proto__:null},this._eventsCount=0;else if(t.newListener)this.emit("newListener",e,a.listener??a);var n=t[e];if(!n)t[e]=[a],this._eventsCount++;else{n.push(a);var r=this._maxListeners??pt;if(r>0&&n.length>r&&!n.warned)bi(this,e,n)}return this};ie.on=ie.addListener;ie.prependListener=function(e,a){sn(a);var t=this._events;if(!t)t=this._events={__proto__:null},this._eventsCount=0;else if(t.newListener)this.emit("newListener",e,a.listener??a);var n=t[e];if(!n)t[e]=[a],this._eventsCount++;else{n.unshift(a);var r=this._maxListeners??pt;if(r>0&&n.length>r&&!n.warned)bi(this,e,n)}return this};function bi(e,a,t){t.warned=!0;let n=Error(`Possible EventEmitter memory leak detected. ${t.length} ${String(a)} listeners added to [${e.constructor.name}]. Use emitter.setMaxListeners() to increase limit`);n.name="MaxListenersExceededWarning",n.emitter=e,n.type=a,n.count=t.length}function yi(e,a,...t){this.removeListener(e,a),a.apply(this,t)}ie.once=function(e,a){sn(a);let t=yi.bind(this,e,a);return t.listener=a,this.addListener(e,t),this};ie.prependOnceListener=function(e,a){sn(a);let t=yi.bind(this,e,a);return t.listener=a,this.prependListener(e,t),this};ie.removeListener=function(e,a){sn(a);var{_events:t}=this;if(!t)return this;var n=t[e];if(!n)return this;var r=n.length;let i=-1;for(let o=r-1;o>=0;o--)if(n[o]===a||n[o].listener===a){i=o;break}if(i<0)return this;if(i===0)n.shift();else n.splice(i,1);if(n.length===0)delete t[e],this._eventsCount--;return this};ie.off=ie.removeListener;ie.removeAllListeners=function(e){var{_events:a}=this;if(e&&a){if(a[e])delete a[e],this._eventsCount--}else this._events={__proto__:null};return this};ie.listeners=function(e){var{_events:a}=this;if(!a)return[];var t=a[e];if(!t)return[];return t.map((n)=>n.listener??n)};ie.rawListeners=function(e){var{_events:a}=this;if(!a)return[];var t=a[e];if(!t)return[];return t.slice()};ie.listenerCount=function(e){var{_events:a}=this;if(!a)return 0;return a[e]?.length??0};ie.eventNames=function(){return this._eventsCount>0?Reflect.ownKeys(this._events):[]};ie[gt]=!1;function Pl(e,a,t){var n=t?.signal;if(xi(n,"options.signal"),n?.aborted)throw new Fa(void 0,{cause:n?.reason});return new Promise((r,i)=>{let o=(d)=>{if(e.removeListener(a,s),n!=null)Gn(n,"abort",l);i(d)},s=(...d)=>{if(typeof e.removeListener==="function")e.removeListener("error",o);if(n!=null)Gn(n,"abort",l);r(d)};if(pi(e,a,s,{once:!0}),a!=="error"&&typeof e.once==="function")e.once("error",o);function l(){Gn(e,a,s),Gn(e,"error",o),i(new Fa(void 0,{cause:n?.reason}))}if(n!=null)pi(n,"abort",l,{once:!0})})}function Il(e,a){return e.listeners(a)}function Fl(e,...a){Ma(e,"setMaxListeners",0);var t;if(a&&(t=a.length))for(let n=0;n<t;n++)a[n].setMaxListeners(e);else pt=e}function zl(e,a){return e.listenerCount(a)}function Gn(e,a,t,n){if(typeof e.removeListener==="function")e.removeListener(a,t);else e.removeEventListener(a,t,n)}function pi(e,a,t,n){if(typeof e.on==="function")if(n.once)e.once(a,t);else e.on(a,t);else e.addEventListener(a,t,n)}class Fa extends Error{constructor(e="The operation was aborted",a=void 0){if(a!==void 0&&typeof a!=="object")throw kt("options","Object",a);super(e,a);this.code="ABORT_ERR",this.name="AbortError"}}function kt(e,a,t){let n=TypeError(`The "${e}" argument must be of type ${a}. Received ${t}`);return n.code="ERR_INVALID_ARG_TYPE",n}function Ml(e,a,t){let n=RangeError(`The "${e}" argument is out of range. It must be ${a}. Received ${t}`);return n.code="ERR_OUT_OF_RANGE",n}function xi(e,a){if(e!==void 0&&(e===null||typeof e!=="object"||!("aborted"in e)))throw kt(a,"AbortSignal",e)}function Ma(e,a,t,n){if(typeof e!=="number")throw kt(a,"number",e);if(t!=null&&e<t||n!=null&&e>n||(t!=null||n!=null)&&Number.isNaN(e))throw Ml(a,`${t!=null?`>= ${t}`:""}${t!=null&&n!=null?" && ":""}${n!=null?`<= ${n}`:""}`,e)}function sn(e){if(typeof e!=="function")throw TypeError("The listener must be a function")}function Nl(e,a){if(typeof e!=="boolean")throw kt(a,"boolean",e)}function Gl(e){return e?._maxListeners??pt}function Ol(e,a){if(e===void 0)throw kt("signal","AbortSignal",e);if(xi(e,"signal"),typeof a!=="function")throw kt("listener","function",a);let t;if(e.aborted)queueMicrotask(()=>a());else e.addEventListener("abort",a,{__proto__:null,once:!0}),t=()=>{e.removeEventListener("abort",a)};return{__proto__:null,[Symbol.dispose](){t?.()}}}Object.defineProperties(De,{captureRejections:{get(){return ie[gt]},set(e){Nl(e,"EventEmitter.captureRejections"),ie[gt]=e},enumerable:!0},defaultMaxListeners:{enumerable:!0,get:()=>pt,set:(e)=>{Ma(e,"defaultMaxListeners",0),pt=e}},kMaxEventTargetListeners:{value:wl,enumerable:!1,configurable:!1,writable:!1},kMaxEventTargetListenersWarned:{value:Rl,enumerable:!1,configurable:!1,writable:!1}});Object.assign(De,{once:Pl,getEventListeners:Il,getMaxListeners:Gl,setMaxListeners:Fl,EventEmitter:De,usingDomains:!1,captureRejectionSymbol:Al,errorMonitor:vi,addAbortListener:Ol,init:De,listenerCount:zl});function Bl(){let e=arguments[0];for(let a=1,t=arguments.length;a<t;a++){if(!arguments[a])continue;for(let n in arguments[a])e[n]=arguments[a][n]}return e}var ge=Bl;if(typeof Object.assign==="function")ge=Object.assign;function ke(e,a,t,n){let r=e._nodes.get(a),i=null;if(!r)return i;if(n==="mixed")i=r.out&&r.out[t]||r.undirected&&r.undirected[t];else if(n==="directed")i=r.out&&r.out[t];else i=r.undirected&&r.undirected[t];return i}function me(e){return typeof e==="object"&&e!==null}function Ei(e){let a;for(a in e)return!1;return!0}function Le(e,a,t){Object.defineProperty(e,a,{enumerable:!1,configurable:!1,writable:!0,value:t})}function Ge(e,a,t){let n={enumerable:!0,configurable:!0};if(typeof t==="function")n.get=t;else n.value=t,n.writable=!1;Object.defineProperty(e,a,n)}function _i(e){if(!me(e))return!1;if(e.attributes&&!Array.isArray(e.attributes))return!1;return!0}function Wl(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Xe(){let e=arguments,a=null,t=-1;return{[Symbol.iterator](){return this},next(){let n=null;do{if(a===null){if(t++,t>=e.length)return{done:!0};a=e[t][Symbol.iterator]()}if(n=a.next(),n.done){a=null;continue}break}while(!0);return n}}}function Pt(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}class Bn extends Error{constructor(e){super();this.name="GraphError",this.message=e}}class U extends Bn{constructor(e){super(e);if(this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,U.prototype.constructor)}}class B extends Bn{constructor(e){super(e);if(this.name="NotFoundGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,B.prototype.constructor)}}class q extends Bn{constructor(e){super(e);if(this.name="UsageGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,q.prototype.constructor)}}function wi(e,a){this.key=e,this.attributes=a,this.clear()}wi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Ri(e,a){this.key=e,this.attributes=a,this.clear()}Ri.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Ai(e,a){this.key=e,this.attributes=a,this.clear()}Ai.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function It(e,a,t,n,r){this.key=a,this.attributes=r,this.undirected=e,this.source=t,this.target=n}It.prototype.attach=function(){let e="out",a="in";if(this.undirected)e=a="undirected";let t=this.source.key,n=this.target.key;if(this.source[e][n]=this,this.undirected&&t===n)return;this.target[a][t]=this};It.prototype.attachMulti=function(){let e="out",a="in",t=this.source.key,n=this.target.key;if(this.undirected)e=a="undirected";let r=this.source[e],i=r[n];if(typeof i>"u"){if(r[n]=this,!(this.undirected&&t===n))this.target[a][t]=this;return}i.previous=this,this.next=i,r[n]=this,this.target[a][t]=this};It.prototype.detach=function(){let e=this.source.key,a=this.target.key,t="out",n="in";if(this.undirected)t=n="undirected";delete this.source[t][a],delete this.target[n][e]};It.prototype.detachMulti=function(){let e=this.source.key,a=this.target.key,t="out",n="in";if(this.undirected)t=n="undirected";if(this.previous===void 0)if(this.next===void 0)delete this.source[t][a],delete this.target[n][e];else this.next.previous=void 0,this.source[t][a]=this.next,this.target[n][e]=this.next;else if(this.previous.next=this.next,this.next!==void 0)this.next.previous=this.previous};var Di=0,Li=1,Ul=2,ki=3;function Ye(e,a,t,n,r,i,o){let s,l,d,c;if(n=""+n,t===Di){if(s=e._nodes.get(n),!s)throw new B(`Graph.${a}: could not find the "${n}" node in the graph.`);d=r,c=i}else if(t===ki){if(r=""+r,l=e._edges.get(r),!l)throw new B(`Graph.${a}: could not find the "${r}" edge in the graph.`);let u=l.source.key,f=l.target.key;if(n===u)s=l.target;else if(n===f)s=l.source;else throw new B(`Graph.${a}: the "${n}" node is not attached to the "${r}" edge (${u}, ${f}).`);d=i,c=o}else{if(l=e._edges.get(n),!l)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`);if(t===Li)s=l.source;else s=l.target;d=r,c=i}return[s,d,c]}function Hl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);return o.attributes[s]}}function $l(e,a,t){e.prototype[a]=function(n,r){let[i]=Ye(this,a,t,n,r);return i.attributes}}function Vl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);return o.attributes.hasOwnProperty(s)}}function jl(e,a,t){e.prototype[a]=function(n,r,i,o){let[s,l,d]=Ye(this,a,t,n,r,i,o);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function ql(e,a,t){e.prototype[a]=function(n,r,i,o){let[s,l,d]=Ye(this,a,t,n,r,i,o);if(typeof d!=="function")throw new U(`Graph.${a}: updater should be a function.`);let c=s.attributes,u=d(c[l]);return c[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Xl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Yl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);if(!me(s))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Kl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);if(!me(s))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return ge(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Zl(e,a,t){e.prototype[a]=function(n,r,i){let[o,s]=Ye(this,a,t,n,r,i);if(typeof s!=="function")throw new U(`Graph.${a}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Ql=[{name:(e)=>`get${e}Attribute`,attacher:Hl},{name:(e)=>`get${e}Attributes`,attacher:$l},{name:(e)=>`has${e}Attribute`,attacher:Vl},{name:(e)=>`set${e}Attribute`,attacher:jl},{name:(e)=>`update${e}Attribute`,attacher:ql},{name:(e)=>`remove${e}Attribute`,attacher:Xl},{name:(e)=>`replace${e}Attributes`,attacher:Yl},{name:(e)=>`merge${e}Attributes`,attacher:Kl},{name:(e)=>`update${e}Attributes`,attacher:Zl}];function Jl(e){Ql.forEach(function({name:a,attacher:t}){t(e,a("Node"),Di),t(e,a("Source"),Li),t(e,a("Target"),Ul),t(e,a("Opposite"),ki)})}function ed(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return i.attributes[r]}}function td(e,a,t){e.prototype[a]=function(n){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,o=""+arguments[1];if(r=ke(this,i,o,t),!r)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,r=this._edges.get(n),!r)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return r.attributes}}function nd(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function ad(e,a,t){e.prototype[a]=function(n,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+n,l=""+r;if(r=arguments[2],i=arguments[3],o=ke(this,s,l,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function rd(e,a,t){e.prototype[a]=function(n,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+n,l=""+r;if(r=arguments[2],i=arguments[3],o=ke(this,s,l,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(typeof i!=="function")throw new U(`Graph.${a}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function id(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function od(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(!me(r))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function sd(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(!me(r))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return ge(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function ld(e,a,t){e.prototype[a]=function(n,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,s=""+r;if(r=arguments[2],i=ke(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(typeof r!=="function")throw new U(`Graph.${a}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var dd=[{name:(e)=>`get${e}Attribute`,attacher:ed},{name:(e)=>`get${e}Attributes`,attacher:td},{name:(e)=>`has${e}Attribute`,attacher:nd},{name:(e)=>`set${e}Attribute`,attacher:ad},{name:(e)=>`update${e}Attribute`,attacher:rd},{name:(e)=>`remove${e}Attribute`,attacher:id},{name:(e)=>`replace${e}Attributes`,attacher:od},{name:(e)=>`merge${e}Attributes`,attacher:sd},{name:(e)=>`update${e}Attributes`,attacher:ld}];function ud(e){dd.forEach(function({name:a,attacher:t}){t(e,a("Edge"),"mixed"),t(e,a("DirectedEdge"),"directed"),t(e,a("UndirectedEdge"),"undirected")})}var cd=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function hd(e,a,t,n){let r=!1;for(let i in a){if(i===n)continue;let o=a[i];if(r=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}return}function fd(e,a,t,n){let r,i,o,s=!1;for(let l in a){if(l===n)continue;r=a[l];do{if(i=r.source,o=r.target,s=t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}return}function Na(e,a){let t=Object.keys(e),n=t.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(!r){if(i>=n)return{done:!0};let o=t[i++];if(o===a){r=void 0;continue}r=e[o]}else r=r.next;while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function gd(e,a,t,n){let r=a[t];if(!r)return;let{source:i,target:o}=r;if(n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function pd(e,a,t,n){let r=a[t];if(!r)return;let i=!1;do{if(i=n(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0);return}function Ga(e,a){let t=e[a];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let r={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:r}}};let n=!1;return{[Symbol.iterator](){return this},next(){if(n===!0)return{done:!0};return n=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}}}}}function vd(e,a){if(e.size===0)return[];if(a==="mixed"||a===e.type)return Array.from(e._edges.keys());let t=a==="undirected"?e.undirectedSize:e.directedSize,n=Array(t),r=a==="undirected",i=e._edges.values(),o=0,s,l;while(s=i.next(),s.done!==!0)if(l=s.value,l.undirected===r)n[o++]=l.key;return n}function Ci(e,a,t,n){if(a.size===0)return;let r=t!=="mixed"&&t!==a.type,i=t==="undirected",o,s,l=!1,d=a._edges.values();while(o=d.next(),o.done!==!0){if(s=o.value,r&&s.undirected!==i)continue;let{key:c,attributes:u,source:f,target:h}=s;if(l=n(c,u,f.key,h.key,f.attributes,h.attributes,s.undirected),e&&l)return c}return}function md(e,a){if(e.size===0)return Pt();let t=a!=="mixed"&&a!==e.type,n=a==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;while(!0){if(i=r.next(),i.done)return i;if(o=i.value,t&&o.undirected!==n)continue;break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function Oa(e,a,t,n,r,i){let o=a?fd:hd,s;if(t!=="undirected"){if(n!=="out"){if(s=o(e,r.in,i),e&&s)return s}if(n!=="in"){if(s=o(e,r.out,i,!n?r.key:void 0),e&&s)return s}}if(t!=="directed"){if(s=o(e,r.undirected,i),e&&s)return s}return}function bd(e,a,t,n){let r=[];return Oa(!1,e,a,t,n,function(i){r.push(i)}),r}function yd(e,a,t){let n=Pt();if(e!=="undirected"){if(a!=="out"&&typeof t.in<"u")n=Xe(n,Na(t.in));if(a!=="in"&&typeof t.out<"u")n=Xe(n,Na(t.out,!a?t.key:void 0))}if(e!=="directed"&&typeof t.undirected<"u")n=Xe(n,Na(t.undirected));return n}function Ba(e,a,t,n,r,i,o){let s=t?pd:gd,l;if(a!=="undirected"){if(typeof r.in<"u"&&n!=="out"){if(l=s(e,r.in,i,o),e&&l)return l}if(typeof r.out<"u"&&n!=="in"&&(n||r.key!==i)){if(l=s(e,r.out,i,o),e&&l)return l}}if(a!=="directed"){if(typeof r.undirected<"u"){if(l=s(e,r.undirected,i,o),e&&l)return l}}return}function xd(e,a,t,n,r){let i=[];return Ba(!1,e,a,t,n,r,function(o){i.push(o)}),i}function _d(e,a,t,n){let r=Pt();if(e!=="undirected"){if(typeof t.in<"u"&&a!=="out"&&n in t.in)r=Xe(r,Ga(t.in,n));if(typeof t.out<"u"&&a!=="in"&&n in t.out&&(a||t.key!==n))r=Xe(r,Ga(t.out,n))}if(e!=="directed"){if(typeof t.undirected<"u"&&n in t.undirected)r=Xe(r,Ga(t.undirected,n))}return r}function Td(e,a){let{name:t,type:n,direction:r}=a;e.prototype[t]=function(i,o){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];if(!arguments.length)return vd(this,n);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new B(`Graph.${t}: could not find the "${i}" node in the graph.`);return bd(this.multi,n==="mixed"?this.type:n,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new B(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new B(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return xd(n,this.multi,r,s,o)}throw new U(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Sd(e,a){let{name:t,type:n,direction:r}=a,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(d,c,u){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;if(arguments.length===1)return u=d,Ci(!1,this,n,u);if(arguments.length===2){d=""+d,u=c;let f=this._nodes.get(d);if(typeof f>"u")throw new B(`Graph.${i}: could not find the "${d}" node in the graph.`);return Oa(!1,this.multi,n==="mixed"?this.type:n,r,f,u)}if(arguments.length===3){d=""+d,c=""+c;let f=this._nodes.get(d);if(!f)throw new B(`Graph.${i}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(c))throw new B(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return Ba(!1,n,this.multi,r,f,c,u)}throw new U(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u;if(d.length===0){let f=0;if(n!=="directed")f+=this.undirectedSize;if(n!=="undirected")f+=this.directedSize;u=Array(f);let h=0;d.push((g,p,m,v,b,x,_)=>{u[h++]=c(g,p,m,v,b,x,_)})}else u=[],d.push((f,h,g,p,m,v,b)=>{u.push(c(f,h,g,p,m,v,b))});return this[i].apply(this,d),u};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u=[];return d.push((f,h,g,p,m,v,b)=>{if(c(f,h,g,p,m,v,b))u.push(f)}),this[i].apply(this,d),u};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new U(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]==="function"&&typeof d[d.length-2]!=="function")throw new U(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let c,u;if(d.length===2)c=d[0],u=d[1],d=[];else if(d.length===3)c=d[1],u=d[2],d=[d[0]];else if(d.length===4)c=d[2],u=d[3],d=[d[0],d[1]];let f=u;return d.push((h,g,p,m,v,b,x)=>{f=c(f,h,g,p,m,v,b,x)}),this[i].apply(this,d),f}}function Ed(e,a){let{name:t,type:n,direction:r}=a,i="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(l,d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return!1;if(arguments.length===1)return c=l,Ci(!0,this,n,c);if(arguments.length===2){l=""+l,c=d;let u=this._nodes.get(l);if(typeof u>"u")throw new B(`Graph.${i}: could not find the "${l}" node in the graph.`);return Oa(!0,this.multi,n==="mixed"?this.type:n,r,u,c)}if(arguments.length===3){l=""+l,d=""+d;let u=this._nodes.get(l);if(!u)throw new B(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new B(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return Ba(!0,n,this.multi,r,u,d,c)}throw new U(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();if(l.push((u,f,h,g,p,m,v)=>d(u,f,h,g,p,m,v)),this[i].apply(this,l))return!0;return!1};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();if(l.push((u,f,h,g,p,m,v)=>!d(u,f,h,g,p,m,v)),this[i].apply(this,l))return!1;return!0}}function wd(e,a){let{name:t,type:n,direction:r}=a,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return Pt();if(!arguments.length)return md(this,n);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new B(`Graph.${i}: could not find the "${o}" node in the graph.`);return yd(n,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new B(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new B(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return _d(n,r,l,s)}throw new U(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Rd(e){cd.forEach((a)=>{Td(e,a),Sd(e,a),Ed(e,a),wd(e,a)})}var Ad=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Wn(){this.A=null,this.B=null}Wn.prototype.wrap=function(e){if(this.A===null)this.A=e;else if(this.B===null)this.B=e};Wn.prototype.has=function(e){if(this.A!==null&&e in this.A)return!0;if(this.B!==null&&e in this.B)return!0;return!1};function ln(e,a,t,n,r){for(let i in n){let o=n[i],{source:s,target:l}=o,d=s===t?l:s;if(a&&a.has(d.key))continue;let c=r(d.key,d.attributes);if(e&&c)return d.key}return}function Wa(e,a,t,n,r){if(a!=="mixed"){if(a==="undirected")return ln(e,null,n,n.undirected,r);if(typeof t==="string")return ln(e,null,n,n[t],r)}let i=new Wn,o;if(a!=="undirected"){if(t!=="out"){if(o=ln(e,null,n,n.in,r),e&&o)return o;i.wrap(n.in)}if(t!=="in"){if(o=ln(e,i,n,n.out,r),e&&o)return o;i.wrap(n.out)}}if(a!=="directed"){if(o=ln(e,i,n,n.undirected,r),e&&o)return o}return}function Dd(e,a,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof a==="string")return Object.keys(t[a])}let n=[];return Wa(!1,e,a,t,function(r){n.push(r)}),n}function dn(e,a,t){let n=Object.keys(t),r=n.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r){if(e)e.wrap(t);return{done:!0}}let s=t[n[i++]],{source:l,target:d}=s;if(o=l===a?d:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function Ld(e,a,t){if(e!=="mixed"){if(e==="undirected")return dn(null,t,t.undirected);if(typeof a==="string")return dn(null,t,t[a])}let n=Pt(),r=new Wn;if(e!=="undirected"){if(a!=="out")n=Xe(n,dn(r,t,t.in));if(a!=="in")n=Xe(n,dn(r,t,t.out))}if(e!=="directed")n=Xe(n,dn(r,t,t.undirected));return n}function kd(e,a){let{name:t,type:n,direction:r}=a;e.prototype[t]=function(i){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new B(`Graph.${t}: could not find the "${i}" node in the graph.`);return Dd(n==="mixed"?this.type:n,r,o)}}function Cd(e,a){let{name:t,type:n,direction:r}=a,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new B(`Graph.${i}: could not find the "${d}" node in the graph.`);Wa(!1,n==="mixed"?this.type:n,r,u,c)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(d,c){let u=[];return this[i](d,(f,h)=>{u.push(c(f,h))}),u};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(d,c){let u=[];return this[i](d,(f,h)=>{if(c(f,h))u.push(f)}),u};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(d,c,u){if(arguments.length<3)throw new U(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=u;return this[i](d,(h,g)=>{f=c(f,h,g)}),f}}function Pd(e,a){let{name:t,type:n,direction:r}=a,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;e.prototype[o]=function(d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new B(`Graph.${o}: could not find the "${d}" node in the graph.`);return Wa(!0,n==="mixed"?this.type:n,r,u,c)};let s="some"+i;e.prototype[s]=function(d,c){if(this[o](d,c))return!0;return!1};let l="every"+i;e.prototype[l]=function(d,c){if(this[o](d,(f,h)=>!c(f,h)))return!1;return!0}}function Id(e,a){let{name:t,type:n,direction:r}=a,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return Pt();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new B(`Graph.${i}: could not find the "${o}" node in the graph.`);return Ld(n==="mixed"?this.type:n,r,s)}}function Fd(e){Ad.forEach((a)=>{kd(e,a),Cd(e,a),Pd(e,a),Id(e,a)})}function On(e,a,t,n,r){let i=n._nodes.values(),o=n.type,s,l,d,c,u,f,h;while(s=i.next(),s.done!==!0){let g=!1;if(l=s.value,o!=="undirected"){c=l.out;for(d in c){u=c[d];do{if(f=u.target,g=!0,h=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),e&&h)return u;u=u.next}while(u)}}if(o!=="directed"){c=l.undirected;for(d in c){if(a&&l.key>d)continue;u=c[d];do{if(f=u.target,f.key!==d)f=u.source;if(g=!0,h=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),e&&h)return u;u=u.next}while(u)}}if(t&&!g){if(h=r(l.key,null,l.attributes,null,null,null,null),e&&h)return null}}return}function zd(e,a){let t={key:e};if(!Ei(a.attributes))t.attributes=ge({},a.attributes);return t}function Md(e,a,t){let n={key:a,source:t.source.key,target:t.target.key};if(!Ei(t.attributes))n.attributes=ge({},t.attributes);if(e==="mixed"&&t.undirected)n.undirected=!0;return n}function Nd(e){if(!me(e))throw new U('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new U("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!me(e.attributes)||e.attributes===null))throw new U("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function Gd(e){if(!me(e))throw new U('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new U("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new U("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!me(e.attributes)||e.attributes===null))throw new U("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!=="boolean")throw new U("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Od=Wl(),Bd=new Set(["directed","undirected","mixed"]),Ti=new Set(["domain","_events","_eventsCount","_maxListeners"]),Wd=[{name:(e)=>`${e}Edge`,generateKey:!0},{name:(e)=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:(e)=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:(e)=>`${e}EdgeWithKey`},{name:(e)=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:(e)=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],Ud={allowSelfLoops:!0,multi:!1,type:"mixed"};function Hd(e,a,t){if(t&&!me(t))throw new U(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(a=""+a,t=t||{},e._nodes.has(a))throw new q(`Graph.addNode: the "${a}" node already exist in the graph.`);let n=new e.NodeDataClass(a,t);return e._nodes.set(a,n),e.emit("nodeAdded",{key:a,attributes:t}),n}function Si(e,a,t){let n=new e.NodeDataClass(a,t);return e._nodes.set(a,n),e.emit("nodeAdded",{key:a,attributes:t}),n}function Pi(e,a,t,n,r,i,o,s){if(!n&&e.type==="undirected")throw new q(`Graph.${a}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(n&&e.type==="directed")throw new q(`Graph.${a}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!me(s))throw new U(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new q(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),d=e._nodes.get(o);if(!l)throw new B(`Graph.${a}: source node "${i}" not found.`);if(!d)throw new B(`Graph.${a}: target node "${o}" not found.`);let c={key:null,undirected:n,source:i,target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new q(`Graph.${a}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(n?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new q(`Graph.${a}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let u=new It(n,r,l,d,s);e._edges.set(r,u);let f=i===o;if(n){if(l.undirectedDegree++,d.undirectedDegree++,f)l.undirectedLoops++,e._undirectedSelfLoopCount++}else if(l.outDegree++,d.inDegree++,f)l.directedLoops++,e._directedSelfLoopCount++;if(e.multi)u.attachMulti();else u.attach();if(n)e._undirectedSize++;else e._directedSize++;return c.key=r,e.emit("edgeAdded",c),r}function $d(e,a,t,n,r,i,o,s,l){if(!n&&e.type==="undirected")throw new q(`Graph.${a}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(n&&e.type==="directed")throw new q(`Graph.${a}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!=="function")throw new U(`Graph.${a}: invalid updater function. Expecting a function but got "${s}"`)}else if(!me(s))throw new U(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let d;if(l)d=s,s=void 0;if(!e.allowSelfLoops&&i===o)throw new q(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let c=e._nodes.get(i),u=e._nodes.get(o),f,h;if(!t){if(f=e._edges.get(r),f){if(f.source.key!==i||f.target.key!==o){if(!n||f.source.key!==o||f.target.key!==i)throw new q(`Graph.${a}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`)}h=f}}if(!h&&!e.multi&&c)h=n?c.undirected[o]:c.out[o];if(h){let b=[h.key,!1,!1,!1];if(l?!d:!s)return b;if(l){let x=h.attributes;h.attributes=d(x),e.emit("edgeAttributesUpdated",{type:"replace",key:h.key,attributes:h.attributes})}else ge(h.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:h.key,attributes:h.attributes,data:s});return b}if(s=s||{},l&&d)s=d(s);let g={key:null,undirected:n,source:i,target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new q(`Graph.${a}: the "${r}" edge already exists in the graph.`);let p=!1,m=!1;if(!c){if(c=Si(e,i,{}),p=!0,i===o)u=c,m=!0}if(!u)u=Si(e,o,{}),m=!0;f=new It(n,r,c,u,s),e._edges.set(r,f);let v=i===o;if(n){if(c.undirectedDegree++,u.undirectedDegree++,v)c.undirectedLoops++,e._undirectedSelfLoopCount++}else if(c.outDegree++,u.inDegree++,v)c.directedLoops++,e._directedSelfLoopCount++;if(e.multi)f.attachMulti();else f.attach();if(n)e._undirectedSize++;else e._directedSize++;return g.key=r,e.emit("edgeAdded",g),[r,!0,p,m]}function Ct(e,a){e._edges.delete(a.key);let{source:t,target:n,attributes:r}=a,i=a.undirected,o=t===n;if(i){if(t.undirectedDegree--,n.undirectedDegree--,o)t.undirectedLoops--,e._undirectedSelfLoopCount--}else if(t.outDegree--,n.inDegree--,o)t.directedLoops--,e._directedSelfLoopCount--;if(e.multi)a.detachMulti();else a.detach();if(i)e._undirectedSize--;else e._directedSize--;e.emit("edgeDropped",{key:a.key,attributes:r,source:t.key,target:n.key,undirected:i})}class ae extends De{constructor(e){super();if(e=ge({},Ud,e),typeof e.multi!=="boolean")throw new U(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${e.multi}".`);if(!Bd.has(e.type))throw new U(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${e.type}".`);if(typeof e.allowSelfLoops!=="boolean")throw new U(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${e.allowSelfLoops}".`);let a=e.type==="mixed"?wi:e.type==="directed"?Ri:Ai;Le(this,"NodeDataClass",a);let t="geid_"+Od()+"_",n=0,r=()=>{let i;do i=t+n++;while(this._edges.has(i));return i};Le(this,"_attributes",{}),Le(this,"_nodes",new Map),Le(this,"_edges",new Map),Le(this,"_directedSize",0),Le(this,"_undirectedSize",0),Le(this,"_directedSelfLoopCount",0),Le(this,"_undirectedSelfLoopCount",0),Le(this,"_edgeKeyGenerator",r),Le(this,"_options",e),Ti.forEach((i)=>Le(this,i,this[i])),Ge(this,"order",()=>this._nodes.size),Ge(this,"size",()=>this._edges.size),Ge(this,"directedSize",()=>this._directedSize),Ge(this,"undirectedSize",()=>this._undirectedSize),Ge(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Ge(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Ge(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Ge(this,"multi",this._options.multi),Ge(this,"type",this._options.type),Ge(this,"allowSelfLoops",this._options.allowSelfLoops),Ge(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(e){return this._nodes.has(""+e)}hasDirectedEdge(e,a){if(this.type==="undirected")return!1;if(arguments.length===1){let t=""+e,n=this._edges.get(t);return!!n&&!n.undirected}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return t.out.hasOwnProperty(a)}throw new U(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(e,a){if(this.type==="directed")return!1;if(arguments.length===1){let t=""+e,n=this._edges.get(t);return!!n&&n.undirected}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return t.undirected.hasOwnProperty(a)}throw new U(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(e,a){if(arguments.length===1){let t=""+e;return this._edges.has(t)}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return typeof t.out<"u"&&t.out.hasOwnProperty(a)||typeof t.undirected<"u"&&t.undirected.hasOwnProperty(a)}throw new U(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(e,a){if(this.type==="undirected")return;if(e=""+e,a=""+a,this.multi)throw new q("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let t=this._nodes.get(e);if(!t)throw new B(`Graph.directedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.directedEdge: could not find the "${a}" target node in the graph.`);let n=t.out&&t.out[a]||void 0;if(n)return n.key}undirectedEdge(e,a){if(this.type==="directed")return;if(e=""+e,a=""+a,this.multi)throw new q("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let t=this._nodes.get(e);if(!t)throw new B(`Graph.undirectedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.undirectedEdge: could not find the "${a}" target node in the graph.`);let n=t.undirected&&t.undirected[a]||void 0;if(n)return n.key}edge(e,a){if(this.multi)throw new q("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.edge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.edge: could not find the "${a}" target node in the graph.`);let n=t.out&&t.out[a]||t.undirected&&t.undirected[a]||void 0;if(n)return n.key}areDirectedNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areDirectedNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.in||a in t.out}areOutNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areOutNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.out}areInNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areInNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.in}areUndirectedNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areUndirectedNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="directed")return!1;return a in t.undirected}areNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.in||a in t.out)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}areInboundNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areInboundNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.in)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}areOutboundNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areOutboundNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.out)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}inDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree}outDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.outDegree}directedDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.directedDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree+a.outDegree}undirectedDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.undirectedDegree: could not find the "${e}" node in the graph.`);if(this.type==="directed")return 0;return a.undirectedDegree}inboundDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inboundDegree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.inDegree;return t}outboundDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outboundDegree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.outDegree;return t}degree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.degree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.inDegree+a.outDegree;return t}inDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree-a.directedLoops}outDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.outDegree-a.directedLoops}directedDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.directedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree+a.outDegree-a.directedLoops*2}undirectedDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="directed")return 0;return a.undirectedDegree-a.undirectedLoops*2}inboundDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.inDegree,n+=a.directedLoops;return t-n}outboundDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.outDegree,n+=a.directedLoops;return t-n}degreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.degreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.inDegree+a.outDegree,n+=a.directedLoops*2;return t-n}source(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.source: could not find the "${e}" edge in the graph.`);return a.source.key}target(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.target: could not find the "${e}" edge in the graph.`);return a.target.key}extremities(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.extremities: could not find the "${e}" edge in the graph.`);return[a.source.key,a.target.key]}opposite(e,a){e=""+e,a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.opposite: could not find the "${a}" edge in the graph.`);let n=t.source.key,r=t.target.key;if(e===n)return r;if(e===r)return n;throw new B(`Graph.opposite: the "${e}" node is not attached to the "${a}" edge (${n}, ${r}).`)}hasExtremity(e,a){e=""+e,a=""+a;let t=this._edges.get(e);if(!t)throw new B(`Graph.hasExtremity: could not find the "${e}" edge in the graph.`);return t.source.key===a||t.target.key===a}isUndirected(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isUndirected: could not find the "${e}" edge in the graph.`);return a.undirected}isDirected(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isDirected: could not find the "${e}" edge in the graph.`);return!a.undirected}isSelfLoop(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isSelfLoop: could not find the "${e}" edge in the graph.`);return a.source===a.target}addNode(e,a){return Hd(this,e,a).key}mergeNode(e,a){if(a&&!me(a))throw new U(`Graph.mergeNode: invalid attributes. Expecting an object but got "${a}"`);e=""+e,a=a||{};let t=this._nodes.get(e);if(t){if(a)ge(t.attributes,a),this.emit("nodeAttributesUpdated",{type:"merge",key:e,attributes:t.attributes,data:a});return[e,!1]}return t=new this.NodeDataClass(e,a),this._nodes.set(e,t),this.emit("nodeAdded",{key:e,attributes:a}),[e,!0]}updateNode(e,a){if(a&&typeof a!=="function")throw new U(`Graph.updateNode: invalid updater function. Expecting a function but got "${a}"`);e=""+e;let t=this._nodes.get(e);if(t){if(a){let r=t.attributes;t.attributes=a(r),this.emit("nodeAttributesUpdated",{type:"replace",key:e,attributes:t.attributes})}return[e,!1]}let n=a?a({}):{};return t=new this.NodeDataClass(e,n),this._nodes.set(e,t),this.emit("nodeAdded",{key:e,attributes:n}),[e,!0]}dropNode(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.dropNode: could not find the "${e}" node in the graph.`);let t;if(this.type!=="undirected"){for(let n in a.out){t=a.out[n];do Ct(this,t),t=t.next;while(t)}for(let n in a.in){t=a.in[n];do Ct(this,t),t=t.next;while(t)}}if(this.type!=="directed")for(let n in a.undirected){t=a.undirected[n];do Ct(this,t),t=t.next;while(t)}this._nodes.delete(e),this.emit("nodeDropped",{key:e,attributes:a.attributes})}dropEdge(e){let a;if(arguments.length>1){let t=""+arguments[0],n=""+arguments[1];if(a=ke(this,t,n,this.type),!a)throw new B(`Graph.dropEdge: could not find the "${t}" -> "${n}" edge in the graph.`)}else if(e=""+e,a=this._edges.get(e),!a)throw new B(`Graph.dropEdge: could not find the "${e}" edge in the graph.`);return Ct(this,a),this}dropDirectedEdge(e,a){if(arguments.length<2)throw new q("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new q("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");e=""+e,a=""+a;let t=ke(this,e,a,"directed");if(!t)throw new B(`Graph.dropDirectedEdge: could not find a "${e}" -> "${a}" edge in the graph.`);return Ct(this,t),this}dropUndirectedEdge(e,a){if(arguments.length<2)throw new q("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new q("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let t=ke(this,e,a,"undirected");if(!t)throw new B(`Graph.dropUndirectedEdge: could not find a "${e}" -> "${a}" edge in the graph.`);return Ct(this,t),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let e=this._nodes.values(),a;while(a=e.next(),a.done!==!0)a.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(e){return this._attributes[e]}getAttributes(){return this._attributes}hasAttribute(e){return this._attributes.hasOwnProperty(e)}setAttribute(e,a){return this._attributes[e]=a,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}updateAttribute(e,a){if(typeof a!=="function")throw new U("Graph.updateAttribute: updater should be a function.");let t=this._attributes[e];return this._attributes[e]=a(t),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}removeAttribute(e){return delete this._attributes[e],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:e}),this}replaceAttributes(e){if(!me(e))throw new U("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=e,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(e){if(!me(e))throw new U("Graph.mergeAttributes: provided attributes are not a plain object.");return ge(this._attributes,e),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:e}),this}updateAttributes(e){if(typeof e!=="function")throw new U("Graph.updateAttributes: provided updater is not a function.");return this._attributes=e(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(e,a){if(typeof e!=="function")throw new U("Graph.updateEachNodeAttributes: expecting an updater function.");if(a&&!_i(a))throw new U("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._nodes.values(),n,r;while(n=t.next(),n.done!==!0)r=n.value,r.attributes=e(r.key,r.attributes);this.emit("eachNodeAttributesUpdated",{hints:a?a:null})}updateEachEdgeAttributes(e,a){if(typeof e!=="function")throw new U("Graph.updateEachEdgeAttributes: expecting an updater function.");if(a&&!_i(a))throw new U("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._edges.values(),n,r,i,o;while(n=t.next(),n.done!==!0)r=n.value,i=r.source,o=r.target,r.attributes=e(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected);this.emit("eachEdgeAttributesUpdated",{hints:a?a:null})}forEachAdjacencyEntry(e){if(typeof e!=="function")throw new U("Graph.forEachAdjacencyEntry: expecting a callback.");On(!1,!1,!1,this,e)}forEachAdjacencyEntryWithOrphans(e){if(typeof e!=="function")throw new U("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");On(!1,!1,!0,this,e)}forEachAssymetricAdjacencyEntry(e){if(typeof e!=="function")throw new U("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");On(!1,!0,!1,this,e)}forEachAssymetricAdjacencyEntryWithOrphans(e){if(typeof e!=="function")throw new U("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");On(!1,!0,!0,this,e)}nodes(){return Array.from(this._nodes.keys())}forEachNode(e){if(typeof e!=="function")throw new U("Graph.forEachNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)n=t.value,e(n.key,n.attributes)}findNode(e){if(typeof e!=="function")throw new U("Graph.findNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))return n.key;return}mapNodes(e){if(typeof e!=="function")throw new U("Graph.mapNode: expecting a callback.");let a=this._nodes.values(),t,n,r=Array(this.order),i=0;while(t=a.next(),t.done!==!0)n=t.value,r[i++]=e(n.key,n.attributes);return r}someNode(e){if(typeof e!=="function")throw new U("Graph.someNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))return!0;return!1}everyNode(e){if(typeof e!=="function")throw new U("Graph.everyNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,!e(n.key,n.attributes))return!1;return!0}filterNodes(e){if(typeof e!=="function")throw new U("Graph.filterNodes: expecting a callback.");let a=this._nodes.values(),t,n,r=[];while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))r.push(n.key);return r}reduceNodes(e,a){if(typeof e!=="function")throw new U("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new U("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let t=a,n=this._nodes.values(),r,i;while(r=n.next(),r.done!==!0)i=r.value,t=e(t,i.key,i.attributes);return t}nodeEntries(){let e=this._nodes.values();return{[Symbol.iterator](){return this},next(){let a=e.next();if(a.done)return a;let t=a.value;return{value:{node:t.key,attributes:t.attributes},done:!1}}}}export(){let e=Array(this._nodes.size),a=0;this._nodes.forEach((n,r)=>{e[a++]=zd(r,n)});let t=Array(this._edges.size);return a=0,this._edges.forEach((n,r)=>{t[a++]=Md(this.type,r,n)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:e,edges:t}}import(e,a=!1){if(e instanceof ae)return e.forEachNode((s,l)=>{if(a)this.mergeNode(s,l);else this.addNode(s,l)}),e.forEachEdge((s,l,d,c,u,f,h)=>{if(a)if(h)this.mergeUndirectedEdgeWithKey(s,d,c,l);else this.mergeDirectedEdgeWithKey(s,d,c,l);else if(h)this.addUndirectedEdgeWithKey(s,d,c,l);else this.addDirectedEdgeWithKey(s,d,c,l)}),this;if(!me(e))throw new U("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(e.attributes){if(!me(e.attributes))throw new U("Graph.import: invalid attributes. Expecting a plain object.");if(a)this.mergeAttributes(e.attributes);else this.replaceAttributes(e.attributes)}let t,n,r,i,o;if(e.nodes){if(r=e.nodes,!Array.isArray(r))throw new U("Graph.import: invalid nodes. Expecting an array.");for(t=0,n=r.length;t<n;t++){i=r[t],Nd(i);let{key:s,attributes:l}=i;if(a)this.mergeNode(s,l);else this.addNode(s,l)}}if(e.edges){let s=!1;if(this.type==="undirected")s=!0;if(r=e.edges,!Array.isArray(r))throw new U("Graph.import: invalid edges. Expecting an array.");for(t=0,n=r.length;t<n;t++){o=r[t],Gd(o);let{source:l,target:d,attributes:c,undirected:u=s}=o,f;if("key"in o)f=a?u?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:u?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,f.call(this,o.key,l,d,c);else f=a?u?this.mergeUndirectedEdge:this.mergeDirectedEdge:u?this.addUndirectedEdge:this.addDirectedEdge,f.call(this,l,d,c)}}return this}nullCopy(e){let a=new ae(ge({},this._options,e));return a.replaceAttributes(ge({},this.getAttributes())),a}emptyCopy(e){let a=this.nullCopy(e);return this._nodes.forEach((t,n)=>{let r=ge({},t.attributes);t=new a.NodeDataClass(n,r),a._nodes.set(n,t)}),a}copy(e){if(e=e||{},typeof e.type==="string"&&e.type!==this.type&&e.type!=="mixed")throw new q(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${e.type}" because this would mean losing information about the current graph.`);if(typeof e.multi==="boolean"&&e.multi!==this.multi&&e.multi!==!0)throw new q("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof e.allowSelfLoops==="boolean"&&e.allowSelfLoops!==this.allowSelfLoops&&e.allowSelfLoops!==!0)throw new q("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let a=this.emptyCopy(e),t=this._edges.values(),n,r;while(n=t.next(),n.done!==!0)r=n.value,Pi(a,"copy",!1,r.undirected,r.key,r.source.key,r.target.key,ge({},r.attributes));return a}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let e={};this._nodes.forEach((r,i)=>{e[i]=r.attributes});let a={},t={};this._edges.forEach((r,i)=>{let o=r.undirected?"--":"->",s="",l=r.source.key,d=r.target.key,c;if(r.undirected&&l>d)c=l,l=d,d=c;let u=`(${l})${o}(${d})`;if(!i.startsWith("geid_"))s+=`[${i}]: `;else if(this.multi){if(typeof t[u]>"u")t[u]=0;else t[u]++;s+=`${t[u]}. `}s+=u,a[s]=r.attributes});let n={};for(let r in this)if(this.hasOwnProperty(r)&&!Ti.has(r)&&typeof this[r]!=="function"&&typeof r!=="symbol")n[r]=this[r];return n.attributes=this._attributes,n.nodes=e,n.edges=a,Le(n,"constructor",this.constructor),n}}if(typeof Symbol<"u")ae.prototype[Symbol.for("nodejs.util.inspect.custom")]=ae.prototype.inspect;Wd.forEach((e)=>{["add","merge","update"].forEach((a)=>{let t=e.name(a),n=a==="add"?Pi:$d;if(e.generateKey)ae.prototype[t]=function(r,i,o){return n(this,t,!0,(e.type||this.type)==="undirected",null,r,i,o,a==="update")};else ae.prototype[t]=function(r,i,o,s){return n(this,t,!1,(e.type||this.type)==="undirected",r,i,o,s,a==="update")}})});Jl(ae);ud(ae);Rd(ae);Fd(ae);class Ua extends ae{constructor(e){let a=ge({type:"directed"},e);if("multi"in a&&a.multi!==!1)throw new U("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="directed")throw new U('DirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class Ha extends ae{constructor(e){let a=ge({type:"undirected"},e);if("multi"in a&&a.multi!==!1)throw new U("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="undirected")throw new U('UndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class $a extends ae{constructor(e){let a=ge({multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(a)}}class Va extends ae{constructor(e){let a=ge({type:"directed",multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="directed")throw new U('MultiDirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class ja extends ae{constructor(e){let a=ge({type:"undirected",multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="undirected")throw new U('MultiUndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}function Ft(e){e.from=function(a,t){let n=ge({},a.options,t),r=new e(n);return r.import(a),r}}Ft(ae);Ft(Ua);Ft(Ha);Ft($a);Ft(Va);Ft(ja);ae.Graph=ae;ae.DirectedGraph=Ua;ae.UndirectedGraph=Ha;ae.MultiGraph=$a;ae.MultiDirectedGraph=Va;ae.MultiUndirectedGraph=ja;ae.InvalidArgumentsGraphError=U;ae.NotFoundGraphError=B;ae.UsageGraphError=q;function $n(e,a){(a==null||a>e.length)&&(a=e.length);for(var t=0,n=Array(a);t<a;t++)n[t]=e[t];return n}function Vn(e,a){if(e){if(typeof e=="string")return $n(e,a);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?$n(e,a):void 0}}function Vd(e){if(Array.isArray(e))return e}function jd(e,a){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var n,r,i,o,s=[],l=!0,d=!1;try{if(i=(t=t.call(e)).next,a===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(n=i.call(t)).done)&&(s.push(n.value),s.length!==a);l=!0);}catch(c){d=!0,r=c}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(d)throw r}}return s}}function qd(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e,a){return Vd(e)||jd(e,a)||Vn(e,a)||qd()}function G(e,a){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=Vn(e))||a&&e&&typeof e.length=="number"){t&&(e=t);var n=0,r=function(){};return{s:r,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(l){throw l},f:r}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function Ce(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Un(e,a,t){return e[0]=a,e[4]=typeof t==="number"?t:a,e}function Ii(e,a){var t=Math.sin(a),n=Math.cos(a);return e[0]=n,e[1]=t,e[3]=-t,e[4]=n,e}function Fi(e,a,t){return e[6]=a,e[7]=t,e}function tt(e,a){var t=e[0],n=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],d=e[7],c=e[8],u=a[0],f=a[1],h=a[2],g=a[3],p=a[4],m=a[5],v=a[6],b=a[7],x=a[8];return e[0]=u*t+f*i+h*l,e[1]=u*n+f*o+h*d,e[2]=u*r+f*s+h*c,e[3]=g*t+p*i+m*l,e[4]=g*n+p*o+m*d,e[5]=g*r+p*s+m*c,e[6]=v*t+b*i+x*l,e[7]=v*n+b*o+x*d,e[8]=v*r+b*s+x*c,e}function qa(e,a){var t=Math.cos(a),n=Math.sin(a);return{x:t*e.x+n*e.y,y:-n*e.x+t*e.y}}function Nt(e,a){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,n=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],{x:d,y:c}=a;return{x:d*n+c*i+s*t,y:d*r+c*o+l*t}}function Xd(e,a){var t=e.height/e.width,n=a.height/a.width;if(t<1&&n>1||t>1&&n<1)return 1;return Math.min(Math.max(n,1/n),Math.max(1/t,t))}function nt(e,a,t,n,r){var{angle:i,ratio:o,x:s,y:l}=e,{width:d,height:c}=a,u=Ce(),f=Math.min(d,c)-2*n,h=Xd(a,t);if(!r)tt(u,Un(Ce(),2*(f/d)*h,2*(f/c)*h)),tt(u,Ii(Ce(),-i)),tt(u,Un(Ce(),1/o)),tt(u,Fi(Ce(),-s,-l));else tt(u,Fi(Ce(),s,l)),tt(u,Un(Ce(),o)),tt(u,Ii(Ce(),i)),tt(u,Un(Ce(),d/f/2/h,c/f/2/h));return u}function zi(e,a,t){var n=Nt(e,{x:Math.cos(a.angle),y:Math.sin(a.angle)},0),{x:r,y:i}=n;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/t.width}function Xa(e,a,t,n,r){var i=Math.floor(a/r*n),o=Math.floor(e.drawingBufferHeight/r-t/r*n);return[i,o]}var un={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Mi=new Int8Array(4),Hn=new Int32Array(Mi.buffer,0,1),Ni=new Float32Array(Mi.buffer,0,1),Yd=/^\s*rgba?\s*\(/,Kd=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function jn(e){var a=0,t=0,n=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in un)return jn(un[i]);if(e[0]==="#"){if(e.length===4)a=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(3),16);else a=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),n=parseInt(e.charAt(5)+e.charAt(6),16);if(e.length===9)r=parseInt(e.charAt(7)+e.charAt(8),16)/255}else if(Yd.test(e)){var o=e.match(Kd);if(o){if(a=+o[1],t=+o[2],n=+o[3],o[4])r=+o[4]}}return{r:a,g:t,b:n,a:r}}function Gi(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=jn(e),{r:n,g:r,b:i,a:o}=t;if(a)return[n/255*o,r/255*o,i/255*o,o];return[n/255,r/255,i/255,o]}var Mt={};for(zt in un)Mt[zt]=Pe(un[zt]),Mt[un[zt]]=Mt[zt];var zt;function Zd(e,a,t,n,r){if(Hn[0]=n<<24|t<<16|a<<8|e,r)Hn[0]=Hn[0]&4278190079;return Ni[0]}function Pe(e){if(e=e.toLowerCase(),typeof Mt[e]<"u")return Mt[e];var a=jn(e),{r:t,g:n,b:r,a:i}=a;i=i*255|0;var o=Zd(t,n,r,i,!0);return Mt[e]=o,o}function at(e,a){Ni[0]=Pe(e);var t=Hn[0];if(a)t=t|16777216;var n=t&255,r=t>>8&255,i=t>>16&255,o=t>>24&255;return[n,r,i,o]}function Gt(e){var a=e>>>8&255,t=e>>>16&255,n=e>>>24&255,r=e&255;return(r<<24|n<<16|t<<8|a)>>>0}function Ya(e,a,t,n){return(t<<24|a<<16|e<<8|n)>>>0}function Oi(e,a,t,n,r,i){var o=Xa(e,t,n,r,i),s=J(o,2),l=s[0],d=s[1],c=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,a),e.readPixels(l,d,1,1,e.RGBA,e.UNSIGNED_BYTE,c);var u=J(c,4),f=u[0],h=u[1],g=u[2],p=u[3];return[f,h,g,p]}function Bi(e){var a=jn(e),{r:t,g:n,b:r,a:i}=a,o=(t/255).toFixed(6),s=(n/255).toFixed(6),l=(r/255).toFixed(6),d=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(d,")")}function Qd(e,a){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var n=t.call(e,a||"default");if(typeof n!="object")return n;throw TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(e)}function Hi(e){var a=Qd(e,"string");return typeof a=="symbol"?a:a+""}function L(e,a,t){return(a=Hi(a))in e?Object.defineProperty(e,a,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[a]=t,e}function Wi(e,a){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);a&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,n)}return t}function O(e){for(var a=1;a<arguments.length;a++){var t=arguments[a]!=null?arguments[a]:{};a%2?Wi(Object(t),!0).forEach(function(n){L(e,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Wi(Object(t)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))})}return e}function K(e,a){if(!(e instanceof a))throw TypeError("Cannot call a class as a function")}function Ui(e,a){for(var t=0;t<a.length;t++){var n=a[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Hi(n.key),n)}}function Z(e,a,t){return a&&Ui(e.prototype,a),t&&Ui(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function vt(e){return vt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},vt(e)}function $i(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(a){}return($i=function(){return!!e})()}function Jd(e){if(e===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function eu(e,a){if(a&&(typeof a=="object"||typeof a=="function"))return a;if(a!==void 0)throw TypeError("Derived constructors may only return object or undefined");return Jd(e)}function oe(e,a,t){return a=vt(a),eu(e,$i()?Reflect.construct(a,t||[],vt(e).constructor):a.apply(e,t))}function Ka(e,a){return Ka=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,n){return t.__proto__=n,t},Ka(e,a)}function se(e,a){if(typeof a!="function"&&a!==null)throw TypeError("Super expression must either be null or a function");e.prototype=Object.create(a&&a.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),a&&Ka(e,a)}function tu(e){if(Array.isArray(e))return $n(e)}function nu(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function au(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function j(e){return tu(e)||nu(e)||Vn(e)||au()}function Q(e){return Q=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Q(e)}function Ue(e){return Q(e)==="object"&&e!==null&&"attribute"in e}function Za(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Qa(e){var a,t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,r=(a=e===null||e===void 0?void 0:e.color)!==null&&a!==void 0?a:{attribute:"color"};if(!Ue(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Bi(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:n,normalized:!0,source:s}],glsl:l}}function Vi(e,a){if(typeof e==="string"){var t=Gi(e).map(function(d){return d.toFixed(6)}),n=J(t,4),r=n[0],i=n[1],o=n[2],s=n[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(a),attributes:[{name:"a_".concat(a),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function rt(e){var a=e===null||e===void 0?void 0:e.color;if(a===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var n=Vi(a,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(n.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:n.attributes,needsNodeColors:n.needsNodeColors}}function cn(){var e=`
// Position at parameter t ∈ [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function hn(e){var a=e!==null&&e!==void 0?e:{},t=a.segments,n=t===void 0?32:t,r=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic Bézier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the Bézier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:n,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}function ji(e){return Q(e)==="object"&&"glsl"in e&&!("attributes"in e)}function qi(e){return Q(e)==="object"&&"glsl"in e&&!("attributes"in e)}var fn={shapes:[Za()],variables:{},layers:[Qa()],label:{},backdrop:{},labelAttachments:{}},Ot={paths:[cn(),hn()],extremities:[],variables:{},layers:[rt()],defaultHead:"none",defaultTail:"none",label:{}},qn=["nodes","topNodes"],Xn=["edges","topEdges"],Yn=[].concat(Xn,qn),Xi={nodes:fn,edges:Ot,depthLayers:j(Yn)};var ru=function(a){return a},iu=function(a){return a*a},ou=function(a){return a*(2-a)},su=function(a){if((a*=2)<1)return 0.5*a*a;return-0.5*(--a*(a-2)-1)},lu=function(a){return a*a*a},du=function(a){return--a*a*a+1},uu=function(a){if((a*=2)<1)return 0.5*a*a*a;return 0.5*((a-=2)*a*a+2)},cu=function(a){return a===0?0:Math.pow(2,10*(a-1))},hu=function(a){return a===1?1:1-Math.pow(2,-10*a)},fu=function(a){if(a===0)return 0;if(a===1)return 1;if(a<0.5)return Math.pow(2,10*(2*a-1))/2;return(2-Math.pow(2,-10*(2*a-1)))/2},Ja={linear:ru,quadraticIn:iu,quadraticOut:ou,quadraticInOut:su,cubicIn:lu,cubicOut:du,cubicInOut:uu,exponentialIn:cu,exponentialOut:hu,exponentialInOut:fu};function Kn(e){if(!e)return Ja.linear;if(typeof e==="function")return e;return Ja[e]}function tr(e){return Q(e)==="object"&&e!==null&&"attribute"in e}function Zi(e){return typeof e==="function"}function nr(e){return Q(e)==="object"&&e!==null&&"when"in e&&typeof e.when==="function"&&"then"in e}function ar(e){return Q(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function rr(e){return Q(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var gu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},pu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},vu={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Qi(e){return O(O({},gu),e)}function Ji(e){return O(O({},pu),e)}function ir(e){return O(O({},vu),e)}var mu={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},bu={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var it={nodes:O(O({},mu),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:O(O({},bu),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function or(e){return e}function yu(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function xu(e){return"dict"in e}function pn(e,a){if(typeof e==="string")return a[e]===!0;if(Array.isArray(e))return e.every(function(t){return a[t]===!0});if(Q(e)==="object"&&e!==null)return Object.entries(e).every(function(t){var n=J(t,2),r=n[0],i=n[1];return a[r]===i});return!1}function _u(e,a){var t=a[e.attribute];if(t===void 0)return e.defaultValue;return t}function Tu(e,a,t){var n,r,i,o,s=a[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var d=(n=e.minValue)!==null&&n!==void 0?n:l,c=(r=e.maxValue)!==null&&r!==void 0?r:l;if(c===d){var u;return(u=e.min)!==null&&u!==void 0?u:l}var f=(l-d)/(c-d);f=Math.max(0,Math.min(1,f));var h=Kn(e.easing);f=h(f);var g=(i=e.min)!==null&&i!==void 0?i:0,p=(o=e.max)!==null&&o!==void 0?o:1;return g+f*(p-g)}function Su(e,a){var t=a[e.attribute];if(t===void 0)return e.defaultValue;var n=String(t);if(n in e.dict)return e.dict[n];return e.defaultValue}function Eu(e,a,t){if(xu(e))return Su(e,a);if(yu(e))return Tu(e,a);return _u(e,a)}function sr(e,a){if(typeof e==="string")return!!a[e];if(Array.isArray(e))return e.every(function(t){return!!a[t]});if(Q(e)==="object"&&e!==null)return Object.entries(e).every(function(t){var n=J(t,2),r=n[0],i=n[1];return a[r]===i});return!1}function gn(e,a,t,n,r,i){if(e===null||e===void 0)return i;if(Q(e)!=="object"&&typeof e!=="function")return e;if(nr(e)){var o=e.when(a,t,n,r)?e.then:e.else;if(o===void 0)return i;return gn(o,a,t,n,r,i)}if(ar(e)){var s=pn(e.whenState,t)?e.then:e.else;if(s===void 0)return i;return gn(s,a,t,n,r,i)}if(rr(e)){var l=sr(e.whenData,a)?e.then:e.else;if(l===void 0)return i;return gn(l,a,t,n,r,i)}if(Zi(e)){var d=e(a,t,n,r);return d!==null&&d!==void 0?d:i}if(tr(e)){var c=Eu(e,a);return c!==null&&c!==void 0?c:i}return e}function Oe(e){if(e===null||e===void 0)return"static";if(nr(e))return"graph-state";if(ar(e)){var a=Oe(e.then),t=e.else!==void 0?Oe(e.else):"static";return Ie("item-state",Ie(a,t))}if(rr(e)){var n=Oe(e.then),r=e.else!==void 0?Oe(e.else):"static";return Ie(n,r)}if(Zi(e))return"graph-state";if(tr(e))return"static";return"static"}function Ie(e,a){if(e==="graph-state"||a==="graph-state")return"graph-state";if(e==="item-state"||a==="item-state")return"item-state";return"static"}function Zn(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var a=Array.isArray(e)?e:[e],t="static",n=null,r=null,i=G(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s){var l=s.cases;for(var d=0,c=Object.values(l);d<c.length;d++){var u=c[d];for(var f=0,h=Object.values(u);f<h.length;f++){var g=h[f];t=Ie(t,Oe(g))}}}else if("matchState"in s&&"cases"in s){t=Ie(t,"item-state");var p=s.cases;for(var m=0,v=Object.values(p);m<v.length;m++){var b=v[m];for(var x=0,_=Object.values(b);x<_.length;x++){var y=_[x];t=Ie(t,Oe(y))}}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=Ie(t,"item-state");var T=s.then;if(T&&Q(T)==="object")for(var D=0,R=Object.values(T);D<R.length;D++){var E=R[D];t=Ie(t,Oe(E))}var P=s.else;if(P&&Q(P)==="object")for(var S=0,A=Object.values(P);S<A.length;S++){var C=A[S];t=Ie(t,Oe(C))}}else if("whenData"in s){var w=s.then;if(w&&Q(w)==="object")for(var k=0,I=Object.values(w);k<I.length;k++){var F=I[k];t=Ie(t,Oe(F))}var M=s.else;if(M&&Q(M)==="object")for(var z=0,N=Object.values(M);z<N.length;z++){var H=N[z];t=Ie(t,Oe(H))}}else for(var W=0,X=Object.entries(s);W<X.length;W++){var V=J(X[W],2),Y=V[0],Se=V[1];if(dr.has(Y))continue;if(t=Ie(t,Oe(Se)),(Y==="x"||Y==="y")&&tr(Se)){var ce=Se.attribute;if(Y==="x"&&!n)n=ce;if(Y==="y"&&!r)r=ce}}}}catch(Ne){i.e(Ne)}finally{i.f()}return{dependency:t,xAttribute:n,yAttribute:r}}var Ke={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},lr={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:0.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},dr=new Set(["when","whenState","whenData","then","else"]),Yi=Object.keys(Ke),wu=Object.values(Ke),Ki=Object.keys(lr),Ru=Object.values(lr);function Bt(e,a,t,n,r,i,o){for(var s in a){var l;if(dr.has(s))continue;var d=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=gn(a[s],t,n,r,i,d)}if("depth"in a&&!("labelDepth"in a))e.labelDepth=e.depth}function eo(e,a,t,n,r,i,o){var s=G(a),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("matchData"in d&&"cases"in d){var c,u=String((c=t[d.matchData])!==null&&c!==void 0?c:""),f=d.cases;if(u in f)Bt(e,f[u],t,n,r,i,o)}else if("matchState"in d&&"cases"in d){var h,g=String((h=n[d.matchState])!==null&&h!==void 0?h:""),p=d.cases;if(g in p)Bt(e,p[g],t,n,r,i,o)}else if("when"in d&&"then"in d){var m=d.when;if(!m(t,n,r,i))continue;Bt(e,d.then,t,n,r,i,o)}else if("whenState"in d&&"then"in d){if(!pn(d.whenState,n))continue;Bt(e,d.then,t,n,r,i,o)}else if("whenData"in d&&"then"in d){if(!sr(d.whenData,t))continue;Bt(e,d.then,t,n,r,i,o)}else Bt(e,d,t,n,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Qn(e,a,t,n,r,i){var o=i||{},s=o;for(var l=0,d=Yi.length;l<d;l++)s[Yi[l]]=wu[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var c,u,f,h,g;return s.x=(c=a.x)!==null&&c!==void 0?c:0,s.y=(u=a.y)!==null&&u!==void 0?u:0,o.size=(f=a.size)!==null&&f!==void 0?f:10,o.color=(h=a.color)!==null&&h!==void 0?h:"#666",o.label=(g=a.label)!==null&&g!==void 0?g:"",o}var p=Array.isArray(e)?e:[e];return eo(s,p,a,t,n,r,Ke),o}function Jn(e,a,t,n,r,i){var o=i||{},s=o;for(var l=0,d=Ki.length;l<d;l++)s[Ki[l]]=Ru[l];if(!e){var c,u,f;return o.size=(c=a.size)!==null&&c!==void 0?c:1,o.color=(u=a.color)!==null&&u!==void 0?u:"#ccc",o.label=(f=a.label)!==null&&f!==void 0?f:"",o}var h=Array.isArray(e)?e:[e];if(eo(s,h,a,t,n,r,lr),typeof s.labelPosition==="number")s.labelPosition=void 0;return o}function Au(e,a,t){var n,r;if(e===void 0||e===null)return t;if(typeof e==="function")return(n=e(a))!==null&&n!==void 0?n:t;if(Q(e)==="object"&&"when"in e){var i,o=e,s=o.when(a),l=s?o.then:o.else;if(l===void 0)return t;if(typeof l==="function")return(i=l(a))!==null&&i!==void 0?i:t;return l!==null&&l!==void 0?l:t}if(Q(e)==="object"&&"whenState"in e){var d,c=e,u=pn(c.whenState,a),f=u?c.then:c.else;if(f===void 0)return t;if(typeof f==="function")return(d=f(a))!==null&&d!==void 0?d:t;return f!==null&&f!==void 0?f:t}return(r=e)!==null&&r!==void 0?r:t}function ur(e,a){var t={};if(!e)return t;var n=Array.isArray(e)?e:[e],r=G(n),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(a),l=s?o.then:o.else;if(l&&Q(l)==="object")er(t,l,a)}else if("whenState"in o&&"then"in o){var d=pn(o.whenState,a),c=d?o.then:o.else;if(c&&Q(c)==="object")er(t,c,a)}else er(t,o,a)}}catch(u){r.e(u)}finally{r.f()}return t}function er(e,a,t){for(var n=0,r=Object.entries(a);n<r.length;n++){var i=J(r[n],2),o=i[0],s=i[1];if(dr.has(o))continue;e[o]=Au(s,t)}}var vn=function(e){function a(){var t;return K(this,a),t=oe(this,a),t.rawEmitter=t,t}return se(a,e),Z(a)}(De);var cr=Xi;function hr(e,a){var t=a.size;if(t===0)return;var n=e.length;e.length+=t;var r=0;a.forEach(function(i){e[n+r]=i,r++})}function to(e){e=e||{};for(var a=0,t=arguments.length<=1?0:arguments.length-1;a<t;a++){var n=a+1<1||arguments.length<=a+1?void 0:arguments[a+1];if(!n)continue;Object.assign(e,n)}return e}function Wt(e,a){for(var t in a){if(!Object.prototype.hasOwnProperty.call(a,t))continue;if(a[t]!==e[t])return!0}return!1}function no(e,a){var t=e,n=a;for(var r in t){if(!Object.prototype.hasOwnProperty.call(t,r))continue;if(t[r]!==n[r])return!1}for(var i in n){if(!Object.prototype.hasOwnProperty.call(n,i))continue;if(n[i]!==t[i])return!1}return!0}function mt(e,a,t){if(t)e.add(a);else e.delete(a)}var ro=Ia(ea());var io={easing:"quadraticInOut",duration:150};function ot(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function fr(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function ta(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function gr(e,a,t){var n=e[a];if(!n)return;for(var r=0;r<n.length;r++){var i=n[r];if(t<i.offset||t>=i.offset+i.count)continue;if(i.count===1)n.splice(r,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,n.splice(r+1,0,{offset:o,count:s})}return}}function pr(e,a,t){if(!e[a]){e[a]=[{offset:t,count:1}];return}var n=e[a],r=n.length;for(var i=0;i<n.length;i++)if(t<n[i].offset){r=i;break}var o=r>0?n[r-1]:null,s=r<n.length?n[r]:null,l=o&&o.offset+o.count===t,d=s&&t+1===s.offset;if(l&&d)o.count+=1+s.count,n.splice(r,1);else if(l)o.count++;else if(d)s.offset--,s.count++;else n.splice(r,0,{offset:t,count:1})}function oo(e){if(!ro.default(e))throw Error("Sigma: invalid graph instance.")}function na(e){var a=J(e.x,2),t=a[0],n=a[1],r=J(e.y,2),i=r[0],o=r[1],s=Math.max(n-t,o-i),l=(n+t)/2,d=(o+i)/2;if(s===0||Math.abs(s)===1/0||isNaN(s))s=1;if(isNaN(l))l=0;if(isNaN(d))d=0;var c=function(f){return{x:0.5+(f.x-l)/s,y:0.5+(f.y-d)/s}};return c.applyTo=function(u){u.x=0.5+(u.x-l)/s,u.y=0.5+(u.y-d)/s},c.inverse=function(u){return{x:l+s*(u.x-0.5),y:d+s*(u.y-0.5)}},c.ratio=s,c}var aa={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(a){return[a]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use ⌘ + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function ra(e){if(typeof e.labelDensity!=="number"||e.labelDensity<0)throw Error("Settings: invalid `labelDensity`. Expecting a positive number.");var{minCameraRatio:a,maxCameraRatio:t}=e;if(typeof a==="number"&&typeof t==="number"&&t<a)throw Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function so(e){return to({},aa,e)}var Du=new Set(["italic","oblique"]),Lu=new Set(["bold","bolder","lighter"]);function ia(e){var a="normal",t="normal",n=e.trim(),r=n.split(/\s+/),i=0;for(var o=0;o<r.length;o++){var s=r[o].toLowerCase();if(Du.has(s))t=s,i=o+1;else if(Lu.has(s)||/^\d{3}$/.test(s))a=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||n,weight:a,style:t}}function Ut(e,a,t){var n=document.createElement(e);if(a)for(var r in a)n.style[r]=a[r];if(t)for(var i in t)n.setAttribute(i,t[i]);return n}function mn(){if(typeof window.devicePixelRatio<"u")return window.devicePixelRatio;return 1}function ku(e){var a=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!a&&!t)throw Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function vr(e){var a=0;return e.forEach(function(t){return a+=ku(t)}),a}function yo(e,a,t){var n=e==="VERTEX"?a.VERTEX_SHADER:a.FRAGMENT_SHADER,r=a.createShader(n);if(r===null)throw Error("loadShader: error while creating the shader");a.shaderSource(r,t),a.compileShader(r);var i=a.getShaderParameter(r,a.COMPILE_STATUS);if(!i){var o=a.getShaderInfoLog(r);throw a.deleteShader(r),Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return r}function br(e,a){return yo("VERTEX",e,a)}function yr(e,a){return yo("FRAGMENT",e,a)}function xr(e,a){var t=e.createProgram();if(t===null)throw Error("loadProgram: error while creating the program.");var n,r;for(n=0,r=a.length;n<r;n++)e.attachShader(t,a[n]);e.linkProgram(t);var i=e.getProgramParameter(t,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),Error("loadProgram: error while linking the program: ".concat(o))}return t}function lo(e){var{gl:a,buffer:t,program:n,vertexShader:r,fragmentShader:i}=e;a.deleteShader(r),a.deleteShader(i),a.deleteProgram(n),a.deleteBuffer(t)}function he(e){return e%1===0?e.toFixed(1):e.toString()}var ua=new Map,xo=new Map,Cu=0;function _o(e,a){var t,n=(t=e.variables)===null||t===void 0||(t=t[a.source||a.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,r=typeof n==="number"?n:typeof a.defaultValue==="number"?a.defaultValue:0;return he(r)}function ca(e,a,t){var n,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[a,t].concat(j(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return he((s=o.value)!==null&&s!==void 0?s:0)})),j(((n=e.attributes)!==null&&n!==void 0?n:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function Pu(e){var a,t=e.name,n=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((a=e.attributes)!==null&&a!==void 0?a:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(_o(e,o))}),i=[].concat(j(n),j(r));if(i.length>0)t+="#"+i.join("#");return t}function Iu(e){var a=Pu(e);if(!ua.has(a)){var t={},n=G(e.uniforms),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;if(i.type==="float"&&i.value!==void 0)t[i.name]=i.value}}catch(o){n.e(o)}finally{n.f()}ua.set(a,{shape:e,uniformValues:t,slug:a}),xo.set(a,Cu++)}return a}function Tn(e){var a;return(a=xo.get(e))!==null&&a!==void 0?a:-1}function To(e){var a=[],t=new Set,n=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=G(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(n.has(s.name))continue;n.add(s.name);var l=s.glsl;if(r.test(l))if(t.has("rotate2D"))l=l.replace(r,"");else t.add("rotate2D");a.push(l)}}catch(d){i.e(d)}finally{i.f()}return a.join(`
`)}function Fu(){return To(Array.from(ua.values()).map(function(e){return e.shape}))}function zu(e){var a=Array.from(ua.entries());if(a.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=a.map(function(n,r){var i=J(n,2),o=i[0],s=i[1].shape,l=ca(s,"uv","size",function(d){var c=d.name.replace(/^a_/,"");return e!==null&&e!==void 0&&e.has(c)?"g_".concat(c):_o(s,d)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function _r(e){return To(e)}function Sn(e){return j(new Map(e.flatMap(function(a){return a.uniforms}).map(function(a){return[a.name,a]})).values())}function Mu(e,a){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(u){return ca(u,"uv","size")},n=function(u){var f,h;return(f=u.inradiusFactorGLSL)!==null&&f!==void 0?f:he((h=u.inradiusFactor)!==null&&h!==void 0?h:1)};if(e.length===1){var r=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(r),`;
  context.inradiusFactor = `).concat(n(r),`;
}
`)}var i=e.map(function(c,u){return"    case ".concat(u,": // ").concat(c.name,`
      context.sdf = `).concat(t(c),`;
      context.inradiusFactor = `).concat(n(c),`;
      break;`)}).join(`
`),o=e[0],s="",l="shapeId";if(a&&a.length>1){var d=a.map(function(c,u){return"    case ".concat(c,": return ").concat(u,"; // ").concat(e[u].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(d,`
    default: return 0;
  }
}
`),l="globalToLocalShapeId(shapeId)"}return"".concat(s,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(l,`) {
`).concat(i,`
    default:
      context.sdf = `).concat(t(o),`;
      context.inradiusFactor = `).concat(n(o),`;
  }
}
`)}var $t={right:0,left:1,above:2,below:3,over:4},Vt=5,Tr=3,So=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Nu=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Eo=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Gu=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Ou=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Bu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Wu=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,wo=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Sr=2,Ze=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Sr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),yt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Sr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Uu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Sr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),jt=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Hu(e,a){var t=function(o){return ca(o,"uv","size")};if(e.length===1)return{code:uo(t(e[0])),multiShape:!1};var n=e.map(function(i,o){return"    case ".concat(a?a[o]:o,": return ").concat(t(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(uo("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function uo(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function $u(e,a){for(;!{}.hasOwnProperty.call(e,a)&&(e=vt(e))!==null;);return e}function mr(){return mr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,a,t){var n=$u(e,a);if(n){var r=Object.getOwnPropertyDescriptor(n,a);return r.get?r.get.call(arguments.length<3?e:t):r.value}},mr.apply(null,arguments)}function pe(e,a,t,n){var r=mr(vt(1&n?e.prototype:e),a,t);return 2&n&&typeof r=="function"?function(i){return r.apply(t,i)}:r}var Vu=1024,ju=1.5,Ro=-1,ha=function(){function e(a,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Vu;K(this,e),L(this,"texture",null),L(this,"dirty",!1),L(this,"dirtyRangeStart",1/0),L(this,"dirtyRangeEnd",-1),L(this,"indexMap",new Map),L(this,"freeIndices",[]),L(this,"nextIndex",0),this.gl=a,this.maxTextureSize=a.getParameter(a.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(n);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return Z(e,[{key:"computeTextureDimensions",value:function(t){var n=t*this.TEXELS_PER_ITEM,r=Math.min(n,this.maxTextureSize),i=Math.ceil(n/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(t<=this.capacity)return;var n=this.roundUpToPowerOfTwo(Math.ceil(t*ju)),r=this.gl,i=this.computeTextureDimensions(n),o=new Float32Array(i.width*i.height*4);if(o.set(this.data),this.texture)r.deleteTexture(this.texture);this.data=o,this.capacity=n,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}},{key:"allocate",value:function(t){var n=this.indexMap.get(t);if(n!==void 0)return n;var r;if(this.freeIndices.length>0)r=this.freeIndices.pop();else if(r=this.nextIndex++,r>=this.capacity)this.resize(r+1);return this.indexMap.set(t,r),r}},{key:"free",value:function(t){var n=this.indexMap.get(t);if(n===void 0)return;this.indexMap.delete(t),this.freeIndices.push(n);var r=n*this.TEXELS_PER_ITEM*4;for(var i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(n)}},{key:"getIndex",value:function(t){var n;return(n=this.indexMap.get(t))!==null&&n!==void 0?n:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!this.dirty||!this.texture)return;var t=this.gl,n=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i){var o=Math.floor(r/n),s=Math.floor((i-1)/n);for(var l=o;l<=s;l++){var d=l*n,c=Math.min(d+n,this.capacity*this.TEXELS_PER_ITEM),u=Math.max(r,d),f=Math.min(i,c);if(u<f){var h=u-d,g=f-u,p=this.data.subarray(u*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,h,l,g,1,t.RGBA,t.FLOAT,p)}}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"bind",value:function(t){var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){if(this.texture)this.gl.deleteTexture(this.texture),this.texture=null;this.indexMap.clear(),this.freeIndices=[]}}])}();function Fe(e){var a={},t={},n=0,r=G(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=G(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(!(c in a))a[c]=n,t[c]=d,n+=d.size}}catch(u){s.e(u)}finally{s.f()}}}catch(u){r.e(u)}finally{r.f()}return{floatsPerItem:n,texelsPerItem:Math.max(1,Math.ceil(n/4)),offsets:a,specs:t}}var fa=function(e){function a(t,n,r){var i;return K(this,a),i=oe(this,a,[t,n.texelsPerItem,r]),i.floatsPerItem=n.floatsPerItem,i}return se(a,e),Z(a,[{key:"updateAllAttributes",value:function(n,r){var i=this.indexMap.get(n);if(i===void 0)i=this.allocate(n);var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem);for(var l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(n,r){if(n>=this.capacity)this.resize(n+1);var i=n*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem);for(var s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(n)}}])}(ha);function ga(e,a,t){var n=[],r=new Set;for(var i=0;i<e.length;i++){var o=e[i],s=G(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(r.has(c))continue;r.add(c);var u=a.offsets[c];if(u===void 0)continue;var f=t===null||t===void 0?void 0:t.get(i);n.push({sourceKey:d.source||c,packedOffset:u,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue==="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue==="string"?d.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!==null&&f!==void 0&&f.getAttributeData)})}}catch(h){s.e(h)}finally{s.f()}}return n}function pa(e,a,t,n,r,i){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],d=l.packedOffset,c=void 0;if(l.hasLifecycleHook){var u=r.get(l.sourceIndex-i);if(c=u.getAttributeData(a,l.sourceKey),c===null)c=a[l.sourceKey]}else c=a[l.sourceKey];if(l.isColor){var f=typeof c==="string"?c:l.defaultColor||n,h=at(f),g=J(h,4),p=g[0],m=g[1],v=g[2],b=g[3];t[d]=p/255,t[d+1]=m/255,t[d+2]=v/255,t[d+3]=b/255}else if(l.size===1)t[d]=typeof c==="number"?c:typeof c==="boolean"?c?1:0:l.defaultNum;else{var x=Array.isArray(c)?c:null;if(x)for(var _=0;_<l.size;_++){var y;t[d+_]=(y=x[_])!==null&&y!==void 0?y:0}}}}var oa=["r","g","b","a"];function Ht(e,a){var{offsets:t,specs:n,texelsPerItem:r,floatsPerItem:i}=e,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var{varPrefix:s,baseTexelExpr:l,textureWidthUniform:d,textureSamplerUniform:c,outputPrefix:u}=a,f=u===void 0?"v_":u,h=[];h.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),h.push("");for(var g=0;g<r;g++)h.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(d,");")),h.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(c,", ").concat(s,"Coord").concat(g,", 0);"));h.push("");var p=[],m=function(){var _=b[v],y=n[_],T=t[_],D=Math.floor(T/4),R=T%4,E="".concat(s,"Texel").concat(D),P="".concat(s,"Texel").concat(D+1),S="".concat(s,"Fetched_").concat(_);if(y.size===1)h.push("  float ".concat(S," = ").concat(E,".").concat(oa[R],";"));else if(y.size===4&&R===0)h.push("  vec4 ".concat(S," = ").concat(E,";"));else{var A=R+y.size;if(A<=4){var C="vec".concat(y.size),w=oa.slice(R,A).join("");h.push("  ".concat(C," ").concat(S," = ").concat(E,".").concat(w,";"))}else{var k=y.size===4?"vec4":"vec".concat(y.size),I=oa.slice(R).map(function(z){return"".concat(E,".").concat(z)}),F=oa.slice(0,A-4).map(function(z){return"".concat(P,".").concat(z)}),M=[].concat(j(I),j(F)).join(", ");h.push("  ".concat(k," ").concat(S," = ").concat(k,"(").concat(M,");"))}}p.push("  ".concat(f).concat(_," = ").concat(S,";"))};for(var v=0,b=o;v<b.length;v++)m();return{fetchCode:h.join(`
`),varyingAssignments:p.join(`
`)}}function Er(e,a,t){if(!a||t.type==="sampler2D")return;switch(t.type){case"float":e.uniform1f(a,t.value);break;case"int":case"bool":e.uniform1i(a,t.value);break;case"vec2":e.uniform2fv(a,t.value);break;case"vec3":e.uniform3fv(a,t.value);break;case"vec4":e.uniform4fv(a,t.value);break;case"mat3":e.uniformMatrix3fv(a,!1,t.value);break;case"mat4":e.uniformMatrix4fv(a,!1,t.value);break}}var qu=L(L(L(L(L(L(L(L({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function co(e){var a=e.match(/^(#version[^\n]*\n)/);if(a)return a[1]+`#define PICKING_MODE
`+e.slice(a[1].length);return`#define PICKING_MODE
`+e}var xt=function(){function e(a,t,n){K(this,e),L(this,"floats",new Float32Array),L(this,"ints",new Uint32Array),L(this,"constantArray",new Float32Array),L(this,"capacity",0),L(this,"verticesCount",0),L(this,"bufferGeneration",0),L(this,"uploadedGeneration",new Map),L(this,"constantBufferGeneration",0),L(this,"uploadedConstantGeneration",new Map),L(this,"renderOffset",0),L(this,"renderCount",-1),L(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),L(this,"shadersLogged",!1),L(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=vr(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=n,this.normalProgram=this.getProgramInfo("normal",a,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",a,co(r.VERTEX_SHADER_SOURCE),co(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=vr(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return Z(e,[{key:"kill",value:function(){if(lo(this.normalProgram),this.pickProgram)lo(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,n,r,i,o){var s=n.createBuffer();if(s===null)throw Error("Program: error while creating the WebGL buffer.");var l=br(n,r),d=yr(n,i),c=xr(n,[l,d]),u={};this.UNIFORMS.forEach(function(g){var p=n.getUniformLocation(c,g);if(p)u[g]=p});var f={};this.ATTRIBUTES.forEach(function(g){f[g.name]=n.getAttribLocation(c,g.name)});var h;if(this.isInstanced){if(this.CONSTANT_ATTRIBUTES.forEach(function(g){f[g.name]=n.getAttribLocation(c,g.name)}),h=n.createBuffer(),h===null)throw Error("Program: error while creating the WebGL constant buffer.")}return{name:t,program:c,gl:n,frameBuffer:o,buffer:s,constantBuffer:h||{},uniformLocations:u,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(t){var n=this,r=0,{gl:i,buffer:o}=t;if(!this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;if(i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.floats.byteLength}}else{if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;if(i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.constantArray.byteLength}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var d;if(i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.floats.byteLength}}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var n=this;if(!this.isInstanced)this.ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t)});else this.CONSTANT_ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t,!1)}),this.ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t,!0)})}},{key:"bindAttribute",value:function(t,n,r,i){var o=qu[t.type];if(typeof o!=="number")throw Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=n.attributeLocations[t.name],l=n.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=!this.isInstanced?this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT:(i?this.ATTRIBUTES_ITEMS_COUNT:vr(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT;if(l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,d,r),this.isInstanced&&i)l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,n,r){var i=n.attributeLocations[t.name],o=n.gl;if(i!==-1){if(o.disableVertexAttribArray(i),this.isInstanced&&r)o.vertexAttribDivisor(i,0)}}},{key:"reallocate",value:function(t){if(t===this.capacity)return;this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(!this.isInstanced?this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT:this.capacity*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers()}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,n){var r;Er(n.gl,(r=n.uniformLocations[t.name])!==null&&r!==void 0?r:null,t)}},{key:"renderProgram",value:function(t,n){var{gl:r,program:i,isPicking:o}=n;if(o)r.disable(r.BLEND);else r.enable(r.BLEND);r.useProgram(i),this.setUniforms(t,n),this.drawWebGL(this.METHOD,n)}},{key:"render",value:function(t,n,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders"))this.shadersLogged=!0;if(this.hasNothingToRender())return;this.renderOffset=n!==null&&n!==void 0?n:0,this.renderCount=r!==null&&r!==void 0?r:-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}},{key:"drawWebGL",value:function(t,n){var r,i=n.gl,o=this.renderCount>=0?this.renderCount:this.capacity;if((r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats"))this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES;if(!this.isInstanced)i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES);else i.drawArraysInstanced(t,0,this.VERTICES,o)}}])}(),dt=2,En=7,Ao={below:0,above:1,left:2,right:3};function Xu(){var e=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048×2048 — matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(Ze,`
`).concat(yt,`
`).concat(jt,`
`).concat(wo,`
`).concat(Nu,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(dt.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size — never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return e}var Yu=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function Ku(e,a,t,n){var r,i,o=n.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Vt,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Xu(),u=Yu,f=function(h){function g(){var p;K(this,g);for(var m=arguments.length,v=Array(m),b=0;b<m;b++)v[b]=arguments[b];return p=oe(this,g,[].concat(v)),L(p,"totalCount",0),L(p,"bufferCapacity",0),p}return se(g,h),Z(g,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,{FLOAT:v,TRIANGLE_STRIP:b}=m;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:u,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,v){var b=this.floats,x=m*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(m,v){var{gl:b,uniformLocations:x}=v;b.uniformMatrix3fv(x.u_matrix,!1,m.matrix),b.uniform2f(x.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,m.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,m.sizeRatio),b.uniform1f(x.u_correctionRatio,m.correctionRatio),b.uniform1f(x.u_cameraAngle,m.cameraAngle),b.uniform1f(x.u_pixelRatio,m.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/d(m.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,m.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,m.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),b.uniform1i(x.u_atlasTexture,En)}},{key:"reallocateAttachments",value:function(m){if(this.totalCount=m,m>this.bufferCapacity)this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),pe(g,"reallocate",this,3)([this.bufferCapacity])}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,v){var b=v.gl;if(this.totalCount===0)return;b.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])}(xt);return L(f,"labelMargin",l),new f(e,a,t)}var st=5;function va(e,a){return[].concat(j(a),j(e.map(function(t){var n;return{attributes:(n=t.attributes)!==null&&n!==void 0?n:[]}})))}function qt(e,a){var t=Fe(va(e,a)),n=new Set(e.flatMap(function(d){var c;return(c=d.attributes)!==null&&c!==void 0?c:[]}).map(function(d){return d.name.replace(/^a_/,"")})),r={},i={},o=G(n),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=t.offsets[l],i[l]=t.specs[l]}}catch(d){o.e(d)}finally{o.f()}return O(O({},t),{},{offsets:r,specs:i})}function Zu(e,a){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),n=new Set,r=e.flatMap(function(h){return h.uniforms}).filter(function(h){if(t.has(h.name)||n.has(h.name))return!1;return n.add(h.name),!0}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),i=a.flatMap(function(h){return h.uniforms}).filter(function(h){if(t.has(h.name)||n.has(h.name))return!1;return n.add(h.name),!0}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=va(e,a),s=new Set,l=o.flatMap(function(h){return h.attributes}).filter(function(h){var g=h.name.replace(/^a_/,"");if(s.has(g))return!1;return s.add(g),!0}).map(function(h){var g=h.name.replace(/^a_/,""),p=h.size===1?"float":"vec".concat(h.size);return"out ".concat(p," v_").concat(g,";")}).join(`
`),d=Ht(Fe(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),{fetchCode:c,varyingAssignments:u}=d,f=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(r,`
`).concat(i,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(l,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Ze,`
`).concat(yt,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing — neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(c,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(u,`
}
`);return f}function Qu(e,a,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=a.map(function(g,p){var m="layer_".concat(g.name),v=[].concat(j(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),j(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(p+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(m,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(g){return g.uniforms}).filter(function(g){if(i.has(g.name)||o.has(g.name))return!1;return o.add(g.name),!0}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=a.flatMap(function(g){return g.uniforms}).filter(function(g){if(i.has(g.name)||o.has(g.name))return!1;return o.add(g.name),!0}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),d=new Set,c=va(e,a).flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");if(d.has(p))return!1;return d.add(p),!0}).map(function(g){var p=g.name.replace(/^a_/,""),m=g.size===1?"float":"vec".concat(g.size);return"in ".concat(m," v_").concat(p,";")}).join(`
`),u=_r(e),f=Mu(e,t),h=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(c,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(u,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(f,`

// Layer functions
`).concat(a.map(function(g){return g.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(r,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(n?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return h}function Ju(e,a){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(n){n.uniforms.forEach(function(r){return t.add(r.name)})}),a.forEach(function(n){n.uniforms.forEach(function(r){return t.add(r.name)})}),Array.from(t)}function ec(e){var a=WebGL2RenderingContext,{UNSIGNED_BYTE:t,FLOAT:n}=a;return[{name:"a_nodeIndex",size:1,type:n},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:n}]}function ho(e){var{shapes:a,layers:t,shapeGlobalIds:n,antialias:r}=e,i=r===void 0?!0:r;return{vertexShader:Zu(a,t),fragmentShader:Qu(a,t,n,i),uniforms:Ju(a,t),attributes:ec()}}function Do(e,a,t){var n=qt(e,a),r=n.specs;return Object.keys(r).map(function(i){return"flat ".concat(t," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function tc(e){var a,t,{shapes:n,layers:r,shapeGlobalIds:i}=e,o=Ht(qt(n,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=n.length===1?"float inradiusFactor = ".concat(he((a=n[0].inradiusFactor)!==null&&a!==void 0?a:1),";"):"float inradiusFactor = ".concat(he((t=n[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(n.map(function(d,c){var u,f=i?i[c]:c;return"    case ".concat(f,": inradiusFactor = ").concat(he((u=d.inradiusFactor)!==null&&u!==void 0?u:1),"; break;")}).join(`
`),`
    default: break;
  }`),l=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(Do(n,r,"out"),`

`).concat(Ze,`
`).concat(yt,`
`).concat(jt,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(So,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(s,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) — text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset — otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return l}function nc(e){var{shapes:a,layers:t,shapeGlobalIds:n}=e,r=_r(a),i=Sn(a).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(h){return ca(h,"nodeUV","1.0")},s;if(a.length===1)s="float nodeSdfNormalized = ".concat(o(a[0]),";");else{var l=a.map(function(f,h){var g=n?n[h]:h;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),d=o(a[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(d,`;
  }`)}var c=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,u=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(Do(a,t,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Gu,`
`).concat(Ou,`
`).concat(Bu,`
`).concat(Wu,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(c,`

  // Query the correct shape SDF based on shapeId
  `).concat(s,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return u}function ac(e){var a=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=G(Sn(e)),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;if(!a.includes(r.name))a.push(r.name)}}catch(i){t.e(i)}finally{t.f()}return a}function rc(e){return{vertexShader:tc(e),fragmentShader:nc(e),uniforms:ac(e.shapes)}}function ic(e,a,t,n){var r,i,o=n.label,s=o===void 0?{}:o,{shapes:l,layers:d,getAttributeTexture:c,shapeGlobalIds:u}=n;if(l.length===0)throw Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,h=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:d,shapeGlobalIds:u},p=rc(g),m=function(v){function b(){var x;K(this,b);for(var _=arguments.length,y=Array(_),T=0;T<_;T++)y[T]=arguments[T];return x=oe(this,b,[].concat(y)),L(x,"totalBackdropCount",0),L(x,"bufferCapacity",0),x}return se(b,v),Z(b,[{key:"getDefinition",value:function(){var _=WebGL2RenderingContext,{FLOAT:y,TRIANGLE_STRIP:T}=_;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:T,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_backdropColor",size:4,type:y},{name:"a_backdropShadowColor",size:4,type:y},{name:"a_backdropShadowBlur",size:1,type:y},{name:"a_backdropPadding",size:1,type:y},{name:"a_backdropBorderColor",size:4,type:y},{name:"a_backdropExtra",size:4,type:y},{name:"a_labelBoxOffset",size:2,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(_,y){var T=this.floats,D=this.STRIDE,R=_*D;T[R++]=y.nodeIndex,T[R++]=y.labelWidth,T[R++]=y.labelHeight,T[R++]=y.textHeight,T[R++]=$t[y.position],T[R++]=y.labelAngle,T[R++]=y.backdropColor[0],T[R++]=y.backdropColor[1],T[R++]=y.backdropColor[2],T[R++]=y.backdropColor[3],T[R++]=y.backdropShadowColor[0],T[R++]=y.backdropShadowColor[1],T[R++]=y.backdropShadowColor[2],T[R++]=y.backdropShadowColor[3],T[R++]=y.backdropShadowBlur,T[R++]=y.backdropPadding,T[R++]=y.backdropBorderColor[0],T[R++]=y.backdropBorderColor[1],T[R++]=y.backdropBorderColor[2],T[R++]=y.backdropBorderColor[3],T[R++]=y.backdropBorderWidth,T[R++]=y.backdropCornerRadius,T[R++]=y.backdropLabelPadding,T[R++]=y.backdropArea,T[R++]=y.labelBoxOffset[0],T[R++]=y.labelBoxOffset[1]}},{key:"setUniforms",value:function(_,y){var{gl:T,uniformLocations:D}=y;T.uniformMatrix3fv(D.u_matrix,!1,_.matrix),T.uniform1f(D.u_sizeRatio,_.sizeRatio),T.uniform1f(D.u_correctionRatio,_.correctionRatio),T.uniform1f(D.u_cameraAngle,_.cameraAngle),T.uniform2f(D.u_resolution,_.width*_.pixelRatio,_.height*_.pixelRatio),T.uniform1f(D.u_pixelRatio,_.pixelRatio),T.uniform1f(D.u_labelMargin,b.labelMargin),T.uniform1f(D.u_zoomLabelSizeRatio,1/h(_.zoomRatio)),T.uniform1f(D.u_labelPixelSnapping,_.labelPixelSnapping),T.uniform1i(D.u_nodeDataTexture,_.nodeDataTextureUnit),T.uniform1i(D.u_nodeDataTextureWidth,_.nodeDataTextureWidth),T.uniform1i(D.u_nodeFrameTexture,_.nodeFrameTextureUnit),T.uniform1i(D.u_nodeFrameTextureWidth,_.nodeFrameTextureWidth);var R=c();if(D.u_layerAttributeTexture&&R)R.bind(st),T.uniform1i(D.u_layerAttributeTexture,st),T.uniform1i(D.u_layerAttributeTextureWidth,R.getTextureWidth()),T.uniform1i(D.u_layerAttributeTexelsPerNode,R.getTexelsPerItem());var E=G(Sn(l)),P;try{for(E.s();!(P=E.n()).done;){var S=P.value;this.setTypedUniform(S,y)}}catch(A){E.e(A)}finally{E.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(_,y){var T=y.gl;if(this.totalBackdropCount===0)return;if(!this.isInstanced)T.drawArrays(_,0,this.totalBackdropCount*this.VERTICES);else T.drawArraysInstanced(_,0,this.VERTICES,this.totalBackdropCount)}},{key:"reallocate",value:function(_){if(this.totalBackdropCount=_,_>this.bufferCapacity)this.bufferCapacity=Math.max(_,Math.ceil(this.bufferCapacity*1.5)||10),pe(b,"reallocate",this,3)([this.bufferCapacity])}}])}(xt);return L(m,"labelMargin",f),new m(e,a,t)}var Lo=function(e){function a(){var t;K(this,a);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return t=oe(this,a,[].concat(r)),L(t,"totalCharacterCount",0),L(t,"bufferCapacity",0),t}return se(a,e),Z(a,[{key:"processLabel",value:function(n,r,i){if(i.hidden||!i.text)return 0;var o=i.text,s=o.length;for(var l=0;l<s;l++){var d=o[l];this.processCharacter(r+l,i,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(n,r){var i=r.gl;if(this.totalCharacterCount===0)return;if(!this.isInstanced)i.drawArrays(n,0,this.totalCharacterCount*this.VERTICES);else i.drawArraysInstanced(n,0,this.VERTICES,this.totalCharacterCount)}},{key:"reallocate",value:function(n){if(this.totalCharacterCount=n,n>this.bufferCapacity)this.bufferCapacity=Math.max(n,Math.ceil(this.bufferCapacity*1.5)||1000),pe(a,"reallocate",this,3)([this.bufferCapacity])}}])}(xt);function oc(){var e=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(Ze,`
`).concat(yt,`
`).concat(jt,`
`).concat(wo,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(So,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return e}var sc=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function lc(e,a,t,n){var r,i,o=n.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Vt,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=oc(),u=function(f){function h(){var g;K(this,h);for(var p=arguments.length,m=Array(p),v=0;v<p;v++)m[v]=arguments[v];return g=oe(this,h,[].concat(m)),L(g,"totalCount",0),L(g,"bufferCapacity",0),g}return se(h,f),Z(h,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=p;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:sc,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(p,m){var v=this.floats,b=this.ints,x=p*this.STRIDE;v[x++]=m.nodeIndex,b[x++]=m.id,v[x++]=m.color,v[x++]=m.labelWidth,v[x++]=m.labelHeight,v[x++]=m.textHeight,v[x++]=m.positionMode,v[x++]=m.labelAngle,v[x++]=m.padding}},{key:"setUniforms",value:function(p,m){var{gl:v,uniformLocations:b}=m;v.uniformMatrix3fv(b.u_matrix,!1,p.matrix),v.uniform1f(b.u_sizeRatio,p.sizeRatio),v.uniform1f(b.u_correctionRatio,p.correctionRatio),v.uniform1f(b.u_cameraAngle,p.cameraAngle),v.uniform2f(b.u_resolution,p.width*p.pixelRatio,p.height*p.pixelRatio),v.uniform1f(b.u_pixelRatio,p.pixelRatio),v.uniform1f(b.u_labelMargin,h.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/d(p.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,p.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,p.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,p.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,p.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(p,m){var v=m.gl;if(this.totalCount===0)return;v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(p){if(this.totalCount=p,p>this.bufferCapacity)this.bufferCapacity=Math.max(p,Math.ceil(this.bufferCapacity*1.5)||10),pe(h,"reallocate",this,3)([this.bufferCapacity])}}])}(xt);return L(u,"labelMargin",l),new u(e,a,t)}var He={fontSize:64,buffer:8,radius:24,cutoff:0.25,maxTextureSize:2048,debounceTimeout:100},bn=2,xn=100000000000000000000;function dc(e,a,t,n,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(n," ").concat(t," ").concat(e,"px ").concat(a),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function uc(e,a,t,n,r){var{ctx:i,canvasSize:o}=e,s=i.measureText(a),{width:l,actualBoundingBoxAscent:d,actualBoundingBoxDescent:c,actualBoundingBoxLeft:u,actualBoundingBoxRight:f}=s,h=Math.ceil(d),g=Math.ceil(u),p=Math.max(0,Math.min(o-t,Math.ceil(u)+Math.ceil(f))),m=Math.min(o-t,h+Math.ceil(c)),v=p+2*t,b=m+2*t,x=Math.max(v*b,0),_=new Uint8ClampedArray(x),y={data:_,width:v,height:b,glyphWidth:p,glyphHeight:m,glyphTop:h,glyphLeft:g,glyphAdvance:l};if(p===0||m===0)return y;var{gridInner:T,gridOuter:D}=e;i.clearRect(t,t,p,m),i.fillText(a,t+g,t+h);var R=i.getImageData(t,t,p,m);D.fill(xn,0,x),T.fill(0,0,x);for(var E=0;E<m;E++)for(var P=0;P<p;P++){var S=R.data[4*(E*p+P)+3]/255;if(S===0)continue;var A=(E+t)*v+P+t;if(S===1)D[A]=0,T[A]=xn;else{var C=0.5-S;D[A]=C>0?C*C:0,T[A]=C<0?C*C:0}}fo(D,0,0,v,b,v,e.f,e.v,e.z),fo(T,t,t,p,m,v,e.f,e.v,e.z);for(var w=0;w<x;w++){var k=Math.sqrt(D[w])-Math.sqrt(T[w]);_[w]=Math.round(255-255*(k/n+r))}return y}function fo(e,a,t,n,r,i,o,s,l){for(var d=a;d<a+n;d++)go(e,t*i+d,i,r,o,s,l);for(var c=t;c<t+r;c++)go(e,c*i+a,1,n,o,s,l)}function go(e,a,t,n,r,i,o){i[0]=0,o[0]=-xn,o[1]=xn,r[0]=e[a];for(var s=1,l=0,d=0;s<n;s++){r[s]=e[a+s*t];var c=s*s;do{var u=i[l];d=(r[s]-r[u]+c-u*u)/(s-u)/2}while(d<=o[l]&&--l>-1);l++,i[l]=s,o[l]=d,o[l+1]=xn}for(var f=0,h=0;f<n;f++){while(o[h+1]<f)h++;var g=i[h],p=f-g;e[a+f*t]=r[g]+p*p}}var bt=function(e){function a(){var t,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return K(this,a),t=oe(this,a),L(t,"fonts",new Map),L(t,"textures",[]),L(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),L(t,"pendingGlyphs",[]),L(t,"debounceTimer",null),t.options=O(O({},He),n),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return se(a,e),Z(a,[{key:"getFontKey",value:function(n){return"".concat(n.family,"-").concat(n.weight,"-").concat(n.style)}},{key:"registerFont",value:function(n){var r=this.getFontKey(n);if(this.fonts.has(r))return r;var i=dc(this.options.fontSize,n.family,n.weight,n.style,this.options.buffer);return this.fonts.set(r,{descriptor:n,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(n,r){var i=this.fonts.get(r);if(!i)throw Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=G(n),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.codePointAt(0);if(c===void 0)continue;if(!i.glyphs.has(c))this.pendingGlyphs.push({fontKey:r,charCode:c}),o=!0}}catch(u){s.e(u)}finally{s.f()}if(o)this.scheduleTextureGeneration()}},{key:"measureText",value:function(n,r){var i=this.fonts.get(r);if(!i)throw Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,{family:s,weight:l,style:d}=o;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(n).width}},{key:"getGlyph",value:function(n,r){var i=this.fonts.get(r);if(!i)return;return i.glyphs.get(n)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var n=0,r=G(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;n+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return n}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){if(this.debounceTimer)clearTimeout(this.debounceTimer),this.debounceTimer=null;this.generateTextures()}},{key:"destroy",value:function(){if(this.debounceTimer)clearTimeout(this.debounceTimer);this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var n=this;if(this.debounceTimer!==null)return;if(this.options.debounceTimeout===null)this.generateTextures();else this.debounceTimer=setTimeout(function(){n.debounceTimer=null,n.generateTextures()},this.options.debounceTimeout)}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length===0)return;var n=this.options,{maxTextureSize:r,buffer:i,radius:o,cutoff:s}=n,l=G(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var c=d.value,{fontKey:u,charCode:f}=c,h=this.fonts.get(u);if(!h||h.glyphs.has(f))continue;var g=String.fromCodePoint(f),p=uc(h.generator,g,i,o,s),{width:m,height:v}=p;if(this.cursor.x+m+bn>r)this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+bn,this.cursor.rowHeight=0;if(this.cursor.y+v+bn>r)this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r);var b=p.data,x=new Uint8ClampedArray(m*v*4);for(var _=0;_<b.length;_++){var y=_*4;x[y]=255,x[y+1]=255,x[y+2]=255,x[y+3]=b[_]}var T=new ImageData(x,m,v);this.ctx.putImageData(T,this.cursor.x,this.cursor.y);var D={charCode:f,width:p.glyphWidth,height:p.glyphHeight,bearingX:-p.glyphLeft-i,bearingY:p.glyphTop+i,advance:p.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};h.glyphs.set(f,D),this.cursor.x+=m+bn,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}catch(R){l.e(R)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(a.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}},{key:"finalizeCurrentTexture",value:function(){var n=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(n,Math.max(this.cursor.x,r?n:1)),o=Math.min(n,this.cursor.y+this.cursor.rowHeight+bn),s=this.ctx.getImageData(0,0,i,o);if(this.cursor.atlasIndex>=this.textures.length)this.textures.push(s);else this.textures[this.cursor.atlasIndex]=s}}])}(De);L(bt,"ATLAS_UPDATED_EVENT","atlasUpdated");var cc=He.fontSize;function hc(){var e=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,a=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(he(cc),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Ze,`
`).concat(yt,`
`).concat(jt,`
`).concat(Eo,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(e,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return a}function fc(){var e=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return e}function gc(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function pc(){return{vertexShader:hc(),fragmentShader:fc(),uniforms:gc()}}function vc(e,a,t,n){var r,i,o=n.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Vt,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=pc(),u=function(f){function h(g,p,m){var v,b,x,_;if(K(this,h),_=oe(this,h,[g,p,m]),L(_,"atlasTexture",null),L(_,"atlasNeedsUpdate",!1),L(_,"labelGlyphCache",new Map),_.atlasFontSize=He.fontSize*mn(),_.atlasManager=new bt({fontSize:_.atlasFontSize}),_.gamma=0.025,_.sdfBuffer=He.cutoff,_.atlasTexture=g.createTexture(),!_.atlasTexture)throw Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,_.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),_.atlasManager.on(bt.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0});var y={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return _.defaultFontKey=_.atlasManager.registerFont(y),_}return se(h,f),Z(h,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=p;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:b,UNIFORMS:c.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(p,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(p);return}var v=m.text,b=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],_=[],y=0,T=0,D=0,R=G(v),E;try{for(R.s();!(E=R.n()).done;){var P=E.value,S=P.codePointAt(0);if(S===void 0){x.push(void 0),_.push(y);continue}var A=this.atlasManager.getGlyph(S,b);if(x.push(A),_.push(y),A)y+=A.advance,T=Math.max(T,A.bearingY),D=Math.max(D,A.atlasHeight-A.bearingY)}}catch(C){R.e(C)}finally{R.f()}this.labelGlyphCache.set(p,{glyphs:x,xOffsets:_,totalWidth:y,totalHeight:T+D,verticalCenterOffset:(T-D)/2})}},{key:"processCharacter",value:function(p,m,v,b){var x=this.floats,_=this.STRIDE,y=p*_,T=this.labelGlyphCache.get(m.parentKey);if(!T||!T.glyphs[b]){for(var D=0;D<_;D++)x[y+D]=0;return}var R=T.glyphs[b],E=T.xOffsets[b],P=m.size/this.atlasFontSize,S=Pe(m.color),A=y;x[A++]=m.nodeIndex,x[A++]=(E+R.bearingX)*P,x[A++]=-R.bearingY*P,x[A++]=R.atlasWidth*P,x[A++]=R.atlasHeight*P,x[A++]=R.atlasX,x[A++]=R.atlasY,x[A++]=R.atlasWidth,x[A++]=R.atlasHeight,x[A++]=S,x[A++]=m.margin,x[A++]=$t[m.position],x[A++]=T.totalWidth*P,x[A++]=m.size,x[A++]=T.verticalCenterOffset*P,x[A++]=T.totalHeight*P,x[A++]=m.labelAngle}},{key:"processLabel",value:function(p,m,v){return this.prepareLabelGlyphs(p,v),pe(h,"processLabel",this,3)([p,m,v])}},{key:"updateAtlasTexture",value:function(){if(!this.atlasNeedsUpdate)return;var p=this.normalProgram.gl,m=this.atlasManager.getTextures();if(m.length===0)return;var v=m[0];p.bindTexture(p.TEXTURE_2D,this.atlasTexture),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,v.width,v.height,0,p.RGBA,p.UNSIGNED_BYTE,v.data),p.bindTexture(p.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}},{key:"setUniforms",value:function(p,m){var{gl:v,uniformLocations:b}=m;v.uniformMatrix3fv(b.u_matrix,!1,p.matrix),v.uniform1f(b.u_sizeRatio,p.sizeRatio),v.uniform1f(b.u_correctionRatio,p.correctionRatio),v.uniform1f(b.u_cameraAngle,p.cameraAngle),v.uniform2f(b.u_resolution,p.width*p.pixelRatio,p.height*p.pixelRatio);var x=this.atlasManager.getTextures();if(x.length>0)v.uniform2f(b.u_atlasSize,x[0].width,x[0].height);else v.uniform2f(b.u_atlasSize,1,1);if(v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0)v.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit);if(b.u_nodeDataTextureWidth!==void 0)v.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth);v.uniform1i(b.u_nodeFrameTexture,p.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,p.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,p.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/h.zoomToLabelSizeRatioFunction(p.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,p.labelPixelSnapping)}},{key:"renderProgram",value:function(p,m){if(this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush(),this.updateAtlasTexture();pe(h,"renderProgram",this,3)([p,m])}},{key:"registerFont",value:function(p){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:p,weight:m,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(p,m,v){var b=v||this.defaultFontKey;if(this.atlasManager.ensureGlyphs(p,b),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush();var x=0,_=0,y=0,T=G(p),D;try{for(T.s();!(D=T.n()).done;){var R=D.value,E=R.codePointAt(0);if(E===void 0)continue;var P=this.atlasManager.getGlyph(E,b);if(P)x+=P.advance,_=Math.max(_,P.bearingY),y=Math.max(y,P.atlasHeight-P.bearingY)}}catch(A){T.e(A)}finally{T.f()}var S=m/this.atlasFontSize;return{width:x*S,height:m,textHeight:(_+y)*S}}},{key:"ensureGlyphsReady",value:function(p,m){var v=m||this.defaultFontKey,b=G(p),x;try{for(b.s();!(x=b.n()).done;){var _=x.value;this.atlasManager.ensureGlyphs(_,v)}}catch(y){b.e(y)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var p=this.normalProgram.gl;if(this.atlasTexture)p.deleteTexture(this.atlasTexture),this.atlasTexture=null;this.atlasManager.destroy(),this.labelGlyphCache.clear(),pe(h,"kill",this,3)([])}}])}(Lo);return L(u,"labelMargin",l),L(u,"zoomToLabelSizeRatioFunction",d),new u(e,a,t)}var mc=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function bc(e,a,t){var n=_r(e),r=Sn(e).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=Hu(e,t),{code:o,multiShape:s}=i,l=qt(e,a),d=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),c=Ht(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),{fetchCode:u,varyingAssignments:f}=c,h=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(r,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(d,`

`).concat(Ze,`
`).concat(yt,`
`).concat(n,`
`).concat(o,`
`).concat(Eo,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(u,`
`).concat(f,`
  `).concat(s?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return h}var ko=function(){function e(a,t){K(this,e),L(this,"uniformLocations",{});var{shapes:n,layers:r,shapeGlobalIds:i}=t;if(n.length===0)throw Error("NodeLabelFramePass: at least one shape must be provided");this.gl=a,this.shapeUniforms=Sn(n),this.hasAttributeData=Object.keys(qt(n,r).offsets).length>0,this.vertexShader=br(a,bc(n,r,i)),this.fragmentShader=yr(a,mc),this.program=xr(a,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(j(this.shapeUniforms.map(function(v){return v.name}))),s=G(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;this.uniformLocations[d]=a.getUniformLocation(this.program,d)}}catch(v){s.e(v)}finally{s.f()}var c=e.FLOATS_PER_POINT*4;this.vao=a.createVertexArray(),this.buffer=a.createBuffer(),a.bindVertexArray(this.vao),a.bindBuffer(a.ARRAY_BUFFER,this.buffer);var u=G([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(u.s();!(f=u.n()).done;){var h=J(f.value,2),g=h[0],p=h[1],m=a.getAttribLocation(this.program,g);if(m>=0)a.enableVertexAttribArray(m),a.vertexAttribPointer(m,1,a.FLOAT,!1,c,p)}}catch(v){u.e(v)}finally{u.f()}a.bindVertexArray(null)}return Z(e,[{key:"run",value:function(t,n,r,i,o){if(n===0)return;var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,n*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;if(s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o){if(o.bind(st),l.u_layerAttributeTexture)s.uniform1i(l.u_layerAttributeTexture,st);if(l.u_layerAttributeTextureWidth)s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth());if(l.u_layerAttributeTexelsPerNode)s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem())}var d=G(this.shapeUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Er(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,n),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])}();L(ko,"FLOATS_PER_POINT",3);function Co(e,a,t,n,r){var i,o=n.label,s=o===void 0?{}:o,l=n.shapes;if(l.length===0)throw Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},c=[],u;l.forEach(function(D,R){var E=Iu(D);if(R===0)u=E;d[D.name]=R,c[R]=Tn(E)});var f=j(n.layers),h=ho({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:r}),g=vc(e,null,t,{label:s}),p=ic(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return T.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?c:void 0}),m=lc(e,a,t,{label:s}),v=n.labelAttachments&&Object.keys(n.labelAttachments).length>0?Ku(e,null,t,{label:s}):null,b=new ko(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0}),x=va(l,f),_=Fe(x),y=(i=function(D){function R(E,P,S){var A;K(this,R),A=oe(this,R,[E,P,S]),L(A,"layerLifecycles",new Map),L(A,"layersNeedingRegeneration",new Set),L(A,"attrDescriptors",[]),A._pickingBuffer=P;var C=y.layerTextures.get(E);if(!C)C=new fa(E,_),y.layerTextures.set(E,C);A.layerAttributeTexture=C;var w=y.textureRefCounts.get(E)||0;y.textureRefCounts.set(E,w+1),A.packedAttributeData=new Float32Array(_.floatsPerItem),f.forEach(function(I,F){if(I.lifecycle){var M={gl:E,renderer:{refresh:function(){return S.refresh()}},getUniformLocation:function(H){return E.getUniformLocation(A.normalProgram.program,H)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(F)},requestRefresh:function(){S.refresh()}},z=I.lifecycle(M);A.layerLifecycles.set(F,z)}}),A.layerLifecycles.forEach(function(I){var F;(F=I.init)===null||F===void 0||F.call(I)});var k=new Map;return A.layerLifecycles.forEach(function(I,F){if(I.getAttributeData)k.set(F,I)}),A.attrDescriptors=ga(x,_,k),A}return se(R,D),Z(R,[{key:"getDefinition",value:function(){var P=WebGL2RenderingContext,{FLOAT:S,TRIANGLE_STRIP:A}=P;return{VERTICES:4,VERTEX_SHADER_SOURCE:h.vertexShader,FRAGMENT_SHADER_SOURCE:h.fragmentShader,METHOD:A,UNIFORMS:h.uniforms,ATTRIBUTES:h.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var P=this;if(this.layersNeedingRegeneration.size===0)return;f=f.map(function(F,M){if(P.layersNeedingRegeneration.has(M)){var z=P.layerLifecycles.get(M);if(z!==null&&z!==void 0&&z.regenerate){var N=z.regenerate();return O(O({},N),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),h=ho({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var S=this.normalProgram.gl,A=this.normalProgram,{program:C,buffer:w,vertexShader:k,fragmentShader:I}=A;S.deleteProgram(C),S.deleteBuffer(w),S.deleteShader(k),S.deleteShader(I),this.normalProgram=this.getProgramInfo("normal",S,h.vertexShader,h.fragmentShader,this._pickingBuffer)}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(P,S,A,C){var w=S*this.STRIDE;if(A.visibility==="hidden"){for(var k=w+this.STRIDE;w<k;w++)this.floats[w]=0;this.floats[S*this.STRIDE]=Ro;return}this.processVisibleItem(Gt(P),w,A,C)}},{key:"processVisibleItem",value:function(P,S,A,C){var w,k=this.floats,I=this.ints;if(k[S++]=C,I[S++]=P,k[S++]=(w=A.opacity)!==null&&w!==void 0?w:1,_.floatsPerItem===0)return;var F=this.packedAttributeData;pa(this.attrDescriptors,A,F,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(C,F)}},{key:"setUniforms",value:function(P,S){var A=this,{gl:C,uniformLocations:w}=S;if(w.u_matrix)C.uniformMatrix3fv(w.u_matrix,!1,P.matrix);if(w.u_sizeRatio)C.uniform1f(w.u_sizeRatio,P.sizeRatio);if(w.u_correctionRatio)C.uniform1f(w.u_correctionRatio,P.correctionRatio);if(w.u_pickingPadding)C.uniform1f(w.u_pickingPadding,P.nodePickingPadding);if(w.u_cameraAngle)C.uniform1f(w.u_cameraAngle,P.cameraAngle);if(w.u_nodeDataTexture)C.uniform1i(w.u_nodeDataTexture,P.nodeDataTextureUnit);if(w.u_nodeDataTextureWidth)C.uniform1i(w.u_nodeDataTextureWidth,P.nodeDataTextureWidth);if(w.u_layerAttributeTexture)this.layerAttributeTexture.bind(st),C.uniform1i(w.u_layerAttributeTexture,st);if(w.u_layerAttributeTextureWidth)C.uniform1i(w.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth());if(w.u_layerAttributeTexelsPerNode)C.uniform1i(w.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem());l.forEach(function(k){k.uniforms.forEach(function(I){A.setTypedUniform(I,S)})}),f.forEach(function(k){k.uniforms.forEach(function(I){A.setTypedUniform(I,S)})})}},{key:"render",value:function(P,S,A){this.maybeRegenerateShaders(),pe(R,"render",this,3)([P,S,A])}},{key:"renderProgram",value:function(P,S){var{gl:A,program:C}=S;if(A.useProgram(C),S===this.normalProgram)this.layerLifecycles.forEach(function(w){var k;(k=w.beforeRender)===null||k===void 0||k.call(w)});pe(R,"renderProgram",this,3)([P,S])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var C;(C=A.kill)===null||C===void 0||C.call(A)}),this.layerLifecycles.clear();var P=this.normalProgram.gl,S=(y.textureRefCounts.get(P)||1)-1;if(S<=0)this.layerAttributeTexture.kill(),y.layerTextures.delete(P),y.textureRefCounts.delete(P);else y.textureRefCounts.set(P,S);pe(R,"kill",this,3)([])}}])}(xt),L(i,"layerTextures",new WeakMap),L(i,"textureRefCounts",new WeakMap),i),T=new y(e,null,t);return{nodeProgram:T,labelProgram:g,backdropProgram:p,labelBackgroundProgram:m,attachmentProgram:v,framePass:b,shapeSlug:u,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?c:void 0}}var lt=6;function wn(e){var{offsets:a,specs:t,floatsPerItem:n}=e,r=Object.keys(a);if(r.length===0||n===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(h){var g=t[h].size===1?"float":"vec".concat(t[h].size);return"".concat(g," v_").concat(h,";")}),l=s.map(function(h){return"out ".concat(h)}).join(`
`),d=s.map(function(h){return"in ".concat(h)}).join(`
`),c=Ht(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),{fetchCode:u,varyingAssignments:f}=c;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:u,varyingAssignments:f}}function yc(e){return`
float findSourceClampT_`.concat(e,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function xc(e){return`
float findTargetClampT_`.concat(e,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function Po(e){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(e,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(e,`_position(t1, source, target);
  vec2 p2 = path_`).concat(e,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(e,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(e,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function _c(e){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(e,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(e,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(e,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function Tc(e){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(e,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(e,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(e,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(e,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function Sc(e){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(e,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(e,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(e,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(e,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function Ec(e){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(e,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(e,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(e,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(e,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function sa(e,a){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(a,"\\s*\\("));return t.test(e)}function Io(e,a){var t=[];if(!sa(a,"path_".concat(e,"_length")))t.push(_c(e));if(!sa(a,"path_".concat(e,"_closest_t")))t.push(Tc(e));if(!sa(a,"path_".concat(e,"_distance")))t.push(Sc(e));if(!sa(a,"path_".concat(e,"_t_at_distance")))t.push(Ec(e));if(t.length>0)return`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`));return""}function Fo(e){var a,t,n,{paths:r,layers:i}=e,o=(a=e.extremities)!==null&&a!==void 0?a:[];if(r.length===0)throw Error("At least one path is required in 'paths'");if(i.length===0)throw Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(n=e.defaultTail)!==null&&n!==void 0?n:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var zo=WebGL2RenderingContext,{FLOAT:_n,UNSIGNED_BYTE:po}=zo;function wc(e,a,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(n);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),a.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function wr(e){var a=new Set,t=[],n=G(e),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;if(!a.has(i.name))a.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(Po(i.name)),t.push(Io(i.name,i.glsl))}}catch(o){n.e(o)}finally{n.f()}return t.join(`

`)}function Rc(e){var a=[],t=G(e),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;a.push("// Extremity: ".concat(r.name)),a.push(r.glsl)}}catch(i){t.e(i)}finally{t.f()}return a.join(`

`)}var Ac=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Dc(e,a){var{queryName:t,pathFunc:n,returnType:r,params:i,args:o}=a;if(e.length===1)return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(o,`);
}`);var s=e.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(n,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(o,`);
  }
}`)}function Rr(e){return Ac.map(function(a){return Dc(e,a)}).join(`

`)}function Lc(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var a=e.map(function(t,n){return"    case ".concat(n,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(a,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function kc(e){var a=[],t=G(e),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;a.push(yc(r.name)),a.push(xc(r.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return a.join(`

`)}function Cc(e,a,t,n,r){var i=Fe([].concat(j(e),j(t))),o=wn(i),s=qt(n,r),l=Object.keys(s.offsets),d=function(D){var R=s.specs[D].size;return R===1?"float":"vec".concat(R)},c=l.map(function(T){return"".concat(d(T)," v_source_").concat(T,`;
`).concat(d(T)," v_target_").concat(T,";")}).join(`
`),u=Ht(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Ht(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),h=l.map(function(T){return"".concat(d(T)," g_").concat(T,";")}).join(`
`),g=l.map(function(T){return"  g_".concat(T," = v_source_").concat(T,";")}).join(`
`),p=l.map(function(T){return"  g_".concat(T," = v_target_").concat(T,";")}).join(`
`),m=new Set,v=[],b=function(D){if(!m.has(D.name))m.add(D.name),v.push("uniform ".concat(D.type," ").concat(D.name,";"))};e.forEach(function(T){return T.uniforms.forEach(b)}),a.forEach(function(T){return T.uniforms.forEach(b)});var x=a.map(function(T){return he(T.widthFactor)}).join(", "),_=Math.max.apply(Math,j(e.map(function(T){return T.minBodyLengthRatio||0}))),y=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(o.uniformDeclarations,`

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(v.join(`
`),`

// Path attribute varyings — assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings — read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(c,`
`).concat(h,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Ze,`
`).concat(yt,`

// Shape SDFs for node boundary clamping
`).concat(Fu(),`
`).concat(zu(new Set(l)),`

// Path functions
`).concat(wr(e),`
`).concat(Rr(e),`
`).concat(kc(e),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Fetch node shape attributes for both endpoints
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`
`).concat(f.fetchCode,`
`).concat(f.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(he(_),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(g,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(p,`
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps — not the ungated boundary ones above — so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(g,`
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(p,`
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return y}var la=0,vo=1,da=2;function Pc(e,a,t){var n=[];if(t)n.push([la,0,-1],[la,0,1]),n.push([la,1,-1],[la,1,1]);for(var r=0;r<=e;r++){var i=r/e;n.push([vo,i,-1],[vo,i,1])}if(a)n.push([da,0,-1],[da,0,1]),n.push([da,1,-1],[da,1,1]);return{data:n,attributes:[{name:"a_zone",size:1,type:_n},{name:"a_zoneT",size:1,type:_n},{name:"a_side",size:1,type:_n}],verticesPerEdge:n.length}}function Ic(e,a,t,n){var r=Fe([].concat(j(e),j(t))),i=wn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(v){if(!o.has(v.name)&&!s.has(v.name))s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";"))};e.forEach(function(m){return m.uniforms.forEach(d)}),a.forEach(function(m){return m.uniforms.forEach(d)}),t.forEach(function(m){return m.uniforms.forEach(d)});var c=n.map(function(m){var v=m.size===1?"float":"vec".concat(m.size);return"in ".concat(v," ").concat(m.name,";")}).join(`
`),u=a.map(function(m){return he(m.widthFactor)}).join(", "),f=Math.max.apply(Math,j(e.map(function(m){return m.minBodyLengthRatio||0}))),h=t.some(function(m){return m.needsNodeColors}),g=e.some(function(m){return m.needsNodeSize}),p=`#version 300 es

// Constant attributes (per vertex)
`.concat(c,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(i.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(g?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(h?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(i.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(u,`);

// All path functions
`).concat(wr(e),`

// Path selector functions
`).concat(Rr(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Ze,`
`).concat(h?Uu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(jt,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing —
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(i.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(i.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(g?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(h?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(he(f),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity → body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return p}function Fc(e,a,t,n){var r=Fe([].concat(j(e),j(t))),i=wn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(b){if(!o.has(b.name)&&!s.has(b.name))s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";"))};e.forEach(function(v){return v.uniforms.forEach(d)}),a.forEach(function(v){return v.uniforms.forEach(d)}),t.forEach(function(v){return v.uniforms.forEach(d)});var c=a.map(function(v){var b;return he((b=v.baseRatio)!==null&&b!==void 0?b:0.5)}).join(", "),u=function(b){var x,_;return a.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):he((x=(_=a[0])===null||_===void 0?void 0:_.baseRatio)!==null&&x!==void 0?x:0.5)},f=a.some(function(v){return!Ue(v.length)?v.length>0:!0}),h=t.some(function(v){return v.needsNodeColors}),g=e.some(function(v){return v.needsNodeSize}),p=t.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
  color = blendOver(color, layer_`).concat(v.name,"(context));")}).join(`

`),m=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(g?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(h?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(i.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(a.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(a.length,"] = float[](").concat(c,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(wr(e),`

// Path selector functions
`).concat(Rr(e),`

// All extremity functions
`).concat(Rc(a),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Lc(a),`

// Layer functions
`).concat(t.map(function(v){return v.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(e.every(function(v){return v.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:e.every(function(v){return!v.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(e.filter(function(v){return v.linearParameterization}).map(function(v){return"v_pathId == ".concat(e.indexOf(v))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(f?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(u("v_headId"),`;
  float tailBaseRatio = `).concat(u("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(n?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(p,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function zc(e,a,t){var n=!Ue(a.length)?a.length>0:!0,r=!Ue(t.length)?t.length>0:!0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Pc(e.segments,n,r)}function mo(e){var a,t=Fo(e),{paths:n,extremities:r,layers:i}=t,o=(a=e.antialias)!==null&&a!==void 0?a:!0,s=new Map,l=new Map,d=new Map,c=G(n),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,h=G(r),g;try{for(h.s();!(g=h.n()).done;){var p=g.value,m=G(r),v;try{for(m.s();!(v=m.n()).done;){var b=v.value,x="".concat(f.name,":").concat(p.name,":").concat(b.name),_=zc(f,p,b);s.set(x,_.verticesPerEdge),l.set(x,_.data);var y=G(_.attributes),T;try{for(y.s();!(T=y.n()).done;){var D=T.value;if(!d.has(D.name))d.set(D.name,D)}}catch(V){y.e(V)}finally{y.f()}}}catch(V){m.e(V)}finally{m.f()}}}catch(V){h.e(V)}finally{h.f()}}}catch(V){c.e(V)}finally{c.f()}var R=Array.from(d.values()),E={};R.forEach(function(V,Y){E[V.name]=Y});var P=0,S="",A=G(s),C;try{for(A.s();!(C=A.n()).done;){var w=J(C.value,2),k=w[0],I=w[1];if(I>P)P=I,S=k}}catch(V){A.e(V)}finally{A.f()}var F=l.get(S)||[],M=S.split(":"),z=J(M,1),N=z[0],H=n.find(function(V){return V.name===N}),W=[];if(H!==null&&H!==void 0&&H.generateConstantData)W=H.generateConstantData().attributes;else W=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var X=F.map(function(V){var Y=Array(R.length).fill(0);return W.forEach(function(Se,ce){var Ne=E[Se.name];if(Ne!==void 0&&ce<V.length)Y[Ne]=V[ce]}),Y});return{vertexShader:Ic(n,r,i,R),fragmentShader:Fc(n,r,i,o),uniforms:wc(n,r,i),attributes:Mc(),verticesPerEdge:P,constantData:X,constantAttributes:R,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Mc(e,a,t){return[{name:"a_edgeIndex",size:1,type:_n},{name:"a_color",size:4,type:po,normalized:!0},{name:"a_id",size:4,type:po,normalized:!0},{name:"a_opacity",size:1,type:_n}]}var Nc=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Gc=function(){function e(a,t){K(this,e),L(this,"uniformLocations",{});var{paths:n,extremities:r,layers:i,nodeShapes:o,nodeLayers:s}=t;this.gl=a,this.hasAttributeData=Fe([].concat(j(n),j(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(qt(o,s).offsets).length>0,this.vertexShader=br(a,Cc(n,r,i,o,s)),this.fragmentShader=yr(a,Nc),this.program=xr(a,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var d=0,c=[].concat(j(n),j(r));d<c.length;d++){var u=c[d],f=G(u.uniforms),h;try{for(f.s();!(h=f.n()).done;){var g=h.value;if(l.has(g.name))continue;l.add(g.name),this.customUniforms.push(g)}}catch(x){f.e(x)}finally{f.f()}}var p=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(j(this.customUniforms.map(function(x){return x.name}))),m=G(p),v;try{for(m.s();!(v=m.n()).done;){var b=v.value;this.uniformLocations[b]=a.getUniformLocation(this.program,b)}}catch(x){m.e(x)}finally{m.f()}this.vao=a.createVertexArray()}return Z(e,[{key:"run",value:function(t,n,r,i,o){if(r===0)return;var s=this.gl,l=this.uniformLocations;if(s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio)s.uniform1f(l.u_sizeRatio,t.sizeRatio);if(l.u_correctionRatio)s.uniform1f(l.u_correctionRatio,t.correctionRatio);if(l.u_cameraAngle)s.uniform1f(l.u_cameraAngle,t.cameraAngle);if(l.u_minEdgeThickness)s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness);if(l.u_nodeDataTexture)s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit);if(l.u_nodeDataTextureWidth)s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth);if(l.u_edgeDataTexture)s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit);if(l.u_edgeDataTextureWidth)s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth);if(l.u_frameTextureWidth)s.uniform1f(l.u_frameTextureWidth,n.getTextureWidth());if(l.u_frameTextureHeight)s.uniform1f(l.u_frameTextureHeight,n.getTextureHeight());if(this.hasAttributeData&&i){if(i.bind(lt),l.u_edgeAttributeTexture)s.uniform1i(l.u_edgeAttributeTexture,lt);if(l.u_edgeAttributeTextureWidth)s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth());if(l.u_edgeAttributeTexelsPerEdge)s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())}if(this.hasNodeAttributeData&&o){if(o.bind(st),l.u_layerAttributeTexture)s.uniform1i(l.u_layerAttributeTexture,st);if(l.u_layerAttributeTextureWidth)s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth());if(l.u_layerAttributeTexelsPerNode)s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem())}var d=G(this.customUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Er(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}n.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])}();function yn(e,a,t,n,r,i){if(e.length===1)return"".concat(n," ").concat(a,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(n," ").concat(a,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var Oc=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function Bc(e,a){var t=he(e),n=he(a);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(n,") return (ratio - ").concat(t,") / (").concat(n," - ").concat(t,`);
  return 1.0;
}
`)}var Wc=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Uc=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;function Mo(e){var{paths:a,minVisibilityThreshold:t,fullVisibilityThreshold:n}=e,r=a.some(function(s){return s.hasSharpCorners}),i=a.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Po(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Io(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(Ze,`
`).concat(jt,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(yn(a,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(yn(a,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(yn(a,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(yn(a,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(yn(a,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Oc,`
`).concat(Bc(t,n),`
`).concat(Wc,`
`).concat(Uc,`
`)}var Hc=He.fontSize,$c=new Map,No=24,bo=(No+1)*2;function Vc(e){var{paths:a,fontSizeMode:t,headLengthRatio:n,tailLengthRatio:r,minVisibilityThreshold:i,fullVisibilityThreshold:o,keepUpright:s}=e,l=t==="scaled",d=rt(),c=Fe([].concat(j(a),[d])),u=wn(c),f=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(l?"uniform float u_zoomSizeRatio;":"",`

`).concat(u.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(he(Hc),`;
const float HEAD_RATIO = `).concat(he(n),`;
const float TAIL_RATIO = `).concat(he(r),`;
const int RIBBON_SEGMENTS = `).concat(No,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(u.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Mo({paths:a,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(l?`float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`,`
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(s?"screenDir":"1.0",`;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return f}var jc=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function qc(e,a,t,n){var r=n.shaderConfig,{paths:i,fontSizeMode:o}=r;if(i.length===0)throw Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=rt(),l=Fe([].concat(j(i),[s])),d=ga([].concat(j(i),[s]),l),c=Vc(r),u=function(f){function h(g,p,m){var v;return K(this,h),v=oe(this,h,[g,p,m]),L(v,"totalCount",0),L(v,"bufferCapacity",0),L(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new fa(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return se(h,f),Z(h,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=p,x=[];for(var _=0;_<bo;_++)x.push([_]);var y=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];if(o==="scaled")y.push("u_zoomSizeRatio");if(l.floatsPerItem>0)y.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge");return{VERTICES:bo,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:jc,METHOD:b,UNIFORMS:y,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:x}}},{key:"processEdgeLabelBackground",value:function(p,m,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(m);var x=this.packedAttributeData;pa(d,v.edgeAttributes,x,"",$c,0),this.edgeAttributeTexture.updateAllAttributes(m,x)}var _=this.floats,y=this.ints,T=p*this.STRIDE;_[T++]=v.edgeIndex,_[T++]=b,_[T++]=v.baseFontSize,_[T++]=v.totalTextWidth,_[T++]=v.positionMode,_[T++]=v.margin,_[T++]=v.padding,_[T++]=v.color,y[T++]=v.id}},{key:"setUniforms",value:function(p,m){var{gl:v,uniformLocations:b}=m;if(v.uniformMatrix3fv(b.u_matrix,!1,p.matrix),v.uniform1f(b.u_sizeRatio,p.sizeRatio),v.uniform1f(b.u_correctionRatio,p.correctionRatio),v.uniform1f(b.u_pixelRatio,p.pixelRatio),v.uniform1f(b.u_cameraAngle,p.cameraAngle),v.uniform2f(b.u_resolution,p.width,p.height),b.u_nodeDataTexture!==void 0)v.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit);if(b.u_nodeDataTextureWidth!==void 0)v.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth);if(b.u_edgeDataTexture!==void 0)v.uniform1i(b.u_edgeDataTexture,p.edgeDataTextureUnit);if(b.u_edgeDataTextureWidth!==void 0)v.uniform1i(b.u_edgeDataTextureWidth,p.edgeDataTextureWidth);if(b.u_edgeFrameTexture!==void 0)v.uniform1i(b.u_edgeFrameTexture,p.edgeFrameTextureUnit);if(b.u_edgeFrameTextureWidth!==void 0)v.uniform1i(b.u_edgeFrameTextureWidth,p.edgeFrameTextureWidth);if(o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(p.zoomRatio))}if(this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0)this.edgeAttributeTexture.bind(lt),v.uniform1i(b.u_edgeAttributeTexture,lt),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())}},{key:"renderProgram",value:function(p,m){if(this.edgeAttributeTexture&&l.floatsPerItem>0)this.edgeAttributeTexture.upload();pe(h,"renderProgram",this,3)([p,m])}},{key:"kill",value:function(){if(this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;pe(h,"kill",this,3)([])}},{key:"drawWebGL",value:function(p,m){var v=m.gl;if(this.totalCount===0)return;v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(p){if(this.totalCount=p,p>this.bufferCapacity)this.bufferCapacity=Math.max(p,Math.ceil(this.bufferCapacity*1.5)||10),pe(h,"reallocate",this,3)([this.bufferCapacity])}}])}(xt);return new u(e,a,t)}function Go(e){var a,t,n,r,i,o;return{paths:e.paths,headLengthRatio:(a=e.headLengthRatio)!==null&&a!==void 0?a:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(n=e.fontSizeMode)!==null&&n!==void 0?n:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:0.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:0.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Xc=He.fontSize,Yc=0.265625;function Kc(e){var{paths:a,hasBorder:t}=e,n=t===void 0?!1:t,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?0.5:o,l=e.fullVisibilityThreshold,d=l===void 0?0.6:l,c=e.keepUpright,u=c===void 0?!0:c,f=i==="scaled",h=a.some(function(b){return b.hasSharpCorners}),g=rt(),p=Fe([].concat(j(a),[g])),m=wn(p),v=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(n?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(f?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(m.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(n?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(n?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(he(Xc),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(he(Yc),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(m.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Mo({paths:a,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(m.fetchCode,`
`).concat(m.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(f?`// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`,`

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size — used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(u?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(f?`// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`,`
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(h?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(f?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`):"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset ≈ 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(h?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(h?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(h?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(f?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(n?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(f?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return v}function Zc(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.hasBorder,t=a===void 0?!1:a,n=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(t?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(t?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(t?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return n}function Qc(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",n=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];if(t==="scaled")n.push("u_zoomSizeRatio");if(a)n.push("u_borderWidth");var r=G(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=G(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!n.includes(d.name))n.push(d.name)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return n}function Jc(e){var a=e.hasBorder,t=a===void 0?!1:a,n=e.fontSizeMode,r=n===void 0?"fixed":n;return{vertexShader:Kc(e),fragmentShader:Zc({hasBorder:t}),uniforms:Qc(e.paths,t,r)}}var eh=new Map;function th(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function nh(e,a,t,n){var{color:r,margin:i,textBorder:o}=n,s=Go(n),{paths:l,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:u,keepUpright:f}=s,h=!!o,g=Jc({paths:l,hasBorder:h,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:u,keepUpright:f}),p=function(m){function v(b,x,_){var y;K(this,v),y=oe(this,v,[b,x,_]),L(y,"atlasTexture",null),L(y,"atlasNeedsUpdate",!1),L(y,"refreshTimeout",null),L(y,"labelGlyphCache",new Map),L(y,"edgeAttributeTexture",null);var T=rt();if(y.attributeLayout=Fe([].concat(j(l),[T])),y.attrDescriptors=ga([].concat(j(l),[T]),y.attributeLayout),y.edgeAttributeTexture=new fa(b,y.attributeLayout),y.packedAttributeData=new Float32Array(y.attributeLayout.floatsPerItem),y.atlasManager=new bt,y.gamma=0.025,y.sdfBuffer=He.cutoff,y.atlasTexture=b.createTexture(),!y.atlasTexture)throw Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,y.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),y.atlasManager.on(bt.ATLAS_UPDATED_EVENT,function(){if(y.atlasNeedsUpdate=!0,y.refreshTimeout!==null)clearTimeout(y.refreshTimeout);y.refreshTimeout=setTimeout(function(){y.refreshTimeout=null,y.renderer.refresh()},0)});var D={family:"sans-serif",weight:"normal",style:"normal"};return y.defaultFontKey=y.atlasManager.registerFont(D),y}return se(v,m),Z(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,{FLOAT:_,UNSIGNED_BYTE:y,TRIANGLE_STRIP:T}=x,D=new Set,R=[],E=G(l),P;try{for(E.s();!(P=E.n()).done;){var S=P.value,A=G(S.attributes),C;try{for(A.s();!(C=A.n()).done;){var w=C.value,k=w.name.startsWith("a_")?w.name:"a_".concat(w.name);if(!D.has(k))D.add(k),R.push({name:k,size:w.size,type:w.type})}}catch(I){A.e(I)}finally{A.f()}}}catch(I){E.e(I)}finally{E.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:T,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:_},{name:"a_edgeAttrIndex",size:1,type:_},{name:"a_baseFontSize",size:1,type:_},{name:"a_charMetrics",size:4,type:_},{name:"a_charDims",size:4,type:_},{name:"a_texCoords",size:4,type:_},{name:"a_labelParams",size:2,type:_},{name:"a_color",size:4,type:y,normalized:!0}].concat(j(h?[{name:"a_borderColor",size:4,type:y,normalized:!0}]:[]),j(R.filter(function(I){return!["a_curvature","curvature"].includes(I.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,_){if(_.hidden||!_.text){this.labelGlyphCache.delete(x);return}var y=_.text,T=_.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,T);var D=[],R=[],E=0,P=G(y),S;try{for(P.s();!(S=P.n()).done;){var A=S.value,C=A.codePointAt(0);if(C===void 0){D.push(void 0),R.push(E);continue}var w=this.atlasManager.getGlyph(C,T);if(D.push(w),R.push(E),w)E+=w.advance}}catch(k){P.e(k)}finally{P.f()}this.labelGlyphCache.set(x,{glyphs:D,xOffsets:R,totalWidth:E})}},{key:"processCharacter",value:function(x,_,y,T){var D,R,E,P=this.floats,S=this.STRIDE,A=x*S,C=this.labelGlyphCache.get(_.parentKey);if(!C||!C.glyphs[T]){for(var w=0;w<S;w++)P[A+w]=0;return}var k=C.glyphs[T],I=C.xOffsets[T],F=v.labelColor,M=F&&Q(F)==="object"&&"color"in F&&F.color?F.color:_.color,z=Pe(M),N=A;P[N++]=_.edgeIndex,P[N++]=(D=(R=this.edgeAttributeTexture)===null||R===void 0?void 0:R.getIndex(_.parentKey))!==null&&D!==void 0?D:0,P[N++]=_.size,P[N++]=I,P[N++]=k.advance,P[N++]=C.totalWidth,P[N++]=th(_.position),P[N++]=k.atlasWidth,P[N++]=k.atlasHeight,P[N++]=k.bearingX,P[N++]=-k.bearingY,P[N++]=k.atlasX,P[N++]=k.atlasY,P[N++]=k.atlasWidth,P[N++]=k.atlasHeight;var H=(E=v.labelMargin)!==null&&E!==void 0?E:_.margin;if(P[N++]=H,P[N++]=0,P[N++]=z,h&&o){var W;if(typeof o.color==="string")W=o.color;else W=o.color.color||"#ffffff";P[N++]=Pe(W)}var X=new Set,V=G(l),Y;try{for(V.s();!(Y=V.n()).done;){var Se=Y.value,ce=G(Se.attributes),Ne;try{for(ce.s();!(Ne=ce.n()).done;){var Dt=Ne.value,an=Dt.name.startsWith("a_")?Dt.name.slice(2):Dt.name;if(an==="curvature")continue;if(!X.has(an)){X.add(an);for(var rn=0;rn<Dt.size;rn++)P[N++]=0}}}catch(on){ce.e(on)}finally{ce.f()}}}catch(on){V.e(on)}finally{V.f()}}},{key:"processEdgeLabel",value:function(x,_,y){if(this.prepareLabelGlyphs(x,y),this.edgeAttributeTexture&&!y.hidden&&y.text){this.edgeAttributeTexture.allocate(x);var T=this.packedAttributeData;pa(this.attrDescriptors,y.edgeAttributes,T,"",eh,0),this.edgeAttributeTexture.updateAllAttributes(x,T)}return pe(v,"processLabel",this,3)([x,_,y])}},{key:"updateAtlasTexture",value:function(){if(!this.atlasNeedsUpdate)return;var x=this.normalProgram.gl,_=this.atlasManager.getTextures();if(_.length===0)return;var y=_[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,y.width,y.height,0,x.RGBA,x.UNSIGNED_BYTE,y.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}},{key:"setUniforms",value:function(x,_){var{gl:y,uniformLocations:T}=_,D=this.atlasManager.getTextures(),R=D.length>0?[D[0].width,D[0].height]:[1,1];if(y.uniformMatrix3fv(T.u_matrix,!1,x.matrix),y.uniform1f(T.u_sizeRatio,x.sizeRatio),y.uniform1f(T.u_correctionRatio,x.correctionRatio),y.uniform1f(T.u_pixelRatio,x.pixelRatio),y.uniform1f(T.u_cameraAngle,x.cameraAngle),y.uniform1f(T.u_sdfBufferPixels,He.buffer),y.uniform2f(T.u_resolution,x.width,x.height),y.uniform2f(T.u_atlasSize,R[0],R[1]),y.uniform1f(T.u_gamma,this.gamma),y.uniform1f(T.u_sdfBuffer,this.sdfBuffer),y.activeTexture(y.TEXTURE0),y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.uniform1i(T.u_atlas,0),T.u_nodeDataTexture!==void 0)y.uniform1i(T.u_nodeDataTexture,x.nodeDataTextureUnit);if(T.u_nodeDataTextureWidth!==void 0)y.uniform1i(T.u_nodeDataTextureWidth,x.nodeDataTextureWidth);if(T.u_edgeDataTexture!==void 0)y.uniform1i(T.u_edgeDataTexture,x.edgeDataTextureUnit);if(T.u_edgeDataTextureWidth!==void 0)y.uniform1i(T.u_edgeDataTextureWidth,x.edgeDataTextureWidth);if(T.u_edgeFrameTexture!==void 0)y.uniform1i(T.u_edgeFrameTexture,x.edgeFrameTextureUnit);if(T.u_edgeFrameTextureWidth!==void 0)y.uniform1i(T.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth);if(h&&o&&T.u_borderWidth!==void 0){var E=o.width/He.buffer*this.sdfBuffer;y.uniform1f(T.u_borderWidth,E)}if(this.edgeAttributeTexture&&T.u_edgeAttributeTexture!==void 0)this.edgeAttributeTexture.bind(lt),y.uniform1i(T.u_edgeAttributeTexture,lt),y.uniform1i(T.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),y.uniform1i(T.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem());if(d==="scaled"&&T.u_zoomSizeRatio!==void 0){var P=this.renderer.getSetting("zoomToSizeRatioFunction"),S=1/P(x.zoomRatio);y.uniform1f(T.u_zoomSizeRatio,S)}}},{key:"renderProgram",value:function(x,_){if(this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush(),this.updateAtlasTexture();if(this.edgeAttributeTexture)this.edgeAttributeTexture.upload();pe(v,"renderProgram",this,3)([x,_])}},{key:"registerFont",value:function(x){var _=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",y=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:_,style:y})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,_){var y=_||this.defaultFontKey,T=G(x),D;try{for(T.s();!(D=T.n()).done;){var R=D.value;this.atlasManager.ensureGlyphs(R,y)}}catch(E){T.e(E)}finally{T.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,_){var y=_||this.defaultFontKey;if(this.atlasManager.ensureGlyphs(x,y),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush();var T=0,D=G(x),R;try{for(D.s();!(R=D.n()).done;){var E=R.value,P=E.codePointAt(0);if(P===void 0)continue;var S=this.atlasManager.getGlyph(P,y);if(S)T+=S.advance}}catch(A){D.e(A)}finally{D.f()}return T}},{key:"measureLabel",value:function(x,_,y){var T=this.measureLabelAtlasWidth(x,y),D=_/He.fontSize;return{width:T*D,height:_,textHeight:_}}},{key:"kill",value:function(){var x=this.normalProgram.gl;if(this.refreshTimeout!==null)clearTimeout(this.refreshTimeout),this.refreshTimeout=null;if(this.atlasTexture)x.deleteTexture(this.atlasTexture),this.atlasTexture=null;if(this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;this.atlasManager.destroy(),this.labelGlyphCache.clear(),pe(v,"kill",this,3)([])}}])}(Lo);return L(p,"labelColor",r),L(p,"labelMargin",i),new p(e,a,t)}function ah(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Oo(e,a,t,n,r,i,o){var s,l,d=Fo(n),{paths:c,layers:u,defaultHead:f,defaultTail:h}=d,g=[ah()].concat(j(d.extremities)),p={},m={};c.forEach(function(A,C){return p[A.name]=C}),g.forEach(function(A,C){return m[A.name]=C});var v=(s=m[f])!==null&&s!==void 0?s:0,b=(l=m[h])!==null&&l!==void 0?l:0,x=null,_=Fe([].concat(j(c),j(u))),y=function(A){function C(w,k,I){var F;if(K(this,C),!x)x=mo({paths:c,extremities:g,layers:u,antialias:r});F=oe(this,C,[w,k,I]),L(F,"layerLifecycles",new Map),L(F,"needsShaderRegeneration",!1),L(F,"edgeAttributeTexture",null),L(F,"layout",_),L(F,"attrDescriptors",[]),L(F,"lifecycleIndexOffset",c.length),F._pickingBuffer=k,F.edgeAttributeTexture=new fa(w,F.layout),F.packedAttributeData=new Float32Array(F.layout.floatsPerItem),u.forEach(function(z,N){if(z.lifecycle){var H={gl:w,renderer:{refresh:function(){return I.refresh()}},getUniformLocation:function(X){return w.getUniformLocation(F.normalProgram.program,X)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){I.refresh()}};F.layerLifecycles.set(N,z.lifecycle(H))}}),F.layerLifecycles.forEach(function(z){var N;return(N=z.init)===null||N===void 0?void 0:N.call(z)});var M=new Map;return F.layerLifecycles.forEach(function(z,N){if(z.getAttributeData)M.set(c.length+N,z)}),F.attrDescriptors=ga([].concat(j(c),j(u)),F.layout,M),F}return se(C,A),Z(C,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(k,I,F){var M=k,z=0,N=v,H=b,W=I?M.selfLoopPath:F&&M.parallelPath?M.parallelPath:M.path;if(W&&p[W]!==void 0)z=p[W];if(M.head&&M.head!=="none"&&m[M.head]!==void 0)N=m[M.head];if(M.tail&&M.tail!=="none"&&m[M.tail]!==void 0)H=m[M.tail];var X=g[N],V=g[H];return{pathId:z,headId:N,tailId:H,headLengthRatio:!Ue(X.length)?X.length:0,tailLengthRatio:!Ue(V.length)?V.length:0}}},{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,I=k.TRIANGLE_STRIP,F=I,M=x;return{VERTICES:M.verticesPerEdge,VERTEX_SHADER_SOURCE:M.vertexShader,FRAGMENT_SHADER_SOURCE:M.fragmentShader,METHOD:F,UNIFORMS:M.uniforms,ATTRIBUTES:M.attributes,CONSTANT_ATTRIBUTES:M.constantAttributes,CONSTANT_DATA:M.constantData}}},{key:"maybeRegenerateShaders",value:function(){var k=this;if(!this.needsShaderRegeneration)return;this.needsShaderRegeneration=!1;var I=u.map(function(X,V){var Y=k.layerLifecycles.get(V);if(Y!==null&&Y!==void 0&&Y.regenerate)return Y.regenerate();return X});x=mo({paths:c,extremities:g,layers:I,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,M=this.normalProgram,{program:z,buffer:N,vertexShader:H,fragmentShader:W}=M;F.deleteProgram(z),F.deleteBuffer(N),F.deleteShader(H),F.deleteShader(W),this.normalProgram=this.getProgramInfo("normal",F,x.vertexShader,x.fragmentShader,this._pickingBuffer)}},{key:"process",value:function(k,I,F,M,z,N){var H=I*this.STRIDE;if(z.visibility==="hidden"||F.visibility==="hidden"||M.visibility==="hidden"){for(var W=H+this.STRIDE;H<W;H++)this.floats[H]=0;this.floats[I*this.STRIDE]=Ro;return}this.processVisibleItem(Gt(k),H,F,M,z,N)}},{key:"processVisibleItem",value:function(k,I,F,M,z,N){var H,W=this.floats,X=this.ints;W[I++]=N,W[I++]=Pe(z.color),X[I++]=k,W[I++]=(H=z.opacity)!==null&&H!==void 0?H:1;var V=this.packedAttributeData;pa(this.attrDescriptors,z,V,z.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(N,V)}},{key:"setUniforms",value:function(k,I){var F=this,{gl:M,uniformLocations:z}=I;if(z.u_matrix)M.uniformMatrix3fv(z.u_matrix,!1,k.matrix);if(z.u_sizeRatio)M.uniform1f(z.u_sizeRatio,k.sizeRatio);if(z.u_correctionRatio)M.uniform1f(z.u_correctionRatio,k.correctionRatio);if(z.u_zoomRatio)M.uniform1f(z.u_zoomRatio,k.zoomRatio);if(z.u_pixelRatio)M.uniform1f(z.u_pixelRatio,k.pixelRatio);if(z.u_cameraAngle)M.uniform1f(z.u_cameraAngle,k.cameraAngle);if(z.u_feather)M.uniform1f(z.u_feather,k.antiAliasingFeather);if(z.u_minEdgeThickness)M.uniform1f(z.u_minEdgeThickness,k.minEdgeThickness);if(z.u_pickingPadding)M.uniform1f(z.u_pickingPadding,k.edgePickingPadding);if(z.u_nodeDataTexture)M.uniform1i(z.u_nodeDataTexture,k.nodeDataTextureUnit);if(z.u_nodeDataTextureWidth)M.uniform1i(z.u_nodeDataTextureWidth,k.nodeDataTextureWidth);if(z.u_edgeDataTexture)M.uniform1i(z.u_edgeDataTexture,k.edgeDataTextureUnit);if(z.u_edgeDataTextureWidth)M.uniform1i(z.u_edgeDataTextureWidth,k.edgeDataTextureWidth);if(z.u_edgeFrameTexture)M.uniform1i(z.u_edgeFrameTexture,k.edgeFrameTextureUnit);if(z.u_edgeFrameTextureWidth)M.uniform1i(z.u_edgeFrameTextureWidth,k.edgeFrameTextureWidth);if(this.edgeAttributeTexture&&this.layout.floatsPerItem>0){if(this.edgeAttributeTexture.bind(lt),z.u_edgeAttributeTexture)M.uniform1i(z.u_edgeAttributeTexture,lt);if(z.u_edgeAttributeTextureWidth)M.uniform1i(z.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth());if(z.u_edgeAttributeTexelsPerEdge)M.uniform1i(z.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())}var N=new Set;c.forEach(function(H){H.uniforms.forEach(function(W){if(N.has(W.name))return;N.add(W.name),F.setTypedUniform(W,I)})}),g.forEach(function(H){H.uniforms.forEach(function(W){if(N.has(W.name))return;N.add(W.name),F.setTypedUniform(W,I)})}),u.forEach(function(H){H.uniforms.forEach(function(W){if(N.has(W.name))return;N.add(W.name),F.setTypedUniform(W,I)})})}},{key:"render",value:function(k,I,F){this.maybeRegenerateShaders(),pe(C,"render",this,3)([k,I,F])}},{key:"renderProgram",value:function(k,I){this.layerLifecycles.forEach(function(F){var M;return(M=F.beforeRender)===null||M===void 0?void 0:M.call(F)}),pe(C,"renderProgram",this,3)([k,I])}},{key:"uploadAttributeTexture",value:function(){if(this.edgeAttributeTexture&&this.layout.floatsPerItem>0)this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){if(this.layerLifecycles.forEach(function(k){var I;return(I=k.kill)===null||I===void 0?void 0:I.call(k)}),this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;pe(C,"kill",this,3)([])}}])}(xt),T=g[v],D=g[b],R=O({paths:c,headLengthRatio:!Ue(T.length)?T.length:0,tailLengthRatio:!Ue(D.length)?D.length:0},n.label),E=Go(R),P=function(){return{labelProgram:nh(e,null,t,R),labelBackgroundProgram:qc(e,a,t,{shaderConfig:E})}},S=new Gc(e,{paths:c,extremities:g,layers:u,nodeShapes:i,nodeLayers:o});return{edgeProgram:new y(e,null,t),createLabelPrograms:P,framePass:S}}function rh(e){return Q(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function ih(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function oh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function sh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function lh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function dh(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function uh(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function ch(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function hh(e){if(rh(e))return e;if(dh(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function fh(e){if(ih(e))return e;if(ji(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function gh(e){if(oh(e))return e;if(uh(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function ph(e){if(lh(e))return e;if(qi(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function vh(e){if(sh(e))return e;if(ch(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function Bo(e){var a,t,n=(a=e===null||e===void 0?void 0:e.shapes)!==null&&a!==void 0?a:fn.shapes,r=(t=e===null||e===void 0?void 0:e.layers)!==null&&t!==void 0?t:fn.layers,i=n.map(hh),o=r.map(fh);if(i.length===0)throw Error("At least one node shape must be specified.");if(o.length===0)throw Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function mh(e){var a,t,n,r=(a=e===null||e===void 0?void 0:e.paths)!==null&&a!==void 0?a:Ot.paths,i=(t=e===null||e===void 0?void 0:e.extremities)!==null&&t!==void 0?t:Ot.extremities,o=(n=e===null||e===void 0?void 0:e.layers)!==null&&n!==void 0?n:Ot.layers,s=r.map(gh),l=i.map(vh).filter(function(c){return c!==null}),d=o.map(ph);if(s.length===0)throw Error("At least one edge path must be specified.");if(d.length===0)throw Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function Wo(e,a){var t={},n=G(e),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;if(i.variables)Object.assign(t,i.variables)}}catch(o){n.e(o)}finally{n.f()}return Object.assign(t,a||{}),t}function Uo(e,a,t,n,r){var i=Bo(n),{shapes:o,layers:s}=i,l=Wo(o,n===null||n===void 0?void 0:n.variables),d=Co(e,a,t,{shapes:o,layers:s,label:n===null||n===void 0?void 0:n.label,backdrop:n===null||n===void 0?void 0:n.backdrop,labelAttachments:n===null||n===void 0?void 0:n.labelAttachments},r);return O(O({},d),{},{variables:l})}function Ho(e,a,t,n,r,i){var o=mh(n),{paths:s,extremities:l,layers:d}=o,c=Bo(i),{shapes:u,layers:f}=c,h=Wo(s,n===null||n===void 0?void 0:n.variables),g=Oo(e,a,t,{paths:s,extremities:l,layers:d,defaultHead:n===null||n===void 0?void 0:n.defaultHead,defaultTail:n===null||n===void 0?void 0:n.defaultTail,label:n===null||n===void 0?void 0:n.label},r,u,f);return O(O({},g),{},{variables:h,paths:s})}var bh=2;function $o(e,a,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:bh,r=a.canvas,{width:i,height:o}=r,{x:s,y:l,rowHeight:d,maxRowWidth:c}=t,u={},f=[],h=G(e),g;try{for(h.s();!(g=h.n()).done;){var p=g.value,m=p.width+n,v=p.height+n;if(m>i||v>o||s+m>i&&l+d+v>o){f.push(p);continue}if(s+m>i)c=Math.max(c,s),s=0,l+=d,d=v;p.draw(a,s,l),u[p.key]={x:s,y:l,width:p.width,height:p.height},s+=m,d=Math.max(d,v)}}catch(b){h.e(b)}finally{h.f()}return c=Math.max(c,s),{atlas:u,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:c},remaining:f}}function Ee(e,a,t,n){var r=Object.defineProperty;try{r({},"",{})}catch(i){r=0}Ee=function(i,o,s,l){function d(c,u){Ee(i,c,function(f){return this._invoke(c,u,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(d("next",0),d("throw",1),d("return",2))},Ee(e,a,t,n)}function we(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var e,a,t=typeof Symbol=="function"?Symbol:{},n=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(h,g,p,m){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return Ee(b,"_invoke",function(x,_,y){var T,D,R,E=0,P=y||[],S=!1,A={p:0,n:0,v:e,a:C,f:C.bind(e,4),d:function(w,k){return T=w,D=0,R=e,A.n=k,o}};function C(w,k){for(D=w,R=k,a=0;!S&&E&&!I&&a<P.length;a++){var I,F=P[a],M=A.p,z=F[2];w>3?(I=z===k)&&(R=F[(D=F[4])?5:(D=3,3)],F[4]=F[5]=e):F[0]<=M&&((I=w<2&&M<F[1])?(D=0,A.v=k,A.n=F[1]):M<z&&(I=w<3||F[0]>k||k>z)&&(F[4]=w,F[5]=k,A.n=z,D=0))}if(I||w>1)return o;throw S=!0,k}return function(w,k,I){if(E>1)throw TypeError("Generator is already running");for(S&&k===1&&C(k,I),D=k,R=I;(a=D<2?e:R)||!S;){T||(D?D<3?(D>1&&(A.n=-1),C(D,R)):A.n=R:A.v=R);try{if(E=2,T){if(D||(w="next"),a=T[w]){if(!(a=a.call(T,R)))throw TypeError("iterator result is not an object");if(!a.done)return a;R=a.value,D<2&&(D=0)}else D===1&&(a=T.return)&&a.call(T),D<2&&(R=TypeError("The iterator does not provide a '"+w+"' method"),D=1);T=e}else if((a=(S=A.n<0)?R:x.call(_,A))!==o)break}catch(F){T=e,D=1,R=F}finally{E=1}}return{value:a,done:S}}}(h,p,m),!0),b}var o={};function s(){}function l(){}function d(){}a=Object.getPrototypeOf;var c=[][n]?a(a([][n]())):(Ee(a={},n,function(){return this}),a),u=d.prototype=s.prototype=Object.create(c);function f(h){return Object.setPrototypeOf?Object.setPrototypeOf(h,d):(h.__proto__=d,Ee(h,r,"GeneratorFunction")),h.prototype=Object.create(u),h}return l.prototype=d,Ee(u,"constructor",d),Ee(d,"constructor",l),l.displayName="GeneratorFunction",Ee(d,r,"GeneratorFunction"),Ee(u),Ee(u,r,"Generator"),Ee(u,n,function(){return this}),Ee(u,"toString",function(){return"[object Generator]"}),(we=function(){return{w:i,m:f}})()}function Vo(e,a,t,n,r,i,o){try{var s=e[i](o),l=s.value}catch(d){return void t(d)}s.done?a(l):Promise.resolve(l).then(n,r)}function Xt(e){return function(){var a=this,t=arguments;return new Promise(function(n,r){var i=e.apply(a,t);function o(l){Vo(i,n,r,o,s,"next",l)}function s(l){Vo(i,n,r,o,s,"throw",l)}o(void 0)})}}var ma=new Map,jo=!1;function yh(e){return new Promise(function(a,t){var n=new FileReader;n.onload=function(){return a(n.result)},n.onerror=t,n.readAsDataURL(e)})}function xh(e){if(!ma.has(e)){var a=fetch(e).then(function(t){return t.blob()}).then(yh).catch(function(){return ma.delete(e),null});ma.set(e,a)}return ma.get(e)}function _h(e){return Ar.apply(this,arguments)}function Ar(){return Ar=Xt(we().m(function e(a){var t,n,r;return we().w(function(i){while(!0)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=a,n=Array.from(t.querySelectorAll("img[src]")),r=n.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map(function(){var o=Xt(we().m(function s(l){var d;return we().w(function(c){while(!0)switch(c.n){case 0:return c.n=1,xh(l.getAttribute("src"));case 1:if(d=c.v,d)l.setAttribute("src",d);case 2:return c.a(2)}},s)}));return function(s){return o.apply(this,arguments)}}()));case 1:return i.a(2,t.innerHTML)}},e)})),Ar.apply(this,arguments)}function qo(e){return Dr.apply(this,arguments)}function Dr(){return Dr=Xt(we().m(function e(a){var t,n,r,i,o,s,l,d,c,u,f,h,g,p=arguments;return we().w(function(m){while(!0)switch(m.n){case 0:if(t=p.length>1&&p[1]!==void 0?p[1]:1,n=a instanceof SVGElement?new XMLSerializer().serializeToString(a):a,r=new DOMParser,i=r.parseFromString(n,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),!(s>0)||!(l>0)){if(d=o.getAttribute("viewBox"),d)c=d.trim().split(/[\s,]+/),s=parseFloat(c[2]),l=parseFloat(c[3])}if(!(!(s>0)||!(l>0))){m.n=2;break}return m.a(2,null);case 2:return u=Math.ceil(s*t),f=Math.ceil(l*t),h=new Blob([n],{type:"image/svg+xml"}),g=URL.createObjectURL(h),m.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=u,x.height=f,x.getContext("2d").drawImage(b,0,0,u,f),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(_){if(_ instanceof DOMException&&_.name==="SecurityError"){if(!jo)jo=!0;v(null);return}throw _}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},e)})),Dr.apply(this,arguments)}function Th(e,a){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(a?"<style>".concat(a,"</style>"):"")+e,document.body.appendChild(t);var n=t.getBoundingClientRect(),{width:r,height:i}=n;return document.body.removeChild(t),{width:Math.ceil(r),height:Math.ceil(i)}}function Sh(e,a,t,n){return Lr.apply(this,arguments)}function Lr(){return Lr=Xt(we().m(function e(a,t,n,r){var i,o,s,l,d,c,u,f,h=arguments;return we().w(function(g){while(!0)switch(g.n){case 0:return i=h.length>4&&h[4]!==void 0?h[4]:1,o=a instanceof HTMLElement?a.outerHTML:a,g.n=1,_h(o);case 1:if(s=g.v,n==null||r==null)l=Th(s,t),n=n!==null&&n!==void 0?n:l.width,r=r!==null&&r!==void 0?r:l.height;return d=Math.ceil(n*i),c=Math.ceil(r*i),u=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(c,'" viewBox="0 0 ').concat(n," ").concat(r,'">')+'<foreignObject width="'.concat(n,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(u).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,qo(f,1))}},e)})),Lr.apply(this,arguments)}function Eh(e){return kr.apply(this,arguments)}function kr(){return kr=Xt(we().m(function e(a){var t,n=arguments,r;return we().w(function(i){while(!0)switch(i.n){case 0:t=n.length>1&&n[1]!==void 0?n[1]:1,r=a.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,a.canvas);case 2:return i.a(2,qo(a.svg,t));case 3:return i.a(2,Sh(a.html,a.css,a.width,a.height,t));case 4:return i.a(2)}},e)})),kr.apply(this,arguments)}var ba=2048,Xo=function(){function e(a,t,n){K(this,e),L(this,"cache",new Map),L(this,"pending",new Set),L(this,"atlas",{}),L(this,"glTexture",null),L(this,"dirty",!0),this.gl=a,this.renderers=t,this.scheduleRender=n,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=ba,this.packCanvas.height=ba,this.packCtx=this.packCanvas.getContext("2d")}return Z(e,[{key:"renderAttachment",value:function(t,n,r){var i=this,o="".concat(t,":").concat(n);if(this.cache.has(o)||this.pending.has(o))return;var s=this.renderers[n];if(!s)return;var l=s(r);if(!l)return;this.pending.add(o);var d=r.pixelRatio;Promise.resolve(l).then(function(){var c=Xt(we().m(function u(f){var h;return we().w(function(g){while(!0)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),f){g.n=2;break}return g.a(2);case 2:return g.n=3,Eh(f,d);case 3:if(h=g.v,!(!h||h.width===0||h.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:h,width:h.width,height:h.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},u)}));return function(u){return c.apply(this,arguments)}}())}},{key:"regenerateAtlas",value:function(){if(!this.dirty)return;this.dirty=!1;var t=[];if(this.cache.forEach(function(d,c){t.push({key:c,width:d.width,height:d.height,draw:function(f,h,g){f.drawImage(d.image,h,g)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var n={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,ba,ba);var r=$o(t,this.packCtx,n),{atlas:i,remaining:o}=r;if(this.atlas=i,o.length>0);this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+En),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}},{key:"bindTexture",value:function(t){if(!this.glTexture)return;var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.glTexture)}},{key:"getEntry",value:function(t,n){var r="".concat(t,":").concat(n);return this.atlas[r]||null}},{key:"invalidateNode",value:function(t){var n="".concat(t,":"),r=G(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if(o.startsWith(n))this.cache.delete(o),this.dirty=!0}}catch(c){r.e(c)}finally{r.f()}var s=G(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(d.startsWith(n))this.pending.delete(d)}}catch(c){s.e(c)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){if(this.glTexture)this.gl.deleteTexture(this.glTexture),this.glTexture=null}}])}(),Cr=function(){function e(a){K(this,e),L(this,"buckets",new Map),L(this,"keyDepth",new Map);var t=G(a),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;this.buckets.set(r,new Set)}}catch(i){t.e(i)}finally{t.f()}}return Z(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,n){var r,i=this.keyDepth.get(t);if(i===n)return;var o=this.buckets.get(n);if(!o)throw Error('Sigma: "'.concat(n,'" is not a declared depth layer'));if(i!==void 0)(r=this.buckets.get(i))===null||r===void 0||r.delete(t);o.add(t),this.keyDepth.set(t,n)}},{key:"remove",value:function(t){var n=this.keyDepth.get(t);if(n===void 0)return;this.buckets.get(n).delete(t),this.keyDepth.delete(t)}},{key:"clearAll",value:function(){var t=G(this.buckets.values()),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;r.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,n){var r=this.buckets.get(t);if(!r||r.size===0)return[];return j(r).sort(function(i,o){return n(i)-n(o)})}}])}(),Yo=function(e){function a(t,n){return K(this,a),oe(this,a,[t,2,n])}return se(a,e),Z(a,[{key:"updateNode",value:function(n,r,i,o,s,l,d,c){var u=this.indexMap.get(n);if(u===void 0)throw Error('Node "'.concat(n,'" not allocated in NodeDataTexture'));var f=at(c),h=J(f,4),g=h[0],p=h[1],m=h[2],v=h[3],b=u*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=d,this.data[b+6]=g*65536+p*256+m,this.data[b+7]=v/255,this.markDirty(u)}}])}(ha),wh=1024,Rh=1.5,Pr=function(){function e(a,t){var n;if(K(this,e),L(this,"texture",null),L(this,"framebuffer",null),!a.getExtension("EXT_color_buffer_float"))throw Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=a,this.maxTextureSize=a.getParameter(a.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((n=t.initialCapacity)!==null&&n!==void 0?n:wh);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return Z(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var n=Math.min(t,this.maxTextureSize),r=Math.ceil(t/n);return{width:n,height:r}}},{key:"create",value:function(){var t=this.gl,n=this.channels===1?t.R32F:t.RGBA32F,r=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,n,this.textureWidth,this.textureHeight,0,r,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(t<=this.capacity)return;var n=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Rh));var r=this.computeDimensions(this.capacity);if(this.textureWidth=r.width,this.textureHeight=r.height,this.texture)n.deleteTexture(this.texture);if(this.framebuffer)n.deleteFramebuffer(this.framebuffer);this.create()}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;if(this.texture)t.deleteTexture(this.texture),this.texture=null;if(this.framebuffer)t.deleteFramebuffer(this.framebuffer),this.framebuffer=null}}])}(),Ko=function(e){function a(t,n){return K(this,a),oe(this,a,[t,2,n])}return se(a,e),Z(a,[{key:"updateEdge",value:function(n,r,i,o,s,l){var d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,c=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,u=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(n);if(f===void 0)throw Error('Edge "'.concat(n,'" not allocated in EdgeDataTexture'));var h=f*this.TEXELS_PER_ITEM*4;this.data[h+0]=r,this.data[h+1]=i,this.data[h+2]=o,this.data[h+3]=0,this.data[h+4]=s,this.data[h+5]=l,this.data[h+6]=d,this.data[h+7]=(c&15)<<4|u&15,this.markDirty(f)}}])}(ha);var Lp=Ia(ea());function Ah(e,a){if(e==null)return{};var t={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(a.indexOf(n)!==-1)continue;t[n]=e[n]}return t}function Zo(e,a){if(e==null)return{};var t,n,r=Ah(e,a);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(n=0;n<i.length;n++)t=i[n],a.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}var Dh=["factor"],Lh=["factor"],Qo=1.5,Ir={x:0.5,y:0.5,angle:0,ratio:1},Jo=function(e){function a(){var t;K(this,a);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return t=oe(this,a,[].concat(r)),L(t,"minRatio",null),L(t,"maxRatio",null),L(t,"enabled",!0),L(t,"enabledZooming",!0),L(t,"enabledPanning",!0),L(t,"enabledRotation",!0),L(t,"constrainState",null),L(t,"state",O({},Ir)),L(t,"previousState",O({},Ir)),L(t,"nextFrame",null),L(t,"currentAnimationFrom",null),L(t,"currentAnimationTo",null),L(t,"animationCallback",null),t}return se(a,e),Z(a,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return O({},this.state)}},{key:"getPreviousState",value:function(){return O({},this.previousState)}},{key:"getBoundedRatio",value:function(n){var r=n;if(typeof this.minRatio==="number")r=Math.max(r,this.minRatio);if(typeof this.maxRatio==="number")r=Math.min(r,this.maxRatio);return r}},{key:"validateState",value:function(n){var r=this.getState();if(this.enabledPanning&&typeof n.x==="number")r.x=n.x;if(this.enabledPanning&&typeof n.y==="number")r.y=n.y;if(this.enabledZooming&&typeof n.ratio==="number")r.ratio=this.getBoundedRatio(n.ratio);if(this.enabledRotation&&typeof n.angle==="number")r.angle=n.angle;return this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(n){if(!this.enabled)return this;var r=this.validateState(n);if(no(this.state,r))return this;return this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this}},{key:"updateState",value:function(n){return this.setState(n(this.getState())),this}},{key:"animate",value:function(n,r){var i=this;if(!this.enabled)return Promise.resolve();return new Promise(function(o){return i.runAnimation(n,O(O({},io),r),o)})}},{key:"cancelAnimation",value:function(){if(this.nextFrame!==null)cancelAnimationFrame(this.nextFrame),this.nextFrame=null;return this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=n.factor,i=r===void 0?Qo:r,o=Zo(n,Dh);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=n.factor,i=r===void 0?Qo:r,o=Zo(n,Lh);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(n){return this.animate(Ir,n)}},{key:"runAnimation",value:function(n,r,i){var o=this,s=Kn(r.easing),l=Date.now(),d=this.getState(),c=this.validateState(n),u=function(){if(!o.enabled){o.cancelAnimation();return}var h=r.duration>0?(Date.now()-l)/r.duration:1;if(h>=1){o.nextFrame=null,o.setState(c),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(h);o.setState({x:d.x+(c.x-d.x)*g,y:d.y+(c.y-d.y)*g,angle:d.angle+(c.angle-d.angle)*g,ratio:d.ratio+(c.ratio-d.ratio)*g}),o.nextFrame=requestAnimationFrame(u)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=c,this.animationCallback=i,this.emit("animationStart",{from:d,to:c}),u()}},{key:"resolveAnimation",value:function(){var n=this.animationCallback;if(this.animationCallback=null,n)n()}},{key:"emitAnimationEnd",value:function(n){var r=this.currentAnimationFrom,i=this.currentAnimationTo;if(!r||!i)return;this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:n})}}],[{key:"from",value:function(n){var r=new a;return r.setState(n)}}])}(vn);function Re(e,a){var t=a.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function $e(e,a){var t=O(O({},Re(e,a)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function _t(e){var a="x"in e?e:O(O({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,a.sigmaDefaultPrevented=!0}});return a}function kh(e,a){var t=$e(e,a);return t.delta=ps(e),t}var Ch=2;function _a(e){var a=[];for(var t=0,n=Math.min(e.length,Ch);t<n;t++)a.push(e[t]);return a}function Rn(e,a,t){var n={touches:_a(e.touches).map(function(r){return Re(r,t)}),previousTouches:a.map(function(r){return Re(r,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e};return n}function ps(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw Error("Captor: could not extract delta from event.")}var vs=function(e){function a(t,n){var r;return K(this,a),r=oe(this,a),r.container=t,r.renderer=n,r}return se(a,e),Z(a)}(vn),Ph=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Ih=Ph.reduce(function(e,a){return O(O({},e),{},L({},a,aa[a]))},{});function An(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var Fh=function(e){function a(t,n){var r;return K(this,a),r=oe(this,a,[t,n]),L(r,"enabled",!0),L(r,"draggedEvents",0),L(r,"downStartTime",null),L(r,"lastMouseX",null),L(r,"lastMouseY",null),L(r,"isMouseDown",!1),L(r,"isMoving",!1),L(r,"isPanningStage",!1),L(r,"movingTimeout",null),L(r,"startCameraState",null),L(r,"clicks",0),L(r,"doubleClickTimeout",null),L(r,"isRightMouseDown",!1),L(r,"startRotationAngle",null),L(r,"startCameraAngle",null),L(r,"currentWheelDirection",0),L(r,"lastWheelAnimationId",0),L(r,"settings",Ih),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),t.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",r.handleDown,{capture:!1}),t.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",r.handleLeave,{capture:!1}),t.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return se(a,e),Z(a,[{key:"kill",value:function(){var n=this.container;n.removeEventListener("contextmenu",this.handleRightClick),n.removeEventListener("pointerdown",this.handleDown),n.removeEventListener("wheel",this.handleWheel),n.removeEventListener("pointerleave",this.handleLeave),n.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(n){var r=this;if(!this.enabled)return;if(this.clicks++,this.clicks===2){if(this.clicks=0,typeof this.doubleClickTimeout==="number")clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null;return this.handleDoubleClick(n)}if(setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance)this.emit("click",$e(n,this.container))}},{key:"handleRightClick",value:function(n){if(!this.enabled)return;if(this.settings.enableCameraMouseRotation)n.preventDefault();this.emit("rightClick",$e(n,this.container))}},{key:"handleDoubleClick",value:function(n){if(!this.enabled)return;n.preventDefault(),n.stopPropagation();var r=$e(n,this.container);if(this.emit("doubleClick",r),r.sigmaDefaultPrevented)return;var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Re(n,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}},{key:"handleDown",value:function(n){if(!this.enabled||An(n))return;if(n.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Re(n,this.container),{x:i,y:o}=r;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(n.button===2&&this.settings.enableCameraMouseRotation){var s=Re(n,this.container),{x:l,y:d}=s,c=this.container.offsetWidth/2,u=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-u,l-c),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",$e(n,this.container))}},{key:"handleUp",value:function(n){var r=this;if(!this.enabled||An(n)||!this.isMouseDown&&!this.isRightMouseDown)return;if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",$e(n,this.container));return}var i=this.renderer.getCamera();if(this.isMouseDown=!1,this.isPanningStage)this.isPanningStage=!1,this.renderer._setPanning(!1);if(typeof this.movingTimeout==="number")clearTimeout(this.movingTimeout),this.movingTimeout=null;var o=Re(n,this.container),{x:s,y:l}=o,d=i.getState(),c=i.getPreviousState();if(this.isMoving)i.animate({x:d.x+this.settings.inertiaRatio*(d.x-c.x),y:d.y+this.settings.inertiaRatio*(d.y-c.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"});else if(this.lastMouseX!==s||this.lastMouseY!==l)i.setState({x:d.x,y:d.y});if(this.isMoving=!1,setTimeout(function(){var u=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");if(u&&f)r.renderer.refresh()},0),this.emit("mouseup",$e(n,this.container)),n.target===this.container||n.composedPath()[0]===this.container)this.handleClick(n)}},{key:"handleMove",value:function(n){var r=this;if(!this.enabled||An(n))return;var i=$e(n,this.container);if(this.emit("mousemovebody",i),n.target===this.container||n.composedPath()[0]===this.container)this.emit("mousemove",i);if(this.isMouseDown)this.draggedEvents++;if(i.sigmaDefaultPrevented)return;if(this.isMouseDown){if(this.isMoving=!0,typeof this.movingTimeout==="number")clearTimeout(this.movingTimeout);this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Re(n,this.container),{x:l,y:d}=s,c=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),u=this.renderer.viewportToFramedGraph({x:l,y:d}),f=c.x-u.x,h=c.y-u.y,g=o.getState(),p=g.x+f,m=g.y+h;if(!this.isPanningStage)this.isPanningStage=!0,this.renderer._setPanning(!0);o.setState({x:p,y:m}),this.lastMouseX=l,this.lastMouseY=d,n.preventDefault(),n.stopPropagation()}if(this.isRightMouseDown){var v=Re(n,this.container),{x:b,y:x}=v,_=this.container.offsetWidth/2,y=this.container.offsetHeight/2,T=Math.atan2(x-y,b-_),D=T-this.startRotationAngle,R=this.renderer.getCamera();R.setState({angle:this.startCameraAngle+D}),n.preventDefault(),n.stopPropagation()}}},{key:"handleLeave",value:function(n){if(An(n))return;this.emit("mouseleave",$e(n,this.container))}},{key:"handleEnter",value:function(n){if(An(n))return;this.emit("mouseenter",$e(n,this.container))}},{key:"handleWheel",value:function(n){var r=this,i=this.renderer.getCamera();if(!this.enabled||!i.enabledZooming)return;var o=kh(n,this.container);if(this.emit("wheel",o),o.sigmaDefaultPrevented)return;var s=this.settings.gestureTarget;if(s==="page")return;if(s==="shared"&&!n.ctrlKey&&!n.metaKey){this.renderer._showGestureHint("wheel");return}var l=ps(n);if(!l)return;n.preventDefault(),n.stopPropagation();var d=i.getState().ratio,c=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,u=i.getBoundedRatio(d*c),f=l>0?1:-1,h=Date.now();if(d===u)return;if(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&h-this.lastWheelTriggerTime<this.settings.zoomDuration/5)return;var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Re(n,this.container),u),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){if(r.lastWheelAnimationId===g)r.currentWheelDirection=0}),this.currentWheelDirection=f,this.lastWheelTriggerTime=h}},{key:"setSettings",value:function(n){this.settings=n}}])}(vs),zh=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Mh=zh.reduce(function(e,a){return O(O({},e),{},L({},a,aa[a]))},{}),Nh=function(e){function a(t,n){var r;return K(this,a),r=oe(this,a,[t,n]),L(r,"enabled",!0),L(r,"isMoving",!1),L(r,"hasMoved",!1),L(r,"isPanningStage",!1),L(r,"isZoomingStage",!1),L(r,"touchMode",0),L(r,"startTouchesPositions",[]),L(r,"lastTouches",[]),L(r,"lastTap",null),L(r,"settings",Mh),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),t.addEventListener("touchstart",r.handleStart,{capture:!1}),t.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return se(a,e),Z(a,[{key:"kill",value:function(){var n=this.container;n.removeEventListener("touchstart",this.handleStart),n.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(n){var r=this.settings.gestureTarget;if(r==="graph")return!0;if(r==="page")return!1;return n>=2}},{key:"syncStageFlags",value:function(){var n=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;if(n!==this.isPanningStage)this.isPanningStage=n,this.renderer._setPanning(n);if(r!==this.isZoomingStage)this.isZoomingStage=r,this.renderer._setZooming(r)}},{key:"handleStart",value:function(n){var r=this;if(!this.enabled)return;var i=_a(n.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(h){return Re(h,r.container)}),this.touchMode===2){var o=J(this.startTouchesPositions,2),s=o[0],{x:l,y:d}=s,c=o[1],{x:u,y:f}=c;this.startTouchesAngle=Math.atan2(f-d,u-l),this.startTouchesDistance=Math.sqrt(Math.pow(u-l,2)+Math.pow(f-d,2))}if(this.syncStageFlags(),this.emit("touchdown",Rn(n,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,n.cancelable&&(this.doesCapture(n.touches.length)||this.renderer._hasNodeDrag()))n.preventDefault()}},{key:"handleLeave",value:function(n){if(!this.enabled||!this.startTouchesPositions.length)return;if(n.cancelable&&this.doesCapture(this.touchMode))n.preventDefault();if(this.movingTimeout)this.isMoving=!1,clearTimeout(this.movingTimeout);switch(this.touchMode){case 2:if(n.touches.length===1){this.handleStart(n);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Rn(n,this.lastTouches,this.container)),!n.touches.length){var s=Re(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!n.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var c=Rn(n,this.lastTouches,this.container);if(this.emit("doubletap",c),this.lastTap=null,!c.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var u=this.renderer.getCamera(),f=u.getBoundedRatio(u.getState().ratio/this.settings.doubleClickZoomingRatio);u.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var h=Rn(n,this.lastTouches,this.container);this.emit("tap",h),this.lastTap={time:Date.now(),position:h.touches[0]||h.previousTouches[0]}}}this.lastTouches=_a(n.touches),this.startTouchesPositions=[]}},{key:"handleMove",value:function(n){var r=this;if(!this.enabled||!this.startTouchesPositions.length)return;var i=this.doesCapture(n.touches.length);if(i)n.preventDefault();var o=_a(n.touches),s=o.map(function(W){return Re(W,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var d=Rn(n,l,this.container);if(this.emit("touchmove",d),d.sigmaDefaultPrevented)return;if(this.hasMoved||(this.hasMoved=s.some(function(W,X){var V=r.startTouchesPositions[X];return V&&(W.x!==V.x||W.y!==V.y)})),!this.hasMoved)return;if(!i){if(this.settings.gestureTarget==="shared")this.renderer._showGestureHint("touch");return}if(this.isMoving=!0,this.syncStageFlags(),this.movingTimeout)clearTimeout(this.movingTimeout);this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var c=this.renderer.getCamera(),u=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var h=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),{x:g,y:p}=h,m=this.renderer.viewportToFramedGraph(s[0]),{x:v,y:b}=m;c.setState({x:u.x+g-v,y:u.y+p-b});break}case 2:{var x={x:0.5,y:0.5,angle:0,ratio:1},_=s[0],{x:y,y:T}=_,D=s[1],{x:R,y:E}=D,P=Math.atan2(E-T,R-y)-this.startTouchesAngle,S=Math.hypot(E-T,R-y)/this.startTouchesDistance,A=c.getBoundedRatio(u.ratio/S);x.ratio=A,x.angle=u.angle+P;var C=this.getDimensions(),w=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:u}),k=Math.min(C.width,C.height)-2*f,I=k/C.width,F=k/C.height,M=A/k,z=y-k/2/I,N=T-k/2/F,H=qa({x:z,y:N},x.angle);z=H.x,N=H.y,x.x=w.x-z*M,x.y=w.y+N*M,c.setState(x);break}}}},{key:"setSettings",value:function(n){this.settings=n}}])}(vs),Gh=function(){function e(a,t,n,r){K(this,e),L(this,"pendingNode",null),L(this,"session",null),this.graph=a,this.viewportToGraph=t,this.setNodesState=n,this.emit=r}return Z(e,[{key:"start",value:function(t,n,r,i,o){var s=r(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:n,preventSigmaDefault:function(){l=!0}}),l)return!1;var d=new Map,c=G(s),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;d.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(h){c.e(h)}finally{c.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(n),startNodePositions:d,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,n){var r=this.session,{allNodes:i,startNodePositions:o,startPosition:s,xAttr:l,yAttr:d}=r,c=this.viewportToGraph(t),u={x:c.x-s.x,y:c.y-s.y},f=G(i),h;try{for(f.s();!(h=f.n()).done;){var g=h.value,p=o.get(g);if(!p||!this.graph.hasNode(g))continue;var m={x:p.x+u.x,y:p.y+u.y};if(n)this.graph.mergeNodeAttributes(g,n(m,g));else this.graph.setNodeAttribute(g,l,m.x),this.graph.setNodeAttribute(g,d,m.y)}}catch(v){f.e(v)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,{node:n,allNodes:r}=t;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:n,allNodes:r}}},{key:"removeNode",value:function(t){if(t===this.pendingNode)this.pendingNode=null;if(!this.session)return;if(this.session.node===t)this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null;else if(this.session.allNodes.includes(t))this.session.allNodes=this.session.allNodes.filter(function(n){return n!==t}),this.session.startNodePositions.delete(t)}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])}();function es(e,a){return e<a?"".concat(e,"\x00").concat(a):"".concat(a,"\x00").concat(e)}var Oh=function(){function e(a,t){K(this,e),L(this,"groups",new Map),L(this,"edgeToGroupKey",new Map),this.graph=a,this.onGroupChanged=t}return Z(e,[{key:"getGroupKey",value:function(t){return es(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,n){var r=this,i=n.split("\x00")[0];t.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,d=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-d})}},{key:"register",value:function(t){var n=this.getGroupKey(t),r=this.groups.get(n);if(!r)r=[],this.groups.set(n,r);if(!r.includes(t))r.push(t);if(this.edgeToGroupKey.set(t,n),r.length>1)this.sortGroup(r,n);this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(t){var n=this.edgeToGroupKey.get(t);if(!n)return;this.edgeToGroupKey.delete(t);var r=this.groups.get(n);if(!r)return;var i=r.indexOf(t);if(i!==-1)r.splice(i,1);if(r.length===0)this.groups.delete(n);else this.onGroupChanged(r,r.length)}},{key:"getGroup",value:function(t){var n,r=this.edgeToGroupKey.get(t);if(!r)return[];return(n=this.groups.get(r))!==null&&n!==void 0?n:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(n){return n!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,d,c,u){var f=es(c,u),h=t.groups.get(f);if(!h)h=[],t.groups.set(f,h);h.push(l),t.edgeToGroupKey.set(l,f)});var n=G(this.groups),r;try{for(n.s();!(r=n.n()).done;){var i=J(r.value,2),o=i[0],s=i[1];if(s.length>1)this.sortGroup(s,o);this.onGroupChanged(s,s.length)}}catch(l){n.e(l)}finally{n.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])}();function ts(e,a){var t;if(e===!1||e==="extend"||e==="separate")return e;var n=e[a];if(n!==void 0)return n;return(t=e.default)!==null&&t!==void 0?t:!1}function ns(e){if(e===!1)return!1;if(e==="extend"||e==="separate")return!0;return Object.values(e).some(function(a){return a==="extend"||a==="separate"})}function as(e){if(e==="separate")return!0;if(e===!1||e==="extend")return!1;if(e.default==="separate")return!0;return Object.values(e).includes("separate")}var be={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(a,t,n){return a.setNodeState(t,{isHovered:n})},getCursor:function(a,t){var n;return(n=a.nodeDataCache[t])===null||n===void 0?void 0:n.cursor},isHitValid:function(a,t){var n;return((n=a.nodeDataCache[t])===null||n===void 0?void 0:n.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(a){return!!a.settings.enableEdgeEvents},writesPickingThisFrame:function(a){return!!a.settings.enableEdgeEvents},setHover:function(a,t,n){return a.setEdgeState(t,{isHovered:n})},getCursor:function(a,t){var n;return(n=a.edgeDataCache[t])===null||n===void 0?void 0:n.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(a){return as(a.settings.nodeLabelEvents)},writesPickingThisFrame:function(a){return ns(a.settings.nodeLabelEvents)},setHover:function(a,t,n){return a.setNodeState(t,{isLabelHovered:n})},getCursor:function(a,t){var n;return(n=a.nodeDataCache[t])===null||n===void 0?void 0:n.labelCursor},resolveForVerb:function(a,t,n){var r=ts(n.settings.nodeLabelEvents,t);if(r===!1)return null;if(r==="extend")return{kind:"node",key:a.key};return a}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(a){return as(a.settings.edgeLabelEvents)},writesPickingThisFrame:function(a){return ns(a.settings.edgeLabelEvents)},setHover:function(a,t,n){return a.setEdgeState(t,{isLabelHovered:n})},getCursor:function(a,t){var n;return(n=a.edgeDataCache[t])===null||n===void 0?void 0:n.labelCursor},resolveForVerb:function(a,t,n){var r=ts(n.settings.edgeLabelEvents,t);if(r===!1)return null;if(r==="extend")return{kind:"edge",key:a.key};return a}}},Et=["node","edge","nodeLabel","edgeLabel"];function Bh(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function St(e,a,t){var n;return(n=e.idsByKind[a].get(t))!==null&&n!==void 0?n:0}function ya(e,a){var t=G(Et),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;if(r===a||be[r].parent===a){var i=G(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,d=G(Et),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;if(u===a)break;l+=e.idsByKind[u].size}}catch(f){d.e(f)}finally{d.f()}e.nextId=l}function rs(e,a,t){var n=e.nextId++;return e.idsByKind[a].set(t,n),e.lookup[n]={kind:a,key:t},n}function is(e,a,t){for(var n=0,r=Ta(a);n<r.length;n++){var i=r[n],o=e.idsByKind[i].get(t);if(o===void 0)continue;e.lookup[o]=null,e.idsByKind[i].delete(t)}}function Wh(e,a){var t=G(Et),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;if(be[r].parent===null)continue;var i=G(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(y){i.e(y)}finally{i.f()}e.idsByKind[r]=new Map}}catch(y){t.e(y)}finally{t.f()}e.nextId=1;var l=G(Et),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;if(be[c].parent!==null)continue;var u=G(e.idsByKind[c].values()),f;try{for(u.s();!(f=u.n()).done;){var h=f.value;if(h>=e.nextId)e.nextId=h+1}}catch(y){u.e(y)}finally{u.f()}}}catch(y){l.e(y)}finally{l.f()}var g=G(Et),p;try{for(g.s();!(p=g.n()).done;){var m=p.value,v=be[m];if(v.parent===null||!v.isEnabled(a))continue;var b=G(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var _=x.value;e.idsByKind[m].set(_,e.nextId),e.lookup[e.nextId]={kind:m,key:_},e.nextId++}}catch(y){b.e(y)}finally{b.f()}}}catch(y){g.e(y)}finally{g.f()}}function Uh(e,a){var t=G(Et),n;try{for(t.s();!(n=t.n()).done;){var r=n.value,i=e[r],o=a[r];if(i===o)continue;if(i.size!==o.size)return!1;var s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=J(l.value,2),c=d[0],u=d[1];if(o.get(c)!==u)return!1}}catch(f){s.e(f)}finally{s.f()}}}catch(f){t.e(f)}finally{t.f()}return!0}function os(e,a,t){be[a.kind].setHover(e,a.key,t)}function Hh(e,a){return be[a.kind].getCursor(e,a.key)}function Dn(e,a){return"".concat(a).concat(be[e].eventSuffix)}function Ln(e,a){return O(O({},a),{},L({},be[e.kind].payloadKey,e.key))}function $h(e,a,t){var n=be[a.kind].resolveForVerb;return n?n(a,t,e):a}function Vh(e,a){var t=be[a.kind].isHitValid;return t?t(e,a.key):!0}function Ta(e){return Et.filter(function(a){return a===e||be[a].parent===e})}function ms(e,a,t){if(a)a=$h(e,a,t);if(a&&!Vh(e,a))a=null;return a}function Fr(e,a,t){var n=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(a);return ms(e,n,t)}function jh(e,a){if(!e||!a)return e===a;return e.kind===a.kind&&e.key===a.key}function bs(e,a,t){var n={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:ms(e,a,"enter"),o=e.stateManager,s=o.hovered;if(jh(s,i))return;if(s)os(e,s,!1),e.emit(Dn(s.kind,"leave"),Ln(s,n));if(o.setHovered(i),i)os(e,i,!0),e.emit(Dn(i.kind,"enter"),Ln(i,n));e.updateContainerCursor()}function qh(e,a,t,n){n.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",n.handleResize),n.handleMove=function(i){e.hoverResolver.pointerMoved(_t(i))},n.handleMoveBody=function(i){var o=_t(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,{xAttribute:d,yAttribute:c}=l,u=e.settings;s.start(s.pendingNode,o,u.getDraggedNodes,d||"x",c||"y"),s.pendingNode=null}if(s.session)s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault();e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},n.handleLeave=function(i){var o=_t(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),bs(e,null,o),e.emit("leaveStage",s)},n.handleEnter=function(i){var o=_t(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=_t(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},c=Fr(e,l,o);if(c){e.emit(Dn(c.kind,o),Ln(c,d));return}e.emit("".concat(o,"Stage"),d)}};n.handleClick=r("click"),n.handleRightClick=r("rightClick"),n.handleDoubleClick=r("doubleClick"),n.handleWheel=r("wheel"),n.handleDown=function(i){var o=_t(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Fr(e,o,"down");if(l){if(l.kind==="node"&&e.settings.enableNodeDrag)e.dragManager.pendingNode=l.key;e.emit(Dn(l.kind,"down"),Ln(l,s));return}e.emit("downStage",s)},n.handleUp=function(i){var o=_t(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();if(l)e.emit("nodeDragEnd",O({node:l.node,allDraggedNodes:l.allNodes},s));var d=Fr(e,o,"up");if(d){e.emit(Dn(d.kind,"up"),Ln(d,s));return}e.emit("upStage",s)},a.on("mousemove",n.handleMove),a.on("mousemovebody",n.handleMoveBody),a.on("click",n.handleClick),a.on("rightClick",n.handleRightClick),a.on("doubleClick",n.handleDoubleClick),a.on("wheel",n.handleWheel),a.on("mousedown",n.handleDown),a.on("mouseup",n.handleUp),a.on("mouseleave",n.handleLeave),a.on("mouseenter",n.handleEnter),t.on("touchdown",n.handleDown),t.on("touchdown",n.handleMove),t.on("touchup",n.handleUp),t.on("touchmove",n.handleMove),t.on("tap",n.handleClick),t.on("doubletap",n.handleDoubleClick),t.on("touchmove",n.handleMoveBody)}function Xh(e,a){var t=e.graph,n=new Set(["x","y","zIndex","type"]);a.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return n.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},a.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o===null||o===void 0?void 0:o.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},a.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},a.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(j(o))},schedule:!0})},a.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},a.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=G(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;e.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}e.scheduleProcess()},a.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},a.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",a.addNodeGraphUpdate),t.on("nodeDropped",a.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",a.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",a.addEdgeGraphUpdate),t.on("edgeDropped",a.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",a.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",a.clearEdgesGraphUpdate),t.on("cleared",a.clearGraphUpdate)}function Yh(e,a){e.removeListener("nodeAdded",a.addNodeGraphUpdate),e.removeListener("nodeDropped",a.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",a.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",a.addEdgeGraphUpdate),e.removeListener("edgeDropped",a.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",a.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",a.clearEdgesGraphUpdate),e.removeListener("cleared",a.clearGraphUpdate)}var Kh={x:0.5,y:0.5,angle:0,ratio:1},Zh=8,Qh=0.001;function Jh(e){var{coords:a,nodeData:t,dimensions:n,stagePadding:r,zoomToSizeRatioFunction:i,itemSizesReference:o,fitLabels:s,nodeLabelBox:l}=e,d=Object.keys(a);if(!d.length)return e.extent;var c=i(1)||1,u=o==="positions",{width:f,height:h}=n,g=e.extent;for(var p=0;p<Zh;p++){var m=na(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=nt(Kh,n,v,r),x=ss(b,m({x:0,y:0}),f,h),_=ss(b,m({x:1,y:0}),f,h),y=Math.hypot(_.x-x.x,_.y-x.y)||1,T=1/0,D=-1/0,R=1/0,E=-1/0;for(var P=0,S=d.length;P<S;P++){var A=d[P],C=t[A],w=C.size/c*(u?y:1),k=-w,I=w,F=-w,M=w;if(s){var z=l(C,w);if(z){if(z.minX<k)k=z.minX;if(z.maxX>I)I=z.maxX;if(z.minY<F)F=z.minY;if(z.maxY>M)M=z.maxY}}var N=a[A],{x:H,y:W}=N;T=Math.min(T,H+k/y),D=Math.max(D,H+I/y),R=Math.min(R,W-M/y),E=Math.max(E,W-F/y)}var X={x:[T,D],y:[R,E]},V=Math.max(X.x[1]-X.x[0],X.y[1]-X.y[0])||1,Y=Math.max(Math.abs(X.x[0]-g.x[0]),Math.abs(X.x[1]-g.x[1]),Math.abs(X.y[0]-g.y[0]),Math.abs(X.y[1]-g.y[1]));if(g=X,Y/V<Qh)break}return g}function ss(e,a,t,n){var r=Nt(e,a);return{x:(1+r.x)*t/2,y:(1-r.y)*n/2}}var ef=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),tf=1500,nf=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function ls(e){var a,t,n=Ut("style");n.textContent=e,document.head.appendChild(n);var r=((a=(t=n.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&a!==void 0?a:0)>0;return n.remove(),r}var Tt=null;function af(){if(Tt===null){if(Tt=nf,ls("@scope {}"))Tt=`@scope {
`.concat(Tt,`
}`);if(ls("@layer sigma-gesture-hint {}"))Tt=`@layer sigma-gesture-hint {
`.concat(Tt,`
}`)}return Tt}var rf=function(){function e(a){K(this,e),L(this,"hideTimeout",null),this.styleElement=Ut("style"),this.styleElement.textContent=af(),a.appendChild(this.styleElement),this.element=Ut("div",{opacity:"0"},{class:"sigma-gesture-hint"}),a.appendChild(this.element)}return Z(e,[{key:"show",value:function(t,n){var r=this,i=t==="touch"?n.sharedGestureTouchMessage:ef?n.sharedGestureAppleWheelMessage:n.sharedGestureWheelMessage;if(!i)return;if(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout==="number")clearTimeout(this.hideTimeout);this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},tf)}},{key:"kill",value:function(){if(typeof this.hideTimeout==="number")clearTimeout(this.hideTimeout);this.styleElement.remove(),this.element.remove()}}])}(),of=function(){function e(a){K(this,e),L(this,"readBuffer",null),L(this,"fence",null),L(this,"result",new Uint8Array(4)),L(this,"generation",0),L(this,"readGeneration",0),L(this,"lastEvent",null),L(this,"active",!1),L(this,"dirty",!1),L(this,"rafId",null),L(this,"killed",!1),this.options=a}return Z(e,[{key:"pointerMoved",value:function(t){if(this.lastEvent=t,this.active=!0,this.options.isRenderPending())return;this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(this.killed||!this.active||!this.lastEvent)return;if(this.fence){this.dirty=!0;return}this.startRead()}},{key:"startRead",value:function(){var t=this.options,{gl:n,getFrameBuffer:r,getPixelRatio:i,getDownSizingRatio:o}=t;this.readGeneration=this.generation;var s=this.lastEvent,l=Xa(n,s.x,s.y,i(),o()),d=J(l,2),c=d[0],u=d[1];if(!this.readBuffer)this.readBuffer=n.createBuffer();n.bindFramebuffer(n.FRAMEBUFFER,r()),n.bindBuffer(n.PIXEL_PACK_BUFFER,this.readBuffer),n.bufferData(n.PIXEL_PACK_BUFFER,4,n.STREAM_READ),n.readPixels(c,u,1,1,n.RGBA,n.UNSIGNED_BYTE,0),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var n=this;this.rafId=requestAnimationFrame(function(){n.rafId=null,n.poll(t)})}},{key:"poll",value:function(t){var n=this.options,{gl:r,onIndex:i}=n;if(this.killed||!this.fence)return;var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=J(this.result,4),l=s[0],d=s[1],c=s[2],u=s[3];if(this.active)i(Ya(l,d,c,u),t)}if(this.dirty){if(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending())this.startRead()}}},{key:"reset",value:function(){if(this.rafId!==null)cancelAnimationFrame(this.rafId);this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){if(this.killed=!0,this.rafId!==null)cancelAnimationFrame(this.rafId);this.rafId=null;var t=this.options.gl;if(this.fence)t.deleteSync(this.fence);if(this.fence=null,this.readBuffer)t.deleteBuffer(this.readBuffer);this.readBuffer=null}}])}(),ds=function(){function e(a,t){K(this,e),this.key=a,this.size=t}return Z(e,null,[{key:"compare",value:function(t,n){if(t.size>n.size)return-1;if(t.size<n.size)return 1;if(t.key>n.key)return 1;return-1}}])}(),xa=function(){function e(){K(this,e),L(this,"width",0),L(this,"height",0),L(this,"cellSize",0),L(this,"columns",0),L(this,"rows",0),L(this,"cells",{})}return Z(e,[{key:"resizeAndClear",value:function(t,n){this.width=t.width,this.height=t.height,this.cellSize=n,this.columns=Math.ceil(t.width/n),this.rows=Math.ceil(t.height/n),this.cells={}}},{key:"getIndex",value:function(t){var n=Math.floor(t.x/this.cellSize),r=Math.floor(t.y/this.cellSize);return r*this.columns+n}},{key:"add",value:function(t,n,r){var i=new ds(t,n),o=this.getIndex(r),s=this.cells[o];if(!s)s=[],this.cells[o]=s;s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var n=this.cells[t];n.sort(ds.compare)}}},{key:"getLabelsToDisplay",value:function(t,n,r){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*n/i,l=Math.ceil(s),d=[];if(r){var c=Math.max(0,Math.floor(r.x1/this.cellSize)),u=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),h=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize));for(var g=f;g<=h;g++)for(var p=c;p<=u;p++){var m=g*this.columns+p,v=this.cells[m];if(!v)continue;for(var b=0;b<Math.min(l,v.length);b++)d.push(v[b].key)}}else for(var x in this.cells){var _=this.cells[x];for(var y=0;y<Math.min(l,_.length);y++)d.push(_[y].key)}return d}}])}();function sf(e){var{graph:a,hoveredNode:t,highlightedNodes:n,displayedNodeLabels:r}=e,i=new Set,o=new Set(n);if(t)o.add(t);var s=G(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!a.hasNode(d))continue;a.forEachEdge(d,function(h){i.add(h)})}}catch(h){s.e(h)}finally{s.f()}var c=G(r),u;try{var f=function(){var g=u.value;if(o.has(g))return 1;a.forEachEdge(g,function(p,m,v,b){var x=v===g?b:v;if(r.has(x))i.add(p)})};for(c.s();!(u=c.n()).done;)if(f())continue}catch(h){c.e(h)}finally{c.f()}return Array.from(i)}var Yt=150,Kt=50,lf={both:0,node:1,label:2},df={over:0,above:1,below:2,auto:3},us=12,uf=3,cf=function(){function e(a){K(this,e),L(this,"labelGrid",new xa),L(this,"edgeAnchorGrid",new xa),L(this,"displayedNodeLabels",new Set),L(this,"displayedEdgeLabels",new Set),L(this,"edgeLabelCandidates",[]),L(this,"renderedNodeLabels",new Set),L(this,"labelSizeCache",new Map),L(this,"framePassPoints",new Float32Array(0)),L(this,"labelsDirty",!0),this.internals=a}return Z(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new xa,this.edgeAnchorGrid=new xa}},{key:"processWebGLLabels",value:function(t){var n,r=this.internals,{labelProgram:i,primitives:o,nodeDataCache:s}=r,l=(o===null||o===void 0||(n=o.nodes)===null||n===void 0||(n=n.label)===null||n===void 0||(n=n.font)===null||n===void 0?void 0:n.family)||"sans-serif",d=new Map;for(var c=0,u=t.length;c<u;c++){var f=t[c],h=s[f];if(h.visibility==="hidden"||!h.label)continue;var g=h.labelFont||l,p=d.get(g);if(p)p.push(h.label);else d.set(g,[h.label])}var m=G(d),v;try{for(m.s();!(v=m.n()).done;){var b=J(v.value,2),x=b[0],_=b[1],y=ia(x),{family:T,weight:D,style:R}=y,E=i.registerFont(T,D,R);i.ensureGlyphsReady(_,E)}}catch(P){m.e(P)}finally{m.f()}}},{key:"measureNodeLabel",value:function(t){var n,r;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,{labelProgram:o,primitives:s}=i,l=(n=t.labelSize)!==null&&n!==void 0?n:14,d=t.labelFont||(s===null||s===void 0||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",c="".concat(t.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(c))return this.labelSizeCache.get(c);var u=ia(d),{family:f,weight:h,style:g}=u,p=o.registerFont(f,h,g),m=o.measureLabel(t.label,l,p);return this.labelSizeCache.set(c,m),m}},{key:"nodeLabelBox",value:function(t,n){var r,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(t),{width:c,height:u,textHeight:f}=d;if(!c)return null;var h=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:Vt,g=n+h,p=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Tr:0,m=c/2,v=u/2,b=m+p,x=v+p,_=f/2,y=0,T=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":y=-(g+m);break;case"above":T=-(g+_);break;case"below":T=g+_;break;case"over":break;default:y=g+m}var D=(l=t.labelAngle)!==null&&l!==void 0?l:0,R=qa({x:y,y:T},D),{x:E,y:P}=R,S=Math.abs(Math.cos(D)),A=Math.abs(Math.sin(D)),C=S*b+A*x,w=A*b+S*x;return{minX:E-C,maxX:E+C,minY:P-w,maxY:P+w}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),n=this.internals.getDimensions(),{width:r,height:i}=n,o=this.internals.viewportToFramedGraph({x:-Yt,y:-Kt}),s=this.internals.viewportToFramedGraph({x:r+Yt,y:-Kt}),l=this.internals.viewportToFramedGraph({x:-Yt,y:i+Kt}),d=this.internals.viewportToFramedGraph({x:r+Yt,y:i+Kt}),c=Math.min(o.x,s.x,l.x,d.x),u=Math.max(o.x,s.x,l.x,d.x),f=Math.min(o.y,s.y,l.y,d.y),h=Math.max(o.y,s.y,l.y,d.y),g=nt({x:0.5,y:0.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),p=function(z){var N=Nt(g,z);return{x:(1+N.x)*r/2,y:(1-N.y)*i/2}},m=p({x:c,y:f}),v=p({x:u,y:f}),b=p({x:c,y:h}),x=p({x:u,y:h}),_={x1:Math.min(m.x,v.x,b.x,x.x),y1:Math.min(m.y,v.y,b.y,x.y),x2:Math.max(m.x,v.x,b.x,x.x),y2:Math.max(m.y,v.y,b.y,x.y)},y=this.internals,{settings:T,nodeDataCache:D,nodesWithForcedLabels:R}=y,E=this.labelGrid.getLabelsToDisplay(t.ratio,T.labelDensity,_);hr(E,R);for(var P=0,S=E.length;P<S;P++){var A=E[P],C=D[A];if(this.displayedNodeLabels.has(A))continue;if(C.visibility==="hidden"||C.labelVisibility==="hidden")continue;if(!C.label)continue;if(C.x<c||C.x>u||C.y<f||C.y>h)continue;var w=this.internals.framedGraphToViewport(C),{x:k,y:I}=w,F=this.internals.scaleSize(C.size);if(!ot(C)&&F<T.labelRenderedSizeThreshold)continue;if(k<-Yt-F||k>r+Yt+F||I<-Kt-F||I>i+Kt+F)continue;this.displayedNodeLabels.add(A)}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,{nodeDataCache:n,nodeDataTexture:r}=t;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;if(this.framePassPoints.length<i)this.framePassPoints=new Float32Array(i);var o=this.framePassPoints,s=0,l=G(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var c,u,f=d.value,h=n[f];if(!h)continue;var g=r.getIndex(f);if(g<0)continue;o[s*3]=g,o[s*3+1]=(c=$t[h.labelPosition||Ke.labelPosition])!==null&&c!==void 0?c:0,o[s*3+2]=(u=h.labelAngle)!==null&&u!==void 0?u:0,s++}}catch(p){l.e(p)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,n){var r=this.internals,{nodeDataCache:i,labelProgram:o,primitives:s,nodeDataTexture:l}=r,d=[],c=G(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;if(this.renderedNodeLabels.has(f))continue;var h=i[f];if(n&&h.labelDepth!==n)continue;this.renderedNodeLabels.add(f),d.push(f)}}catch(ce){c.e(ce)}finally{c.f()}if(d.length===0)return;if(this.labelsDirty){var g,p,m,v=0;for(var b=0,x=d.length;b<x;b++){var _=i[d[b]];v+=_.label.length}o.reallocate(v);var y=14,T=(g=s===null||s===void 0||(p=s.nodes)===null||p===void 0||(p=p.label)===null||p===void 0?void 0:p.margin)!==null&&g!==void 0?g:Vt,D=Ke.labelPosition,R=(s===null||s===void 0||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",E=new Map,P=0;for(var S=0,A=d.length;S<A;S++){var C,w,k,I,F=d[S],M=i[F],z=M.labelFont||R,N=E.get(z);if(N===void 0){var H=ia(z),{family:W,weight:X,style:V}=H;N=o.registerFont(W,X,V),E.set(z,N)}var Y={text:M.label,x:M.x,y:M.y,size:(C=M.labelSize)!==null&&C!==void 0?C:y,color:M.labelColor,nodeSize:M.size,margin:T,position:(w=M.labelPosition)!==null&&w!==void 0?w:D,hidden:!1,forceLabel:ot(M),type:"default",zIndex:(k=M.zIndex)!==null&&k!==void 0?k:0,parentType:"node",parentKey:F,fontKey:N,labelAngle:(I=M.labelAngle)!==null&&I!==void 0?I:0,nodeIndex:l.getIndex(F)},Se=o.processLabel(F,P,Y);P+=Se}o.invalidateBuffers()}o.render(t)}},{key:"renderBackdrops",value:function(t,n){var r=this.internals,{backdropProgram:i,nodeDataCache:o,nodesWithBackdrop:s,attachmentManager:l,pixelRatio:d,nodeDataTexture:c}=r,u=[],f=G(s),h;try{for(f.s();!(h=f.n()).done;){var g,p=h.value,m=o[p];if(!m||m.visibility==="hidden")continue;if(n&&m.depth!==n)continue;var v=(g=c===null||c===void 0?void 0:c.getIndex(p))!==null&&g!==void 0?g:-1;if(v<0)continue;u.push({key:p,nodeIndex:v})}}catch(ft){f.e(ft)}finally{f.f()}if(u.length===0)return;i.reallocate(u.length);for(var b=0;b<u.length;b++){var x,_,y,T,D,R,E,P,S=u[b],{key:A,nodeIndex:C}=S,w=o[A],k=this.displayedNodeLabels.has(A),I=k?this.measureNodeLabel(w):{width:0,height:0,textHeight:0},{textHeight:F,width:M,height:z}=I,N=0,H=0;if(k&&w.labelAttachment&&l){var W=l.getEntry(A,w.labelAttachment);if(W){var X=w.labelAttachmentPlacement||"below";if(X==="below"||X==="above"){var V=W.height/d;z+=V+dt,M=Math.max(M,W.width/d),H=X==="below"?(V+dt)/2:-(V+dt)/2}else{var Y=W.width/d;M+=Y+dt,z=Math.max(z,W.height/d),N=X==="right"?(Y+dt)/2:-(Y+dt)/2}}}var Se=w.backdropColor?at(w.backdropColor):[255,255,255,255],ce=w.backdropShadowColor?at(w.backdropShadowColor):[0,0,0,128],Ne=Se.map(function(ft){return ft/255}),Dt=ce.map(function(ft){return ft/255}),an=(x=w.backdropShadowBlur)!==null&&x!==void 0?x:12,rn=(_=w.backdropPadding)!==null&&_!==void 0?_:6,on=w.backdropBorderColor?at(w.backdropBorderColor):[0,0,0,0],fl=on.map(function(ft){return ft/255}),gl=(y=w.backdropBorderWidth)!==null&&y!==void 0?y:0,pl=(T=w.backdropCornerRadius)!==null&&T!==void 0?T:0,ui=(D=w.backdropLabelPadding)!==null&&D!==void 0?D:-1,vl=ui<0?rn:ui,ml=(R=lf[(E=w.backdropArea)!==null&&E!==void 0?E:"both"])!==null&&R!==void 0?R:0,bl={key:A,nodeIndex:C,label:w.label,labelWidth:M,labelHeight:z,textHeight:F,type:"default",position:w.labelPosition||Ke.labelPosition,labelAngle:(P=w.labelAngle)!==null&&P!==void 0?P:0,backdropColor:Ne,backdropShadowColor:Dt,backdropShadowBlur:an,backdropPadding:rn,backdropBorderColor:fl,backdropBorderWidth:gl,backdropCornerRadius:pl,backdropLabelPadding:vl,backdropArea:ml,labelBoxOffset:[N,H]};i.processBackdrop(b,bl)}i.invalidateBuffers(),i.render(t)}},{key:"renderLabelBackgrounds",value:function(t,n){var r=this.internals,{labelBackgroundProgram:i,nodeDataCache:o,nodeDataTexture:s}=r,l=be.nodeLabel.writesPickingThisFrame(this.internals),d=[],c=G(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,h=o[f];if(!h||h.visibility==="hidden")continue;if(n&&h.labelDepth!==n)continue;if(!l&&!h.labelBackgroundColor)continue;d.push(f)}}catch(C){c.e(C)}finally{c.f()}if(d.length===0)return;i.reallocate(d.length);for(var g=0;g<d.length;g++){var p,m,v,b,x=d[g],_=o[x],y=(p=s===null||s===void 0?void 0:s.getIndex(x))!==null&&p!==void 0?p:-1;if(y<0)continue;var T=this.measureNodeLabel(_),{width:D,height:R,textHeight:E}=T,P=St(this.internals.pickingState,"nodeLabel",x)||St(this.internals.pickingState,"node",x),S=_.labelBackgroundColor?Pe(_.labelBackgroundColor):Pe("transparent"),A={nodeIndex:y,id:Gt(P),color:S,labelWidth:D,labelHeight:R,textHeight:E,positionMode:(m=$t[_.labelPosition||Ke.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(v=_.labelAngle)!==null&&v!==void 0?v:0,padding:(b=_.labelBackgroundPadding)!==null&&b!==void 0?b:Tr};i.processLabelBackground(g,A)}i.invalidateBuffers(),i.render(t)}},{key:"cacheAttachments",value:function(t){var n=this.internals,{attachmentManager:r,pixelRatio:i,nodeDataCache:o,nodesWithBackdrop:s,graph:l}=n;if(!r)return;var d=G(s),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;if(!this.displayedNodeLabels.has(u))continue;var f=o[u];if(!f||f.visibility==="hidden")continue;if(t&&f.depth!==t)continue;if(!f.labelAttachment)continue;var h=l.getNodeAttributes(u),g=this.measureNodeLabel(f),{width:p,height:m}=g,v={node:u,attributes:h,pixelRatio:i,labelWidth:p,labelHeight:m};r.renderAttachment(u,f.labelAttachment,v)}}catch(b){d.e(b)}finally{d.f()}r.regenerateAtlas()}},{key:"renderAttachments",value:function(t,n){var r=this.internals,{attachmentManager:i,attachmentProgram:o,nodeDataCache:s,nodesWithBackdrop:l,pixelRatio:d,nodeDataTexture:c}=r;if(!i||!o)return;var u=0;o.reallocateAttachments(l.size);var f=G(l),h;try{for(f.s();!(h=f.n()).done;){var g,p,m,v,b=h.value;if(!this.displayedNodeLabels.has(b))continue;var x=s[b];if(!x||x.visibility==="hidden")continue;if(n&&x.labelDepth!==n)continue;if(!x.labelAttachment)continue;var _=i.getEntry(b,x.labelAttachment);if(!_)continue;var y=(g=c===null||c===void 0?void 0:c.getIndex(b))!==null&&g!==void 0?g:-1;if(y<0)continue;var T=this.measureNodeLabel(x),{width:D,height:R,textHeight:E}=T,P=(p=Ao[x.labelAttachmentPlacement||"below"])!==null&&p!==void 0?p:0;o.processAttachment(u,{nodeIndex:y,atlasX:_.x,atlasY:_.y,atlasW:_.width,atlasH:_.height,attachWidth:_.width/d,attachHeight:_.height/d,positionMode:(m=$t[x.labelPosition||Ke.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:P,labelWidth:D,labelHeight:R,textHeight:E,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),u++}}catch(S){f.e(S)}finally{f.f()}if(u===0)return;o.reallocateAttachments(u),i.bindTexture(En),o.invalidateBuffers(),o.render(t)}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,{graph:n,stateManager:r,settings:i,edgesWithForcedLabels:o}=t,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,d=r.hovered,c=sf({graph:n,hoveredNode:(d===null||d===void 0?void 0:d.kind)==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});hr(c,o),this.edgeLabelCandidates=c,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){var n=this.internals,{graph:r,nodeDataCache:i,edgeDataCache:o}=n,s=[],l=new Set;for(var d=0,c=this.edgeLabelCandidates.length;d<c;d++){var u=this.edgeLabelCandidates[d];if(l.has(u))continue;l.add(u);var f=r.extremities(u),h=i[f[0]],g=i[f[1]],p=o[u];if(!p||!h||!g)continue;if(p.visibility==="hidden"||p.labelVisibility==="hidden"||h.visibility==="hidden"||g.visibility==="hidden")continue;if(t&&p.labelDepth!==t)continue;if(!p.label)continue;s.push(u)}return s}},{key:"renderEdgeLabels",value:function(t,n){var r=this.internals,{graph:i,nodeDataCache:o,edgeDataCache:s,primitives:l,edgeLabelProgram:d,nodeDataTexture:c,edgeDataTexture:u}=r;if(!d)return;var f=this.filterEdgeLabelsForDepth(n),h=G(f),g;try{for(h.s();!(g=h.n()).done;){var p=g.value;this.displayedEdgeLabels.add(p)}}catch(Y){h.e(Y)}finally{h.f()}if(f.length===0)return;if(this.labelsDirty){var m,v,b=0,x=G(f),_;try{for(x.s();!(_=x.n()).done;){var y=_.value;b+=s[y].label.length}}catch(Y){x.e(Y)}finally{x.f()}d.reallocate(b);var T=(m=l===null||l===void 0||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&m!==void 0?m:5,D="over",R=0,E=G(f),P;try{for(E.s();!(P=E.n()).done;){var S,A,C=P.value,w=i.extremities(C),k=w[0],I=w[1],F=o[k],M=o[I],z=s[C],N=c.getIndex(k),H=c.getIndex(I),W=u.getIndex(C),X={text:z.label,x:(F.x+M.x)/2,y:(F.y+M.y)/2,size:us,color:z.labelColor,nodeSize:0,nodeIndex:-1,margin:T,position:(S=z.labelPosition)!==null&&S!==void 0?S:D,hidden:!1,forceLabel:ot(z),type:"default",zIndex:(A=z.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:C,fontKey:"",labelAngle:0,sourceX:F.x,sourceY:F.y,targetX:M.x,targetY:M.y,sourceSize:F.size,targetSize:M.size,sourceShape:F.shape||"circle",targetShape:M.shape||"circle",edgeSize:z.size,offset:0,edgeAttributes:z,sourceNodeIndex:N,targetNodeIndex:H,edgeIndex:W},V=d.processEdgeLabel(C,R,X);R+=V}}catch(Y){E.e(Y)}finally{E.f()}d.invalidateBuffers()}d.render(t)}},{key:"renderEdgeLabelBackgrounds",value:function(t,n){var r,i,o=this.internals,{edgeLabelBackgroundProgram:s,edgeLabelProgram:l,edgeDataCache:d,primitives:c,edgeDataTexture:u}=o;if(!u||!l||!s)return;var f=be.edgeLabel.writesPickingThisFrame(this.internals),h=(r=c===null||c===void 0||(i=c.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",p=this.filterEdgeLabelsForDepth(n),m=[],v=G(p),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;if(!f&&!d[x].labelBackgroundColor)continue;m.push(x)}}catch(F){v.e(F)}finally{v.f()}if(m.length===0)return;s.reallocate(m.length);for(var _=0;_<m.length;_++){var y,T,D,R=m[_],E=d[R],P=E.label,S=l.measureLabelAtlasWidth(P),A=(y=E.labelPosition)!==null&&y!==void 0?y:g,C=typeof A==="string"?(T=df[A])!==null&&T!==void 0?T:0:0,w=St(this.internals.pickingState,"edgeLabel",R)||St(this.internals.pickingState,"edge",R),k=E.labelBackgroundColor?Pe(E.labelBackgroundColor):Pe("transparent"),I={edgeIndex:u.getIndex(R),baseFontSize:us,totalTextWidth:S,positionMode:C,margin:h,padding:(D=E.labelBackgroundPadding)!==null&&D!==void 0?D:uf,color:k,id:Gt(w),edgeAttributes:E};s.processEdgeLabelBackground(_,R,I)}s.invalidateBuffers(),s.render(t)}}])}();var hf=function(){function e(a,t,n,r){K(this,e),L(this,"nodeStates",new Map),L(this,"edgeStates",new Map),L(this,"hovered",null),L(this,"dirtyNodes",new Set),L(this,"dirtyEdges",new Set),L(this,"graphStateChanged",!1),L(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=a,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=n,this.customGraphStateDefaults=r,this.graphState=ir(r)}return Z(e,[{key:"getNodeState",value:function(t){t=""+t;var n=this.nodeStates.get(t);if(!n)n=Qi(this.customNodeStateDefaults),this.nodeStates.set(t,n);return n}},{key:"getEdgeState",value:function(t){t=""+t;var n=this.edgeStates.get(t);if(!n)n=Ji(this.customEdgeStateDefaults),this.edgeStates.set(t,n);return n}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,n=G(this.nodeStates),r;try{for(n.s();!(r=n.n()).done;){var i=J(r.value,2),o=i[0],s=i[1];if(s.isHighlighted)t.add(o)}}catch(l){n.e(l)}finally{n.f()}return t}},{key:"setNodeState",value:function(t,n){t=""+t;var r=this.getNodeState(t);if(!Wt(r,n))return;var i=O(O({},r),n);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setEdgeState",value:function(t,n){t=""+t;var r=this.getEdgeState(t);if(!Wt(r,n))return;var i=O(O({},r),n);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setGraphState",value:function(t){if(!Wt(this.graphState,t))return;var n=O(O({},this.graphState),t);n.isIdle=!n.isPanning&&!n.isZooming&&!n.isDragging,this.graphState=n,this.graphStateChanged=!0,this.scheduleRefresh()}},{key:"setNodesState",value:function(t,n){var r=!1,i=G(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(!Wt(l,n))continue;var d=O(O({},l),n);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),r=!0}}catch(c){i.e(c)}finally{i.f()}if(r)this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setEdgesState",value:function(t,n){var r=!1,i=G(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(!Wt(l,n))continue;var d=O(O({},l),n);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),r=!0}}catch(c){i.e(c)}finally{i.f()}if(r)this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"markNodesDirty",value:function(t){var n=G(t),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){n.e(o)}finally{n.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var n=G(this.nodeStates.keys()),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;if(!t(i))this.removeNode(i)}}catch(o){n.e(o)}finally{n.f()}}},{key:"pruneEdges",value:function(t){var n=G(this.edgeStates.keys()),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;if(!t(i))this.removeEdge(i)}}catch(o){n.e(o)}finally{n.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ta("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ta("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=ir(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,n){if(this.hovered&&this.hovered.key===n&&Ta(t).includes(this.hovered.kind))this.hovered=null}},{key:"clearHoveredForKinds",value:function(t){if(this.hovered&&t.includes(this.hovered.kind))this.hovered=null}},{key:"updateGraphStateFromNodes",value:function(){var t,n=!1,r=!1,i=!1,o=G(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=J(s.value,2),d=l[1];if(d.isHovered)n=!0;if(d.isHighlighted)r=!0;if(d.isDragged)i=!0;if(n&&r&&i)break}}catch(u){o.e(u)}finally{o.f()}if(!n&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge")n=!0;var c=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;if(this.graphState.hasHovered!==n||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==c)this.graphStateChanged=!0;this.graphState=O(O({},this.graphState),{},{hasHovered:n,hasHighlighted:r,isDragging:i,isIdle:c})}},{key:"updateGraphStateFromEdges",value:function(){var t,n=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!n){var r=G(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=J(i.value,2),s=o[1];if(s.isHovered){n=!0;break}}}catch(l){r.e(l)}finally{r.f()}}if(this.graphState.hasHovered!==n)this.graphStateChanged=!0;this.graphState=O(O({},this.graphState),{},{hasHovered:n})}},{key:"flushGraphStateFlags",value:function(){if(!this.graphStateFlagsDirty)return;this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1}},{key:"updateHoveredNodeTracking",value:function(t,n,r){var i;if(n.isHovered===r.isHovered)return;if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t)this.hovered=null}},{key:"updateHoveredEdgeTracking",value:function(t,n,r){var i;if(n.isHovered===r.isHovered)return;if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t)this.hovered=null}}])}(),cs=1,hs=2,fs=3,gs=4,ff=function(e){function a(t,n){var r,i,o,s,l,d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};K(this,a),l=oe(this,a),L(l,"nodeReducer",null),L(l,"edgeReducer",null),L(l,"stageCanvas",null),L(l,"mouseLayer",null),L(l,"gestureHint",null),L(l,"extraElements",{}),L(l,"webGLContext",null),L(l,"pickingFrameBuffer",null),L(l,"pickingTexture",null),L(l,"pickingDepthBuffer",null),L(l,"activeListeners",{}),L(l,"nodeVariableEntries",[]),L(l,"edgeVariableEntries",[]),L(l,"edgePathsByName",new Map),L(l,"nodeProgramIndex",{}),L(l,"edgeProgramIndex",{}),L(l,"edgeTextureIndexCache",{}),L(l,"nodeGraphCoords",{}),L(l,"nodeExtent",{x:[0,1],y:[0,1]}),L(l,"matrix",Ce()),L(l,"invMatrix",Ce()),L(l,"correctionRatio",1),L(l,"frameId",0),L(l,"customBBox",null),L(l,"gpuTimerExt",void 0),L(l,"activeGpuTimerQuery",null),L(l,"pendingGpuTimerQueries",[]),L(l,"normalizationFunction",na({x:[0,1],y:[0,1]})),L(l,"graphToViewportRatio",1),L(l,"pickingState",Bh()),L(l,"prevNodeVisibilities",{}),L(l,"width",0),L(l,"height",0),L(l,"autoRescaleFrozen",!1),L(l,"stylesDeclaration",null),L(l,"resolvedStageStyle",{}),L(l,"renderFrame",null),L(l,"contextLost",!1),L(l,"pendingProcess","full"),L(l,"needToRefreshState",!1),L(l,"checkEdgesEventsFrame",null),L(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),L(l,"depthLayers",j(Yn)),L(l,"customLayerPrograms",new Map),L(l,"nodeShapeSlug",null),L(l,"sdfAtlas",null),L(l,"depthRanges",{nodes:{},edges:{}}),L(l,"nodeBaseDepth",{}),L(l,"edgeBaseDepth",{});var{primitives:c,styles:u,settings:f}=d,h=f===void 0?{}:f,{nodeReducer:g,edgeReducer:p,customNodeState:m,customEdgeState:v,customGraphState:b}=d;l.stateManager=new hf(function(){return l.scheduleStateRefresh()},m,v,b);var x=c!==null&&c!==void 0?c:cr;l.stylesDeclaration=u?{nodes:(r=u.nodes)!==null&&r!==void 0?r:it.nodes,edges:(i=u.edges)!==null&&i!==void 0?i:it.edges,stage:u.stage}:it,l.nodeReducer=g!==null&&g!==void 0?g:null,l.edgeReducer=p!==null&&p!==void 0?p:null;var _=Zn(l.stylesDeclaration.nodes);if(l.nodeReducer)_.dependency="graph-state";if(l.edgeStyleAnalysis=Zn(l.stylesDeclaration.edges),l.edgeReducer)l.edgeStyleAnalysis.dependency="graph-state";if(l.stylesDeclaration.stage)l.resolvedStageStyle=ur(l.stylesDeclaration.stage,l.stateManager.graphState);var y=so(h);if(ra(y),y.enableNodeDrag){var{xAttribute:T,yAttribute:D}=_;if((!T||!D)&&!y.dragPositionToAttributes)throw Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(oo(t),!(n instanceof HTMLElement))throw Error("Sigma: container should be an html element.");l.container=n,l.edgeGroups=new Oh(t,function(M,z){for(var N=0;N<M.length;N++){var H=l.stateManager.getEdgeState(M[N]);H.parallelIndex=N,H.parallelCount=z}});var R=new Gh(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(M,z){return l.emit(M,z)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:j(Yn),!(u!==null&&u!==void 0&&u.nodes)&&!qn.every(function(M){return l.depthLayers.includes(M)}))throw Error("Sigma: depthLayers must include ".concat(qn.join(", ")," for the built-in node styles."));if(!(u!==null&&u!==void 0&&u.edges)&&!Xn.every(function(M){return l.depthLayers.includes(M)}))throw Error("Sigma: depthLayers must include ".concat(Xn.join(", ")," for the built-in edge styles."));if(l.itemBuckets={nodes:new Cr(l.depthLayers),edges:new Cr(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Ut("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background)l.container.style.backgroundColor=l.resolvedStageStyle.background;if(l.resolvedStageStyle.cursor)l.container.style.cursor=l.resolvedStageStyle.cursor;var E=new Yo(l.webGLContext),P=new Pr(l.webGLContext,{channels:1}),S=new Ko(l.webGLContext),A=new Pr(l.webGLContext,{channels:4}),C=l.webGLContext,w=new of({gl:C,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(z,N){var H;return bs(l.internals,(H=l.pickingState.lookup[z])!==null&&H!==void 0?H:null,N)}}),k=l.initPrograms(x,y),I=x===null||x===void 0||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,F=null;if(I&&Object.keys(I).length>0)F=new Xo(C,I,function(){return l.scheduleRender()});return l.internals=O(O({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:y,primitives:x,pixelRatio:mn(),graph:t,stateManager:l.stateManager,dragManager:R,hoverResolver:w,nodeStyleAnalysis:_,pickingState:l.pickingState},k),{},{attachmentManager:F,nodeDataTexture:E,nodeFrameTexture:P,edgeDataTexture:S,edgeFrameTexture:A,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(z){return l.getHitAtPosition(z)},setNodeState:function(z,N){return l.setNodeState(z,N)},setEdgeState:function(z,N){return l.setEdgeState(z,N)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(z){return l.viewportToFramedGraph(z)},viewportToGraph:function(z){return l.viewportToGraph(z)},framedGraphToViewport:function(z){return l.framedGraphToViewport(z)},scaleSize:function(z){return l.scaleSize(z)},emit:function(z,N){return l.emit(z,N)}}),l.labelRenderer=new cf(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Jo,l.bindCameraHandlers(),l.mouseCaptor=new Fh(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Nh(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return se(a,e),Z(a,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new bt,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var n=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(n.bindFramebuffer(n.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture)n.deleteTexture(this.pickingTexture);var o=n.createTexture();if(o)n.bindTexture(n.TEXTURE_2D,o),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,r,i,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0),this.pickingTexture=o;if(this.pickingDepthBuffer)n.deleteRenderbuffer(this.pickingDepthBuffer);var s=n.createRenderbuffer();if(s)n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT16,r,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s),this.pickingDepthBuffer=s;return n.bindFramebuffer(n.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var n=this;return this.activeListeners.camera=function(){n.refreshMatrices(),n.labelRenderer.labelsDirty=!0,n.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var{from:i,to:o}=r;if(i.ratio!==o.ratio)n.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){n.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(n){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Oi(i,this.pickingFrameBuffer,n.x,n.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Ya.apply(void 0,j(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return qh(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var n=this;return Xh({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){n.pendingProcess="full",n.scheduleRender()},markNodesDirty:function(i){if(n.internals.nodeStyleAnalysis.dependency!=="graph-state")return;n.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Yh(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(n){if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&n.shape&&n.shape in this.internals.nodeShapeMap)return this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[n.shape]];return Tn(n.shape||"circle")}},{key:"processNodes",value:function(){var n=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),{autoRescale:s,autoRescaleContent:l}=i,d=this.nodeExtent;if(s===!1){var{width:c,height:u}=o;d={x:[-c/2,c/2],y:[-u/2,u/2]}}else if(s!=="once"||!this.autoRescaleFrozen){if(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox)d=Jh({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(H,W){return n.labelRenderer.nodeLabelBox(H,W)}});if(s==="once")this.autoRescaleFrozen=!0}this.nodeExtent=d,this.normalizationFunction=na(this.customBBox||this.nodeExtent);var f=new Jo,h=nt(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",p=!1;ya(this.pickingState,"node");var m=r.nodes();for(var v=0,b=m.length;v<b;v++){var x=m[v],_=this.internals.nodeDataCache[x],y=this.nodeGraphCoords[x];if(_.x=y.x,_.y=y.y,this.normalizationFunction.applyTo(_),_.visibility!==this.prevNodeVisibilities[x])p=!0;if(typeof _.label==="string"&&_.visibility!=="hidden"&&_.labelVisibility!=="hidden")this.labelRenderer.labelGrid.add(x,_.size,this.framedGraphToViewport(_,{matrix:h}));if(g&&_.visibility!=="hidden")this.labelRenderer.edgeAnchorGrid.add(x,_.size,this.framedGraphToViewport(_,{matrix:h}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var T=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var D=this.internals.nodeDataCache,R=G(this.depthLayers),E;try{for(R.s();!(E=R.n()).done;){var P=E.value,S=this.itemBuckets.nodes.getSorted(P,function(N){return D[N].zIndex});if(S.length===0)continue;this.depthRanges.nodes[P]=[{offset:T,count:S.length}];var A=G(S),C;try{for(A.s();!(C=A.n()).done;){var w=C.value;this.nodeBaseDepth[w]=P,rs(this.pickingState,"node",w),this.addNodeToProgram(w,T++)}}catch(N){A.e(N)}finally{A.f()}}}catch(N){R.e(N)}finally{R.f()}this.nodeProgram.invalidateBuffers();for(var k=0,I=m.length;k<I;k++)this.prevNodeVisibilities[m[k]]=this.internals.nodeDataCache[m[k]].visibility;this.labelRenderer.processWebGLLabels(m);var F=G(this.customLayerPrograms.values()),M;try{for(F.s();!(M=F.n()).done;){var z=M.value.program;if(z.cacheData)z.cacheData()}}catch(N){F.e(N)}finally{F.f()}return p}},{key:"processEdges",value:function(){var n=this.internals.graph,r=n.edges();this.edgeProgram.reallocate(r.length);var i=0;ya(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=G(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=this.itemBuckets.edges.getSorted(d,function(g){return o[g].zIndex});if(c.length===0)continue;this.depthRanges.edges[d]=[{offset:i,count:c.length}];var u=G(c),f;try{for(u.s();!(f=u.n()).done;){var h=f.value;this.edgeBaseDepth[h]=d,rs(this.pickingState,"edge",h),this.addEdgeToProgram(h,i++)}}catch(g){u.e(g)}finally{u.f()}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(n,r,i){var o=this.nodeProgramIndex[n];if(o===void 0)return;gr(this.depthRanges.nodes,r,o),pr(this.depthRanges.nodes,i,o)}},{key:"updateEdgeDepthRanges",value:function(n,r,i){var o=this.edgeProgramIndex[n];if(o===void 0)return;gr(this.depthRanges.edges,r,o),pr(this.depthRanges.edges,i,o)}},{key:"handleSettingsUpdate",value:function(){var n=this,r=this.internals.settings;if(this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries)this.camera.constrainState=function(i){return n.cleanCameraState(i,r.cameraPanBoundaries&&Q(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})};else this.camera.constrainState=null;if(this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint)this.gestureHint.kill(),this.gestureHint=null;return this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=O({},n),d=s||this.nodeExtent,c=J(d.x,2),u=c[0],f=c[1],h=J(d.y,2),g=h[0],p=h[1],m=[this.graphToViewport({x:u,y:g},{cameraState:n}),this.graphToViewport({x:f,y:g},{cameraState:n}),this.graphToViewport({x:u,y:p},{cameraState:n}),this.graphToViewport({x:f,y:p},{cameraState:n})],v=1/0,b=-1/0,x=1/0,_=-1/0;m.forEach(function(w){var{x:k,y:I}=w;v=Math.min(v,k),b=Math.max(b,k),x=Math.min(x,I),_=Math.max(_,I)});var y=b-v,T=_-x,D=this.getDimensions(),{width:R,height:E}=D,P=0,S=0;if(y>=R){if(b<R-o)P=b-(R-o);else if(v>o)P=v-o}else if(b>R+o)P=b-(R+o);else if(v<-o)P=v+o;if(T>=E){if(_<E-o)S=_-(E-o);else if(x>o)S=x-o}else if(_>E+o)S=_-(E+o);else if(x<-o)S=x+o;if(P||S){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:n}),C=this.viewportToFramedGraph({x:P,y:S},{cameraState:n});P=C.x-A.x,S=C.y-A.y,l.x+=P,l.y+=S}return l}},{key:"refreshMatrices",value:function(){var n=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=nt(n,r,i,o),this.invMatrix=nt(n,r,i,o,!0),this.correctionRatio=zi(this.matrix,n,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var n;this.emit("beforeProcess"),(n=this.internals.attachmentManager)===null||n===void 0||n.clear();var r=O({},this.pickingState.idsByKind),i=this.processNodes();if(this.pendingProcess==="full"||i)this.processEdges();if(Wh(this.pickingState,this.internals),!Uh(r,this.pickingState.idsByKind))this.internals.hoverResolver.invalidate();this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var n=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return n.internals.hoverResolver.frameRendered(),n.emit("afterRender"),n};if(this.renderFrame)cancelAnimationFrame(this.renderFrame),this.renderFrame=null;if(this.resize(),this.pendingProcess!=="none"||this.needToRefreshState)this.labelRenderer.labelsDirty=!0;if(this.pendingProcess!=="none")this.processData();if(this.needToRefreshState)this.refreshState();if(this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none")this.processData();if(this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),{labelProgram:l,labelBackgroundProgram:d}=s;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=d}var c=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;if(c)c.forEach(function(Y){return Y.resetDebugStats()});if(this.internals.settings.DEBUG_gpuTimerQueries)this.beginGpuTimerQuery();this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var u=this.getRenderParams(),f=be.edge.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var h=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),p=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(h.bindFramebuffer(h.FRAMEBUFFER,this.pickingFrameBuffer),h.viewport(0,0,g,p),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(fs),this.internals.edgeDataTexture.bind(gs),this.edgeFramePass.run(u,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(cs),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),{data:v,count:b}=m;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,u,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(hs)}if(this.internals.settings.renderEdgeLabels)this.labelRenderer.computeDisplayedEdgeLabels();var x=G(this.customLayerPrograms.values()),_;try{for(x.s();!(_=x.n()).done;){var y=_.value.program;if(y.preRender)y.preRender(u)}}catch(Y){x.e(Y)}finally{x.f()}h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA);var T=!this.internals.settings.hideLabelsOnMove||!o,D=G(this.depthLayers),R;try{for(D.s();!(R=D.n()).done;){var E=R.value,P=G(this.customLayerPrograms.values()),S;try{for(P.s();!(S=P.n()).done;){var A=S.value;if(A.depth===E)A.program.render(u)}}catch(Y){P.e(Y)}finally{P.f()}var C=this.depthRanges.edges[E];if(C&&(!this.internals.settings.hideEdgesOnMove||!o)){var w=G(C),k;try{for(w.s();!(k=w.n()).done;){var I=k.value,{offset:F,count:M}=I;if(M>0)this.edgeProgram.render(f,F,M)}}catch(Y){w.e(Y)}finally{w.f()}}if(this.internals.settings.renderEdgeLabels&&T)this.labelRenderer.renderEdgeLabelBackgrounds(be.edgeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),E),this.labelRenderer.renderEdgeLabels(u,E);this.labelRenderer.cacheAttachments(E),this.labelRenderer.renderBackdrops(O(O({},u),{},{pickingFrameBuffer:null}),E);var z=this.depthRanges.nodes[E];if(z){var N=G(z),H;try{for(N.s();!(H=N.n()).done;){var W=H.value,{offset:X,count:V}=W;if(V>0)this.nodeProgram.render(u,X,V)}}catch(Y){N.e(Y)}finally{N.f()}}if(!T)continue;if(this.labelRenderer.renderAttachments(O(O({},u),{},{pickingFrameBuffer:null}),E),this.labelRenderer.renderLabelBackgrounds(be.nodeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),E),this.internals.settings.renderLabels)this.labelRenderer.renderWebGLLabels(u,E)}}catch(Y){D.e(Y)}finally{D.f()}if(this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer)h.bindFramebuffer(h.READ_FRAMEBUFFER,this.pickingFrameBuffer),h.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),h.blitFramebuffer(0,0,g,p,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,h.COLOR_BUFFER_BIT,h.NEAREST);if(this.internals.settings.DEBUG_gpuTimerQueries)this.endGpuTimerQuery();if(this.pollGpuTimerQueries(),c)this.logRenderStats(c);return r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(n){return n!==null})}},{key:"logRenderStats",value:function(n){var r={},i=G(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=O({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}}},{key:"getGpuTimerExtension",value:function(){if(this.gpuTimerExt===void 0){if(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),!this.gpuTimerExt);}return this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var n=this.getGpuTimerExtension();if(!n)return;var r=this.webGLContext,i=r.createQuery();if(!i)return;r.beginQuery(n.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i}},{key:"endGpuTimerQuery",value:function(){if(!this.gpuTimerExt||!this.activeGpuTimerQuery)return;this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length===0)return;var n=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(u){var f=u.query;return n.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=n.getParameter(r.GPU_DISJOINT_EXT),o=[],s=G(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!n.getQueryParameter(d.query,n.QUERY_RESULT_AVAILABLE)){o.push(d);continue}if(!i)var c=n.getQueryParameter(d.query,n.QUERY_RESULT);n.deleteQuery(d.query)}}catch(u){s.e(u)}finally{s.f()}this.pendingGpuTimerQueries=o}},{key:"postEvaluateNode",value:function(n,r,i){var o=n;if(o.x===void 0)o.x=r.x;if(o.y===void 0)o.y=r.y;n.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,c,u=J(this.nodeVariableEntries[s],2),f=u[0],h=u[1];o[f]=(d=(c=o[f])!==null&&c!==void 0?c:r[f])!==null&&d!==void 0?d:h.default}}},{key:"addNode",value:function(n){var r=this.internals.graph.getNodeAttributes(n),i=this.stateManager.getNodeState(n),o=this.internals.nodeDataCache[n]||{};if(Qn(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(n,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}if(typeof o.x!=="number"||typeof o.y!=="number")throw Error('Sigma: could not find a valid position (x, y) for node "'.concat(n,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");if(this.internals.nodeShapeMap){if(!o.shape||!(o.shape in this.internals.nodeShapeMap))o.shape=Object.keys(this.internals.nodeShapeMap)[0]}else if(this.nodeShapeSlug)o.shape=this.nodeShapeSlug;this.internals.nodeDataCache[n]=o,this.nodeGraphCoords[n]={x:o.x,y:o.y},mt(this.internals.nodesWithForcedLabels,n,ot(o)),mt(this.internals.nodesWithBackdrop,n,fr(o)),this.itemBuckets.nodes.set(n,o.depth)}},{key:"updateNode",value:function(n){this.addNode(n);var r=this.internals.nodeDataCache[n];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(n){is(this.pickingState,"node",n),this.itemBuckets.nodes.remove(n),delete this.internals.nodeDataCache[n],delete this.nodeGraphCoords[n],delete this.nodeProgramIndex[n],this.internals.nodeDataTexture.free(n),this.internals.dragManager.removeNode(n),this.stateManager.removeNode(n),this.internals.nodesWithForcedLabels.delete(n),this.internals.nodesWithBackdrop.delete(n)}},{key:"postEvaluateEdge",value:function(n,r){var i=n;for(var o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,d,c=J(this.edgeVariableEntries[o],2),u=c[0],f=c[1];i[u]=(l=(d=i[u])!==null&&d!==void 0?d:r[u])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(n,r,i){var o;if(i.parallelCount<=1)return;var s=this.internals.graph.source(n),l=this.internals.graph.target(n),d=s===l,c=d?r.selfLoopPath||r.path:r.parallelPath||r.path,u=c?this.edgePathsByName.get(c):void 0;if(!(u!==null&&u!==void 0&&u.spread))return;var f=(o=r.parallelSpread)!==null&&o!==void 0?o:0.25,h=u.spread.compute(i.parallelIndex,i.parallelCount,f);if(!d&&this.internals.graph.isDirected(n)&&s>l)h=-h;r[u.spread.variable]=h}},{key:"addEdge",value:function(n){var r=this.internals.graph.getEdgeAttributes(n),i=this.stateManager.getEdgeState(n),o={};if(Jn(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(n,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}this.applyEdgeSpread(n,o,i),this.internals.edgeDataCache[n]=o,mt(this.internals.edgesWithForcedLabels,n,ot(o)),this.itemBuckets.edges.set(n,o.depth)}},{key:"updateEdge",value:function(n){this.addEdge(n)}},{key:"removeEdge",value:function(n){this.itemBuckets.edges.remove(n),delete this.internals.edgeDataCache[n],delete this.edgeProgramIndex[n],delete this.edgeTextureIndexCache[n],this.internals.edgeDataTexture.free(n),is(this.pickingState,"edge",n),this.stateManager.removeEdge(n),this.internals.edgesWithForcedLabels.delete(n)}},{key:"clearNodeIndices",value:function(){var n;if(this.labelRenderer.resetLabelGrid(),!this.autoRescaleFrozen)this.nodeExtent={x:[0,1],y:[0,1]};this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(n=this.internals.nodeDataTexture)===null||n===void 0||n.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var n;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(n=this.internals.edgeDataTexture)===null||n===void 0||n.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),ya(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),ya(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(n,r){var i,o=this.internals.nodeDataCache[n];this.internals.nodeDataTexture.allocate(n),(i=this.internals.nodeDataTexture).updateNode.apply(i,[n,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(j(ta(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(n);this.nodeProgram.process(St(this.pickingState,"node",n),r,o,s),this.nodeProgramIndex[n]=r}},{key:"addEdgeToProgram",value:function(n,r){var i,o,s=this.internals.edgeDataCache[n],l=this.internals.graph.source(n),d=this.internals.graph.target(n),c=this.internals.edgeDataTexture.allocate(n);this.edgeTextureIndexCache[n]=c;var u=l===d,f=!u&&((i=(o=this.stateManager.getEdgeState(n))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,h=this.edgeProgram.resolveEdgeIds(s,u,f),{pathId:g,headId:p,tailId:m,headLengthRatio:v,tailLengthRatio:b}=h;this.internals.edgeDataTexture.updateEdge(n,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(d),s.size,v,b,g,p,m),this.edgeProgram.process(St(this.pickingState,"edge",n),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[d],s,c),this.edgeProgramIndex[n]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:fs,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:hs,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:gs,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:cs,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var n=this.internals.settings,{stagePadding:r,autoRescale:i}=n;return i?r||0:0}},{key:"getLayerElement",value:function(n){if(n==="mouse")return this.mouseLayer;var r=this.extraElements[n];if(!r)throw Error('Sigma: layer "'.concat(n,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var n=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){if(!n.webGLContext)return;if(i.preventDefault(),n.contextLost=!0,n.renderFrame)cancelAnimationFrame(n.renderFrame),n.renderFrame=null;n.gpuTimerExt=void 0,n.activeGpuTimerQuery=null,n.pendingGpuTimerQueries=[],n.emit("webglContextLost")}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){if(n.webGLContext&&!n.webGLContext.isContextLost())n.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var n=this.webGLContext,r=n.createFramebuffer();if(!r)throw Error("Sigma: cannot create picking frame buffer");n.bindFramebuffer(n.FRAMEBUFFER,r);var i=n.createTexture();if(!i)throw Error("Sigma: cannot create picking texture");n.bindTexture(n.TEXTURE_2D,i),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0);var o=n.createRenderbuffer();if(!o)throw Error("Sigma: cannot create picking depth buffer");if(n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT16,1,1),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error("Sigma: picking framebuffer is not complete");n.bindFramebuffer(n.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(n,r){var i=this,o=this.webGLContext,s=Uo(o,this.pickingFrameBuffer,i,n===null||n===void 0?void 0:n.nodes,r.antialiasNodes),{nodeProgram:l,labelProgram:d,backdropProgram:c,labelBackgroundProgram:u,attachmentProgram:f,framePass:h,shapeSlug:g,shapeNameToIndex:p,shapeGlobalIds:m,variables:v}=s;if(this.nodeProgram=l,this.nodeFramePass=h,this.nodeVariableEntries=Object.entries(v),g)this.nodeShapeSlug=g;var b=Ho(o,this.pickingFrameBuffer,i,n===null||n===void 0?void 0:n.edges,r.antialiasEdges,n===null||n===void 0?void 0:n.nodes),{edgeProgram:x,createLabelPrograms:_,framePass:y,variables:T,paths:D}=b;return this.createEdgeLabelPrograms=_,this.edgeProgram=x,this.edgeFramePass=y,this.edgeVariableEntries=Object.entries(T),this.edgePathsByName=new Map(D.map(function(R){return[R.name,R]})),{labelProgram:d,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:c,labelBackgroundProgram:u,attachmentProgram:f,nodeShapeMap:p!==null&&p!==void 0?p:null,nodeGlobalShapeIds:m!==null&&m!==void 0?m:null}}},{key:"restoreWebGLContext",value:function(){var n,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(n=l.nodeDataTexture)===null||n===void 0||n.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=G(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;u.program.kill(),u.program=u.factory(this.webGLContext)}}catch(f){d.e(f)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(n,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[n])throw Error('Sigma: a layer named "'.concat(n,'" already exists'));var o=Ut(r,{position:"absolute"},{class:"sigma-".concat(n)});if(i.style)Object.assign(o.style,i.style);if(this.extraElements[n]=o,"beforeLayer"in i&&i.beforeLayer)this.getLayerElement(i.beforeLayer).before(o);else if("afterLayer"in i&&i.afterLayer)this.getLayerElement(i.afterLayer).after(o);else this.container.appendChild(o);return o}},{key:"createCanvas",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(n,"canvas",r)}},{key:"createWebGLContext",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(n,r);if(r.hidden)i.remove();var o=i.getContext("webgl2",O({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(n){if(n==="stage"||n==="mouse")throw Error('Sigma: cannot kill built-in layer "'.concat(n,'"'));var r=this.extraElements[n];if(!r)throw Error("Sigma: cannot kill layer ".concat(n,", which does not exist"));return r.remove(),delete this.extraElements[n],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(n,r,i){var o;if(!this.depthLayers.includes(r))throw Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(n))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);if(this.customLayerPrograms.set(n,{depth:r,factory:i,program:s}),s.cacheData)s.cacheData();return this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(n){var r=this.customLayerPrograms.get(n);if(r)r.program.kill(),this.customLayerPrograms.delete(n),this.scheduleRender();return this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(n){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=n,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(n){if(n===this.internals.graph)return this;if(this.stateManager.pruneNodes(function(r){return n.hasNode(r)}),this.stateManager.pruneEdges(function(r){return n.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null)cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null;return this.internals.graph=n,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var n=this.customBBox||this.nodeExtent;return{width:n.x[1]-n.x[0]||1,height:n.y[1]-n.y[0]||1}}},{key:"getNodeDisplayData",value:function(n){var r=this.internals.nodeDataCache[n];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(n){var r=this.internals.edgeDataCache[n];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(n){return this.stateManager.getNodeState(n)}},{key:"getEdgeState",value:function(n){return this.stateManager.getEdgeState(n)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(n,r){return this.stateManager.setNodeState(n,r),this}},{key:"setEdgeState",value:function(n,r){return this.stateManager.setEdgeState(n,r),this}},{key:"setGraphState",value:function(n){return this.stateManager.setGraphState(n),this}},{key:"_setPanning",value:function(n){this.stateManager.setGraphState({isPanning:n})}},{key:"_setZooming",value:function(n){this.stateManager.setGraphState({isZooming:n})}},{key:"_hasNodeDrag",value:function(){var n=this.internals.dragManager;return!!(n.pendingNode||n.session)}},{key:"_showGestureHint",value:function(n){var r=this.internals.settings;if(r.gestureTarget!=="shared")return;this.gestureHint=this.gestureHint||new rf(this.container),this.gestureHint.show(n,r)}},{key:"setNodesState",value:function(n,r){return this.stateManager.setNodesState(n,r),this}},{key:"setEdgesState",value:function(n,r){return this.stateManager.setEdgesState(n,r),this}},{key:"updateContainerCursor",value:function(){var n=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=n?Hh(this.internals,n)||r:r}},{key:"refreshStageStyle",value:function(){if(this.resolvedStageStyle=ur(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0)this.container.style.backgroundColor=this.resolvedStageStyle.background;this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return O({},this.internals.settings)}},{key:"getSetting",value:function(n){return this.internals.settings[n]}},{key:"getStyles",value:function(){return O({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return O({},this.internals.primitives)}},{key:"setSetting",value:function(n,r){return this.internals.settings[n]=r,ra(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(n,r){return this.setSetting(n,r(this.internals.settings[n])),this}},{key:"setSettings",value:function(n){return this.internals.settings=O(O({},this.internals.settings),n),ra(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(n){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=mn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!n&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(j(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}if(this.webGLContext)this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio);return this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var n=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){if(n.refreshNodeState(g))s=!0});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=G(this.stateManager.dirtyNodes),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;if(this.refreshNodeState(c))s=!0}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){if(n.refreshEdgeState(g))s=!0});else if(this.edgeStyleAnalysis.dependency!=="static"){var u=G(this.stateManager.dirtyEdges),f;try{for(u.s();!(f=u.n()).done;){var h=f.value;if(this.refreshEdgeState(h))s=!0}}catch(g){u.e(g)}finally{u.f()}}if(this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage)this.refreshStageStyle();if(this.stateManager.clearDirtyTracking(),s)this.pendingProcess="full"}},{key:"refreshNodeState",value:function(n){var r=this.internals.nodeDataCache[n];if(!r||this.nodeReducer){var i,o,s,l,d=(i=this.internals.nodeDataCache[n])===null||i===void 0?void 0:i.depth,c=(o=this.internals.nodeDataCache[n])===null||o===void 0?void 0:o.zIndex,u=(s=this.internals.nodeDataCache[n])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(n);var f=this.internals.nodeDataCache[n];if(this.internals.attachmentManager&&f.labelAttachment!==u)this.internals.attachmentManager.invalidateNode(n);var h;if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap)h=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]];else h=Tn(f.shape||"circle");if((l=this.internals.nodeDataTexture).updateNode.apply(l,[n,f.x,f.y,f.size,h].concat(j(ta(f)),[f.color])),d&&f.depth!==d)this.updateNodeDepthRanges(n,d,f.depth);var g=this.nodeProgramIndex[n];if(g!==void 0)this.addNodeToProgram(n,g),this.nodeProgram.invalidateBuffers();return c!==void 0&&f.zIndex!==c}var p=this.internals.graph.getNodeAttributes(n),m=this.stateManager.getNodeState(n),{size:v,shape:b,depth:x,zIndex:_,labelAttachment:y,rotationAlignment:T,labelRotationAlignment:D,color:R}=r;Qn(this.stylesDeclaration.nodes,p,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,p,m);var E=this.nodeGraphCoords[n],P=r.x!==E.x||r.y!==E.y;if(P)E.x=r.x,E.y=r.y;if(this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap){if(!r.shape||!(r.shape in this.internals.nodeShapeMap))r.shape=Object.keys(this.internals.nodeShapeMap)[0]}else if(this.nodeShapeSlug)r.shape=this.nodeShapeSlug;if(this.internals.attachmentManager&&r.labelAttachment!==y)this.internals.attachmentManager.invalidateNode(n);if(mt(this.internals.nodesWithForcedLabels,n,ot(r)),mt(this.internals.nodesWithBackdrop,n,fr(r)),P||r.size!==v||r.shape!==b||r.rotationAlignment!==T||r.labelRotationAlignment!==D||r.color!==R){var S,A;if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap)A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]];else A=Tn(r.shape||"circle");(S=this.internals.nodeDataTexture).updateNode.apply(S,[n,r.x,r.y,r.size,A].concat(j(ta(r)),[r.color]))}if(this.itemBuckets.nodes.set(n,r.depth),r.depth!==x)this.updateNodeDepthRanges(n,x,r.depth);var C=this.nodeProgramIndex[n];if(C!==void 0)this.addNodeToProgram(n,C),this.nodeProgram.invalidateBuffers();return r.zIndex!==_}},{key:"refreshEdgeState",value:function(n){var r=this.internals.edgeDataCache[n];if(!r||this.edgeReducer){var i=r===null||r===void 0?void 0:r.depth,o=r===null||r===void 0?void 0:r.zIndex;this.updateEdge(n);var s=this.internals.edgeDataCache[n];if(i&&s.depth!==i)this.updateEdgeDepthRanges(n,i,s.depth);var l=this.edgeProgramIndex[n];if(l!==void 0)this.addEdgeToProgram(n,l),this.edgeProgram.invalidateBuffers();return o!==void 0&&s.zIndex!==o}var d=this.internals.graph.getEdgeAttributes(n),c=this.stateManager.getEdgeState(n),{depth:u,zIndex:f,size:h,path:g,selfLoopPath:p,parallelPath:m,head:v,tail:b}=r;if(Jn(this.stylesDeclaration.edges,d,c,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,d),this.applyEdgeSpread(n,r,c),mt(this.internals.edgesWithForcedLabels,n,ot(r)),this.itemBuckets.edges.set(n,r.depth),r.depth!==u)this.updateEdgeDepthRanges(n,u,r.depth);var x=this.edgeProgramIndex[n];if(x!==void 0){var _=r.size!==h||r.path!==g||r.selfLoopPath!==p||r.parallelPath!==m||r.head!==v||r.tail!==b;if(_)this.addEdgeToProgram(n,x),this.edgeProgram.invalidateBuffers();else{var y=this.internals.graph.source(n),T=this.internals.graph.target(n),D=this.internals.nodeDataCache[y],R=this.internals.nodeDataCache[T],E=this.edgeTextureIndexCache[n];this.edgeProgram.process(St(this.pickingState,"edge",n),x,D,R,r,E),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(n){var r=this,i=(n===null||n===void 0?void 0:n.skipIndexation)!==void 0?n===null||n===void 0?void 0:n.skipIndexation:!1,o=(n===null||n===void 0?void 0:n.schedule)!==void 0?n.schedule:!1,s=!n||!n.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(D){return r.addNode(D)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(D){return r.addEdge(D)}),this.pendingProcess="full";else{var l,d,c=((l=n.partialGraph)===null||l===void 0?void 0:l.nodes)||[];for(var u=0,f=(c===null||c===void 0?void 0:c.length)||0;u<f;u++){var h,g,p=""+c[u],m=(h=this.internals.nodeDataCache[p])===null||h===void 0?void 0:h.labelAttachment;if(this.updateNode(p),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[p])!==null&&g!==void 0&&g.labelAttachment||m))this.internals.attachmentManager.invalidateNode(p);if(i){var v=this.nodeProgramIndex[p];if(v===void 0)throw Error('Sigma: node "'.concat(p,`" can't be repaint`));this.addNodeToProgram(p,v)}}if(i&&c.length>0)this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0;var b=(n===null||n===void 0||(d=n.partialGraph)===null||d===void 0?void 0:d.edges)||[];for(var x=0,_=b.length;x<_;x++){var y=""+b[x];if(this.updateEdge(y),i){var T=this.edgeProgramIndex[y];if(T===void 0)throw Error('Sigma: edge "'.concat(y,`" can't be repaint`));this.addEdgeToProgram(y,T)}}if(i&&b.length>0)this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0;if(!i&&this.pendingProcess!=="full")this.pendingProcess=b.length>0?"full":"nodes"}if(o)this.scheduleRender();else this.render();return this}},{key:"scheduleRender",value:function(){var n=this;if(!this.renderFrame)this.renderFrame=requestAnimationFrame(function(){n.render()});return this}},{key:"scheduleRefresh",value:function(n){return this.refresh(O(O({},n),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(n,r){var i=this.camera.getState(),{ratio:o,angle:s,x:l,y:d}=i,c=this.internals.settings,{minCameraRatio:u,maxCameraRatio:f}=c;if(typeof f==="number")r=Math.min(r,f);if(typeof u==="number")r=Math.max(r,u);var h=r/o,g={x:this.width/2,y:this.height/2},p=this.viewportToFramedGraph(n),m=this.viewportToFramedGraph(g);return{angle:s,x:(p.x-m.x)*(1-h)+l,y:(p.y-m.y)*(1-h)+d,ratio:r}}},{key:"viewRectangle",value:function(){var n=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:n.x,y1:n.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?nt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=Nt(o,n);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?nt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=Nt(o,{x:n.x/this.width*2-1,y:1-n.y/this.height*2});if(isNaN(s.x))s.x=0;if(isNaN(s.y))s.y=0;return s}},{key:"viewportToGraph",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(n,r))}},{key:"graphToViewport",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(n),r)}},{key:"graphToFramedGraph",value:function(n){return this.normalizationFunction(n)}},{key:"framedGraphToGraph",value:function(n){return this.normalizationFunction.inverse(n)}},{key:"getGraphToViewportRatio",value:function(){var n={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(n.x-r.x,2)+Math.pow(n.y-r.y,2)),o=this.graphToViewport(n),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var n=this.nodeGraphCoords,r=Object.keys(n);if(!r.length)return{x:[0,1],y:[0,1]};var i=1/0,o=-1/0,s=1/0,l=-1/0;for(var d=0,c=r.length;d<c;d++){var u=n[r[d]],{x:f,y:h}=u;if(f<i)i=f;if(f>o)o=f;if(h<s)s=h;if(h>l)l=h}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(n){return this.customBBox=n,this.scheduleRender(),this}},{key:"kill",value:function(){var n,r,i,o,s;if(this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame)cancelAnimationFrame(this.renderFrame),this.renderFrame=null;var l=this.container;while(l.firstChild)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(n=this.internals.edgeLabelProgram)===null||n===void 0||n.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var d=G(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value.program;u.kill()}}catch(g){d.e(g)}finally{d.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas)this.sdfAtlas=null;if(this.internals.nodeDataTexture)this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null;if(this.internals.nodeFrameTexture)this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null;if(this.internals.edgeDataTexture)this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null;if(this.internals.edgeFrameTexture)this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null;if(this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var h in this.extraElements)this.extraElements[h].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return n/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])}(vn);var ys=ff;function xs(e){var a=e!==null&&e!==void 0?e:{},t=a.segments,n=t===void 0?16:t,r=`
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t ∈ [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;return{name:"curved",segments:n,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}var qr=Ia(Fs(),1);var Nf=/data|date|(^|_)dt(_|$)|(^|_)dat(_|$)/i;function Nr(e){if(e==null||e==="")return null;if(typeof e==="number"){if(e>100000000000){let n=new Date(e);return n.getUTCFullYear()*1e4+(n.getUTCMonth()+1)*100+n.getUTCDate()}return null}let a=String(e).trim(),t=a.match(/^(\d{4})-(\d{2})-(\d{2})/);if(t)return+t[1]*1e4+ +t[2]*100+ +t[3];if(t=a.match(/^(\d{2})\/(\d{2})\/(\d{4})/),t)return+t[3]*1e4+ +t[2]*100+ +t[1];if(/^\d{12,}$/.test(a))return Nr(Number(a));return null}function Gf(e,a,t){let n=Number(e[a]);if(Number.isInteger(n)&&n>=180001&&n<=220012){let i=n%100;return i>=1&&i<=12?Math.floor(n/100)*1e4+i*100:null}if(!Number.isInteger(n)||n<1800||n>2200)return null;let r=t?Number(e[t]):NaN;return n*1e4+(Number.isInteger(r)&&r>=1&&r<=12?r*100:0)}function Gr(e){if(e.length===0)return null;let a=Object.keys(e[0]),t=a.find((i)=>/^ano/i.test(i)),n=a.find((i)=>/^mes(_|$)/i.test(i)),r=t?(i)=>Gf(i,t,n):null;for(let i of a){if(!Nf.test(i))continue;let o=0,s=0;for(let l of e){let d=l[i];if(d==null||d==="")continue;if(o++,Nr(d)!=null)s++}if(o>0&&s/o>=0.8)return(l)=>Nr(l[i])??r?.(l)??null}return r}function zs(e){let a=Gr(e);if(!a)return e;return e.map((t,n)=>({row:t,i:n,k:a(t)})).sort((t,n)=>{if(t.k==null&&n.k==null)return t.i-n.i;if(t.k==null)return 1;if(n.k==null)return-1;return n.k-t.k||t.i-n.i}).map((t)=>t.row)}function Of(){return new Date().getFullYear()+1}function Ms(e){if(e==null||!Number.isFinite(e))return null;let a=Math.floor(e/1e4);return a>=1950&&a<=Of()?a:null}function Ns(e,a,t,n,r){let i=new Set,o=(u)=>{if(r.untilYear==null)return!1;let f=n(u);return f!=null&&f>r.untilYear},s=(u)=>{i.add(u);for(let f of e.children.get(u)??[])s(f)},l=new Set([e.root]),d=(u)=>{l.add(u);let f=e.children.get(u)??[],h=!1;for(let p of f){if(u===e.root&&r.hiddenChips.has(p)){s(p),c(p);continue}if(d(p))h=!0}if(u===e.root)return!0;let g=!o(u)&&!(t(u)&&f.length>0&&!h);if(!g)i.add(u);return g},c=(u)=>{l.add(u);for(let f of e.children.get(u)??[])c(f)};d(e.root);for(let u of a)if(!l.has(u)&&o(u))i.add(u);return i}function Or(e,a){let t=e.children.get(a)??[];if(t.length===0)return[a];return t.flatMap((n)=>Or(e,n))}function Gs(e,a,t=8){let n=Math.max(0,a-e),r=[1,2,5,10,20,25,50].find((s)=>n/s<=t-1)??100,i=Math.ceil(e/r)*r,o=[];for(let s=i;s<=a;s+=r)o.push(s);return o}var Os=["#4a72a0","#c07830","#b04a4c","#5a9490","#4a8040","#b09030","#8060a0","#c07880","#806050","#909090"],Xr={empresa:"#4a72a0",socio:"#7a9ec0",contrato:"#b07838",doacao:"#8060a0",estabelecimento:"#4a7a9a",pagamento:"#a04848",registro:"#3a8878"},Bf="#f0c060",Wf="#2a2a3a",Bs="#1e2436",Js="#3a4a6a",Ws="#6a8ab0",Us=0,Br=new Map,Yr=new Set,Zt=new Set,Me=new Map,en=new Map,Hs=new Set,zn=new Map,Te=null,Ae=null,ue=null,nn="",re="radial",Kr=10,Aa=null,Uf=new Set([10,20,30,40]),Ea=768;function We(){return window.innerWidth<=Ea}var Wr=7,Hf=60;function Zr(e){return e<Hf?"radial":"pack"}var Jt=new Set,qe=new Set,In=new Set,Rt=null,Qt=new Map,el=new Map,Mn=null,Da=null,ai=null,tl=null,La=new Map,ri=window.__DATASET_COLORS??{},$f=window.__DATASET_META??{},Vf=new Set,nl=[],ii="",jf="";function qf(e,a,t){let n=(h)=>parseInt(h.slice(1),16),r=n(e)>>16&255,i=n(e)>>8&255,o=n(e)&255,s=n(a)>>16&255,l=n(a)>>8&255,d=n(a)&255,c=Math.round(r+(s-r)*t).toString(16).padStart(2,"0"),u=Math.round(i+(l-i)*t).toString(16).padStart(2,"0"),f=Math.round(o+(d-o)*t).toString(16).padStart(2,"0");return`#${c}${u}${f}`}function Xf(e){return e.replace(/\D/g,"").length===14}function Yf(e){return e.replace(/\D/g,"").slice(0,8)}function ht(e){let a=document.getElementById("status");if(a)a.textContent=e}function $s(e){let a=document.getElementById("status");if(!a)return;a.dataset.loading=e?"true":"false"}function Kf(e){let a=Math.max(0,Math.floor(e/1000)),t=Math.floor(a/60),n=String(a%60).padStart(2,"0");return`${t}:${n}`}function Zf(e){let a=performance.now();$s(!0);let t=()=>{ht(`${e} ${Kf(performance.now()-a)}`)};t();let n=window.setInterval(t,1000);return{stop(r){window.clearInterval(n);let i=Math.max(0,performance.now()-a);if($s(!1),r)ht(r);return i}}}function oi(e,a){return`${e}|${JSON.stringify(a)}`}function Ur(){return String(Kr)}function Vs(e){let a=Number(e??"");if(!Number.isFinite(a))return 10;return Uf.has(a)?a:10}var wa=new Map;function al(e,a){let t=wa.get(a)??[a],n=[];for(let r of t){if(!e.hasNode(r))continue;for(let i of e.neighbors(r)){let o=Me.get(i);if(o==="group"||o==="empresa")continue;if(i===nn)continue;n.push(i)}}return n}function Qf(){let e=new Set;if(!ue)return e;let a=Aa,t=Me.get(ue),n=[];if(t==="group"&&a?.hasNode(ue))for(let r of al(a,ue))n.push(...en.get(r)??[]);else n.push(...en.get(ue)??[]);for(let r of n)e.add(oi(r.datasetId,r.attributes));return e}function tn(){let e=Qf(),a=document.querySelectorAll(".lookup-table tbody tr[data-row-signature]");for(let t of a){let n=t.dataset.rowSignature,r=!!n&&e.has(n);t.classList.toggle("linked",r)}}var js=500,Jf=160,eg=600;function qs(e){return Math.round(Math.min(js,Math.max(Jf,js*e/eg)))}var At=new WeakMap;function ka(e,a){e.previousElementSibling?.classList.toggle("expanded",a);let n=e.classList.contains("expanded"),r=At.get(e),i=n||r?e.getBoundingClientRect().height:0;if(r?.cancel(),At.delete(e),a===n&&!r)return;let o=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(a){if(e.classList.add("expanded"),o)return;let l=e.scrollHeight,d=qs(l-i),c=e.animate([{height:`${i}px`,opacity:i?1:0.4},{height:`${l}px`,opacity:1}],{duration:d,easing:"cubic-bezier(0.22, 1, 0.36, 1)"});e.querySelector(".lookup-table")?.animate([{transform:"translateY(-10px)"},{transform:"none"}],{duration:d,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}),At.set(e,c),c.finished.then(()=>At.delete(e),()=>{});return}if(o||!i){e.classList.remove("expanded");return}let s=e.animate([{height:`${i}px`,opacity:1},{height:"0px",opacity:0.4}],{duration:qs(i),easing:"cubic-bezier(0.65, 0, 0.35, 1)"});At.set(e,s),s.finished.then(()=>{At.delete(e),e.classList.remove("expanded")},()=>{})}function tg(e){let a=document.getElementById("lookup-panel"),t=document.getElementById("lookup-body");if(!a||!t)return;let n=t.querySelector(`.lookup-section[data-dataset-id="${e}"]`);if(!n)return;let r=n.querySelector(".lookup-section-header"),i=n.querySelector(".lookup-section-body");for(let o of t.querySelectorAll(".lookup-section-body.expanded"))if(o!==i)ka(o,!1);if(i)ti(i),ka(i,!0);r?.classList.add("expanded"),a.classList.add("open"),n.scrollIntoView({behavior:"smooth",block:"start"})}function Qr(e,a=!1){ht(e);let t=document.getElementById("loading-overlay");if(!t)return;t.style.display="",t.classList.add("failed");let n=t.querySelector(".loading-text");if(n)n.textContent=e;if(t.querySelector(".loading-retry")?.remove(),!a)return;let r=document.createElement("button");r.type="button",r.className="loading-retry",r.textContent="Tentar de novo",r.addEventListener("click",()=>location.reload()),t.appendChild(r)}var ng=20000;async function ag(e){let a=`entities/${e}.json`,t=new AbortController,n=setTimeout(()=>t.abort(),ng);try{let r=await fetch(a,{signal:t.signal});if(!r.ok){let i=await r.text().catch(()=>"(unreadable)");throw Error(`API error ${r.status}`)}return await r.json()}finally{clearTimeout(n)}}function rg(e){if(!Br.has(e))Br.set(e,Os[Us%Os.length]),Us++;return Br.get(e)}function ig(e){let a=parseInt(e.slice(1),16),t=Math.min(255,(a>>16&255)+80),n=Math.min(255,(a>>8&255)+80),r=Math.min(255,(a&255)+80);return`#${t.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}`}function Xs(e,a,t){let n=typeof t==="string"?{empresaId:t}:t??{};if(n.datasetId){let o=ri[n.datasetId]??Xr[e]??"#888888";return{label:"",fullLabel:a,size:9,color:o,type:"circle",x:Math.random()*10,y:Math.random()*10}}let r=n.empresaId?rg(n.empresaId):"#aaaaaa",i;if(e==="empresa")i=n.isRoot?22:18;else if(e==="socio")i=11;else i=9;return{label:a,fullLabel:a,size:i,isRoot:n.isRoot??!1,color:e==="empresa"?r:ig(r),type:"circle",x:Math.random()*10,y:Math.random()*10}}function Fn(){return{color:Js,size:1.2,zIndex:1}}function Ys(e){if(e==null)return!0;let a=(typeof e==="object"?JSON.stringify(e):String(e)).trim();return a===""||a==="-"||a==="—"||a==="null"}function Ra(e){if(e==null)return"—";if(typeof e==="object")return JSON.stringify(e);return String(e)}function og(e,a,t,n,r){let i=`${e}|${a}|${JSON.stringify(r)}`;if(Hs.has(i))return;Hs.add(i);let o=en.get(e)??[];o.push({datasetId:a,datasetLabel:t,relatedCompanyCnpj:n,attributes:r}),en.set(e,o)}var sg={br_cgu_licitacao_contrato:"\uD83D\uDCCB",br_cgu_cartao_pagamento:"\uD83D\uDCB3",br_cgu_compras_governamentais:"\uD83D\uDED2",br_tse_eleicoes:"\uD83D\uDDF3",br_ms_cnes:"\uD83C\uDFE5",br_me_exportadoras_importadoras:"\uD83C\uDF10"};function lg(e){return sg[e]??"◈"}function Pn(e,a,t,n,r){if(!Yr.has(a)){Yr.add(a),Me.set(a,"group");let o=a.startsWith("group:")?a.split(":").slice(2).join(":"):"",s=o?lg(o):"",l=s?`${s} ${t}`:t;e.addNode(a,{label:l,fullLabel:l,size:15,color:n,type:"circle",x:Math.random()*10,y:Math.random()*10})}let i=`${r}→${a}`;if(!Zt.has(i)&&e.hasNode(r)&&e.hasNode(a)){if(Zt.add(i),!e.hasEdge(r,a))e.addEdge(r,a,Fn())}}function Jr(e,a){Jt.clear(),La.clear();let t=nn;if(!t||!e.hasNode(t))return;let{children:n}=Pa(e,t);e.setNodeAttribute(t,"x",0),e.setNodeAttribute(t,"y",0);let r=n.get(t)??[];if(r.length===0)return;let i=new Map,o=new Map;for(let[g,p]of n){if(!a||g===t){i.set(g,p);continue}let m=p.filter((x)=>(n.get(x)?.length??0)>0),v=p.filter((x)=>(n.get(x)?.length??0)===0);if(v.length<=Wr){i.set(g,p);continue}let b=v.slice(0,Wr);i.set(g,[...m,...b]),o.set(g,v.slice(Wr-1))}let s=new Map,l=(g)=>{let p=1+(i.get(g)??[]).reduce((m,v)=>m+l(v),0);return s.set(g,p),p};l(t);let d=new Map,c=(g,p)=>{let m=i.get(g)??[];d.set(p,Math.max(d.get(p)??0,m.length));for(let v of m)c(v,p+1)};c(t,0);let u=[0,Math.max(180,r.length*50)],f=(g)=>{while(u.length<=g){let p=u.length-1;u.push(u[p]+Math.max(160,Math.max(1,d.get(p)??1)*38))}return u[g]},h=(g,p,m,v)=>{let b=i.get(g)??[];if(b.length===0)return;let x=b.reduce((D,R)=>D+(s.get(R)??1),0),_=p===0?v:v*0.82,y=m+(v-_)/2,T=f(p+1);for(let D of b){let R=_*(s.get(D)??1)/x,E=y+R/2;e.setNodeAttribute(D,"x",Math.cos(E)*T),e.setNodeAttribute(D,"y",Math.sin(E)*T),h(D,p+1,y,R),y+=R}};h(t,0,-Math.PI/2,2*Math.PI);for(let[,g]of o){let[p,...m]=g,v=e.getNodeAttribute(p,"x"),b=e.getNodeAttribute(p,"y");La.set(p,`+${g.length} mais`);for(let x of m)Jt.add(x),e.setNodeAttribute(x,"x",v),e.setNodeAttribute(x,"y",b)}}function Pa(e,a){let t=new Map,n=new Map([[a,0]]),r=new Set([a]),i=[a],o=(s,l)=>{let d=String(Me.get(s)??""),c=String(Me.get(l)??"");if(d!==c)return d.localeCompare(c);let u=String(e.getNodeAttribute(s,"fullLabel")??e.getNodeAttribute(s,"label")??s),f=String(e.getNodeAttribute(l,"fullLabel")??e.getNodeAttribute(l,"label")??l);return u.localeCompare(f)};while(i.length>0){let s=i.shift(),l=n.get(s)??0,d=[],c=e.neighbors(s).filter((u)=>e.hasNode(u)).sort(o);for(let u of c){if(r.has(u))continue;r.add(u),n.set(u,l+1),d.push(u),i.push(u)}t.set(s,d)}return{children:t,depth:n,visited:r}}function dg(e){let a=nn;if(!a||!e.hasNode(a))return;let{children:t,depth:n,visited:r}=Pa(e,a),i=new Map,o=0,s=(b)=>{let x=t.get(b)??[];if(x.length===0){let T=o++;return i.set(b,T),T}let _=x.map(s),y=(_[0]+_[_.length-1])/2;return i.set(b,y),y};s(a);let l=Math.max(...n.values(),0),d=Math.max(o,1),c=Math.max(...[...r].map((b)=>String(e.getNodeAttribute(b,"fullLabel")??e.getNodeAttribute(b,"label")??"").length),0),u=Math.max(1,Math.min(1.8,c/24)),f=Math.max(84,Math.min(220,2600/d*u)),h=Math.max(360,Math.min(760,5200/(l+1)*Math.min(1.7,u))),g=i.get(a)??0,p=(l+1)*h/2;for(let b of r){let x=n.get(b)??0,_=i.get(b)??0,y=String(Me.get(b)??""),T=y==="group"?18:y==="empresa"?-12:y==="socio"?12:0;e.setNodeAttribute(b,"x",x*h-p+T),e.setNodeAttribute(b,"y",(_-g)*f)}let m=e.nodes().filter((b)=>!r.has(b));if(m.length===0)return;let v=Math.max(220,m.length*24);m.forEach((b,x)=>{let _=x/m.length*2*Math.PI;e.setNodeAttribute(b,"x",-h),e.setNodeAttribute(b,"y",v*Math.sin(_))})}function ug(e){let a=nn;if(!a||!e.hasNode(a))return;let{children:t,visited:n}=Pa(e,a),r=new Map,i=(h)=>{let p=1+(t.get(h)??[]).reduce((m,v)=>m+i(v),0);return r.set(h,p),p},o=i(a),s=Math.max(180,Math.sqrt(o)*30),l=(h,g,p,m,v)=>{for(let b of m){let x=p+b.radius+v;if(Math.hypot(h-b.x,g-b.y)<x)return!0}return!1},d=(h)=>{let g=[...h].sort((S,A)=>(r.get(A)??1)-(r.get(S)??1)),p=[],m=(S)=>Math.max(1,Math.sqrt(r.get(S)??1)),v=0.35,b=0.95,x=0.18;for(let S of g){let A=m(S),C=null;for(let w=0;w<=2200;w+=0.35){let k=Math.max(A+0.25,0.95*Math.sqrt(w)+A+0.12),I=Math.cos(w)*k,F=Math.sin(w)*k;if(l(I,F,A,p,0.18))continue;C={id:S,x:I,y:F,radius:A};break}if(!C){let w=(p.length+1)*(A*2.2+0.18);C={id:S,x:w,y:0,radius:A}}p.push(C)}let _=1/0,y=-1/0,T=1/0,D=-1/0,R=1;for(let S of p)_=Math.min(_,S.x-S.radius),y=Math.max(y,S.x+S.radius),T=Math.min(T,S.y-S.radius),D=Math.max(D,S.y+S.radius);let E=(_+y)/2,P=(T+D)/2;for(let S of p)S.x-=E,S.y-=P,R=Math.max(R,Math.hypot(S.x,S.y)+S.radius);return{circles:p,extentRadius:R}},c=(h,g,p,m)=>{e.setNodeAttribute(h,"x",g),e.setNodeAttribute(h,"y",p);let v=t.get(h)??[];if(v.length===0)return;let{circles:b,extentRadius:x}=d(v),y=Math.max(m*0.86,28)/x;for(let T of b){let D=T.radius*y;c(T.id,g+T.x*y,p+T.y*y,D)}};c(a,0,0,s);let u=e.nodes().filter((h)=>!n.has(h));if(u.length===0)return;let f=Math.max(220,u.length*24);u.forEach((h,g)=>{let p=g/u.length*2*Math.PI;e.setNodeAttribute(h,"x",-s*1.7),e.setNodeAttribute(h,"y",f*Math.sin(p))})}function si(e,a,t){requestAnimationFrame(()=>{if(re==="3d")return;if(re!=="radial-compact")Jt.clear(),La.clear();if(re==="forceatlas2"){let n=qr.default.inferSettings(e);qr.default.assign(e,{iterations:150,settings:n})}else if(re==="pack")ug(e);else if(re==="collapsible-tree")dg(e);else if(re==="radial-compact")Jr(e,!0);else Jr(e,!1);Te?.refresh(),t?.()})}function cg(){let e=document.createElement("style");e.textContent=`
    #lookup-panel, #node-details-panel {
      scrollbar-width: thin;
      scrollbar-color: #42427a #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar,
    #node-details-panel *::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    #lookup-panel *::-webkit-scrollbar-track,
    #node-details-panel *::-webkit-scrollbar-track {
      background: #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar-thumb,
    #node-details-panel *::-webkit-scrollbar-thumb {
      background: #42427a;
      border-radius: 6px;
      border: 2px solid #0a0f22;
    }
    #lookup-panel *::-webkit-scrollbar-thumb:hover,
    #node-details-panel *::-webkit-scrollbar-thumb:hover {
      background: #4f46e5;
    }
    #lookup-panel {
      position: fixed;
      top: 46px;
      left: 0;
      width: 33vw;
      min-width: 320px;
      max-width: 90vw;
      /* As tall as its sections, up to the space between the bars. */
      height: auto;
      min-height: 0;
      max-height: calc(100vh - 46px - 30px);
      border-radius: 0 0 10px 0;
      background: #0f0f22;
      color: #e0e0e0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 1000;
      transform: translateX(-100%);
      transition: transform 0.25s ease;
      box-shadow: 4px 0 20px rgba(0,0,0,0.5);
      font-family: system-ui, sans-serif;
      font-size: 0.85rem;
    }
    #lookup-panel.open {
      transform: translateX(0);
    }
    #lookup-panel[data-dock="right"] {
      left: auto;
      right: 0;
      transform: translateX(100%);
      box-shadow: -4px 0 20px rgba(0,0,0,0.5);
      border-radius: 0 0 0 10px;
    }
    #lookup-panel[data-dock="bottom"] {
      border-radius: 0;
      top: auto;
      bottom: 30px;
      width: 100% !important;
      max-width: 100%;
      height: 40vh;
      min-height: 0;
      max-height: calc(100vh - 46px - 30px - 80px);
      border-top: 1px solid #23234a;
      transform: translateY(calc(100% + 30px));
      box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
    }
    #lookup-panel[data-dock="right"].open,
    #lookup-panel[data-dock="bottom"].open {
      transform: none;
    }
    /* With the lookup panel on the right, the node-details card swaps to
       the left so the two don't stack on the same edge. */
    body[data-lookup-dock="right"] #node-details-panel {
      right: auto;
      left: 0;
      border-left: none;
      border-right: 1px solid #23234a;
      border-radius: 0 0 10px 0;
      transform: translateX(-100%);
      box-shadow: 4px 4px 20px rgba(0,0,0,0.45);
    }
    body[data-lookup-dock="right"] #node-details-panel.open {
      transform: translateX(0);
    }
    /* With the lookup panel at the bottom, the node-details card shares
       that strip: same height (--bottom-h, synced from the lookup panel in
       updateGraphLayout), docked bottom-right, and the lookup panel gives
       up its width (--details-w) while the card is open. */
    body[data-lookup-dock="bottom"] #node-details-panel {
      top: auto;
      bottom: 30px;
      left: auto;
      right: 0;
      width: 34vw;
      min-width: 260px;
      max-width: 60vw;
      height: var(--bottom-h, 40vh);
      max-height: none;
      /* Same surface and top edge as the lookup panel beside it, so the two
         headers line up as one bar — the left border divides them. */
      background: #0f0f22;
      border-top: 1px solid #23234a;
      border-bottom: none;
      border-radius: 0;
      transform: translateY(calc(100% + 30px));
      box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
    }
    body[data-lookup-dock="bottom"] #node-details-panel.open {
      transform: none;
    }
    @media (min-width: ${Ea+1}px) {
      body[data-lookup-dock="bottom"][data-details-open] #lookup-panel {
        width: calc(100% - var(--details-w, 34vw)) !important;
      }
    }
    #lookup-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    #lookup-header,
    #node-details-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      background: #080814;
      border-bottom: 1px solid #23234a;
      flex-shrink: 0;
      user-select: none;
      /* Equal heights whatever buttons each header holds (the dock glyph is
         taller than ✕), so side-by-side headers share one bottom line. */
      box-sizing: border-box;
      min-height: 53px;
    }
    #lookup-title,
    #node-details-title {
      font-weight: 700;
      font-size: 0.88rem;
      color: #93c5fd;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: 0.5rem;
    }
    #lookup-close,
    #lookup-dock,
    #node-details-close {
      background: none;
      border: none;
      color: #888;
      cursor: pointer;
      font-size: 1rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }
    #lookup-dock {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
    }
    #lookup-dock svg {
      display: block;
    }
    #lookup-close:hover,
    #lookup-dock:hover,
    #node-details-close:hover {
      background: #2e2e4e;
      color: #fff;
    }
    #lookup-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 0.5rem 0;
    }
    .lookup-section {
      margin: 0.28rem 0.55rem;
      border: 1px solid #23234a;
      border-radius: 10px;
      overflow: hidden;
      background: #12122b;
      transition: border-color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease;
      max-height: 450px;
      display: flex;
      flex-direction: column;
    }
    .lookup-section-header {
      flex-shrink: 0;
    }
    .lookup-section:hover {
      border-color: #3a3a68;
      box-shadow: 0 6px 14px rgba(0,0,0,0.24);
      transform: translateY(-1px);
    }
    .lookup-section.added {
      border-color: #2f8f5b;
      box-shadow: 0 0 0 1px rgba(47,143,91,0.35);
    }
    .lookup-section.empty {
      opacity: 0.5;
    }
    .lookup-section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.55rem 1rem;
      cursor: pointer;
      user-select: none;
      transition: background 0.1s;
    }
    .lookup-section-header:hover {
      background: linear-gradient(90deg, #1d1d3d 0%, #25254d 100%);
    }
    .lookup-section-header.empty {
      cursor: default;
    }
    .lookup-section-title {
      font-size: 0.78rem;
      color: white;
      letter-spacing: 0.01em;
    }
    .lookup-section-title:hover {
      color: white;
      opacity: 1;
    }
    .lookup-section-header.expanded .lookup-section-title {
      color: #a5b4fc;
    }
    .lookup-section-header.expanded {
      background: linear-gradient(90deg, #23234f 0%, #2c2c69 100%);
    }
    .lookup-badge {
      background: #312e81;
      color: #a5b4fc;
      border-radius: 10px;
      padding: 0.1rem 0.5rem;
      font-size: 0.68rem;
      font-weight: 700;
    }
    .lookup-section-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .lookup-add-btn {
      background: none;
      border: 1px solid #4f46e5;
      color: #818cf8;
      border-radius: 4px;
      padding: 0.15rem 0.55rem;
      font-size: 0.68rem;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s;
    }
    .lookup-add-btn:hover { background: #4f46e5; color: #fff; }
    .lookup-add-btn:disabled { opacity: 0.3; cursor: default; }
    .lookup-section-body {
      display: none;
      overflow-x: auto;
      background: #0a0f22;
      border-top: 1px solid #1f2a44;
    }
    .lookup-section-body.expanded {
      display: block;
      overflow: auto;
      min-height: 0;
    }
    .lookup-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.72rem;
    }
    .lookup-table thead th {
      position: sticky;
      top: 0;
      background: #121a34;
      color: #93c5fd;
      text-align: left;
      padding: 0.4rem 0.75rem;
      font-size: 0.62rem;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      white-space: nowrap;
      border-bottom: 1px solid #1f2a44;
    }
    .lookup-table td {
      padding: 0.38rem 0.75rem;
      border-bottom: 1px solid #18213f;
      color: #dbeafe;
      white-space: nowrap;
      max-width: 220px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lookup-table tbody tr:nth-child(odd) td { background: #0a0f22; }
    .lookup-table tbody tr:nth-child(even) td { background: #0b132b; }
    .lookup-table tbody tr:hover td { background: #121a34; color: #dbeafe; }
    .lookup-table tbody tr.linked td {
      background: #1d2b52 !important;
      color: #e6f0ff;
      box-shadow: inset 0 0 0 1px rgba(129, 140, 248, 0.45);
    }
    /* Row has no corresponding graph node (beyond the per-dataset graph cap) —
       clicking it can't highlight anything, so dim it to signal that upfront. */
    .lookup-table tbody tr.row-no-node td {
      color: #5c6584;
      cursor: default;
    }
    .lookup-table tbody tr.row-no-node:hover td {
      color: #5c6584;
    }
    .lookup-skeleton {
      padding: 1rem;
      color: #44446a;
      font-size: 0.78rem;
      font-style: italic;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .lookup-skeleton::before {
      content: "";
      width: 14px; height: 14px;
      border: 2px solid #4f46e5;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      flex-shrink: 0;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .lookup-error {
      padding: 0.6rem 1rem;
      color: #f87171;
      font-size: 0.75rem;
      background: #200a0a;
    }
    .chevron {
      font-size: 0.6rem;
      color: #44446a;
      transition: transform 0.2s;
    }
    .lookup-section-header.expanded .chevron {
      transform: rotate(90deg);
      color: #818cf8;
    }
    .cnpj-link {
      color: #a5b4fc;
      cursor: pointer;
      text-decoration: underline dotted;
    }
    .cnpj-link:hover { color: #fff; }
    .node-entity-link { display: inline-block; margin: 0 0 0.6rem; font-size: 0.8rem; }
    .lookup-more {
      display: block;
      width: 100%;
      min-height: 40px;
      padding: 0.55rem;
      font: 700 0.62rem 'Space Mono', monospace;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #a5b4fc;
      background: #0d1430;
      border: none;
      border-top: 1px solid #1f2a44;
      cursor: pointer;
    }
    .lookup-more:hover { color: #fff; background: #121a3a; }
    .lookup-more[hidden] { display: none; }
    #lookup-fab {
      position: fixed;
      left: 14px;
      bottom: 52px;
      z-index: 20;
      min-height: 44px;
      padding: 0 1.1rem;
      font: 700 0.66rem 'Space Mono', monospace;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #0a0a18;
      background: #e8b84b;
      border: none;
      border-radius: 22px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.45);
      cursor: pointer;
    }
    #lookup-fab[hidden] { display: none; }
    #lookup-back {
      background: none;
      border: none;
      color: #818cf8;
      cursor: pointer;
      font-size: 0.85rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      margin-right: 0.25rem;
    }
    #lookup-back:hover {
      background: #2e2e4e;
      color: #fff;
    }
    #node-details-panel {
      position: fixed;
      top: 46px;
      right: 0;
      width: max-content;
      min-width: 200px;
      max-width: min(520px, 92vw);
      /* Starts as compact as its content allows (just enough for the header
         title + close button at minimum) and only grows — width up to the
         cap above (a two-column key/value row rarely needs the full 520px,
         so most cards end up narrower than that), and height capped at the
         full space below the toolbar/above the footer — #node-details-body's
         overflow-y:auto only kicks in past that cap, so scrolling is a
         fallback, not the default for typical short node-detail cards. */
      max-height: calc(100vh - 46px - 30px);
      background: #0c1024;
      color: #e0e0e0;
      display: flex;
      flex-direction: column;
      z-index: 1200;
      border-left: 1px solid #23234a;
      border-bottom: 1px solid #23234a;
      border-radius: 0 0 0 10px;
      transform: translateX(100%);
      transition: transform 0.2s ease;
      box-shadow: -4px 4px 20px rgba(0,0,0,0.45);
      font-family: system-ui, sans-serif;
      font-size: 0.82rem;
    }
    #node-details-panel.open {
      transform: translateX(0);
    }
    #node-details-body {
      overflow-y: auto;
      padding: 0.55rem 0.7rem 0.8rem;
      flex: 1;
      min-height: 0;
    }
    .node-detail-entry {
      border: 1px solid #1f2a44;
      border-radius: 6px;
      margin-bottom: 0.6rem;
      overflow: hidden;
      background: #0a0f22;
    }
    .node-detail-entry h4 {
      margin: 0;
      padding: 0.42rem 0.55rem;
      font-size: 0.72rem;
      color: #bfdbfe;
      background: #121a34;
      border-bottom: 1px solid #1f2a44;
      letter-spacing: 0.02em;
    }
    .node-detail-meta {
      border: 1px solid #1f2a44;
      border-radius: 6px;
      background: #0b132b;
      color: #cbd5e1;
      margin-bottom: 0.6rem;
      overflow: hidden;
    }
    .node-detail-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }
    .node-detail-table th,
    .node-detail-table td {
      border-bottom: 1px solid #18213f;
      text-align: left;
      vertical-align: top;
      padding: 0.36rem 0.5rem;
      word-break: break-word;
    }
    .node-detail-table th {
      width: 42%;
      color: #93c5fd;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .node-detail-table td {
      color: #dbeafe;
      font-size: 0.75rem;
    }
    .node-detail-empty {
      color: #9ca3af;
      font-style: italic;
      padding: 0.4rem 0.2rem;
    }
    /* Layout rail: icon buttons over the graph's top-left corner. The
       container already reflows around the docked lookup panel; only the
       node-details card, when it sits on the left, pushes the rail. */
    #layout-rail {
      position: absolute;
      top: 12px;
      left: 12px;
      z-index: 15;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 4px;
      background: rgba(12, 16, 36, 0.86);
      border: 1px solid #23234a;
      border-radius: 10px;
      backdrop-filter: blur(4px);
    }
    .layout-btn {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      color: #8a93b8;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 7px;
      cursor: pointer;
    }
    .layout-btn:hover:not(:disabled) { color: #e0e0e0; background: #161c3a; }
    .layout-btn[aria-pressed="true"] {
      color: #e8b84b;
      background: #1a1f3f;
      border-color: #4a3f1c;
    }
    .layout-btn:disabled { opacity: 0.35; cursor: default; }
    .layout-btn:focus-visible, .gd-chip:focus-visible, .gd-play:focus-visible {
      outline: 2px solid #e8b84b;
      outline-offset: 1px;
    }
    /* Bottom dock: dataset chips + timeline, over the graph's bottom edge. */
    /* Anchored left with a cap, so the node-details card (top right, as
       tall as its content) rarely reaches it. */
    #graph-dock {
      position: absolute;
      left: 12px;
      right: 12px;
      max-width: 760px;
      bottom: 10px;
      z-index: 15;
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 7px 9px;
      background: rgba(12, 16, 36, 0.88);
      border: 1px solid #23234a;
      border-radius: 10px;
      backdrop-filter: blur(4px);
      font: 0.68rem 'Space Mono', monospace;
      color: #8a93b8;
    }
    /* The node-details card, when it sits on the left (lookup docked
       right), would cover the rail: move the rail past it. */
    @media (min-width: ${Ea+1}px) {
      body[data-details-open][data-lookup-dock="right"] #layout-rail {
        left: calc(var(--details-w, 0px) + 12px);
      }
    }
    .gd-chips {
      display: flex;
      gap: 5px;
      overflow-x: auto;
      scrollbar-width: thin;
      scrollbar-color: #42427a transparent;
      padding-bottom: 1px;
    }
    .gd-chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 28px;
      padding: 0 10px;
      font: inherit;
      color: #c8d0e0;
      background: #12172f;
      border: 1px solid #2a3155;
      border-radius: 14px;
      cursor: pointer;
      white-space: nowrap;
    }
    .gd-chip:hover { border-color: var(--chip-color); }
    .gd-chip[aria-pressed="false"] { color: #5a6080; background: transparent; }
    .gd-chip[aria-pressed="false"] .gd-name { text-decoration: line-through; }
    .gd-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--chip-color);
    }
    .gd-chip[aria-pressed="false"] .gd-dot { background: transparent; box-shadow: inset 0 0 0 1.5px var(--chip-color); }
    .gd-count { color: #6b7aaa; }
    .gd-time {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .gd-play {
      flex: none;
      width: 32px;
      height: 32px;
      font-size: 0.7rem;
      color: #0a0a18;
      background: #e8b84b;
      border: none;
      border-radius: 50%;
      cursor: pointer;
    }
    .gd-track {
      position: relative;
      flex: 1;
      height: 34px;
      min-width: 0;
    }
    .gd-hist {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .gd-range {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      background: transparent;
      -webkit-appearance: none;
      appearance: none;
      cursor: ew-resize;
    }
    .gd-range::-webkit-slider-runnable-track { height: 100%; background: transparent; }
    .gd-range::-moz-range-track { height: 100%; background: transparent; }
    .gd-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 4px;
      height: 34px;
      background: #e8b84b;
      border-radius: 2px;
      box-shadow: 0 0 0 2px rgba(8, 8, 15, 0.8);
    }
    .gd-range::-moz-range-thumb {
      width: 4px;
      height: 34px;
      border: none;
      background: #e8b84b;
      border-radius: 2px;
    }
    .gd-range:focus-visible { outline: 2px solid #e8b84b; outline-offset: 2px; }
    .gd-year {
      flex: none;
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1;
      min-width: 3.4em;
    }
    .gd-year small {
      font-size: 0.56rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #6b7aaa;
    }
    .gd-year b {
      font: 700 1.05rem 'Space Mono', monospace;
      color: #e8b84b;
      font-variant-numeric: tabular-nums;
    }
    /* Cursor at the end = no time filter: the year reads as plain text. */
    .gd-year.all b { color: #c8d0e0; }
    .gd-readout {
      flex: none;
      white-space: nowrap;
      color: #6b7aaa;
      font-variant-numeric: tabular-nums;
      cursor: help;
    }
    .gd-readout b { color: #c8d0e0; font-weight: 700; }
    #lookup-fab { bottom: calc(52px + var(--graph-dock-h, 0px)); }
    #graph-2d {
      position: absolute;
      inset: 0;
    }
    #graph-3d {
      position: absolute;
      inset: 0;
      z-index: 5;
      background: #08080f;
    }
    .scene-tooltip .g3d-label, .float-tooltip-kap .g3d-label {
      font: 500 12px 'Inter', system-ui, sans-serif;
      color: #e0e0e0;
    }
    /* Phones: the lookup panel's dock still applies — left/right become
       drawers over the graph (no reflow, too narrow to share), bottom the
       usual bottom sheet. The node-details card takes the opposite side,
       or is a bottom sheet too while the lookup panel docks at the bottom.
       Only one of the two is open at a time on a phone. */
    @media (max-width: ${Ea}px) {
      #lookup-panel[data-dock="left"],
      #lookup-panel[data-dock="right"] {
        top: 46px;
        bottom: 0;
        width: 88vw;
        min-width: 0;
        max-width: 92vw;
        height: auto;
        min-height: 0;
        max-height: none;
      }
      body:not([data-lookup-dock="bottom"]) #node-details-panel {
        width: 88vw;
        min-width: 0;
        max-width: 92vw;
        max-height: calc(100vh - 46px);
      }
      #lookup-panel[data-dock="bottom"],
      body[data-lookup-dock="bottom"] #node-details-panel {
        left: 0;
        right: 0;
        top: auto;
        bottom: 0;
        width: 100% !important;
        max-width: 100%;
        min-width: 0;
        height: auto;
        min-height: 0;
        max-height: 78vh;
        border-radius: 14px 14px 0 0;
        border: none;
        border-top: 1px solid #23234a;
        transform: translateY(100%);
        box-shadow: 0 -8px 24px rgba(0,0,0,0.5);
      }
      #lookup-panel[data-dock="bottom"].open,
      body[data-lookup-dock="bottom"] #node-details-panel.open {
        transform: none;
      }
      #lookup-header,
      #node-details-header {
        cursor: default;
      }
      #lookup-close,
      #lookup-dock,
      #node-details-close,
      #lookup-back {
        min-width: 44px;
        min-height: 44px;
      }
      .lookup-section-header {
        min-height: 44px;
      }
      /* Wider side handle for a finger. */
      .panel-resizer {
        width: 16px !important;
      }
      #layout-rail { top: 8px; left: 8px; }
      .layout-btn { width: 44px; height: 44px; }
      #graph-dock { left: 6px; right: 6px; bottom: 6px; padding: 6px; }
      .gd-chip { min-height: 44px; }
      .gd-play { width: 44px; height: 44px; }
      .gd-track { height: 44px; }
      .gd-range::-webkit-slider-thumb { width: 6px; height: 44px; }
      .gd-range::-moz-range-thumb { width: 6px; height: 44px; }
    }
  `,document.head.appendChild(e)}function rl(e,a,t){let n=()=>typeof a==="function"?a():a,r=document.createElement("div");r.className="panel-resizer";let i=()=>{let p=n();r.style.left=p==="right"?"auto":"0",r.style.right=p==="right"?"0":"auto",r.style.display=p==="bottom"?"none":"block"};r.style.cssText=`
    position: absolute;
    top: 0;
    width: 6px;
    height: 100%;
    cursor: ew-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `,i(),e.appendChild(r);let o=!1,s=0,l=0;r.addEventListener("pointerdown",(p)=>{if(n()==="bottom")return;o=!0,s=p.clientX,l=e.offsetWidth,e.style.transition="none",p.preventDefault(),p.stopPropagation()}),document.addEventListener("pointermove",(p)=>{if(!o)return;let m=p.clientX-s,v=n()==="right"?l+m:l-m;if(v>=240&&v<=window.innerWidth*0.9)e.style.width=v+"px",t?.()}),document.addEventListener("pointerup",()=>{o=!1});let d=document.createElement("div");d.className="panel-resizer-v",d.style.cssText=`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 10px;
    cursor: ns-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `,e.appendChild(d);let c=!1,u=0,f=0;d.addEventListener("pointerdown",(p)=>{if(n()!=="bottom")return;c=!0,u=p.clientY,f=e.getBoundingClientRect().height,e.style.transition="none",p.preventDefault(),p.stopPropagation()}),document.addEventListener("pointermove",(p)=>{if(!c)return;let m=u-p.clientY,v=f+m,b=window.innerHeight*0.2,x=window.innerHeight*0.92;if(v>=b&&v<=x){if(e.style.maxHeight=v+"px",n()==="bottom")e.style.height=v+"px";t?.()}}),document.addEventListener("pointerup",()=>{c=!1});let h=()=>{d.style.display=n()==="bottom"?"block":"none"};h();let g=()=>{i(),h()};return window.addEventListener("resize",g),g}function Nn(e){e.classList.remove("open")}function il(e){let a=()=>{e.inert=!e.classList.contains("open")};a(),new MutationObserver(a).observe(e,{attributes:!0,attributeFilter:["class"]})}document.addEventListener("keydown",(e)=>{if(e.key!=="Escape"||e.defaultPrevented)return;for(let a of["node-details-close","lookup-close"]){let t=document.getElementById(a),n=t?.closest("aside");if(t&&n?.classList.contains("open")){t.click(),e.preventDefault();return}}});function et(){let e=document.getElementById("graph-container"),a=document.getElementById("lookup-panel");if(!e||!a)return;let t=Ca(),n=document.getElementById("node-details-panel"),r=!!n?.classList.contains("open");if(document.body.toggleAttribute("data-details-open",r),document.body.style.setProperty("--bottom-h",`${a.offsetHeight}px`),n)document.body.style.setProperty("--details-w",`${n.offsetWidth}px`);let o=!We()&&(a.classList.contains("open")||t==="bottom"&&r)?t==="bottom"?a.offsetHeight:a.offsetWidth:0,s=document.getElementById("lookup-fab");if(s)s.hidden=a.classList.contains("open");e.style.marginLeft=o&&t==="left"?`${o}px`:"",e.style.width=o&&t!=="bottom"?`calc(100% - ${o}px)`:"",e.style.marginBottom=o&&t==="bottom"?`${o}px`:"",hg()}var Hr=0;function hg(){if(Hr)return;Hr=requestAnimationFrame(()=>{Hr=0,Te?.resize(),Te?.refresh({skipIndexation:!0})})}window.addEventListener("resize",et);var ct=["left","right","bottom"],ol=()=>We()?"datative.lookupDock.mobile":"datative.lookupDock",$r=(e)=>`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.75"/>${e}</svg>`,fg={left:$r('<path d="M6 2.25v11.5"/>'),right:$r('<path d="M10 2.25v11.5"/>'),bottom:$r('<path d="M1.75 9.5h12.5"/>')},gg={left:"esquerda",right:"direita",bottom:"embaixo"};function Ca(){let e=document.getElementById("lookup-panel")?.dataset.dock;return ct.includes(e??"")?e:"left"}function Ks(){try{let e=localStorage.getItem(ol())??"";if(ct.includes(e))return e}catch{}return We()?"bottom":"left"}function pg(){let e=document.createElement("aside");e.id="lookup-panel",e.tabIndex=-1,e.setAttribute("aria-label","Bases de dados"),e.innerHTML=`
    <div id="lookup-header">
      <button id="lookup-back" style="display:none">← Voltar</button>
      <span id="lookup-title">CNPJ</span>
      <div id="lookup-actions">
        <button id="lookup-dock" type="button"></button>
        <button id="lookup-close">✕</button>
      </div>
    </div>
    <div id="lookup-body"></div>
  `,document.body.appendChild(e);let a=document.createElement("button");a.id="lookup-fab",a.type="button",a.textContent="Bases",a.addEventListener("click",(o)=>{if(We())Nn(document.getElementById("node-details-panel"));if(e.classList.add("open"),et(),o.detail===0)e.inert=!1,e.focus({preventScroll:!0})}),document.body.appendChild(a),document.getElementById("lookup-close").addEventListener("click",()=>{let o=e.contains(document.activeElement);if(Nn(e),nl.length=0,et(),o||document.activeElement===document.body)a.focus({preventScroll:!0})}),il(e);let t=rl(e,()=>{let o=Ca();return o==="left"?"right":o==="right"?"left":"bottom"},et),n=document.getElementById("lookup-dock"),r=(o)=>{e.dataset.dock=o,document.body.dataset.lookupDock=o,e.style.width="",e.style.height="",e.style.maxHeight="",e.style.transition="none",t();let s=ct[(ct.indexOf(o)+1)%ct.length];n.innerHTML=fg[s],n.title=`Mover painel para ${gg[s]}`,n.setAttribute("aria-label",n.title),et(),requestAnimationFrame(()=>{e.style.transition=""})};n.addEventListener("click",()=>{let o=Ca(),s=ct[(ct.indexOf(o)+1)%ct.length];try{localStorage.setItem(ol(),s)}catch{}r(s)}),r(Ks());let i=We();return window.addEventListener("resize",()=>{if(We()===i)return;i=We(),r(Ks())}),e}function vg(){let e=document.createElement("aside");e.id="node-details-panel",e.setAttribute("aria-label","Detalhes do nó"),e.innerHTML=`
    <div id="node-details-header">
      <span id="node-details-title">Detalhes do nó</span>
      <button id="node-details-close">✕</button>
    </div>
    <div id="node-details-body"><div class="node-detail-empty">Clique em um nó para ver os atributos.</div></div>
  `,document.body.appendChild(e),document.getElementById("node-details-close").addEventListener("click",()=>{Nn(e)});let a=rl(e,()=>{let t=Ca();if(t==="bottom"&&We())return"bottom";return t==="right"?"right":"left"},et);return document.getElementById("lookup-dock")?.addEventListener("click",a),new MutationObserver(et).observe(e,{attributes:!0,attributeFilter:["class"]}),il(e),e}function li(e,a){let t=document.getElementById("node-details-panel"),n=document.getElementById("node-details-title"),r=document.getElementById("node-details-body"),i=Ra(a.getNodeAttribute(e,"label"))||e,o=Me.get(e)??"desconhecido",s=en.get(e)??[];if(o==="group"&&s.length===0)for(let h of al(a,e))s=s.concat(en.get(h)??[]);n.textContent=i,r.innerHTML="";let l=new Set(["x","y","size","color","type","zIndex","highlighted","hidden","forceLabel","label","fullLabel"]),d=a.getNodeAttributes(e),c=document.createElement("table");c.className="node-detail-meta node-detail-table";let u=[`<tr><th>Tipo</th><td>${o}</td></tr>`,...Object.entries(d).filter(([h,g])=>!l.has(h)&&!Ys(g)).map(([h,g])=>`<tr><th>${h}</th><td>${Ra(g)}</td></tr>`)];if(c.innerHTML=`<tbody>${u.join("")}</tbody>`,e!==ii&&sl.has(e)){let h=document.createElement("a");h.className="cnpj-link node-entity-link",h.textContent="abrir a rede desta entidade →",h.href=ll.replace("__ID__",encodeURIComponent(e)),h.target="_blank",h.rel="noopener",r.appendChild(h)}r.appendChild(c);let f=()=>{if(We())Nn(document.getElementById("lookup-panel")),et();t.classList.add("open")};if(s.length===0){f();return}for(let h of s){let g=document.createElement("section");g.className="node-detail-entry";let p=document.createElement("h4");p.textContent=`${h.datasetLabel} · CNPJ raiz ${h.relatedCompanyCnpj}`,g.appendChild(p);let m=document.createElement("table");m.className="node-detail-table";let v=document.createElement("tbody");for(let[b,x]of Object.entries(h.attributes)){if(Ys(x))continue;let _=document.createElement("tr"),y=document.createElement("th");y.textContent=b;let T=document.createElement("td");T.textContent=Ra(x),_.appendChild(y),_.appendChild(T),v.appendChild(_)}m.appendChild(v),g.appendChild(m),r.appendChild(g)}f()}var ei=new WeakMap;function ti(e){let a=ei.get(e);if(!a)return;ei.delete(e),a()}var Zs=100,sl=new Set(window.__PUBLISHED_IDS__??[]),ll=window.__ENTITY_HREF__??"?cnpj=__ID__";function mg(e,a){let t=Object.keys(e.rows[0]),n=new Set(e.cnpjColumnNames??[]),r=document.createElement("table");r.className="lookup-table";let i=document.createElement("tr");for(let u of t){let f=document.createElement("th");f.textContent=u,i.appendChild(f)}let o=document.createElement("thead");o.appendChild(i);let s=document.createElement("tbody");r.append(o,s),a.appendChild(r),s.addEventListener("click",(u)=>{let f=u.target.closest("tr[data-row-signature]");if(!f)return;let h=zn.get(f.dataset.rowSignature);if(!h||h.size===0||!Aa)return;let g=[...h][0];ue=g,Ae=null,Te?.refresh({skipIndexation:!0}),li(g,Aa),tn()});let l=0,d=document.createElement("button");d.type="button",d.className="lookup-more";let c=()=>{let u=document.createDocumentFragment(),f=Math.min(l+Zs,e.rows.length);for(let g=l;g<f;g++){let p=e.rows[g],m=document.createElement("tr"),v=oi(e.id,p);if(m.dataset.rowSignature=v,m.dataset.datasetId=e.id,(zn.get(v)?.size??0)===0)m.classList.add("row-no-node");for(let b of t){let x=p[b],_=x==null?"—":String(x),y=document.createElement("td");y.title=_;let T=n.has(b)&&Xf(_)?Yf(_):"";if(T&&T!==ii&&sl.has(T)){let D=document.createElement("a");D.className="cnpj-link",D.textContent=_,D.href=ll.replace("__ID__",encodeURIComponent(T)),D.addEventListener("click",(R)=>R.stopPropagation()),y.appendChild(D)}else y.textContent=_;m.appendChild(y)}u.appendChild(m)}s.appendChild(u),l=f;let h=e.rows.length-l;d.textContent=`mostrar mais ${Math.min(h,Zs)} de ${h}`,d.hidden=h<=0,tn()};d.addEventListener("click",c),a.appendChild(d),c()}function bg(e,a,t){let n=document.getElementById("lookup-body");n.innerHTML="";let r=!1,i=e.filter((o)=>o.count>0);for(let o of i){let s=document.createElement("div");s.dataset.datasetId=o.id;let l=o.count>0;if(s.className="lookup-section"+(l?"":" empty"),l)s.classList.add("added");let d=document.createElement("div");d.className="lookup-section-header";let c=ri[o.id]??"#888888";d.innerHTML=`
      <span class="lookup-section-title">
        <span style="color:${c};margin-right:0.3em;font-size:0.85em">⦿</span>${o.label}
      </span>
      <div class="lookup-section-actions">
        ${l?`<span class="lookup-badge">${o.count}</span>`:""}
        <span class="chevron">▶</span>
      </div>
    `;let u=document.createElement("div");if(u.className="lookup-section-body",l&&o.rows.length>0)ei.set(u,()=>mg(o,u));if(d.addEventListener("click",()=>{for(let h of n.querySelectorAll(".lookup-section-body.expanded"))if(h!==u)ka(h,!1);ti(u);let f=At.has(u)&&!d.classList.contains("expanded");ka(u,f||!u.classList.contains("expanded"))}),!r&&l)r=!0,ti(u),u.classList.add("expanded"),d.classList.add("expanded");s.appendChild(d),s.appendChild(u),n.appendChild(s)}tn()}function yg(e,a,t){let n=document.getElementById("lookup-panel"),r=document.getElementById("lookup-title"),i=document.getElementById("lookup-back");ii=e,jf=e;let o=a.hasNode(e)?Ra(a.getNodeAttribute(e,"fullLabel")??a.getNodeAttribute(e,"label")):"";r.textContent=o&&o!=="—"?o:`CNPJ: ${e}`,r.title=e,i.style.display=nl.length>0?"inline-block":"none";let s=t.filter((d)=>d.count>0).length,l=document.getElementById("lookup-fab");if(l)l.textContent=`Bases · ${s}`;if(We())Nn(document.getElementById("node-details-panel"));else n.classList.add("open");et(),ht(`${s} base(s) com referência`),bg(t,e,a)}function xg(){try{let e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("webgl"))}catch{return!1}}function _g(e,a,t){let n=null,r=1/0;for(let i of e.getGraph().nodes()){let o=e.getNodeDisplayData(i);if(!o||o.visibility==="hidden")continue;let s=e.framedGraphToViewport(o),l=e.scaleSize(o.size),d=Math.hypot(s.x-a,s.y-t);if(d<=l&&d<r)n=i,r=d}return n}async function Tg(){let e=new URLSearchParams(location.search),a=e.get("cnpj")??window.__ENTITY_ID__??null;Kr=Vs(e.get("qlimit"));let t=document.getElementById("graph-container");if(!a){ht("CNPJ não informado na URL.");return}cg(),pg(),vg(),ht("Carregando dados…");let n;try{n=await ag(a)}catch(S){document.getElementById("lookup-fab")?.remove(),Qr("Não foi possível baixar os dados desta rede. Verifique a conexão e tente de novo.",!0);return}let r=new ae;Aa=r;let i=n.nodes.find((S)=>S.id===a)??n.nodes.find((S)=>S.type==="empresa"),o=i?.id??a;nn=o;let s=document.getElementById("bc-label");if(s&&i?.label)s.textContent=i.label;for(let S of n.nodes){if(S.inGraph===!1)continue;if(Yr.add(S.id),Me.set(S.id,S.type),r.addNode(S.id,S.datasetId?Xs(S.type,S.label,{datasetId:S.datasetId}):Xs(S.type,S.label,{empresaId:o,isRoot:S.id===o})),S.datasetId&&S.row){og(S.id,S.datasetId,S.datasetLabel??S.datasetId,o,S.row);let A=oi(S.datasetId,S.row);if(!zn.has(A))zn.set(A,new Set);zn.get(A).add(S.id)}}let l=n.nodes.filter((S)=>S.type==="socio"&&S.id!==o&&S.inGraph!==!1),d=new Set(l.map((S)=>S.id));if(l.length>0){let S=`group:${o}:socios`;Pn(r,S,"Sócios",Xr.socio,o);for(let A of l){let C=`${S}→${A.id}`;if(Zt.add(C),!r.hasEdge(S,A.id))r.addEdge(S,A.id,Fn())}}let c=new Set;if(i&&i.type!=="empresa"){let S=n.nodes.filter((A)=>A.type==="empresa"&&!A.datasetId&&A.id!==o&&A.inGraph!==!1);if(S.length>0){let A=`group:${o}:empresas`;Pn(r,A,"Empresas",Xr.empresa,o);for(let C of S)if(c.add(C.id),Zt.add(`${A}→${C.id}`),!r.hasEdge(A,C.id))r.addEdge(A,C.id,Fn())}}let u=(S)=>{let A=S.indexOf(" · ");return A>0?{source:S.slice(0,A),rest:S.slice(A+3)}:null},f=new Map;for(let S of n.nodes){if(!S.datasetId)continue;let A=u(S.datasetLabel??S.datasetId);if(!A)continue;if(!f.has(A.source))f.set(A.source,new Set);f.get(A.source).add(S.datasetId)}let h=new Set;for(let S of n.nodes){if(!S.datasetId)continue;let A=`group:${o}:${S.datasetId}`;if(!h.has(A)){h.add(A);let w=ri[S.datasetId]??"#888888",k=S.datasetLabel??S.datasetId,I=u(k);if(I&&(f.get(I.source)?.size??0)>1){let F=`source:${o}:${I.source}`;if(Pn(r,F,I.source,w,o),r.setNodeAttribute(F,"size",18),!wa.has(F))wa.set(F,[]);wa.get(F).push(A),Pn(r,A,I.rest,w,F)}else Pn(r,A,k,w,o)}let C=`${A}→${S.id}`;if(Zt.add(C),r.hasNode(A)&&r.hasNode(S.id)&&!r.hasEdge(A,S.id))r.addEdge(A,S.id,Fn())}let g=new Set([...d,...c,...n.nodes.filter((S)=>S.datasetId).map((S)=>S.id)]);for(let S of n.links){if(g.has(S.source)||g.has(S.target))continue;if(Zt.add(`${S.source}→${S.target}`),r.hasNode(S.source)&&r.hasNode(S.target)&&!r.hasEdge(S.source,S.target))r.addEdge(S.source,S.target,Fn())}let p=or({settings:{labelRenderedSizeThreshold:8,itemSizesReference:"screen"},primitives:{nodes:{label:{font:{family:"'Inter', system-ui, sans-serif",weight:"500",size:12},color:"#c8d0e0",margin:3}},edges:{paths:[cn(),xs(),hn()],variables:{curvature:{type:"number",default:0.25}}}},styles:{nodes:{...it.nodes,size:{attribute:"size",defaultValue:10},backdropVisibility:"hidden",labelPosition:"right",labelColor:"#c8d0e0"},edges:{...it.edges,path:"curved"}},nodeReducer:(S,A,C)=>{let w={...A},k=C.fullLabel;if(qe.has(S))return{...w,visibility:"hidden"};if(re==="radial-compact"&&Jt.has(S))return{...w,visibility:"hidden"};let I=re==="radial-compact"?La.get(S):void 0;if(I)w.label=I,k=I,w.color="#5a5a6a";let F=re==="collapsible-tree"||!!I;if(re==="collapsible-tree")w.labelBackgroundColor="rgba(6, 8, 18, 0.86)",w.labelBackgroundPadding=4;if(F&&k)w.label=k;if(!w.label&&k){if(Ae===S||ue===S)w.label=k}if(ue!==null){let M=S===ue,z=Te?.getGraph().hasEdge(ue,S)||Te?.getGraph().hasEdge(S,ue);if(M)w.highlighted=!0,w.color=Bf,w.size=(A.size??12)*1.25,w.zIndex=10;else if(z)w.zIndex=5;else{if(w.color=Wf,!F)w.label="";w.zIndex=0}}else if(Ae!==null){if(S===Ae)w.size=(A.size??12)*1.15,w.zIndex=10}return w},edgeReducer:(S,A)=>{let C={...A},w=Te?.getGraph();if(w&&(qe.has(w.source(S))||qe.has(w.target(S))))return{...C,visibility:"hidden"};if(re==="radial-compact"&&w){let k=w.source(S),I=w.target(S);if(Jt.has(k)||Jt.has(I))return{...C,visibility:"hidden"}}if(re==="collapsible-tree")C.path="line",C.size=1,C.color="rgba(96,122,176,0.45)";if(ue!==null){let k=w?.source(S),I=w?.target(S);if(k===ue||I===ue)C.color=Ws,C.size=re==="collapsible-tree"?1.5:2,C.zIndex=5;else C.color=Bs,C.size=re==="collapsible-tree"?0.25:0.5,C.zIndex=0}else if(Ae!==null){let k=w?.source(S),I=w?.target(S);if(k===Ae||I===Ae)C.color=Ws,C.size=re==="collapsible-tree"?1.5:2;else C.color=qf(Js,Bs,0.6),C.size=re==="collapsible-tree"?0.5:0.8}return C}}),m=xg(),v=document.createElement("div");v.id="graph-2d",t.prepend(v);let b=()=>{Te=new ys(r,v,p),window.__sigma=Te,P(Te);let S=!1;for(let A of v.querySelectorAll("canvas"))A.addEventListener("webglcontextlost",(C)=>C.preventDefault()),A.addEventListener("webglcontextrestored",()=>{if(S)return;S=!0,requestAnimationFrame(()=>{Te?.kill(),b()})})};if(m)try{b()}catch(S){m=!1}ai=b;let x=new Map;for(let S of n.nodes){if(!S.datasetId||!S.row)continue;if(!x.has(S.datasetId))x.set(S.datasetId,[]);x.get(S.datasetId).push(S)}for(let S of x.values()){let A=Gr(S.map((C)=>C.row));if(!A)continue;for(let C of S){if(C.inGraph===!1||!r.hasNode(C.id))continue;let w=A(C.row),k=Ms(w);if(k==null||w==null)continue;Qt.set(C.id,k),el.set(C.id,w)}}Mn={root:o,children:Pa(r,o).children};let _=e.get("layout");re=Sg(_)&&(_!=="3d"||m)?_:Zr(r.order);let y=re==="3d";if(y)re=Zr(r.order);if(si(r,200),Eg(t,r,m),Dg(t,r),y)hl(r,"3d");let T=document.getElementById("query-limit-select");if(T)T.value=Ur(),T.addEventListener("change",()=>{Kr=Vs(T.value),T.value=Ur();let S=new URL(location.href);S.searchParams.set("qlimit",Ur()),location.href=S.toString()});let D=document.getElementById("loading-overlay"),R=new Map;for(let S of n.nodes){if(!S.datasetId)continue;if(!R.has(S.datasetId))R.set(S.datasetId,[]);R.get(S.datasetId).push(S)}let E=Object.entries($f).map(([S,A])=>{let C=R.get(S)??[];if(C.length>0)Vf.add(S);return{id:S,label:A.label,count:C.length,rows:zs(C.map((w)=>w.row??{[A.nodeLabelField??"label"]:w.label})),cnpjColumnNames:A.cnpjColumnNames,nodeType:A.nodeType,nodeIdField:A.nodeIdField,nodeLabelField:A.nodeLabelField}});if(m){if(D)D.style.display="none"}else Qr("Este navegador não oferece WebGL, então o grafo não pode ser desenhado. As tabelas das bases continuam no painel.");if(yg(o,r,E),!We())li(o,r);function P(S){let A=null,C=!1,w={dx:0,dy:0};S.on("downNode",({node:k,event:I})=>{A=k,C=!1,S.getCamera().enabled=!1;let F=S.viewportToGraph({x:I.x,y:I.y}),M=r.getNodeAttribute(k,"x"),z=r.getNodeAttribute(k,"y");w={dx:M-F.x,dy:z-F.y}}),S.getMouseCaptor().on("mousemovebody",(k)=>{if(!A)return;C=!0;let I=S.viewportToGraph({x:k.x,y:k.y});r.setNodeAttribute(A,"x",I.x+w.dx),r.setNodeAttribute(A,"y",I.y+w.dy)}),S.getMouseCaptor().on("mouseup",()=>{A=null,C=!1,S.getCamera().enabled=!0}),S.on("enterNode",({node:k})=>{Ae=k,S.refresh({skipIndexation:!0})}),S.on("leaveNode",()=>{Ae=null,S.refresh({skipIndexation:!0})}),S.on("clickStage",({event:k})=>{let I=_g(S,k.x,k.y);if(I){ni(I,r);return}dl()}),S.on("clickNode",({node:k})=>ni(k,r))}}function di(){Te?.refresh({skipIndexation:!0}),Da?.refresh()}function dl(){ue=null,di(),tn()}function ni(e,a){if(ue=ue===e?null:e,Ae=null,di(),tn(),Me.get(e)==="group"){let n=e.startsWith("group:")?e.split(":").slice(2).join(":"):"";if(n&&n!=="socios")tg(n)}li(e,a)}function Qs(e){if(qe.clear(),Mn){let a=Ns(Mn,e.nodes(),(t)=>Me.get(t)==="group",(t)=>Qt.get(t)??null,{hiddenChips:In,untilYear:Rt});for(let t of a)qe.add(t)}if(ue&&qe.has(ue))ue=null;if(Ae&&qe.has(Ae))Ae=null;di(),tn(),tl?.()}var ul=[{id:"radial",label:"Radial",icon:'<circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="3.5" r="1.6"/><circle cx="19.4" cy="16.3" r="1.6"/><circle cx="4.6" cy="16.3" r="1.6"/><path d="M12 9.4V5.1M14.3 13.3l3.7 2.1M9.7 13.3 6 15.4"/>'},{id:"radial-compact",label:"Radial compacto",icon:'<circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2.5 2.5"/><circle cx="12" cy="3.5" r="1.5"/><circle cx="20.5" cy="12" r="1.5"/><circle cx="3.5" cy="12" r="1.5"/>'},{id:"collapsible-tree",label:"Árvore",icon:'<circle cx="4" cy="12" r="2"/><circle cx="13" cy="6" r="1.8"/><circle cx="13" cy="18" r="1.8"/><circle cx="20.5" cy="3.5" r="1.4"/><circle cx="20.5" cy="8.5" r="1.4"/><circle cx="20.5" cy="18" r="1.4"/><path d="M6 12h3V6h2.2M9 12v6h2.2M14.8 6h2l1.7-2.5M16.8 6l1.7 2.5M14.8 18h4.3"/>'},{id:"pack",label:"Agrupado",icon:'<circle cx="12" cy="12" r="9.5"/><circle cx="9" cy="10" r="3.6"/><circle cx="15.6" cy="13" r="2.8"/><circle cx="10.6" cy="16.6" r="1.6"/>'},{id:"forceatlas2",label:"Força (ForceAtlas2)",icon:'<circle cx="6" cy="7" r="2"/><circle cx="17" cy="5" r="1.6"/><circle cx="12" cy="13" r="2.4"/><circle cx="5" cy="18" r="1.6"/><circle cx="19" cy="17.5" r="2"/><path d="M7.6 8.4l2.6 2.8M15.9 6.2l-2.8 4.6M10.2 14.6l-3.8 2.5M14.3 13.8l2.8 2.6"/>'},{id:"3d",label:"3D — tempo em profundidade",icon:'<path d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2z"/><path d="M4 7.2l8 4.4 8-4.4M12 11.6v9.6"/>'}];function Sg(e){return!!e&&ul.some((a)=>a.id===e)}function Eg(e,a,t){let n=document.createElement("div");n.id="layout-rail",n.setAttribute("role","group"),n.setAttribute("aria-label","Layout do grafo");for(let r of ul){let i=document.createElement("button");if(i.type="button",i.className="layout-btn",i.dataset.layout=r.id,i.title=r.label,i.setAttribute("aria-label",r.label),i.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${r.icon}</svg>`,!t)i.disabled=!0;i.addEventListener("click",()=>void hl(a,r.id)),n.appendChild(i)}e.appendChild(n),cl()}function cl(){for(let e of document.querySelectorAll(".layout-btn"))e.setAttribute("aria-pressed",String(e.dataset.layout===re))}var Vr=Promise.resolve();function hl(e,a){return Vr=Vr.then(async()=>{if(a===re)return;let t=re==="3d";if(a==="3d")try{await Rg(e)}catch(r){ht("Não foi possível abrir a vista 3D.");return}else{if(re=a,t)Ag();si(e,200)}let n=new URL(location.href);n.searchParams.set("layout",re),history.replaceState(null,"",n),cl()}),Vr}var jr=null;function wg(){let e=window;if(e.__mount3d)return Promise.resolve();return jr??=new Promise((a,t)=>{let n=document.createElement("script");n.src=e.__GRAPH3D_URL__??"graph3d.js",n.onload=()=>a(),n.onerror=()=>{jr=null,n.remove(),t(Error("graph3d.js não carregou"))},document.head.appendChild(n)}),jr}async function Rg(e){let a=Zf("Carregando 3D…");try{await wg()}finally{a.stop(),ht("3D: arraste gira · botão direito move · role aproxima · clique foca · duplo clique enquadra · vertical = tempo")}let t=window.__mount3d;Jr(e,!1);let n=Mn??{root:nn,children:new Map},r=[...el.entries()].map(([y,T])=>{let D=Math.floor(T/1e4),R=Math.floor(T/100)%100;return[y,D+(R>=1&&R<=12?(R-1)/12:0)]}),i=new Map(r),o=r.map(([,y])=>y),s=o.length?Math.floor(Math.min(...o)):0,l=o.length?Math.ceil(Math.max(...o)):0,d=200;for(let y of e.nodes()){let T=Math.hypot(e.getNodeAttribute(y,"x"),e.getNodeAttribute(y,"y"));d=Math.max(d,T)}d*=1.06;let c=Math.max(700,d*2.2),u=Math.max(1,l-s),f=(y)=>o.length?((y-s)/u-0.5)*c:0,h=new Map,g=(y,T)=>{let D=n.children.get(y)??[],R=i.get(y),E=[];for(let S of D){let A=g(S,R!=null?f(R):T);if(A!=null)E.push(A)}let P=R!=null?f(R):null;if(P==null&&E.length&&y!==n.root)E.sort((S,A)=>S-A),P=E[E.length>>1];return h.set(y,P??T),P};g(n.root,0);let p=(y,T)=>{if(!i.has(y)&&(n.children.get(y)?.length??0)===0&&y!==n.root)h.set(y,T);for(let D of n.children.get(y)??[])p(D,h.get(y)??T)};p(n.root,0),h.set(n.root,0);let m=e.nodes().map((y)=>({id:y,label:String(e.getNodeAttribute(y,"fullLabel")??e.getNodeAttribute(y,"label")??y),color:String(e.getNodeAttribute(y,"color")??"#888"),size:Number(e.getNodeAttribute(y,"size")??9),x:e.getNodeAttribute(y,"x"),y:e.getNodeAttribute(y,"y"),z:h.get(y)??0})),v=e.edges().map((y)=>({source:e.source(y),target:e.target(y)})),b=o.length?Gs(s,l,7).map((y)=>({z:f(y),label:String(y)})):[],x=document.createElement("div");x.id="graph-3d",document.getElementById("graph-container").appendChild(x),Te?.kill(),Te=null,re="3d";try{Da=t(x,{nodes:m,links:v,ticks:b,ringRadius:d,isVisible:(y)=>!qe.has(y),selectedId:()=>ue,onSelect:(y)=>y?ni(y,e):dl()})}catch(y){throw x.remove(),re=Zr(e.order),ai?.(),si(e,200),y}}function Ag(){Da?.destroy(),Da=null,document.getElementById("graph-3d")?.remove(),ai?.()}function Dg(e,a){let t=Mn;if(!t)return;let n=document.createElement("div");n.id="graph-dock";let r=(t.children.get(t.root)??[]).filter((w)=>Me.get(w)==="group"),i=document.createElement("div");i.className="gd-chips",i.setAttribute("role","group"),i.setAttribute("aria-label","Bases no grafo");let o=(w)=>Or(t,w).filter((k)=>!qe.has(k)).length,s=new Map;for(let w of r){let k=document.createElement("button");k.type="button",k.className="gd-chip",k.style.setProperty("--chip-color",String(a.getNodeAttribute(w,"color")??"#888"));let I=String(a.getNodeAttribute(w,"fullLabel")??w);k.innerHTML='<span class="gd-dot"></span><span class="gd-name"></span><span class="gd-count"></span>',k.querySelector(".gd-name").textContent=I,k.title=`Mostrar ou esconder ${I}`,k.addEventListener("click",()=>{if(In.has(w))In.delete(w);else In.add(w);Qs(a)}),k.addEventListener("focus",()=>k.scrollIntoView({block:"nearest",inline:"nearest"})),i.appendChild(k),s.set(w,k)}if(r.length>=2)n.appendChild(i);let l=[...Qt.values()],d=l.length?Math.min(...l):0,c=l.length?Math.max(...l):0,u=new Set(l).size>=2,f=document.createElement("div");f.className="gd-time";let h=document.createElement("button");h.type="button",h.className="gd-play";let g=document.createElement("div");g.className="gd-track";let p=document.createElement("canvas");p.className="gd-hist",p.setAttribute("aria-hidden","true");let m=document.createElement("input");m.type="range",m.className="gd-range",m.min=String(d),m.max=String(c),m.step="1",m.value=String(c),m.setAttribute("aria-label","Mostrar registros até o ano");let v=document.createElement("span");v.className="gd-readout",v.title="Registros com data visíveis até o ano escolhido. Os sem data (sócios, bases sem data) aparecem sempre.";let b=document.createElement("span");if(b.className="gd-year",b.setAttribute("aria-live","polite"),b.innerHTML="<small>até</small><b></b>",g.append(p,m),f.append(h,b,g,v),u)n.appendChild(f);if(!n.childElementCount)return;e.appendChild(n);let x=a.nodes().filter((w)=>w!==t.root&&Me.get(w)!=="group"),_=x.filter((w)=>Qt.has(w)).length,y=new Map;for(let[w,k]of Qt){let I=String(a.getNodeAttribute(w,"color")??"#888");if(!y.has(k))y.set(k,new Map);let F=y.get(k);F.set(I,(F.get(I)??0)+1)}let T=Math.max(1,...[...y.values()].map((w)=>[...w.values()].reduce((k,I)=>k+I,0))),D=()=>{let w=window.devicePixelRatio||1,{clientWidth:k,clientHeight:I}=p;if(!k||!I)return;p.width=Math.round(k*w),p.height=Math.round(I*w);let F=p.getContext("2d");if(!F)return;F.scale(w,w),F.clearRect(0,0,k,I);let M=c-d+1,z=k/M,N=Math.max(1,z-(z>4?1:0)),H=Rt??c;for(let W=d;W<=c;W++){let X=y.get(W);if(!X)continue;let V=I;F.globalAlpha=W>H?0.18:0.9;for(let[Y,Se]of[...X].sort((ce,Ne)=>Ne[1]-ce[1])){let ce=Se/T*(I-2);F.fillStyle=Y,F.fillRect((W-d)*z,V-ce,N,ce),V-=ce}}F.globalAlpha=1},R=()=>{for(let[I,F]of s)F.setAttribute("aria-pressed",String(!In.has(I))),F.querySelector(".gd-count").textContent=String(o(I));if(!u)return;let w=x.filter((I)=>Qt.has(I)&&!qe.has(I)).length,k=Rt??c;m.value=String(k),m.setAttribute("aria-valuetext",`até ${k}`),b.querySelector("b").textContent=String(k),b.classList.toggle("all",Rt==null),v.innerHTML=`<b>${w}</b> de ${_} registros`,D()};tl=R;let E=(w)=>{Rt=w>=c?null:w,Qs(a)};m.addEventListener("input",()=>{A(),E(Number(m.value))});let P=null,S=(w)=>{h.textContent=w?"❚❚":"▶",h.setAttribute("aria-label",w?"Pausar a linha do tempo":"Reproduzir a linha do tempo"),h.title=h.getAttribute("aria-label")},A=()=>{if(P!=null)window.clearInterval(P);P=null,S(!1)};h.addEventListener("click",()=>{if(P!=null){A();return}if(Rt==null)E(d);S(!0),P=window.setInterval(()=>{let w=(Rt??c)+1;if(E(w),w>=c)A()},Math.max(90,Math.min(600,6000/Math.max(1,c-d))))}),S(!1);let C=()=>{document.body.style.setProperty("--graph-dock-h",`${n.offsetHeight}px`),D()};new ResizeObserver(C).observe(n),C(),R()}Tg().catch((e)=>{Qr(`Erro ao montar a rede: ${e.message}`,!0)});
