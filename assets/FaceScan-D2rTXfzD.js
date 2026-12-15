import{i as e,t}from"./react-_qorSlst.js";import{A as n,E as r,P as i,R as a,T as o,a as s,c,f as l,g as ee,h as te,i as u,k as ne,p as re,t as ie,v as ae,w as oe,x as se}from"./three.module-CRZOFrDT.js";import{t as d}from"./index-DJIz-qtX.js";var f=e(),p=t(),m=d,h=.75,g=(e,t,n,r)=>Math.exp(-(e*e/(2*n*n)+t*t/(2*r*r)));function _(e,t,n){let r=(e-m.head.cx)/m.head.rx,i=(t-m.head.cy)/m.head.ry,a=r*r+i*i,o=a<1?Math.sqrt(1-a)*.3:0;t>.8&&Math.abs(e-.5)<.19&&(o=Math.max(o,Math.sqrt(Math.max(0,1-((e-.5)/.19)**2))*.17));let s=+(a<1.05);return o+=.056*g(e-.5,t-m.nose,.038,.045)*s,o+=.034*g(e-.5,t-(m.eyes+m.nose)/2,.022,.075)*s,o+=.018*g(e-.5,t-(m.eyes-.058),.2,.024)*s,o-=.026*(g(e-(.5-m.eyeDx),t-m.eyes,.05,.03)+g(e-(.5+m.eyeDx),t-m.eyes,.05,.03))*s,o+=.014*(g(e-.27,t-.53,.05,.05)+g(e-.73,t-.53,.05,.05))*s,o+=.016*g(e-.5,t-m.mouth,.07,.022)*s,o+=.02*g(e-.5,t-(m.chin-.035),.06,.035)*s,o+=(n-.5)*.026*s,o}var v=[[.265,.4],[.335,.4],[.405,.4],[.595,.4],[.665,.4],[.735,.4],[.24,.345],[.33,.33],[.42,.345],[.58,.345],[.67,.33],[.76,.345],[.5,.42],[.5,.565],[.45,.585],[.55,.585],[.415,.69],[.5,.67],[.585,.69],[.5,.715],[.5,.865],[.2,.62],[.8,.62],[.29,.78],[.71,.78],[.25,.52],[.75,.52],[.5,.2],[.32,.24],[.68,.24],[.17,.38],[.83,.38]],ce=[[6,7],[7,8],[9,10],[10,11],[0,1],[1,2],[3,4],[4,5],[2,12],[3,12],[12,13],[13,14],[13,15],[16,17],[17,18],[18,19],[19,16],[30,21],[21,23],[23,20],[31,22],[22,24],[24,20],[25,14],[26,15],[28,27],[27,29],[28,6],[29,11],[25,0],[26,5],[14,16],[15,18],[19,20]],le=`
  varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  void main() { vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = mv.xyz; gl_Position = projectionMatrix * mv; }`,y=`
  float maskAt(vec2 uv) {
    vec2 q = (uv - vec2(${m.head.cx}, ${m.head.cy})) / vec2(${m.head.rx}, ${m.head.ry});
    float head = 1.0 - smoothstep(0.9, 1.02, length(q));
    float neck = (1.0 - smoothstep(0.15, 0.19, abs(uv.x - 0.5))) * smoothstep(0.8, 0.88, uv.y) * (1.0 - smoothstep(0.95, 1.0, uv.y));
    return max(head, neck * 0.75);
  }`,ue=`
  uniform sampler2D uTex; uniform float uLo; uniform float uHi; uniform float uTime; uniform float uReveal; uniform float uLevel; uniform vec3 uA; uniform vec3 uB; uniform vec3 uG;
  varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  ${y}
  void main() {
    float m = maskAt(vUv);
    if (m < 0.01) discard;
    vec3 tex = texture2D(uTex, vUv).rgb;
    float lum = pow(clamp((dot(tex, vec3(0.299, 0.587, 0.114)) - uLo) / (uHi - uLo), 0.0, 1.0), 0.85);
    vec3 n = normalize(vN); vec3 v = normalize(-vV);
    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.2);
    float lam = max(dot(n, normalize(vec3(-0.45, 0.55, 0.75))), 0.0);
    float scan = 0.72 + 0.28 * sin(vUv.y * 560.0 + uTime * 2.0);
    float vis = smoothstep(uReveal + 0.004, uReveal - 0.02, vUv.y);
    float band = exp(-pow((vUv.y - uReveal) * 55.0, 2.0)) * step(uReveal, 1.04);
    float pulse = exp(-pow((vUv.y - fract(uTime * 0.16)) * 28.0, 2.0)) * 0.32;
    vec3 col = mix(uA, uB, clamp(lum * 0.9 + lam * 0.22, 0.0, 1.0)) * (0.32 + 0.95 * lum) * scan;
    col += uB * fres * 0.85 + uG * fres * smoothstep(6.5, 10.0, uLevel) * 0.35;
    col += uB * (band * 1.8 + pulse);
    float a = m * (vis * (0.22 + 0.78 * lum + fres * 0.45) + band * 0.9);
    gl_FragColor = vec4(col * a, a);
  }`,b=`
  attribute vec2 aUv; varying vec2 vUv; varying float vD;
  void main() { vUv = aUv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,de=`
  uniform float uTime; uniform float uReveal; uniform float uLevel; uniform float uAlpha; uniform vec3 uB;
  varying vec2 vUv; varying float vD;
  ${y}
  void main() {
    float m = maskAt(vUv);
    if (m < 0.01) discard;
    float vis = smoothstep(uReveal + 0.01, uReveal - 0.03, vUv.y);
    float pulse = exp(-pow((vUv.y - fract(uTime * 0.16)) * 22.0, 2.0));
    float a = m * vis * (uAlpha + pulse * 0.5);
    gl_FragColor = vec4(uB * a, a);
  }`,fe=`
  attribute float aV; attribute float aGold; uniform float uSize; uniform float uTime; varying float vV; varying float vGold; varying float vTw;
  void main() { vV = aV; vGold = aGold; vTw = 0.65 + 0.35 * sin(uTime * 3.0 + aV * 40.0); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * (2.4 / -mv.z); gl_Position = projectionMatrix * mv; }`,pe=`
  uniform float uReveal; uniform vec3 uB; uniform vec3 uG; varying float vV; varying float vGold; varying float vTw;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float d = length(c);
    float core = smoothstep(0.5, 0.0, d); float ring = smoothstep(0.08, 0.0, abs(d - 0.36));
    float on = step(vV, uReveal);
    float a = (pow(core, 3.0) + ring * 0.7) * on * vTw;
    gl_FragColor = vec4(mix(uB, uG, vGold) * a, a);
  }`,me=`
  attribute float aSeed; uniform float uTime; varying float vA;
  void main() {
    vec3 p = position; float t = fract(uTime * 0.03 + aSeed);
    p.y = mix(-0.6, 0.65, t); p.x += sin(uTime * 0.5 + aSeed * 30.0) * 0.02;
    vA = sin(t * 3.14159) * (0.35 + 0.65 * fract(aSeed * 7.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = (1.5 + 2.5 * fract(aSeed * 13.0)) * (2.4 / -mv.z); gl_Position = projectionMatrix * mv; }`,he=`
  uniform vec3 uB; varying float vA;
  void main() { float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA * 0.7; gl_FragColor = vec4(uB * a, a); }`;function ge(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e})}function x({src:e,level:t,reveal:d,onRevealed:g,reduce:y}){let x=(0,f.useRef)(null),[S,_e]=(0,f.useState)(!1),C=(0,f.useRef)(g);return C.current=g,(0,f.useEffect)(()=>{let f=x.current;if(!f)return;let p=!1,g=()=>{};return(async()=>{let x;try{x=await ge(e)}catch{_e(!0);return}if(p)return;let S;try{S=new ie({antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{_e(!0);return}S.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),S.setClearColor(0,0),f.appendChild(S.domElement);let w=new ne,T=new oe(27,1,.1,10);T.position.set(0,.02,2.72),T.lookAt(0,0,0);let E=Math.max(1,Math.min(10,t)),ve=new c(267834),D=new c(E>=9?9434367:5233919),O=new c(0xffc861),k=document.createElement(`canvas`);k.width=96,k.height=128;let A=k.getContext(`2d`,{willReadFrequently:!0});A.drawImage(x,0,0,96,128);let j=A.getImageData(0,0,96,128).data,M=(e,t)=>{let n=Math.min(95,Math.max(0,e*95)),r=Math.min(127,Math.max(0,t*127)),i=(Math.round(r)*96+Math.round(n))*4;return(j[i]*.299+j[i+1]*.587+j[i+2]*.114)/255},N=[];for(let e=0;e<128;e++)for(let t=0;t<96;t++){let n=t/95,r=e/127;((n-m.head.cx)/(m.head.rx*.85))**2+((r-m.head.cy)/(m.head.ry*.85))**2<1&&N.push(M(n,r))}N.sort((e,t)=>e-t);let P=N[Math.floor(N.length*.03)]??0,F=Math.max(P+.08,N[Math.floor(N.length*.985)]??1),I=(e,t)=>Math.min(1,Math.max(0,(M(e,t)-P)/(F-P))),L=(e,t,n=0)=>new a((e-.5)*h,.5-t,_(e,t,I(e,t))+n),R=new i(x);R.colorSpace=``,R.flipY=!1,R.needsUpdate=!0;let z={uLo:{value:P},uHi:{value:F},uTex:{value:R},uTime:{value:0},uReveal:{value:d&&!y?-.05:1.08},uLevel:{value:E},uA:{value:ve},uB:{value:D},uG:{value:O}},B=new re;w.add(B);let V=new o(h,1,132,176),ye=V.attributes.position,H=V.attributes.uv;for(let e=0;e<ye.count;e++){let t=H.getX(e),n=1-H.getY(e);H.setY(e,n),ye.setZ(e,_(t,n,I(t,n)))}V.computeVertexNormals();let be=new se(V,new n({uniforms:z,vertexShader:le,fragmentShader:ue,transparent:!0,depthWrite:!1,blending:2,side:2}));B.add(be);let xe=26+E*3,Se=18+E*2,Ce=[],we=[],Te=(e,t)=>{let n=L(e[0],e[1],.003),r=L(t[0],t[1],.003);Ce.push(n.x,n.y,n.z,r.x,r.y,r.z),we.push(e[0],e[1],t[0],t[1])};for(let e=0;e<=xe;e++){let t=e/xe;for(let e=0;e<90;e++)Te([e/90,t],[(e+1)/90,t])}for(let e=0;e<=Se;e++){let t=e/Se;for(let e=0;e<90;e++)Te([t,e/90],[t,(e+1)/90])}let U=new s;U.setAttribute(`position`,new l(Ce,3)),U.setAttribute(`aUv`,new l(we,2));let Ee={uTime:z.uTime,uReveal:z.uReveal,uLevel:z.uLevel,uB:z.uB,uAlpha:{value:.16+E*.022}};B.add(new ae(U,new n({uniforms:Ee,vertexShader:b,fragmentShader:de,transparent:!0,depthWrite:!1,blending:2})));let W=v.map(([e,t])=>L(e,t,.012)),G=new s().setFromPoints(W);G.setAttribute(`aV`,new l(v.map(([,e])=>e),1)),G.setAttribute(`aGold`,new l(v.map((e,t)=>E>=7&&[1,4,13,20].includes(t)||E>=10&&t%3==0?1:0),1));let De={uTime:z.uTime,uReveal:z.uReveal,uB:z.uB,uG:z.uG,uSize:{value:15*Math.min(2,window.devicePixelRatio||1)}};B.add(new r(G,new n({uniforms:De,vertexShader:fe,fragmentShader:pe,transparent:!0,depthWrite:!1,blending:2})));let Oe=[],ke=[];for(let[e,t]of ce)Oe.push(W[e].x,W[e].y,W[e].z,W[t].x,W[t].y,W[t].z),ke.push(...v[e],...v[t]);let K=new s;K.setAttribute(`position`,new l(Oe,3)),K.setAttribute(`aUv`,new l(ke,2)),B.add(new ae(K,new n({uniforms:{...Ee,uAlpha:{value:.55}},vertexShader:b,fragmentShader:de,transparent:!0,depthWrite:!1,blending:2})));let Ae=[],je=1+Math.floor(E/3);for(let e=0;e<je;e++){let t=[];for(let n=0;n<=128;n++){let r=n/128*Math.PI*2;t.push(new a(Math.cos(r)*(.5+e*.035),0,Math.sin(r)*(.42+e*.03)))}let n=new te(new s().setFromPoints(t),new ee({color:E>=8&&e===je-1?O:D,transparent:!0,opacity:.22+.06*e,blending:2,depthWrite:!1}));n.position.y=[-.36,.18,-.06,.34][e%4],n.rotation.z=(e%2?1:-1)*.08,Ae.push(n),w.add(n)}let q=50+E*22,J=new Float32Array(q*3),Me=new Float32Array(q);for(let e=0;e<q;e++){let t=Math.random()*Math.PI*2,n=.25+Math.random()*.4;J[e*3]=Math.cos(t)*n,J[e*3+2]=Math.sin(t)*n*.7,Me[e]=Math.random()}let Y=new s;Y.setAttribute(`position`,new u(J,3)),Y.setAttribute(`aSeed`,new u(Me,1)),w.add(new r(Y,new n({uniforms:{uTime:z.uTime,uB:z.uB},vertexShader:me,fragmentShader:he,transparent:!0,depthWrite:!1,blending:2})));let Ne=()=>{let e=f.clientWidth||300,t=f.clientHeight||400;S.setSize(e,t,!1),S.domElement.style.width=`100%`,S.domElement.style.height=`100%`,T.aspect=e/t,T.updateProjectionMatrix()};Ne();let Pe=new ResizeObserver(Ne);Pe.observe(f);let X=0,Z=!0,Fe=performance.now(),Q=d&&!y?Fe+350:0,Ie=!Q,Le=new IntersectionObserver(([e])=>{Z=e.isIntersecting,Z&&!X&&(X=requestAnimationFrame($))},{threshold:.01});Le.observe(f);function $(e){if(X=0,!Z||document.hidden)return;let t=(e-Fe)/1e3;if(z.uTime.value=y?0:t,Q){let t=Math.min(1,Math.max(0,(e-Q)/2600));z.uReveal.value=-.05+t*1.13,t>=1&&!Ie&&(Ie=!0,C.current?.())}let n=y?0:Math.sin(t*.33)*.34;B.rotation.y=-.22+n,B.rotation.x=y?.04:.04+Math.sin(t*.21)*.035,Ae.forEach((e,n)=>{e.rotation.y=(y?.4:t*(.25+n*.07))*(n%2?-1:1)}),S.render(w,T),X=requestAnimationFrame($)}X=requestAnimationFrame($);let Re=()=>{!document.hidden&&!X&&(X=requestAnimationFrame($))};document.addEventListener(`visibilitychange`,Re),Q||C.current?.(),g=()=>{cancelAnimationFrame(X),Pe.disconnect(),Le.disconnect(),document.removeEventListener(`visibilitychange`,Re),w.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose()}),R.dispose(),S.dispose(),S.domElement.remove()}})(),()=>{p=!0,g()}},[e,t,y]),S?(0,p.jsx)(`div`,{className:`fs-fallback`,style:{backgroundImage:`url(${e})`}}):(0,p.jsx)(`div`,{ref:x,className:`fs-gl`})}export{x as default};