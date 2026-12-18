var wl=Object.create;var{getPrototypeOf:Rl,defineProperty:ui,getOwnPropertyNames:Al}=Object;var ci=Object.prototype.hasOwnProperty;function Dl(e){return this[e]}var Ll,kl,ka=(e,a,t)=>{var n=e!=null&&typeof e==="object";if(n){var r=a?Ll??=new WeakMap:kl??=new WeakMap,o=r.get(e);if(o)return o}t=e!=null?wl(Rl(e)):{};let i=a||!e||!e.__esModule||!ci.call(e,"default")?ui(t,"default",{value:e,enumerable:!0}):t;if(e&&typeof e==="object"||typeof e==="function"){for(let s of Al(e))if(!ci.call(i,s))ui(i,s,{get:Dl.bind(e,s),enumerable:!0})}if(n)r.set(e,i);return i};var Ft=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Jn=Ft(function(Zg,uo){uo.exports=function(a){return a!==null&&typeof a==="object"&&typeof a.addUndirectedEdgeWithKey==="function"&&typeof a.dropNode==="function"&&typeof a.multi==="boolean"}});var ks=Ft(function(bf){function vf(e){if(typeof e!=="number"||isNaN(e))return 1;return e}function mf(e,a){var t={},n=function(i){if(typeof i>"u")return a;return i};if(typeof a==="function")n=a;var r=function(i){return n(i[e])},o=function(){return n(void 0)};if(typeof e==="string")t.fromAttributes=r,t.fromGraph=function(i,s){return r(i.getNodeAttributes(s))},t.fromEntry=function(i,s){return r(s)};else if(typeof e==="function")t.fromAttributes=function(){throw Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(i,s){return n(e(s,i.getNodeAttributes(s)))},t.fromEntry=function(i,s){return n(e(i,s))};else t.fromAttributes=o,t.fromGraph=o,t.fromEntry=o;return t}function Ls(e,a){var t={},n=function(i){if(typeof i>"u")return a;return i};if(typeof a==="function")n=a;var r=function(i){return n(i[e])},o=function(){return n(void 0)};if(typeof e==="string")t.fromAttributes=r,t.fromGraph=function(i,s){return r(i.getEdgeAttributes(s))},t.fromEntry=function(i,s){return r(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry;else if(typeof e==="function")t.fromAttributes=function(){throw Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(i,s){var l=i.extremities(s);return n(e(s,i.getEdgeAttributes(s),l[0],l[1],i.getNodeAttributes(l[0]),i.getNodeAttributes(l[1]),i.isUndirected(s)))},t.fromEntry=function(i,s,l,d,c,u,f){return n(e(i,s,l,d,c,u,f))},t.fromPartialEntry=function(i,s,l,d){return n(e(i,s,l,d))},t.fromMinimalEntry=function(i,s){return n(e(i,s))};else t.fromAttributes=o,t.fromGraph=o,t.fromEntry=o,t.fromMinimalEntry=o;return t}bf.createNodeValueGetter=mf;bf.createEdgeValueGetter=Ls;bf.createEdgeWeightGetter=function(e){return Ls(e,vf)}});var zs=Ft(function(Qp,Fs){var fe=0,se=1,ee=2,te=3,Je=4,et=5,ne=6,Cs=7,_a=8,Ps=9,Tf=0,Sf=1,Ef=2,me=0,Ne=1,_e=2,kt=3,gt=4,le=5,Te=6,Xe=7,Ye=8,Is=3,Oe=10,wf=3,xe=9,zr=10;Fs.exports=function(a,t,n){var r,o,i,s,l,d,c,u,f,h,p=t.length,g=n.length,m=a.adjustSizes,v=a.barnesHutTheta*a.barnesHutTheta,b,y,x,_,S,D,R,E=[];for(i=0;i<p;i+=Oe)t[i+Je]=t[i+ee],t[i+et]=t[i+te],t[i+ee]=0,t[i+te]=0;if(a.outboundAttractionDistribution){b=0;for(i=0;i<p;i+=Oe)b+=t[i+ne];b/=p/Oe}if(a.barnesHutOptimize){var C=1/0,T=-1/0,w=1/0,P=-1/0,A,k,I;for(i=0;i<p;i+=Oe)C=Math.min(C,t[i+fe]),T=Math.max(T,t[i+fe]),w=Math.min(w,t[i+se]),P=Math.max(P,t[i+se]);var F=T-C,z=P-w;if(F>z)w-=(F-z)/2,P=w+F;else C-=(z-F)/2,T=C+z;E[0+me]=-1,E[0+Ne]=(C+T)/2,E[0+_e]=(w+P)/2,E[0+kt]=Math.max(T-C,P-w),E[0+gt]=-1,E[0+le]=-1,E[0+Te]=0,E[0+Xe]=0,E[0+Ye]=0,r=1;for(i=0;i<p;i+=Oe){o=0,I=Is;while(!0)if(E[o+le]>=0){if(t[i+fe]<E[o+Ne])if(t[i+se]<E[o+_e])A=E[o+le];else A=E[o+le]+xe;else if(t[i+se]<E[o+_e])A=E[o+le]+xe*2;else A=E[o+le]+xe*3;E[o+Xe]=(E[o+Xe]*E[o+Te]+t[i+fe]*t[i+ne])/(E[o+Te]+t[i+ne]),E[o+Ye]=(E[o+Ye]*E[o+Te]+t[i+se]*t[i+ne])/(E[o+Te]+t[i+ne]),E[o+Te]+=t[i+ne],o=A;continue}else if(E[o+me]<0){E[o+me]=i;break}else{if(E[o+le]=r*xe,u=E[o+kt]/2,f=E[o+le],E[f+me]=-1,E[f+Ne]=E[o+Ne]-u,E[f+_e]=E[o+_e]-u,E[f+kt]=u,E[f+gt]=f+xe,E[f+le]=-1,E[f+Te]=0,E[f+Xe]=0,E[f+Ye]=0,f+=xe,E[f+me]=-1,E[f+Ne]=E[o+Ne]-u,E[f+_e]=E[o+_e]+u,E[f+kt]=u,E[f+gt]=f+xe,E[f+le]=-1,E[f+Te]=0,E[f+Xe]=0,E[f+Ye]=0,f+=xe,E[f+me]=-1,E[f+Ne]=E[o+Ne]+u,E[f+_e]=E[o+_e]-u,E[f+kt]=u,E[f+gt]=f+xe,E[f+le]=-1,E[f+Te]=0,E[f+Xe]=0,E[f+Ye]=0,f+=xe,E[f+me]=-1,E[f+Ne]=E[o+Ne]+u,E[f+_e]=E[o+_e]+u,E[f+kt]=u,E[f+gt]=E[o+gt],E[f+le]=-1,E[f+Te]=0,E[f+Xe]=0,E[f+Ye]=0,r+=4,t[E[o+me]+fe]<E[o+Ne])if(t[E[o+me]+se]<E[o+_e])A=E[o+le];else A=E[o+le]+xe;else if(t[E[o+me]+se]<E[o+_e])A=E[o+le]+xe*2;else A=E[o+le]+xe*3;if(E[o+Te]=t[E[o+me]+ne],E[o+Xe]=t[E[o+me]+fe],E[o+Ye]=t[E[o+me]+se],E[A+me]=E[o+me],E[o+me]=-1,t[i+fe]<E[o+Ne])if(t[i+se]<E[o+_e])k=E[o+le];else k=E[o+le]+xe;else if(t[i+se]<E[o+_e])k=E[o+le]+xe*2;else k=E[o+le]+xe*3;if(A===k)if(I--){o=A;continue}else{I=Is;break}E[k+me]=i;break}}}if(a.barnesHutOptimize){y=a.scalingRatio;for(i=0;i<p;i+=Oe){o=0;while(!0)if(E[o+le]>=0)if(D=Math.pow(t[i+fe]-E[o+Xe],2)+Math.pow(t[i+se]-E[o+Ye],2),h=E[o+kt],4*h*h/D<v){if(x=t[i+fe]-E[o+Xe],_=t[i+se]-E[o+Ye],m===!0){if(D>0)R=y*t[i+ne]*E[o+Te]/D,t[i+ee]+=x*R,t[i+te]+=_*R;else if(D<0)R=-y*t[i+ne]*E[o+Te]/Math.sqrt(D),t[i+ee]+=x*R,t[i+te]+=_*R}else if(D>0)R=y*t[i+ne]*E[o+Te]/D,t[i+ee]+=x*R,t[i+te]+=_*R;if(o=E[o+gt],o<0)break;continue}else{o=E[o+le];continue}else{if(d=E[o+me],d>=0&&d!==i){if(x=t[i+fe]-t[d+fe],_=t[i+se]-t[d+se],D=x*x+_*_,m===!0){if(D>0)R=y*t[i+ne]*t[d+ne]/D,t[i+ee]+=x*R,t[i+te]+=_*R;else if(D<0)R=-y*t[i+ne]*t[d+ne]/Math.sqrt(D),t[i+ee]+=x*R,t[i+te]+=_*R}else if(D>0)R=y*t[i+ne]*t[d+ne]/D,t[i+ee]+=x*R,t[i+te]+=_*R}if(o=E[o+gt],o<0)break;continue}}}else{y=a.scalingRatio;for(s=0;s<p;s+=Oe)for(l=0;l<s;l+=Oe)if(x=t[s+fe]-t[l+fe],_=t[s+se]-t[l+se],m===!0){if(D=Math.sqrt(x*x+_*_)-t[s+_a]-t[l+_a],D>0)R=y*t[s+ne]*t[l+ne]/D/D,t[s+ee]+=x*R,t[s+te]+=_*R,t[l+ee]-=x*R,t[l+te]-=_*R;else if(D<0)R=100*y*t[s+ne]*t[l+ne],t[s+ee]+=x*R,t[s+te]+=_*R,t[l+ee]-=x*R,t[l+te]-=_*R}else if(D=Math.sqrt(x*x+_*_),D>0)R=y*t[s+ne]*t[l+ne]/D/D,t[s+ee]+=x*R,t[s+te]+=_*R,t[l+ee]-=x*R,t[l+te]-=_*R}f=a.gravity/a.scalingRatio,y=a.scalingRatio;for(i=0;i<p;i+=Oe){if(R=0,x=t[i+fe],_=t[i+se],D=Math.sqrt(Math.pow(x,2)+Math.pow(_,2)),a.strongGravityMode){if(D>0)R=y*t[i+ne]*f}else if(D>0)R=y*t[i+ne]*f/D;t[i+ee]-=x*R,t[i+te]-=_*R}y=1*(a.outboundAttractionDistribution?b:1);for(c=0;c<g;c+=wf){if(s=n[c+Tf],l=n[c+Sf],u=n[c+Ef],S=Math.pow(u,a.edgeWeightInfluence),x=t[s+fe]-t[l+fe],_=t[s+se]-t[l+se],m===!0){if(D=Math.sqrt(x*x+_*_)-t[s+_a]-t[l+_a],a.linLogMode){if(a.outboundAttractionDistribution){if(D>0)R=-y*S*Math.log(1+D)/D/t[s+ne]}else if(D>0)R=-y*S*Math.log(1+D)/D}else if(a.outboundAttractionDistribution){if(D>0)R=-y*S/t[s+ne]}else if(D>0)R=-y*S}else if(D=Math.sqrt(Math.pow(x,2)+Math.pow(_,2)),a.linLogMode){if(a.outboundAttractionDistribution){if(D>0)R=-y*S*Math.log(1+D)/D/t[s+ne]}else if(D>0)R=-y*S*Math.log(1+D)/D}else if(a.outboundAttractionDistribution)D=1,R=-y*S/t[s+ne];else D=1,R=-y*S;if(D>0)t[s+ee]+=x*R,t[s+te]+=_*R,t[l+ee]-=x*R,t[l+te]-=_*R}var N,M,H,W,X,V;if(m===!0){for(i=0;i<p;i+=Oe)if(t[i+Ps]!==1){if(N=Math.sqrt(Math.pow(t[i+ee],2)+Math.pow(t[i+te],2)),N>zr)t[i+ee]=t[i+ee]*zr/N,t[i+te]=t[i+te]*zr/N;M=t[i+ne]*Math.sqrt((t[i+Je]-t[i+ee])*(t[i+Je]-t[i+ee])+(t[i+et]-t[i+te])*(t[i+et]-t[i+te])),H=Math.sqrt((t[i+Je]+t[i+ee])*(t[i+Je]+t[i+ee])+(t[i+et]+t[i+te])*(t[i+et]+t[i+te]))/2,W=0.1*Math.log(1+H)/(1+Math.sqrt(M)),X=t[i+fe]+t[i+ee]*(W/a.slowDown),t[i+fe]=X,V=t[i+se]+t[i+te]*(W/a.slowDown),t[i+se]=V}}else for(i=0;i<p;i+=Oe)if(t[i+Ps]!==1)M=t[i+ne]*Math.sqrt((t[i+Je]-t[i+ee])*(t[i+Je]-t[i+ee])+(t[i+et]-t[i+te])*(t[i+et]-t[i+te])),H=Math.sqrt((t[i+Je]+t[i+ee])*(t[i+Je]+t[i+ee])+(t[i+et]+t[i+te])*(t[i+et]+t[i+te]))/2,W=t[i+Cs]*Math.log(1+H)/(1+Math.sqrt(M)),t[i+Cs]=Math.min(1,Math.sqrt(W*(Math.pow(t[i+ee],2)+Math.pow(t[i+te],2))/(1+Math.sqrt(M)))),X=t[i+fe]+t[i+ee]*(W/a.slowDown),t[i+fe]=X,V=t[i+se]+t[i+te]*(W/a.slowDown),t[i+se]=V;return{}}});var Ms=Ft(function(Rf){var Ln=10,Ns=3;Rf.assign=function(e){e=e||{};var a=Array.prototype.slice.call(arguments).slice(1),t,n,r;for(t=0,r=a.length;t<r;t++){if(!a[t])continue;for(n in a[t])e[n]=a[t][n]}return e};Rf.validateSettings=function(e){if("linLogMode"in e&&typeof e.linLogMode!=="boolean")return{message:"the `linLogMode` setting should be a boolean."};if("outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!=="boolean")return{message:"the `outboundAttractionDistribution` setting should be a boolean."};if("adjustSizes"in e&&typeof e.adjustSizes!=="boolean")return{message:"the `adjustSizes` setting should be a boolean."};if("edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!=="number")return{message:"the `edgeWeightInfluence` setting should be a number."};if("scalingRatio"in e&&!(typeof e.scalingRatio==="number"&&e.scalingRatio>=0))return{message:"the `scalingRatio` setting should be a number >= 0."};if("strongGravityMode"in e&&typeof e.strongGravityMode!=="boolean")return{message:"the `strongGravityMode` setting should be a boolean."};if("gravity"in e&&!(typeof e.gravity==="number"&&e.gravity>=0))return{message:"the `gravity` setting should be a number >= 0."};if("slowDown"in e&&!(typeof e.slowDown==="number"||e.slowDown>=0))return{message:"the `slowDown` setting should be a number >= 0."};if("barnesHutOptimize"in e&&typeof e.barnesHutOptimize!=="boolean")return{message:"the `barnesHutOptimize` setting should be a boolean."};if("barnesHutTheta"in e&&!(typeof e.barnesHutTheta==="number"&&e.barnesHutTheta>=0))return{message:"the `barnesHutTheta` setting should be a number >= 0."};return null};Rf.graphToByteArrays=function(e,a){var{order:t,size:n}=e,r={},o,i=new Float32Array(t*Ln),s=new Float32Array(n*Ns);return o=0,e.forEachNode(function(l,d){r[l]=o,i[o]=d.x,i[o+1]=d.y,i[o+2]=0,i[o+3]=0,i[o+4]=0,i[o+5]=0,i[o+6]=1,i[o+7]=1,i[o+8]=d.size||1,i[o+9]=d.fixed?1:0,o+=Ln}),o=0,e.forEachEdge(function(l,d,c,u,f,h,p){var g=r[c],m=r[u],v=a(l,d,c,u,f,h,p);i[g+6]+=v,i[m+6]+=v,s[o]=g,s[o+1]=m,s[o+2]=v,o+=Ns}),{nodes:i,edges:s}};Rf.assignLayoutChanges=function(e,a,t){var n=0;e.updateEachNodeAttributes(function(r,o){return o.x=a[n],o.y=a[n+1],n+=Ln,t?t(r,o):o})};Rf.readGraphPositions=function(e,a){var t=0;e.forEachNode(function(n,r){a[t]=r.x,a[t+1]=r.y,t+=Ln})};Rf.collectLayoutChanges=function(e,a,t){var n=e.nodes(),r={};for(var o=0,i=0,s=a.length;o<s;o+=Ln){if(t){var l=Object.assign({},e.getNodeAttributes(n[i]));l.x=a[o],l.y=a[o+1],l=t(n[i],l),r[n[i]]={x:l.x,y:l.y}}else r[n[i]]={x:a[o],y:a[o+1]};i++}return r};Rf.createWorker=function(a){var t=window.URL||window.webkitURL,n=a.toString(),r=t.createObjectURL(new Blob(["("+n+").call(this);"],{type:"text/javascript"})),o=new Worker(r);return t.revokeObjectURL(r),o}});var Os=Ft(function(ev,Gs){Gs.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:0.5}});var Us=Ft(function(tv,Ws){var Ff=Jn(),zf=ks().createEdgeWeightGetter,Nf=zs(),kn=Ms(),Mf=Os();function Bs(e,a,t){if(!Ff(a))throw Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");if(typeof t==="number")t={iterations:t};var n=t.iterations;if(typeof n!=="number")throw Error("graphology-layout-forceatlas2: invalid number of iterations.");if(n<=0)throw Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=zf("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,o=typeof t.outputReducer==="function"?t.outputReducer:null,i=kn.assign({},Mf,t.settings),s=kn.validateSettings(i);if(s)throw Error("graphology-layout-forceatlas2: "+s.message);var l=kn.graphToByteArrays(a,r),d;for(d=0;d<n;d++)Nf(i,l.nodes,l.edges);if(e){kn.assignLayoutChanges(a,l.nodes,o);return}return kn.collectLayoutChanges(a,l.nodes)}function Gf(e){var a=typeof e==="number"?e:e.order;return{barnesHutOptimize:a>2000,strongGravityMode:!0,gravity:0.05,scalingRatio:10,slowDown:1+Math.log(a)}}var Nr=Bs.bind(null,!1);Nr.assign=Bs.bind(null,!0);Nr.inferSettings=Gf;Ws.exports=Nr});var Pa=Symbol.for,bt=Symbol("kCapture"),pi=Pa("events.errorMonitor"),Cl=Symbol("events.maxEventTargetListeners"),Pl=Symbol("events.maxEventTargetListenersWarned"),hi=Pa("nodejs.rejection"),Il=Pa("nodejs.rejection"),fi=Array.prototype.slice,yt=10,Le=function(e){if(this._events===void 0||this._events===this.__proto__._events)this._events={__proto__:null},this._eventsCount=0;if(this._maxListeners??=void 0,this[bt]=e?.captureRejections?Boolean(e?.captureRejections):re[bt])this.emit=Ml},re=Le.prototype={};re._events=void 0;re._eventsCount=0;re._maxListeners=void 0;re.setMaxListeners=function(e){return Ia(e,"setMaxListeners",0),this._maxListeners=e,this};re.constructor=Le;re.getMaxListeners=function(){return this?._maxListeners??yt};function vi(e,a){var{_events:t}=e;if(a[0]??=Error("Unhandled error."),!t)throw a[0];var n=t[pi];if(n)for(var r of fi.call(n))r.apply(e,a);var o=t.error;if(!o)throw a[0];for(var r of fi.call(o))r.apply(e,a);return!0}function Fl(e,a,t,n){a.then(void 0,function(r){queueMicrotask(()=>zl(e,r,t,n))})}function zl(e,a,t,n){if(typeof e[hi]==="function")e[hi](a,t,...n);else try{e[bt]=!1,e.emit("error",a)}finally{e[bt]=!0}}var Nl=function(e,...a){if(e==="error")return vi(this,a);var{_events:t}=this;if(t===void 0)return!1;var n=t[e];if(n===void 0)return!1;let r=n.length>1?n.slice():n;for(let o=0,{length:i}=r;o<i;o++){let s=r[o];switch(a.length){case 0:s.call(this);break;case 1:s.call(this,a[0]);break;case 2:s.call(this,a[0],a[1]);break;case 3:s.call(this,a[0],a[1],a[2]);break;default:s.apply(this,a);break}}return!0},Ml=function(e,...a){if(e==="error")return vi(this,a);var{_events:t}=this;if(t===void 0)return!1;var n=t[e];if(n===void 0)return!1;let r=n.length>1?n.slice():n;for(let o=0,{length:i}=r;o<i;o++){let s=r[o],l;switch(a.length){case 0:l=s.call(this);break;case 1:l=s.call(this,a[0]);break;case 2:l=s.call(this,a[0],a[1]);break;case 3:l=s.call(this,a[0],a[1],a[2]);break;default:l=s.apply(this,a);break}if(l!==void 0&&typeof l?.then==="function"&&l.then===Promise.prototype.then)Fl(this,l,e,a)}return!0};re.emit=Nl;re.addListener=function(e,a){sn(a);var t=this._events;if(!t)t=this._events={__proto__:null},this._eventsCount=0;else if(t.newListener)this.emit("newListener",e,a.listener??a);var n=t[e];if(!n)t[e]=[a],this._eventsCount++;else{n.push(a);var r=this._maxListeners??yt;if(r>0&&n.length>r&&!n.warned)mi(this,e,n)}return this};re.on=re.addListener;re.prependListener=function(e,a){sn(a);var t=this._events;if(!t)t=this._events={__proto__:null},this._eventsCount=0;else if(t.newListener)this.emit("newListener",e,a.listener??a);var n=t[e];if(!n)t[e]=[a],this._eventsCount++;else{n.unshift(a);var r=this._maxListeners??yt;if(r>0&&n.length>r&&!n.warned)mi(this,e,n)}return this};function mi(e,a,t){t.warned=!0;let n=Error(`Possible EventEmitter memory leak detected. ${t.length} ${String(a)} listeners added to [${e.constructor.name}]. Use emitter.setMaxListeners() to increase limit`);n.name="MaxListenersExceededWarning",n.emitter=e,n.type=a,n.count=t.length}function bi(e,a,...t){this.removeListener(e,a),a.apply(this,t)}re.once=function(e,a){sn(a);let t=bi.bind(this,e,a);return t.listener=a,this.addListener(e,t),this};re.prependOnceListener=function(e,a){sn(a);let t=bi.bind(this,e,a);return t.listener=a,this.prependListener(e,t),this};re.removeListener=function(e,a){sn(a);var{_events:t}=this;if(!t)return this;var n=t[e];if(!n)return this;var r=n.length;let o=-1;for(let i=r-1;i>=0;i--)if(n[i]===a||n[i].listener===a){o=i;break}if(o<0)return this;if(o===0)n.shift();else n.splice(o,1);if(n.length===0)delete t[e],this._eventsCount--;return this};re.off=re.removeListener;re.removeAllListeners=function(e){var{_events:a}=this;if(e&&a){if(a[e])delete a[e],this._eventsCount--}else this._events={__proto__:null};return this};re.listeners=function(e){var{_events:a}=this;if(!a)return[];var t=a[e];if(!t)return[];return t.map((n)=>n.listener??n)};re.rawListeners=function(e){var{_events:a}=this;if(!a)return[];var t=a[e];if(!t)return[];return t.slice()};re.listenerCount=function(e){var{_events:a}=this;if(!a)return 0;return a[e]?.length??0};re.eventNames=function(){return this._eventsCount>0?Reflect.ownKeys(this._events):[]};re[bt]=!1;function Gl(e,a,t){var n=t?.signal;if(yi(n,"options.signal"),n?.aborted)throw new Ca(void 0,{cause:n?.reason});return new Promise((r,o)=>{let i=(d)=>{if(e.removeListener(a,s),n!=null)Mn(n,"abort",l);o(d)},s=(...d)=>{if(typeof e.removeListener==="function")e.removeListener("error",i);if(n!=null)Mn(n,"abort",l);r(d)};if(gi(e,a,s,{once:!0}),a!=="error"&&typeof e.once==="function")e.once("error",i);function l(){Mn(e,a,s),Mn(e,"error",i),o(new Ca(void 0,{cause:n?.reason}))}if(n!=null)gi(n,"abort",l,{once:!0})})}function Ol(e,a){return e.listeners(a)}function Bl(e,...a){Ia(e,"setMaxListeners",0);var t;if(a&&(t=a.length))for(let n=0;n<t;n++)a[n].setMaxListeners(e);else yt=e}function Wl(e,a){return e.listenerCount(a)}function Mn(e,a,t,n){if(typeof e.removeListener==="function")e.removeListener(a,t);else e.removeEventListener(a,t,n)}function gi(e,a,t,n){if(typeof e.on==="function")if(n.once)e.once(a,t);else e.on(a,t);else e.addEventListener(a,t,n)}class Ca extends Error{constructor(e="The operation was aborted",a=void 0){if(a!==void 0&&typeof a!=="object")throw zt("options","Object",a);super(e,a);this.code="ABORT_ERR",this.name="AbortError"}}function zt(e,a,t){let n=TypeError(`The "${e}" argument must be of type ${a}. Received ${t}`);return n.code="ERR_INVALID_ARG_TYPE",n}function Ul(e,a,t){let n=RangeError(`The "${e}" argument is out of range. It must be ${a}. Received ${t}`);return n.code="ERR_OUT_OF_RANGE",n}function yi(e,a){if(e!==void 0&&(e===null||typeof e!=="object"||!("aborted"in e)))throw zt(a,"AbortSignal",e)}function Ia(e,a,t,n){if(typeof e!=="number")throw zt(a,"number",e);if(t!=null&&e<t||n!=null&&e>n||(t!=null||n!=null)&&Number.isNaN(e))throw Ul(a,`${t!=null?`>= ${t}`:""}${t!=null&&n!=null?" && ":""}${n!=null?`<= ${n}`:""}`,e)}function sn(e){if(typeof e!=="function")throw TypeError("The listener must be a function")}function Hl(e,a){if(typeof e!=="boolean")throw zt(a,"boolean",e)}function $l(e){return e?._maxListeners??yt}function Vl(e,a){if(e===void 0)throw zt("signal","AbortSignal",e);if(yi(e,"signal"),typeof a!=="function")throw zt("listener","function",a);let t;if(e.aborted)queueMicrotask(()=>a());else e.addEventListener("abort",a,{__proto__:null,once:!0}),t=()=>{e.removeEventListener("abort",a)};return{__proto__:null,[Symbol.dispose](){t?.()}}}Object.defineProperties(Le,{captureRejections:{get(){return re[bt]},set(e){Hl(e,"EventEmitter.captureRejections"),re[bt]=e},enumerable:!0},defaultMaxListeners:{enumerable:!0,get:()=>yt,set:(e)=>{Ia(e,"defaultMaxListeners",0),yt=e}},kMaxEventTargetListeners:{value:Cl,enumerable:!1,configurable:!1,writable:!1},kMaxEventTargetListenersWarned:{value:Pl,enumerable:!1,configurable:!1,writable:!1}});Object.assign(Le,{once:Gl,getEventListeners:Ol,getMaxListeners:$l,setMaxListeners:Bl,EventEmitter:Le,usingDomains:!1,captureRejectionSymbol:Il,errorMonitor:pi,addAbortListener:Vl,init:Le,listenerCount:Wl});function jl(){let e=arguments[0];for(let a=1,t=arguments.length;a<t;a++){if(!arguments[a])continue;for(let n in arguments[a])e[n]=arguments[a][n]}return e}var ge=jl;if(typeof Object.assign==="function")ge=Object.assign;function Ce(e,a,t,n){let r=e._nodes.get(a),o=null;if(!r)return o;if(n==="mixed")o=r.out&&r.out[t]||r.undirected&&r.undirected[t];else if(n==="directed")o=r.out&&r.out[t];else o=r.undirected&&r.undirected[t];return o}function be(e){return typeof e==="object"&&e!==null}function Si(e){let a;for(a in e)return!1;return!0}function ke(e,a,t){Object.defineProperty(e,a,{enumerable:!1,configurable:!1,writable:!0,value:t})}function Me(e,a,t){let n={enumerable:!0,configurable:!0};if(typeof t==="function")n.get=t;else n.value=t,n.writable=!1;Object.defineProperty(e,a,n)}function xi(e){if(!be(e))return!1;if(e.attributes&&!Array.isArray(e.attributes))return!1;return!0}function ql(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Ke(){let e=arguments,a=null,t=-1;return{[Symbol.iterator](){return this},next(){let n=null;do{if(a===null){if(t++,t>=e.length)return{done:!0};a=e[t][Symbol.iterator]()}if(n=a.next(),n.done){a=null;continue}break}while(!0);return n}}}function Mt(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}class On extends Error{constructor(e){super();this.name="GraphError",this.message=e}}class U extends On{constructor(e){super(e);if(this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,U.prototype.constructor)}}class B extends On{constructor(e){super(e);if(this.name="NotFoundGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,B.prototype.constructor)}}class q extends On{constructor(e){super(e);if(this.name="UsageGraphError",typeof Error.captureStackTrace==="function")Error.captureStackTrace(this,q.prototype.constructor)}}function Ei(e,a){this.key=e,this.attributes=a,this.clear()}Ei.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function wi(e,a){this.key=e,this.attributes=a,this.clear()}wi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Ri(e,a){this.key=e,this.attributes=a,this.clear()}Ri.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Gt(e,a,t,n,r){this.key=a,this.attributes=r,this.undirected=e,this.source=t,this.target=n}Gt.prototype.attach=function(){let e="out",a="in";if(this.undirected)e=a="undirected";let t=this.source.key,n=this.target.key;if(this.source[e][n]=this,this.undirected&&t===n)return;this.target[a][t]=this};Gt.prototype.attachMulti=function(){let e="out",a="in",t=this.source.key,n=this.target.key;if(this.undirected)e=a="undirected";let r=this.source[e],o=r[n];if(typeof o>"u"){if(r[n]=this,!(this.undirected&&t===n))this.target[a][t]=this;return}o.previous=this,this.next=o,r[n]=this,this.target[a][t]=this};Gt.prototype.detach=function(){let e=this.source.key,a=this.target.key,t="out",n="in";if(this.undirected)t=n="undirected";delete this.source[t][a],delete this.target[n][e]};Gt.prototype.detachMulti=function(){let e=this.source.key,a=this.target.key,t="out",n="in";if(this.undirected)t=n="undirected";if(this.previous===void 0)if(this.next===void 0)delete this.source[t][a],delete this.target[n][e];else this.next.previous=void 0,this.source[t][a]=this.next,this.target[n][e]=this.next;else if(this.previous.next=this.next,this.next!==void 0)this.next.previous=this.previous};var Ai=0,Di=1,Xl=2,Li=3;function Ze(e,a,t,n,r,o,i){let s,l,d,c;if(n=""+n,t===Ai){if(s=e._nodes.get(n),!s)throw new B(`Graph.${a}: could not find the "${n}" node in the graph.`);d=r,c=o}else if(t===Li){if(r=""+r,l=e._edges.get(r),!l)throw new B(`Graph.${a}: could not find the "${r}" edge in the graph.`);let u=l.source.key,f=l.target.key;if(n===u)s=l.target;else if(n===f)s=l.source;else throw new B(`Graph.${a}: the "${n}" node is not attached to the "${r}" edge (${u}, ${f}).`);d=o,c=i}else{if(l=e._edges.get(n),!l)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`);if(t===Di)s=l.source;else s=l.target;d=r,c=o}return[s,d,c]}function Yl(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);return i.attributes[s]}}function Kl(e,a,t){e.prototype[a]=function(n,r){let[o]=Ze(this,a,t,n,r);return o.attributes}}function Zl(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);return i.attributes.hasOwnProperty(s)}}function Ql(e,a,t){e.prototype[a]=function(n,r,o,i){let[s,l,d]=Ze(this,a,t,n,r,o,i);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Jl(e,a,t){e.prototype[a]=function(n,r,o,i){let[s,l,d]=Ze(this,a,t,n,r,o,i);if(typeof d!=="function")throw new U(`Graph.${a}: updater should be a function.`);let c=s.attributes,u=d(c[l]);return c[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function ed(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);return delete i.attributes[s],this.emit("nodeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:s}),this}}function td(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);if(!be(s))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return i.attributes=s,this.emit("nodeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function nd(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);if(!be(s))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return ge(i.attributes,s),this.emit("nodeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:s}),this}}function ad(e,a,t){e.prototype[a]=function(n,r,o){let[i,s]=Ze(this,a,t,n,r,o);if(typeof s!=="function")throw new U(`Graph.${a}: provided updater is not a function.`);return i.attributes=s(i.attributes),this.emit("nodeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var rd=[{name:(e)=>`get${e}Attribute`,attacher:Yl},{name:(e)=>`get${e}Attributes`,attacher:Kl},{name:(e)=>`has${e}Attribute`,attacher:Zl},{name:(e)=>`set${e}Attribute`,attacher:Ql},{name:(e)=>`update${e}Attribute`,attacher:Jl},{name:(e)=>`remove${e}Attribute`,attacher:ed},{name:(e)=>`replace${e}Attributes`,attacher:td},{name:(e)=>`merge${e}Attributes`,attacher:nd},{name:(e)=>`update${e}Attributes`,attacher:ad}];function id(e){rd.forEach(function({name:a,attacher:t}){t(e,a("Node"),Ai),t(e,a("Source"),Di),t(e,a("Target"),Xl),t(e,a("Opposite"),Li)})}function od(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return o.attributes[r]}}function sd(e,a,t){e.prototype[a]=function(n){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+n,i=""+arguments[1];if(r=Ce(this,o,i,t),!r)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${i}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,r=this._edges.get(n),!r)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return r.attributes}}function ld(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return o.attributes.hasOwnProperty(r)}}function dd(e,a,t){e.prototype[a]=function(n,r,o){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+n,l=""+r;if(r=arguments[2],o=arguments[3],i=Ce(this,s,l,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return i.attributes[r]=o,this.emit("edgeAttributesUpdated",{key:i.key,type:"set",attributes:i.attributes,name:r}),this}}function ud(e,a,t){e.prototype[a]=function(n,r,o){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+n,l=""+r;if(r=arguments[2],o=arguments[3],i=Ce(this,s,l,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,i=this._edges.get(n),!i)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(typeof o!=="function")throw new U(`Graph.${a}: updater should be a function.`);return i.attributes[r]=o(i.attributes[r]),this.emit("edgeAttributesUpdated",{key:i.key,type:"set",attributes:i.attributes,name:r}),this}}function cd(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}return delete o.attributes[r],this.emit("edgeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:r}),this}}function hd(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(!be(r))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return o.attributes=r,this.emit("edgeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function fd(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(!be(r))throw new U(`Graph.${a}: provided attributes are not a plain object.`);return ge(o.attributes,r),this.emit("edgeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:r}),this}}function gd(e,a,t){e.prototype[a]=function(n,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new q(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new q(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+n,s=""+r;if(r=arguments[2],o=Ce(this,i,s,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(t!=="mixed")throw new q(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(n=""+n,o=this._edges.get(n),!o)throw new B(`Graph.${a}: could not find the "${n}" edge in the graph.`)}if(typeof r!=="function")throw new U(`Graph.${a}: provided updater is not a function.`);return o.attributes=r(o.attributes),this.emit("edgeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var pd=[{name:(e)=>`get${e}Attribute`,attacher:od},{name:(e)=>`get${e}Attributes`,attacher:sd},{name:(e)=>`has${e}Attribute`,attacher:ld},{name:(e)=>`set${e}Attribute`,attacher:dd},{name:(e)=>`update${e}Attribute`,attacher:ud},{name:(e)=>`remove${e}Attribute`,attacher:cd},{name:(e)=>`replace${e}Attributes`,attacher:hd},{name:(e)=>`merge${e}Attributes`,attacher:fd},{name:(e)=>`update${e}Attributes`,attacher:gd}];function vd(e){pd.forEach(function({name:a,attacher:t}){t(e,a("Edge"),"mixed"),t(e,a("DirectedEdge"),"directed"),t(e,a("UndirectedEdge"),"undirected")})}var md=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function bd(e,a,t,n){let r=!1;for(let o in a){if(o===n)continue;let i=a[o];if(r=t(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),e&&r)return i.key}return}function yd(e,a,t,n){let r,o,i,s=!1;for(let l in a){if(l===n)continue;r=a[l];do{if(o=r.source,i=r.target,s=t(r.key,r.attributes,o.key,i.key,o.attributes,i.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}return}function Fa(e,a){let t=Object.keys(e),n=t.length,r,o=0;return{[Symbol.iterator](){return this},next(){do if(!r){if(o>=n)return{done:!0};let i=t[o++];if(i===a){r=void 0;continue}r=e[i]}else r=r.next;while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function xd(e,a,t,n){let r=a[t];if(!r)return;let{source:o,target:i}=r;if(n(r.key,r.attributes,o.key,i.key,o.attributes,i.attributes,r.undirected)&&e)return r.key}function _d(e,a,t,n){let r=a[t];if(!r)return;let o=!1;do{if(o=n(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&o)return r.key;r=r.next}while(r!==void 0);return}function za(e,a){let t=e[a];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let r={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:r}}};let n=!1;return{[Symbol.iterator](){return this},next(){if(n===!0)return{done:!0};return n=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}}}}}function Td(e,a){if(e.size===0)return[];if(a==="mixed"||a===e.type)return Array.from(e._edges.keys());let t=a==="undirected"?e.undirectedSize:e.directedSize,n=Array(t),r=a==="undirected",o=e._edges.values(),i=0,s,l;while(s=o.next(),s.done!==!0)if(l=s.value,l.undirected===r)n[i++]=l.key;return n}function ki(e,a,t,n){if(a.size===0)return;let r=t!=="mixed"&&t!==a.type,o=t==="undirected",i,s,l=!1,d=a._edges.values();while(i=d.next(),i.done!==!0){if(s=i.value,r&&s.undirected!==o)continue;let{key:c,attributes:u,source:f,target:h}=s;if(l=n(c,u,f.key,h.key,f.attributes,h.attributes,s.undirected),e&&l)return c}return}function Sd(e,a){if(e.size===0)return Mt();let t=a!=="mixed"&&a!==e.type,n=a==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let o,i;while(!0){if(o=r.next(),o.done)return o;if(i=o.value,t&&i.undirected!==n)continue;break}return{value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected},done:!1}}}}function Na(e,a,t,n,r,o){let i=a?yd:bd,s;if(t!=="undirected"){if(n!=="out"){if(s=i(e,r.in,o),e&&s)return s}if(n!=="in"){if(s=i(e,r.out,o,!n?r.key:void 0),e&&s)return s}}if(t!=="directed"){if(s=i(e,r.undirected,o),e&&s)return s}return}function Ed(e,a,t,n){let r=[];return Na(!1,e,a,t,n,function(o){r.push(o)}),r}function wd(e,a,t){let n=Mt();if(e!=="undirected"){if(a!=="out"&&typeof t.in<"u")n=Ke(n,Fa(t.in));if(a!=="in"&&typeof t.out<"u")n=Ke(n,Fa(t.out,!a?t.key:void 0))}if(e!=="directed"&&typeof t.undirected<"u")n=Ke(n,Fa(t.undirected));return n}function Ma(e,a,t,n,r,o,i){let s=t?_d:xd,l;if(a!=="undirected"){if(typeof r.in<"u"&&n!=="out"){if(l=s(e,r.in,o,i),e&&l)return l}if(typeof r.out<"u"&&n!=="in"&&(n||r.key!==o)){if(l=s(e,r.out,o,i),e&&l)return l}}if(a!=="directed"){if(typeof r.undirected<"u"){if(l=s(e,r.undirected,o,i),e&&l)return l}}return}function Rd(e,a,t,n,r){let o=[];return Ma(!1,e,a,t,n,r,function(i){o.push(i)}),o}function Ad(e,a,t,n){let r=Mt();if(e!=="undirected"){if(typeof t.in<"u"&&a!=="out"&&n in t.in)r=Ke(r,za(t.in,n));if(typeof t.out<"u"&&a!=="in"&&n in t.out&&(a||t.key!==n))r=Ke(r,za(t.out,n))}if(e!=="directed"){if(typeof t.undirected<"u"&&n in t.undirected)r=Ke(r,za(t.undirected,n))}return r}function Dd(e,a){let{name:t,type:n,direction:r}=a;e.prototype[t]=function(o,i){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];if(!arguments.length)return Td(this,n);if(arguments.length===1){o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new B(`Graph.${t}: could not find the "${o}" node in the graph.`);return Ed(this.multi,n==="mixed"?this.type:n,r,s)}if(arguments.length===2){o=""+o,i=""+i;let s=this._nodes.get(o);if(!s)throw new B(`Graph.${t}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(i))throw new B(`Graph.${t}:  could not find the "${i}" target node in the graph.`);return Rd(n,this.multi,r,s,i)}throw new U(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Ld(e,a){let{name:t,type:n,direction:r}=a,o="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(d,c,u){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;if(arguments.length===1)return u=d,ki(!1,this,n,u);if(arguments.length===2){d=""+d,u=c;let f=this._nodes.get(d);if(typeof f>"u")throw new B(`Graph.${o}: could not find the "${d}" node in the graph.`);return Na(!1,this.multi,n==="mixed"?this.type:n,r,f,u)}if(arguments.length===3){d=""+d,c=""+c;let f=this._nodes.get(d);if(!f)throw new B(`Graph.${o}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(c))throw new B(`Graph.${o}:  could not find the "${c}" target node in the graph.`);return Ma(!1,n,this.multi,r,f,c,u)}throw new U(`Graph.${o}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let i="map"+t[0].toUpperCase()+t.slice(1);e.prototype[i]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u;if(d.length===0){let f=0;if(n!=="directed")f+=this.undirectedSize;if(n!=="undirected")f+=this.directedSize;u=Array(f);let h=0;d.push((p,g,m,v,b,y,x)=>{u[h++]=c(p,g,m,v,b,y,x)})}else u=[],d.push((f,h,p,g,m,v,b)=>{u.push(c(f,h,p,g,m,v,b))});return this[o].apply(this,d),u};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u=[];return d.push((f,h,p,g,m,v,b)=>{if(c(f,h,p,g,m,v,b))u.push(f)}),this[o].apply(this,d),u};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new U(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]==="function"&&typeof d[d.length-2]!=="function")throw new U(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let c,u;if(d.length===2)c=d[0],u=d[1],d=[];else if(d.length===3)c=d[1],u=d[2],d=[d[0]];else if(d.length===4)c=d[2],u=d[3],d=[d[0],d[1]];let f=u;return d.push((h,p,g,m,v,b,y)=>{f=c(f,h,p,g,m,v,b,y)}),this[o].apply(this,d),f}}function kd(e,a){let{name:t,type:n,direction:r}=a,o="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(l,d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return!1;if(arguments.length===1)return c=l,ki(!0,this,n,c);if(arguments.length===2){l=""+l,c=d;let u=this._nodes.get(l);if(typeof u>"u")throw new B(`Graph.${o}: could not find the "${l}" node in the graph.`);return Na(!0,this.multi,n==="mixed"?this.type:n,r,u,c)}if(arguments.length===3){l=""+l,d=""+d;let u=this._nodes.get(l);if(!u)throw new B(`Graph.${o}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new B(`Graph.${o}:  could not find the "${d}" target node in the graph.`);return Ma(!0,n,this.multi,r,u,d,c)}throw new U(`Graph.${o}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let i="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();if(l.push((u,f,h,p,g,m,v)=>d(u,f,h,p,g,m,v)),this[o].apply(this,l))return!0;return!1};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();if(l.push((u,f,h,p,g,m,v)=>!d(u,f,h,p,g,m,v)),this[o].apply(this,l))return!1;return!0}}function Cd(e,a){let{name:t,type:n,direction:r}=a,o=t.slice(0,-1)+"Entries";e.prototype[o]=function(i,s){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return Mt();if(!arguments.length)return Sd(this,n);if(arguments.length===1){i=""+i;let l=this._nodes.get(i);if(!l)throw new B(`Graph.${o}: could not find the "${i}" node in the graph.`);return wd(n,r,l)}if(arguments.length===2){i=""+i,s=""+s;let l=this._nodes.get(i);if(!l)throw new B(`Graph.${o}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(s))throw new B(`Graph.${o}:  could not find the "${s}" target node in the graph.`);return Ad(n,r,l,s)}throw new U(`Graph.${o}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Pd(e){md.forEach((a)=>{Dd(e,a),Ld(e,a),kd(e,a),Cd(e,a)})}var Id=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Bn(){this.A=null,this.B=null}Bn.prototype.wrap=function(e){if(this.A===null)this.A=e;else if(this.B===null)this.B=e};Bn.prototype.has=function(e){if(this.A!==null&&e in this.A)return!0;if(this.B!==null&&e in this.B)return!0;return!1};function ln(e,a,t,n,r){for(let o in n){let i=n[o],{source:s,target:l}=i,d=s===t?l:s;if(a&&a.has(d.key))continue;let c=r(d.key,d.attributes);if(e&&c)return d.key}return}function Ga(e,a,t,n,r){if(a!=="mixed"){if(a==="undirected")return ln(e,null,n,n.undirected,r);if(typeof t==="string")return ln(e,null,n,n[t],r)}let o=new Bn,i;if(a!=="undirected"){if(t!=="out"){if(i=ln(e,null,n,n.in,r),e&&i)return i;o.wrap(n.in)}if(t!=="in"){if(i=ln(e,o,n,n.out,r),e&&i)return i;o.wrap(n.out)}}if(a!=="directed"){if(i=ln(e,o,n,n.undirected,r),e&&i)return i}return}function Fd(e,a,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof a==="string")return Object.keys(t[a])}let n=[];return Ga(!1,e,a,t,function(r){n.push(r)}),n}function dn(e,a,t){let n=Object.keys(t),r=n.length,o=0;return{[Symbol.iterator](){return this},next(){let i=null;do{if(o>=r){if(e)e.wrap(t);return{done:!0}}let s=t[n[o++]],{source:l,target:d}=s;if(i=l===a?d:l,e&&e.has(i.key)){i=null;continue}}while(i===null);return{done:!1,value:{neighbor:i.key,attributes:i.attributes}}}}}function zd(e,a,t){if(e!=="mixed"){if(e==="undirected")return dn(null,t,t.undirected);if(typeof a==="string")return dn(null,t,t[a])}let n=Mt(),r=new Bn;if(e!=="undirected"){if(a!=="out")n=Ke(n,dn(r,t,t.in));if(a!=="in")n=Ke(n,dn(r,t,t.out))}if(e!=="directed")n=Ke(n,dn(r,t,t.undirected));return n}function Nd(e,a){let{name:t,type:n,direction:r}=a;e.prototype[t]=function(o){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return[];o=""+o;let i=this._nodes.get(o);if(typeof i>"u")throw new B(`Graph.${t}: could not find the "${o}" node in the graph.`);return Fd(n==="mixed"?this.type:n,r,i)}}function Md(e,a){let{name:t,type:n,direction:r}=a,o="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new B(`Graph.${o}: could not find the "${d}" node in the graph.`);Ga(!1,n==="mixed"?this.type:n,r,u,c)};let i="map"+t[0].toUpperCase()+t.slice(1);e.prototype[i]=function(d,c){let u=[];return this[o](d,(f,h)=>{u.push(c(f,h))}),u};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(d,c){let u=[];return this[o](d,(f,h)=>{if(c(f,h))u.push(f)}),u};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(d,c,u){if(arguments.length<3)throw new U(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=u;return this[o](d,(h,p)=>{f=c(f,h,p)}),f}}function Gd(e,a){let{name:t,type:n,direction:r}=a,o=t[0].toUpperCase()+t.slice(1,-1),i="find"+o;e.prototype[i]=function(d,c){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new B(`Graph.${i}: could not find the "${d}" node in the graph.`);return Ga(!0,n==="mixed"?this.type:n,r,u,c)};let s="some"+o;e.prototype[s]=function(d,c){if(this[i](d,c))return!0;return!1};let l="every"+o;e.prototype[l]=function(d,c){if(this[i](d,(f,h)=>!c(f,h)))return!1;return!0}}function Od(e,a){let{name:t,type:n,direction:r}=a,o=t.slice(0,-1)+"Entries";e.prototype[o]=function(i){if(n!=="mixed"&&this.type!=="mixed"&&n!==this.type)return Mt();i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new B(`Graph.${o}: could not find the "${i}" node in the graph.`);return zd(n==="mixed"?this.type:n,r,s)}}function Bd(e){Id.forEach((a)=>{Nd(e,a),Md(e,a),Gd(e,a),Od(e,a)})}function Gn(e,a,t,n,r){let o=n._nodes.values(),i=n.type,s,l,d,c,u,f,h;while(s=o.next(),s.done!==!0){let p=!1;if(l=s.value,i!=="undirected"){c=l.out;for(d in c){u=c[d];do{if(f=u.target,p=!0,h=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),e&&h)return u;u=u.next}while(u)}}if(i!=="directed"){c=l.undirected;for(d in c){if(a&&l.key>d)continue;u=c[d];do{if(f=u.target,f.key!==d)f=u.source;if(p=!0,h=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),e&&h)return u;u=u.next}while(u)}}if(t&&!p){if(h=r(l.key,null,l.attributes,null,null,null,null),e&&h)return null}}return}function Wd(e,a){let t={key:e};if(!Si(a.attributes))t.attributes=ge({},a.attributes);return t}function Ud(e,a,t){let n={key:a,source:t.source.key,target:t.target.key};if(!Si(t.attributes))n.attributes=ge({},t.attributes);if(e==="mixed"&&t.undirected)n.undirected=!0;return n}function Hd(e){if(!be(e))throw new U('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new U("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!be(e.attributes)||e.attributes===null))throw new U("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function $d(e){if(!be(e))throw new U('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new U("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new U("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!be(e.attributes)||e.attributes===null))throw new U("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!=="boolean")throw new U("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Vd=ql(),jd=new Set(["directed","undirected","mixed"]),_i=new Set(["domain","_events","_eventsCount","_maxListeners"]),qd=[{name:(e)=>`${e}Edge`,generateKey:!0},{name:(e)=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:(e)=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:(e)=>`${e}EdgeWithKey`},{name:(e)=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:(e)=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],Xd={allowSelfLoops:!0,multi:!1,type:"mixed"};function Yd(e,a,t){if(t&&!be(t))throw new U(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(a=""+a,t=t||{},e._nodes.has(a))throw new q(`Graph.addNode: the "${a}" node already exist in the graph.`);let n=new e.NodeDataClass(a,t);return e._nodes.set(a,n),e.emit("nodeAdded",{key:a,attributes:t}),n}function Ti(e,a,t){let n=new e.NodeDataClass(a,t);return e._nodes.set(a,n),e.emit("nodeAdded",{key:a,attributes:t}),n}function Ci(e,a,t,n,r,o,i,s){if(!n&&e.type==="undirected")throw new q(`Graph.${a}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(n&&e.type==="directed")throw new q(`Graph.${a}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!be(s))throw new U(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`);if(o=""+o,i=""+i,s=s||{},!e.allowSelfLoops&&o===i)throw new q(`Graph.${a}: source & target are the same ("${o}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(o),d=e._nodes.get(i);if(!l)throw new B(`Graph.${a}: source node "${o}" not found.`);if(!d)throw new B(`Graph.${a}: target node "${i}" not found.`);let c={key:null,undirected:n,source:o,target:i,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new q(`Graph.${a}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(n?typeof l.undirected[i]<"u":typeof l.out[i]<"u"))throw new q(`Graph.${a}: an edge linking "${o}" to "${i}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let u=new Gt(n,r,l,d,s);e._edges.set(r,u);let f=o===i;if(n){if(l.undirectedDegree++,d.undirectedDegree++,f)l.undirectedLoops++,e._undirectedSelfLoopCount++}else if(l.outDegree++,d.inDegree++,f)l.directedLoops++,e._directedSelfLoopCount++;if(e.multi)u.attachMulti();else u.attach();if(n)e._undirectedSize++;else e._directedSize++;return c.key=r,e.emit("edgeAdded",c),r}function Kd(e,a,t,n,r,o,i,s,l){if(!n&&e.type==="undirected")throw new q(`Graph.${a}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(n&&e.type==="directed")throw new q(`Graph.${a}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!=="function")throw new U(`Graph.${a}: invalid updater function. Expecting a function but got "${s}"`)}else if(!be(s))throw new U(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`)}o=""+o,i=""+i;let d;if(l)d=s,s=void 0;if(!e.allowSelfLoops&&o===i)throw new q(`Graph.${a}: source & target are the same ("${o}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let c=e._nodes.get(o),u=e._nodes.get(i),f,h;if(!t){if(f=e._edges.get(r),f){if(f.source.key!==o||f.target.key!==i){if(!n||f.source.key!==i||f.target.key!==o)throw new q(`Graph.${a}: inconsistency detected when attempting to merge the "${r}" edge with "${o}" source & "${i}" target vs. ("${f.source.key}", "${f.target.key}").`)}h=f}}if(!h&&!e.multi&&c)h=n?c.undirected[i]:c.out[i];if(h){let b=[h.key,!1,!1,!1];if(l?!d:!s)return b;if(l){let y=h.attributes;h.attributes=d(y),e.emit("edgeAttributesUpdated",{type:"replace",key:h.key,attributes:h.attributes})}else ge(h.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:h.key,attributes:h.attributes,data:s});return b}if(s=s||{},l&&d)s=d(s);let p={key:null,undirected:n,source:o,target:i,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new q(`Graph.${a}: the "${r}" edge already exists in the graph.`);let g=!1,m=!1;if(!c){if(c=Ti(e,o,{}),g=!0,o===i)u=c,m=!0}if(!u)u=Ti(e,i,{}),m=!0;f=new Gt(n,r,c,u,s),e._edges.set(r,f);let v=o===i;if(n){if(c.undirectedDegree++,u.undirectedDegree++,v)c.undirectedLoops++,e._undirectedSelfLoopCount++}else if(c.outDegree++,u.inDegree++,v)c.directedLoops++,e._directedSelfLoopCount++;if(e.multi)f.attachMulti();else f.attach();if(n)e._undirectedSize++;else e._directedSize++;return p.key=r,e.emit("edgeAdded",p),[r,!0,g,m]}function Nt(e,a){e._edges.delete(a.key);let{source:t,target:n,attributes:r}=a,o=a.undirected,i=t===n;if(o){if(t.undirectedDegree--,n.undirectedDegree--,i)t.undirectedLoops--,e._undirectedSelfLoopCount--}else if(t.outDegree--,n.inDegree--,i)t.directedLoops--,e._directedSelfLoopCount--;if(e.multi)a.detachMulti();else a.detach();if(o)e._undirectedSize--;else e._directedSize--;e.emit("edgeDropped",{key:a.key,attributes:r,source:t.key,target:n.key,undirected:o})}class ae extends Le{constructor(e){super();if(e=ge({},Xd,e),typeof e.multi!=="boolean")throw new U(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${e.multi}".`);if(!jd.has(e.type))throw new U(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${e.type}".`);if(typeof e.allowSelfLoops!=="boolean")throw new U(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${e.allowSelfLoops}".`);let a=e.type==="mixed"?Ei:e.type==="directed"?wi:Ri;ke(this,"NodeDataClass",a);let t="geid_"+Vd()+"_",n=0,r=()=>{let o;do o=t+n++;while(this._edges.has(o));return o};ke(this,"_attributes",{}),ke(this,"_nodes",new Map),ke(this,"_edges",new Map),ke(this,"_directedSize",0),ke(this,"_undirectedSize",0),ke(this,"_directedSelfLoopCount",0),ke(this,"_undirectedSelfLoopCount",0),ke(this,"_edgeKeyGenerator",r),ke(this,"_options",e),_i.forEach((o)=>ke(this,o,this[o])),Me(this,"order",()=>this._nodes.size),Me(this,"size",()=>this._edges.size),Me(this,"directedSize",()=>this._directedSize),Me(this,"undirectedSize",()=>this._undirectedSize),Me(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Me(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Me(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Me(this,"multi",this._options.multi),Me(this,"type",this._options.type),Me(this,"allowSelfLoops",this._options.allowSelfLoops),Me(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(e){return this._nodes.has(""+e)}hasDirectedEdge(e,a){if(this.type==="undirected")return!1;if(arguments.length===1){let t=""+e,n=this._edges.get(t);return!!n&&!n.undirected}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return t.out.hasOwnProperty(a)}throw new U(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(e,a){if(this.type==="directed")return!1;if(arguments.length===1){let t=""+e,n=this._edges.get(t);return!!n&&n.undirected}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return t.undirected.hasOwnProperty(a)}throw new U(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(e,a){if(arguments.length===1){let t=""+e;return this._edges.has(t)}else if(arguments.length===2){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)return!1;return typeof t.out<"u"&&t.out.hasOwnProperty(a)||typeof t.undirected<"u"&&t.undirected.hasOwnProperty(a)}throw new U(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(e,a){if(this.type==="undirected")return;if(e=""+e,a=""+a,this.multi)throw new q("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let t=this._nodes.get(e);if(!t)throw new B(`Graph.directedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.directedEdge: could not find the "${a}" target node in the graph.`);let n=t.out&&t.out[a]||void 0;if(n)return n.key}undirectedEdge(e,a){if(this.type==="directed")return;if(e=""+e,a=""+a,this.multi)throw new q("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let t=this._nodes.get(e);if(!t)throw new B(`Graph.undirectedEdge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.undirectedEdge: could not find the "${a}" target node in the graph.`);let n=t.undirected&&t.undirected[a]||void 0;if(n)return n.key}edge(e,a){if(this.multi)throw new q("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.edge: could not find the "${e}" source node in the graph.`);if(!this._nodes.has(a))throw new B(`Graph.edge: could not find the "${a}" target node in the graph.`);let n=t.out&&t.out[a]||t.undirected&&t.undirected[a]||void 0;if(n)return n.key}areDirectedNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areDirectedNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.in||a in t.out}areOutNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areOutNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.out}areInNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areInNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return!1;return a in t.in}areUndirectedNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areUndirectedNeighbors: could not find the "${e}" node in the graph.`);if(this.type==="directed")return!1;return a in t.undirected}areNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.in||a in t.out)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}areInboundNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areInboundNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.in)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}areOutboundNeighbors(e,a){e=""+e,a=""+a;let t=this._nodes.get(e);if(!t)throw new B(`Graph.areOutboundNeighbors: could not find the "${e}" node in the graph.`);if(this.type!=="undirected"){if(a in t.out)return!0}if(this.type!=="directed"){if(a in t.undirected)return!0}return!1}inDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree}outDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.outDegree}directedDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.directedDegree: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree+a.outDegree}undirectedDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.undirectedDegree: could not find the "${e}" node in the graph.`);if(this.type==="directed")return 0;return a.undirectedDegree}inboundDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inboundDegree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.inDegree;return t}outboundDegree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outboundDegree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.outDegree;return t}degree(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.degree: could not find the "${e}" node in the graph.`);let t=0;if(this.type!=="directed")t+=a.undirectedDegree;if(this.type!=="undirected")t+=a.inDegree+a.outDegree;return t}inDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree-a.directedLoops}outDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.outDegree-a.directedLoops}directedDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.directedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="undirected")return 0;return a.inDegree+a.outDegree-a.directedLoops*2}undirectedDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);if(this.type==="directed")return 0;return a.undirectedDegree-a.undirectedLoops*2}inboundDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.inDegree,n+=a.directedLoops;return t-n}outboundDegreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.outDegree,n+=a.directedLoops;return t-n}degreeWithoutSelfLoops(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.degreeWithoutSelfLoops: could not find the "${e}" node in the graph.`);let t=0,n=0;if(this.type!=="directed")t+=a.undirectedDegree,n+=a.undirectedLoops*2;if(this.type!=="undirected")t+=a.inDegree+a.outDegree,n+=a.directedLoops*2;return t-n}source(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.source: could not find the "${e}" edge in the graph.`);return a.source.key}target(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.target: could not find the "${e}" edge in the graph.`);return a.target.key}extremities(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.extremities: could not find the "${e}" edge in the graph.`);return[a.source.key,a.target.key]}opposite(e,a){e=""+e,a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.opposite: could not find the "${a}" edge in the graph.`);let n=t.source.key,r=t.target.key;if(e===n)return r;if(e===r)return n;throw new B(`Graph.opposite: the "${e}" node is not attached to the "${a}" edge (${n}, ${r}).`)}hasExtremity(e,a){e=""+e,a=""+a;let t=this._edges.get(e);if(!t)throw new B(`Graph.hasExtremity: could not find the "${e}" edge in the graph.`);return t.source.key===a||t.target.key===a}isUndirected(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isUndirected: could not find the "${e}" edge in the graph.`);return a.undirected}isDirected(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isDirected: could not find the "${e}" edge in the graph.`);return!a.undirected}isSelfLoop(e){e=""+e;let a=this._edges.get(e);if(!a)throw new B(`Graph.isSelfLoop: could not find the "${e}" edge in the graph.`);return a.source===a.target}addNode(e,a){return Yd(this,e,a).key}mergeNode(e,a){if(a&&!be(a))throw new U(`Graph.mergeNode: invalid attributes. Expecting an object but got "${a}"`);e=""+e,a=a||{};let t=this._nodes.get(e);if(t){if(a)ge(t.attributes,a),this.emit("nodeAttributesUpdated",{type:"merge",key:e,attributes:t.attributes,data:a});return[e,!1]}return t=new this.NodeDataClass(e,a),this._nodes.set(e,t),this.emit("nodeAdded",{key:e,attributes:a}),[e,!0]}updateNode(e,a){if(a&&typeof a!=="function")throw new U(`Graph.updateNode: invalid updater function. Expecting a function but got "${a}"`);e=""+e;let t=this._nodes.get(e);if(t){if(a){let r=t.attributes;t.attributes=a(r),this.emit("nodeAttributesUpdated",{type:"replace",key:e,attributes:t.attributes})}return[e,!1]}let n=a?a({}):{};return t=new this.NodeDataClass(e,n),this._nodes.set(e,t),this.emit("nodeAdded",{key:e,attributes:n}),[e,!0]}dropNode(e){e=""+e;let a=this._nodes.get(e);if(!a)throw new B(`Graph.dropNode: could not find the "${e}" node in the graph.`);let t;if(this.type!=="undirected"){for(let n in a.out){t=a.out[n];do Nt(this,t),t=t.next;while(t)}for(let n in a.in){t=a.in[n];do Nt(this,t),t=t.next;while(t)}}if(this.type!=="directed")for(let n in a.undirected){t=a.undirected[n];do Nt(this,t),t=t.next;while(t)}this._nodes.delete(e),this.emit("nodeDropped",{key:e,attributes:a.attributes})}dropEdge(e){let a;if(arguments.length>1){let t=""+arguments[0],n=""+arguments[1];if(a=Ce(this,t,n,this.type),!a)throw new B(`Graph.dropEdge: could not find the "${t}" -> "${n}" edge in the graph.`)}else if(e=""+e,a=this._edges.get(e),!a)throw new B(`Graph.dropEdge: could not find the "${e}" edge in the graph.`);return Nt(this,a),this}dropDirectedEdge(e,a){if(arguments.length<2)throw new q("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new q("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");e=""+e,a=""+a;let t=Ce(this,e,a,"directed");if(!t)throw new B(`Graph.dropDirectedEdge: could not find a "${e}" -> "${a}" edge in the graph.`);return Nt(this,t),this}dropUndirectedEdge(e,a){if(arguments.length<2)throw new q("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new q("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let t=Ce(this,e,a,"undirected");if(!t)throw new B(`Graph.dropUndirectedEdge: could not find a "${e}" -> "${a}" edge in the graph.`);return Nt(this,t),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let e=this._nodes.values(),a;while(a=e.next(),a.done!==!0)a.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(e){return this._attributes[e]}getAttributes(){return this._attributes}hasAttribute(e){return this._attributes.hasOwnProperty(e)}setAttribute(e,a){return this._attributes[e]=a,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}updateAttribute(e,a){if(typeof a!=="function")throw new U("Graph.updateAttribute: updater should be a function.");let t=this._attributes[e];return this._attributes[e]=a(t),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:e}),this}removeAttribute(e){return delete this._attributes[e],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:e}),this}replaceAttributes(e){if(!be(e))throw new U("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=e,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(e){if(!be(e))throw new U("Graph.mergeAttributes: provided attributes are not a plain object.");return ge(this._attributes,e),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:e}),this}updateAttributes(e){if(typeof e!=="function")throw new U("Graph.updateAttributes: provided updater is not a function.");return this._attributes=e(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(e,a){if(typeof e!=="function")throw new U("Graph.updateEachNodeAttributes: expecting an updater function.");if(a&&!xi(a))throw new U("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._nodes.values(),n,r;while(n=t.next(),n.done!==!0)r=n.value,r.attributes=e(r.key,r.attributes);this.emit("eachNodeAttributesUpdated",{hints:a?a:null})}updateEachEdgeAttributes(e,a){if(typeof e!=="function")throw new U("Graph.updateEachEdgeAttributes: expecting an updater function.");if(a&&!xi(a))throw new U("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._edges.values(),n,r,o,i;while(n=t.next(),n.done!==!0)r=n.value,o=r.source,i=r.target,r.attributes=e(r.key,r.attributes,o.key,i.key,o.attributes,i.attributes,r.undirected);this.emit("eachEdgeAttributesUpdated",{hints:a?a:null})}forEachAdjacencyEntry(e){if(typeof e!=="function")throw new U("Graph.forEachAdjacencyEntry: expecting a callback.");Gn(!1,!1,!1,this,e)}forEachAdjacencyEntryWithOrphans(e){if(typeof e!=="function")throw new U("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Gn(!1,!1,!0,this,e)}forEachAssymetricAdjacencyEntry(e){if(typeof e!=="function")throw new U("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Gn(!1,!0,!1,this,e)}forEachAssymetricAdjacencyEntryWithOrphans(e){if(typeof e!=="function")throw new U("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Gn(!1,!0,!0,this,e)}nodes(){return Array.from(this._nodes.keys())}forEachNode(e){if(typeof e!=="function")throw new U("Graph.forEachNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)n=t.value,e(n.key,n.attributes)}findNode(e){if(typeof e!=="function")throw new U("Graph.findNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))return n.key;return}mapNodes(e){if(typeof e!=="function")throw new U("Graph.mapNode: expecting a callback.");let a=this._nodes.values(),t,n,r=Array(this.order),o=0;while(t=a.next(),t.done!==!0)n=t.value,r[o++]=e(n.key,n.attributes);return r}someNode(e){if(typeof e!=="function")throw new U("Graph.someNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))return!0;return!1}everyNode(e){if(typeof e!=="function")throw new U("Graph.everyNode: expecting a callback.");let a=this._nodes.values(),t,n;while(t=a.next(),t.done!==!0)if(n=t.value,!e(n.key,n.attributes))return!1;return!0}filterNodes(e){if(typeof e!=="function")throw new U("Graph.filterNodes: expecting a callback.");let a=this._nodes.values(),t,n,r=[];while(t=a.next(),t.done!==!0)if(n=t.value,e(n.key,n.attributes))r.push(n.key);return r}reduceNodes(e,a){if(typeof e!=="function")throw new U("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new U("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let t=a,n=this._nodes.values(),r,o;while(r=n.next(),r.done!==!0)o=r.value,t=e(t,o.key,o.attributes);return t}nodeEntries(){let e=this._nodes.values();return{[Symbol.iterator](){return this},next(){let a=e.next();if(a.done)return a;let t=a.value;return{value:{node:t.key,attributes:t.attributes},done:!1}}}}export(){let e=Array(this._nodes.size),a=0;this._nodes.forEach((n,r)=>{e[a++]=Wd(r,n)});let t=Array(this._edges.size);return a=0,this._edges.forEach((n,r)=>{t[a++]=Ud(this.type,r,n)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:e,edges:t}}import(e,a=!1){if(e instanceof ae)return e.forEachNode((s,l)=>{if(a)this.mergeNode(s,l);else this.addNode(s,l)}),e.forEachEdge((s,l,d,c,u,f,h)=>{if(a)if(h)this.mergeUndirectedEdgeWithKey(s,d,c,l);else this.mergeDirectedEdgeWithKey(s,d,c,l);else if(h)this.addUndirectedEdgeWithKey(s,d,c,l);else this.addDirectedEdgeWithKey(s,d,c,l)}),this;if(!be(e))throw new U("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(e.attributes){if(!be(e.attributes))throw new U("Graph.import: invalid attributes. Expecting a plain object.");if(a)this.mergeAttributes(e.attributes);else this.replaceAttributes(e.attributes)}let t,n,r,o,i;if(e.nodes){if(r=e.nodes,!Array.isArray(r))throw new U("Graph.import: invalid nodes. Expecting an array.");for(t=0,n=r.length;t<n;t++){o=r[t],Hd(o);let{key:s,attributes:l}=o;if(a)this.mergeNode(s,l);else this.addNode(s,l)}}if(e.edges){let s=!1;if(this.type==="undirected")s=!0;if(r=e.edges,!Array.isArray(r))throw new U("Graph.import: invalid edges. Expecting an array.");for(t=0,n=r.length;t<n;t++){i=r[t],$d(i);let{source:l,target:d,attributes:c,undirected:u=s}=i,f;if("key"in i)f=a?u?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:u?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,f.call(this,i.key,l,d,c);else f=a?u?this.mergeUndirectedEdge:this.mergeDirectedEdge:u?this.addUndirectedEdge:this.addDirectedEdge,f.call(this,l,d,c)}}return this}nullCopy(e){let a=new ae(ge({},this._options,e));return a.replaceAttributes(ge({},this.getAttributes())),a}emptyCopy(e){let a=this.nullCopy(e);return this._nodes.forEach((t,n)=>{let r=ge({},t.attributes);t=new a.NodeDataClass(n,r),a._nodes.set(n,t)}),a}copy(e){if(e=e||{},typeof e.type==="string"&&e.type!==this.type&&e.type!=="mixed")throw new q(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${e.type}" because this would mean losing information about the current graph.`);if(typeof e.multi==="boolean"&&e.multi!==this.multi&&e.multi!==!0)throw new q("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof e.allowSelfLoops==="boolean"&&e.allowSelfLoops!==this.allowSelfLoops&&e.allowSelfLoops!==!0)throw new q("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let a=this.emptyCopy(e),t=this._edges.values(),n,r;while(n=t.next(),n.done!==!0)r=n.value,Ci(a,"copy",!1,r.undirected,r.key,r.source.key,r.target.key,ge({},r.attributes));return a}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let e={};this._nodes.forEach((r,o)=>{e[o]=r.attributes});let a={},t={};this._edges.forEach((r,o)=>{let i=r.undirected?"--":"->",s="",l=r.source.key,d=r.target.key,c;if(r.undirected&&l>d)c=l,l=d,d=c;let u=`(${l})${i}(${d})`;if(!o.startsWith("geid_"))s+=`[${o}]: `;else if(this.multi){if(typeof t[u]>"u")t[u]=0;else t[u]++;s+=`${t[u]}. `}s+=u,a[s]=r.attributes});let n={};for(let r in this)if(this.hasOwnProperty(r)&&!_i.has(r)&&typeof this[r]!=="function"&&typeof r!=="symbol")n[r]=this[r];return n.attributes=this._attributes,n.nodes=e,n.edges=a,ke(n,"constructor",this.constructor),n}}if(typeof Symbol<"u")ae.prototype[Symbol.for("nodejs.util.inspect.custom")]=ae.prototype.inspect;qd.forEach((e)=>{["add","merge","update"].forEach((a)=>{let t=e.name(a),n=a==="add"?Ci:Kd;if(e.generateKey)ae.prototype[t]=function(r,o,i){return n(this,t,!0,(e.type||this.type)==="undirected",null,r,o,i,a==="update")};else ae.prototype[t]=function(r,o,i,s){return n(this,t,!1,(e.type||this.type)==="undirected",r,o,i,s,a==="update")}})});id(ae);vd(ae);Pd(ae);Bd(ae);class Oa extends ae{constructor(e){let a=ge({type:"directed"},e);if("multi"in a&&a.multi!==!1)throw new U("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="directed")throw new U('DirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class Ba extends ae{constructor(e){let a=ge({type:"undirected"},e);if("multi"in a&&a.multi!==!1)throw new U("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="undirected")throw new U('UndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class Wa extends ae{constructor(e){let a=ge({multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(a)}}class Ua extends ae{constructor(e){let a=ge({type:"directed",multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="directed")throw new U('MultiDirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}class Ha extends ae{constructor(e){let a=ge({type:"undirected",multi:!0},e);if("multi"in a&&a.multi!==!0)throw new U("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="undirected")throw new U('MultiUndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}}function Ot(e){e.from=function(a,t){let n=ge({},a.options,t),r=new e(n);return r.import(a),r}}Ot(ae);Ot(Oa);Ot(Ba);Ot(Wa);Ot(Ua);Ot(Ha);ae.Graph=ae;ae.DirectedGraph=Oa;ae.UndirectedGraph=Ba;ae.MultiGraph=Wa;ae.MultiDirectedGraph=Ua;ae.MultiUndirectedGraph=Ha;ae.InvalidArgumentsGraphError=U;ae.NotFoundGraphError=B;ae.UsageGraphError=q;function Hn(e,a){(a==null||a>e.length)&&(a=e.length);for(var t=0,n=Array(a);t<a;t++)n[t]=e[t];return n}function $n(e,a){if(e){if(typeof e=="string")return Hn(e,a);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Hn(e,a):void 0}}function Zd(e,a){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(t==null||t===(typeof Symbol<"u"&&[][Symbol.iterator])||t===[]["@@iterator"]))return e;if(t!=null){var n,r,o,i,s=[],l=!0,d=!1;try{if(o=(t=t.call(e)).next,a===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(n=o.call(t)).done)&&(s.push(n.value),s.length!==a);l=!0);}catch(c){d=!0,r=c}finally{try{if(!l&&t.return!=null&&(i=t.return(),Object(i)!==i))return}finally{if(d)throw r}}return s}}function Qd(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e,a){return Zd(e,a)||$n(e,a)||Qd()}function G(e,a){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=$n(e))||a&&e&&typeof e.length=="number"){t&&(e=t);var n=0,r=function(){};return{s:r,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(l){throw l},f:r}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o,i=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return i=l.done,l},e:function(l){s=!0,o=l},f:function(){try{if(!i&&t.return!=null){var l=t.return();if(Object(l)!==l)throw TypeError("iterator result is not an object")}}finally{if(s)throw o}}}}function Pe(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Wn(e,a,t){return e[0]=a,e[4]=typeof t==="number"?t:a,e}function Pi(e,a){var t=Math.sin(a),n=Math.cos(a);return e[0]=n,e[1]=t,e[3]=-t,e[4]=n,e}function Ii(e,a,t){return e[6]=a,e[7]=t,e}function it(e,a){var t=e[0],n=e[1],r=e[2],o=e[3],i=e[4],s=e[5],l=e[6],d=e[7],c=e[8],u=a[0],f=a[1],h=a[2],p=a[3],g=a[4],m=a[5],v=a[6],b=a[7],y=a[8];return e[0]=u*t+f*o+h*l,e[1]=u*n+f*i+h*d,e[2]=u*r+f*s+h*c,e[3]=p*t+g*o+m*l,e[4]=p*n+g*i+m*d,e[5]=p*r+g*s+m*c,e[6]=v*t+b*o+y*l,e[7]=v*n+b*i+y*d,e[8]=v*r+b*s+y*c,e}function $a(e,a){var t=Math.cos(a),n=Math.sin(a);return{x:t*e.x+n*e.y,y:-n*e.x+t*e.y}}function Ut(e,a){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,n=e[0],r=e[1],o=e[3],i=e[4],s=e[6],l=e[7],{x:d,y:c}=a;return{x:d*n+c*o+s*t,y:d*r+c*i+l*t}}function Jd(e,a){var t=e.height/e.width,n=a.height/a.width;if(t<1&&n>1||t>1&&n<1)return 1;return Math.min(Math.max(n,1/n),Math.max(1/t,t))}function ot(e,a,t,n,r){var{angle:o,ratio:i,x:s,y:l}=e,{width:d,height:c}=a,u=Pe(),f=Math.min(d,c)-2*n,h=Jd(a,t);if(!r)it(u,Wn(Pe(),2*(f/d)*h,2*(f/c)*h)),it(u,Pi(Pe(),-o)),it(u,Wn(Pe(),1/i)),it(u,Ii(Pe(),-s,-l));else it(u,Ii(Pe(),s,l)),it(u,Wn(Pe(),i)),it(u,Pi(Pe(),o)),it(u,Wn(Pe(),d/f/2/h,c/f/2/h));return u}function Fi(e,a,t){var n=Ut(e,{x:Math.cos(a.angle),y:Math.sin(a.angle)},0),{x:r,y:o}=n;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(o,2))/t.width}function Va(e,a,t,n,r){var o=Math.floor(a/r*n),i=Math.floor(e.drawingBufferHeight/r-t/r*n);return[o,i]}var un={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},zi=new Int8Array(4),Un=new Int32Array(zi.buffer,0,1),Ni=new Float32Array(zi.buffer,0,1),eu=/^\s*rgba?\s*\(/,tu=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Vn(e){var a=0,t=0,n=0,r=1,o=e.toLowerCase();if(o==="transparent")return{r:0,g:0,b:0,a:0};if(o in un)return Vn(un[o]);if(e[0]==="#"){if(e.length===4||e.length===5){if(a=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(3),16),e.length===5)r=parseInt(e.charAt(4)+e.charAt(4),16)/255}else a=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),n=parseInt(e.charAt(5)+e.charAt(6),16);if(e.length===9)r=parseInt(e.charAt(7)+e.charAt(8),16)/255}else if(eu.test(e)){var i=e.match(tu);if(i){if(a=+i[1],t=+i[2],n=+i[3],i[4])r=+i[4]}}return{r:a,g:t,b:n,a:r}}function Mi(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=Vn(e),{r:n,g:r,b:o,a:i}=t;if(a)return[n/255*i,r/255*i,o/255*i,i];return[n/255,r/255,o/255,i]}var Wt={};for(Bt in un)Wt[Bt]=Ie(un[Bt]),Wt[un[Bt]]=Wt[Bt];var Bt;function nu(e,a,t,n,r){if(Un[0]=n<<24|t<<16|a<<8|e,r)Un[0]=Un[0]&4278190079;return Ni[0]}function Ie(e){if(e=e.toLowerCase(),typeof Wt[e]<"u")return Wt[e];var a=Vn(e),{r:t,g:n,b:r,a:o}=a;o=o*255|0;var i=nu(t,n,r,o,!0);return Wt[e]=i,i}function st(e,a){Ni[0]=Ie(e);var t=Un[0];if(a)t=t|16777216;var n=t&255,r=t>>8&255,o=t>>16&255,i=t>>24&255;return[n,r,o,i]}function Ht(e){var a=e>>>8&255,t=e>>>16&255,n=e>>>24&255,r=e&255;return(r<<24|n<<16|t<<8|a)>>>0}function ja(e,a,t,n){return(t<<24|a<<16|e<<8|n)>>>0}function Gi(e,a,t,n,r,o){var i=Va(e,t,n,r,o),s=J(i,2),l=s[0],d=s[1],c=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,a),e.readPixels(l,d,1,1,e.RGBA,e.UNSIGNED_BYTE,c);var u=J(c,4),f=u[0],h=u[1],p=u[2],g=u[3];return[f,h,p,g]}function Oi(e){var a=Vn(e),{r:t,g:n,b:r,a:o}=a,i=(t/255).toFixed(6),s=(n/255).toFixed(6),l=(r/255).toFixed(6),d=o.toFixed(6);return"vec4(".concat(i,", ").concat(s,", ").concat(l,", ").concat(d,")")}function Ui(e,a){if(typeof e!="object"&&typeof e!="function"||!e)return e;for(var t,n,r=Ui.call,o=typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!=null,i=o?1:2;i--;)if((o||typeof(t=a==="string"==!i?e.valueOf:e.toString)=="function")&&(typeof(n=o?r.call(t,e,a||"default"):r.call(t,e))!="object"&&typeof n!="function"||!n))return n;throw TypeError(o?"@@toPrimitive must return a primitive value.":"Cannot convert object to primitive value")}function Hi(e){var a=Ui(e,"string");return typeof a=="symbol"?a:a+""}function L(e,a,t){return(a=Hi(a))in e?Object.defineProperty(e,a,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[a]=t,e}function Bi(e,a){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);a&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,n)}return t}function O(e){for(var a=1;a<arguments.length;a++){var t=arguments[a]!=null?arguments[a]:{};a%2?Bi(Object(t),!0).forEach(function(n){L(e,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Bi(Object(t)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))})}return e}function au(e){var a=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(a==null||a===(typeof Symbol<"u"&&[][Symbol.iterator])||a===[]["@@iterator"]))return e;if(a!=null){for(var t,n=[],r=a.call(e);!(t=r.next()).done;)n.push(t.value);return n}}function ru(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function j(e){var a=au(e);return a===e?Hn(e):a||$n(e)||ru()}function K(e,a){if(!(e instanceof a))throw TypeError("Cannot call a class as a function")}function Wi(e,a){for(var t=0;t<a.length;t++){var n=a[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Hi(n.key),n)}}function Z(e,a,t){return a&&Wi(e.prototype,a),t&&Wi(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function xt(e){return xt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},xt(e)}function $i(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(a){}return($i=function(){return!!e})()}function iu(e){if(e===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function ou(e,a){if(a&&(typeof a=="object"||typeof a=="function"))return a;if(a!==void 0)throw TypeError("Derived constructors may only return object or undefined");return iu(e)}function ie(e,a,t){return a=xt(a),ou(e,$i()?Reflect.construct(a,t||[],xt(e).constructor):a.apply(e,t))}function qa(e,a){return qa=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,n){return t.__proto__=n,t},qa(e,a)}function oe(e,a){if(typeof a!="function"&&a!==null)throw TypeError("Super expression must either be null or a function");e.prototype=Object.create(a&&a.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),a&&qa(e,a)}function Q(e){return Q=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Q(e)}function $e(e){return Q(e)==="object"&&e!==null&&"attribute"in e}function Xa(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Ya(e){var a,t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,r=(a=e===null||e===void 0?void 0:e.color)!==null&&a!==void 0?a:{attribute:"color"};if(!$e(r)){var o=r,i=`
vec4 layer_fill() {
  return `.concat(Oi(o),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:i}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:n,normalized:!0,source:s}],glsl:l}}function Vi(e,a){if(typeof e==="string"){var t=Mi(e).map(function(d){return d.toFixed(6)}),n=J(t,4),r=n[0],o=n[1],i=n[2],s=n[3];return{glsl:"vec4(".concat(r,", ").concat(o,", ").concat(i,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(a),attributes:[{name:"a_".concat(a),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function lt(e){var a=e===null||e===void 0?void 0:e.color;if(a===void 0){var t=`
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
`;return{name:"loop",segments:n,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(i){return i+4}}}}function ji(e){return Q(e)==="object"&&"glsl"in e&&!("attributes"in e)}function qi(e){return Q(e)==="object"&&"glsl"in e&&!("attributes"in e)}var fn={shapes:[Xa()],variables:{},layers:[Ya()],label:{},backdrop:{},labelAttachments:{}},$t={paths:[cn(),hn()],extremities:[],variables:{},layers:[lt()],defaultHead:"none",defaultTail:"none",label:{}},jn=["nodes","topNodes"],qn=["edges","topEdges"],Xn=[].concat(qn,jn),Xi={nodes:fn,edges:$t,depthLayers:j(Xn)};var su=function(a){return a},lu=function(a){return a*a},du=function(a){return a*(2-a)},uu=function(a){if((a*=2)<1)return 0.5*a*a;return-0.5*(--a*(a-2)-1)},cu=function(a){return a*a*a},hu=function(a){return--a*a*a+1},fu=function(a){if((a*=2)<1)return 0.5*a*a*a;return 0.5*((a-=2)*a*a+2)},gu=function(a){return a===0?0:Math.pow(2,10*(a-1))},pu=function(a){return a===1?1:1-Math.pow(2,-10*a)},vu=function(a){if(a===0)return 0;if(a===1)return 1;if(a<0.5)return Math.pow(2,10*(2*a-1))/2;return(2-Math.pow(2,-10*(2*a-1)))/2},Ka={linear:su,quadraticIn:lu,quadraticOut:du,quadraticInOut:uu,cubicIn:cu,cubicOut:hu,cubicInOut:fu,exponentialIn:gu,exponentialOut:pu,exponentialInOut:vu};function Yn(e){if(!e)return Ka.linear;if(typeof e==="function")return e;return Ka[e]}function Ja(e){return Q(e)==="object"&&e!==null&&"attribute"in e}function Ji(e){return typeof e==="function"}function er(e){return Q(e)==="object"&&e!==null&&"when"in e&&typeof e.when==="function"&&"then"in e}function tr(e){return Q(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function nr(e){return Q(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var mu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},bu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},yu={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function ar(e){return O(O({},mu),e)}function rr(e){return O(O({},bu),e)}function ir(e){return O(O({},yu),e)}var xu={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},_u={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Tt={nodes:O(O({},xu),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:O(O({},_u),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function or(e){return e}function eo(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function to(e){return"dict"in e}function sr(e){if(typeof e==="string")return function(t){return t[e]===!0};if(Array.isArray(e))return function(t){return e.every(function(n){return t[n]===!0})};if(Q(e)==="object"&&e!==null){var a=Object.entries(e);return function(t){return a.every(function(n){var r=J(n,2),o=r[0],i=r[1];return t[o]===i})}}return function(){return!1}}function no(e){if(typeof e==="string")return function(t){return!!t[e]};if(Array.isArray(e))return function(t){return e.every(function(n){return!!t[n]})};if(Q(e)==="object"&&e!==null){var a=Object.entries(e);return function(t){return a.every(function(n){var r=J(n,2),o=r[0],i=r[1];return t[o]===i})}}return function(){return!1}}function lr(e,a){return sr(e)(a)}function Tu(e){var a,t,{attribute:n,defaultValue:r,minValue:o,maxValue:i}=e,s=e.min!==void 0||e.max!==void 0,l=Yn(e.easing),d=e.min,c=(a=e.min)!==null&&a!==void 0?a:0,u=(t=e.max)!==null&&t!==void 0?t:1;return function(f,h,p,g,m){var v=f[n];if(v===void 0)return r!==null&&r!==void 0?r:m;var b=Number(v);if(isNaN(b))return r!==null&&r!==void 0?r:m;if(!s)return b;var y=o!==null&&o!==void 0?o:b,x=i!==null&&i!==void 0?i:b;if(x===y)return d!==null&&d!==void 0?d:b;var _=Math.max(0,Math.min(1,(b-y)/(x-y)));return c+l(_)*(u-c)}}function Su(e){if(to(e)){var{attribute:a,dict:t,defaultValue:n}=e;return function(s,l,d,c,u){var f,h=s[a];if(h===void 0)return n!==null&&n!==void 0?n:u;var p=String(h);return(f=(p in t)?t[p]:n)!==null&&f!==void 0?f:u}}if(eo(e))return Tu(e);var r=e,{attribute:o,defaultValue:i}=r;return function(s,l,d,c,u){var f,h=s[o];return(f=h===void 0?i:h)!==null&&f!==void 0?f:u}}function _t(e){if(e===null||e===void 0)return function(u,f,h,p,g){return g};if(Q(e)!=="object"&&typeof e!=="function")return function(){return e};if(er(e)){var a=e.when,t=_t(e.then),n=_t(e.else);return function(u,f,h,p,g){return(a(u,f,h,p)?t:n)(u,f,h,p,g)}}if(tr(e)){var r=sr(e.whenState),o=_t(e.then),i=_t(e.else);return function(u,f,h,p,g){return(r(f)?o:i)(u,f,h,p,g)}}if(nr(e)){var s=no(e.whenData),l=_t(e.then),d=_t(e.else);return function(u,f,h,p,g){return(s(u)?l:d)(u,f,h,p,g)}}if(Ji(e)){var c=e;return function(u,f,h,p,g){var m;return(m=c(u,f,h,p))!==null&&m!==void 0?m:g}}if(Ja(e))return Su(e);return function(){return e}}function Ge(e){if(e===null||e===void 0)return"static";if(er(e))return"graph-state";if(tr(e)){var a=Ge(e.then),t=e.else!==void 0?Ge(e.else):"static";return Fe("item-state",Fe(a,t))}if(nr(e)){var n=Ge(e.then),r=e.else!==void 0?Ge(e.else):"static";return Fe(n,r)}if(Ji(e))return"graph-state";if(Ja(e))return"static";return"static"}function Fe(e,a){if(e==="graph-state"||a==="graph-state")return"graph-state";if(e==="item-state"||a==="item-state")return"item-state";return"static"}function gn(e){var a=!e?[]:Array.isArray(e)?e:[e],t="static",n=null,r=null,o=!0,i=function(He){return!!He&&Q(He)==="object"&&(("x"in He)||("y"in He))},s=G(a),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("cases"in d&&Object.values(d.cases).some(i))o=!1;if("then"in d&&(i(d.then)||i(d.else)))o=!1;if("matchData"in d&&"cases"in d){var c=d.cases;for(var u=0,f=Object.values(c);u<f.length;u++){var h=f[u];for(var p=0,g=Object.values(h);p<g.length;p++){var m=g[p];t=Fe(t,Ge(m))}}}else if("matchState"in d&&"cases"in d){t=Fe(t,"item-state");var v=d.cases;for(var b=0,y=Object.values(v);b<y.length;b++){var x=y[b];for(var _=0,S=Object.values(x);_<S.length;_++){var D=S[_];t=Fe(t,Ge(D))}}}else if("when"in d&&"then"in d)t="graph-state";else if("whenState"in d){t=Fe(t,"item-state");var R=d.then;if(R&&Q(R)==="object")for(var E=0,C=Object.values(R);E<C.length;E++){var T=C[E];t=Fe(t,Ge(T))}var w=d.else;if(w&&Q(w)==="object")for(var P=0,A=Object.values(w);P<A.length;P++){var k=A[P];t=Fe(t,Ge(k))}}else if("whenData"in d){var I=d.then;if(I&&Q(I)==="object")for(var F=0,z=Object.values(I);F<z.length;F++){var N=z[F];t=Fe(t,Ge(N))}var M=d.else;if(M&&Q(M)==="object")for(var H=0,W=Object.values(M);H<W.length;H++){var X=W[H];t=Fe(t,Ge(X))}}else for(var V=0,Y=Object.entries(d);V<Y.length;V++){var ve=J(Y[V],2),ce=ve[0],Ee=ve[1];if(dr.has(ce))continue;if(t=Fe(t,Ge(Ee)),(ce==="x"||ce==="y")&&Ja(Ee)){var Ue=Ee.attribute,at=ce==="x"?n:r;if(eo(Ee)||to(Ee)||at&&at!==Ue)o=!1;if(ce==="x"&&!n)n=Ue;if(ce==="y"&&!r)r=Ue}else if(ce==="x"||ce==="y")o=!1}}}catch(rt){s.e(rt)}finally{s.f()}return{dependency:t,xAttribute:n,yAttribute:r,positionsFromAttributes:o&&!!n&&!!r}}var Ve={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Qn=12,Kn={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:0.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelSize:Qn,labelVisibility:"auto",labelDepth:"edges"},dr=new Set(["when","whenState","whenData","then","else"]),Yi=Object.keys(Ve),Eu=Object.values(Ve),Ki=Object.keys(Kn),wu=Object.values(Kn),Zi=Symbol("not constant");function Zn(e,a){var t=[],n=[],r=[];for(var o in e){if(dr.has(o))continue;var i=e[o];t.push(o),n.push(_t(i));var s=i!==null&&i!==void 0&&Q(i)!=="object"&&typeof i!=="function";r.push(s?i:Zi)}var l="depth"in e&&!("labelDepth"in e),d=t.length;return function(c,u,f,h,p){for(var g=0;g<d;g++){var m,v=t[g],b=r[g];c[v]=b!==Zi?b:n[g](u,f,h,p,(m=c[v])!==null&&m!==void 0?m:a[v])}if(l)c.labelDepth=c.depth}}function Qi(e,a){var t=new Map;for(var n in e)t.set(n,Zn(e[n],a));return t}function Za(e,a,t){var n=Zn(e.then,a),r=e.else?Zn(e.else,a):null;return function(o,i,s,l,d){if(t(i,s,l,d))n(o,i,s,l,d);else r===null||r===void 0||r(o,i,s,l,d)}}function Ru(e,a){if("matchData"in e&&"cases"in e){var t=e.matchData,n=Qi(e.cases,a);return function(d,c,u,f,h){var p,g;return(p=n.get(String((g=c[t])!==null&&g!==void 0?g:"")))===null||p===void 0?void 0:p(d,c,u,f,h)}}if("matchState"in e&&"cases"in e){var r=e.matchState,o=Qi(e.cases,a);return function(d,c,u,f,h){var p,g;return(p=o.get(String((g=u[r])!==null&&g!==void 0?g:"")))===null||p===void 0?void 0:p(d,c,u,f,h)}}if("when"in e&&"then"in e){var i=e.when;return Za(e,a,i)}if("whenState"in e&&"then"in e){var s=sr(e.whenState);return Za(e,a,function(d,c){return s(c)})}if("whenData"in e&&"then"in e){var l=no(e.whenData);return Za(e,a,function(d){return l(d)})}return Zn(e,a)}function ao(e,a){var t=(Array.isArray(e)?e:[e]).map(function(r){return Ru(r,a)}),n=t.length;return function(r,o,i,s,l){for(var d=0;d<n;d++)t[d](r,o,i,s,l)}}function ro(e){var a=e?ao(e,Ve):null;return function(t,n,r,o,i){var s;if(i){s=i;for(var l=0,d=Yi.length;l<d;l++)s[Yi[l]]=Eu[l]}else s=O({},Ve);if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!a){var c,u,f,h,p;return s.x=(c=t.x)!==null&&c!==void 0?c:0,s.y=(u=t.y)!==null&&u!==void 0?u:0,s.size=(f=t.size)!==null&&f!==void 0?f:10,s.color=(h=t.color)!==null&&h!==void 0?h:"#666",s.label=(p=t.label)!==null&&p!==void 0?p:"",s}return a(s,t,n,r,o),s}}function io(e){var a=e?ao(e,Kn):null;return function(t,n,r,o,i){var s;if(i){s=i;for(var l=0,d=Ki.length;l<d;l++)s[Ki[l]]=wu[l]}else s=O({},Kn);if(!a){var c,u,f;return s.size=(c=t.size)!==null&&c!==void 0?c:1,s.color=(u=t.color)!==null&&u!==void 0?u:"#ccc",s.label=(f=t.label)!==null&&f!==void 0?f:"",s}if(a(s,t,n,r,o),typeof s.labelPosition==="number")s.labelPosition=void 0;return s}}function Au(e,a,t){var n,r;if(e===void 0||e===null)return t;if(typeof e==="function")return(n=e(a))!==null&&n!==void 0?n:t;if(Q(e)==="object"&&"when"in e){var o,i=e,s=i.when(a),l=s?i.then:i.else;if(l===void 0)return t;if(typeof l==="function")return(o=l(a))!==null&&o!==void 0?o:t;return l!==null&&l!==void 0?l:t}if(Q(e)==="object"&&"whenState"in e){var d,c=e,u=lr(c.whenState,a),f=u?c.then:c.else;if(f===void 0)return t;if(typeof f==="function")return(d=f(a))!==null&&d!==void 0?d:t;return f!==null&&f!==void 0?f:t}return(r=e)!==null&&r!==void 0?r:t}function oo(e,a){var t={};if(!e)return t;var n=Array.isArray(e)?e:[e],r=G(n),o;try{for(r.s();!(o=r.n()).done;){var i=o.value;if("when"in i){var s=i.when(a)?i.then:i.else;if(s)Qa(t,s,a)}else if("whenState"in i){var l=lr(i.whenState,a)?i.then:i.else;if(l)Qa(t,l,a)}else Qa(t,i,a)}}catch(d){r.e(d)}finally{r.f()}return t}function Qa(e,a,t){for(var n=0,r=Object.entries(a);n<r.length;n++){var o=J(r[n],2),i=o[0],s=o[1];if(dr.has(i))continue;e[i]=Au(s,t)}}var pn=function(e){function a(){var t;return K(this,a),t=ie(this,a),t.rawEmitter=t,t}return oe(a,e),Z(a)}(Le);var ur=Xi;function cr(e,a){var t=a.size;if(t===0)return;var n=e.length;e.length+=t;var r=0;a.forEach(function(o){e[n+r]=o,r++})}function so(e){e=e||{};for(var a=0,t=arguments.length<=1?0:arguments.length-1;a<t;a++){var n=a+1<1||arguments.length<=a+1?void 0:arguments[a+1];if(!n)continue;Object.assign(e,n)}return e}function Vt(e,a){for(var t in a){if(!Object.prototype.hasOwnProperty.call(a,t))continue;if(a[t]!==e[t])return!0}return!1}function lo(e,a){var t=e,n=a;for(var r in t){if(!Object.prototype.hasOwnProperty.call(t,r))continue;if(t[r]!==n[r])return!1}for(var o in n){if(!Object.prototype.hasOwnProperty.call(n,o))continue;if(n[o]!==t[o])return!1}return!0}function St(e,a,t){if(t)e.add(a);else if(e.size>0)e.delete(a)}var co=ka(Jn());var ho={easing:"quadraticInOut",duration:150};function dt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function hr(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function ea(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function fr(e,a,t){var n=e[a];if(!n)return;for(var r=0;r<n.length;r++){var o=n[r];if(t<o.offset||t>=o.offset+o.count)continue;if(o.count===1)n.splice(r,1);else if(t===o.offset)o.offset++,o.count--;else if(t===o.offset+o.count-1)o.count--;else{var i=t+1,s=o.offset+o.count-i;o.count=t-o.offset,n.splice(r+1,0,{offset:i,count:s})}return}}function gr(e,a,t){if(!e[a]){e[a]=[{offset:t,count:1}];return}var n=e[a],r=n.length;for(var o=0;o<n.length;o++)if(t<n[o].offset){r=o;break}var i=r>0?n[r-1]:null,s=r<n.length?n[r]:null,l=i&&i.offset+i.count===t,d=s&&t+1===s.offset;if(l&&d)i.count+=1+s.count,n.splice(r,1);else if(l)i.count++;else if(d)s.offset--,s.count++;else n.splice(r,0,{offset:t,count:1})}function fo(e){if(!co.default(e))throw Error("Sigma: invalid graph instance.")}function ta(e){var a=J(e.x,2),t=a[0],n=a[1],r=J(e.y,2),o=r[0],i=r[1],s=Math.max(n-t,i-o),l=(n+t)/2,d=(i+o)/2;if(s===0||Math.abs(s)===1/0||isNaN(s))s=1;if(isNaN(l))l=0;if(isNaN(d))d=0;var c=function(f){return{x:0.5+(f.x-l)/s,y:0.5+(f.y-d)/s}};return c.applyTo=function(u){u.x=0.5+(u.x-l)/s,u.y=0.5+(u.y-d)/s},c.inverse=function(u){return{x:l+s*(u.x-0.5),y:d+s*(u.y-0.5)}},c.ratio=s,c}var na={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,minNodeSize:0,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(a){return[a]},getNodeDragPosition:null,setNodeDragPosition:null,dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use ⌘ + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function aa(e){if(typeof e.labelDensity!=="number"||e.labelDensity<0)throw Error("Settings: invalid `labelDensity`. Expecting a positive number.");var{minCameraRatio:a,maxCameraRatio:t}=e;if(typeof a==="number"&&typeof t==="number"&&t<a)throw Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.");if(e.setNodeDragPosition&&e.dragPositionToAttributes)throw Error("Settings: `setNodeDragPosition` and `dragPositionToAttributes` cannot be used together. Apply the transform inside `setNodeDragPosition` instead.")}function go(e){return so({},na,e)}var Du=new Set(["italic","oblique"]),Lu=new Set(["bold","bolder","lighter"]);function ra(e){var a="normal",t="normal",n=e.trim(),r=n.split(/\s+/),o=0;for(var i=0;i<r.length;i++){var s=r[i].toLowerCase();if(Du.has(s))t=s,o=i+1;else if(Lu.has(s)||/^\d{3}$/.test(s))a=s,o=i+1;else if(s==="normal")o=i+1;else break}var l=r.slice(o).join(" ");return{family:l||n,weight:a,style:t}}function jt(e,a,t){var n=document.createElement(e);if(a)for(var r in a)n.style[r]=a[r];if(t)for(var o in t)n.setAttribute(o,t[o]);return n}function vn(){if(typeof window.devicePixelRatio<"u")return window.devicePixelRatio;return 1}function ku(e){var a=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!a&&!t)throw Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function pr(e){var a=0;return e.forEach(function(t){return a+=ku(t)}),a}function wo(e,a,t){var n=e==="VERTEX"?a.VERTEX_SHADER:a.FRAGMENT_SHADER,r=a.createShader(n);if(r===null)throw Error("loadShader: error while creating the shader");a.shaderSource(r,t),a.compileShader(r);var o=a.getShaderParameter(r,a.COMPILE_STATUS);if(!o){var i=a.getShaderInfoLog(r);throw a.deleteShader(r),Error(`loadShader: error while compiling the shader:
`.concat(i,`
`).concat(t))}return r}function mr(e,a){return wo("VERTEX",e,a)}function br(e,a){return wo("FRAGMENT",e,a)}function yr(e,a){var t=e.createProgram();if(t===null)throw Error("loadProgram: error while creating the program.");var n,r;for(n=0,r=a.length;n<r;n++)e.attachShader(t,a[n]);e.linkProgram(t);var o=e.getProgramParameter(t,e.LINK_STATUS);if(!o){var i=e.getProgramInfoLog(t);throw e.deleteProgram(t),Error("loadProgram: error while linking the program: ".concat(i))}return t}function po(e){var{gl:a,buffer:t,program:n,vertexShader:r,fragmentShader:o}=e;a.deleteShader(r),a.deleteShader(o),a.deleteProgram(n),a.deleteBuffer(t)}function he(e){return e%1===0?e.toFixed(1):e.toString()}var da=new Map,Ro=new Map,Cu=0;function Ao(e,a){var t,n=(t=e.variables)===null||t===void 0||(t=t[a.source||a.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,r=typeof n==="number"?n:typeof a.defaultValue==="number"?a.defaultValue:0;return he(r)}function ua(e,a,t){var n,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(i){return"v_".concat(i.name.replace(/^a_/,""))},o=[a,t].concat(j(e.uniforms.filter(function(i){return i.type==="float"}).map(function(i){var s;return he((s=i.value)!==null&&s!==void 0?s:0)})),j(((n=e.attributes)!==null&&n!==void 0?n:[]).map(r)));return"sdf_".concat(e.name,"(").concat(o.join(", "),")")}function Pu(e){var a,t=e.name,n=e.uniforms.filter(function(i){return i.type==="float"&&i.value!==void 0&&i.value!==0}).map(function(i){return"".concat(i.name.replace("u_",""),"=").concat(i.value)}).sort(),r=((a=e.attributes)!==null&&a!==void 0?a:[]).map(function(i){var s;return"".concat(i.name,"@").concat((s=i.source)!==null&&s!==void 0?s:"","=").concat(Ao(e,i))}),o=[].concat(j(n),j(r));if(o.length>0)t+="#"+o.join("#");return t}function Iu(e){var a=Pu(e);if(!da.has(a)){var t={},n=G(e.uniforms),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(o.type==="float"&&o.value!==void 0)t[o.name]=o.value}}catch(i){n.e(i)}finally{n.f()}da.set(a,{shape:e,uniformValues:t,slug:a}),Ro.set(a,Cu++)}return a}function _n(e){var a;return(a=Ro.get(e))!==null&&a!==void 0?a:-1}function Do(e){var a=[],t=new Set,n=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,o=G(e),i;try{for(o.s();!(i=o.n()).done;){var s=i.value;if(n.has(s.name))continue;n.add(s.name);var l=s.glsl;if(r.test(l))if(t.has("rotate2D"))l=l.replace(r,"");else t.add("rotate2D");a.push(l)}}catch(d){o.e(d)}finally{o.f()}return a.join(`
`)}function Fu(){return Do(Array.from(da.values()).map(function(e){return e.shape}))}function zu(e){var a=Array.from(da.entries());if(a.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=a.map(function(n,r){var o=J(n,2),i=o[0],s=o[1].shape,l=ua(s,"uv","size",function(d){var c=d.name.replace(/^a_/,"");return e!==null&&e!==void 0&&e.has(c)?"g_".concat(c):Ao(s,d)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(i)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function xr(e){return Do(e)}function Tn(e){return j(new Map(e.flatMap(function(a){return a.uniforms}).map(function(a){return[a.name,a]})).values())}function Nu(e,a){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(u){return ua(u,"uv","size")},n=function(u){var f,h;return(f=u.inradiusFactorGLSL)!==null&&f!==void 0?f:he((h=u.inradiusFactor)!==null&&h!==void 0?h:1)};if(e.length===1){var r=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(r),`;
  context.inradiusFactor = `).concat(n(r),`;
}
`)}var o=e.map(function(c,u){return"    case ".concat(u,": // ").concat(c.name,`
      context.sdf = `).concat(t(c),`;
      context.inradiusFactor = `).concat(n(c),`;
      break;`)}).join(`
`),i=e[0],s="",l="shapeId";if(a&&a.length>1){var d=a.map(function(c,u){return"    case ".concat(c,": return ").concat(u,"; // ").concat(e[u].name)}).join(`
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
`).concat(o,`
    default:
      context.sdf = `).concat(t(i),`;
      context.inradiusFactor = `).concat(n(i),`;
  }
}
`)}var Xt={right:0,left:1,above:2,below:3,over:4},Yt=5,_r=3,Lo=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Mu=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,ko=`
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
`,Co=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Tr=2,Qe=`
uniform float u_minNodeSize;
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Tr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 data = texelFetch(nodeDataTexture, coord, 0);
  data.z = max(data.z, u_minNodeSize);
  return data;
}
`),wt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Tr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Uu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Tr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),Kt=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Hu(e,a){var t=function(i){return ua(i,"uv","size")};if(e.length===1)return{code:vo(t(e[0])),multiShape:!1};var n=e.map(function(o,i){return"    case ".concat(a?a[i]:i,": return ").concat(t(o),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(vo("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function vo(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function $u(e,a){for(;!{}.hasOwnProperty.call(e,a)&&(e=xt(e))!==null;);return e}function vr(){return vr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,a,t){var n=$u(e,a);if(n){var r=Object.getOwnPropertyDescriptor(n,a);return r.get?r.get.call(arguments.length<3?e:t):r.value}},vr.apply(null,arguments)}function pe(e,a,t,n){var r=vr(xt(1&n?e.prototype:e),a,t);return 2&n&&typeof r=="function"?function(o){return r.apply(t,o)}:r}var Vu=1024,ju=1.5,Po=-1,ca=function(){function e(a,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Vu;K(this,e),L(this,"texture",null),L(this,"dirty",!1),L(this,"dirtyRangeStart",1/0),L(this,"dirtyRangeEnd",-1),L(this,"indexMap",new Map),L(this,"keys",[]),L(this,"freeIndices",[]),L(this,"nextIndex",0),this.gl=a,this.maxTextureSize=a.getParameter(a.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(n);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return Z(e,[{key:"computeTextureDimensions",value:function(t){var n=t*this.TEXELS_PER_ITEM,r=Math.min(n,this.maxTextureSize),o=Math.ceil(n/r);return{width:r,height:o}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(t<=this.capacity)return;var n=this.roundUpToPowerOfTwo(Math.ceil(t*ju)),r=this.gl,o=this.computeTextureDimensions(n),i=new Float32Array(o.width*o.height*4);if(i.set(this.data),this.texture)r.deleteTexture(this.texture);this.data=i,this.capacity=n,this.textureWidth=o.width,this.textureHeight=o.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}},{key:"allocate",value:function(t){var n=this.indexMap.get(t);if(n!==void 0)return n;var r;if(this.freeIndices.length>0)r=this.freeIndices.pop();else if(r=this.nextIndex++,r>=this.capacity)this.resize(r+1);return this.indexMap.set(t,r),this.keys[r]=t,r}},{key:"free",value:function(t){var n=this.indexMap.get(t);if(n===void 0)return;this.indexMap.delete(t),this.keys[n]=void 0,this.freeIndices.push(n);var r=n*this.TEXELS_PER_ITEM*4;for(var o=0;o<this.TEXELS_PER_ITEM*4;o++)this.data[r+o]=0;this.markDirty(n)}},{key:"getKeyAt",value:function(t){return this.keys[t]}},{key:"getIndex",value:function(t){var n;return(n=this.indexMap.get(t))!==null&&n!==void 0?n:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!this.dirty||!this.texture)return;var t=this.gl,n=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,o=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<o){var i=Math.floor(r/n),s=Math.floor((o-1)/n);for(var l=i;l<=s;l++){var d=l*n,c=Math.min(d+n,this.capacity*this.TEXELS_PER_ITEM),u=Math.max(r,d),f=Math.min(o,c);if(u<f){var h=u-d,p=f-u,g=this.data.subarray(u*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,h,l,p,1,t.RGBA,t.FLOAT,g)}}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"bind",value:function(t){var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.keys=[],this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){if(this.texture)this.gl.deleteTexture(this.texture),this.texture=null;this.indexMap.clear(),this.keys=[],this.freeIndices=[]}}])}();function ze(e){var a={},t={},n=0,r=G(e),o;try{for(r.s();!(o=r.n()).done;){var i=o.value,s=G(i.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(!(c in a))a[c]=n,t[c]=d,n+=d.size}}catch(u){s.e(u)}finally{s.f()}}}catch(u){r.e(u)}finally{r.f()}return{floatsPerItem:n,texelsPerItem:Math.max(1,Math.ceil(n/4)),offsets:a,specs:t}}var ha=function(e){function a(t,n,r){var o;return K(this,a),o=ie(this,a,[t,n.texelsPerItem,r]),o.floatsPerItem=n.floatsPerItem,o}return oe(a,e),Z(a,[{key:"updateAllAttributes",value:function(n,r){var o=this.indexMap.get(n);if(o===void 0)o=this.allocate(n);var i=o*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem);for(var l=0;l<s;l++)this.data[i+l]=r[l];this.markDirty(o)}},{key:"updateAllAttributesAtRow",value:function(n,r){if(n>=this.capacity)this.resize(n+1);var o=n*this.TEXELS_PER_ITEM*4,i=Math.min(r.length,this.floatsPerItem);for(var s=0;s<i;s++)this.data[o+s]=r[s];this.markDirty(n)}}])}(ca);function fa(e,a,t){var n=[],r=new Set;for(var o=0;o<e.length;o++){var i=e[o],s=G(i.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(r.has(c))continue;r.add(c);var u=a.offsets[c];if(u===void 0)continue;var f=t===null||t===void 0?void 0:t.get(o);n.push({sourceKey:d.source||c,packedOffset:u,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue==="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue==="string"?d.defaultValue:"",sourceIndex:o,hasLifecycleHook:!!(f!==null&&f!==void 0&&f.getAttributeData)})}}catch(h){s.e(h)}finally{s.f()}}return n}function ga(e,a,t,n,r,o){t.fill(0);for(var i=0,s=e.length;i<s;i++){var l=e[i],d=l.packedOffset,c=void 0;if(l.hasLifecycleHook){var u=r.get(l.sourceIndex-o);if(c=u.getAttributeData(a,l.sourceKey),c===null)c=a[l.sourceKey]}else c=a[l.sourceKey];if(l.isColor){var f=typeof c==="string"?c:l.defaultColor||n,h=st(f),p=J(h,4),g=p[0],m=p[1],v=p[2],b=p[3];t[d]=g/255,t[d+1]=m/255,t[d+2]=v/255,t[d+3]=b/255}else if(l.size===1)t[d]=typeof c==="number"?c:typeof c==="boolean"?c?1:0:l.defaultNum;else{var y=Array.isArray(c)?c:null;if(y)for(var x=0;x<l.size;x++){var _;t[d+x]=(_=y[x])!==null&&_!==void 0?_:0}}}}var ia=["r","g","b","a"];function qt(e,a){var{offsets:t,specs:n,texelsPerItem:r,floatsPerItem:o}=e,i=Object.keys(t);if(i.length===0||o===0)return{fetchCode:"",varyingAssignments:""};var{varPrefix:s,baseTexelExpr:l,textureWidthUniform:d,textureSamplerUniform:c,outputPrefix:u}=a,f=u===void 0?"v_":u,h=[];h.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),h.push("");for(var p=0;p<r;p++)h.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(d,");")),h.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(c,", ").concat(s,"Coord").concat(p,", 0);"));h.push("");var g=[],m=function(){var x=b[v],_=n[x],S=t[x],D=Math.floor(S/4),R=S%4,E="".concat(s,"Texel").concat(D),C="".concat(s,"Texel").concat(D+1),T="".concat(s,"Fetched_").concat(x);if(_.size===1)h.push("  float ".concat(T," = ").concat(E,".").concat(ia[R],";"));else if(_.size===4&&R===0)h.push("  vec4 ".concat(T," = ").concat(E,";"));else{var w=R+_.size;if(w<=4){var P="vec".concat(_.size),A=ia.slice(R,w).join("");h.push("  ".concat(P," ").concat(T," = ").concat(E,".").concat(A,";"))}else{var k=_.size===4?"vec4":"vec".concat(_.size),I=ia.slice(R).map(function(N){return"".concat(E,".").concat(N)}),F=ia.slice(0,w-4).map(function(N){return"".concat(C,".").concat(N)}),z=[].concat(j(I),j(F)).join(", ");h.push("  ".concat(k," ").concat(T," = ").concat(k,"(").concat(z,");"))}}g.push("  ".concat(f).concat(x," = ").concat(T,";"))};for(var v=0,b=i;v<b.length;v++)m();return{fetchCode:h.join(`
`),varyingAssignments:g.join(`
`)}}function Sr(e,a,t){if(!a||t.type==="sampler2D")return;switch(t.type){case"float":e.uniform1f(a,t.value);break;case"int":case"bool":e.uniform1i(a,t.value);break;case"vec2":e.uniform2fv(a,t.value);break;case"vec3":e.uniform3fv(a,t.value);break;case"vec4":e.uniform4fv(a,t.value);break;case"mat3":e.uniformMatrix3fv(a,!1,t.value);break;case"mat4":e.uniformMatrix4fv(a,!1,t.value);break}}var qu=L(L(L(L(L(L(L(L({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function mo(e){var a=e.match(/^(#version[^\n]*\n)/);if(a)return a[1]+`#define PICKING_MODE
`+e.slice(a[1].length);return`#define PICKING_MODE
`+e}var Rt=function(){function e(a,t,n){K(this,e),L(this,"floats",new Float32Array),L(this,"ints",new Uint32Array),L(this,"constantArray",new Float32Array),L(this,"capacity",0),L(this,"verticesCount",0),L(this,"bufferGeneration",0),L(this,"uploadedGeneration",new Map),L(this,"constantBufferGeneration",0),L(this,"uploadedConstantGeneration",new Map),L(this,"renderOffset",0),L(this,"renderCount",-1),L(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),L(this,"shadersLogged",!1),L(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=pr(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=n,this.normalProgram=this.getProgramInfo("normal",a,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",a,mo(r.VERTEX_SHADER_SOURCE),mo(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var o=pr(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*o);for(var i=0;i<this.CONSTANT_DATA.length;i++){var s=this.CONSTANT_DATA[i];if(s.length!==o)throw Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(o,")"));for(var l=0;l<s.length;l++)this.constantArray[i*o+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return Z(e,[{key:"kill",value:function(){if(po(this.normalProgram),this.pickProgram)po(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,n,r,o,i){var s=n.createBuffer();if(s===null)throw Error("Program: error while creating the WebGL buffer.");var l=mr(n,r),d=br(n,o),c=yr(n,[l,d]),u={};this.UNIFORMS.forEach(function(p){var g=n.getUniformLocation(c,p);if(g)u[p]=g});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=n.getAttribLocation(c,p.name)});var h;if(this.isInstanced){if(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=n.getAttribLocation(c,p.name)}),h=n.createBuffer(),h===null)throw Error("Program: error while creating the WebGL constant buffer.")}return{name:t,program:c,gl:n,frameBuffer:i,buffer:s,constantBuffer:h||{},uniformLocations:u,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(t){var n=this,r=0,{gl:o,buffer:i}=t;if(!this.isInstanced){if(o.bindBuffer(o.ARRAY_BUFFER,i),r=0,this.ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r)}),this.uploadedGeneration.get(i)!==this.bufferGeneration){var s;if(o.bufferData(o.ARRAY_BUFFER,this.floats,o.DYNAMIC_DRAW),this.uploadedGeneration.set(i,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.floats.byteLength}}else{if(o.bindBuffer(o.ARRAY_BUFFER,t.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;if(o.bufferData(o.ARRAY_BUFFER,this.constantArray,o.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.constantArray.byteLength}if(o.bindBuffer(o.ARRAY_BUFFER,t.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(c){return r+=n.bindAttribute(c,t,r,!0)}),this.uploadedGeneration.get(i)!==this.bufferGeneration){var d;if(o.bufferData(o.ARRAY_BUFFER,this.floats,o.DYNAMIC_DRAW),this.uploadedGeneration.set(i,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats"))this.debugStats.bufferUploadBytes+=this.floats.byteLength}}o.bindBuffer(o.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var n=this;if(!this.isInstanced)this.ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t)});else this.CONSTANT_ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t,!1)}),this.ATTRIBUTES.forEach(function(r){return n.unbindAttribute(r,t,!0)})}},{key:"bindAttribute",value:function(t,n,r,o){var i=qu[t.type];if(typeof i!=="number")throw Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=n.attributeLocations[t.name],l=n.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=!this.isInstanced?this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT:(o?this.ATTRIBUTES_ITEMS_COUNT:pr(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT;if(l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,d,r),this.isInstanced&&o)l.vertexAttribDivisor(s,1)}return t.size*i}},{key:"unbindAttribute",value:function(t,n,r){var o=n.attributeLocations[t.name],i=n.gl;if(o!==-1){if(i.disableVertexAttribArray(o),this.isInstanced&&r)i.vertexAttribDivisor(o,0)}}},{key:"reallocate",value:function(t){if(t===this.capacity)return;this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(!this.isInstanced?this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT:this.capacity*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers()}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,n){var r;Sr(n.gl,(r=n.uniformLocations[t.name])!==null&&r!==void 0?r:null,t)}},{key:"renderProgram",value:function(t,n){var{gl:r,program:o,isPicking:i}=n;if(i)r.disable(r.BLEND);else r.enable(r.BLEND);r.useProgram(o),this.setUniforms(t,n),this.drawWebGL(this.METHOD,n)}},{key:"render",value:function(t,n,r){var o;if(!this.shadersLogged&&(o=this.renderer)!==null&&o!==void 0&&o.getSetting("DEBUG_logShaders"))this.shadersLogged=!0;if(this.hasNothingToRender())return;this.renderOffset=n!==null&&n!==void 0?n:0,this.renderCount=r!==null&&r!==void 0?r:-1;var i=this.normalProgram.gl;if(i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);i.bindFramebuffer(i.FRAMEBUFFER,t.pickingFrameBuffer),i.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}},{key:"drawWebGL",value:function(t,n){var r,o=n.gl,i=this.renderCount>=0?this.renderCount:this.capacity;if((r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats"))this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=i*this.VERTICES;if(!this.isInstanced)o.drawArrays(t,this.renderOffset*this.VERTICES,i*this.VERTICES);else o.drawArraysInstanced(t,0,this.VERTICES,i)}}])}(),ht=2,Sn=7,Io={below:0,above:1,left:2,right:3};function Xu(){var e=`#version 300 es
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

`.concat(Qe,`
`).concat(wt,`
`).concat(Kt,`
`).concat(Co,`
`).concat(Mu,`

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
  float gap = `).concat(ht.toFixed(1),` * zoomScale * u_pixelRatio;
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
`;function Ku(e,a,t,n){var r,o,i=n.label,s=i===void 0?{}:i,l=(r=s.margin)!==null&&r!==void 0?r:Yt,d=(o=s.zoomToLabelSizeRatioFunction)!==null&&o!==void 0?o:function(){return 1},c=Xu(),u=Yu,f=function(h){function p(){var g;K(this,p);for(var m=arguments.length,v=Array(m),b=0;b<m;b++)v[b]=arguments[b];return g=ie(this,p,j(v)),L(g,"totalCount",0),L(g,"bufferCapacity",0),g}return oe(p,h),Z(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,{FLOAT:v,TRIANGLE_STRIP:b}=m;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:u,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,v){var b=this.floats,y=m*this.STRIDE;b[y++]=v.nodeIndex,b[y++]=v.atlasX,b[y++]=v.atlasY,b[y++]=v.atlasW,b[y++]=v.atlasH,b[y++]=v.attachWidth,b[y++]=v.attachHeight,b[y++]=v.positionMode,b[y++]=v.attachmentPlacement,b[y++]=v.labelWidth,b[y++]=v.labelHeight,b[y++]=v.textHeight,b[y++]=v.labelAngle}},{key:"setUniforms",value:function(m,v){var{gl:b,uniformLocations:y}=v;b.uniformMatrix3fv(y.u_matrix,!1,m.matrix),b.uniform2f(y.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),b.uniform1f(y.u_labelPixelSnapping,m.labelPixelSnapping),b.uniform1f(y.u_sizeRatio,m.sizeRatio),b.uniform1f(y.u_correctionRatio,m.correctionRatio),b.uniform1f(y.u_cameraAngle,m.cameraAngle),b.uniform1f(y.u_pixelRatio,m.pixelRatio),b.uniform1f(y.u_labelMargin,p.labelMargin),b.uniform1f(y.u_zoomLabelSizeRatio,1/d(m.zoomRatio)),b.uniform1i(y.u_nodeDataTexture,m.nodeDataTextureUnit),b.uniform1i(y.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.uniform1f(y.u_minNodeSize,m.minNodeSize*m.sizeRatio),b.uniform1i(y.u_nodeFrameTexture,m.nodeFrameTextureUnit),b.uniform1i(y.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),b.uniform1i(y.u_atlasTexture,Sn)}},{key:"reallocateAttachments",value:function(m){if(this.totalCount=m,m>this.bufferCapacity)this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),pe(p,"reallocate",this,3)([this.bufferCapacity])}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,v){var b=v.gl;if(this.totalCount===0)return;b.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])}(Rt);return L(f,"labelMargin",l),new f(e,a,t)}var ut=5;function pa(e,a){return[].concat(j(a),j(e.map(function(t){var n;return{attributes:(n=t.attributes)!==null&&n!==void 0?n:[]}})))}function Zt(e,a){var t=ze(pa(e,a)),n=new Set(e.flatMap(function(d){var c;return(c=d.attributes)!==null&&c!==void 0?c:[]}).map(function(d){return d.name.replace(/^a_/,"")})),r={},o={},i=G(n),s;try{for(i.s();!(s=i.n()).done;){var l=s.value;r[l]=t.offsets[l],o[l]=t.specs[l]}}catch(d){i.e(d)}finally{i.f()}return O(O({},t),{},{offsets:r,specs:o})}function Zu(e,a){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),n=new Set,r=e.flatMap(function(h){return h.uniforms}).filter(function(h){if(t.has(h.name)||n.has(h.name))return!1;return n.add(h.name),!0}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=a.flatMap(function(h){return h.uniforms}).filter(function(h){if(t.has(h.name)||n.has(h.name))return!1;return n.add(h.name),!0}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),i=pa(e,a),s=new Set,l=i.flatMap(function(h){return h.attributes}).filter(function(h){var p=h.name.replace(/^a_/,"");if(s.has(p))return!1;return s.add(p),!0}).map(function(h){var p=h.name.replace(/^a_/,""),g=h.size===1?"float":"vec".concat(h.size);return"out ".concat(g," v_").concat(p,";")}).join(`
`),d=qt(ze(i),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),{fetchCode:c,varyingAssignments:u}=d,f=`#version 300 es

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
`).concat(o,`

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
`).concat(Qe,`
`).concat(wt,`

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
`);return f}function Qu(e,a,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=a.map(function(p,g){var m="layer_".concat(p.name),v=[].concat(j(p.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),j(p.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(g+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(m,"(").concat(v,"));")}).join(`

`),o=new Set(["u_correctionRatio"]),i=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){if(o.has(p.name)||i.has(p.name))return!1;return i.add(p.name),!0}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=a.flatMap(function(p){return p.uniforms}).filter(function(p){if(o.has(p.name)||i.has(p.name))return!1;return i.add(p.name),!0}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),d=new Set,c=pa(e,a).flatMap(function(p){return p.attributes}).filter(function(p){var g=p.name.replace(/^a_/,"");if(d.has(g))return!1;return d.add(g),!0}).map(function(p){var g=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"in ".concat(m," v_").concat(g,";")}).join(`
`),u=xr(e),f=Nu(e,t),h=`#version 300 es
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
`).concat(a.map(function(p){return p.glsl}).join(`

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
`);return h}function Ju(e,a){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_minNodeSize"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(n){n.uniforms.forEach(function(r){return t.add(r.name)})}),a.forEach(function(n){n.uniforms.forEach(function(r){return t.add(r.name)})}),Array.from(t)}function ec(e){var a=WebGL2RenderingContext,{UNSIGNED_BYTE:t,FLOAT:n}=a;return[{name:"a_nodeIndex",size:1,type:n},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:n}]}function bo(e){var{shapes:a,layers:t,shapeGlobalIds:n,antialias:r}=e,o=r===void 0?!0:r;return{vertexShader:Zu(a,t),fragmentShader:Qu(a,t,n,o),uniforms:Ju(a,t),attributes:ec()}}function Fo(e,a,t){var n=Zt(e,a),r=n.specs;return Object.keys(r).map(function(o){return"flat ".concat(t," ").concat(r[o].size===1?"float":"vec".concat(r[o].size)," v_").concat(o,";")}).join(`
`)}function tc(e){var a,t,{shapes:n,layers:r,shapeGlobalIds:o}=e,i=qt(Zt(n,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=n.length===1?"float inradiusFactor = ".concat(he((a=n[0].inradiusFactor)!==null&&a!==void 0?a:1),";"):"float inradiusFactor = ".concat(he((t=n[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(n.map(function(d,c){var u,f=o?o[c]:c;return"    case ".concat(f,": inradiusFactor = ").concat(he((u=d.inradiusFactor)!==null&&u!==void 0?u:1),"; break;")}).join(`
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
`.concat(Fo(n,r,"out"),`

`).concat(Qe,`
`).concat(wt,`
`).concat(Kt,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(i.fetchCode,`
`).concat(i.varyingAssignments,`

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

  `).concat(Lo,`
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
`);return l}function nc(e){var{shapes:a,layers:t,shapeGlobalIds:n}=e,r=xr(a),o=Tn(a).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),i=function(h){return ua(h,"nodeUV","1.0")},s;if(a.length===1)s="float nodeSdfNormalized = ".concat(i(a[0]),";");else{var l=a.map(function(f,h){var p=n?n[h]:h;return"    case ".concat(p,": nodeSdfNormalized = ").concat(i(f),"; break;")}).join(`
`),d=i(a[0]);s=`float nodeSdfNormalized;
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
`.concat(Fo(a,t,"in"),`

uniform float u_cameraAngle;
`).concat(o,`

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
`);return u}function ac(e){var a=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=G(Tn(e)),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;if(!a.includes(r.name))a.push(r.name)}}catch(o){t.e(o)}finally{t.f()}return a}function rc(e){return{vertexShader:tc(e),fragmentShader:nc(e),uniforms:ac(e.shapes)}}function ic(e,a,t,n){var r,o,i=n.label,s=i===void 0?{}:i,{shapes:l,layers:d,getAttributeTexture:c,shapeGlobalIds:u}=n;if(l.length===0)throw Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,h=(o=s.zoomToLabelSizeRatioFunction)!==null&&o!==void 0?o:function(){return 1},p={shapes:l,layers:d,shapeGlobalIds:u},g=rc(p),m=function(v){function b(){var y;K(this,b);for(var x=arguments.length,_=Array(x),S=0;S<x;S++)_[S]=arguments[S];return y=ie(this,b,j(_)),L(y,"totalBackdropCount",0),L(y,"bufferCapacity",0),y}return oe(b,v),Z(b,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,{FLOAT:_,TRIANGLE_STRIP:S}=x;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:S,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:_},{name:"a_labelWidth",size:1,type:_},{name:"a_labelHeight",size:1,type:_},{name:"a_textHeight",size:1,type:_},{name:"a_positionMode",size:1,type:_},{name:"a_labelAngle",size:1,type:_},{name:"a_backdropColor",size:4,type:_},{name:"a_backdropShadowColor",size:4,type:_},{name:"a_backdropShadowBlur",size:1,type:_},{name:"a_backdropPadding",size:1,type:_},{name:"a_backdropBorderColor",size:4,type:_},{name:"a_backdropExtra",size:4,type:_},{name:"a_labelBoxOffset",size:2,type:_}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(x,_){var S=this.floats,D=this.STRIDE,R=x*D;S[R++]=_.nodeIndex,S[R++]=_.labelWidth,S[R++]=_.labelHeight,S[R++]=_.textHeight,S[R++]=Xt[_.position],S[R++]=_.labelAngle,S[R++]=_.backdropColor[0],S[R++]=_.backdropColor[1],S[R++]=_.backdropColor[2],S[R++]=_.backdropColor[3],S[R++]=_.backdropShadowColor[0],S[R++]=_.backdropShadowColor[1],S[R++]=_.backdropShadowColor[2],S[R++]=_.backdropShadowColor[3],S[R++]=_.backdropShadowBlur,S[R++]=_.backdropPadding,S[R++]=_.backdropBorderColor[0],S[R++]=_.backdropBorderColor[1],S[R++]=_.backdropBorderColor[2],S[R++]=_.backdropBorderColor[3],S[R++]=_.backdropBorderWidth,S[R++]=_.backdropCornerRadius,S[R++]=_.backdropLabelPadding,S[R++]=_.backdropArea,S[R++]=_.labelBoxOffset[0],S[R++]=_.labelBoxOffset[1]}},{key:"setUniforms",value:function(x,_){var{gl:S,uniformLocations:D}=_;S.uniformMatrix3fv(D.u_matrix,!1,x.matrix),S.uniform1f(D.u_sizeRatio,x.sizeRatio),S.uniform1f(D.u_correctionRatio,x.correctionRatio),S.uniform1f(D.u_cameraAngle,x.cameraAngle),S.uniform2f(D.u_resolution,x.width*x.pixelRatio,x.height*x.pixelRatio),S.uniform1f(D.u_pixelRatio,x.pixelRatio),S.uniform1f(D.u_labelMargin,b.labelMargin),S.uniform1f(D.u_zoomLabelSizeRatio,1/h(x.zoomRatio)),S.uniform1f(D.u_labelPixelSnapping,x.labelPixelSnapping),S.uniform1i(D.u_nodeDataTexture,x.nodeDataTextureUnit),S.uniform1i(D.u_nodeDataTextureWidth,x.nodeDataTextureWidth),S.uniform1f(D.u_minNodeSize,x.minNodeSize*x.sizeRatio),S.uniform1i(D.u_nodeFrameTexture,x.nodeFrameTextureUnit),S.uniform1i(D.u_nodeFrameTextureWidth,x.nodeFrameTextureWidth);var R=c();if(D.u_layerAttributeTexture&&R)R.bind(ut),S.uniform1i(D.u_layerAttributeTexture,ut),S.uniform1i(D.u_layerAttributeTextureWidth,R.getTextureWidth()),S.uniform1i(D.u_layerAttributeTexelsPerNode,R.getTexelsPerItem());var E=G(Tn(l)),C;try{for(E.s();!(C=E.n()).done;){var T=C.value;this.setTypedUniform(T,_)}}catch(w){E.e(w)}finally{E.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(x,_){var S=_.gl;if(this.totalBackdropCount===0)return;if(!this.isInstanced)S.drawArrays(x,0,this.totalBackdropCount*this.VERTICES);else S.drawArraysInstanced(x,0,this.VERTICES,this.totalBackdropCount)}},{key:"reallocate",value:function(x){if(this.totalBackdropCount=x,x>this.bufferCapacity)this.bufferCapacity=Math.max(x,Math.ceil(this.bufferCapacity*1.5)||10),pe(b,"reallocate",this,3)([this.bufferCapacity])}}])}(Rt);return L(m,"labelMargin",f),new m(e,a,t)}var zo=function(e){function a(){var t;K(this,a);for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o];return t=ie(this,a,j(r)),L(t,"totalCharacterCount",0),L(t,"bufferCapacity",0),t}return oe(a,e),Z(a,[{key:"processLabel",value:function(n,r,o){if(o.hidden||!o.text)return 0;var i=o.text,s=i.length;for(var l=0;l<s;l++){var d=i[l];this.processCharacter(r+l,o,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(n,r){var o=r.gl;if(this.totalCharacterCount===0)return;if(!this.isInstanced)o.drawArrays(n,0,this.totalCharacterCount*this.VERTICES);else o.drawArraysInstanced(n,0,this.VERTICES,this.totalCharacterCount)}},{key:"reallocate",value:function(n){if(this.totalCharacterCount=n,n>this.bufferCapacity)this.bufferCapacity=Math.max(n,Math.ceil(this.bufferCapacity*1.5)||1000),pe(a,"reallocate",this,3)([this.bufferCapacity])}}])}(Rt);function oc(){var e=`#version 300 es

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

`.concat(Qe,`
`).concat(wt,`
`).concat(Kt,`
`).concat(Co,`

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

  `).concat(Lo,`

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
`;function lc(e,a,t,n){var r,o,i=n.label,s=i===void 0?{}:i,l=(r=s.margin)!==null&&r!==void 0?r:Yt,d=(o=s.zoomToLabelSizeRatioFunction)!==null&&o!==void 0?o:function(){return 1},c=oc(),u=function(f){function h(){var p;K(this,h);for(var g=arguments.length,m=Array(g),v=0;v<g;v++)m[v]=arguments[v];return p=ie(this,h,j(m)),L(p,"totalCount",0),L(p,"bufferCapacity",0),p}return oe(h,f),Z(h,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=g;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:sc,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(g,m){var v=this.floats,b=this.ints,y=g*this.STRIDE;v[y++]=m.nodeIndex,b[y++]=m.id,v[y++]=m.color,v[y++]=m.labelWidth,v[y++]=m.labelHeight,v[y++]=m.textHeight,v[y++]=m.positionMode,v[y++]=m.labelAngle,v[y++]=m.padding}},{key:"setUniforms",value:function(g,m){var{gl:v,uniformLocations:b}=m;v.uniformMatrix3fv(b.u_matrix,!1,g.matrix),v.uniform1f(b.u_sizeRatio,g.sizeRatio),v.uniform1f(b.u_correctionRatio,g.correctionRatio),v.uniform1f(b.u_cameraAngle,g.cameraAngle),v.uniform2f(b.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio),v.uniform1f(b.u_pixelRatio,g.pixelRatio),v.uniform1f(b.u_labelMargin,h.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/d(g.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,g.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,g.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth),v.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio),v.uniform1i(b.u_nodeFrameTexture,g.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(g,m){var v=m.gl;if(this.totalCount===0)return;v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(g){if(this.totalCount=g,g>this.bufferCapacity)this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),pe(h,"reallocate",this,3)([this.bufferCapacity])}}])}(Rt);return L(u,"labelMargin",l),new u(e,a,t)}var je={fontSize:64,buffer:8,radius:24,cutoff:0.25,maxTextureSize:2048,debounceTimeout:100},mn=2,yn=100000000000000000000;function dc(e,a,t,n,r){var o=e+r*4,i=document.createElement("canvas");i.width=o,i.height=o;var s=i.getContext("2d",{willReadFrequently:!0});return s.font="".concat(n," ").concat(t," ").concat(e,"px ").concat(a),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:o,gridOuter:new Float64Array(o*o),gridInner:new Float64Array(o*o),f:new Float64Array(o),z:new Float64Array(o+1),v:new Uint16Array(o)}}function uc(e,a,t,n,r){var{ctx:o,canvasSize:i}=e,s=o.measureText(a),{width:l,actualBoundingBoxAscent:d,actualBoundingBoxDescent:c,actualBoundingBoxLeft:u,actualBoundingBoxRight:f}=s,h=Math.ceil(d),p=Math.ceil(u),g=Math.max(0,Math.min(i-t,Math.ceil(u)+Math.ceil(f))),m=Math.min(i-t,h+Math.ceil(c)),v=g+2*t,b=m+2*t,y=Math.max(v*b,0),x=new Uint8ClampedArray(y),_={data:x,width:v,height:b,glyphWidth:g,glyphHeight:m,glyphTop:h,glyphLeft:p,glyphAdvance:l};if(g===0||m===0)return _;var{gridInner:S,gridOuter:D}=e;o.clearRect(t,t,g,m),o.fillText(a,t+p,t+h);var R=o.getImageData(t,t,g,m);D.fill(yn,0,y),S.fill(0,0,y);for(var E=0;E<m;E++)for(var C=0;C<g;C++){var T=R.data[4*(E*g+C)+3]/255;if(T===0)continue;var w=(E+t)*v+C+t;if(T===1)D[w]=0,S[w]=yn;else{var P=0.5-T;D[w]=P>0?P*P:0,S[w]=P<0?P*P:0}}yo(D,0,0,v,b,v,e.f,e.v,e.z),yo(S,t,t,g,m,v,e.f,e.v,e.z);for(var A=0;A<y;A++){var k=Math.sqrt(D[A])-Math.sqrt(S[A]);x[A]=Math.round(255-255*(k/n+r))}return _}function yo(e,a,t,n,r,o,i,s,l){for(var d=a;d<a+n;d++)xo(e,t*o+d,o,r,i,s,l);for(var c=t;c<t+r;c++)xo(e,c*o+a,1,n,i,s,l)}function xo(e,a,t,n,r,o,i){o[0]=0,i[0]=-yn,i[1]=yn,r[0]=e[a];for(var s=1,l=0,d=0;s<n;s++){r[s]=e[a+s*t];var c=s*s;do{var u=o[l];d=(r[s]-r[u]+c-u*u)/(s-u)/2}while(d<=i[l]&&--l>-1);l++,o[l]=s,i[l]=d,i[l+1]=yn}for(var f=0,h=0;f<n;f++){while(i[h+1]<f)h++;var p=o[h],g=f-p;e[a+f*t]=r[p]+g*g}}var Et=function(e){function a(){var t,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return K(this,a),t=ie(this,a),L(t,"fonts",new Map),L(t,"textures",[]),L(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),L(t,"pendingGlyphs",[]),L(t,"debounceTimer",null),t.options=O(O({},je),n),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return oe(a,e),Z(a,[{key:"getFontKey",value:function(n){return"".concat(n.family,"-").concat(n.weight,"-").concat(n.style)}},{key:"registerFont",value:function(n){var r=this.getFontKey(n);if(this.fonts.has(r))return r;var o=dc(this.options.fontSize,n.family,n.weight,n.style,this.options.buffer);return this.fonts.set(r,{descriptor:n,generator:o,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(n,r){var o=this.fonts.get(r);if(!o)throw Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var i=!1,s=G(n),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.codePointAt(0);if(c===void 0)continue;if(!o.glyphs.has(c))this.pendingGlyphs.push({fontKey:r,charCode:c}),i=!0}}catch(u){s.e(u)}finally{s.f()}if(i)this.scheduleTextureGeneration()}},{key:"measureText",value:function(n,r){var o=this.fonts.get(r);if(!o)throw Error('Font "'.concat(r,'" is not registered.'));var i=o.descriptor,{family:s,weight:l,style:d}=i;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(n).width}},{key:"getGlyph",value:function(n,r){var o=this.fonts.get(r);if(!o)return;return o.glyphs.get(n)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var n=0,r=G(this.fonts.values()),o;try{for(r.s();!(o=r.n()).done;){var i=o.value;n+=i.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return n}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){if(this.debounceTimer)clearTimeout(this.debounceTimer),this.debounceTimer=null;this.generateTextures()}},{key:"destroy",value:function(){if(this.debounceTimer)clearTimeout(this.debounceTimer);this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var n=this;if(this.debounceTimer!==null)return;if(this.options.debounceTimeout===null)this.generateTextures();else this.debounceTimer=setTimeout(function(){n.debounceTimer=null,n.generateTextures()},this.options.debounceTimeout)}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length===0)return;var n=this.options,{maxTextureSize:r,buffer:o,radius:i,cutoff:s}=n,l=G(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var c=d.value,{fontKey:u,charCode:f}=c,h=this.fonts.get(u);if(!h||h.glyphs.has(f))continue;var p=String.fromCodePoint(f),g=uc(h.generator,p,o,i,s),{width:m,height:v}=g;if(this.cursor.x+m+mn>r)this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+mn,this.cursor.rowHeight=0;if(this.cursor.y+v+mn>r)this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r);var b=g.data,y=new Uint8ClampedArray(m*v*4);for(var x=0;x<b.length;x++){var _=x*4;y[_]=255,y[_+1]=255,y[_+2]=255,y[_+3]=b[x]}var S=new ImageData(y,m,v);this.ctx.putImageData(S,this.cursor.x,this.cursor.y);var D={charCode:f,width:g.glyphWidth,height:g.glyphHeight,bearingX:-g.glyphLeft-o,bearingY:g.glyphTop+o,advance:g.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};h.glyphs.set(f,D),this.cursor.x+=m+mn,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}catch(R){l.e(R)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(a.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}},{key:"finalizeCurrentTexture",value:function(){var n=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,o=Math.min(n,Math.max(this.cursor.x,r?n:1)),i=Math.min(n,this.cursor.y+this.cursor.rowHeight+mn),s=this.ctx.getImageData(0,0,o,i);if(this.cursor.atlasIndex>=this.textures.length)this.textures.push(s);else this.textures[this.cursor.atlasIndex]=s}}])}(Le);L(Et,"ATLAS_UPDATED_EVENT","atlasUpdated");function No(e){var a=e.createTexture();if(!a)return null;return e.bindTexture(e.TEXTURE_2D_ARRAY,a),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D_ARRAY,null),a}function Er(e){var a=1,t=1,n=G(e),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;a=Math.max(a,o.width),t=Math.max(t,o.height)}}catch(i){n.e(i)}finally{n.f()}return[a,t]}function Mo(e,a,t){var n=Er(t),r=J(n,2),o=r[0],i=r[1];e.bindTexture(e.TEXTURE_2D_ARRAY,a),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,o,i,t.length,0,e.RGBA,e.UNSIGNED_BYTE,null),t.forEach(function(s,l){e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,l,s.width,s.height,1,e.RGBA,e.UNSIGNED_BYTE,s.data)}),e.bindTexture(e.TEXTURE_2D_ARRAY,null)}var cc=je.fontSize;function hc(){var e=`  // -------------------------------------------------------------------------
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
in float a_atlasLayer;       // Atlas page holding the glyph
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

out vec3 v_texCoord;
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

`).concat(Qe,`
`).concat(wt,`
`).concat(Kt,`
`).concat(ko,`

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
  v_texCoord = vec3((a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize, a_atlasLayer);

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return a}function fc(){var e=`#version 300 es
precision highp float;

in vec3 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform mediump sampler2DArray u_atlas;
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
`;return e}function gc(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function pc(){return{vertexShader:hc(),fragmentShader:fc(),uniforms:gc()}}function vc(e,a,t,n){var r,o,i=n.label,s=i===void 0?{}:i,l=(r=s.margin)!==null&&r!==void 0?r:Yt,d=(o=s.zoomToLabelSizeRatioFunction)!==null&&o!==void 0?o:function(){return 1},c=pc(),u=function(f){function h(p,g,m){var v,b,y,x;if(K(this,h),x=ie(this,h,[p,g,m]),L(x,"atlasTexture",null),L(x,"atlasNeedsUpdate",!1),L(x,"labelGlyphCache",new Map),x.atlasFontSize=je.fontSize*vn(),x.atlasManager=new Et({fontSize:x.atlasFontSize}),x.gamma=0.025,x.sdfBuffer=je.cutoff,x.atlasTexture=No(p),!x.atlasTexture)throw Error("NodeLabelProgram: failed to create atlas texture");x.atlasManager.on(Et.ATLAS_UPDATED_EVENT,function(){x.atlasNeedsUpdate=!0});var _={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((y=s.font)===null||y===void 0?void 0:y.style)||"normal"};return x.defaultFontKey=x.atlasManager.registerFont(_),x}return oe(h,f),Z(h,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=g;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:b,UNIFORMS:c.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_atlasLayer",size:1,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(g,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(g);return}var v=m.text,b=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var y=[],x=[],_=0,S=0,D=0,R=G(v),E;try{for(R.s();!(E=R.n()).done;){var C=E.value,T=C.codePointAt(0);if(T===void 0){y.push(void 0),x.push(_);continue}var w=this.atlasManager.getGlyph(T,b);if(y.push(w),x.push(_),w)_+=w.advance,S=Math.max(S,w.bearingY),D=Math.max(D,w.atlasHeight-w.bearingY)}}catch(P){R.e(P)}finally{R.f()}this.labelGlyphCache.set(g,{glyphs:y,xOffsets:x,totalWidth:_,totalHeight:S+D,verticalCenterOffset:(S-D)/2})}},{key:"processCharacter",value:function(g,m,v,b){var y=this.floats,x=this.STRIDE,_=g*x,S=this.labelGlyphCache.get(m.parentKey);if(!S||!S.glyphs[b]){for(var D=0;D<x;D++)y[_+D]=0;return}var R=S.glyphs[b],E=S.xOffsets[b],C=m.size/this.atlasFontSize,T=Ie(m.color),w=_;y[w++]=m.nodeIndex,y[w++]=(E+R.bearingX)*C,y[w++]=-R.bearingY*C,y[w++]=R.atlasWidth*C,y[w++]=R.atlasHeight*C,y[w++]=R.atlasX,y[w++]=R.atlasY,y[w++]=R.atlasWidth,y[w++]=R.atlasHeight,y[w++]=R.atlasIndex,y[w++]=T,y[w++]=m.margin,y[w++]=Xt[m.position],y[w++]=S.totalWidth*C,y[w++]=m.size,y[w++]=S.verticalCenterOffset*C,y[w++]=S.totalHeight*C,y[w++]=m.labelAngle}},{key:"processLabel",value:function(g,m,v){return this.prepareLabelGlyphs(g,v),pe(h,"processLabel",this,3)([g,m,v])}},{key:"updateAtlasTexture",value:function(){if(!this.atlasNeedsUpdate)return;var g=this.atlasManager.getTextures();if(g.length===0||!this.atlasTexture)return;Mo(this.normalProgram.gl,this.atlasTexture,g),this.atlasNeedsUpdate=!1}},{key:"setUniforms",value:function(g,m){var{gl:v,uniformLocations:b}=m;v.uniformMatrix3fv(b.u_matrix,!1,g.matrix),v.uniform1f(b.u_sizeRatio,g.sizeRatio),v.uniform1f(b.u_correctionRatio,g.correctionRatio),v.uniform1f(b.u_cameraAngle,g.cameraAngle),v.uniform2f(b.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio);var y=Er(this.atlasManager.getTextures()),x=J(y,2),_=x[0],S=x[1];if(v.uniform2f(b.u_atlasSize,_,S),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D_ARRAY,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0)v.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit);if(b.u_nodeDataTextureWidth!==void 0)v.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth);if(b.u_minNodeSize!==void 0)v.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio);v.uniform1i(b.u_nodeFrameTexture,g.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,g.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/h.zoomToLabelSizeRatioFunction(g.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,g.labelPixelSnapping)}},{key:"renderProgram",value:function(g,m){if(this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush(),this.updateAtlasTexture();pe(h,"renderProgram",this,3)([g,m])}},{key:"registerFont",value:function(g){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:g,weight:m,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(g,m,v){var b=v||this.defaultFontKey;if(this.atlasManager.ensureGlyphs(g,b),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush();var y=0,x=0,_=0,S=G(g),D;try{for(S.s();!(D=S.n()).done;){var R=D.value,E=R.codePointAt(0);if(E===void 0)continue;var C=this.atlasManager.getGlyph(E,b);if(C)y+=C.advance,x=Math.max(x,C.bearingY),_=Math.max(_,C.atlasHeight-C.bearingY)}}catch(w){S.e(w)}finally{S.f()}var T=m/this.atlasFontSize;return{width:y*T,height:m,textHeight:(x+_)*T}}},{key:"ensureGlyphsReady",value:function(g,m){var v=m||this.defaultFontKey,b=G(g),y;try{for(b.s();!(y=b.n()).done;){var x=y.value;this.atlasManager.ensureGlyphs(x,v)}}catch(_){b.e(_)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var g=this.normalProgram.gl;if(this.atlasTexture)g.deleteTexture(this.atlasTexture),this.atlasTexture=null;this.atlasManager.destroy(),this.labelGlyphCache.clear(),pe(h,"kill",this,3)([])}}])}(zo);return L(u,"labelMargin",l),L(u,"zoomToLabelSizeRatioFunction",d),new u(e,a,t)}var mc=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function bc(e,a,t){var n=xr(e),r=Tn(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),o=Hu(e,t),{code:i,multiShape:s}=o,l=Zt(e,a),d=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),c=qt(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),{fetchCode:u,varyingAssignments:f}=c,h=`#version 300 es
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

`).concat(Qe,`
`).concat(wt,`
`).concat(n,`
`).concat(i,`
`).concat(ko,`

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
`);return h}var Go=function(){function e(a,t){K(this,e),L(this,"uniformLocations",{});var{shapes:n,layers:r,shapeGlobalIds:o}=t;if(n.length===0)throw Error("NodeLabelFramePass: at least one shape must be provided");this.gl=a,this.shapeUniforms=Tn(n),this.hasAttributeData=Object.keys(Zt(n,r).offsets).length>0,this.vertexShader=mr(a,bc(n,r,o)),this.fragmentShader=br(a,mc),this.program=yr(a,[this.vertexShader,this.fragmentShader]);var i=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(j(this.shapeUniforms.map(function(v){return v.name}))),s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;this.uniformLocations[d]=a.getUniformLocation(this.program,d)}}catch(v){s.e(v)}finally{s.f()}var c=e.FLOATS_PER_POINT*4;this.vao=a.createVertexArray(),this.buffer=a.createBuffer(),a.bindVertexArray(this.vao),a.bindBuffer(a.ARRAY_BUFFER,this.buffer);var u=G([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(u.s();!(f=u.n()).done;){var h=J(f.value,2),p=h[0],g=h[1],m=a.getAttribLocation(this.program,p);if(m>=0)a.enableVertexAttribArray(m),a.vertexAttribPointer(m,1,a.FLOAT,!1,c,g)}}catch(v){u.e(v)}finally{u.f()}a.bindVertexArray(null)}return Z(e,[{key:"run",value:function(t,n,r,o,i){if(n===0)return;var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,n*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;if(s.uniform1f(l.u_cameraAngle,o.cameraAngle),s.uniform1i(l.u_nodeDataTexture,o.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,o.nodeDataTextureWidth),s.uniform1f(l.u_minNodeSize,o.minNodeSize*o.sizeRatio),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&i){if(i.bind(ut),l.u_layerAttributeTexture)s.uniform1i(l.u_layerAttributeTexture,ut);if(l.u_layerAttributeTextureWidth)s.uniform1i(l.u_layerAttributeTextureWidth,i.getTextureWidth());if(l.u_layerAttributeTexelsPerNode)s.uniform1i(l.u_layerAttributeTexelsPerNode,i.getTexelsPerItem())}var d=G(this.shapeUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Sr(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,n),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])}();L(Go,"FLOATS_PER_POINT",3);function Oo(e,a,t,n,r){var o,i=n.label,s=i===void 0?{}:i,l=n.shapes;if(l.length===0)throw Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},c=[],u;l.forEach(function(D,R){var E=Iu(D);if(R===0)u=E;d[D.name]=R,c[R]=_n(E)});var f=j(n.layers),h=bo({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:r}),p=vc(e,null,t,{label:s}),g=ic(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return S.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?c:void 0}),m=lc(e,a,t,{label:s}),v=n.labelAttachments&&Object.keys(n.labelAttachments).length>0?Ku(e,null,t,{label:s}):null,b=new Go(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0}),y=pa(l,f),x=ze(y),_=(o=function(D){function R(E,C,T){var w;K(this,R),w=ie(this,R,[E,C,T]),L(w,"layerLifecycles",new Map),L(w,"layersNeedingRegeneration",new Set),L(w,"attrDescriptors",[]),w._pickingBuffer=C;var P=_.layerTextures.get(E);if(!P)P=new ha(E,x),_.layerTextures.set(E,P);w.layerAttributeTexture=P;var A=_.textureRefCounts.get(E)||0;_.textureRefCounts.set(E,A+1),w.packedAttributeData=new Float32Array(x.floatsPerItem),f.forEach(function(I,F){if(I.lifecycle){var z={gl:E,renderer:{refresh:function(){return T.refresh()}},getUniformLocation:function(H){return E.getUniformLocation(w.normalProgram.program,H)},requestShaderRegeneration:function(){w.layersNeedingRegeneration.add(F)},requestRefresh:function(){T.refresh()}},N=I.lifecycle(z);w.layerLifecycles.set(F,N)}}),w.layerLifecycles.forEach(function(I){var F;(F=I.init)===null||F===void 0||F.call(I)});var k=new Map;return w.layerLifecycles.forEach(function(I,F){if(I.getAttributeData)k.set(F,I)}),w.attrDescriptors=fa(y,x,k),w}return oe(R,D),Z(R,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,{FLOAT:T,TRIANGLE_STRIP:w}=C;return{VERTICES:4,VERTEX_SHADER_SOURCE:h.vertexShader,FRAGMENT_SHADER_SOURCE:h.fragmentShader,METHOD:w,UNIFORMS:h.uniforms,ATTRIBUTES:h.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;if(this.layersNeedingRegeneration.size===0)return;f=f.map(function(F,z){if(C.layersNeedingRegeneration.has(z)){var N=C.layerLifecycles.get(z);if(N!==null&&N!==void 0&&N.regenerate){var M=N.regenerate();return O(O({},M),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),h=bo({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var T=this.normalProgram.gl,w=this.normalProgram,{program:P,buffer:A,vertexShader:k,fragmentShader:I}=w;T.deleteProgram(P),T.deleteBuffer(A),T.deleteShader(k),T.deleteShader(I),this.normalProgram=this.getProgramInfo("normal",T,h.vertexShader,h.fragmentShader,this._pickingBuffer)}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(C,T,w,P){var A=T*this.STRIDE;if(w.visibility==="hidden"){for(var k=A+this.STRIDE;A<k;A++)this.floats[A]=0;this.floats[T*this.STRIDE]=Po;return}this.processVisibleItem(Ht(C),A,w,P)}},{key:"processVisibleItem",value:function(C,T,w,P){var A,k=this.floats,I=this.ints;if(k[T++]=P,I[T++]=C,k[T++]=(A=w.opacity)!==null&&A!==void 0?A:1,x.floatsPerItem===0)return;var F=this.packedAttributeData;ga(this.attrDescriptors,w,F,w.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(P,F)}},{key:"setUniforms",value:function(C,T){var w=this,{gl:P,uniformLocations:A}=T;if(A.u_matrix)P.uniformMatrix3fv(A.u_matrix,!1,C.matrix);if(A.u_sizeRatio)P.uniform1f(A.u_sizeRatio,C.sizeRatio);if(A.u_correctionRatio)P.uniform1f(A.u_correctionRatio,C.correctionRatio);if(A.u_pickingPadding)P.uniform1f(A.u_pickingPadding,C.nodePickingPadding);if(A.u_cameraAngle)P.uniform1f(A.u_cameraAngle,C.cameraAngle);if(A.u_nodeDataTexture)P.uniform1i(A.u_nodeDataTexture,C.nodeDataTextureUnit);if(A.u_nodeDataTextureWidth)P.uniform1i(A.u_nodeDataTextureWidth,C.nodeDataTextureWidth);if(A.u_minNodeSize)P.uniform1f(A.u_minNodeSize,C.minNodeSize*C.sizeRatio);if(A.u_layerAttributeTexture)this.layerAttributeTexture.bind(ut),P.uniform1i(A.u_layerAttributeTexture,ut);if(A.u_layerAttributeTextureWidth)P.uniform1i(A.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth());if(A.u_layerAttributeTexelsPerNode)P.uniform1i(A.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem());l.forEach(function(k){k.uniforms.forEach(function(I){w.setTypedUniform(I,T)})}),f.forEach(function(k){k.uniforms.forEach(function(I){w.setTypedUniform(I,T)})})}},{key:"render",value:function(C,T,w){this.maybeRegenerateShaders(),pe(R,"render",this,3)([C,T,w])}},{key:"renderProgram",value:function(C,T){var{gl:w,program:P}=T;if(w.useProgram(P),T===this.normalProgram)this.layerLifecycles.forEach(function(A){var k;(k=A.beforeRender)===null||k===void 0||k.call(A)});pe(R,"renderProgram",this,3)([C,T])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(w){var P;(P=w.kill)===null||P===void 0||P.call(w)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,T=(_.textureRefCounts.get(C)||1)-1;if(T<=0)this.layerAttributeTexture.kill(),_.layerTextures.delete(C),_.textureRefCounts.delete(C);else _.textureRefCounts.set(C,T);pe(R,"kill",this,3)([])}}])}(Rt),L(o,"layerTextures",new WeakMap),L(o,"textureRefCounts",new WeakMap),o),S=new _(e,null,t);return{nodeProgram:S,labelProgram:p,backdropProgram:g,labelBackgroundProgram:m,attachmentProgram:v,framePass:b,shapeSlug:u,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?c:void 0}}function Qt(e,a,t){return e.apply(a,t)}var ct=6;function En(e){var{offsets:a,specs:t,floatsPerItem:n}=e,r=Object.keys(a);if(r.length===0||n===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var o=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,i=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(h){var p=t[h].size===1?"float":"vec".concat(t[h].size);return"".concat(p," v_").concat(h,";")}),l=s.map(function(h){return"out ".concat(h)}).join(`
`),d=s.map(function(h){return"in ".concat(h)}).join(`
`),c=qt(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),{fetchCode:u,varyingAssignments:f}=c;return{uniformDeclarations:o,uniformNames:i,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:u,varyingAssignments:f}}function yc(e){return`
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
`)}function Bo(e){return`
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
`)}function oa(e,a){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(a,"\\s*\\("));return t.test(e)}function Wo(e,a){var t=[];if(!oa(a,"path_".concat(e,"_length")))t.push(_c(e));if(!oa(a,"path_".concat(e,"_closest_t")))t.push(Tc(e));if(!oa(a,"path_".concat(e,"_distance")))t.push(Sc(e));if(!oa(a,"path_".concat(e,"_t_at_distance")))t.push(Ec(e));if(t.length>0)return`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`));return""}function Uo(e){var a,t,n,{paths:r,layers:o}=e,i=(a=e.extremities)!==null&&a!==void 0?a:[];if(r.length===0)throw Error("At least one path is required in 'paths'");if(o.length===0)throw Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(n=e.defaultTail)!==null&&n!==void 0?n:"none";return{paths:r,extremities:i,layers:o,path:r[0],layer:o[0],defaultHead:s,defaultTail:l}}var Ho=WebGL2RenderingContext,{FLOAT:xn,UNSIGNED_BYTE:_o}=Ho;function wc(e,a,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(n);return e.forEach(function(o){return o.uniforms.forEach(function(i){return r.add(i.name)})}),a.forEach(function(o){return o.uniforms.forEach(function(i){return r.add(i.name)})}),t.forEach(function(o){return o.uniforms.forEach(function(i){return r.add(i.name)})}),Array.from(r)}function wr(e){var a=new Set,t=[],n=G(e),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(!a.has(o.name))a.add(o.name),t.push("// Path: ".concat(o.name)),t.push(o.glsl),t.push(Bo(o.name)),t.push(Wo(o.name,o.glsl))}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}function Rc(e){var a=[],t=G(e),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;a.push("// Extremity: ".concat(r.name)),a.push(r.glsl)}}catch(o){t.e(o)}finally{t.f()}return a.join(`

`)}var Ac=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Dc(e,a){var{queryName:t,pathFunc:n,returnType:r,params:o,args:i}=a;if(e.length===1)return"".concat(r," ").concat(t,"(int pathId, ").concat(o,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var s=e.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(o,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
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
}`));else{var o=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),i=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(o,`
    default: return findSourceClampT_`).concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(i,`
    default: return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return a.join(`

`)}function Cc(e,a,t,n,r){var o=ze([].concat(j(e),j(t))),i=En(o),s=Zt(n,r),l=Object.keys(s.offsets),d=function(D){var R=s.specs[D].size;return R===1?"float":"vec".concat(R)},c=l.map(function(S){return"".concat(d(S)," v_source_").concat(S,`;
`).concat(d(S)," v_target_").concat(S,";")}).join(`
`),u=qt(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=qt(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),h=l.map(function(S){return"".concat(d(S)," g_").concat(S,";")}).join(`
`),p=l.map(function(S){return"  g_".concat(S," = v_source_").concat(S,";")}).join(`
`),g=l.map(function(S){return"  g_".concat(S," = v_target_").concat(S,";")}).join(`
`),m=new Set,v=[],b=function(D){if(!m.has(D.name))m.add(D.name),v.push("uniform ".concat(D.type," ").concat(D.name,";"))};e.forEach(function(S){return S.uniforms.forEach(b)}),a.forEach(function(S){return S.uniforms.forEach(b)});var y=a.map(function(S){return he(S.widthFactor)}).join(", "),x=Qt(Math.max,Math,j(e.map(function(S){return S.minBodyLengthRatio||0}))),_=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(i.uniformDeclarations,`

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
`).concat(i.vertexVaryingDeclarations,`

// Node size varyings — read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(c,`
`).concat(h,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(y,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Qe,`
`).concat(wt,`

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
`).concat(i.fetchCode,`
`).concat(i.varyingAssignments,`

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
  float minBodyLengthRatio = `).concat(he(x),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(p,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(g,`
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
`).concat(p,`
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
`).concat(g,`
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
`);return _}var sa=0,To=1,la=2;function Pc(e,a,t){var n=[];if(t)n.push([sa,0,-1],[sa,0,1]),n.push([sa,1,-1],[sa,1,1]);for(var r=0;r<=e;r++){var o=r/e;n.push([To,o,-1],[To,o,1])}if(a)n.push([la,0,-1],[la,0,1]),n.push([la,1,-1],[la,1,1]);return{data:n,attributes:[{name:"a_zone",size:1,type:xn},{name:"a_zoneT",size:1,type:xn},{name:"a_side",size:1,type:xn}],verticesPerEdge:n.length}}function Ic(e,a,t,n){var r=ze([].concat(j(e),j(t))),o=En(r),i=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(v){if(!i.has(v.name)&&!s.has(v.name))s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";"))};e.forEach(function(m){return m.uniforms.forEach(d)}),a.forEach(function(m){return m.uniforms.forEach(d)}),t.forEach(function(m){return m.uniforms.forEach(d)});var c=n.map(function(m){var v=m.size===1?"float":"vec".concat(m.size);return"in ".concat(v," ").concat(m.name,";")}).join(`
`),u=a.map(function(m){return he(m.widthFactor)}).join(", "),f=Qt(Math.max,Math,j(e.map(function(m){return m.minBodyLengthRatio||0}))),h=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),g=`#version 300 es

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
`).concat(o.uniformDeclarations,`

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
`).concat(p?`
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
`).concat(o.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(u,`);

// All path functions
`).concat(wr(e),`

// Path selector functions
`).concat(Rr(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Qe,`
`).concat(h?Uu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(Kt,`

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
`).concat(o.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(o.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(p?`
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
`);return g}function Fc(e,a,t,n){var r=ze([].concat(j(e),j(t))),o=En(r),i=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(b){if(!i.has(b.name)&&!s.has(b.name))s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";"))};e.forEach(function(v){return v.uniforms.forEach(d)}),a.forEach(function(v){return v.uniforms.forEach(d)}),t.forEach(function(v){return v.uniforms.forEach(d)});var c=a.map(function(v){var b;return he((b=v.baseRatio)!==null&&b!==void 0?b:0.5)}).join(", "),u=function(b){var y,x;return a.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):he((y=(x=a[0])===null||x===void 0?void 0:x.baseRatio)!==null&&y!==void 0?y:0.5)},f=a.some(function(v){return!$e(v.length)?v.length>0:!0}),h=t.some(function(v){return v.needsNodeColors}),p=e.some(function(v){return v.needsNodeSize}),g=t.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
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
`.concat(p?`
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
`).concat(o.fragmentVaryingDeclarations,`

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

`).concat(g,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function zc(e,a,t){var n=!$e(a.length)?a.length>0:!0,r=!$e(t.length)?t.length>0:!0;if(e.generateConstantData){var o=e.generateConstantData();return{data:o.data,attributes:o.attributes,verticesPerEdge:o.verticesPerEdge}}return Pc(e.segments,n,r)}function So(e){var a,t=Uo(e),{paths:n,extremities:r,layers:o}=t,i=(a=e.antialias)!==null&&a!==void 0?a:!0,s=new Map,l=new Map,d=new Map,c=G(n),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,h=G(r),p;try{for(h.s();!(p=h.n()).done;){var g=p.value,m=G(r),v;try{for(m.s();!(v=m.n()).done;){var b=v.value,y="".concat(f.name,":").concat(g.name,":").concat(b.name),x=zc(f,g,b);s.set(y,x.verticesPerEdge),l.set(y,x.data);var _=G(x.attributes),S;try{for(_.s();!(S=_.n()).done;){var D=S.value;if(!d.has(D.name))d.set(D.name,D)}}catch(V){_.e(V)}finally{_.f()}}}catch(V){m.e(V)}finally{m.f()}}}catch(V){h.e(V)}finally{h.f()}}}catch(V){c.e(V)}finally{c.f()}var R=Array.from(d.values()),E={};R.forEach(function(V,Y){E[V.name]=Y});var C=0,T="",w=G(s),P;try{for(w.s();!(P=w.n()).done;){var A=J(P.value,2),k=A[0],I=A[1];if(I>C)C=I,T=k}}catch(V){w.e(V)}finally{w.f()}var F=l.get(T)||[],z=T.split(":"),N=J(z,1),M=N[0],H=n.find(function(V){return V.name===M}),W=[];if(H!==null&&H!==void 0&&H.generateConstantData)W=H.generateConstantData().attributes;else W=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var X=F.map(function(V){var Y=Array(R.length).fill(0);return W.forEach(function(ve,ce){var Ee=E[ve.name];if(Ee!==void 0&&ce<V.length)Y[Ee]=V[ce]}),Y});return{vertexShader:Ic(n,r,o,R),fragmentShader:Fc(n,r,o,i),uniforms:wc(n,r,o),attributes:Nc(),verticesPerEdge:C,constantData:X,constantAttributes:R,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Nc(e,a,t){return[{name:"a_edgeIndex",size:1,type:xn},{name:"a_color",size:4,type:_o,normalized:!0},{name:"a_id",size:4,type:_o,normalized:!0},{name:"a_opacity",size:1,type:xn}]}var Mc=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Gc=function(){function e(a,t){K(this,e),L(this,"uniformLocations",{});var{paths:n,extremities:r,layers:o,nodeShapes:i,nodeLayers:s}=t;this.gl=a,this.hasAttributeData=ze([].concat(j(n),j(o))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Zt(i,s).offsets).length>0,this.vertexShader=mr(a,Cc(n,r,o,i,s)),this.fragmentShader=br(a,Mc),this.program=yr(a,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var d=0,c=[].concat(j(n),j(r));d<c.length;d++){var u=c[d],f=G(u.uniforms),h;try{for(f.s();!(h=f.n()).done;){var p=h.value;if(l.has(p.name))continue;l.add(p.name),this.customUniforms.push(p)}}catch(y){f.e(y)}finally{f.f()}}var g=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(j(this.customUniforms.map(function(y){return y.name}))),m=G(g),v;try{for(m.s();!(v=m.n()).done;){var b=v.value;this.uniformLocations[b]=a.getUniformLocation(this.program,b)}}catch(y){m.e(y)}finally{m.f()}this.vao=a.createVertexArray()}return Z(e,[{key:"run",value:function(t,n,r,o,i){if(r===0)return;var s=this.gl,l=this.uniformLocations;if(s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio)s.uniform1f(l.u_sizeRatio,t.sizeRatio);if(l.u_correctionRatio)s.uniform1f(l.u_correctionRatio,t.correctionRatio);if(l.u_cameraAngle)s.uniform1f(l.u_cameraAngle,t.cameraAngle);if(l.u_minEdgeThickness)s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness);if(l.u_nodeDataTexture)s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit);if(l.u_nodeDataTextureWidth)s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth);if(l.u_minNodeSize)s.uniform1f(l.u_minNodeSize,t.minNodeSize*t.sizeRatio);if(l.u_edgeDataTexture)s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit);if(l.u_edgeDataTextureWidth)s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth);if(l.u_frameTextureWidth)s.uniform1f(l.u_frameTextureWidth,n.getTextureWidth());if(l.u_frameTextureHeight)s.uniform1f(l.u_frameTextureHeight,n.getTextureHeight());if(this.hasAttributeData&&o){if(o.bind(ct),l.u_edgeAttributeTexture)s.uniform1i(l.u_edgeAttributeTexture,ct);if(l.u_edgeAttributeTextureWidth)s.uniform1i(l.u_edgeAttributeTextureWidth,o.getTextureWidth());if(l.u_edgeAttributeTexelsPerEdge)s.uniform1i(l.u_edgeAttributeTexelsPerEdge,o.getTexelsPerItem())}if(this.hasNodeAttributeData&&i){if(i.bind(ut),l.u_layerAttributeTexture)s.uniform1i(l.u_layerAttributeTexture,ut);if(l.u_layerAttributeTextureWidth)s.uniform1i(l.u_layerAttributeTextureWidth,i.getTextureWidth());if(l.u_layerAttributeTexelsPerNode)s.uniform1i(l.u_layerAttributeTexelsPerNode,i.getTexelsPerItem())}var d=G(this.customUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Sr(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}n.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])}();function bn(e,a,t,n,r,o){if(e.length===1)return"".concat(n," ").concat(a,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(o,`);
}`);var i=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(o,");")}).join(`
`);return"".concat(n," ").concat(a,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(i,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(o,`);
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
`;function $o(e){var{paths:a,minVisibilityThreshold:t,fullVisibilityThreshold:n}=e,r=a.some(function(s){return s.hasSharpCorners}),o=a.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Bo(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Wo(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),i=r?`// Corner function selectors (only some paths have sharp corners)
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

`.concat(Qe,`
`).concat(Kt,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(o,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(bn(a,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(bn(a,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(bn(a,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(bn(a,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(bn(a,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(i,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Oc,`
`).concat(Bc(t,n),`
`).concat(Wc,`
`).concat(Uc,`
`)}var Hc=je.fontSize,$c=new Map,Vo=24,Eo=(Vo+1)*2;function Vc(e){var{paths:a,fontSizeMode:t,headLengthRatio:n,tailLengthRatio:r,minVisibilityThreshold:o,fullVisibilityThreshold:i,keepUpright:s}=e,l=t==="scaled",d=lt(),c=ze([].concat(j(a),[d])),u=En(c),f=`#version 300 es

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
const int RIBBON_SEGMENTS = `).concat(Vo,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(u.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat($o({paths:a,minVisibilityThreshold:o,fullVisibilityThreshold:i}),`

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

  // --- Pixel-to-graph and label-size-to-graph conversions ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);
  // Label sizes are in pixels, and scaled ones follow the zoom.
  float sizeToGraph = `).concat(l?"pixelToGraph * u_zoomSizeRatio":"pixelToGraph",`;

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
  float textWidthWebGL = a_totalTextWidth * baseFontSize / ATLAS_FONT_SIZE * sizeToGraph;
  float halfTextHeight = baseFontSize * 0.35 * sizeToGraph;
  float marginWebGL = a_margin * sizeToGraph;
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
`;function qc(e,a,t,n){var r=n.shaderConfig,{paths:o,fontSizeMode:i}=r;if(o.length===0)throw Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=lt(),l=ze([].concat(j(o),[s])),d=fa([].concat(j(o),[s]),l),c=Vc(r),u=function(f){function h(p,g,m){var v;return K(this,h),v=ie(this,h,[p,g,m]),L(v,"totalCount",0),L(v,"bufferCapacity",0),L(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new ha(p,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return oe(h,f),Z(h,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,{FLOAT:m,UNSIGNED_BYTE:v,TRIANGLE_STRIP:b}=g,y=[];for(var x=0;x<Eo;x++)y.push([x]);var _=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];if(i==="scaled")_.push("u_zoomSizeRatio");if(l.floatsPerItem>0)_.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge");return{VERTICES:Eo,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:jc,METHOD:b,UNIFORMS:_,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:y}}},{key:"processEdgeLabelBackground",value:function(g,m,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(m);var y=this.packedAttributeData;ga(d,v.edgeAttributes,y,"",$c,0),this.edgeAttributeTexture.updateAllAttributes(m,y)}var x=this.floats,_=this.ints,S=g*this.STRIDE;x[S++]=v.edgeIndex,x[S++]=b,x[S++]=v.baseFontSize,x[S++]=v.totalTextWidth,x[S++]=v.positionMode,x[S++]=v.margin,x[S++]=v.padding,x[S++]=v.color,_[S++]=v.id}},{key:"setUniforms",value:function(g,m){var{gl:v,uniformLocations:b}=m;if(v.uniformMatrix3fv(b.u_matrix,!1,g.matrix),v.uniform1f(b.u_sizeRatio,g.sizeRatio),v.uniform1f(b.u_correctionRatio,g.correctionRatio),v.uniform1f(b.u_pixelRatio,g.pixelRatio),v.uniform1f(b.u_cameraAngle,g.cameraAngle),v.uniform2f(b.u_resolution,g.width,g.height),b.u_nodeDataTexture!==void 0)v.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit);if(b.u_nodeDataTextureWidth!==void 0)v.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth);if(b.u_minNodeSize!==void 0)v.uniform1f(b.u_minNodeSize,g.minNodeSize*g.sizeRatio);if(b.u_edgeDataTexture!==void 0)v.uniform1i(b.u_edgeDataTexture,g.edgeDataTextureUnit);if(b.u_edgeDataTextureWidth!==void 0)v.uniform1i(b.u_edgeDataTextureWidth,g.edgeDataTextureWidth);if(b.u_edgeFrameTexture!==void 0)v.uniform1i(b.u_edgeFrameTexture,g.edgeFrameTextureUnit);if(b.u_edgeFrameTextureWidth!==void 0)v.uniform1i(b.u_edgeFrameTextureWidth,g.edgeFrameTextureWidth);if(i==="scaled"&&b.u_zoomSizeRatio!==void 0){var y=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/y(g.zoomRatio))}if(this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0)this.edgeAttributeTexture.bind(ct),v.uniform1i(b.u_edgeAttributeTexture,ct),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())}},{key:"renderProgram",value:function(g,m){if(this.edgeAttributeTexture&&l.floatsPerItem>0)this.edgeAttributeTexture.upload();pe(h,"renderProgram",this,3)([g,m])}},{key:"kill",value:function(){if(this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;pe(h,"kill",this,3)([])}},{key:"drawWebGL",value:function(g,m){var v=m.gl;if(this.totalCount===0)return;v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(g){if(this.totalCount=g,g>this.bufferCapacity)this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),pe(h,"reallocate",this,3)([this.bufferCapacity])}}])}(Rt);return new u(e,a,t)}function jo(e){var a,t,n,r,o,i;return{paths:e.paths,headLengthRatio:(a=e.headLengthRatio)!==null&&a!==void 0?a:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(n=e.fontSizeMode)!==null&&n!==void 0?n:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:0.7,fullVisibilityThreshold:(o=e.fullVisibilityThreshold)!==null&&o!==void 0?o:0.8,keepUpright:(i=e.keepUpright)!==null&&i!==void 0?i:!0}}var Xc=je.fontSize,Yc=0.265625;function Kc(e){var{paths:a,hasBorder:t}=e,n=t===void 0?!1:t,r=e.fontSizeMode,o=r===void 0?"fixed":r,i=e.minVisibilityThreshold,s=i===void 0?0.5:i,l=e.fullVisibilityThreshold,d=l===void 0?0.6:l,c=e.keepUpright,u=c===void 0?!0:c,f=o==="scaled",h=a.some(function(b){return b.hasSharpCorners}),p=lt(),g=ze([].concat(j(a),[p])),m=En(g),v=`#version 300 es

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
in vec2 a_labelParams;      // (margin, atlas layer)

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

out vec3 v_texCoord;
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
`).concat($o({paths:a,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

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
  // Compute pixel-to-graph and label-size-to-graph conversions
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);
  // Label sizes are in pixels, and scaled ones follow the zoom.
  float zoomScale = `).concat(f?"u_zoomSizeRatio":"1.0",`;
  float sizeToGraph = pixelToGraph * zoomScale;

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
  // fontScale is in screen pixels per atlas pixel
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * zoomScale;
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;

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
  float marginWebGL = margin * sizeToGraph;
  float halfTextHeight = baseFontSize * 0.35 * sizeToGraph;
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
    float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * sizeToGraph;

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`:"",`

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
  vec2 quadPosWebGL = quadPos * pixelToGraph;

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
  v_texCoord = vec3((a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize, a_labelParams.y);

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
  float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;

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

in vec3 v_texCoord;
in vec4 v_color;
`.concat(t?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform mediump sampler2DArray u_atlas;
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
`);return n}function Qc(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",n=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_minNodeSize","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];if(t==="scaled")n.push("u_zoomSizeRatio");if(a)n.push("u_borderWidth");var r=G(e),o;try{for(r.s();!(o=r.n()).done;){var i=o.value,s=G(i.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!n.includes(d.name))n.push(d.name)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return n}function Jc(e){var a=e.hasBorder,t=a===void 0?!1:a,n=e.fontSizeMode,r=n===void 0?"fixed":n;return{vertexShader:Kc(e),fragmentShader:Zc({hasBorder:t}),uniforms:Qc(e.paths,t,r)}}var eh=new Map;function th(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function nh(e,a,t,n){var{color:r,margin:o,textBorder:i}=n,s=jo(n),{paths:l,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:u,keepUpright:f}=s,h=!!i,p=Jc({paths:l,hasBorder:h,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:u,keepUpright:f}),g=function(m){function v(b,y,x){var _;K(this,v),_=ie(this,v,[b,y,x]),L(_,"atlasTexture",null),L(_,"atlasNeedsUpdate",!1),L(_,"refreshTimeout",null),L(_,"labelGlyphCache",new Map),L(_,"edgeAttributeTexture",null);var S=lt();if(_.attributeLayout=ze([].concat(j(l),[S])),_.attrDescriptors=fa([].concat(j(l),[S]),_.attributeLayout),_.edgeAttributeTexture=new ha(b,_.attributeLayout),_.packedAttributeData=new Float32Array(_.attributeLayout.floatsPerItem),_.atlasManager=new Et,_.gamma=0.025,_.sdfBuffer=je.cutoff,_.atlasTexture=No(b),!_.atlasTexture)throw Error("EdgeLabelProgram: failed to create atlas texture");_.atlasManager.on(Et.ATLAS_UPDATED_EVENT,function(){if(_.atlasNeedsUpdate=!0,_.refreshTimeout!==null)clearTimeout(_.refreshTimeout);_.refreshTimeout=setTimeout(function(){_.refreshTimeout=null,_.renderer.refresh()},0)});var D={family:"sans-serif",weight:"normal",style:"normal"};return _.defaultFontKey=_.atlasManager.registerFont(D),_}return oe(v,m),Z(v,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,{FLOAT:x,UNSIGNED_BYTE:_,TRIANGLE_STRIP:S}=y,D=new Set,R=[],E=G(l),C;try{for(E.s();!(C=E.n()).done;){var T=C.value,w=G(T.attributes),P;try{for(w.s();!(P=w.n()).done;){var A=P.value,k=A.name.startsWith("a_")?A.name:"a_".concat(A.name);if(!D.has(k))D.add(k),R.push({name:k,size:A.size,type:A.type})}}catch(I){w.e(I)}finally{w.f()}}}catch(I){E.e(I)}finally{E.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:S,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:x},{name:"a_edgeAttrIndex",size:1,type:x},{name:"a_baseFontSize",size:1,type:x},{name:"a_charMetrics",size:4,type:x},{name:"a_charDims",size:4,type:x},{name:"a_texCoords",size:4,type:x},{name:"a_labelParams",size:2,type:x},{name:"a_color",size:4,type:_,normalized:!0}].concat(j(h?[{name:"a_borderColor",size:4,type:_,normalized:!0}]:[]),j(R.filter(function(I){return!["a_curvature","curvature"].includes(I.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:x}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,x){if(x.hidden||!x.text){this.labelGlyphCache.delete(y);return}var _=x.text,S=x.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(_,S);var D=[],R=[],E=0,C=G(_),T;try{for(C.s();!(T=C.n()).done;){var w=T.value,P=w.codePointAt(0);if(P===void 0){D.push(void 0),R.push(E);continue}var A=this.atlasManager.getGlyph(P,S);if(D.push(A),R.push(E),A)E+=A.advance}}catch(k){C.e(k)}finally{C.f()}this.labelGlyphCache.set(y,{glyphs:D,xOffsets:R,totalWidth:E})}},{key:"processCharacter",value:function(y,x,_,S){var D,R,E,C=this.floats,T=this.STRIDE,w=y*T,P=this.labelGlyphCache.get(x.parentKey);if(!P||!P.glyphs[S]){for(var A=0;A<T;A++)C[w+A]=0;return}var k=P.glyphs[S],I=P.xOffsets[S],F=v.labelColor,z=F&&Q(F)==="object"&&"color"in F&&F.color?F.color:x.color,N=Ie(z),M=w;C[M++]=x.edgeIndex,C[M++]=(D=(R=this.edgeAttributeTexture)===null||R===void 0?void 0:R.getIndex(x.parentKey))!==null&&D!==void 0?D:0,C[M++]=x.size,C[M++]=I,C[M++]=k.advance,C[M++]=P.totalWidth,C[M++]=th(x.position),C[M++]=k.atlasWidth,C[M++]=k.atlasHeight,C[M++]=k.bearingX,C[M++]=-k.bearingY,C[M++]=k.atlasX,C[M++]=k.atlasY,C[M++]=k.atlasWidth,C[M++]=k.atlasHeight;var H=(E=v.labelMargin)!==null&&E!==void 0?E:x.margin;if(C[M++]=H,C[M++]=k.atlasIndex,C[M++]=N,h&&i){var W;if(typeof i.color==="string")W=i.color;else W=i.color.color||"#ffffff";C[M++]=Ie(W)}var X=new Set,V=G(l),Y;try{for(V.s();!(Y=V.n()).done;){var ve=Y.value,ce=G(ve.attributes),Ee;try{for(ce.s();!(Ee=ce.n()).done;){var Ue=Ee.value,at=Ue.name.startsWith("a_")?Ue.name.slice(2):Ue.name;if(at==="curvature")continue;if(!X.has(at)){X.add(at);for(var rt=0;rt<Ue.size;rt++)C[M++]=0}}}catch(He){ce.e(He)}finally{ce.f()}}}catch(He){V.e(He)}finally{V.f()}}},{key:"processEdgeLabel",value:function(y,x,_){if(this.prepareLabelGlyphs(y,_),this.edgeAttributeTexture&&!_.hidden&&_.text){this.edgeAttributeTexture.allocate(y);var S=this.packedAttributeData;ga(this.attrDescriptors,_.edgeAttributes,S,"",eh,0),this.edgeAttributeTexture.updateAllAttributes(y,S)}return pe(v,"processLabel",this,3)([y,x,_])}},{key:"updateAtlasTexture",value:function(){if(!this.atlasNeedsUpdate)return;var y=this.atlasManager.getTextures();if(y.length===0||!this.atlasTexture)return;Mo(this.normalProgram.gl,this.atlasTexture,y),this.atlasNeedsUpdate=!1}},{key:"setUniforms",value:function(y,x){var{gl:_,uniformLocations:S}=x,D=Er(this.atlasManager.getTextures());if(_.uniformMatrix3fv(S.u_matrix,!1,y.matrix),_.uniform1f(S.u_sizeRatio,y.sizeRatio),_.uniform1f(S.u_correctionRatio,y.correctionRatio),_.uniform1f(S.u_pixelRatio,y.pixelRatio),_.uniform1f(S.u_cameraAngle,y.cameraAngle),_.uniform1f(S.u_sdfBufferPixels,je.buffer),_.uniform2f(S.u_resolution,y.width,y.height),_.uniform2f(S.u_atlasSize,D[0],D[1]),_.uniform1f(S.u_gamma,this.gamma),_.uniform1f(S.u_sdfBuffer,this.sdfBuffer),_.activeTexture(_.TEXTURE0),_.bindTexture(_.TEXTURE_2D_ARRAY,this.atlasTexture),_.uniform1i(S.u_atlas,0),S.u_nodeDataTexture!==void 0)_.uniform1i(S.u_nodeDataTexture,y.nodeDataTextureUnit);if(S.u_nodeDataTextureWidth!==void 0)_.uniform1i(S.u_nodeDataTextureWidth,y.nodeDataTextureWidth);if(S.u_minNodeSize!==void 0)_.uniform1f(S.u_minNodeSize,y.minNodeSize*y.sizeRatio);if(S.u_edgeDataTexture!==void 0)_.uniform1i(S.u_edgeDataTexture,y.edgeDataTextureUnit);if(S.u_edgeDataTextureWidth!==void 0)_.uniform1i(S.u_edgeDataTextureWidth,y.edgeDataTextureWidth);if(S.u_edgeFrameTexture!==void 0)_.uniform1i(S.u_edgeFrameTexture,y.edgeFrameTextureUnit);if(S.u_edgeFrameTextureWidth!==void 0)_.uniform1i(S.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth);if(h&&i&&S.u_borderWidth!==void 0){var R=i.width/je.buffer*this.sdfBuffer;_.uniform1f(S.u_borderWidth,R)}if(this.edgeAttributeTexture&&S.u_edgeAttributeTexture!==void 0)this.edgeAttributeTexture.bind(ct),_.uniform1i(S.u_edgeAttributeTexture,ct),_.uniform1i(S.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),_.uniform1i(S.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem());if(d==="scaled"&&S.u_zoomSizeRatio!==void 0){var E=this.renderer.getSetting("zoomToSizeRatioFunction"),C=1/E(y.zoomRatio);_.uniform1f(S.u_zoomSizeRatio,C)}}},{key:"renderProgram",value:function(y,x){if(this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush(),this.updateAtlasTexture();if(this.edgeAttributeTexture)this.edgeAttributeTexture.upload();pe(v,"renderProgram",this,3)([y,x])}},{key:"registerFont",value:function(y){var x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",_=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:x,style:_})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(y,x){var _=x||this.defaultFontKey,S=G(y),D;try{for(S.s();!(D=S.n()).done;){var R=D.value;this.atlasManager.ensureGlyphs(R,_)}}catch(E){S.e(E)}finally{S.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(y,x){var _=x||this.defaultFontKey;if(this.atlasManager.ensureGlyphs(y,_),this.atlasManager.hasPendingGlyphs())this.atlasManager.flush();var S=0,D=G(y),R;try{for(D.s();!(R=D.n()).done;){var E=R.value,C=E.codePointAt(0);if(C===void 0)continue;var T=this.atlasManager.getGlyph(C,_);if(T)S+=T.advance}}catch(w){D.e(w)}finally{D.f()}return S}},{key:"measureLabel",value:function(y,x,_){var S=this.measureLabelAtlasWidth(y,_),D=x/je.fontSize;return{width:S*D,height:x,textHeight:x}}},{key:"kill",value:function(){var y=this.normalProgram.gl;if(this.refreshTimeout!==null)clearTimeout(this.refreshTimeout),this.refreshTimeout=null;if(this.atlasTexture)y.deleteTexture(this.atlasTexture),this.atlasTexture=null;if(this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;this.atlasManager.destroy(),this.labelGlyphCache.clear(),pe(v,"kill",this,3)([])}}])}(zo);return L(g,"labelColor",r),L(g,"labelMargin",o),new g(e,a,t)}function ah(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function qo(e,a,t,n,r,o,i){var s,l,d=Uo(n),{paths:c,layers:u,defaultHead:f,defaultTail:h}=d,p=[ah()].concat(j(d.extremities)),g={},m={};c.forEach(function(w,P){return g[w.name]=P}),p.forEach(function(w,P){return m[w.name]=P});var v=(s=m[f])!==null&&s!==void 0?s:0,b=(l=m[h])!==null&&l!==void 0?l:0,y=null,x=ze([].concat(j(c),j(u))),_=function(w){function P(A,k,I){var F;if(K(this,P),!y)y=So({paths:c,extremities:p,layers:u,antialias:r});F=ie(this,P,[A,k,I]),L(F,"layerLifecycles",new Map),L(F,"needsShaderRegeneration",!1),L(F,"edgeAttributeTexture",null),L(F,"layout",x),L(F,"attrDescriptors",[]),L(F,"lifecycleIndexOffset",c.length),F._pickingBuffer=k,F.edgeAttributeTexture=new ha(A,F.layout),F.packedAttributeData=new Float32Array(F.layout.floatsPerItem),u.forEach(function(N,M){if(N.lifecycle){var H={gl:A,renderer:{refresh:function(){return I.refresh()}},getUniformLocation:function(X){return A.getUniformLocation(F.normalProgram.program,X)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){I.refresh()}};F.layerLifecycles.set(M,N.lifecycle(H))}}),F.layerLifecycles.forEach(function(N){var M;return(M=N.init)===null||M===void 0?void 0:M.call(N)});var z=new Map;return F.layerLifecycles.forEach(function(N,M){if(N.getAttributeData)z.set(c.length+M,N)}),F.attrDescriptors=fa([].concat(j(c),j(u)),F.layout,z),F}return oe(P,w),Z(P,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(k,I,F){var z=k,N=0,M=v,H=b,W=I?z.selfLoopPath:F&&z.parallelPath?z.parallelPath:z.path;if(W&&g[W]!==void 0)N=g[W];if(z.head&&z.head!=="none"&&m[z.head]!==void 0)M=m[z.head];if(z.tail&&z.tail!=="none"&&m[z.tail]!==void 0)H=m[z.tail];var X=p[M],V=p[H];return{pathId:N,headId:M,tailId:H,headLengthRatio:!$e(X.length)?X.length:0,tailLengthRatio:!$e(V.length)?V.length:0}}},{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,I=k.TRIANGLE_STRIP,F=I,z=y;return{VERTICES:z.verticesPerEdge,VERTEX_SHADER_SOURCE:z.vertexShader,FRAGMENT_SHADER_SOURCE:z.fragmentShader,METHOD:F,UNIFORMS:z.uniforms,ATTRIBUTES:z.attributes,CONSTANT_ATTRIBUTES:z.constantAttributes,CONSTANT_DATA:z.constantData}}},{key:"maybeRegenerateShaders",value:function(){var k=this;if(!this.needsShaderRegeneration)return;this.needsShaderRegeneration=!1;var I=u.map(function(X,V){var Y=k.layerLifecycles.get(V);if(Y!==null&&Y!==void 0&&Y.regenerate)return Y.regenerate();return X});y=So({paths:c,extremities:p,layers:I,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,z=this.normalProgram,{program:N,buffer:M,vertexShader:H,fragmentShader:W}=z;F.deleteProgram(N),F.deleteBuffer(M),F.deleteShader(H),F.deleteShader(W),this.normalProgram=this.getProgramInfo("normal",F,y.vertexShader,y.fragmentShader,this._pickingBuffer)}},{key:"process",value:function(k,I,F,z,N,M){var H=I*this.STRIDE;if(N.visibility==="hidden"||F.visibility==="hidden"||z.visibility==="hidden"){for(var W=H+this.STRIDE;H<W;H++)this.floats[H]=0;this.floats[I*this.STRIDE]=Po;return}this.processVisibleItem(Ht(k),H,F,z,N,M)}},{key:"processVisibleItem",value:function(k,I,F,z,N,M){var H,W=this.floats,X=this.ints;W[I++]=M,W[I++]=Ie(N.color),X[I++]=k,W[I++]=(H=N.opacity)!==null&&H!==void 0?H:1;var V=this.packedAttributeData;ga(this.attrDescriptors,N,V,N.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(M,V)}},{key:"setUniforms",value:function(k,I){var F=this,{gl:z,uniformLocations:N}=I;if(N.u_matrix)z.uniformMatrix3fv(N.u_matrix,!1,k.matrix);if(N.u_sizeRatio)z.uniform1f(N.u_sizeRatio,k.sizeRatio);if(N.u_correctionRatio)z.uniform1f(N.u_correctionRatio,k.correctionRatio);if(N.u_zoomRatio)z.uniform1f(N.u_zoomRatio,k.zoomRatio);if(N.u_pixelRatio)z.uniform1f(N.u_pixelRatio,k.pixelRatio);if(N.u_cameraAngle)z.uniform1f(N.u_cameraAngle,k.cameraAngle);if(N.u_feather)z.uniform1f(N.u_feather,k.antiAliasingFeather);if(N.u_minEdgeThickness)z.uniform1f(N.u_minEdgeThickness,k.minEdgeThickness);if(N.u_pickingPadding)z.uniform1f(N.u_pickingPadding,k.edgePickingPadding);if(N.u_nodeDataTexture)z.uniform1i(N.u_nodeDataTexture,k.nodeDataTextureUnit);if(N.u_nodeDataTextureWidth)z.uniform1i(N.u_nodeDataTextureWidth,k.nodeDataTextureWidth);if(N.u_minNodeSize)z.uniform1f(N.u_minNodeSize,k.minNodeSize*k.sizeRatio);if(N.u_edgeDataTexture)z.uniform1i(N.u_edgeDataTexture,k.edgeDataTextureUnit);if(N.u_edgeDataTextureWidth)z.uniform1i(N.u_edgeDataTextureWidth,k.edgeDataTextureWidth);if(N.u_edgeFrameTexture)z.uniform1i(N.u_edgeFrameTexture,k.edgeFrameTextureUnit);if(N.u_edgeFrameTextureWidth)z.uniform1i(N.u_edgeFrameTextureWidth,k.edgeFrameTextureWidth);if(this.edgeAttributeTexture&&this.layout.floatsPerItem>0){if(this.edgeAttributeTexture.bind(ct),N.u_edgeAttributeTexture)z.uniform1i(N.u_edgeAttributeTexture,ct);if(N.u_edgeAttributeTextureWidth)z.uniform1i(N.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth());if(N.u_edgeAttributeTexelsPerEdge)z.uniform1i(N.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())}var M=new Set;c.forEach(function(H){H.uniforms.forEach(function(W){if(M.has(W.name))return;M.add(W.name),F.setTypedUniform(W,I)})}),p.forEach(function(H){H.uniforms.forEach(function(W){if(M.has(W.name))return;M.add(W.name),F.setTypedUniform(W,I)})}),u.forEach(function(H){H.uniforms.forEach(function(W){if(M.has(W.name))return;M.add(W.name),F.setTypedUniform(W,I)})})}},{key:"render",value:function(k,I,F){this.maybeRegenerateShaders(),pe(P,"render",this,3)([k,I,F])}},{key:"renderProgram",value:function(k,I){this.layerLifecycles.forEach(function(F){var z;return(z=F.beforeRender)===null||z===void 0?void 0:z.call(F)}),pe(P,"renderProgram",this,3)([k,I])}},{key:"uploadAttributeTexture",value:function(){if(this.edgeAttributeTexture&&this.layout.floatsPerItem>0)this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){if(this.layerLifecycles.forEach(function(k){var I;return(I=k.kill)===null||I===void 0?void 0:I.call(k)}),this.edgeAttributeTexture)this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null;pe(P,"kill",this,3)([])}}])}(Rt),S=p[v],D=p[b],R=O({paths:c,headLengthRatio:!$e(S.length)?S.length:0,tailLengthRatio:!$e(D.length)?D.length:0},n.label),E=jo(R),C=function(){return{labelProgram:nh(e,null,t,R),labelBackgroundProgram:qc(e,a,t,{shaderConfig:E})}},T=new Gc(e,{paths:c,extremities:p,layers:u,nodeShapes:o,nodeLayers:i});return{edgeProgram:new _(e,null,t),createLabelPrograms:C,framePass:T}}function rh(e){return Q(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function ih(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function oh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function sh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function lh(e){return Q(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function dh(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function uh(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function ch(e){return Q(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function hh(e){if(rh(e))return e;if(dh(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function fh(e){if(ih(e))return e;if(ji(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function gh(e){if(oh(e))return e;if(uh(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function ph(e){if(lh(e))return e;if(qi(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function vh(e){if(sh(e))return e;if(ch(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function Xo(e){var a,t,n=(a=e===null||e===void 0?void 0:e.shapes)!==null&&a!==void 0?a:fn.shapes,r=(t=e===null||e===void 0?void 0:e.layers)!==null&&t!==void 0?t:fn.layers,o=n.map(hh),i=r.map(fh);if(o.length===0)throw Error("At least one node shape must be specified.");if(i.length===0)throw Error("At least one node layer must be specified.");return{shapes:o,layers:i}}function mh(e){var a,t,n,r=(a=e===null||e===void 0?void 0:e.paths)!==null&&a!==void 0?a:$t.paths,o=(t=e===null||e===void 0?void 0:e.extremities)!==null&&t!==void 0?t:$t.extremities,i=(n=e===null||e===void 0?void 0:e.layers)!==null&&n!==void 0?n:$t.layers,s=r.map(gh),l=o.map(vh).filter(function(c){return c!==null}),d=i.map(ph);if(s.length===0)throw Error("At least one edge path must be specified.");if(d.length===0)throw Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function Yo(e,a){var t={},n=G(e),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(o.variables)Object.assign(t,o.variables)}}catch(i){n.e(i)}finally{n.f()}return Object.assign(t,a||{}),t}function Ko(e,a,t,n,r){var o=Xo(n),{shapes:i,layers:s}=o,l=Yo(i,n===null||n===void 0?void 0:n.variables),d=Oo(e,a,t,{shapes:i,layers:s,label:n===null||n===void 0?void 0:n.label,backdrop:n===null||n===void 0?void 0:n.backdrop,labelAttachments:n===null||n===void 0?void 0:n.labelAttachments},r);return O(O({},d),{},{variables:l})}function Zo(e,a,t,n,r,o){var i=mh(n),{paths:s,extremities:l,layers:d}=i,c=Xo(o),{shapes:u,layers:f}=c,h=Yo(s,n===null||n===void 0?void 0:n.variables),p=qo(e,a,t,{paths:s,extremities:l,layers:d,defaultHead:n===null||n===void 0?void 0:n.defaultHead,defaultTail:n===null||n===void 0?void 0:n.defaultTail,label:n===null||n===void 0?void 0:n.label},r,u,f);return O(O({},p),{},{variables:h,paths:s})}var bh=2;function Qo(e,a,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:bh,r=a.canvas,{width:o,height:i}=r,{x:s,y:l,rowHeight:d,maxRowWidth:c}=t,u={},f=[],h=G(e),p;try{for(h.s();!(p=h.n()).done;){var g=p.value,m=g.width+n,v=g.height+n,b=s+m>o,y=b?l+d:l;if(m>o||y+v>i){f.push(g);continue}if(b)c=Math.max(c,s),s=0,l+=d,d=v;g.draw(a,s,l),u[g.key]={x:s,y:l,width:g.width,height:g.height},s+=m,d=Math.max(d,v)}}catch(x){h.e(x)}finally{h.f()}return c=Math.max(c,s),{atlas:u,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:c},remaining:f}}function we(e,a,t,n){var r=Object.defineProperty;try{r({},"",{})}catch(o){r=0}we=function(o,i,s,l){function d(c,u){we(o,c,function(f){return this._invoke(c,u,f)})}i?r?r(o,i,{value:s,enumerable:!l,configurable:!l,writable:!l}):o[i]=s:(d("next",0),d("throw",1),d("return",2))},we(e,a,t,n)}function Re(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var e,a,t=typeof Symbol=="function"?Symbol:{},n=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function o(h,p,g,m){var v=p&&p.prototype instanceof s?p:s,b=Object.create(v.prototype);return we(b,"_invoke",function(y,x,_){var S,D,R,E=0,C=_||[],T=!1,w={p:0,n:0,v:e,a:P,f:P.bind(e,4),d:function(A,k){return S=A,D=0,R=e,w.n=k,i}};function P(A,k){for(D=A,R=k,a=0;!T&&E&&!I&&a<C.length;a++){var I,F=C[a],z=w.p,N=F[2];A>3?(I=N===k)&&(R=F[(D=F[4])?5:(D=3,3)],F[4]=F[5]=e):F[0]<=z&&((I=A<2&&z<F[1])?(D=0,w.v=k,w.n=F[1]):z<N&&(I=A<3||F[0]>k||k>N)&&(F[4]=A,F[5]=k,w.n=N,D=0))}if(I||A>1)return i;throw T=!0,k}return function(A,k,I){if(E>1)throw TypeError("Generator is already running");for(T&&k===1&&P(k,I),D=k,R=I;(a=D<2?e:R)||!T;){S||(D?(D>1&&(w.n=D<3?-1:R),P(D,R)):w.v=R);try{if(E=2,S){if(D||(A="next"),a=S[A]){if(!(a=a.call(S,R)))throw TypeError("iterator result is not an object");if(!a.done)return a;R=a.value,D<2&&(D=0)}else D===1&&(a=S.return)&&a.call(S),D<2&&(R=TypeError("The iterator does not provide a '"+A+"' method"),D=1);S=e}else if((a=(T=w.n<0)?R:y.call(x,w))!==i)break}catch(F){S=e,D=1,R=F}finally{E=1}}return{value:a,done:T}}}(h,g,m),!0),b}var i={};function s(){}function l(){}function d(){}a=Object.getPrototypeOf;var c=[][n]?a(a([][n]())):(we(a={},n,function(){return this}),a),u=d.prototype=s.prototype=Object.create(c);function f(h){return Object.setPrototypeOf?Object.setPrototypeOf(h,d):(h.__proto__=d,we(h,r,"GeneratorFunction")),h.prototype=Object.create(u),h}return l.prototype=d,we(u,"constructor",d),we(d,"constructor",l),l.displayName="GeneratorFunction",we(d,r,"GeneratorFunction"),we(u),we(u,r,"Generator"),we(u,n,function(){return this}),we(u,"toString",function(){return"[object Generator]"}),(Re=function(){return{w:o,m:f}})()}function Jo(e,a,t,n,r,o,i){try{var s=e[o](i),l=s.value}catch(d){return void t(d)}s.done?a(l):Promise.resolve(l).then(n,r)}function Jt(e){return function(){var a=this,t=arguments;return new Promise(function(n,r){var o=e.apply(a,t);function i(l){Jo(o,n,r,i,s,"next",l)}function s(l){Jo(o,n,r,i,s,"throw",l)}i(void 0)})}}var va=new Map,es=!1;function yh(e){return new Promise(function(a,t){var n=new FileReader;n.onload=function(){return a(n.result)},n.onerror=t,n.readAsDataURL(e)})}function xh(e){if(!va.has(e)){var a=fetch(e).then(function(t){return t.blob()}).then(yh).catch(function(){return va.delete(e),null});va.set(e,a)}return va.get(e)}function _h(e){return Ar.apply(this,arguments)}function Ar(){return Ar=Jt(Re().m(function e(a){var t,n,r;return Re().w(function(o){while(!0)switch(o.n){case 0:return t=document.createElement("div"),t.innerHTML=a,n=Array.from(t.querySelectorAll("img[src]")),r=n.filter(function(i){return!i.getAttribute("src").startsWith("data:")}),o.n=1,Promise.all(r.map(function(){var i=Jt(Re().m(function s(l){var d;return Re().w(function(c){while(!0)switch(c.n){case 0:return c.n=1,xh(l.getAttribute("src"));case 1:if(d=c.v,d)l.setAttribute("src",d);case 2:return c.a(2)}},s)}));return function(s){return i.apply(this,arguments)}}()));case 1:return o.a(2,t.innerHTML)}},e)})),Ar.apply(this,arguments)}function ts(e){return Dr.apply(this,arguments)}function Dr(){return Dr=Jt(Re().m(function e(a){var t,n,r,o,i,s,l,d,c,u,f,h,p,g=arguments;return Re().w(function(m){while(!0)switch(m.n){case 0:if(t=g.length>1&&g[1]!==void 0?g[1]:1,n=a instanceof SVGElement?new XMLSerializer().serializeToString(a):a,r=new DOMParser,o=r.parseFromString(n,"image/svg+xml"),i=o.querySelector("svg"),i){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(i.getAttribute("width")||""),l=parseFloat(i.getAttribute("height")||""),!(s>0)||!(l>0)){if(d=i.getAttribute("viewBox"),d)c=d.trim().split(/[\s,]+/),s=parseFloat(c[2]),l=parseFloat(c[3])}if(!(!(s>0)||!(l>0))){m.n=2;break}return m.a(2,null);case 2:return u=Math.ceil(s*t),f=Math.ceil(l*t),h=new Blob([n],{type:"image/svg+xml"}),p=URL.createObjectURL(h),m.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var y=document.createElement("canvas");y.width=u,y.height=f,y.getContext("2d").drawImage(b,0,0,u,f),URL.revokeObjectURL(p);try{y.getContext("2d").getImageData(0,0,1,1)}catch(x){if(x instanceof DOMException&&x.name==="SecurityError"){if(!es)es=!0;v(null);return}throw x}v(y)},b.onerror=function(){URL.revokeObjectURL(p),v(null)},b.src=p}))}},e)})),Dr.apply(this,arguments)}function Th(e,a){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(a?"<style>".concat(a,"</style>"):"")+e,document.body.appendChild(t);var n=t.getBoundingClientRect(),{width:r,height:o}=n;return document.body.removeChild(t),{width:Math.ceil(r),height:Math.ceil(o)}}function Sh(e,a,t,n){return Lr.apply(this,arguments)}function Lr(){return Lr=Jt(Re().m(function e(a,t,n,r){var o,i,s,l,d,c,u,f,h=arguments;return Re().w(function(p){while(!0)switch(p.n){case 0:return o=h.length>4&&h[4]!==void 0?h[4]:1,i=a instanceof HTMLElement?a.outerHTML:a,p.n=1,_h(i);case 1:if(s=p.v,n==null||r==null)l=Th(s,t),n=n!==null&&n!==void 0?n:l.width,r=r!==null&&r!==void 0?r:l.height;return d=Math.ceil(n*o),c=Math.ceil(r*o),u=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(c,'" viewBox="0 0 ').concat(n," ").concat(r,'">')+'<foreignObject width="'.concat(n,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(u).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,ts(f,1))}},e)})),Lr.apply(this,arguments)}function Eh(e){return kr.apply(this,arguments)}function kr(){return kr=Jt(Re().m(function e(a){var t,n=arguments,r;return Re().w(function(o){while(!0)switch(o.n){case 0:t=n.length>1&&n[1]!==void 0?n[1]:1,r=a.type,o.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return o.a(2,a.canvas);case 2:return o.a(2,ts(a.svg,t));case 3:return o.a(2,Sh(a.html,a.css,a.width,a.height,t));case 4:return o.a(2)}},e)})),kr.apply(this,arguments)}var ma=2048,ns=function(){function e(a,t,n){K(this,e),L(this,"cache",new Map),L(this,"pending",new Set),L(this,"atlas",{}),L(this,"glTexture",null),L(this,"dirty",!0),this.gl=a,this.renderers=t,this.scheduleRender=n,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=ma,this.packCanvas.height=ma,this.packCtx=this.packCanvas.getContext("2d")}return Z(e,[{key:"renderAttachment",value:function(t,n,r){var o=this,i="".concat(t,":").concat(n);if(this.cache.has(i)||this.pending.has(i))return;var s=this.renderers[n];if(!s)return;var l=s(r);if(!l)return;this.pending.add(i);var d=r.pixelRatio;Promise.resolve(l).then(function(){var c=Jt(Re().m(function u(f){var h;return Re().w(function(p){while(!0)switch(p.n){case 0:if(o.pending.has(i)){p.n=1;break}return p.a(2);case 1:if(o.pending.delete(i),f){p.n=2;break}return p.a(2);case 2:return p.n=3,Eh(f,d);case 3:if(h=p.v,!(!h||h.width===0||h.height===0)){p.n=4;break}return p.a(2);case 4:o.cache.set(i,{image:h,width:h.width,height:h.height}),o.dirty=!0,o.scheduleRender();case 5:return p.a(2)}},u)}));return function(u){return c.apply(this,arguments)}}())}},{key:"regenerateAtlas",value:function(){if(!this.dirty)return;this.dirty=!1;var t=[];if(this.cache.forEach(function(d,c){t.push({key:c,width:d.width,height:d.height,draw:function(f,h,p){f.drawImage(d.image,h,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var n={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,ma,ma);var r=Qo(t,this.packCtx,n),{atlas:o,remaining:i}=r;if(this.atlas=o,i.length>0);this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Sn),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}},{key:"bindTexture",value:function(t){if(!this.glTexture)return;var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.glTexture)}},{key:"getEntry",value:function(t,n){var r="".concat(t,":").concat(n);return this.atlas[r]||null}},{key:"invalidateNode",value:function(t){var n="".concat(t,":"),r=G(this.cache.keys()),o;try{for(r.s();!(o=r.n()).done;){var i=o.value;if(i.startsWith(n))this.cache.delete(i),this.dirty=!0}}catch(c){r.e(c)}finally{r.f()}var s=G(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(d.startsWith(n))this.pending.delete(d)}}catch(c){s.e(c)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){if(this.glTexture)this.gl.deleteTexture(this.glTexture),this.glTexture=null}}])}(),as=function(){function e(a){K(this,e),L(this,"buckets",new Map),L(this,"keyDepth",new Map);var t=G(a),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;this.buckets.set(r,new Set)}}catch(o){t.e(o)}finally{t.f()}}return Z(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,n){var r,o=this.keyDepth.get(t);if(o===n)return;var i=this.buckets.get(n);if(!i)throw Error('Sigma: "'.concat(n,'" is not a declared depth layer'));if(o!==void 0)(r=this.buckets.get(o))===null||r===void 0||r.delete(t);i.add(t),this.keyDepth.set(t,n)}},{key:"remove",value:function(t){var n=this.keyDepth.get(t);if(n===void 0)return;this.buckets.get(n).delete(t),this.keyDepth.delete(t)}},{key:"clearAll",value:function(){var t=G(this.buckets.values()),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;r.clear()}}catch(o){t.e(o)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,n){var r=this.buckets.get(t);if(!r||r.size===0)return[];var o=j(r),i=!1,s=n(o[0]);for(var l=1,d=o.length;l<d;l++)if(n(o[l])!==s){i=!0;break}if(i)o.sort(function(c,u){return n(c)-n(u)});return o}}])}(),rs=function(e){function a(t,n){return K(this,a),ie(this,a,[t,2,n])}return oe(a,e),Z(a,[{key:"updateNode",value:function(n,r,o,i,s,l,d,c){var u=this.indexMap.get(n);if(u===void 0)throw Error('Node "'.concat(n,'" not allocated in NodeDataTexture'));var f=st(c),h=J(f,4),p=h[0],g=h[1],m=h[2],v=h[3],b=u*2*4;this.data[b]=r,this.data[b+1]=o,this.data[b+2]=i,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=d,this.data[b+6]=p*65536+g*256+m,this.data[b+7]=v/255,this.markDirty(u)}}])}(ca),wh=1024,Rh=1.5,Cr=function(){function e(a,t){var n;if(K(this,e),L(this,"texture",null),L(this,"framebuffer",null),!a.getExtension("EXT_color_buffer_float"))throw Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=a,this.maxTextureSize=a.getParameter(a.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((n=t.initialCapacity)!==null&&n!==void 0?n:wh);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return Z(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var n=Math.min(t,this.maxTextureSize),r=Math.ceil(t/n);return{width:n,height:r}}},{key:"create",value:function(){var t=this.gl,n=this.channels===1?t.R32F:t.RGBA32F,r=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,n,this.textureWidth,this.textureHeight,0,r,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(t<=this.capacity)return;var n=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Rh));var r=this.computeDimensions(this.capacity);if(this.textureWidth=r.width,this.textureHeight=r.height,this.texture)n.deleteTexture(this.texture);if(this.framebuffer)n.deleteFramebuffer(this.framebuffer);this.create()}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;if(this.texture)t.deleteTexture(this.texture),this.texture=null;if(this.framebuffer)t.deleteFramebuffer(this.framebuffer),this.framebuffer=null}}])}(),is=function(e){function a(t,n){return K(this,a),ie(this,a,[t,2,n])}return oe(a,e),Z(a,[{key:"setExtremities",value:function(n,r,o){var i=n*this.TEXELS_PER_ITEM*4;this.data[i+0]=r,this.data[i+1]=o,this.markDirty(n)}},{key:"getSourceIndex",value:function(n){return this.data[n*this.TEXELS_PER_ITEM*4]}},{key:"getTargetIndex",value:function(n){return this.data[n*this.TEXELS_PER_ITEM*4+1]}},{key:"updateEdge",value:function(n,r,o,i){var s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:0,d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,c=n*this.TEXELS_PER_ITEM*4;this.data[c+2]=r,this.data[c+3]=0,this.data[c+4]=o,this.data[c+5]=i,this.data[c+6]=s,this.data[c+7]=(l&15)<<4|d&15,this.markDirty(n)}}])}(ca);var Fp=ka(Jn());function Ah(e,a){if(e==null)return{};var t={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(a.indexOf(n)!==-1)continue;t[n]=e[n]}return t}function os(e,a){if(e==null)return{};var t,n,r=Ah(e,a);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(n=0;n<o.length;n++)t=o[n],a.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}var Dh=["factor"],Lh=["factor"],ss=1.5,Pr={x:0.5,y:0.5,angle:0,ratio:1},ls=function(e){function a(){var t;K(this,a);for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o];return t=ie(this,a,j(r)),L(t,"minRatio",null),L(t,"maxRatio",null),L(t,"enabled",!0),L(t,"enabledZooming",!0),L(t,"enabledPanning",!0),L(t,"enabledRotation",!0),L(t,"constrainState",null),L(t,"state",O({},Pr)),L(t,"previousState",O({},Pr)),L(t,"nextFrame",null),L(t,"currentAnimationFrom",null),L(t,"currentAnimationTo",null),L(t,"animationCallback",null),t}return oe(a,e),Z(a,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return O({},this.state)}},{key:"getPreviousState",value:function(){return O({},this.previousState)}},{key:"getBoundedRatio",value:function(n){var r=n;if(typeof this.minRatio==="number")r=Math.max(r,this.minRatio);if(typeof this.maxRatio==="number")r=Math.min(r,this.maxRatio);return r}},{key:"validateState",value:function(n){var r=this.getState();if(this.enabledPanning&&typeof n.x==="number")r.x=n.x;if(this.enabledPanning&&typeof n.y==="number")r.y=n.y;if(this.enabledZooming&&typeof n.ratio==="number")r.ratio=this.getBoundedRatio(n.ratio);if(this.enabledRotation&&typeof n.angle==="number")r.angle=n.angle;return this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(n){if(!this.enabled)return this;var r=this.validateState(n);if(lo(this.state,r))return this;return this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this}},{key:"updateState",value:function(n){return this.setState(n(this.getState())),this}},{key:"animate",value:function(n,r){var o=this;if(!this.enabled)return Promise.resolve();return new Promise(function(i){return o.runAnimation(n,O(O({},ho),r),i)})}},{key:"cancelAnimation",value:function(){if(this.nextFrame!==null)cancelAnimationFrame(this.nextFrame),this.nextFrame=null;return this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=n.factor,o=r===void 0?ss:r,i=os(n,Dh);return this.animate({ratio:this.ratio/o},i)}},{key:"zoomOut",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=n.factor,o=r===void 0?ss:r,i=os(n,Lh);return this.animate({ratio:this.ratio*o},i)}},{key:"reset",value:function(n){return this.animate(Pr,n)}},{key:"runAnimation",value:function(n,r,o){var i=this,s=Yn(r.easing),l=Date.now(),d=this.getState(),c=this.validateState(n),u=function(){if(!i.enabled){i.cancelAnimation();return}var h=r.duration>0?(Date.now()-l)/r.duration:1;if(h>=1){i.nextFrame=null,i.setState(c),i.resolveAnimation(),i.emitAnimationEnd(!0);return}var p=s(h);i.setState({x:d.x+(c.x-d.x)*p,y:d.y+(c.y-d.y)*p,angle:d.angle+(c.angle-d.angle)*p,ratio:d.ratio+(c.ratio-d.ratio)*p}),i.nextFrame=requestAnimationFrame(u)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=c,this.animationCallback=o,this.emit("animationStart",{from:d,to:c}),u()}},{key:"resolveAnimation",value:function(){var n=this.animationCallback;if(this.animationCallback=null,n)n()}},{key:"emitAnimationEnd",value:function(n){var r=this.currentAnimationFrom,o=this.currentAnimationTo;if(!r||!o)return;this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:o,completed:n})}}],[{key:"from",value:function(n){var r=new a;return r.setState(n)}}])}(pn);function Ae(e,a){var t=a.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function qe(e,a){var t=O(O({},Ae(e,a)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function At(e){var a="x"in e?e:O(O({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,a.sigmaDefaultPrevented=!0}});return a}function kh(e,a){var t=qe(e,a);return t.delta=Ss(e),t}var Ch=2;function xa(e){var a=[];for(var t=0,n=Math.min(e.length,Ch);t<n;t++)a.push(e[t]);return a}function wn(e,a,t){var n={touches:xa(e.touches).map(function(r){return Ae(r,t)}),previousTouches:a.map(function(r){return Ae(r,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e};return n}function Ss(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw Error("Captor: could not extract delta from event.")}var Es=function(e){function a(t,n){var r;return K(this,a),r=ie(this,a),r.container=t,r.renderer=n,r}return oe(a,e),Z(a)}(pn),Ph=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Ih=Ph.reduce(function(e,a){return O(O({},e),{},L({},a,na[a]))},{});function Rn(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var Fh=function(e){function a(t,n){var r;return K(this,a),r=ie(this,a,[t,n]),L(r,"enabled",!0),L(r,"draggedEvents",0),L(r,"downStartTime",null),L(r,"lastMouseX",null),L(r,"lastMouseY",null),L(r,"isMouseDown",!1),L(r,"isMoving",!1),L(r,"isPanningStage",!1),L(r,"movingTimeout",null),L(r,"startCameraState",null),L(r,"clicks",0),L(r,"doubleClickTimeout",null),L(r,"isRightMouseDown",!1),L(r,"startRotationAngle",null),L(r,"startCameraAngle",null),L(r,"currentWheelDirection",0),L(r,"lastWheelAnimationId",0),L(r,"settings",Ih),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),t.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",r.handleDown,{capture:!1}),t.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",r.handleLeave,{capture:!1}),t.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return oe(a,e),Z(a,[{key:"kill",value:function(){var n=this.container;n.removeEventListener("contextmenu",this.handleRightClick),n.removeEventListener("pointerdown",this.handleDown),n.removeEventListener("wheel",this.handleWheel),n.removeEventListener("pointerleave",this.handleLeave),n.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(n){var r=this;if(!this.enabled)return;if(this.clicks++,this.clicks===2){if(this.clicks=0,typeof this.doubleClickTimeout==="number")clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null;return this.handleDoubleClick(n)}if(setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance)this.emit("click",qe(n,this.container))}},{key:"handleRightClick",value:function(n){if(!this.enabled)return;if(this.settings.enableCameraMouseRotation)n.preventDefault();this.emit("rightClick",qe(n,this.container))}},{key:"handleDoubleClick",value:function(n){if(!this.enabled)return;n.preventDefault(),n.stopPropagation();var r=qe(n,this.container);if(this.emit("doubleClick",r),r.sigmaDefaultPrevented)return;var o=this.renderer.getCamera(),i=o.getBoundedRatio(o.getState().ratio/this.settings.doubleClickZoomingRatio);o.animate(this.renderer.getViewportZoomedState(Ae(n,this.container),i),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}},{key:"handleDown",value:function(n){if(!this.enabled||Rn(n))return;if(n.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Ae(n,this.container),{x:o,y:i}=r;this.lastMouseX=o,this.lastMouseY=i,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(n.button===2&&this.settings.enableCameraMouseRotation){var s=Ae(n,this.container),{x:l,y:d}=s,c=this.container.offsetWidth/2,u=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-u,l-c),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",qe(n,this.container))}},{key:"handleUp",value:function(n){var r=this;if(!this.enabled||Rn(n)||!this.isMouseDown&&!this.isRightMouseDown)return;if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",qe(n,this.container));return}var o=this.renderer.getCamera();if(this.isMouseDown=!1,this.isPanningStage)this.isPanningStage=!1,this.renderer._setPanning(!1);if(typeof this.movingTimeout==="number")clearTimeout(this.movingTimeout),this.movingTimeout=null;var i=Ae(n,this.container),{x:s,y:l}=i,d=o.getState(),c=o.getPreviousState();if(this.isMoving)o.animate({x:d.x+this.settings.inertiaRatio*(d.x-c.x),y:d.y+this.settings.inertiaRatio*(d.y-c.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"});else if(this.lastMouseX!==s||this.lastMouseY!==l)o.setState({x:d.x,y:d.y});if(this.isMoving=!1,setTimeout(function(){var u=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");if(u&&f)r.renderer.refresh()},0),this.emit("mouseup",qe(n,this.container)),n.target===this.container||n.composedPath()[0]===this.container)this.handleClick(n)}},{key:"handleMove",value:function(n){var r=this;if(!this.enabled||Rn(n))return;var o=qe(n,this.container);if(this.emit("mousemovebody",o),n.target===this.container||n.composedPath()[0]===this.container)this.emit("mousemove",o);if(this.isMouseDown)this.draggedEvents++;if(o.sigmaDefaultPrevented)return;if(this.isMouseDown){if(this.isMoving=!0,typeof this.movingTimeout==="number")clearTimeout(this.movingTimeout);this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var i=this.renderer.getCamera(),s=Ae(n,this.container),{x:l,y:d}=s,c=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),u=this.renderer.viewportToFramedGraph({x:l,y:d}),f=c.x-u.x,h=c.y-u.y,p=i.getState(),g=p.x+f,m=p.y+h;if(!this.isPanningStage)this.isPanningStage=!0,this.renderer._setPanning(!0);i.setState({x:g,y:m}),this.lastMouseX=l,this.lastMouseY=d,n.preventDefault(),n.stopPropagation()}if(this.isRightMouseDown){var v=Ae(n,this.container),{x:b,y}=v,x=this.container.offsetWidth/2,_=this.container.offsetHeight/2,S=Math.atan2(y-_,b-x),D=S-this.startRotationAngle,R=this.renderer.getCamera();R.setState({angle:this.startCameraAngle+D}),n.preventDefault(),n.stopPropagation()}}},{key:"handleLeave",value:function(n){if(Rn(n))return;this.emit("mouseleave",qe(n,this.container))}},{key:"handleEnter",value:function(n){if(Rn(n))return;this.emit("mouseenter",qe(n,this.container))}},{key:"handleWheel",value:function(n){var r=this,o=this.renderer.getCamera();if(!this.enabled||!o.enabledZooming)return;var i=kh(n,this.container);if(this.emit("wheel",i),i.sigmaDefaultPrevented)return;var s=this.settings.gestureTarget;if(s==="page")return;if(s==="shared"&&!n.ctrlKey&&!n.metaKey){this.renderer._showGestureHint("wheel");return}var l=Ss(n);if(!l)return;n.preventDefault(),n.stopPropagation();var d=o.getState().ratio,c=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,u=o.getBoundedRatio(d*c),f=l>0?1:-1,h=Date.now();if(d===u)return;if(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&h-this.lastWheelTriggerTime<this.settings.zoomDuration/5)return;var p=++this.lastWheelAnimationId;o.animate(this.renderer.getViewportZoomedState(Ae(n,this.container),u),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){if(r.lastWheelAnimationId===p)r.currentWheelDirection=0}),this.currentWheelDirection=f,this.lastWheelTriggerTime=h}},{key:"setSettings",value:function(n){this.settings=n}}])}(Es),zh=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Nh=zh.reduce(function(e,a){return O(O({},e),{},L({},a,na[a]))},{}),Mh=function(e){function a(t,n){var r;return K(this,a),r=ie(this,a,[t,n]),L(r,"enabled",!0),L(r,"isMoving",!1),L(r,"hasMoved",!1),L(r,"isPanningStage",!1),L(r,"isZoomingStage",!1),L(r,"touchMode",0),L(r,"startTouchesPositions",[]),L(r,"lastTouches",[]),L(r,"lastTap",null),L(r,"settings",Nh),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),t.addEventListener("touchstart",r.handleStart,{capture:!1}),t.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return oe(a,e),Z(a,[{key:"kill",value:function(){var n=this.container;n.removeEventListener("touchstart",this.handleStart),n.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(n){var r=this.settings.gestureTarget;if(r==="graph")return!0;if(r==="page")return!1;return n>=2}},{key:"syncStageFlags",value:function(){var n=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;if(n!==this.isPanningStage)this.isPanningStage=n,this.renderer._setPanning(n);if(r!==this.isZoomingStage)this.isZoomingStage=r,this.renderer._setZooming(r)}},{key:"handleStart",value:function(n){var r=this;if(!this.enabled)return;var o=xa(n.touches);if(this.touchMode=o.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=o.map(function(h){return Ae(h,r.container)}),this.touchMode===2){var i=J(this.startTouchesPositions,2),s=i[0],{x:l,y:d}=s,c=i[1],{x:u,y:f}=c;this.startTouchesAngle=Math.atan2(f-d,u-l),this.startTouchesDistance=Math.sqrt(Math.pow(u-l,2)+Math.pow(f-d,2))}if(this.syncStageFlags(),this.emit("touchdown",wn(n,this.lastTouches,this.container)),this.lastTouches=o,this.lastTouchesPositions=this.startTouchesPositions,n.cancelable&&(this.doesCapture(n.touches.length)||this.renderer._hasNodeDrag()))n.preventDefault()}},{key:"handleLeave",value:function(n){if(!this.enabled||!this.startTouchesPositions.length)return;if(n.cancelable&&this.doesCapture(this.touchMode))n.preventDefault();if(this.movingTimeout)this.isMoving=!1,clearTimeout(this.movingTimeout);switch(this.touchMode){case 2:if(n.touches.length===1){this.handleStart(n);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),o=r.getState(),i=r.getPreviousState();r.animate({x:o.x+this.settings.inertiaRatio*(o.x-i.x),y:o.y+this.settings.inertiaRatio*(o.y-i.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",wn(n,this.lastTouches,this.container)),!n.touches.length){var s=Ae(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!n.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var c=wn(n,this.lastTouches,this.container);if(this.emit("doubletap",c),this.lastTap=null,!c.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var u=this.renderer.getCamera(),f=u.getBoundedRatio(u.getState().ratio/this.settings.doubleClickZoomingRatio);u.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var h=wn(n,this.lastTouches,this.container);this.emit("tap",h),this.lastTap={time:Date.now(),position:h.touches[0]||h.previousTouches[0]}}}this.lastTouches=xa(n.touches),this.startTouchesPositions=[]}},{key:"handleMove",value:function(n){var r=this;if(!this.enabled||!this.startTouchesPositions.length)return;var o=this.doesCapture(n.touches.length);if(o)n.preventDefault();var i=xa(n.touches),s=i.map(function(W){return Ae(W,r.container)}),l=this.lastTouches;this.lastTouches=i,this.lastTouchesPositions=s;var d=wn(n,l,this.container);if(this.emit("touchmove",d),d.sigmaDefaultPrevented)return;if(this.hasMoved||(this.hasMoved=s.some(function(W,X){var V=r.startTouchesPositions[X];return V&&(W.x!==V.x||W.y!==V.y)})),!this.hasMoved)return;if(!o){if(this.settings.gestureTarget==="shared")this.renderer._showGestureHint("touch");return}if(this.isMoving=!0,this.syncStageFlags(),this.movingTimeout)clearTimeout(this.movingTimeout);this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var c=this.renderer.getCamera(),u=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var h=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),{x:p,y:g}=h,m=this.renderer.viewportToFramedGraph(s[0]),{x:v,y:b}=m;c.setState({x:u.x+p-v,y:u.y+g-b});break}case 2:{var y={x:0.5,y:0.5,angle:0,ratio:1},x=s[0],{x:_,y:S}=x,D=s[1],{x:R,y:E}=D,C=Math.atan2(E-S,R-_)-this.startTouchesAngle,T=Math.hypot(E-S,R-_)/this.startTouchesDistance,w=c.getBoundedRatio(u.ratio/T);y.ratio=w,y.angle=u.angle+C;var P=this.getDimensions(),A=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:u}),k=Math.min(P.width,P.height)-2*f,I=k/P.width,F=k/P.height,z=w/k,N=_-k/2/I,M=S-k/2/F,H=$a({x:N,y:M},y.angle);N=H.x,M=H.y,y.x=A.x-N*z,y.y=A.y+M*z,c.setState(y);break}}}},{key:"setSettings",value:function(n){this.settings=n}}])}(Es),Gh=function(){function e(a,t,n,r){K(this,e),L(this,"pendingNode",null),L(this,"session",null),this.graph=a,this.viewportToGraph=t,this.setNodesState=n,this.emit=r}return Z(e,[{key:"start",value:function(t,n,r,o,i){var s,l,d=r.getDraggedNodes(t),c=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:d,event:n,preventSigmaDefault:function(){c=!0}}),c)return!1;var u=this.graph,f=(s=r.getNodeDragPosition)!==null&&s!==void 0?s:function(y){return{x:u.getNodeAttribute(y,o),y:u.getNodeAttribute(y,i)}},h=new Map,p=G(d),g;try{for(p.s();!(g=p.n()).done;){var m=g.value;h.set(m,f(m))}}catch(y){p.e(y)}finally{p.f()}var v=r.dragPositionToAttributes,b=(l=r.setNodeDragPosition)!==null&&l!==void 0?l:v?function(y,x){return u.mergeNodeAttributes(y,v(x,y))}:function(y,x){u.setNodeAttribute(y,o,x.x),u.setNodeAttribute(y,i,x.y)};return this.session={node:t,allNodes:d,startPosition:this.viewportToGraph(n),startNodePositions:h,setPosition:b},this.setNodesState(d,{isDragged:!0}),!0}},{key:"applyMove",value:function(t){var n=this.session,{allNodes:r,startNodePositions:o,startPosition:i,setPosition:s}=n,l=this.viewportToGraph(t),d={x:l.x-i.x,y:l.y-i.y},c=G(r),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,h=o.get(f);if(!h||!this.graph.hasNode(f))continue;s(f,{x:h.x+d.x,y:h.y+d.y})}}catch(p){c.e(p)}finally{c.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,{node:n,allNodes:r}=t;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:n,allNodes:r}}},{key:"removeNode",value:function(t){if(t===this.pendingNode)this.pendingNode=null;if(!this.session)return;if(this.session.node===t)this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null;else if(this.session.allNodes.includes(t))this.session.allNodes=this.session.allNodes.filter(function(n){return n!==t}),this.session.startNodePositions.delete(t)}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])}(),Oh=function(){function e(a,t){K(this,e),L(this,"groups",new Map),this.graph=a,this.onGroupChanged=t}return Z(e,[{key:"getGroup",value:function(t,n){var r;return(r=this.groups.get(t<n?t:n))===null||r===void 0?void 0:r.get(t<n?n:t)}},{key:"setGroup",value:function(t,n,r){var o=t<n?t:n,i=t<n?n:t,s=this.groups.get(o);if(r){if(!s)this.groups.set(o,s=new Map);s.set(i,r)}else if(s){if(s.delete(i),s.size===0)this.groups.delete(o)}}},{key:"sortGroup",value:function(t,n){var r=this;t.sort(function(o,i){var s=r.graph.source(o)===n||!r.graph.isDirected(o)?0:1,l=r.graph.source(i)===n||!r.graph.isDirected(i)?0:1;return s-l})}},{key:"register",value:function(t,n,r){var o,i=(o=this.getGroup(n,r))!==null&&o!==void 0?o:this.graph.edges(n,r).filter(function(s){return s!==t});if(!i.includes(t))i.push(t);if(i.length<2)return;this.sortGroup(i,n<r?n:r),this.setGroup(n,r,i),this.onGroupChanged(i,i.length)}},{key:"unregister",value:function(t,n,r){var o=this.getGroup(n,r);if(!o)return;var i=o.indexOf(t);if(i===-1)return;if(o.splice(i,1),o.length<2)this.setGroup(n,r,null);if(o.length>0)this.onGroupChanged(o,o.length)}},{key:"getSiblings",value:function(t,n,r){var o;return((o=this.getGroup(n,r))!==null&&o!==void 0?o:[]).filter(function(i){return i!==t})}},{key:"rebuild",value:function(t,n){this.groups.clear();var r=t.slice().sort(),o=new Set;for(var i=1,s=r.length;i<s;i++)if(r[i]===r[i-1])o.add(r[i]);if(o.size===0)return;var l=new Map;for(var d=0,c=t.length;d<c;d++){var u=t[d];if(!o.has(u))continue;var f=l.get(u);if(!f)l.set(u,f=[]);f.push(n(d))}var h=G(l.values()),p;try{for(h.s();!(p=h.n()).done;){var g=p.value,m=this.graph.source(g[0]),v=this.graph.target(g[0]);this.sortGroup(g,m<v?m:v),this.setGroup(m,v,g),this.onGroupChanged(g,g.length)}}catch(b){h.e(b)}finally{h.f()}}},{key:"clear",value:function(){this.groups.clear()}}])}();function ds(e,a){var t;if(e===!1||e==="extend"||e==="separate")return e;var n=e[a];if(n!==void 0)return n;return(t=e.default)!==null&&t!==void 0?t:!1}function us(e){if(e===!1)return!1;if(e==="extend"||e==="separate")return!0;return Object.values(e).some(function(a){return a==="extend"||a==="separate"})}function cs(e){if(e==="separate")return!0;if(e===!1||e==="extend")return!1;if(e.default==="separate")return!0;return Object.values(e).includes("separate")}var ye={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(a,t,n){return a.setNodeState(t,{isHovered:n})},getCursor:function(a,t){var n;return(n=a.nodeDataCache[t])===null||n===void 0?void 0:n.cursor},isHitValid:function(a,t){var n;return((n=a.nodeDataCache[t])===null||n===void 0?void 0:n.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(a){return!!a.settings.enableEdgeEvents},writesPickingThisFrame:function(a){return!!a.settings.enableEdgeEvents},setHover:function(a,t,n){return a.setEdgeState(t,{isHovered:n})},getCursor:function(a,t){var n,r,o;return(n=a.edgeData[(r=(o=a.edgeDataTexture)===null||o===void 0?void 0:o.getIndex(t))!==null&&r!==void 0?r:-1])===null||n===void 0?void 0:n.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(a){return cs(a.settings.nodeLabelEvents)},writesPickingThisFrame:function(a){return us(a.settings.nodeLabelEvents)},setHover:function(a,t,n){return a.setNodeState(t,{isLabelHovered:n})},getCursor:function(a,t){var n;return(n=a.nodeDataCache[t])===null||n===void 0?void 0:n.labelCursor},resolveForVerb:function(a,t,n){var r=ds(n.settings.nodeLabelEvents,t);if(r===!1)return null;if(r==="extend")return{kind:"node",key:a.key};return a}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(a){return cs(a.settings.edgeLabelEvents)},writesPickingThisFrame:function(a){return us(a.settings.edgeLabelEvents)},setHover:function(a,t,n){return a.setEdgeState(t,{isLabelHovered:n})},getCursor:function(a,t){var n,r,o;return(n=a.edgeData[(r=(o=a.edgeDataTexture)===null||o===void 0?void 0:o.getIndex(t))!==null&&r!==void 0?r:-1])===null||n===void 0?void 0:n.labelCursor},resolveForVerb:function(a,t,n){var r=ds(n.settings.edgeLabelEvents,t);if(r===!1)return null;if(r==="extend")return{kind:"edge",key:a.key};return a}}},Lt=["node","edge","nodeLabel","edgeLabel"];function Bh(e){return{offsets:{node:1,edge:1,nodeLabel:1,edgeLabel:1},keys:{node:[],edge:[],nodeLabel:[],edgeLabel:[]},indexOf:e}}function ft(e,a,t){var n,r=e.keys[a];if(r.length===0)return 0;var o=e.indexOf[(n=ye[a].parent)!==null&&n!==void 0?n:a](t);return o>=0&&r[o]===t?e.offsets[a]+o:0}function hs(e,a){var t=G(Lt),n;try{for(t.s();!(n=t.n()).done;){var r=n.value,o=a-e.offsets[r],i=e.keys[r];if(o<0||o>=i.length)continue;var s=i[o];return s===void 0?null:{kind:r,key:s}}}catch(l){t.e(l)}finally{t.f()}return null}function ba(e,a){var t=G(Lt),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;if(r===a||ye[r].parent===a)e.keys[r]=[]}}catch(d){t.e(d)}finally{t.f()}var o=1,i=G(Lt),s;try{for(i.s();!(s=i.n()).done;){var l=s.value;if(l===a)break;o+=e.keys[l].length}}catch(d){i.e(d)}finally{i.f()}e.offsets[a]=o}function fs(e,a,t){var n=e.keys[a];return n.push(t),e.offsets[a]+n.length-1}function gs(e,a,t){var n=e.indexOf[a](t),r=e.keys[a];if(n>=0&&r[n]===t)r[n]=void 0}function Wh(e,a){var t=1,n=G(Lt),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(ye[o].parent!==null)continue;t=Math.max(t,e.offsets[o]+e.keys[o].length)}}catch(c){n.e(c)}finally{n.f()}var i=G(Lt),s;try{for(i.s();!(s=i.n()).done;){var l=s.value,d=ye[l];if(d.parent===null)continue;e.offsets[l]=t,e.keys[l]=d.isEnabled(a)?e.keys[d.parent]:[],t+=e.keys[l].length}}catch(c){i.e(c)}finally{i.f()}}function Uh(e){return{offsets:O({},e.offsets),keys:O({},e.keys)}}function Hh(e,a){var t=G(Lt),n;try{for(t.s();!(n=t.n()).done;){var r=n.value,o=e.keys[r],i=a.keys[r];if(o.length!==i.length)return!1;if(o.length===0)continue;if(e.offsets[r]!==a.offsets[r])return!1;if(o===i)continue;for(var s=0,l=o.length;s<l;s++)if(o[s]!==i[s])return!1}}catch(d){t.e(d)}finally{t.f()}return!0}function ps(e,a,t){ye[a.kind].setHover(e,a.key,t)}function $h(e,a){return ye[a.kind].getCursor(e,a.key)}function An(e,a){return"".concat(a).concat(ye[e].eventSuffix)}function Dn(e,a){return O(O({},a),{},L({},ye[e.kind].payloadKey,e.key))}function Vh(e,a,t){var n=ye[a.kind].resolveForVerb;return n?n(a,t,e):a}function jh(e,a){var t=ye[a.kind].isHitValid;return t?t(e,a.key):!0}function Ir(e){return Lt.filter(function(a){return a===e||ye[a].parent===e})}function ws(e,a,t){if(a)a=Vh(e,a,t);if(a&&!jh(e,a))a=null;return a}function Fr(e,a,t){var n=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(a);return ws(e,n,t)}function qh(e,a){if(!e||!a)return e===a;return e.kind===a.kind&&e.key===a.key}function Rs(e,a,t){var n={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},r=e.dragManager.session,o=r?{kind:"node",key:r.node}:ws(e,a,"enter"),i=e.stateManager,s=i.hovered;if(qh(s,o))return;if(s)ps(e,s,!1),e.emit(An(s.kind,"leave"),Dn(s,n));if(i.setHovered(o),o)ps(e,o,!0),e.emit(An(o.kind,"enter"),Dn(o,n));e.updateContainerCursor()}function Xh(e,a,t,n){n.handleResize=function(){return e.scheduleRender()},window.addEventListener("resize",n.handleResize),n.handleMove=function(o){e.hoverResolver.pointerMoved(At(o))},n.handleMoveBody=function(o){var i=At(o),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,{xAttribute:d,yAttribute:c}=l,u=e.settings;s.start(s.pendingNode,i,u,d||"x",c||"y"),s.pendingNode=null}if(s.session)s.applyMove(i),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:i}),i.preventSigmaDefault();e.emit("moveBody",{event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}})},n.handleLeave=function(o){var i=At(o),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Rs(e,null,i),e.emit("leaveStage",s)},n.handleEnter=function(o){var i=At(o);e.emit("enterStage",{event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}})};var r=function(i){return function(s){var l=At(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},c=Fr(e,l,i);if(c){e.emit(An(c.kind,i),Dn(c,d));return}e.emit("".concat(i,"Stage"),d)}};n.handleClick=r("click"),n.handleRightClick=r("rightClick"),n.handleDoubleClick=r("doubleClick"),n.handleWheel=r("wheel"),n.handleDown=function(o){var i=At(o),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}},l=Fr(e,i,"down");if(l){if(l.kind==="node"&&e.settings.enableNodeDrag)e.dragManager.pendingNode=l.key;e.emit(An(l.kind,"down"),Dn(l,s));return}e.emit("downStage",s)},n.handleUp=function(o){var i=At(o),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}},l=e.dragManager.end();if(l)e.emit("nodeDragEnd",O({node:l.node,allDraggedNodes:l.allNodes},s));var d=Fr(e,i,"up");if(d){e.emit(An(d.kind,"up"),Dn(d,s));return}e.emit("upStage",s)},a.on("mousemove",n.handleMove),a.on("mousemovebody",n.handleMoveBody),a.on("click",n.handleClick),a.on("rightClick",n.handleRightClick),a.on("doubleClick",n.handleDoubleClick),a.on("wheel",n.handleWheel),a.on("mousedown",n.handleDown),a.on("mouseup",n.handleUp),a.on("mouseleave",n.handleLeave),a.on("mouseenter",n.handleEnter),t.on("touchdown",n.handleDown),t.on("touchdown",n.handleMove),t.on("touchup",n.handleUp),t.on("touchmove",n.handleMove),t.on("tap",n.handleClick),t.on("doubletap",n.handleDoubleClick),t.on("touchmove",n.handleMoveBody)}function Yh(e,a){var t=e.graph,n=new Set(["x","y","zIndex","type"]);a.eachNodeAttributesUpdatedGraphUpdate=function(r){var o,i=(o=r.hints)===null||o===void 0?void 0:o.attributes;if(i&&e.moveNodes(t.nodes(),i))return;var s=!i||i.some(function(l){return n.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},a.eachEdgeAttributesUpdatedGraphUpdate=function(r){var o,i=(o=r.hints)===null||o===void 0?void 0:o.attributes,s=i&&["zIndex","type"].some(function(l){return i===null||i===void 0?void 0:i.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},a.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},a.addEdgeGraphUpdate=function(r){var o=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(o,r.source,r.target);var i=e.edgeGroups.getSiblings(o,r.source,r.target);e.refresh({partialGraph:{edges:[o].concat(j(i))},schedule:!0})},a.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},a.dropEdgeGraphUpdate=function(r){var o=r.key;e.markNodesDirty([r.source,r.target]);var i=e.edgeGroups.getSiblings(o,r.source,r.target);e.edgeGroups.unregister(o,r.source,r.target),e.removeEdge(o);var s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;e.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}e.scheduleProcess()},a.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},a.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",a.addNodeGraphUpdate),t.on("nodeDropped",a.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",a.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",a.addEdgeGraphUpdate),t.on("edgeDropped",a.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",a.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",a.clearEdgesGraphUpdate),t.on("cleared",a.clearGraphUpdate)}function Kh(e,a){e.removeListener("nodeAdded",a.addNodeGraphUpdate),e.removeListener("nodeDropped",a.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",a.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",a.addEdgeGraphUpdate),e.removeListener("edgeDropped",a.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",a.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",a.clearEdgesGraphUpdate),e.removeListener("cleared",a.clearGraphUpdate)}var Zh={x:0.5,y:0.5,angle:0,ratio:1},Qh=8,Jh=0.001;function ef(e){var{coords:a,nodeData:t,dimensions:n,stagePadding:r,zoomToSizeRatioFunction:o,itemSizesReference:i,minNodeSize:s,fitLabels:l,nodeLabelBox:d}=e,c=Object.keys(a);if(!c.length)return e.extent;var u=o(1)||1,f=i==="positions",{width:h,height:p}=n,g=e.extent;for(var m=0;m<Qh;m++){var v=ta(g),b={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},y=ot(Zh,n,b,r),x=vs(y,v({x:0,y:0}),h,p),_=vs(y,v({x:1,y:0}),h,p),S=Math.hypot(_.x-x.x,_.y-x.y)||1,D=1/0,R=-1/0,E=1/0,C=-1/0;for(var T=0,w=c.length;T<w;T++){var P=c[T],A=t[P],k=Math.max(A.size/u*(f?S:1),s),I=-k,F=k,z=-k,N=k;if(l){var M=d(A,k);if(M){if(M.minX<I)I=M.minX;if(M.maxX>F)F=M.maxX;if(M.minY<z)z=M.minY;if(M.maxY>N)N=M.maxY}}var H=a[P],{x:W,y:X}=H;D=Math.min(D,W+I/S),R=Math.max(R,W+F/S),E=Math.min(E,X-N/S),C=Math.max(C,X-z/S)}var V={x:[D,R],y:[E,C]},Y=Math.max(V.x[1]-V.x[0],V.y[1]-V.y[0])||1,ve=Math.max(Math.abs(V.x[0]-g.x[0]),Math.abs(V.x[1]-g.x[1]),Math.abs(V.y[0]-g.y[0]),Math.abs(V.y[1]-g.y[1]));if(g=V,ve/Y<Jh)break}return g}function vs(e,a,t,n){var r=Ut(e,a);return{x:(1+r.x)*t/2,y:(1-r.y)*n/2}}var tf=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),nf=1500,af=`.sigma-gesture-hint {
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
}`;function ms(e){var a,t,n=jt("style");n.textContent=e,document.head.appendChild(n);var r=((a=(t=n.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&a!==void 0?a:0)>0;return n.remove(),r}var Dt=null;function rf(){if(Dt===null){if(Dt=af,ms("@scope {}"))Dt=`@scope {
`.concat(Dt,`
}`);if(ms("@layer sigma-gesture-hint {}"))Dt=`@layer sigma-gesture-hint {
`.concat(Dt,`
}`)}return Dt}var of=function(){function e(a){K(this,e),L(this,"hideTimeout",null),this.styleElement=jt("style"),this.styleElement.textContent=rf(),a.appendChild(this.styleElement),this.element=jt("div",{opacity:"0"},{class:"sigma-gesture-hint"}),a.appendChild(this.element)}return Z(e,[{key:"show",value:function(t,n){var r=this,o=t==="touch"?n.sharedGestureTouchMessage:tf?n.sharedGestureAppleWheelMessage:n.sharedGestureWheelMessage;if(!o)return;if(this.element.textContent=o,this.element.style.opacity="1",typeof this.hideTimeout==="number")clearTimeout(this.hideTimeout);this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},nf)}},{key:"kill",value:function(){if(typeof this.hideTimeout==="number")clearTimeout(this.hideTimeout);this.styleElement.remove(),this.element.remove()}}])}(),sf=function(){function e(a){K(this,e),L(this,"readBuffer",null),L(this,"fence",null),L(this,"result",new Uint8Array(4)),L(this,"generation",0),L(this,"readGeneration",0),L(this,"lastEvent",null),L(this,"active",!1),L(this,"dirty",!1),L(this,"rafId",null),L(this,"killed",!1),this.options=a}return Z(e,[{key:"pointerMoved",value:function(t){if(this.lastEvent=t,this.active=!0,this.options.isRenderPending())return;this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(this.killed||!this.active||!this.lastEvent)return;if(this.fence){this.dirty=!0;return}this.startRead()}},{key:"startRead",value:function(){var t=this.options,{gl:n,getFrameBuffer:r,getPixelRatio:o,getDownSizingRatio:i}=t;this.readGeneration=this.generation;var s=this.lastEvent,l=Va(n,s.x,s.y,o(),i()),d=J(l,2),c=d[0],u=d[1];if(!this.readBuffer)this.readBuffer=n.createBuffer();n.bindFramebuffer(n.FRAMEBUFFER,r()),n.bindBuffer(n.PIXEL_PACK_BUFFER,this.readBuffer),n.bufferData(n.PIXEL_PACK_BUFFER,4,n.STREAM_READ),n.readPixels(c,u,1,1,n.RGBA,n.UNSIGNED_BYTE,0),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var n=this;this.rafId=requestAnimationFrame(function(){n.rafId=null,n.poll(t)})}},{key:"poll",value:function(t){var n=this.options,{gl:r,onIndex:o}=n;if(this.killed||!this.fence)return;var i=r.clientWaitSync(this.fence,0,0);if(i===r.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(r.deleteSync(this.fence),this.fence=null,i!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=J(this.result,4),l=s[0],d=s[1],c=s[2],u=s[3];if(this.active)o(ja(l,d,c,u),t)}if(this.dirty){if(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending())this.startRead()}}},{key:"reset",value:function(){if(this.rafId!==null)cancelAnimationFrame(this.rafId);this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){if(this.killed=!0,this.rafId!==null)cancelAnimationFrame(this.rafId);this.rafId=null;var t=this.options.gl;if(this.fence)t.deleteSync(this.fence);if(this.fence=null,this.readBuffer)t.deleteBuffer(this.readBuffer);this.readBuffer=null}}])}(),bs=function(){function e(a,t){K(this,e),this.key=a,this.size=t}return Z(e,null,[{key:"compare",value:function(t,n){if(t.size>n.size)return-1;if(t.size<n.size)return 1;if(t.key>n.key)return 1;return-1}}])}(),ya=function(){function e(){K(this,e),L(this,"width",0),L(this,"height",0),L(this,"cellSize",0),L(this,"columns",0),L(this,"rows",0),L(this,"cells",{})}return Z(e,[{key:"resizeAndClear",value:function(t,n){this.width=t.width,this.height=t.height,this.cellSize=n,this.columns=Math.ceil(t.width/n),this.rows=Math.ceil(t.height/n),this.cells={}}},{key:"getIndex",value:function(t){var n=Math.floor(t.x/this.cellSize),r=Math.floor(t.y/this.cellSize);return r*this.columns+n}},{key:"add",value:function(t,n,r){var o=new bs(t,n),i=this.getIndex(r),s=this.cells[i];if(!s)s=[],this.cells[i]=s;s.push(o)}},{key:"organize",value:function(){for(var t in this.cells){var n=this.cells[t];n.sort(bs.compare)}}},{key:"getLabelsToDisplay",value:function(t,n,r){var o=this.cellSize*this.cellSize,i=o/t/t,s=i*n/o,l=Math.ceil(s),d=[];if(r){var c=Math.max(0,Math.floor(r.x1/this.cellSize)),u=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),h=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize));for(var p=f;p<=h;p++)for(var g=c;g<=u;g++){var m=p*this.columns+g,v=this.cells[m];if(!v)continue;for(var b=0;b<Math.min(l,v.length);b++)d.push(v[b].key)}}else for(var y in this.cells){var x=this.cells[y];for(var _=0;_<Math.min(l,x.length);_++)d.push(x[_].key)}return d}}])}();function lf(e){var{graph:a,hoveredNode:t,highlightedNodes:n,displayedNodeLabels:r}=e,o=new Set,i=new Set(n);if(t)i.add(t);var s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!a.hasNode(d))continue;a.forEachEdge(d,function(h){o.add(h)})}}catch(h){s.e(h)}finally{s.f()}var c=G(r),u;try{var f=function(){var p=u.value;if(i.has(p))return 1;a.forEachEdge(p,function(g,m,v,b){var y=v===p?b:v;if(r.has(y))o.add(g)})};for(c.s();!(u=c.n()).done;)if(f())continue}catch(h){c.e(h)}finally{c.f()}return Array.from(o)}var en=150,tn=50,df={both:0,node:1,label:2},uf={over:0,above:1,below:2,auto:3},cf=3,hf=function(){function e(a){K(this,e),L(this,"labelGrid",new ya),L(this,"edgeAnchorGrid",new ya),L(this,"displayedNodeLabels",new Set),L(this,"displayedEdgeLabels",new Set),L(this,"edgeLabelCandidates",[]),L(this,"renderedNodeLabels",new Set),L(this,"labelSizeCache",new Map),L(this,"framePassPoints",new Float32Array(0)),L(this,"labelsDirty",!0),this.internals=a}return Z(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new ya,this.edgeAnchorGrid=new ya}},{key:"processWebGLLabels",value:function(t){var n,r=this.internals,{labelProgram:o,primitives:i,nodeDataCache:s}=r,l=(i===null||i===void 0||(n=i.nodes)===null||n===void 0||(n=n.label)===null||n===void 0||(n=n.font)===null||n===void 0?void 0:n.family)||"sans-serif",d=new Map;for(var c=0,u=t.length;c<u;c++){var f=t[c],h=s[f];if(h.visibility==="hidden"||!h.label)continue;var p=h.labelFont||l,g=d.get(p);if(g)g.push(h.label);else d.set(p,[h.label])}var m=G(d),v;try{for(m.s();!(v=m.n()).done;){var b=J(v.value,2),y=b[0],x=b[1],_=ra(y),{family:S,weight:D,style:R}=_,E=o.registerFont(S,D,R);o.ensureGlyphsReady(x,E)}}catch(C){m.e(C)}finally{m.f()}}},{key:"measureNodeLabel",value:function(t){var n,r;if(!t.label)return{width:0,height:0,textHeight:0};var o=this.internals,{labelProgram:i,primitives:s}=o,l=(n=t.labelSize)!==null&&n!==void 0?n:14,d=t.labelFont||(s===null||s===void 0||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",c="".concat(t.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(c))return this.labelSizeCache.get(c);var u=ra(d),{family:f,weight:h,style:p}=u,g=i.registerFont(f,h,p),m=i.measureLabel(t.label,l,g);return this.labelSizeCache.set(c,m),m}},{key:"nodeLabelBox",value:function(t,n){var r,o,i,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(t),{width:c,height:u,textHeight:f}=d;if(!c)return null;var h=(r=(o=this.internals.primitives)===null||o===void 0||(o=o.nodes)===null||o===void 0||(o=o.label)===null||o===void 0?void 0:o.margin)!==null&&r!==void 0?r:Yt,p=n+h,g=t.labelBackgroundColor?(i=t.labelBackgroundPadding)!==null&&i!==void 0?i:_r:0,m=c/2,v=u/2,b=m+g,y=v+g,x=f/2,_=0,S=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":_=-(p+m);break;case"above":S=-(p+x);break;case"below":S=p+x;break;case"over":break;default:_=p+m}var D=(l=t.labelAngle)!==null&&l!==void 0?l:0,R=$a({x:_,y:S},D),{x:E,y:C}=R,T=Math.abs(Math.cos(D)),w=Math.abs(Math.sin(D)),P=T*b+w*y,A=w*b+T*y;return{minX:E-P,maxX:E+P,minY:C-A,maxY:C+A}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),n=this.internals.getDimensions(),{width:r,height:o}=n,i=this.internals.viewportToFramedGraph({x:-en,y:-tn}),s=this.internals.viewportToFramedGraph({x:r+en,y:-tn}),l=this.internals.viewportToFramedGraph({x:-en,y:o+tn}),d=this.internals.viewportToFramedGraph({x:r+en,y:o+tn}),c=Math.min(i.x,s.x,l.x,d.x),u=Math.max(i.x,s.x,l.x,d.x),f=Math.min(i.y,s.y,l.y,d.y),h=Math.max(i.y,s.y,l.y,d.y),p=ot({x:0.5,y:0.5,ratio:1,angle:0},{width:r,height:o},this.internals.getGraphDimensions(),this.internals.getStagePadding()),g=function(N){var M=Ut(p,N);return{x:(1+M.x)*r/2,y:(1-M.y)*o/2}},m=g({x:c,y:f}),v=g({x:u,y:f}),b=g({x:c,y:h}),y=g({x:u,y:h}),x={x1:Math.min(m.x,v.x,b.x,y.x),y1:Math.min(m.y,v.y,b.y,y.y),x2:Math.max(m.x,v.x,b.x,y.x),y2:Math.max(m.y,v.y,b.y,y.y)},_=this.internals,{settings:S,nodeDataCache:D,nodesWithForcedLabels:R}=_,E=this.labelGrid.getLabelsToDisplay(t.ratio,S.labelDensity,x);cr(E,R);for(var C=0,T=E.length;C<T;C++){var w=E[C],P=D[w];if(this.displayedNodeLabels.has(w))continue;if(P.visibility==="hidden"||P.labelVisibility==="hidden")continue;if(!P.label)continue;if(P.x<c||P.x>u||P.y<f||P.y>h)continue;var A=this.internals.framedGraphToViewport(P),{x:k,y:I}=A,F=Math.max(this.internals.scaleSize(P.size),S.minNodeSize);if(!dt(P)&&F<S.labelRenderedSizeThreshold)continue;if(k<-en-F||k>r+en+F||I<-tn-F||I>o+tn+F)continue;this.displayedNodeLabels.add(w)}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,{nodeDataCache:n,nodeDataTexture:r}=t;if(!r)return{data:this.framePassPoints,count:0};var o=this.displayedNodeLabels.size*3;if(this.framePassPoints.length<o)this.framePassPoints=new Float32Array(o);var i=this.framePassPoints,s=0,l=G(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var c,u,f=d.value,h=n[f];if(!h)continue;var p=r.getIndex(f);if(p<0)continue;i[s*3]=p,i[s*3+1]=(c=Xt[h.labelPosition||Ve.labelPosition])!==null&&c!==void 0?c:0,i[s*3+2]=(u=h.labelAngle)!==null&&u!==void 0?u:0,s++}}catch(g){l.e(g)}finally{l.f()}return{data:i,count:s}}},{key:"renderWebGLLabels",value:function(t,n){var r=this.internals,{nodeDataCache:o,labelProgram:i,primitives:s,nodeDataTexture:l}=r,d=[],c=G(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;if(this.renderedNodeLabels.has(f))continue;var h=o[f];if(n&&h.labelDepth!==n)continue;this.renderedNodeLabels.add(f),d.push(f)}}catch(ce){c.e(ce)}finally{c.f()}if(d.length===0)return;if(this.labelsDirty){var p,g,m,v=0;for(var b=0,y=d.length;b<y;b++){var x=o[d[b]];v+=x.label.length}i.reallocate(v);var _=14,S=(p=s===null||s===void 0||(g=s.nodes)===null||g===void 0||(g=g.label)===null||g===void 0?void 0:g.margin)!==null&&p!==void 0?p:Yt,D=Ve.labelPosition,R=(s===null||s===void 0||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",E=new Map,C=0;for(var T=0,w=d.length;T<w;T++){var P,A,k,I,F=d[T],z=o[F],N=z.labelFont||R,M=E.get(N);if(M===void 0){var H=ra(N),{family:W,weight:X,style:V}=H;M=i.registerFont(W,X,V),E.set(N,M)}var Y={text:z.label,x:z.x,y:z.y,size:(P=z.labelSize)!==null&&P!==void 0?P:_,color:z.labelColor,nodeSize:z.size,margin:S,position:(A=z.labelPosition)!==null&&A!==void 0?A:D,hidden:!1,forceLabel:dt(z),type:"default",zIndex:(k=z.zIndex)!==null&&k!==void 0?k:0,parentType:"node",parentKey:F,fontKey:M,labelAngle:(I=z.labelAngle)!==null&&I!==void 0?I:0,nodeIndex:l.getIndex(F)},ve=i.processLabel(F,C,Y);C+=ve}i.invalidateBuffers()}i.render(t)}},{key:"renderBackdrops",value:function(t,n){var r=this.internals,{backdropProgram:o,nodeDataCache:i,nodesWithBackdrop:s,attachmentManager:l,pixelRatio:d,nodeDataTexture:c}=r,u=[],f=G(s),h;try{for(f.s();!(h=f.n()).done;){var p,g=h.value,m=i[g];if(!m||m.visibility==="hidden")continue;if(n&&m.depth!==n)continue;var v=(p=c===null||c===void 0?void 0:c.getIndex(g))!==null&&p!==void 0?p:-1;if(v<0)continue;u.push({key:g,nodeIndex:v})}}catch(mt){f.e(mt)}finally{f.f()}if(u.length===0)return;o.reallocate(u.length);for(var b=0;b<u.length;b++){var y,x,_,S,D,R,E,C,T=u[b],{key:w,nodeIndex:P}=T,A=i[w],k=this.displayedNodeLabels.has(w),I=k?this.measureNodeLabel(A):{width:0,height:0,textHeight:0},{textHeight:F,width:z,height:N}=I,M=0,H=0;if(k&&A.labelAttachment&&l){var W=l.getEntry(w,A.labelAttachment);if(W){var X=A.labelAttachmentPlacement||"below";if(X==="below"||X==="above"){var V=W.height/d;N+=V+ht,z=Math.max(z,W.width/d),H=X==="below"?(V+ht)/2:-(V+ht)/2}else{var Y=W.width/d;z+=Y+ht,N=Math.max(N,W.height/d),M=X==="right"?(Y+ht)/2:-(Y+ht)/2}}}var ve=A.backdropColor?st(A.backdropColor):[255,255,255,255],ce=A.backdropShadowColor?st(A.backdropShadowColor):[0,0,0,128],Ee=ve.map(function(mt){return mt/255}),Ue=ce.map(function(mt){return mt/255}),at=(y=A.backdropShadowBlur)!==null&&y!==void 0?y:12,rt=(x=A.backdropPadding)!==null&&x!==void 0?x:6,He=A.backdropBorderColor?st(A.backdropBorderColor):[0,0,0,0],yl=He.map(function(mt){return mt/255}),xl=(_=A.backdropBorderWidth)!==null&&_!==void 0?_:0,_l=(S=A.backdropCornerRadius)!==null&&S!==void 0?S:0,di=(D=A.backdropLabelPadding)!==null&&D!==void 0?D:-1,Tl=di<0?rt:di,Sl=(R=df[(E=A.backdropArea)!==null&&E!==void 0?E:"both"])!==null&&R!==void 0?R:0,El={key:w,nodeIndex:P,label:A.label,labelWidth:z,labelHeight:N,textHeight:F,type:"default",position:A.labelPosition||Ve.labelPosition,labelAngle:(C=A.labelAngle)!==null&&C!==void 0?C:0,backdropColor:Ee,backdropShadowColor:Ue,backdropShadowBlur:at,backdropPadding:rt,backdropBorderColor:yl,backdropBorderWidth:xl,backdropCornerRadius:_l,backdropLabelPadding:Tl,backdropArea:Sl,labelBoxOffset:[M,H]};o.processBackdrop(b,El)}o.invalidateBuffers(),o.render(t)}},{key:"renderLabelBackgrounds",value:function(t,n){var r=this.internals,{labelBackgroundProgram:o,nodeDataCache:i,nodeDataTexture:s}=r,l=ye.nodeLabel.writesPickingThisFrame(this.internals),d=[],c=G(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,h=i[f];if(!h||h.visibility==="hidden")continue;if(n&&h.labelDepth!==n)continue;if(!l&&!h.labelBackgroundColor)continue;d.push(f)}}catch(P){c.e(P)}finally{c.f()}if(d.length===0)return;o.reallocate(d.length);for(var p=0;p<d.length;p++){var g,m,v,b,y=d[p],x=i[y],_=(g=s===null||s===void 0?void 0:s.getIndex(y))!==null&&g!==void 0?g:-1;if(_<0)continue;var S=this.measureNodeLabel(x),{width:D,height:R,textHeight:E}=S,C=ft(this.internals.pickingState,"nodeLabel",y)||ft(this.internals.pickingState,"node",y),T=x.labelBackgroundColor?Ie(x.labelBackgroundColor):Ie("transparent"),w={nodeIndex:_,id:Ht(C),color:T,labelWidth:D,labelHeight:R,textHeight:E,positionMode:(m=Xt[x.labelPosition||Ve.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0,padding:(b=x.labelBackgroundPadding)!==null&&b!==void 0?b:_r};o.processLabelBackground(p,w)}o.invalidateBuffers(),o.render(t)}},{key:"cacheAttachments",value:function(t){var n=this.internals,{attachmentManager:r,pixelRatio:o,nodeDataCache:i,nodesWithBackdrop:s,graph:l}=n;if(!r)return;var d=G(s),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;if(!this.displayedNodeLabels.has(u))continue;var f=i[u];if(!f||f.visibility==="hidden")continue;if(t&&f.depth!==t)continue;if(!f.labelAttachment)continue;var h=l.getNodeAttributes(u),p=this.measureNodeLabel(f),{width:g,height:m}=p,v={node:u,attributes:h,pixelRatio:o,labelWidth:g,labelHeight:m};r.renderAttachment(u,f.labelAttachment,v)}}catch(b){d.e(b)}finally{d.f()}r.regenerateAtlas()}},{key:"renderAttachments",value:function(t,n){var r=this.internals,{attachmentManager:o,attachmentProgram:i,nodeDataCache:s,nodesWithBackdrop:l,pixelRatio:d,nodeDataTexture:c}=r;if(!o||!i)return;var u=0;i.reallocateAttachments(l.size);var f=G(l),h;try{for(f.s();!(h=f.n()).done;){var p,g,m,v,b=h.value;if(!this.displayedNodeLabels.has(b))continue;var y=s[b];if(!y||y.visibility==="hidden")continue;if(n&&y.labelDepth!==n)continue;if(!y.labelAttachment)continue;var x=o.getEntry(b,y.labelAttachment);if(!x)continue;var _=(p=c===null||c===void 0?void 0:c.getIndex(b))!==null&&p!==void 0?p:-1;if(_<0)continue;var S=this.measureNodeLabel(y),{width:D,height:R,textHeight:E}=S,C=(g=Io[y.labelAttachmentPlacement||"below"])!==null&&g!==void 0?g:0;i.processAttachment(u,{nodeIndex:_,atlasX:x.x,atlasY:x.y,atlasW:x.width,atlasH:x.height,attachWidth:x.width/d,attachHeight:x.height/d,positionMode:(m=Xt[y.labelPosition||Ve.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:C,labelWidth:D,labelHeight:R,textHeight:E,labelAngle:(v=y.labelAngle)!==null&&v!==void 0?v:0}),u++}}catch(T){f.e(T)}finally{f.f()}if(u===0)return;i.reallocateAttachments(u),o.bindTexture(Sn),i.invalidateBuffers(),i.render(t)}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,{graph:n,stateManager:r,settings:o,edgesWithForcedLabels:i}=t,s=r.getHighlightedNodes(),l=o.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,o.labelDensity)):this.displayedNodeLabels,d=r.hovered,c=lf({graph:n,hoveredNode:(d===null||d===void 0?void 0:d.kind)==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});cr(c,i),this.edgeLabelCandidates=c,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){var n=this.internals,{graph:r,nodeDataCache:o,edgeData:i,edgeDataTexture:s}=n,l=[],d=new Set;for(var c=0,u=this.edgeLabelCandidates.length;c<u;c++){var f,h=this.edgeLabelCandidates[c];if(d.has(h))continue;d.add(h);var p=r.extremities(h),g=o[p[0]],m=o[p[1]],v=i[(f=s===null||s===void 0?void 0:s.getIndex(h))!==null&&f!==void 0?f:-1];if(!v||!g||!m)continue;if(v.visibility==="hidden"||v.labelVisibility==="hidden"||g.visibility==="hidden"||m.visibility==="hidden")continue;if(t&&v.labelDepth!==t)continue;if(!v.label)continue;l.push(h)}return l}},{key:"renderEdgeLabels",value:function(t,n){var r=this.internals,{graph:o,nodeDataCache:i,edgeData:s,primitives:l,edgeLabelProgram:d,nodeDataTexture:c,edgeDataTexture:u}=r;if(!d)return;var f=this.filterEdgeLabelsForDepth(n),h=G(f),p;try{for(h.s();!(p=h.n()).done;){var g=p.value;this.displayedEdgeLabels.add(g)}}catch(ve){h.e(ve)}finally{h.f()}if(f.length===0)return;if(this.labelsDirty){var m,v,b=0,y=G(f),x;try{for(y.s();!(x=y.n()).done;){var _=x.value;b+=s[u.getIndex(_)].label.length}}catch(ve){y.e(ve)}finally{y.f()}d.reallocate(b);var S=(m=l===null||l===void 0||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&m!==void 0?m:5,D="over",R=0,E=G(f),C;try{for(E.s();!(C=E.n()).done;){var T,w,P,A=C.value,k=o.extremities(A),I=k[0],F=k[1],z=i[I],N=i[F],M=u.getIndex(A),H=s[M],W=c.getIndex(I),X=c.getIndex(F),V={text:H.label,x:(z.x+N.x)/2,y:(z.y+N.y)/2,size:(T=H.labelSize)!==null&&T!==void 0?T:Qn,color:H.labelColor,nodeSize:0,nodeIndex:-1,margin:S,position:(w=H.labelPosition)!==null&&w!==void 0?w:D,hidden:!1,forceLabel:dt(H),type:"default",zIndex:(P=H.zIndex)!==null&&P!==void 0?P:0,parentType:"edge",parentKey:A,fontKey:"",labelAngle:0,sourceX:z.x,sourceY:z.y,targetX:N.x,targetY:N.y,sourceSize:z.size,targetSize:N.size,sourceShape:z.shape||"circle",targetShape:N.shape||"circle",edgeSize:H.size,offset:0,edgeAttributes:H,sourceNodeIndex:W,targetNodeIndex:X,edgeIndex:M},Y=d.processEdgeLabel(A,R,V);R+=Y}}catch(ve){E.e(ve)}finally{E.f()}d.invalidateBuffers()}d.render(t)}},{key:"renderEdgeLabelBackgrounds",value:function(t,n){var r,o,i=this.internals,{edgeLabelBackgroundProgram:s,edgeLabelProgram:l,edgeData:d,primitives:c,edgeDataTexture:u}=i;if(!u||!l||!s)return;var f=ye.edgeLabel.writesPickingThisFrame(this.internals),h=(r=c===null||c===void 0||(o=c.edges)===null||o===void 0||(o=o.label)===null||o===void 0?void 0:o.margin)!==null&&r!==void 0?r:5,p="over",g=this.filterEdgeLabelsForDepth(n),m=[],v=G(g),b;try{for(v.s();!(b=v.n()).done;){var y=b.value;if(!f&&!d[u.getIndex(y)].labelBackgroundColor)continue;m.push(y)}}catch(N){v.e(N)}finally{v.f()}if(m.length===0)return;s.reallocate(m.length);for(var x=0;x<m.length;x++){var _,S,D,R,E=m[x],C=u.getIndex(E),T=d[C],w=T.label,P=l.measureLabelAtlasWidth(w),A=(_=T.labelPosition)!==null&&_!==void 0?_:p,k=typeof A==="string"?(S=uf[A])!==null&&S!==void 0?S:0:0,I=ft(this.internals.pickingState,"edgeLabel",E)||ft(this.internals.pickingState,"edge",E),F=T.labelBackgroundColor?Ie(T.labelBackgroundColor):Ie("transparent"),z={edgeIndex:C,baseFontSize:(D=T.labelSize)!==null&&D!==void 0?D:Qn,totalTextWidth:P,positionMode:k,margin:h,padding:(R=T.labelBackgroundPadding)!==null&&R!==void 0?R:cf,color:F,id:Ht(I),edgeAttributes:T};s.processEdgeLabelBackground(x,E,z)}s.invalidateBuffers(),s.render(t)}}])}();var ff=function(){function e(a,t,n,r){K(this,e),L(this,"nodeStates",new Map),L(this,"edgeStates",new Map),L(this,"hovered",null),L(this,"dirtyNodes",new Set),L(this,"dirtyEdges",new Set),L(this,"graphStateChanged",!1),L(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=a,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=n,this.customGraphStateDefaults=r,this.graphState=ir(r),this.defaultNodeState=Object.freeze(ar(t)),this.defaultEdgeState=Object.freeze(rr(n))}return Z(e,[{key:"getNodeState",value:function(t){t=""+t;var n=this.nodeStates.get(t);if(!n)n=ar(this.customNodeStateDefaults),this.nodeStates.set(t,n);return n}},{key:"getEdgeState",value:function(t){t=""+t;var n=this.edgeStates.get(t);if(!n)n=rr(this.customEdgeStateDefaults),this.edgeStates.set(t,n);return n}},{key:"peekNodeState",value:function(t){var n;if(this.nodeStates.size===0)return this.defaultNodeState;return(n=this.nodeStates.get(""+t))!==null&&n!==void 0?n:this.defaultNodeState}},{key:"peekEdgeState",value:function(t){var n;if(this.edgeStates.size===0)return this.defaultEdgeState;return(n=this.edgeStates.get(""+t))!==null&&n!==void 0?n:this.defaultEdgeState}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,n=G(this.nodeStates),r;try{for(n.s();!(r=n.n()).done;){var o=J(r.value,2),i=o[0],s=o[1];if(s.isHighlighted)t.add(i)}}catch(l){n.e(l)}finally{n.f()}return t}},{key:"setNodeState",value:function(t,n){t=""+t;var r=this.peekNodeState(t);if(!Vt(r,n))return;var o=O(O({},r),n);this.nodeStates.set(t,o),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,r,o),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setEdgeState",value:function(t,n){t=""+t;var r=this.peekEdgeState(t);if(!Vt(r,n))return;var o=O(O({},r),n);this.edgeStates.set(t,o),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,r,o),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setParallelState",value:function(t,n,r){var o=this.peekEdgeState(t);if(o.parallelIndex===n&&o.parallelCount===r)return;this.edgeStates.set(""+t,O(O({},o),{},{parallelIndex:n,parallelCount:r}))}},{key:"setGraphState",value:function(t){if(!Vt(this.graphState,t))return;var n=O(O({},this.graphState),t);n.isIdle=!n.isPanning&&!n.isZooming&&!n.isDragging,this.graphState=n,this.graphStateChanged=!0,this.scheduleRefresh()}},{key:"setNodesState",value:function(t,n){var r=!1,o=G(t),i;try{for(o.s();!(i=o.n()).done;){var s=i.value;s=""+s;var l=this.peekNodeState(s);if(!Vt(l,n))continue;var d=O(O({},l),n);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),r=!0}}catch(c){o.e(c)}finally{o.f()}if(r)this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"setEdgesState",value:function(t,n){var r=!1,o=G(t),i;try{for(o.s();!(i=o.n()).done;){var s=i.value;s=""+s;var l=this.peekEdgeState(s);if(!Vt(l,n))continue;var d=O(O({},l),n);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),r=!0}}catch(c){o.e(c)}finally{o.f()}if(r)this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"markNodesDirty",value:function(t){var n=G(t),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;this.dirtyNodes.add(o)}}catch(i){n.e(i)}finally{n.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var n=G(this.nodeStates.keys()),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(!t(o))this.removeNode(o)}}catch(i){n.e(i)}finally{n.f()}}},{key:"pruneEdges",value:function(t){var n=G(this.edgeStates.keys()),r;try{for(n.s();!(r=n.n()).done;){var o=r.value;if(!t(o))this.removeEdge(o)}}catch(i){n.e(i)}finally{n.f()}}},{key:"resetParallelStates",value:function(){var t=G(this.edgeStates.keys()),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;this.setParallelState(r,0,1)}}catch(o){t.e(o)}finally{t.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ir("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ir("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=ir(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,n){if(this.hovered&&this.hovered.key===n&&Ir(t).includes(this.hovered.kind))this.hovered=null}},{key:"clearHoveredForKinds",value:function(t){if(this.hovered&&t.includes(this.hovered.kind))this.hovered=null}},{key:"updateGraphStateFromNodes",value:function(){var t,n=!1,r=!1,o=!1,i=G(this.nodeStates),s;try{for(i.s();!(s=i.n()).done;){var l=J(s.value,2),d=l[1];if(d.isHovered)n=!0;if(d.isHighlighted)r=!0;if(d.isDragged)o=!0;if(n&&r&&o)break}}catch(u){i.e(u)}finally{i.f()}if(!n&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge")n=!0;var c=!this.graphState.isPanning&&!this.graphState.isZooming&&!o;if(this.graphState.hasHovered!==n||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==o||this.graphState.isIdle!==c)this.graphStateChanged=!0;this.graphState=O(O({},this.graphState),{},{hasHovered:n,hasHighlighted:r,isDragging:o,isIdle:c})}},{key:"updateGraphStateFromEdges",value:function(){var t,n=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!n){var r=G(this.edgeStates),o;try{for(r.s();!(o=r.n()).done;){var i=J(o.value,2),s=i[1];if(s.isHovered){n=!0;break}}}catch(l){r.e(l)}finally{r.f()}}if(this.graphState.hasHovered!==n)this.graphStateChanged=!0;this.graphState=O(O({},this.graphState),{},{hasHovered:n})}},{key:"flushGraphStateFlags",value:function(){if(!this.graphStateFlagsDirty)return;this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1}},{key:"updateHoveredNodeTracking",value:function(t,n,r){var o;if(n.isHovered===r.isHovered)return;if(r.isHovered){var i;if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.peekNodeState(s);this.nodeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key===t)this.hovered=null}},{key:"updateHoveredEdgeTracking",value:function(t,n,r){var o;if(n.isHovered===r.isHovered)return;if(r.isHovered){var i;if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.peekEdgeState(s);this.edgeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key===t)this.hovered=null}}])}(),ys=1,xs=2,_s=3,Ts=4;function gf(e,a,t,n){var r=n[e[a]].zIndex,o=a+1;while(o<t&&n[e[o]].zIndex===r)o++;if(o===t)return;var i=Array.from(e.subarray(a,t)).sort(function(s,l){return n[s].zIndex-n[l].zIndex});e.set(i,a)}var pf=function(e){function a(t,n){var r,o,i,s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};K(this,a),i=ie(this,a),L(i,"nodeReducer",null),L(i,"edgeReducer",null),L(i,"stageCanvas",null),L(i,"mouseLayer",null),L(i,"gestureHint",null),L(i,"extraElements",{}),L(i,"webGLContext",null),L(i,"pickingFrameBuffer",null),L(i,"pickingTexture",null),L(i,"pickingDepthBuffer",null),L(i,"activeListeners",{}),L(i,"nodeVariableEntries",[]),L(i,"edgeVariableEntries",[]),L(i,"edgePathsByName",new Map),L(i,"nodeProgramIndex",{}),L(i,"nodeGraphCoords",{}),L(i,"nodeExtent",{x:[0,1],y:[0,1]}),L(i,"matrix",Pe()),L(i,"invMatrix",Pe()),L(i,"correctionRatio",1),L(i,"frameId",0),L(i,"customBBox",null),L(i,"gpuTimerExt",void 0),L(i,"activeGpuTimerQuery",null),L(i,"pendingGpuTimerQueries",[]),L(i,"normalizationFunction",ta({x:[0,1],y:[0,1]})),L(i,"graphToViewportRatio",1),L(i,"pickingState",Bh({node:function(k){var I;return(I=i.nodeProgramIndex[k])!==null&&I!==void 0?I:-1},edge:function(k){var I,F,z;return(I=i.edgePositions[(F=(z=i.internals.edgeDataTexture)===null||z===void 0?void 0:z.getIndex(k))!==null&&F!==void 0?F:-1])!==null&&I!==void 0?I:-1}})),L(i,"prevNodeVisibilities",{}),L(i,"width",0),L(i,"height",0),L(i,"autoRescaleFrozen",!1),L(i,"resolvedStageStyle",{}),L(i,"renderFrame",null),L(i,"contextLost",!1),L(i,"pendingProcess","full"),L(i,"needToRefreshState",!1),L(i,"checkEdgesEventsFrame",null),L(i,"edgeStyleAnalysis",gn(void 0)),L(i,"depthLayers",j(Xn)),L(i,"customLayerPrograms",new Map),L(i,"nodeShapeSlug",null),L(i,"sdfAtlas",null),L(i,"depthRanges",{nodes:{},edges:{}}),L(i,"depthLayerIndex",new Map),L(i,"edgeIsParallel",[]),L(i,"edgeDepths",[]),L(i,"edgePositions",[]),L(i,"nodeDataByRow",[]);var{primitives:l,styles:d,settings:c}=s,u=c===void 0?{}:c,{nodeReducer:f,edgeReducer:h,customNodeState:p,customEdgeState:g,customGraphState:m}=s;i.stateManager=new ff(function(){return i.scheduleStateRefresh()},p,g,m);var v=l!==null&&l!==void 0?l:ur;i.nodeReducer=f!==null&&f!==void 0?f:null,i.edgeReducer=h!==null&&h!==void 0?h:null;var b=go(u);i.depthLayers=(r=v.depthLayers)!==null&&r!==void 0?r:j(Xn),aa(b);var y=i.installStyles(d,b);if(fo(t),!(n instanceof HTMLElement))throw Error("Sigma: container should be an html element.");i.container=n,i.edgeGroups=new Oh(t,function(A,k){A.forEach(function(I,F){return i.stateManager.setParallelState(I,F,k)})});var x=new Gh(t,i.viewportToGraph.bind(i),i.setNodesState.bind(i),function(A,k){return i.emit(A,k)});i.nodeBuckets=new as(i.depthLayers),i.depthLayers.forEach(function(A,k){return i.depthLayerIndex.set(A,k)}),i.initWebGLContext(),i.mouseLayer=jt("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),i.container.appendChild(i.mouseLayer),i.refreshStageStyle();var _=new rs(i.webGLContext),S=new Cr(i.webGLContext,{channels:1}),D=new is(i.webGLContext),R=new Cr(i.webGLContext,{channels:4}),E=i.webGLContext,C=new sf({gl:E,getFrameBuffer:function(){return i.pickingFrameBuffer},getPixelRatio:function(){return i.internals.pixelRatio},getDownSizingRatio:function(){return i.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return i.renderFrame!==null},onIndex:function(k,I){return Rs(i.internals,hs(i.pickingState,k),I)}}),T=i.initPrograms(v,b),w=v===null||v===void 0||(o=v.nodes)===null||o===void 0?void 0:o.labelAttachments,P=null;if(w&&Object.keys(w).length>0)P=new ns(E,w,function(){return i.scheduleRender()});return i.internals=O(O({nodeDataCache:{},edgeData:[],nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:b,primitives:v,pixelRatio:vn(),graph:t,stateManager:i.stateManager,dragManager:x,hoverResolver:C,nodeStyleAnalysis:y,pickingState:i.pickingState},T),{},{attachmentManager:P,nodeDataTexture:_,nodeFrameTexture:S,edgeDataTexture:D,edgeFrameTexture:R,getDimensions:function(){return i.getDimensions()},getGraphDimensions:function(){return i.getGraphDimensions()},getStagePadding:function(){return i.getStagePadding()},getCameraState:function(){return i.camera.getState()},getHitAtPosition:function(k){return i.getHitAtPosition(k)},setNodeState:function(k,I){return i.setNodeState(k,I)},setEdgeState:function(k,I){return i.setEdgeState(k,I)},updateContainerCursor:function(){return i.updateContainerCursor()},scheduleRender:function(){return i.scheduleRender()},viewportToFramedGraph:function(k){return i.viewportToFramedGraph(k)},viewportToGraph:function(k){return i.viewportToGraph(k)},framedGraphToViewport:function(k){return i.framedGraphToViewport(k)},scaleSize:function(k){return i.scaleSize(k)},emit:function(k,I){return i.emit(k,I)}}),i.labelRenderer=new hf(i.internals),i.resize(),i.initializeWebGLLabels(),i.camera=new ls,i.bindCameraHandlers(),i.mouseCaptor=new Fh(i.mouseLayer,i),i.mouseCaptor.setSettings(i.internals.settings),i.touchCaptor=new Mh(i.mouseLayer,i),i.touchCaptor.setSettings(i.internals.settings),i.bindEventHandlers(),i.bindGraphHandlers(),i.handleSettingsUpdate(),i.refresh(),i}return oe(a,e),Z(a,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Et,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var n=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),o=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(n.bindFramebuffer(n.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture)n.deleteTexture(this.pickingTexture);var i=n.createTexture();if(i)n.bindTexture(n.TEXTURE_2D,i),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,r,o,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),this.pickingTexture=i;if(this.pickingDepthBuffer)n.deleteRenderbuffer(this.pickingDepthBuffer);var s=n.createRenderbuffer();if(s)n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT16,r,o),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s),this.pickingDepthBuffer=s;return n.bindFramebuffer(n.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var n=this;return this.activeListeners.camera=function(){n.refreshMatrices(),n.labelRenderer.labelsDirty=!0,n.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var{from:o,to:i}=r;if(o.ratio!==i.ratio)n.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){n.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(n){if(this.contextLost)return null;var r=this.webGLContext;r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer);var o=Gi(r,this.pickingFrameBuffer,n.x,n.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),i=ja.apply(void 0,j(o));return hs(this.pickingState,i)}},{key:"bindEventHandlers",value:function(){return Xh(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var n=this;return Yh({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),moveNodes:this.moveNodes.bind(this),scheduleProcess:function(){n.pendingProcess="full",n.scheduleRender()},markNodesDirty:function(o){if(n.internals.nodeStyleAnalysis.dependency!=="graph-state")return;n.stateManager.markNodesDirty(o)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Kh(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(n){if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&n.shape&&n.shape in this.internals.nodeShapeMap)return this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[n.shape]];return _n(n.shape||"circle")}},{key:"processNodes",value:function(){var n=this,r=this.internals.graph,o=this.internals.settings,i=this.getDimensions(),{autoRescale:s,autoRescaleContent:l}=o,d=this.nodeExtent;if(s===!1){var{width:c,height:u}=i;d={x:[-c/2,c/2],y:[-u/2,u/2]}}else if(s!=="once"||!this.autoRescaleFrozen){if(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox)d=ef({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:i,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:o.zoomToSizeRatioFunction,itemSizesReference:o.itemSizesReference,minNodeSize:o.minNodeSize,fitLabels:l==="labels",nodeLabelBox:function(H,W){return n.labelRenderer.nodeLabelBox(H,W)}});if(s==="once")this.autoRescaleFrozen=!0}this.nodeExtent=d,this.normalizationFunction=ta(this.customBBox||this.nodeExtent);var f=new ls,h=ot(f.getState(),i,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(i,o.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(i,o.labelGridCellSize);var p=o.renderEdgeLabels&&o.edgeLabelAnchors==="allNodes",g=!1;ba(this.pickingState,"node");var m=r.nodes();for(var v=0,b=m.length;v<b;v++){var y=m[v],x=this.internals.nodeDataCache[y],_=this.nodeGraphCoords[y];if(x.x=_.x,x.y=_.y,this.normalizationFunction.applyTo(x),x.visibility!==this.prevNodeVisibilities[y])g=!0;if(typeof x.label==="string"&&x.visibility!=="hidden"&&x.labelVisibility!=="hidden")this.labelRenderer.labelGrid.add(y,x.size,this.framedGraphToViewport(x,{matrix:h}));if(p&&x.visibility!=="hidden")this.labelRenderer.edgeAnchorGrid.add(y,x.size,this.framedGraphToViewport(x,{matrix:h}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var S=0;this.depthRanges.nodes={};var D=this.internals.nodeDataCache,R=G(this.depthLayers),E;try{for(R.s();!(E=R.n()).done;){var C=E.value,T=this.nodeBuckets.getSorted(C,function(M){return D[M].zIndex});if(T.length===0)continue;this.depthRanges.nodes[C]=[{offset:S,count:T.length}];var w=G(T),P;try{for(w.s();!(P=w.n()).done;){var A=P.value;this.addNodeToProgram(A,S++,fs(this.pickingState,"node",A))}}catch(M){w.e(M)}finally{w.f()}}}catch(M){R.e(M)}finally{R.f()}this.nodeProgram.invalidateBuffers();for(var k=0,I=m.length;k<I;k++)this.prevNodeVisibilities[m[k]]=this.internals.nodeDataCache[m[k]].visibility;this.labelRenderer.processWebGLLabels(m);var F=G(this.customLayerPrograms.values()),z;try{for(F.s();!(z=F.n()).done;){var N=z.value.program;if(N.cacheData)N.cacheData()}}catch(M){F.e(M)}finally{F.f()}return g}},{key:"processEdges",value:function(){var n=this.internals.edgeDataTexture,r=this.internals.edgeData,o=n.getHighWaterMark(),i=this.depthLayers.length;this.edgeProgram.reallocate(n.getCount()),ba(this.pickingState,"edge");var s=Array(i+1).fill(0);for(var l=0;l<o;l++)if(r[l])s[this.edgeDepths[l]+1]++;for(var d=0;d<i;d++)s[d+1]+=s[d];var c=new Uint32Array(s[i]),u=s.slice(0,i);for(var f=0;f<o;f++)if(r[f])c[u[this.edgeDepths[f]]++]=f;this.depthRanges.edges={};for(var h=0;h<i;h++){var p=s[h],g=s[h+1];if(p===g)continue;gf(c,p,g,r),this.depthRanges.edges[this.depthLayers[h]]=[{offset:p,count:g-p}];for(var m=p;m<g;m++){var v=c[m],b=fs(this.pickingState,"edge",n.getKeyAt(v));this.addEdgeToProgram(v,m,b)}}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(n,r,o){var i=this.nodeProgramIndex[n];if(i===void 0)return;fr(this.depthRanges.nodes,r,i),gr(this.depthRanges.nodes,o,i)}},{key:"updateEdgeDepthRanges",value:function(n,r,o){var i,s=(i=this.edgePositions[n])!==null&&i!==void 0?i:-1;if(s<0)return;fr(this.depthRanges.edges,r,s),gr(this.depthRanges.edges,o,s)}},{key:"handleSettingsUpdate",value:function(){var n=this,r=this.internals.settings;if(this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries)this.camera.constrainState=function(o){return n.cleanCameraState(o,r.cameraPanBoundaries&&Q(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})};else this.camera.constrainState=null;if(this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint)this.gestureHint.kill(),this.gestureHint=null;return this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=r.tolerance,i=o===void 0?0:o,s=r.boundaries,l=O({},n),d=s||this.nodeExtent,c=J(d.x,2),u=c[0],f=c[1],h=J(d.y,2),p=h[0],g=h[1],m=[this.graphToViewport({x:u,y:p},{cameraState:n}),this.graphToViewport({x:f,y:p},{cameraState:n}),this.graphToViewport({x:u,y:g},{cameraState:n}),this.graphToViewport({x:f,y:g},{cameraState:n})],v=1/0,b=-1/0,y=1/0,x=-1/0;m.forEach(function(A){var{x:k,y:I}=A;v=Math.min(v,k),b=Math.max(b,k),y=Math.min(y,I),x=Math.max(x,I)});var _=b-v,S=x-y,D=this.getDimensions(),{width:R,height:E}=D,C=0,T=0;if(_>=R){if(b<R-i)C=b-(R-i);else if(v>i)C=v-i}else if(b>R+i)C=b-(R+i);else if(v<-i)C=v+i;if(S>=E){if(x<E-i)T=x-(E-i);else if(y>i)T=y-i}else if(x>E+i)T=x-(E+i);else if(y<-i)T=y+i;if(C||T){var w=this.viewportToFramedGraph({x:0,y:0},{cameraState:n}),P=this.viewportToFramedGraph({x:C,y:T},{cameraState:n});C=P.x-w.x,T=P.y-w.y,l.x+=C,l.y+=T}return l}},{key:"refreshMatrices",value:function(){var n=this.camera.getState(),r=this.getDimensions(),o=this.getGraphDimensions(),i=this.getStagePadding();this.matrix=ot(n,r,o,i),this.invMatrix=ot(n,r,o,i,!0),this.correctionRatio=Fi(this.matrix,n,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var n;this.emit("beforeProcess"),(n=this.internals.attachmentManager)===null||n===void 0||n.clear();var r=Uh(this.pickingState),o=this.processNodes(),i=this.pickingState.keys.node.length!==r.keys.node.length;if(this.pendingProcess==="full"||o||i)this.processEdges();if(Wh(this.pickingState,this.internals),!Hh(r,this.pickingState))this.internals.hoverResolver.invalidate();this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var n=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return n.internals.hoverResolver.frameRendered(),n.emit("afterRender"),n};if(this.renderFrame)cancelAnimationFrame(this.renderFrame),this.renderFrame=null;if(this.resize(),this.pendingProcess!=="none"||this.needToRefreshState)this.labelRenderer.labelsDirty=!0;if(this.pendingProcess!=="none")this.processData();if(this.needToRefreshState)this.refreshState();if(this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none")this.processData();if(this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var o=this.mouseCaptor,i=this.camera.isAnimating()||o.isMoving||o.draggedEvents||o.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),{labelProgram:l,labelBackgroundProgram:d}=s;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=d}var c=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;if(c)c.forEach(function(Y){return Y.resetDebugStats()});if(this.internals.settings.DEBUG_gpuTimerQueries)this.beginGpuTimerQuery();this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var u=this.getRenderParams(),f=ye.edge.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var h=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),g=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(h.bindFramebuffer(h.FRAMEBUFFER,this.pickingFrameBuffer),h.viewport(0,0,p,g),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(_s),this.internals.edgeDataTexture.bind(Ts),this.edgeFramePass.run(u,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(ys),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),{data:v,count:b}=m;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,u,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(xs)}if(this.internals.settings.renderEdgeLabels)this.labelRenderer.computeDisplayedEdgeLabels();var y=G(this.customLayerPrograms.values()),x;try{for(y.s();!(x=y.n()).done;){var _=x.value.program;if(_.preRender)_.preRender(u)}}catch(Y){y.e(Y)}finally{y.f()}h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA);var S=!this.internals.settings.hideLabelsOnMove||!i,D=G(this.depthLayers),R;try{for(D.s();!(R=D.n()).done;){var E=R.value,C=G(this.customLayerPrograms.values()),T;try{for(C.s();!(T=C.n()).done;){var w=T.value;if(w.depth===E)w.program.render(u)}}catch(Y){C.e(Y)}finally{C.f()}var P=this.depthRanges.edges[E];if(P&&(!this.internals.settings.hideEdgesOnMove||!i)){var A=G(P),k;try{for(A.s();!(k=A.n()).done;){var I=k.value,{offset:F,count:z}=I;if(z>0)this.edgeProgram.render(f,F,z)}}catch(Y){A.e(Y)}finally{A.f()}}if(this.internals.settings.renderEdgeLabels&&S)this.labelRenderer.renderEdgeLabelBackgrounds(ye.edgeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),E),this.labelRenderer.renderEdgeLabels(u,E);this.labelRenderer.cacheAttachments(E),this.labelRenderer.renderBackdrops(O(O({},u),{},{pickingFrameBuffer:null}),E);var N=this.depthRanges.nodes[E];if(N){var M=G(N),H;try{for(M.s();!(H=M.n()).done;){var W=H.value,{offset:X,count:V}=W;if(V>0)this.nodeProgram.render(u,X,V)}}catch(Y){M.e(Y)}finally{M.f()}}if(!S)continue;if(this.labelRenderer.renderAttachments(O(O({},u),{},{pickingFrameBuffer:null}),E),this.labelRenderer.renderLabelBackgrounds(ye.nodeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),E),this.internals.settings.renderLabels)this.labelRenderer.renderWebGLLabels(u,E)}}catch(Y){D.e(Y)}finally{D.f()}if(this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer)h.bindFramebuffer(h.READ_FRAMEBUFFER,this.pickingFrameBuffer),h.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),h.blitFramebuffer(0,0,p,g,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,h.COLOR_BUFFER_BIT,h.NEAREST);if(this.internals.settings.DEBUG_gpuTimerQueries)this.endGpuTimerQuery();if(this.pollGpuTimerQueries(),c)this.logRenderStats(c);return r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(n){return n!==null})}},{key:"logRenderStats",value:function(n){var r={},o=G(n),i;try{for(o.s();!(i=o.n()).done;){var s=i.value;r[s.constructor.name]=O({},s.debugStats)}}catch(l){o.e(l)}finally{o.f()}}},{key:"getGpuTimerExtension",value:function(){if(this.gpuTimerExt===void 0){if(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),!this.gpuTimerExt);}return this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var n=this.getGpuTimerExtension();if(!n)return;var r=this.webGLContext,o=r.createQuery();if(!o)return;r.beginQuery(n.TIME_ELAPSED_EXT,o),this.activeGpuTimerQuery=o}},{key:"endGpuTimerQuery",value:function(){if(!this.gpuTimerExt||!this.activeGpuTimerQuery)return;this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length===0)return;var n=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(u){var f=u.query;return n.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var o=n.getParameter(r.GPU_DISJOINT_EXT),i=[],s=G(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!n.getQueryParameter(d.query,n.QUERY_RESULT_AVAILABLE)){i.push(d);continue}if(!o)var c=n.getQueryParameter(d.query,n.QUERY_RESULT);n.deleteQuery(d.query)}}catch(u){s.e(u)}finally{s.f()}this.pendingGpuTimerQueries=i}},{key:"postEvaluateNode",value:function(n,r,o){var i=n;if(i.x===void 0)i.x=r.x;if(i.y===void 0)i.y=r.y;n.highlighted=o.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,c,u=J(this.nodeVariableEntries[s],2),f=u[0],h=u[1];i[f]=(d=(c=i[f])!==null&&c!==void 0?c:r[f])!==null&&d!==void 0?d:h.default}}},{key:"addNode",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.internals.graph.getNodeAttributes(n),o=this.stateManager.peekNodeState(n),i=this.nodeStyle(r,o,this.stateManager.graphState,this.internals.graph,this.internals.nodeDataCache[n]);if(this.postEvaluateNode(i,r,o),this.nodeReducer){var s=this.nodeReducer(n,i,r,o,this.stateManager.graphState,this.internals.graph);i=O(O({},i),s)}if(typeof i.x!=="number"||typeof i.y!=="number")throw Error('Sigma: could not find a valid position (x, y) for node "'.concat(n,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");if(this.internals.nodeShapeMap){if(!i.shape||!(i.shape in this.internals.nodeShapeMap))i.shape=Object.keys(this.internals.nodeShapeMap)[0]}else if(this.nodeShapeSlug)i.shape=this.nodeShapeSlug;this.internals.nodeDataCache[n]=i,this.nodeDataByRow[this.internals.nodeDataTexture.allocate(n)]=i,this.nodeGraphCoords[n]={x:i.x,y:i.y},St(this.internals.nodesWithForcedLabels,n,dt(i)),St(this.internals.nodesWithBackdrop,n,hr(i)),this.nodeBuckets.set(n,i.depth)}},{key:"updateNode",value:function(n){this.addNode(n);var r=this.internals.nodeDataCache[n];this.normalizationFunction.applyTo(r)}},{key:"moveNodes",value:function(n,r){var o=this.internals.nodeStyleAnalysis,{dependency:i,xAttribute:s,yAttribute:l,positionsFromAttributes:d}=o;if(!d||i==="graph-state")return!1;if(!r.every(function(v){return v===s||v===l}))return!1;var c=this.internals.graph;for(var u=0,f=n.length;u<f;u++){var h=""+n[u],p=c.getNodeAttributes(h),g=p[s],m=p[l];if(typeof g==="number"&&typeof m==="number")this.nodeGraphCoords[h]={x:g,y:m};else this.updateNode(h)}if(this.pendingProcess==="none")this.pendingProcess="nodes";return this.scheduleRender(),!0}},{key:"removeNode",value:function(n){gs(this.pickingState,"node",n),this.nodeBuckets.remove(n),delete this.internals.nodeDataCache[n],delete this.nodeGraphCoords[n],delete this.nodeProgramIndex[n];var r=this.internals.nodeDataTexture.getIndex(n);if(r>=0)this.nodeDataByRow[r]=void 0;this.internals.nodeDataTexture.free(n),this.internals.dragManager.removeNode(n),this.stateManager.removeNode(n),this.internals.nodesWithForcedLabels.delete(n),this.internals.nodesWithBackdrop.delete(n)}},{key:"postEvaluateEdge",value:function(n,r){var o=n;for(var i=0,s=this.edgeVariableEntries.length;i<s;i++){var l,d,c=J(this.edgeVariableEntries[i],2),u=c[0],f=c[1];o[u]=(l=(d=o[u])!==null&&d!==void 0?d:r[u])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(n,r,o){var i;if(o.parallelCount<=1)return;var s=this.internals.graph.source(n),l=this.internals.graph.target(n),d=s===l,c=d?r.selfLoopPath||r.path:r.parallelPath||r.path,u=c?this.edgePathsByName.get(c):void 0;if(!(u!==null&&u!==void 0&&u.spread))return;var f=(i=r.parallelSpread)!==null&&i!==void 0?i:0.25,h=u.spread.compute(o.parallelIndex,o.parallelCount,f);if(!d&&this.internals.graph.isDirected(n)&&s>l)h=-h;r[u.spread.variable]=h}},{key:"addEdge",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.internals.graph.getEdgeAttributes(n),o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:this.allocateEdge(n,this.internals.graph.source(n),this.internals.graph.target(n)),i=this.stateManager.peekEdgeState(n),s=this.edgeStyle(r,i,this.stateManager.graphState,this.internals.graph);if(this.postEvaluateEdge(s,r),this.edgeReducer){var l=this.edgeReducer(n,s,r,i,this.stateManager.graphState,this.internals.graph);s=O(O({},s),l)}this.applyEdgeSpread(n,s,i);var d=this.getDepthLayerIndex(s.depth);this.internals.edgeData[o]=s,this.edgeIsParallel[o]=i.parallelCount>1,this.edgeDepths[o]=d,St(this.internals.edgesWithForcedLabels,n,dt(s))}},{key:"addAllEdges",value:function(){var n=this,r=this.internals.graph,o=this.internals.edgeDataTexture,i=this.internals.nodeDataTexture.getHighWaterMark(),s=new Float64Array(r.size);r.forEachEdge(function(d,c,u,f){var h=n.allocateEdge(d,u,f),p=o.getSourceIndex(h),g=o.getTargetIndex(h);s[h]=p<g?p*i+g:g*i+p}),this.stateManager.resetParallelStates(),this.edgeGroups.rebuild(s,function(d){return o.getKeyAt(d)});var l=0;r.forEachEdge(function(d,c){return n.addEdge(d,c,l++)})}},{key:"allocateEdge",value:function(n,r,o){var i=this.internals.edgeDataTexture,s=this.internals.nodeDataTexture,l=i.allocate(n);return i.setExtremities(l,s.getIndex(r),s.getIndex(o)),l}},{key:"getDepthLayerIndex",value:function(n){var r=this.depthLayerIndex.get(n);if(r===void 0)throw Error('Sigma: "'.concat(n,'" is not a declared depth layer'));return r}},{key:"updateEdge",value:function(n){this.addEdge(n)}},{key:"removeEdge",value:function(n){gs(this.pickingState,"edge",n);var r=this.internals.edgeDataTexture.getIndex(n);if(r>=0)this.internals.edgeData[r]=void 0,this.edgePositions[r]=-1;this.internals.edgeDataTexture.free(n),this.stateManager.removeEdge(n),this.internals.edgesWithForcedLabels.delete(n)}},{key:"clearNodeIndices",value:function(){var n;if(this.labelRenderer.resetLabelGrid(),!this.autoRescaleFrozen)this.nodeExtent={x:[0,1],y:[0,1]};this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},this.nodeDataByRow=[],(n=this.internals.nodeDataTexture)===null||n===void 0||n.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.nodeBuckets.clearAll(),this.depthRanges.nodes={}}},{key:"clearEdgeIndices",value:function(){var n;this.internals.edgeData=[],this.edgeIsParallel=[],this.edgeDepths=[],this.edgePositions=[],(n=this.internals.edgeDataTexture)===null||n===void 0||n.clear(),this.internals.edgesWithForcedLabels.clear(),this.depthRanges.edges={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),ba(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),ba(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(n,r){var o,i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ft(this.pickingState,"node",n),s=this.internals.nodeDataCache[n];Qt((o=this.internals.nodeDataTexture).updateNode,o,[n,s.x,s.y,s.size,this.getNodeShapeId(s)].concat(j(ea(s)),[s.color]));var l=this.internals.nodeDataTexture.getIndex(n);this.nodeProgram.process(i,r,s,l),this.nodeProgramIndex[n]=r}},{key:"addEdgeToProgram",value:function(n,r,o){var i=this.internals.edgeData[n],s=this.internals.edgeDataTexture,l=s.getSourceIndex(n),d=s.getTargetIndex(n),c=l===d,u=this.edgeProgram.resolveEdgeIds(i,c,!c&&this.edgeIsParallel[n]),{pathId:f,headId:h,tailId:p,headLengthRatio:g,tailLengthRatio:m}=u;s.updateEdge(n,i.size,g,m,f,h,p),this.edgeProgram.process(o,r,this.nodeDataByRow[l],this.nodeDataByRow[d],i,n),this.edgePositions[n]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,minNodeSize:this.internals.settings.minNodeSize,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:_s,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:xs,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Ts,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:ys,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var n=this.internals.settings,{stagePadding:r,autoRescale:o}=n;return o?r||0:0}},{key:"getLayerElement",value:function(n){if(n==="mouse")return this.mouseLayer;var r=this.extraElements[n];if(!r)throw Error('Sigma: layer "'.concat(n,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var n=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(o){if(!n.webGLContext)return;if(o.preventDefault(),n.contextLost=!0,n.renderFrame)cancelAnimationFrame(n.renderFrame),n.renderFrame=null;n.gpuTimerExt=void 0,n.activeGpuTimerQuery=null,n.pendingGpuTimerQueries=[],n.emit("webglContextLost")}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){if(n.webGLContext&&!n.webGLContext.isContextLost())n.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var n=this.webGLContext,r=n.createFramebuffer();if(!r)throw Error("Sigma: cannot create picking frame buffer");n.bindFramebuffer(n.FRAMEBUFFER,r);var o=n.createTexture();if(!o)throw Error("Sigma: cannot create picking texture");n.bindTexture(n.TEXTURE_2D,o),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0);var i=n.createRenderbuffer();if(!i)throw Error("Sigma: cannot create picking depth buffer");if(n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT16,1,1),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,i),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error("Sigma: picking framebuffer is not complete");n.bindFramebuffer(n.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=o,this.pickingDepthBuffer=i}},{key:"initPrograms",value:function(n,r){var o=this,i=this.webGLContext,s=Ko(i,this.pickingFrameBuffer,o,n===null||n===void 0?void 0:n.nodes,r.antialiasNodes),{nodeProgram:l,labelProgram:d,backdropProgram:c,labelBackgroundProgram:u,attachmentProgram:f,framePass:h,shapeSlug:p,shapeNameToIndex:g,shapeGlobalIds:m,variables:v}=s;if(this.nodeProgram=l,this.nodeFramePass=h,this.nodeVariableEntries=Object.entries(v),p)this.nodeShapeSlug=p;var b=Zo(i,this.pickingFrameBuffer,o,n===null||n===void 0?void 0:n.edges,r.antialiasEdges,n===null||n===void 0?void 0:n.nodes),{edgeProgram:y,createLabelPrograms:x,framePass:_,variables:S,paths:D}=b;return this.createEdgeLabelPrograms=x,this.edgeProgram=y,this.edgeFramePass=_,this.edgeVariableEntries=Object.entries(S),this.edgePathsByName=new Map(D.map(function(R){return[R.name,R]})),{labelProgram:d,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:c,labelBackgroundProgram:u,attachmentProgram:f,nodeShapeMap:g!==null&&g!==void 0?g:null,nodeGlobalShapeIds:m!==null&&m!==void 0?m:null}}},{key:"restoreWebGLContext",value:function(){var n,r,o,i,s,l=this.internals;this.initPickingFramebuffer(),(n=l.nodeDataTexture)===null||n===void 0||n.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(o=l.edgeDataTexture)===null||o===void 0||o.restore(),(i=l.edgeFrameTexture)===null||i===void 0||i.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=G(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;u.program.kill(),u.program=u.factory(this.webGLContext)}}catch(f){d.e(f)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(n,r){var o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[n])throw Error('Sigma: a layer named "'.concat(n,'" already exists'));var i=jt(r,{position:"absolute"},{class:"sigma-".concat(n)});if(o.style)Object.assign(i.style,o.style);if(this.extraElements[n]=i,"beforeLayer"in o&&o.beforeLayer)this.getLayerElement(o.beforeLayer).before(i);else if("afterLayer"in o&&o.afterLayer)this.getLayerElement(o.afterLayer).after(i);else this.container.appendChild(i);return i}},{key:"createCanvas",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(n,"canvas",r)}},{key:"createWebGLContext",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=this.createCanvas(n,r);if(r.hidden)o.remove();var i=o.getContext("webgl2",O({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!i)throw Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i}},{key:"killLayer",value:function(n){if(n==="stage"||n==="mouse")throw Error('Sigma: cannot kill built-in layer "'.concat(n,'"'));var r=this.extraElements[n];if(!r)throw Error("Sigma: cannot kill layer ".concat(n,", which does not exist"));return r.remove(),delete this.extraElements[n],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(n,r,o){var i;if(!this.depthLayers.includes(r))throw Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(i=this.customLayerPrograms.get(n))===null||i===void 0||i.program.kill();var s=o(this.webGLContext);if(this.customLayerPrograms.set(n,{depth:r,factory:o,program:s}),s.cacheData)s.cacheData();return this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(n){var r=this.customLayerPrograms.get(n);if(r)r.program.kill(),this.customLayerPrograms.delete(n),this.scheduleRender();return this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(n){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=n,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(n){if(n===this.internals.graph)return this;if(this.stateManager.pruneNodes(function(r){return n.hasNode(r)}),this.stateManager.pruneEdges(function(r){return n.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null)cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null;return this.internals.graph=n,this.edgeGroups.graph=n,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var n=this.customBBox||this.nodeExtent;return{width:n.x[1]-n.x[0]||1,height:n.y[1]-n.y[0]||1}}},{key:"getNodeDisplayData",value:function(n){var r=this.internals.nodeDataCache[n];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(n){var r,o,i=this.internals.edgeData[(r=(o=this.internals.edgeDataTexture)===null||o===void 0?void 0:o.getIndex(""+n))!==null&&r!==void 0?r:-1];return i?Object.assign({},i):void 0}},{key:"getNodeState",value:function(n){return this.stateManager.getNodeState(n)}},{key:"getEdgeState",value:function(n){return this.stateManager.getEdgeState(n)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(n,r){return this.stateManager.setNodeState(n,r),this}},{key:"setEdgeState",value:function(n,r){return this.stateManager.setEdgeState(n,r),this}},{key:"setGraphState",value:function(n){return this.stateManager.setGraphState(n),this}},{key:"_setPanning",value:function(n){this.stateManager.setGraphState({isPanning:n})}},{key:"_setZooming",value:function(n){this.stateManager.setGraphState({isZooming:n})}},{key:"_hasNodeDrag",value:function(){var n=this.internals.dragManager;return!!(n.pendingNode||n.session)}},{key:"_showGestureHint",value:function(n){var r=this.internals.settings;if(r.gestureTarget!=="shared")return;this.gestureHint=this.gestureHint||new of(this.container),this.gestureHint.show(n,r)}},{key:"setNodesState",value:function(n,r){return this.stateManager.setNodesState(n,r),this}},{key:"setEdgesState",value:function(n,r){return this.stateManager.setEdgesState(n,r),this}},{key:"updateContainerCursor",value:function(){var n=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=n?$h(this.internals,n)||r:r}},{key:"installStyles",value:function(n,r){var o,i,s=this,l={nodes:(o=n===null||n===void 0?void 0:n.nodes)!==null&&o!==void 0?o:Tt.nodes,edges:(i=n===null||n===void 0?void 0:n.edges)!==null&&i!==void 0?i:Tt.edges,stage:n===null||n===void 0?void 0:n.stage},d=ro(l.nodes),c=io(l.edges),u=gn(l.nodes);if(this.nodeReducer)u.dependency="graph-state";var f=gn(l.edges);if(this.edgeReducer)f.dependency="graph-state";if(r.enableNodeDrag){var{xAttribute:h,yAttribute:p}=u;if((!h||!p)&&!r.dragPositionToAttributes&&!r.setNodeDragPosition)throw Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` or `setNodeDragPosition` setting.')}if(!(n!==null&&n!==void 0&&n.nodes)&&!jn.every(function(g){return s.depthLayers.includes(g)}))throw Error("Sigma: depthLayers must include ".concat(jn.join(", ")," for the built-in node styles."));if(!(n!==null&&n!==void 0&&n.edges)&&!qn.every(function(g){return s.depthLayers.includes(g)}))throw Error("Sigma: depthLayers must include ".concat(qn.join(", ")," for the built-in edge styles."));return this.stylesDeclaration=l,this.nodeStyle=d,this.edgeStyle=c,this.edgeStyleAnalysis=f,u}},{key:"refreshStageStyle",value:function(){var n=this.resolvedStageStyle.background;this.resolvedStageStyle=oo(this.stylesDeclaration.stage,this.stateManager.graphState);var r=this.resolvedStageStyle.background;if(r!==n)this.container.style.backgroundColor=r!==null&&r!==void 0?r:"";this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return O({},this.internals.settings)}},{key:"getSetting",value:function(n){return this.internals.settings[n]}},{key:"getStyles",value:function(){return O({},this.stylesDeclaration)}},{key:"setStyles",value:function(n){return this.internals.nodeStyleAnalysis=this.installStyles(n,this.internals.settings),this.refreshStageStyle(),this.refresh(),this}},{key:"getPrimitives",value:function(){return O({},this.internals.primitives)}},{key:"setSetting",value:function(n,r){return this.internals.settings[n]=r,aa(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(n,r){return this.setSetting(n,r(this.internals.settings[n])),this}},{key:"setSettings",value:function(n){return this.internals.settings=O(O({},this.internals.settings),n),aa(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(n){var r=this.width,o=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=vn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!n&&r===this.width&&o===this.height)return this;if(this.labelRenderer.labelsDirty=!0,this.pendingProcess==="none")this.pendingProcess="nodes";for(var i=0,s=[this.mouseLayer].concat(j(Object.values(this.extraElements)));i<s.length;i++){var l=s[i];l.style.width=this.width+"px",l.style.height=this.height+"px"}if(this.webGLContext)this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio);return this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var n=this;this.stateManager.flushGraphStateFlags();var r=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",i=!1;if(r)this.internals.graph.forEachNode(function(h){if(n.refreshNodeState(h))i=!0});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var s=G(this.stateManager.dirtyNodes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(this.refreshNodeState(d))i=!0}}catch(h){s.e(h)}finally{s.f()}}if(o)this.internals.graph.forEachEdge(function(h){if(n.refreshEdgeState(h))i=!0});else if(this.edgeStyleAnalysis.dependency!=="static"){var c=G(this.stateManager.dirtyEdges),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;if(this.refreshEdgeState(f))i=!0}}catch(h){c.e(h)}finally{c.f()}}if(this.stateManager.graphStateChanged&&this.stylesDeclaration.stage)this.refreshStageStyle();if(this.stateManager.clearDirtyTracking(),i)this.pendingProcess="full"}},{key:"refreshNodeState",value:function(n){var r=this.internals.nodeDataCache[n];if(!r||this.nodeReducer){var o,i,s,l,d=(o=this.internals.nodeDataCache[n])===null||o===void 0?void 0:o.depth,c=(i=this.internals.nodeDataCache[n])===null||i===void 0?void 0:i.zIndex,u=(s=this.internals.nodeDataCache[n])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(n);var f=this.internals.nodeDataCache[n];if(this.internals.attachmentManager&&f.labelAttachment!==u)this.internals.attachmentManager.invalidateNode(n);var h;if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap)h=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]];else h=_n(f.shape||"circle");if(Qt((l=this.internals.nodeDataTexture).updateNode,l,[n,f.x,f.y,f.size,h].concat(j(ea(f)),[f.color])),d&&f.depth!==d)this.updateNodeDepthRanges(n,d,f.depth);var p=this.nodeProgramIndex[n];if(p!==void 0)this.addNodeToProgram(n,p),this.nodeProgram.invalidateBuffers();return c!==void 0&&f.zIndex!==c}var g=this.internals.graph.getNodeAttributes(n),m=this.stateManager.peekNodeState(n),{size:v,shape:b,depth:y,zIndex:x,labelAttachment:_,rotationAlignment:S,labelRotationAlignment:D,color:R}=r;this.nodeStyle(g,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,g,m);var E=this.nodeGraphCoords[n],C=r.x!==E.x||r.y!==E.y;if(C)E.x=r.x,E.y=r.y;if(this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap){if(!r.shape||!(r.shape in this.internals.nodeShapeMap))r.shape=Object.keys(this.internals.nodeShapeMap)[0]}else if(this.nodeShapeSlug)r.shape=this.nodeShapeSlug;if(this.internals.attachmentManager&&r.labelAttachment!==_)this.internals.attachmentManager.invalidateNode(n);if(St(this.internals.nodesWithForcedLabels,n,dt(r)),St(this.internals.nodesWithBackdrop,n,hr(r)),C||r.size!==v||r.shape!==b||r.rotationAlignment!==S||r.labelRotationAlignment!==D||r.color!==R){var T,w;if(this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap)w=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]];else w=_n(r.shape||"circle");Qt((T=this.internals.nodeDataTexture).updateNode,T,[n,r.x,r.y,r.size,w].concat(j(ea(r)),[r.color]))}if(this.nodeBuckets.set(n,r.depth),r.depth!==y)this.updateNodeDepthRanges(n,y,r.depth);var P=this.nodeProgramIndex[n];if(P!==void 0)this.addNodeToProgram(n,P),this.nodeProgram.invalidateBuffers();return r.zIndex!==x}},{key:"refreshEdgeState",value:function(n){var r,o=this.internals.edgeDataTexture,i=o.getIndex(n),s=this.internals.edgeData[i];if(!s||this.edgeReducer){var l,d=s===null||s===void 0?void 0:s.depth,c=s===null||s===void 0?void 0:s.zIndex;this.updateEdge(n);var u=o.getIndex(n),f=this.internals.edgeData[u];if(d&&f.depth!==d)this.updateEdgeDepthRanges(u,d,f.depth);var h=(l=this.edgePositions[u])!==null&&l!==void 0?l:-1;if(h>=0)this.addEdgeToProgram(u,h,ft(this.pickingState,"edge",n)),this.edgeProgram.invalidateBuffers();return c!==void 0&&f.zIndex!==c}var p=this.internals.graph.getEdgeAttributes(n),g=this.stateManager.peekEdgeState(n),{depth:m,zIndex:v,size:b,path:y,selfLoopPath:x,parallelPath:_,head:S,tail:D}=s;if(this.edgeStyle(p,g,this.stateManager.graphState,this.internals.graph,s),this.postEvaluateEdge(s,p),this.applyEdgeSpread(n,s,g),St(this.internals.edgesWithForcedLabels,n,dt(s)),this.edgeDepths[i]=this.getDepthLayerIndex(s.depth),this.edgeIsParallel[i]=g.parallelCount>1,s.depth!==m)this.updateEdgeDepthRanges(i,m,s.depth);var R=(r=this.edgePositions[i])!==null&&r!==void 0?r:-1;if(R>=0){var E=s.size!==b||s.path!==y||s.selfLoopPath!==x||s.parallelPath!==_||s.head!==S||s.tail!==D,C=ft(this.pickingState,"edge",n);if(E)this.addEdgeToProgram(i,R,C),this.edgeProgram.invalidateBuffers();else this.edgeProgram.process(C,R,this.nodeDataByRow[o.getSourceIndex(i)],this.nodeDataByRow[o.getTargetIndex(i)],s,i),this.edgeProgram.invalidateBuffers()}return s.zIndex!==v}},{key:"refresh",value:function(n){var r=this,o=(n===null||n===void 0?void 0:n.skipIndexation)!==void 0?n===null||n===void 0?void 0:n.skipIndexation:!1,i=(n===null||n===void 0?void 0:n.schedule)!==void 0?n.schedule:!1,s=!n||!n.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E,C){return r.addNode(E,C)}),this.addAllEdges(),this.pendingProcess="full";else{var l,d,c=((l=n.partialGraph)===null||l===void 0?void 0:l.nodes)||[];for(var u=0,f=(c===null||c===void 0?void 0:c.length)||0;u<f;u++){var h,p,g=""+c[u],m=(h=this.internals.nodeDataCache[g])===null||h===void 0?void 0:h.labelAttachment;if(this.updateNode(g),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[g])!==null&&p!==void 0&&p.labelAttachment||m))this.internals.attachmentManager.invalidateNode(g);if(o){var v=this.nodeProgramIndex[g];if(v===void 0)throw Error('Sigma: node "'.concat(g,`" can't be repaint`));this.addNodeToProgram(g,v)}}if(o&&c.length>0)this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0;var b=(n===null||n===void 0||(d=n.partialGraph)===null||d===void 0?void 0:d.edges)||[];for(var y=0,x=b.length;y<x;y++){var _=""+b[y];if(this.updateEdge(_),o){var S,D=this.internals.edgeDataTexture.getIndex(_),R=(S=this.edgePositions[D])!==null&&S!==void 0?S:-1;if(R<0)throw Error('Sigma: edge "'.concat(_,`" can't be repaint`));this.addEdgeToProgram(D,R,ft(this.pickingState,"edge",_))}}if(o&&b.length>0)this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0;if(!o&&this.pendingProcess!=="full")this.pendingProcess=b.length>0?"full":"nodes"}if(i)this.scheduleRender();else this.render();return this}},{key:"scheduleRender",value:function(){var n=this;if(!this.renderFrame)this.renderFrame=requestAnimationFrame(function(){n.render()});return this}},{key:"scheduleRefresh",value:function(n){return this.refresh(O(O({},n),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(n,r){var o=this.camera.getState(),{ratio:i,angle:s,x:l,y:d}=o,c=this.internals.settings,{minCameraRatio:u,maxCameraRatio:f}=c;if(typeof f==="number")r=Math.min(r,f);if(typeof u==="number")r=Math.max(r,u);var h=r/i,p={x:this.width/2,y:this.height/2},g=this.viewportToFramedGraph(n),m=this.viewportToFramedGraph(p);return{angle:s,x:(g.x-m.x)*(1-h)+l,y:(g.y-m.y)*(1-h)+d,ratio:r}}},{key:"viewRectangle",value:function(){var n=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),o=this.viewportToFramedGraph({x:0,y:this.height});return{x1:n.x,y1:n.y,x2:r.x,y2:r.y,height:r.y-o.y}}},{key:"framedGraphToViewport",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,i=r.matrix||(o?ot(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=Ut(i,n);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,i=r.matrix||(o?ot(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=Ut(i,{x:n.x/this.width*2-1,y:1-n.y/this.height*2});if(isNaN(s.x))s.x=0;if(isNaN(s.y))s.y=0;return s}},{key:"viewportToGraph",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(n,r))}},{key:"graphToViewport",value:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(n),r)}},{key:"graphToFramedGraph",value:function(n){return this.normalizationFunction(n)}},{key:"framedGraphToGraph",value:function(n){return this.normalizationFunction.inverse(n)}},{key:"getGraphToViewportRatio",value:function(){var n={x:0,y:0},r={x:1,y:1},o=Math.sqrt(Math.pow(n.x-r.x,2)+Math.pow(n.y-r.y,2)),i=this.graphToViewport(n),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(i.x-s.x,2)+Math.pow(i.y-s.y,2));return l/o}},{key:"computeNodeExtent",value:function(){var n=this.nodeGraphCoords,r=Object.keys(n);if(!r.length)return{x:[0,1],y:[0,1]};var o=1/0,i=-1/0,s=1/0,l=-1/0;for(var d=0,c=r.length;d<c;d++){var u=n[r[d]],{x:f,y:h}=u;if(f<o)o=f;if(f>i)i=f;if(h<s)s=h;if(h>l)l=h}return{x:[o,i],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(n){return this.customBBox=n,this.scheduleRender(),this}},{key:"kill",value:function(){var n,r,o,i,s;if(this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeData=[],this.renderFrame)cancelAnimationFrame(this.renderFrame),this.renderFrame=null;var l=this.container;while(l.firstChild)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(n=this.internals.edgeLabelProgram)===null||n===void 0||n.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(o=this.internals.attachmentProgram)===null||o===void 0||o.kill(),(i=this.internals.attachmentManager)===null||i===void 0||i.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var d=G(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value.program;u.kill()}}catch(p){d.e(p)}finally{d.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas)this.sdfAtlas=null;if(this.internals.nodeDataTexture)this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null;if(this.internals.nodeFrameTexture)this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null;if(this.internals.edgeDataTexture)this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null;if(this.internals.edgeFrameTexture)this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null;if(this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var h in this.extraElements)this.extraElements[h].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return n/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])}(pn);var As=pf;function Ds(e){var a=e!==null&&e!==void 0?e:{},t=a.segments,n=t===void 0?16:t,r=`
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
`;return{name:"curved",segments:n,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(i,s,l){return(i-(s-1)/2)*l}}}}var jr=ka(Us(),1);var Of=/data|date|(^|_)dt(_|$)|(^|_)dat(_|$)|^dat[A-Z]|_at$/i,Mr=/nasc|situacao|atualiza|carga|extracao|ingest|update|modific|geracaoconjunto|alteracao|vencimento|(^|_)fim|encerramento/i,Bf=/^anm|periodo_?referencia|competencia/i;function Cn(e){if(e==null||e==="")return null;if(typeof e==="number"){if(e>100000000000){let n=new Date(e);return n.getUTCFullYear()*1e4+(n.getUTCMonth()+1)*100+n.getUTCDate()}return null}let a=String(e).trim(),t=a.match(/^(\d{4})-(\d{2})-(\d{2})/);if(t)return+t[1]*1e4+ +t[2]*100+ +t[3];if(t=a.match(/^(\d{2})\/(\d{2})\/(\d{4})/),t)return+t[3]*1e4+ +t[2]*100+ +t[1];if(t=a.match(/^(\d{4})-(\d{2})$/),t&&+t[2]>=1&&+t[2]<=12)return+t[1]*1e4+ +t[2]*100;if(t=a.match(/^(\d{2})\/(\d{4})$/),t&&+t[1]>=1&&+t[1]<=12)return+t[2]*1e4+ +t[1]*100;if(t=a.match(/^(\d{4})$/),t&&+t[1]>=1000)return+t[1]*1e4;if(/^\d{12,}$/.test(a))return Cn(Number(a));return null}function Wf(e,a,t){let n=Number(e[a]);if(Number.isInteger(n)&&n>=180001&&n<=220012){let o=n%100;return o>=1&&o<=12?Math.floor(n/100)*1e4+o*100:null}if(!Number.isInteger(n)||n<1800||n>2200)return null;let r=t?Number(e[t]):NaN;return n*1e4+(Number.isInteger(r)&&r>=1&&r<=12?r*100:0)}function Gr(e){if(e.length===0)return null;let a=Object.keys(e[0]),t=a.find((i)=>/^(ano|year)/i.test(i)&&!Mr.test(i)),n=a.find((i)=>/^mes/i.test(i)&&!Mr.test(i)),r=t?(i)=>Wf(i,t,n):null,o=[];for(let i of a){if(!(Of.test(i)||Bf.test(i))||Mr.test(i))continue;let s=0,l=0;for(let d of e){let c=d[i];if(c==null||c==="")continue;if(s++,Cn(c)!=null)l++}if(s>0&&l/s>=0.8)o.push(i)}if(o.length===0)return r;return(i)=>{for(let s of o){let l=Cn(i[s]);if(l!=null)return l}return r?.(i)??null}}function Hs(e){let a=Gr(e);if(!a)return e;return e.map((t,n)=>({row:t,i:n,k:a(t)})).sort((t,n)=>{if(t.k==null&&n.k==null)return t.i-n.i;if(t.k==null)return 1;if(n.k==null)return-1;return n.k-t.k||t.i-n.i}).map((t)=>t.row)}function Uf(){return new Date().getFullYear()+1}function Or(e){if(e==null||!Number.isFinite(e))return null;let a=Math.floor(e/1e4);return a>=1901&&a<=Uf()?a:null}function $s(e,a,t,n,r){let o=new Set,i=(u)=>{if(r.untilYear==null)return!1;let f=n(u);return f!=null&&f>r.untilYear},s=(u)=>{o.add(u);for(let f of e.children.get(u)??[])s(f)},l=new Set([e.root]),d=(u)=>{l.add(u);let f=e.children.get(u)??[],h=!1;for(let g of f){if(u===e.root&&r.hiddenChips.has(g)){s(g),c(g);continue}if(d(g))h=!0}if(u===e.root)return!0;let p=!i(u)&&!(t(u)&&f.length>0&&!h);if(!p)o.add(u);return p},c=(u)=>{l.add(u);for(let f of e.children.get(u)??[])c(f)};d(e.root);for(let u of a)if(!l.has(u)&&i(u))o.add(u);return o}function Vs(e,a,t=8){let n=Math.max(0,a-e),r=[1,2,5,10,20,25,50].find((s)=>n/s<=t-1)??100,o=Math.ceil(e/r)*r,i=[];for(let s=o;s<=a;s+=r)i.push(s);return i}var js=["#4a72a0","#c07830","#b04a4c","#5a9490","#4a8040","#b09030","#8060a0","#c07880","#806050","#909090"],qr={empresa:"#4a72a0",socio:"#7a9ec0",contrato:"#b07838",doacao:"#8060a0",estabelecimento:"#4a7a9a",pagamento:"#a04848",registro:"#3a8878"},Hf="#f0c060",$f="#2a2a3a",qs="#1e2436",il="#3a4a6a",Xs="#6a8ab0",Ys=0,Br=new Map,Xr=new Set,nn=new Set,We=new Map,an=new Map,Ks=new Set,Fn=new Map,Se=null,De=null,ue=null,on="",de="radial",Yr=10,wa=null,Vf=new Set([10,20,30,40]),Ta=768;function Be(){return window.innerWidth<=Ta}var jf=60;function Kr(e){return e<jf?"radial":"pack"}var tt=new Set,qf=new Set,Ct=null,It=new Map,Zr=new Map,zn=null,Ra=null,ni=null,ol=null,ai=window.__DATASET_COLORS??{},Xf=window.__DATASET_META??{},Yf=new Set,sl=[],ri="",Kf="";function Zf(e,a,t){let n=(h)=>parseInt(h.slice(1),16),r=n(e)>>16&255,o=n(e)>>8&255,i=n(e)&255,s=n(a)>>16&255,l=n(a)>>8&255,d=n(a)&255,c=Math.round(r+(s-r)*t).toString(16).padStart(2,"0"),u=Math.round(o+(l-o)*t).toString(16).padStart(2,"0"),f=Math.round(i+(d-i)*t).toString(16).padStart(2,"0");return`#${c}${u}${f}`}function Qf(e){return e.replace(/\D/g,"").length===14}function Jf(e){return e.replace(/\D/g,"").slice(0,8)}function vt(e){let a=document.getElementById("status");if(a)a.textContent=e}function Zs(e){let a=document.getElementById("status");if(!a)return;a.dataset.loading=e?"true":"false"}function eg(e){let a=Math.max(0,Math.floor(e/1000)),t=Math.floor(a/60),n=String(a%60).padStart(2,"0");return`${t}:${n}`}function tg(e){let a=performance.now();Zs(!0);let t=()=>{vt(`${e} ${eg(performance.now()-a)}`)};t();let n=window.setInterval(t,1000);return{stop(r){window.clearInterval(n);let o=Math.max(0,performance.now()-a);if(Zs(!1),r)vt(r);return o}}}function ii(e,a){return`${e}|${JSON.stringify(a)}`}function Wr(){return String(Yr)}function Qs(e){let a=Number(e??"");if(!Number.isFinite(a))return 10;return Vf.has(a)?a:10}var Sa=new Map;function ll(e,a){let t=Sa.get(a)??[a],n=[];for(let r of t){if(!e.hasNode(r))continue;for(let o of e.neighbors(r)){let i=We.get(o);if(i==="group"||i==="empresa")continue;if(o===on)continue;n.push(o)}}return n}function ng(){let e=new Set;if(!ue)return e;let a=wa,t=We.get(ue),n=[];if(t==="group"&&a?.hasNode(ue))for(let r of ll(a,ue))n.push(...an.get(r)??[]);else n.push(...an.get(ue)??[]);for(let r of n)e.add(ii(r.datasetId,r.attributes));return e}function rn(){let e=ng(),a=document.querySelectorAll(".lookup-table tbody tr[data-row-signature]");for(let t of a){let n=t.dataset.rowSignature,r=!!n&&e.has(n);t.classList.toggle("linked",r)}}var Js=500,ag=160,rg=600;function el(e){return Math.round(Math.min(Js,Math.max(ag,Js*e/rg)))}var Pt=new WeakMap;function Aa(e,a){e.previousElementSibling?.classList.toggle("expanded",a);let n=e.classList.contains("expanded"),r=Pt.get(e),o=n||r?e.getBoundingClientRect().height:0;if(r?.cancel(),Pt.delete(e),a===n&&!r)return;let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(a){if(e.classList.add("expanded"),i)return;let l=e.scrollHeight,d=el(l-o),c=e.animate([{height:`${o}px`,opacity:o?1:0.4},{height:`${l}px`,opacity:1}],{duration:d,easing:"cubic-bezier(0.22, 1, 0.36, 1)"});e.querySelector(".lookup-table")?.animate([{transform:"translateY(-10px)"},{transform:"none"}],{duration:d,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}),Pt.set(e,c),c.finished.then(()=>Pt.delete(e),()=>{});return}if(i||!o){e.classList.remove("expanded");return}let s=e.animate([{height:`${o}px`,opacity:1},{height:"0px",opacity:0.4}],{duration:el(o),easing:"cubic-bezier(0.65, 0, 0.35, 1)"});Pt.set(e,s),s.finished.then(()=>{Pt.delete(e),e.classList.remove("expanded")},()=>{})}function ig(e){let a=document.getElementById("lookup-panel"),t=document.getElementById("lookup-body");if(!a||!t)return;let n=t.querySelector(`.lookup-section[data-dataset-id="${e}"]`);if(!n)return;let r=n.querySelector(".lookup-section-header"),o=n.querySelector(".lookup-section-body");for(let i of t.querySelectorAll(".lookup-section-body.expanded"))if(i!==o)Aa(i,!1);if(o)ei(o),Aa(o,!0);r?.classList.add("expanded"),a.classList.add("open"),n.scrollIntoView({behavior:"smooth",block:"start"})}function Qr(e,a=!1){vt(e);let t=document.getElementById("loading-overlay");if(!t)return;t.style.display="",t.classList.add("failed");let n=t.querySelector(".loading-text");if(n)n.textContent=e;if(t.querySelector(".loading-retry")?.remove(),!a)return;let r=document.createElement("button");r.type="button",r.className="loading-retry",r.textContent="Tentar de novo",r.addEventListener("click",()=>location.reload()),t.appendChild(r)}var og=20000;async function sg(e){let a=`entities/${e}.json`,t=new AbortController,n=setTimeout(()=>t.abort(),og);try{let r=await fetch(a,{signal:t.signal});if(!r.ok){let o=await r.text().catch(()=>"(unreadable)");throw Error(`API error ${r.status}`)}return await r.json()}finally{clearTimeout(n)}}function lg(e){if(!Br.has(e))Br.set(e,js[Ys%js.length]),Ys++;return Br.get(e)}function dg(e){let a=parseInt(e.slice(1),16),t=Math.min(255,(a>>16&255)+80),n=Math.min(255,(a>>8&255)+80),r=Math.min(255,(a&255)+80);return`#${t.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}`}function tl(e,a,t){let n=typeof t==="string"?{empresaId:t}:t??{};if(n.datasetId){let i=ai[n.datasetId]??qr[e]??"#888888";return{label:"",fullLabel:a,size:9,color:i,type:"circle",x:Math.random()*10,y:Math.random()*10}}let r=n.empresaId?lg(n.empresaId):"#aaaaaa",o;if(e==="empresa")o=n.isRoot?22:18;else if(e==="socio")o=11;else o=9;return{label:a,fullLabel:a,size:o,isRoot:n.isRoot??!1,color:e==="empresa"?r:dg(r),type:"circle",x:Math.random()*10,y:Math.random()*10}}function In(){return{color:il,size:1.2,zIndex:1}}function nl(e){if(e==null)return!0;let a=(typeof e==="object"?JSON.stringify(e):String(e)).trim();return a===""||a==="-"||a==="—"||a==="null"}function Ea(e){if(e==null)return"—";if(typeof e==="object")return JSON.stringify(e);return String(e)}function ug(e,a,t,n,r){let o=`${e}|${a}|${JSON.stringify(r)}`;if(Ks.has(o))return;Ks.add(o);let i=an.get(e)??[];i.push({datasetId:a,datasetLabel:t,relatedCompanyCnpj:n,attributes:r}),an.set(e,i)}var cg={br_cgu_licitacao_contrato:"\uD83D\uDCCB",br_cgu_cartao_pagamento:"\uD83D\uDCB3",br_cgu_compras_governamentais:"\uD83D\uDED2",br_tse_eleicoes:"\uD83D\uDDF3",br_ms_cnes:"\uD83C\uDFE5",br_me_exportadoras_importadoras:"\uD83C\uDF10"};function hg(e){return cg[e]??"◈"}function Pn(e,a,t,n,r){if(!Xr.has(a)){Xr.add(a),We.set(a,"group");let i=a.startsWith("group:")?a.split(":").slice(2).join(":"):"",s=i?hg(i):"",l=s?`${s} ${t}`:t;e.addNode(a,{label:l,fullLabel:l,size:15,color:n,type:"circle",x:Math.random()*10,y:Math.random()*10})}let o=`${r}→${a}`;if(!nn.has(o)&&e.hasNode(r)&&e.hasNode(a)){if(nn.add(o),!e.hasEdge(r,a))e.addEdge(r,a,In())}}function dl(e){let a=on;if(!a||!e.hasNode(a))return;let{children:t}=La(e,a);e.setNodeAttribute(a,"x",0),e.setNodeAttribute(a,"y",0);let n=t.get(a)??[];if(n.length===0)return;let r=t,o=new Map,i=(f)=>{let h=1+(r.get(f)??[]).reduce((p,g)=>p+i(g),0);return o.set(f,h),h};i(a);let s=new Map,l=(f,h)=>{let p=r.get(f)??[];s.set(h,Math.max(s.get(h)??0,p.length));for(let g of p)l(g,h+1)};l(a,0);let d=[0,Math.max(180,n.length*50)],c=(f)=>{while(d.length<=f){let h=d.length-1;d.push(d[h]+Math.max(160,Math.max(1,s.get(h)??1)*38))}return d[f]},u=(f,h,p,g)=>{let m=r.get(f)??[];if(m.length===0)return;let v=m.reduce((_,S)=>_+(o.get(S)??1),0),b=h===0?g:g*0.82,y=p+(g-b)/2,x=c(h+1);for(let _ of m){let S=b*(o.get(_)??1)/v,D=y+S/2;e.setNodeAttribute(_,"x",Math.cos(D)*x),e.setNodeAttribute(_,"y",Math.sin(D)*x),u(_,h+1,y,S),y+=S}};u(a,0,-Math.PI/2,2*Math.PI)}function La(e,a){let t=new Map,n=new Map([[a,0]]),r=new Set([a]),o=[a],i=(s,l)=>{let d=String(We.get(s)??""),c=String(We.get(l)??"");if(d!==c)return d.localeCompare(c);let u=String(e.getNodeAttribute(s,"fullLabel")??e.getNodeAttribute(s,"label")??s),f=String(e.getNodeAttribute(l,"fullLabel")??e.getNodeAttribute(l,"label")??l);return u.localeCompare(f)};while(o.length>0){let s=o.shift(),l=n.get(s)??0,d=[],c=e.neighbors(s).filter((u)=>e.hasNode(u)).sort(i);for(let u of c){if(r.has(u))continue;r.add(u),n.set(u,l+1),d.push(u),o.push(u)}t.set(s,d)}return{children:t,depth:n,visited:r}}function fg(e){let a=on;if(!a||!e.hasNode(a))return;let{children:t,depth:n,visited:r}=La(e,a),o=new Map,i=0,s=(b)=>{let y=t.get(b)??[];if(y.length===0){let S=i++;return o.set(b,S),S}let x=y.map(s),_=(x[0]+x[x.length-1])/2;return o.set(b,_),_};s(a);let l=Math.max(...n.values(),0),d=Math.max(i,1),c=Math.max(...[...r].map((b)=>String(e.getNodeAttribute(b,"fullLabel")??e.getNodeAttribute(b,"label")??"").length),0),u=Math.max(1,Math.min(1.8,c/24)),f=Math.max(84,Math.min(220,2600/d*u)),h=Math.max(360,Math.min(760,5200/(l+1)*Math.min(1.7,u))),p=o.get(a)??0,g=(l+1)*h/2;for(let b of r){let y=n.get(b)??0,x=o.get(b)??0,_=String(We.get(b)??""),S=_==="group"?18:_==="empresa"?-12:_==="socio"?12:0;e.setNodeAttribute(b,"x",y*h-g+S),e.setNodeAttribute(b,"y",(x-p)*f)}let m=e.nodes().filter((b)=>!r.has(b));if(m.length===0)return;let v=Math.max(220,m.length*24);m.forEach((b,y)=>{let x=y/m.length*2*Math.PI;e.setNodeAttribute(b,"x",-h),e.setNodeAttribute(b,"y",v*Math.sin(x))})}function gg(e){let a=on;if(!a||!e.hasNode(a))return;let{children:t,visited:n}=La(e,a),r=new Map,o=(h)=>{let g=1+(t.get(h)??[]).reduce((m,v)=>m+o(v),0);return r.set(h,g),g},i=o(a),s=Math.max(180,Math.sqrt(i)*30),l=(h,p,g,m,v)=>{for(let b of m){let y=g+b.radius+v;if(Math.hypot(h-b.x,p-b.y)<y)return!0}return!1},d=(h)=>{let p=[...h].sort((T,w)=>(r.get(w)??1)-(r.get(T)??1)),g=[],m=(T)=>Math.max(1,Math.sqrt(r.get(T)??1)),v=0.35,b=0.95,y=0.18;for(let T of p){let w=m(T),P=null;for(let A=0;A<=2200;A+=0.35){let k=Math.max(w+0.25,0.95*Math.sqrt(A)+w+0.12),I=Math.cos(A)*k,F=Math.sin(A)*k;if(l(I,F,w,g,0.18))continue;P={id:T,x:I,y:F,radius:w};break}if(!P){let A=(g.length+1)*(w*2.2+0.18);P={id:T,x:A,y:0,radius:w}}g.push(P)}let x=1/0,_=-1/0,S=1/0,D=-1/0,R=1;for(let T of g)x=Math.min(x,T.x-T.radius),_=Math.max(_,T.x+T.radius),S=Math.min(S,T.y-T.radius),D=Math.max(D,T.y+T.radius);let E=(x+_)/2,C=(S+D)/2;for(let T of g)T.x-=E,T.y-=C,R=Math.max(R,Math.hypot(T.x,T.y)+T.radius);return{circles:g,extentRadius:R}},c=(h,p,g,m)=>{e.setNodeAttribute(h,"x",p),e.setNodeAttribute(h,"y",g);let v=t.get(h)??[];if(v.length===0)return;let{circles:b,extentRadius:y}=d(v),_=Math.max(m*0.86,28)/y;for(let S of b){let D=S.radius*_;c(S.id,p+S.x*_,g+S.y*_,D)}};c(a,0,0,s);let u=e.nodes().filter((h)=>!n.has(h));if(u.length===0)return;let f=Math.max(220,u.length*24);u.forEach((h,p)=>{let g=p/u.length*2*Math.PI;e.setNodeAttribute(h,"x",-s*1.7),e.setNodeAttribute(h,"y",f*Math.sin(g))})}function oi(e,a,t){requestAnimationFrame(()=>{if(de==="3d")return;if(de==="forceatlas2"){let n=jr.default.inferSettings(e);jr.default.assign(e,{iterations:150,settings:n})}else if(de==="pack")gg(e);else if(de==="collapsible-tree")fg(e);else dl(e);Se?.refresh(),t?.()})}function pg(){let e=document.createElement("style");e.textContent=`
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
    @media (min-width: ${Ta+1}px) {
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
    .layout-btn:focus-visible, .gd-play:focus-visible {
      outline: 2px solid #e8b84b;
      outline-offset: 1px;
    }
    /* Bottom dock: timeline, over the graph's bottom edge. */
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
    @media (min-width: ${Ta+1}px) {
      body[data-details-open][data-lookup-dock="right"] #layout-rail {
        left: calc(var(--details-w, 0px) + 12px);
      }
    }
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
    @media (max-width: ${Ta}px) {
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
      .gd-play { width: 44px; height: 44px; }
      .gd-track { height: 44px; }
      .gd-range::-webkit-slider-thumb { width: 6px; height: 44px; }
      .gd-range::-moz-range-thumb { width: 6px; height: 44px; }
    }
  `,document.head.appendChild(e)}function ul(e,a,t){let n=()=>typeof a==="function"?a():a,r=document.createElement("div");r.className="panel-resizer";let o=()=>{let g=n();r.style.left=g==="right"?"auto":"0",r.style.right=g==="right"?"0":"auto",r.style.display=g==="bottom"?"none":"block"};r.style.cssText=`
    position: absolute;
    top: 0;
    width: 6px;
    height: 100%;
    cursor: ew-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `,o(),e.appendChild(r);let i=!1,s=0,l=0;r.addEventListener("pointerdown",(g)=>{if(n()==="bottom")return;i=!0,s=g.clientX,l=e.offsetWidth,e.style.transition="none",g.preventDefault(),g.stopPropagation()}),document.addEventListener("pointermove",(g)=>{if(!i)return;let m=g.clientX-s,v=n()==="right"?l+m:l-m;if(v>=240&&v<=window.innerWidth*0.9)e.style.width=v+"px",t?.()}),document.addEventListener("pointerup",()=>{i=!1});let d=document.createElement("div");d.className="panel-resizer-v",d.style.cssText=`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 10px;
    cursor: ns-resize;
    z-index: 10;
    background: transparent;
    touch-action: none;
  `,e.appendChild(d);let c=!1,u=0,f=0;d.addEventListener("pointerdown",(g)=>{if(n()!=="bottom")return;c=!0,u=g.clientY,f=e.getBoundingClientRect().height,e.style.transition="none",g.preventDefault(),g.stopPropagation()}),document.addEventListener("pointermove",(g)=>{if(!c)return;let m=u-g.clientY,v=f+m,b=window.innerHeight*0.2,y=window.innerHeight*0.92;if(v>=b&&v<=y){if(e.style.maxHeight=v+"px",n()==="bottom")e.style.height=v+"px";t?.()}}),document.addEventListener("pointerup",()=>{c=!1});let h=()=>{d.style.display=n()==="bottom"?"block":"none"};h();let p=()=>{o(),h()};return window.addEventListener("resize",p),p}function Nn(e){e.classList.remove("open")}function cl(e){let a=()=>{e.inert=!e.classList.contains("open")};a(),new MutationObserver(a).observe(e,{attributes:!0,attributeFilter:["class"]})}document.addEventListener("keydown",(e)=>{if(e.key!=="Escape"||e.defaultPrevented)return;for(let a of["node-details-close","lookup-close"]){let t=document.getElementById(a),n=t?.closest("aside");if(t&&n?.classList.contains("open")){t.click(),e.preventDefault();return}}});function nt(){let e=document.getElementById("graph-container"),a=document.getElementById("lookup-panel");if(!e||!a)return;let t=Da(),n=document.getElementById("node-details-panel"),r=!!n?.classList.contains("open");if(document.body.toggleAttribute("data-details-open",r),document.body.style.setProperty("--bottom-h",`${a.offsetHeight}px`),n)document.body.style.setProperty("--details-w",`${n.offsetWidth}px`);let i=!Be()&&(a.classList.contains("open")||t==="bottom"&&r)?t==="bottom"?a.offsetHeight:a.offsetWidth:0,s=document.getElementById("lookup-fab");if(s)s.hidden=a.classList.contains("open");e.style.marginLeft=i&&t==="left"?`${i}px`:"",e.style.width=i&&t!=="bottom"?`calc(100% - ${i}px)`:"",e.style.marginBottom=i&&t==="bottom"?`${i}px`:"",vg()}var Ur=0;function vg(){if(Ur)return;Ur=requestAnimationFrame(()=>{Ur=0,Se?.resize(),Se?.refresh({skipIndexation:!0})})}window.addEventListener("resize",nt);var pt=["left","right","bottom"],hl=()=>Be()?"datative.lookupDock.mobile":"datative.lookupDock",Hr=(e)=>`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.75"/>${e}</svg>`,mg={left:Hr('<path d="M6 2.25v11.5"/>'),right:Hr('<path d="M10 2.25v11.5"/>'),bottom:Hr('<path d="M1.75 9.5h12.5"/>')},bg={left:"esquerda",right:"direita",bottom:"embaixo"};function Da(){let e=document.getElementById("lookup-panel")?.dataset.dock;return pt.includes(e??"")?e:"left"}function al(){try{let e=localStorage.getItem(hl())??"";if(pt.includes(e))return e}catch{}return Be()?"bottom":"left"}function yg(){let e=document.createElement("aside");e.id="lookup-panel",e.tabIndex=-1,e.setAttribute("aria-label","Bases de dados"),e.innerHTML=`
    <div id="lookup-header">
      <button id="lookup-back" style="display:none">← Voltar</button>
      <span id="lookup-title">CNPJ</span>
      <div id="lookup-actions">
        <button id="lookup-dock" type="button"></button>
        <button id="lookup-close">✕</button>
      </div>
    </div>
    <div id="lookup-body"></div>
  `,document.body.appendChild(e);let a=document.createElement("button");a.id="lookup-fab",a.type="button",a.textContent="Bases",a.addEventListener("click",(i)=>{if(Be())Nn(document.getElementById("node-details-panel"));if(e.classList.add("open"),nt(),i.detail===0)e.inert=!1,e.focus({preventScroll:!0})}),document.body.appendChild(a),document.getElementById("lookup-close").addEventListener("click",()=>{let i=e.contains(document.activeElement);if(Nn(e),sl.length=0,nt(),i||document.activeElement===document.body)a.focus({preventScroll:!0})}),cl(e);let t=ul(e,()=>{let i=Da();return i==="left"?"right":i==="right"?"left":"bottom"},nt),n=document.getElementById("lookup-dock"),r=(i)=>{e.dataset.dock=i,document.body.dataset.lookupDock=i,e.style.width="",e.style.height="",e.style.maxHeight="",e.style.transition="none",t();let s=pt[(pt.indexOf(i)+1)%pt.length];n.innerHTML=mg[s],n.title=`Mover painel para ${bg[s]}`,n.setAttribute("aria-label",n.title),nt(),requestAnimationFrame(()=>{e.style.transition=""})};n.addEventListener("click",()=>{let i=Da(),s=pt[(pt.indexOf(i)+1)%pt.length];try{localStorage.setItem(hl(),s)}catch{}r(s)}),r(al());let o=Be();return window.addEventListener("resize",()=>{if(Be()===o)return;o=Be(),r(al())}),e}function xg(){let e=document.createElement("aside");e.id="node-details-panel",e.setAttribute("aria-label","Detalhes do nó"),e.innerHTML=`
    <div id="node-details-header">
      <span id="node-details-title">Detalhes do nó</span>
      <button id="node-details-close">✕</button>
    </div>
    <div id="node-details-body"><div class="node-detail-empty">Clique em um nó para ver os atributos.</div></div>
  `,document.body.appendChild(e),document.getElementById("node-details-close").addEventListener("click",()=>{Nn(e)});let a=ul(e,()=>{let t=Da();if(t==="bottom"&&Be())return"bottom";return t==="right"?"right":"left"},nt);return document.getElementById("lookup-dock")?.addEventListener("click",a),new MutationObserver(nt).observe(e,{attributes:!0,attributeFilter:["class"]}),cl(e),e}function si(e,a){let t=document.getElementById("node-details-panel"),n=document.getElementById("node-details-title"),r=document.getElementById("node-details-body"),o=Ea(a.getNodeAttribute(e,"label"))||e,i=We.get(e)??"desconhecido",s=an.get(e)??[];if(i==="group"&&s.length===0)for(let h of ll(a,e))s=s.concat(an.get(h)??[]);n.textContent=o,r.innerHTML="";let l=new Set(["x","y","size","color","type","zIndex","highlighted","hidden","forceLabel","label","fullLabel"]),d=a.getNodeAttributes(e),c=document.createElement("table");c.className="node-detail-meta node-detail-table";let u=[`<tr><th>Tipo</th><td>${i}</td></tr>`,...Object.entries(d).filter(([h,p])=>!l.has(h)&&!nl(p)).map(([h,p])=>`<tr><th>${h}</th><td>${Ea(p)}</td></tr>`)];if(c.innerHTML=`<tbody>${u.join("")}</tbody>`,e!==ri&&fl.has(e)){let h=document.createElement("a");h.className="cnpj-link node-entity-link",h.textContent="abrir a rede desta entidade →",h.href=gl.replace("__ID__",encodeURIComponent(e)),h.target="_blank",h.rel="noopener",r.appendChild(h)}r.appendChild(c);let f=()=>{if(Be())Nn(document.getElementById("lookup-panel")),nt();t.classList.add("open")};if(s.length===0){f();return}for(let h of s){let p=document.createElement("section");p.className="node-detail-entry";let g=document.createElement("h4");g.textContent=`${h.datasetLabel} · CNPJ raiz ${h.relatedCompanyCnpj}`,p.appendChild(g);let m=document.createElement("table");m.className="node-detail-table";let v=document.createElement("tbody");for(let[b,y]of Object.entries(h.attributes)){if(nl(y))continue;let x=document.createElement("tr"),_=document.createElement("th");_.textContent=b;let S=document.createElement("td");S.textContent=Ea(y),x.appendChild(_),x.appendChild(S),v.appendChild(x)}m.appendChild(v),p.appendChild(m),r.appendChild(p)}f()}var Jr=new WeakMap;function ei(e){let a=Jr.get(e);if(!a)return;Jr.delete(e),a()}var rl=100,fl=new Set(window.__PUBLISHED_IDS__??[]),gl=window.__ENTITY_HREF__??"?cnpj=__ID__";function _g(e,a){let t=Object.keys(e.rows[0]),n=new Set(e.cnpjColumnNames??[]),r=document.createElement("table");r.className="lookup-table";let o=document.createElement("tr");for(let u of t){let f=document.createElement("th");f.textContent=u,o.appendChild(f)}let i=document.createElement("thead");i.appendChild(o);let s=document.createElement("tbody");r.append(i,s),a.appendChild(r),s.addEventListener("click",(u)=>{let f=u.target.closest("tr[data-row-signature]");if(!f)return;let h=Fn.get(f.dataset.rowSignature);if(!h||h.size===0||!wa)return;let p=[...h][0];ue=p,De=null,Se?.refresh({skipIndexation:!0}),si(p,wa),rn()});let l=0,d=document.createElement("button");d.type="button",d.className="lookup-more";let c=()=>{let u=document.createDocumentFragment(),f=Math.min(l+rl,e.rows.length);for(let p=l;p<f;p++){let g=e.rows[p],m=document.createElement("tr"),v=ii(e.id,g);if(m.dataset.rowSignature=v,m.dataset.datasetId=e.id,(Fn.get(v)?.size??0)===0)m.classList.add("row-no-node");for(let b of t){let y=g[b],x=y==null?"—":String(y),_=document.createElement("td");_.title=x;let S=n.has(b)&&Qf(x)?Jf(x):"";if(S&&S!==ri&&fl.has(S)){let D=document.createElement("a");D.className="cnpj-link",D.textContent=x,D.href=gl.replace("__ID__",encodeURIComponent(S)),D.addEventListener("click",(R)=>R.stopPropagation()),_.appendChild(D)}else _.textContent=x;m.appendChild(_)}u.appendChild(m)}s.appendChild(u),l=f;let h=e.rows.length-l;d.textContent=`mostrar mais ${Math.min(h,rl)} de ${h}`,d.hidden=h<=0,rn()};d.addEventListener("click",c),a.appendChild(d),c()}function Tg(e,a,t){let n=document.getElementById("lookup-body");n.innerHTML="";let r=!1,o=e.filter((i)=>i.count>0);for(let i of o){let s=document.createElement("div");s.dataset.datasetId=i.id;let l=i.count>0;if(s.className="lookup-section"+(l?"":" empty"),l)s.classList.add("added");let d=document.createElement("div");d.className="lookup-section-header";let c=ai[i.id]??"#888888";d.innerHTML=`
      <span class="lookup-section-title">
        <span style="color:${c};margin-right:0.3em;font-size:0.85em">⦿</span>${i.label}
      </span>
      <div class="lookup-section-actions">
        ${l?`<span class="lookup-badge">${i.count}</span>`:""}
        <span class="chevron">▶</span>
      </div>
    `;let u=document.createElement("div");if(u.className="lookup-section-body",l&&i.rows.length>0)Jr.set(u,()=>_g(i,u));if(d.addEventListener("click",()=>{for(let h of n.querySelectorAll(".lookup-section-body.expanded"))if(h!==u)Aa(h,!1);ei(u);let f=Pt.has(u)&&!d.classList.contains("expanded");Aa(u,f||!u.classList.contains("expanded"))}),!r&&l)r=!0,ei(u),u.classList.add("expanded"),d.classList.add("expanded");s.appendChild(d),s.appendChild(u),n.appendChild(s)}rn()}function Sg(e,a,t){let n=document.getElementById("lookup-panel"),r=document.getElementById("lookup-title"),o=document.getElementById("lookup-back");ri=e,Kf=e;let i=a.hasNode(e)?Ea(a.getNodeAttribute(e,"fullLabel")??a.getNodeAttribute(e,"label")):"";r.textContent=i&&i!=="—"?i:`CNPJ: ${e}`,r.title=e,o.style.display=sl.length>0?"inline-block":"none";let s=t.filter((d)=>d.count>0).length,l=document.getElementById("lookup-fab");if(l)l.textContent=`Bases · ${s}`;if(Be())Nn(document.getElementById("node-details-panel"));else n.classList.add("open");nt(),vt(`${s} base(s) com referência`),Tg(t,e,a)}function Eg(){try{let e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("webgl"))}catch{return!1}}function wg(e,a,t){let n=null,r=1/0;for(let o of e.getGraph().nodes()){let i=e.getNodeDisplayData(o);if(!i||i.visibility==="hidden")continue;let s=e.framedGraphToViewport(i),l=e.scaleSize(i.size),d=Math.hypot(s.x-a,s.y-t);if(d<=l&&d<r)n=o,r=d}return n}async function Rg(){let e=new URLSearchParams(location.search),a=e.get("cnpj")??window.__ENTITY_ID__??null;Yr=Qs(e.get("qlimit"));let t=document.getElementById("graph-container");if(!a){vt("CNPJ não informado na URL.");return}pg(),yg(),xg(),vt("Carregando dados…");let n;try{n=await sg(a)}catch(T){document.getElementById("lookup-fab")?.remove(),Qr("Não foi possível baixar os dados desta rede. Verifique a conexão e tente de novo.",!0);return}let r=new ae;wa=r;let o=n.nodes.find((T)=>T.id===a)??n.nodes.find((T)=>T.type==="empresa"),i=o?.id??a;on=i;let s=document.getElementById("bc-label");if(s&&o?.label)s.textContent=o.label;for(let T of n.nodes){if(T.inGraph===!1)continue;if(Xr.add(T.id),We.set(T.id,T.type),r.addNode(T.id,T.datasetId?tl(T.type,T.label,{datasetId:T.datasetId}):tl(T.type,T.label,{empresaId:i,isRoot:T.id===i})),T.datasetId&&T.row){ug(T.id,T.datasetId,T.datasetLabel??T.datasetId,i,T.row);let w=ii(T.datasetId,T.row);if(!Fn.has(w))Fn.set(w,new Set);Fn.get(w).add(T.id)}}let l=n.nodes.filter((T)=>T.type==="socio"&&T.id!==i&&T.inGraph!==!1),d=new Set(l.map((T)=>T.id));if(l.length>0){let T=`group:${i}:socios`;Pn(r,T,"Sócios",qr.socio,i);for(let w of l){let P=`${T}→${w.id}`;if(nn.add(P),!r.hasEdge(T,w.id))r.addEdge(T,w.id,In())}}let c=new Set;if(o&&o.type!=="empresa"){let T=n.nodes.filter((w)=>w.type==="empresa"&&!w.datasetId&&w.id!==i&&w.inGraph!==!1);if(T.length>0){let w=`group:${i}:empresas`;Pn(r,w,"Empresas",qr.empresa,i);for(let P of T)if(c.add(P.id),nn.add(`${w}→${P.id}`),!r.hasEdge(w,P.id))r.addEdge(w,P.id,In())}}let u=(T)=>{let w=T.indexOf(" · ");return w>0?{source:T.slice(0,w),rest:T.slice(w+3)}:null},f=new Map;for(let T of n.nodes){if(!T.datasetId)continue;let w=u(T.datasetLabel??T.datasetId);if(!w)continue;if(!f.has(w.source))f.set(w.source,new Set);f.get(w.source).add(T.datasetId)}let h=new Set;for(let T of n.nodes){if(!T.datasetId)continue;let w=`group:${i}:${T.datasetId}`;if(!h.has(w)){h.add(w);let A=ai[T.datasetId]??"#888888",k=T.datasetLabel??T.datasetId,I=u(k);if(I&&(f.get(I.source)?.size??0)>1){let F=`source:${i}:${I.source}`;if(Pn(r,F,I.source,A,i),r.setNodeAttribute(F,"size",18),!Sa.has(F))Sa.set(F,[]);Sa.get(F).push(w),Pn(r,w,I.rest,A,F)}else Pn(r,w,k,A,i)}let P=`${w}→${T.id}`;if(nn.add(P),r.hasNode(w)&&r.hasNode(T.id)&&!r.hasEdge(w,T.id))r.addEdge(w,T.id,In())}let p=new Set([...d,...c,...n.nodes.filter((T)=>T.datasetId).map((T)=>T.id)]);for(let T of n.links){if(p.has(T.source)||p.has(T.target))continue;if(nn.add(`${T.source}→${T.target}`),r.hasNode(T.source)&&r.hasNode(T.target)&&!r.hasEdge(T.source,T.target))r.addEdge(T.source,T.target,In())}let g=or({settings:{labelRenderedSizeThreshold:8,itemSizesReference:"screen"},primitives:{nodes:{label:{font:{family:"'Inter', system-ui, sans-serif",weight:"500",size:12},color:"#c8d0e0",margin:3}},edges:{paths:[cn(),Ds(),hn()],variables:{curvature:{type:"number",default:0.25}}}},styles:{nodes:{...Tt.nodes,size:{attribute:"size",defaultValue:10},backdropVisibility:"hidden",labelPosition:"right",labelColor:"#c8d0e0"},edges:{...Tt.edges,path:"curved"}},nodeReducer:(T,w,P)=>{let A={...w},k=P.fullLabel;if(tt.has(T))return{...A,visibility:"hidden"};let I=de==="collapsible-tree";if(de==="collapsible-tree")A.labelBackgroundColor="rgba(6, 8, 18, 0.86)",A.labelBackgroundPadding=4;if(I&&k)A.label=k;if(!A.label&&k){if(De===T||ue===T)A.label=k}if(ue!==null){let F=T===ue,z=Se?.getGraph().hasEdge(ue,T)||Se?.getGraph().hasEdge(T,ue);if(F)A.highlighted=!0,A.color=Hf,A.size=(w.size??12)*1.25,A.zIndex=10;else if(z)A.zIndex=5;else{if(A.color=$f,!I)A.label="";A.zIndex=0}}else if(De!==null){if(T===De)A.size=(w.size??12)*1.15,A.zIndex=10}return A},edgeReducer:(T,w)=>{let P={...w},A=Se?.getGraph();if(A&&(tt.has(A.source(T))||tt.has(A.target(T))))return{...P,visibility:"hidden"};if(de==="collapsible-tree")P.path="line",P.size=1,P.color="rgba(96,122,176,0.45)";if(ue!==null){let k=A?.source(T),I=A?.target(T);if(k===ue||I===ue)P.color=Xs,P.size=de==="collapsible-tree"?1.5:2,P.zIndex=5;else P.color=qs,P.size=de==="collapsible-tree"?0.25:0.5,P.zIndex=0}else if(De!==null){let k=A?.source(T),I=A?.target(T);if(k===De||I===De)P.color=Xs,P.size=de==="collapsible-tree"?1.5:2;else P.color=Zf(il,qs,0.6),P.size=de==="collapsible-tree"?0.5:0.8}return P}}),m=Eg(),v=document.createElement("div");v.id="graph-2d",t.prepend(v);let b=()=>{Se=new As(r,v,g),window.__sigma=Se,C(Se);let T=!1;for(let w of v.querySelectorAll("canvas"))w.addEventListener("webglcontextlost",(P)=>P.preventDefault()),w.addEventListener("webglcontextrestored",()=>{if(T)return;T=!0,requestAnimationFrame(()=>{Se?.kill(),b()})})};if(m)try{b()}catch(T){m=!1}ni=b;let y=new Map;for(let T of n.nodes){if(!T.datasetId||!T.row)continue;if(!y.has(T.datasetId))y.set(T.datasetId,[]);y.get(T.datasetId).push(T)}for(let T of y.values()){let w=Gr(T.map((P)=>P.row));if(!w)continue;for(let P of T){if(P.inGraph===!1||!r.hasNode(P.id))continue;let A=w(P.row),k=Or(A);if(k==null||A==null)continue;It.set(P.id,k),Zr.set(P.id,A)}}for(let T of n.nodes){if(T.datasetId||!T.date||T.inGraph===!1||!r.hasNode(T.id))continue;let w=Cn(T.date),P=Or(w);if(P==null||w==null)continue;It.set(T.id,P),Zr.set(T.id,w)}zn={root:i,children:La(r,i).children};let x=e.get("layout");de=Dg(x)&&(x!=="3d"||m)?x:Kr(r.order);let _=de==="3d";if(_)de=Kr(r.order);if(oi(r,200),Lg(t,r,m),Ig(t,r),_)bl(r,"3d");let S=document.getElementById("query-limit-select");if(S)S.value=Wr(),S.addEventListener("change",()=>{Yr=Qs(S.value),S.value=Wr();let T=new URL(location.href);T.searchParams.set("qlimit",Wr()),location.href=T.toString()});let D=document.getElementById("loading-overlay"),R=new Map;for(let T of n.nodes){if(!T.datasetId)continue;if(!R.has(T.datasetId))R.set(T.datasetId,[]);R.get(T.datasetId).push(T)}let E=Object.entries(Xf).map(([T,w])=>{let P=R.get(T)??[];if(P.length>0)Yf.add(T);return{id:T,label:w.label,count:P.length,rows:Hs(P.map((A)=>A.row??{[w.nodeLabelField??"label"]:A.label})),cnpjColumnNames:w.cnpjColumnNames,nodeType:w.nodeType,nodeIdField:w.nodeIdField,nodeLabelField:w.nodeLabelField}});if(m){if(D)D.style.display="none"}else Qr("Este navegador não oferece WebGL, então o grafo não pode ser desenhado. As tabelas das bases continuam no painel.");if(Sg(i,r,E),!Be())si(i,r);function C(T){let w=null,P=!1,A={dx:0,dy:0};T.on("downNode",({node:k,event:I})=>{w=k,P=!1,T.getCamera().enabled=!1;let F=T.viewportToGraph({x:I.x,y:I.y}),z=r.getNodeAttribute(k,"x"),N=r.getNodeAttribute(k,"y");A={dx:z-F.x,dy:N-F.y}}),T.getMouseCaptor().on("mousemovebody",(k)=>{if(!w)return;P=!0;let I=T.viewportToGraph({x:k.x,y:k.y});r.setNodeAttribute(w,"x",I.x+A.dx),r.setNodeAttribute(w,"y",I.y+A.dy)}),T.getMouseCaptor().on("mouseup",()=>{w=null,P=!1,T.getCamera().enabled=!0}),T.on("enterNode",({node:k})=>{De=k,T.refresh({skipIndexation:!0})}),T.on("leaveNode",()=>{De=null,T.refresh({skipIndexation:!0})}),T.on("clickStage",({event:k})=>{let I=wg(T,k.x,k.y);if(I){ti(I,r);return}pl()}),T.on("clickNode",({node:k})=>ti(k,r))}}function li(){Se?.refresh({skipIndexation:!0}),Ra?.refresh()}function pl(){ue=null,li(),rn()}function ti(e,a){if(ue=ue===e?null:e,De=null,li(),rn(),We.get(e)==="group"){let n=e.startsWith("group:")?e.split(":").slice(2).join(":"):"";if(n&&n!=="socios")ig(n)}si(e,a)}function Ag(e){if(tt.clear(),zn){let a=$s(zn,e.nodes(),(t)=>We.get(t)==="group",(t)=>It.get(t)??null,{hiddenChips:qf,untilYear:Ct});for(let t of a)tt.add(t)}if(ue&&tt.has(ue))ue=null;if(De&&tt.has(De))De=null;li(),rn(),ol?.()}var vl=[{id:"radial",label:"Radial",icon:'<circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="3.5" r="1.6"/><circle cx="19.4" cy="16.3" r="1.6"/><circle cx="4.6" cy="16.3" r="1.6"/><path d="M12 9.4V5.1M14.3 13.3l3.7 2.1M9.7 13.3 6 15.4"/>'},{id:"collapsible-tree",label:"Árvore",icon:'<circle cx="4" cy="12" r="2"/><circle cx="13" cy="6" r="1.8"/><circle cx="13" cy="18" r="1.8"/><circle cx="20.5" cy="3.5" r="1.4"/><circle cx="20.5" cy="8.5" r="1.4"/><circle cx="20.5" cy="18" r="1.4"/><path d="M6 12h3V6h2.2M9 12v6h2.2M14.8 6h2l1.7-2.5M16.8 6l1.7 2.5M14.8 18h4.3"/>'},{id:"pack",label:"Agrupado",icon:'<circle cx="12" cy="12" r="9.5"/><circle cx="9" cy="10" r="3.6"/><circle cx="15.6" cy="13" r="2.8"/><circle cx="10.6" cy="16.6" r="1.6"/>'},{id:"forceatlas2",label:"Força (ForceAtlas2)",icon:'<circle cx="6" cy="7" r="2"/><circle cx="17" cy="5" r="1.6"/><circle cx="12" cy="13" r="2.4"/><circle cx="5" cy="18" r="1.6"/><circle cx="19" cy="17.5" r="2"/><path d="M7.6 8.4l2.6 2.8M15.9 6.2l-2.8 4.6M10.2 14.6l-3.8 2.5M14.3 13.8l2.8 2.6"/>'},{id:"3d",label:"3D — tempo em profundidade",icon:'<path d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2z"/><path d="M4 7.2l8 4.4 8-4.4M12 11.6v9.6"/>'}];function Dg(e){return!!e&&vl.some((a)=>a.id===e)}function Lg(e,a,t){let n=document.createElement("div");n.id="layout-rail",n.setAttribute("role","group"),n.setAttribute("aria-label","Layout do grafo");for(let r of vl){let o=document.createElement("button");if(o.type="button",o.className="layout-btn",o.dataset.layout=r.id,o.title=r.label,o.setAttribute("aria-label",r.label),o.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${r.icon}</svg>`,!t)o.disabled=!0;o.addEventListener("click",()=>void bl(a,r.id)),n.appendChild(o)}e.appendChild(n),ml()}function ml(){for(let e of document.querySelectorAll(".layout-btn"))e.setAttribute("aria-pressed",String(e.dataset.layout===de))}var $r=Promise.resolve();function bl(e,a){return $r=$r.then(async()=>{if(a===de)return;let t=de==="3d";if(a==="3d")try{await Cg(e)}catch(r){vt("Não foi possível abrir a vista 3D.");return}else{if(de=a,t)Pg();oi(e,200)}let n=new URL(location.href);n.searchParams.set("layout",de),history.replaceState(null,"",n),ml()}),$r}var Vr=null;function kg(){let e=window;if(e.__mount3d)return Promise.resolve();return Vr??=new Promise((a,t)=>{let n=document.createElement("script");n.src=e.__GRAPH3D_URL__??"graph3d.js",n.onload=()=>a(),n.onerror=()=>{Vr=null,n.remove(),t(Error("graph3d.js não carregou"))},document.head.appendChild(n)}),Vr}async function Cg(e){let a=tg("Carregando 3D…");try{await kg()}finally{a.stop(),vt("3D: arraste gira · botão direito move · role aproxima · clique foca · duplo clique enquadra · vertical = tempo")}let t=window.__mount3d;dl(e);let n=zn??{root:on,children:new Map},r=[...Zr.entries()].map(([x,_])=>{let S=Math.floor(_/1e4),D=Math.floor(_/100)%100;return[x,S+(D>=1&&D<=12?(D-1)/12:0)]}),o=new Map(r),i=r.map(([,x])=>x),s=i.length?Math.floor(Math.min(...i)):0,l=i.length?Math.ceil(Math.max(...i)):0,d=200;for(let x of e.nodes()){let _=Math.hypot(e.getNodeAttribute(x,"x"),e.getNodeAttribute(x,"y"));d=Math.max(d,_)}d*=1.06;let c=Math.max(700,d*2.2),u=Math.max(1,l-s),f=(x)=>i.length?((x-s)/u-0.5)*c:0,h=i.length?f(s)-Math.max(c*0.12,140):0,p=new Map;for(let x of e.nodes()){let _=o.get(x);p.set(x,_!=null?f(_):h)}let g=e.nodes().map((x)=>({id:x,label:String(e.getNodeAttribute(x,"fullLabel")??e.getNodeAttribute(x,"label")??x),color:String(e.getNodeAttribute(x,"color")??"#888"),size:Number(e.getNodeAttribute(x,"size")??9),x:e.getNodeAttribute(x,"x"),y:e.getNodeAttribute(x,"y"),z:p.get(x)??0})),m=e.edges().map((x)=>({source:e.source(x),target:e.target(x)})),v=i.length?[{z:h,label:"sem data",undated:!0},...Vs(s,l,7).map((x)=>({z:f(x),label:String(x)}))]:[],b=document.createElement("div");b.id="graph-3d",document.getElementById("graph-container").appendChild(b),Se?.kill(),Se=null,de="3d";try{Ra=t(b,{nodes:g,links:m,ticks:v,ringRadius:d,isVisible:(x)=>!tt.has(x),selectedId:()=>ue,onSelect:(x)=>x?ti(x,e):pl()})}catch(x){throw b.remove(),de=Kr(e.order),ni?.(),oi(e,200),x}}function Pg(){Ra?.destroy(),Ra=null,document.getElementById("graph-3d")?.remove(),ni?.()}function Ig(e,a){let t=zn;if(!t)return;let n=document.createElement("div");n.id="graph-dock";let r=[...It.values()],o=r.length?Math.min(...r):0,i=r.length?Math.max(...r):0,s=new Set(r).size>=2,l=document.createElement("div");l.className="gd-time";let d=document.createElement("button");d.type="button",d.className="gd-play";let c=document.createElement("div");c.className="gd-track";let u=document.createElement("canvas");u.className="gd-hist",u.setAttribute("aria-hidden","true");let f=document.createElement("input");f.type="range",f.className="gd-range",f.min=String(o),f.max=String(i),f.step="1",f.value=String(i),f.setAttribute("aria-label","Mostrar registros até o ano");let h=document.createElement("span");h.className="gd-readout",h.title="Registros com data visíveis até o ano escolhido. Os sem data (sócios, bases sem data) aparecem sempre.";let p=document.createElement("span");if(p.className="gd-year",p.setAttribute("aria-live","polite"),p.innerHTML="<small>até</small><b></b>",c.append(u,f),l.append(d,p,c,h),s)n.appendChild(l);if(!n.childElementCount)return;e.appendChild(n);let g=a.nodes().filter((C)=>C!==t.root&&We.get(C)!=="group"),m=g.filter((C)=>It.has(C)).length,v=new Map;for(let[C,T]of It){let w=String(a.getNodeAttribute(C,"color")??"#888");if(!v.has(T))v.set(T,new Map);let P=v.get(T);P.set(w,(P.get(w)??0)+1)}let b=Math.max(1,...[...v.values()].map((C)=>[...C.values()].reduce((T,w)=>T+w,0))),y=()=>{let C=window.devicePixelRatio||1,{clientWidth:T,clientHeight:w}=u;if(!T||!w)return;u.width=Math.round(T*C),u.height=Math.round(w*C);let P=u.getContext("2d");if(!P)return;P.scale(C,C),P.clearRect(0,0,T,w);let A=i-o+1,k=T/A,I=Math.max(1,k-(k>4?1:0)),F=Ct??i;for(let z=o;z<=i;z++){let N=v.get(z);if(!N)continue;let M=w;P.globalAlpha=z>F?0.18:0.9;for(let[H,W]of[...N].sort((X,V)=>V[1]-X[1])){let X=W/b*(w-2);P.fillStyle=H,P.fillRect((z-o)*k,M-X,I,X),M-=X}}P.globalAlpha=1},x=()=>{if(!s)return;let C=g.filter((w)=>It.has(w)&&!tt.has(w)).length,T=Ct??i;f.value=String(T),f.setAttribute("aria-valuetext",`até ${T}`),p.querySelector("b").textContent=String(T),p.classList.toggle("all",Ct==null),h.innerHTML=`<b>${C}</b> de ${m} registros`,y()};ol=x;let _=(C)=>{Ct=C>=i?null:C,Ag(a)};f.addEventListener("input",()=>{R(),_(Number(f.value))});let S=null,D=(C)=>{d.textContent=C?"❚❚":"▶",d.setAttribute("aria-label",C?"Pausar a linha do tempo":"Reproduzir a linha do tempo"),d.title=d.getAttribute("aria-label")},R=()=>{if(S!=null)window.clearInterval(S);S=null,D(!1)};d.addEventListener("click",()=>{if(S!=null){R();return}if(Ct==null)_(o);D(!0),S=window.setInterval(()=>{let C=(Ct??i)+1;if(_(C),C>=i)R()},Math.max(90,Math.min(600,6000/Math.max(1,i-o))))}),D(!1);let E=()=>{document.body.style.setProperty("--graph-dock-h",`${n.offsetHeight}px`),y()};new ResizeObserver(E).observe(n),E(),x()}Rg().catch((e)=>{Qr(`Erro ao montar a rede: ${e.message}`,!0)});
