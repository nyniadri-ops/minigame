/* 한 편마다 따로 찍는 장면들의 공용 도구: 세계, 주인공, 오라, 이름 로고 */
import*as K from './cut.js?v=20270102220409';import*as Z from './kit.js?v=20270102220409';import*as L from './list.js?v=20270102220409';import{halo}from './extra.js?v=20270102220409';import{dirt,NEB,logoP,CF}from './film_set.js?v=20270102220409';
export{K,Z,L,NEB,dirt};export const{T,V,PI,S,C,mix,cl,sm,eo,ei,R,U,X,A}=K;export const po=()=>innerHeight>innerWidth,v3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),eio=k=>{k=cl(k);return k*k*(3-2*k)};
export const word=K.word;
/* c: 하늘과 바닥 설정. shots(x) → [[길이, {on, up(k,l,dt)}], …] */
export async function film(o,key,c,shots){const{ch='a1',q=1}=o,P=X.PAL[key],mx=Math.max(...P),n1=P.map(x=>x/mx),w=new K.World;w.pz=c.pz||.78;const amb=c.amb.map(x=>x*(c.am||2.1));w.tone(c.bg,c.top,c.bg.map(x=>x*.8),c.fd??.0052,amb);w.light(c.kd,c.kc,c.kk||2.1);w.post={ex:1.06,sat:1.10,con:1.10,vg:.40,bl:.080,gr:.030,...(c.post||{})};Z.sky(w,c.sky||NEB('vec3(.2)','vec3(.3)','.4'),c.su||{});const gd=c.sea?Z.sea(w,c.sea):c.gr?dirt(w,c.gr):null;
 const[me,au,LG]=await Promise.all([K.hero(w,ch),X.aura(key),logoP(key)]),hl=ch==='a1'?halo(me):null,kids=au.g.children[0]?.children||[];w.S.add(au.g);au.g.visible=false;if(LG)w.S.add(LG);me.u.rim.value.setRGB(...n1.map(x=>x*.5+.15));const pop=X.pop();w.S.add(pop.g);pop.col(P);const nl=L.BY[key].n.replace(/ /g,'').length;
 const x={w,me,au,gd,P,n1,key,kids,pop,q,cam:w.cam,sk:w.sky.u,parts:au.g.userData.P||{},
  /* 주인공 */ st(dt,o={}){me.g.position.set(o.x||0,o.y||0,o.z||0);me.g.rotation.y=o.ry??PI;me.lookP=o.look??me.lookP;me.g.visible=o.v_!==0;me.up(dt,{v:0,...(o.s||{})});hl&&hl.up(U.t.value)},
  rim(a,b=.1){me.u.rim.value.setRGB(...n1.map(v=>v*a+b))},
  /* 오라 */ a(dt,o={}){au.g.visible=o.v!==0;au.g.position.set(o.x||0,o.y||0,o.z||0);au.g.scale.setScalar(o.s??1);au.g.rotation.set(o.rx||0,o.ry??(o.face===0?0:Math.atan2(w.cam.position.x-(o.x||0),w.cam.position.z-(o.z||0))*(o.face??.6)),o.rz||0);if(o.pw!=null)au.pw(o.pw);au.up(dt,U.t.value)},
  only(f){kids.forEach((m,i)=>m.visible=f==null?true:Array.isArray(f)?f.includes(i):f(i,m))},
  f(d,a=.6){w.fo=d;w.ap=a},cut:(...a)=>w.dolly(...a),look:(...a)=>w.look(...a),sh(v){w.sh=Math.max(w.sh,v)},bk(v){R.fin.bk.value=v},fl(v){R.fin.fl.value=v},
  glow(v,r){if(gd&&gd.u.gl){gd.u.gl.value=v;if(r!=null)gd.u.rr.value=r}},ring(r,h,x_=0,z=0){if(gd&&gd.u.rg)gd.u.rg.value.set(x_,z,r,h)},rip(v){if(gd&&gd.u.rip)gd.u.rip.value=v},bump(h,wd,x_=0,z=0){if(gd&&gd.u.bp)gd.u.bp.value.set(x_,z,h,wd)},
  tone(a,b,e){const g=(u,v_)=>v3(u,v_,e);w.tone(g(a.bg,b.bg),g(a.top,b.top),g(a.bg,b.bg),c.fd??.0052,g(a.amb.map(v_=>v_*(c.am||2.1)),b.amb.map(v_=>v_*(b.am||c.am||2.1))))},
  add(m){w.S.add(m);return m},
  /* 이름: m = slam 한 번에, beat 글자 수만큼 박자, burn 아래에서 타오름, zoom 멀리서 날아옴, drop 위에서 떨어짐, flick 깜빡임 */
  logo(l,t0=.15,m='beat',y=0){if(!LG)return;LG.visible=l>=t0;if(!LG.visible)return;const u=LG.material.uniforms,cm=w.cam,d=8,h=2*d*Math.tan(cm.fov*PI/360),W=Math.min(h*cm.aspect*(L.BY[key].n.length>3?1.02:1.2),h*1.12);let s=1,f=0,on=1,oy=0,op=1;const a=l-t0;
   if(m==='beat'){const TL=(nl-1)*.2;on=a>TL?1:0;if(on){f=1.1*Math.exp(-(a-TL)*3.4);s=1+.55*Math.pow(1-cl((a-TL)/.2),3)}else{const i=Math.floor(a/.2),e=Math.exp(-(a-i*.2)*11);f=e;s=1.34-.26*(i+1)/nl+.1*e}if(Math.floor((a-.001)/.2)!==Math.floor(a/.2)||a<.03)if(a<=TL+.03)w.sh=.5}
   else if(m==='slam'){f=1.2*Math.exp(-a*3);s=1+2.2*Math.pow(1-cl(a/.16),3);if(a<.05)w.sh=1.1}
   else if(m==='drop'){const b=cl(a/.32);oy=(1-b*b)*h*.95;f=a>.32?Math.exp(-(a-.32)*3.5):0;s=1+(a>.32?.10*Math.exp(-(a-.32)*9)*S((a-.32)*30):0);if(a>.32&&a<.37)w.sh=1.2}
   else if(m==='zoom'){const b=cl(a/.7);s=mix(.02,1,1-Math.pow(1-b,4));f=.6*(1-b)+.5*Math.exp(-Math.abs(a-.7)*8);op=cl(a*5)}
   else if(m==='burn'){const b=cl(a/1.1);on=sm(.35,.9,b);f=1.3*S(b*PI);s=1.04-.04*b;op=sm(0,.4,b)}
   else if(m==='flick'){const q_=[.0,.06,.14,.17,.30,.34,.52,.55,.60];let i=0;while(i<9&&a>q_[i])i++;on=i%2||a>.6?1:0;f=a<.6?(on?.7:0):.5*Math.exp(-(a-.6)*4);op=on||a>.6?1:.25}
   u.fl.value=f;u.on.value=on;u.op.value=op;cm.updateMatrixWorld();LG.quaternion.copy(cm.quaternion);LG.position.set(0,-h*.5+W*350/720*.5+h*(.055+y)+oy,-d).applyMatrix4(cm.matrixWorld);LG.scale.setScalar(W*s)},
  logoOff(){if(LG)LG.visible=false}};
 const SH=await shots(x),XS=(await import('./film_x.js?v=20270102220409')).default[key];if(XS)SH.splice(SH.length-1,0,...XS(x));const D=SH.map(s=>s[0]),f=Z.run(w,SH.map(([,s])=>({on(){R.fin.bk.value=0;R.fin.fl.value=0;s.on&&s.on()},up:(k,l,dt)=>s.up(k,l,dt)})),D,'d/f_'+key+'.mp3');x.A=f.A;if(x.hits)for(const[t,a,b,n]of x.hits(f.A))f.hit(t,a,b,n);const off=f.off.bind(f);f.off=()=>{au.off();off()};return f}
/* 세로 글 */
export const line=async(x,t,f='song',o={})=>{const W=await word(t,{vert:1,gap:.93,f,col:x.n1.map(v=>v*.9+1.1)});x.w.S.add(W);W.visible=false;const n=t.replace(/ /g,'').length;return{W,show(l,p,s=.72,t0=.3,d=1.6){W.visible=l>t0;W.position.set(...p);W.scale.setScalar(s);W.quaternion.copy(x.w.cam.quaternion);W.write(cl((l-t0)/d)*n)},off(){W.visible=false}}};

/* 한 장면: {on, c 카메라[자리0,보는곳0,자리1,보는곳1,화각0,화각1,기울기0,기울기1], e 빠르기, f 초점[거리,흐림], h 주인공, a 오라, u 그밖} */
const EZ={lin:k=>k,eio,eo,ei:k=>k*k*k,ei2:k=>k*k};
export const sc=(x,d,o)=>[d,{on(){const v=x.vis;x.only(o.only??null);x.w.shk=o.shk||.35;o.on&&o.on()},up(k,l,dt){const e=(EZ[o.e]||(y=>y))(k);x.st(dt,o.h?{...(typeof o.h==='function'?o.h(k,l,dt):o.h)}:{v_:0});x.a(dt,o.a===0?{v:0}:typeof o.a==='function'?o.a(k,l,dt):o.a||{});if(o.c){const c=typeof o.c==='function'?o.c(k,l):o.c;if(c.length===3||typeof c[2]==='number')x.look(c[0],c[1],c[2],c[3]||0);else x.cut(e,c[0],c[1],c[2],c[3],c[4]||50,c[5]??c[4]??50,c[6]||0,c[7]??c[6]??0)}const f=typeof o.f==='function'?o.f(k,l):o.f||[14,.6];x.f(f[0],f[1]);o.u&&o.u(k,l,dt)}}];
export const blink=(x,l,a)=>x.bk(a.some(([p,q])=>l>=p&&l<q)?1:0);
/* 씻기듯 흐르는 비나 눈: v 멈춤 정도 0~1 */
export const rain=(x,n,col,o={})=>{const m=X.parts(n,`float l=fract(s.y+rt*(.9+.4*s.z)*${(o.sp||1).toFixed(2)});p=vec3((s.x-.5)*${(o.w||34).toFixed(1)}+l*${(o.dx||0).toFixed(2)},${(o.h||16).toFixed(1)}*(1.-l),(s.w-.5)*${(o.w||34).toFixed(1)});dir=vec3(${(-(o.dx||0)/(o.h||16)).toFixed(3)},1.,0.);asp=mix(1.5,${(o.asp||13).toFixed(1)},rv);z=mix(${(o.z1||.03).toFixed(3)},${(o.z||.012).toFixed(3)},rv)*(.6+s.z);c=vec4(vec3(${col.map(v=>v.toFixed(2)).join()}),.85);`,o.sh||'streak',{uh:'uniform float rt,rv;',u:{rt:{value:0},rv:{value:1}},solid:o.solid||0});x.add(m);const u=m.material.uniforms;return{m,go(dt,v=1){u.rt.value+=dt*v;u.rv.value=v}}};
/* 떠다니는 알갱이 */
export const motes=(x,n,mv,sh,o)=>x.add(X.parts(n,mv,sh,o));
/* 다른 모델 하나 세우기 */
export const prop=async(x,name,R1,o={})=>{const M=await A.mdl(name,K.VER),m=X.solid(M,1,'z=1.;',R1||{m:x.P,a:[.2,.2,.2],w:[1,1,1]},o);x.w.S.add(m);return m};
export const cfg=k=>CF[k];
