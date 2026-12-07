/* FASC core: numerics, plotting and page engine. Author: Ahmed Ali. MIT licence. */
(()=>{
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1)),
trapz=(y,x)=>y.reduce((s,v,i)=>i?s+(v+y[i-1])*(x[i]-x[i-1])/2:0,0),
interp=(x,X,Y)=>{x=Math.min(Math.max(x,X[0]),X[X.length-1]);const i=X.findIndex(v=>v>=x);if(i<1)return Y[0];const u=(x-X[i-1])/(X[i]-X[i-1]);return Y[i-1]*(1-u)+Y[i]*u},
fn=x=>16*x**4/(106.75+16*x**4),Hb=x=>Math.sqrt(1+16*x**4/106.75),
pdf=(E,T)=>2/Math.sqrt(Math.PI)*Math.sqrt(E)*T**-1.5*Math.exp(-E/T),
EG=(Z,mu)=>2*mu*(Math.PI*Z/137.036)**2,
sv=(T,eg)=>{const E=lin(1e-4*T,60*T,900);return trapz(E.map(e=>Math.exp(-e/T-Math.sqrt(eg/e))),E)*T**-1.5},
ratios=(xi,T,eg)=>{const s=sv(T,eg),r1=sv(T*(1+xi)/2,eg)/s,r2=sv(xi*T,eg)/s;return{r1,r2,c1:2*r1/xi,c2:r2/xi/xi}},
sim=(B,al,f)=>{let X=.5,t=.01,tb=null,Yb=null,o=[];const dl=Math.log(1e6)/2500;
 for(let i=0;i<2500;i++){const dt=t*(Math.exp(dl)-1),T=1.32/Math.sqrt(t*B),lam=.6*T**5*(1+al*f),e=Math.exp(-1.293/T);
  X=(X+dt*lam*e)/(1+dt*(lam*(1+e)+1/880));t+=dt;o.push([t,X,T]);if(tb===null&&T<.07){tb=t;Yb=2*X}}
 return{o,tb,Yb}},
TAB={x:[4,5,6,7,8,9,10],Yp:[.2466,.2460,.2455,.2451,.2448,.2445,.2443],D:[2.53,2.52,2.50,2.48,2.47,2.46,2.45],Li:[4.1,2.7,1.9,1.4,1.1,.9,.7]},
OBS={Yp:[.2449,.0010],D:[2.53,.03],Li:[1.6,.3]};
function plot(cv,S,o={}){const c=cv.getContext('2d'),W=cv.width,H=cv.height,m=52,st=getComputedStyle(document.documentElement),fg=st.getPropertyValue('--fg'),bd=st.getPropertyValue('--bd');
 c.clearRect(0,0,W,H);c.font='12px system-ui';
 const tx=v=>o.lx?Math.log10(v):v,ty=v=>o.ly?Math.log10(v):v,xs=S.flatMap(s=>s.x.map(tx)),ys=S.flatMap(s=>s.y.map(ty)).filter(isFinite);
 const x0=Math.min(...xs),x1=Math.max(...xs);let y0=o.y0??Math.min(...ys),y1=o.y1??Math.max(...ys);if(y0==y1)y1=y0+1;
 const X=v=>m+(tx(v)-x0)/(x1-x0)*(W-m-14),Y=v=>H-m+8-(ty(v)-y0)/(y1-y0)*(H-m-14);
 c.strokeStyle=bd;c.fillStyle=fg;for(let i=0;i<=5;i++){const a=x0+(x1-x0)*i/5,b=y0+(y1-y0)*i/5,px=m+(a-x0)/(x1-x0)*(W-m-14),py=H-m+8-(b-y0)/(y1-y0)*(H-m-14);
  c.beginPath();c.moveTo(px,8);c.lineTo(px,H-m+8);c.moveTo(m,py);c.lineTo(W-6,py);c.stroke();
  c.fillText(o.lx?'1e'+a.toFixed(1):(+a.toPrecision(3)),px-12,H-m+24);c.fillText(o.ly?'1e'+b.toFixed(1):(+b.toPrecision(3)),4,py+4)}
 c.fillText(o.xl||'',W/2-40,H-8);c.fillText(o.yl||'',8,14);
 S.forEach((s,k)=>{c.strokeStyle=c.fillStyle=s.c||'#4f8ef7';c.lineWidth=2;c.setLineDash(s.d?[6,4]:[]);
  if(s.pts)s.x.forEach((a,i)=>{c.beginPath();c.arc(X(a),Y(s.y[i]),5,0,6.3);c.fill()});
  else{c.beginPath();let go=0;s.x.forEach((a,i)=>{const y=s.y[i];if(!isFinite(ty(y))){go=0;return}go?c.lineTo(X(a),Y(y)):c.moveTo(X(a),Y(y));go=1});c.stroke()}
  c.setLineDash([]);if(s.n)c.fillText(s.n,m+10,22+k*16)})}
const P={
geometry:{t:'1 · Throat geometry → ξ',d:'The warp factor at the throat tip sets the energy ratio ξ between the gluonic tail and the reheating temperature.',eq:'e^A(r) = r/R ,  R⁴ = 4π g_s N α′²\nξ = ⟨E_gluon⟩/T_reheat = (R / r_IR)^(1/4)',
 c:[['lr','log10(r_IR/R)',-5,-2,.01,-3.11]],f:(v,cv)=>{const x=lin(-5,-2,60);plot(cv,[{x,y:x.map(a=>10**(-a/4)),n:'ξ(r_IR/R)'},{x:[v.lr],y:[10**(-v.lr/4)],pts:1,c:'#f59e42'}],{xl:'log10(r_IR/R)',yl:'ξ'});return`r_IR/R = ${(10**v.lr).toExponential(2)}\nξ = ${(10**(-v.lr/4)).toFixed(3)}`}},
energy:{t:'2 · Energy budget and expansion rate',d:'Energy fraction carried by the gluonic plasma and the resulting expansion-rate ratio.',eq:'ρ_glue = g (π²/30) T⁴ ξ⁴ ,  g = 16\nf_nth = g ξ⁴ /(g* + g ξ⁴) ,  g* = 106.75\nH/H₀ = √(1 + (g/g*) ξ⁴)',
 c:[['xi','ξ',1.5,12,.1,6]],f:(v,cv)=>{const x=lin(1.5,12,70);plot(cv,[{x,y:x.map(Hb),n:'H/H₀'},{x:[v.xi],y:[Hb(v.xi)],pts:1,c:'#f59e42'}],{xl:'ξ',yl:'H/H₀',ly:1});return`f_nth = ${fn(v.xi).toFixed(5)}\nρ_glue/ρ_rad = ${(16*v.xi**4/106.75).toFixed(1)}\nH/H₀ = ${Hb(v.xi).toFixed(2)}`}},
tail:{t:'3 · Thermal bath plus non-thermal tail',d:'Two Maxwell–Boltzmann populations: the bath at T and the tail at ξT. The number ratio x = n_tail/n_th is an input.',eq:'f(E) = (1−p) f_MB(E;T) + p f_MB(E;ξT) ,  p = x/(1+x)\nρ_tail/ρ_th = x ξ',
 c:[['xi','ξ',2,12,.1,6],['x','n_tail/n_th',.01,1,.01,.17]],f:(v,cv)=>{const p=v.x/(1+v.x),E=lin(.02,3*v.xi+3,300);plot(cv,[{x:E,y:E.map(e=>(1-p)*pdf(e,1)),n:'thermal (T)'},{x:E,y:E.map(e=>p*pdf(e,v.xi)),c:'#f59e42',n:'tail (ξT)'}],{xl:'E/T',yl:'density',ly:1,y0:-6});return`tail energy fraction = ${(v.x*v.xi/(1+v.x*v.xi)).toFixed(4)}`}},
norm:{t:'4 · Normalisation of the relativistic tail',d:'Energy condition fixing the amplitude of the gluonic tail E² e^(−E/ξT).',eq:'f_tail(E) = A E² e^(−E/ξT)\n∫E f_tail dE = f_nth (3/2) T  ⇒  6 A (ξT)⁴ = (3/2) f_nth T\nA = f_nth /(4 ξ⁴ T³)',
 c:[['xi','ξ',2,12,.1,6],['f','f_nth',.1,1,.001,.9992]],f:(v,cv)=>{const A=v.f/(4*v.xi**4),E=lin(0,60*v.xi,4000),I=trapz(E.map(e=>e*A*e*e*Math.exp(-e/v.xi)),E),x=lin(0,8*v.xi,200);plot(cv,[{x,y:x.map(e=>A*e*e*Math.exp(-e/v.xi)),n:'f_tail(E), T=1'}],{xl:'E/T',yl:'f_tail'});return`A·T³ = ${A.toExponential(3)}\nnumerical ∫E f_tail dE = ${I.toFixed(5)}\ntarget (3/2) f_nth = ${(1.5*v.f).toFixed(5)}`}},
gamow:{t:'5 · Gamow window and rate ratios',d:'Pair distributions of two Maxwell–Boltzmann populations; relative energy follows T_eff = (T_a+T_b)/2.',eq:'σ(E) = S/E · exp(−2πη) ,  2πη = √(E_G/E) ,  E_G = 2μc²(π α Z₁Z₂)²\n⟨σv⟩ ∝ T^(−3/2) ∫ exp(−E/T − √(E_G/E)) dE\nr₁ = ⟨σv⟩_tτ/⟨σv⟩_tt = ⟨σv⟩(T(1+ξ)/2)/⟨σv⟩(T) ,  r₂ = ⟨σv⟩(ξT)/⟨σv⟩(T)\nc₁ = 2 r₁/ξ ,  c₂ = r₂/ξ²',
 c:[['xi','ξ',2,12,.1,6],['T','T [MeV]',.03,.5,.01,.1],['Z','Z₁Z₂',1,2,1,1],['mu','μ [MeV]',900,1300,10,938]],f:(v,cv)=>{const eg=EG(v.Z,v.mu),E=lin(.002,3*v.xi*v.T+.5,400),g=T=>E.map(e=>Math.exp(-e/T-Math.sqrt(eg/e))*T**-1.5),a=g(v.T),b=g(v.xi*v.T),m=Math.max(...a);
 plot(cv,[{x:E,y:a.map(y=>y/m),n:'T'},{x:E,y:b.map(y=>y/m),c:'#f59e42',n:'ξT'}],{xl:'E [MeV]',yl:'integrand (norm.)'});const r=ratios(v.xi,v.T,eg);return`E_G = ${eg.toFixed(3)} MeV\nr1 = ${r.r1.toFixed(3)}  r2 = ${r.r2.toFixed(3)}\nc1 = ${r.c1.toFixed(3)}  c2 = ${r.c2.toFixed(3)}`}},
rate:{t:'6 · Effective rate enhancement',d:'Mixture of bath and tail; rate per total density.',eq:'⟨σv⟩_eff/⟨σv⟩_th = (1 + 2 r₁ x + r₂ x²)/(1+x)² ,  x = n_tail/n_th\nexpansion form: 1 + c₁ f + c₂ f²',
 c:[['xi','ξ',2,12,.1,6],['T','T [MeV]',.03,.5,.01,.1],['x','x',0,1,.01,.17]],f:(v,cv)=>{const r=ratios(v.xi,v.T,EG(1,938)),x=lin(0,1,60),F=a=>(1+2*r.r1*a+r.r2*a*a)/(1+a)**2;plot(cv,[{x,y:x.map(F),n:'rate factor'},{x:[v.x],y:[F(v.x)],pts:1,c:'#f59e42'}],{xl:'x = n_tail/n_th',yl:'enhancement'});return`d+d at ξ=${v.xi}: factor(x) = ${F(v.x).toFixed(3)}\nc1 = ${r.c1.toFixed(3)}  c2 = ${r.c2.toFixed(3)}`}},
freeze:{t:'7 · Neutron freeze-out network',d:'Reduced weak-rate network for the neutron fraction; modified expansion B = H/H₀ and weak-rate factor (1+α f).',eq:'X_n′ = −λ X_n + λ e^(−Q/T)(1−X_n) − X_n/τ_n ,  Q = 1.293 MeV\nλ = q T⁵ (1 + α f) ,  T(t) = 1.32 MeV /√(t B)\nY_p ≈ 2 X_n(T = 0.07 MeV)',
 c:[['B','B = H/H₀',1,20,.1,1],['al','α',0,1,.01,.31]],f:(v,cv)=>{const a=sim(1,0,0),b=sim(v.B,v.al,1);plot(cv,[{x:a.o.map(p=>p[0]),y:a.o.map(p=>p[1]),n:'standard'},{x:b.o.map(p=>p[0]),y:b.o.map(p=>p[1]),c:'#f59e42',n:'modified'}],{lx:1,xl:'t [s]',yl:'X_n'});return`Y_p (standard) = ${a.Yb.toFixed(4)}\nY_p (modified) = ${b.Yb.toFixed(4)}`}},
yield_:{t:'8 · Helium yield versus ξ',d:'Reduced network: Y_p as a function of ξ through B(ξ) = H/H₀.',eq:'B(ξ) = √(1 + (g/g*) ξ⁴)  →  X_n(t) → Y_p ≈ 2 X_n',
 c:[['al','α',0,1,.01,.31]],f:(v,cv)=>{const x=lin(1,10,25),y=x.map(s=>sim(Hb(s),v.al,s>1?1:0).Yb);plot(cv,[{x,y,n:'Y_p (reduced network)'}],{xl:'ξ',yl:'Y_p'});return`Y_p(ξ=1) = ${y[0].toFixed(4)}   Y_p(ξ=6) = ${sim(Hb(6),v.al,1).Yb.toFixed(4)}`}},
observ:{t:'9 · Tabulated abundances and observations',d:'Model abundances tabulated in the manuscript (input data) compared with observational values.',eq:'z = (P − O)/σ_O  for  Y_p, D/H, ⁷Li/H\nχ² = Σ z²',
 c:[['xi','ξ',4,10,.1,6]],f:(v,cv)=>{const z=k=>x=>(interp(x,TAB.x,TAB[k])-OBS[k][0])/OBS[k][1],x=lin(4,10,40);plot(cv,[{x,y:x.map(z('Yp')),n:'Y_p'},{x,y:x.map(z('D')),c:'#3fb950',n:'D/H'},{x,y:x.map(z('Li')),c:'#f59e42',n:'⁷Li/H'}],{xl:'ξ',yl:'z-score'});const zs=['Yp','D','Li'].map(k=>z(k)(v.xi));return`z(Yp) = ${zs[0].toFixed(2)}  z(D/H) = ${zs[1].toFixed(2)}  z(Li) = ${zs[2].toFixed(2)}\nχ² = ${zs.reduce((s,a)=>s+a*a,0).toFixed(2)}`}},
tritium:{t:'10 · Tritium decay',d:'Survival of primordial tritium over cosmic time.',eq:'λ = ln2/t½ ,  t½ = 12.32 yr\nN(t)/N₀ = exp(−λ t) = 2^(−t/t½)',
 c:[['ly','log10 t [yr]',0,9,.05,8]],f:(v,cv)=>{const x=lin(0,9,60);plot(cv,[{x,y:x.map(a=>-(10**a)/12.32*Math.log10(2)),n:'log10 N/N0'},{x:[v.ly],y:[-(10**v.ly)/12.32*Math.log10(2)],pts:1,c:'#f59e42'}],{xl:'log10 t [yr]',yl:'log10 N/N0'});const h=10**v.ly/12.32;return`half-lives = ${h.toExponential(3)}\nlog10(N/N0) = ${(-h*Math.log10(2)).toExponential(3)}`}}};
const K=Object.keys(P);
window.FASC={P,sim,ratios,sv,plot,page(k){const p=P[k],i=K.indexOf(k),d=document;d.title='FASC · '+p.t;
 d.body.innerHTML=`<header><a href="index.html">⚛ Flux Accelerated Super Cascade</a></header><main><h1>${p.t}</h1><p>${p.d}</p><pre>${p.eq}</pre><div id="ct"></div><canvas width="900" height="380"></canvas><pre id="out"></pre><nav><a href="${i?K[i-1].replace('_','')+'.html':'index.html'}">← previous</a><a href="${i<K.length-1?K[i+1].replace('_','')+'.html':'index.html'}">next →</a></nav></main>`;
 const v={},ct=d.getElementById('ct'),cv=d.querySelector('canvas'),out=d.getElementById('out'),go=()=>out.textContent=p.f(v,cv);
 p.c.forEach(([id,l,a,b,s,x])=>{v[id]=x;const L=d.createElement('label'),n=d.createElement('b'),r=d.createElement('input');r.type='range';Object.assign(r,{min:a,max:b,step:s,value:x});n.textContent=x;L.append(l+' = ',n,r);r.oninput=()=>{v[id]=+r.value;n.textContent=r.value;go()};ct.append(L)});go()},keys:K};
})();
