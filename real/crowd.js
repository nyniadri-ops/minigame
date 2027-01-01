/* 펭귄 백 마리: 씨앗 하나로 모두 같은 움직임을 계산한다. 사람도 똑같은 몸을 쓴다 */
import*as K from './cut.js?v=20270101105308';const{T,E,A,N,U,mix,cl,sm,eo,PI,S,C,VER}=K;
export const NP=100,RAD=16.5,SPD=1.05,TURN=3.4,HOLES=[[-7.5,3.2],[6.8,-6.2],[3.2,9.4]],HR=1.25;
/* ---------- 어디서나 똑같이 나오는 난수와 계획 ---------- */
const rng=s=>{s=(s>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
const disc=(r,R)=>{for(let i=0;i<40;i++){const x=r()*2-1,z=r()*2-1;if(x*x+z*z<=1)return[x*R,z*R]}return[0,0]};
const len=(x,z)=>Math.sqrt(x*x+z*z);
const clear=(x,z,m=.55)=>{for(const[a,b]of HOLES)if(len(x-a,z-b)<HR+m)return false;return len(x,z)<RAD};
const crossH=(x0,z0,cx,cz,x1,z1)=>{for(let i=1;i<12;i++){const t=i/12,a=(1-t)*(1-t),b=2*t*(1-t),c=t*t;if(!clear(a*x0+b*cx+c*x1,a*z0+b*cz+c*z1,.38))return true}return false};
/* 생선: 언제 어느 구멍 옆에 튀어나오는지 */
export const fishPlan=(seed,n)=>{const r=rng(seed*7919+13),F=[];let t=6;for(let j=0;j<n;j++){const h=HOLES[r()*3|0];let x,z,g=0;do{const d=disc(r,1),l=len(d[0],d[1])||1,q=HR+.7+r()*1.9;x=h[0]+d[0]/l*q;z=h[1]+d[1]/l*q}while(!clear(x,z,.4)&&g++<20);F.push({t,x,z,h,a:r()*6.28,thief:r()*NP|0,late:8+r()*9});t+=5+r()*4.5}return F};
/* act: 0 서기 1 걷기 2 엎드리기 3 날개 4 하늘 보기 5 빙글 6 쪼기 7 털 고르기 */
export const DUR={2:2.6,3:1.9,4:2.2,5:1.7};
export function plan(seed,i,F){const r=rng(seed*131+i*9973+7),hub=rng(seed*17+3),H=[...Array(6)].map(()=>disc(hub,RAD*.72)),J=[];let x,z,g=0;do{[x,z]=disc(r,RAD*.94)}while(!clear(x,z,.3)&&g++<30);let t=0,a=r()*6.28-3.14;const mine=F.map((f,j)=>f.thief===i?{...f,j}:null).filter(Boolean);
 const go=(x1,z1,bend)=>{const dx=x1-x,dz=z1-z,L=len(dx,dz);if(L<.5)return false;const cx=(x+x1)/2-dz*bend,cz=(z+z1)/2+dx*bend;if(crossH(x,z,cx,cz,x1,z1))return false;let l=0,px=x,pz=z;for(let k=1;k<=16;k++){const u=k/16,A0=(1-u)*(1-u),B0=2*u*(1-u),C0=u*u,nx=A0*x+B0*cx+C0*x1,nz=A0*z+B0*cz+C0*z1;l+=len(nx-px,nz-pz);px=nx;pz=nz}J.push({t,d:l/SPD,k:1,x,z,cx,cz,x1,z1,a});t+=l/SPD;const ex=x1-cx,ez=z1-cz;a=Math.atan2(ex,ez);x=x1;z=z1;return true};
 const rest=(k,d,da=0)=>{J.push({t,d,k,x,z,a,da});t+=d;a+=da};
 rest(0,r()*3);
 while(t<330){const f=mine[0];if(f&&t>f.t-2){mine.shift();const dx=x-f.x,dz=z-f.z,l=len(dx,dz)||1;if(l<14&&go(f.x+dx/l*.42,f.z+dz/l*.42,(r()-.5)*.3)){const at=Math.atan2(f.x-x,f.z-z);J.push({t,d:1.5,k:6,x,z,a:at,fj:f.j});t+=1.5;a=at;continue}}
  const q=r();if(q<.56){let ok=false;for(let n=0;n<8&&!ok;n++){let p;if(r()<.34){const h=H[(r()*6|0)],d=disc(r,3.2);p=[h[0]+d[0],h[1]+d[1]]}else{const d=disc(r,1),m=1.4+r()*5;p=[x+d[0]*m,z+d[1]*m]}if(clear(p[0],p[1],.5)&&len(p[0]-x,p[1]-z)<8)ok=go(p[0],p[1],(r()-.5)*.7)}if(!ok)rest(0,1)}
  else if(q<.77)rest(0,.7+r()*2.6,r()<.4?(r()-.5)*2.4:0);else if(q<.85)rest(6,1.4+r()*1.4);else if(q<.90)rest(3,DUR[3]);else if(q<.935)rest(4,DUR[4]);else if(q<.97)rest(2,DUR[2]+r()*2.4);else if(q<.982)rest(5,DUR[5]);else rest(7,1.8+r())}
 return J}
const wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
/* 시각 t 의 몸: o 에 채운다 */
export function at(J,t,o){let i=o.i||0;if(i>=J.length||J[i].t>t)i=0;while(i<J.length-1&&J[i+1].t<=t)i++;o.i=i;const s=J[i],l=t-s.t,k=cl(l/s.d);if(s.k===1){const u=k,a=(1-u)*(1-u),b=2*u*(1-u),c=u*u;o.x=a*s.x+b*s.cx+c*s.x1;o.z=a*s.z+b*s.cz+c*s.z1;const h=Math.atan2((1-u)*(s.cx-s.x)+u*(s.x1-s.cx),(1-u)*(s.cz-s.z)+u*(s.z1-s.cz));const e=sm(0,.55,l);o.h=s.a+wrap(h-s.a)*e;o.k=1;o.l=l;o.d=s.d}else{o.x=s.x;o.z=s.z;const p=i?J[i-1]:null;let h=s.a+(s.da||0)*sm(.1,.9,l);if(p&&p.k===1&&s.k===6){const q=Math.atan2(p.x1-p.cx,p.z1-p.cz);h=q+wrap(s.a-q)*sm(0,.4,l)}o.h=h;o.k=s.k;o.l=l;o.d=s.d}return o}
/* 동작 → 몸짓. p:[걷기,엎드림,날개,고개(위+),고개옆,돌기,넘어짐,쪼그림] */
export function pose(k,l,d,p,sd=0){const inn=sm(0,.28,l)*(1-sm(d-.30,d,l));p.fill(0);if(k===1)p[0]=sm(0,.25,l)*(1-sm(d-.2,d,l));else if(k===2)p[1]=sm(0,.42,l)*(1-sm(d-.55,d,l));else if(k===3){p[2]=inn;p[3]=.25*inn}else if(k===4){p[3]=1.15*inn;p[2]=.12*inn}else if(k===5){p[5]=2*PI*sm(.05,d-.1,l);p[2]=.35*inn;p[0]=.8*inn}else if(k===6)p[3]=-(1.15+.35*S(l*11))*inn;else if(k===7){p[4]=1.5*inn;p[3]=-.5*inn+.12*S(l*14)*inn}else if(k===8){p[6]=sm(0,.25,l)*(1-sm(d-.7,d,l));p[2]=p[6]}else if(k===9){p[2]=.75*inn;p[3]=.5*inn}else if(k===0){p[4]=.55*S(l*.9+sd)*sm(.4,1,l)*(1-sm(d-.3,d,l))}return p}
/* ---------- 그리기 ---------- */
const VH=`attribute vec4 aC;attribute vec3 aR;attribute vec4 skinIndex;attribute vec4 skinWeight;attribute vec4 iP;attribute vec4 iA;attribute vec4 iB;attribute vec4 iC;
mat3 rX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}mat3 rY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
/* iA: 걷기, 발박자, 엎드림, 날개  iB: 고개 위, 고개 옆, 넘어짐, 쪼그림  iC: 씨앗, 높이, 크기, 표시 */
void peng(inout vec3 p,inout vec3 n,float tm){float wk=iA.x,ph=iA.y,li=iA.z,fl=iA.w,sd=iC.x;vec3 p0=vec3(0.),n0=vec3(0.);for(int i=0;i<4;i++){float w=skinWeight[i];if(w<.004)continue;int b=int(skinIndex[i]+.5);vec3 q=p,m=n;
 if(b==1){vec3 c=vec3(0.,.865,0.);mat3 r=rY(iB.y)*rX(-iB.x*.95)*rZ(-sin(ph)*.10*wk);q=r*(q-c)+c;if(iB.x<0.)q+=vec3(0.,iB.x*.20,-iB.x*.16);m=r*m;}
 else if(b==2||b==3){float s=b==2?1.:-1.;vec3 c=vec3(s*.175,.76,0.);float f=.04+wk*.24+fl*(.95+.75*sin(tm*21.+sd*9.))+li*.55+iB.z*.5;mat3 r=rZ(s*f)*rX(li*.5+wk*.12*sin(ph)*s);q=r*(q-c)+c;m=r*m;}
 else if(b>=4){float s=b==4?1.:-1.;float a=ph+(s>0.?0.:3.14159);q.z+=sin(a)*.085*wk-li*.16;q.y+=max(0.,cos(a))*.055*wk;q.y-=0.;if(li>.01){vec3 c=vec3(s*.1,.10,0.);mat3 r=rX(1.15*li);q=r*(q-c)+c;m=r*m;}}
 if(b<4&&iB.x<0.){float y=max(0.,q.y-.25);mat3 r=rX(-iB.x*.36);vec3 c=vec3(0.,.25,0.);q=mix(q,r*(q-c)+c,step(.25,q.y));}
 p0+=q*w;n0+=m*w;}p=p0;n=n0;
 /* 숨쉬기와 뒤뚱거림 */float br=1.+.012*sin(tm*1.9+sd*20.)*(1.-wk);p.xz*=br;p.y*=1.-iB.w*.18;p.xz*=1.+iB.w*.10;mat3 r=rZ(sin(ph)*.155*wk);p=r*p;n=r*n;p.y+=abs(sin(ph))*.022*wk;
 if(li>.001){vec3 c=vec3(0.,.16,.02);mat3 q=rX(1.46*li);p=q*(p-c)+c;n=q*n;p.y+=.045*li;}
 if(iB.z>.001){float f=iB.z;vec3 c=vec3(0.,.10,-.14);mat3 q=rX(-1.5*f);p=q*(p-c)+c;n=q*n;p.y+=.10*f;}
 p*=iC.z;mat3 h=rY(iP.w);p=h*p+iP.xyz;n=h*n;}`;
const FS=`varying vec3 vN,wp,lp;varying vec4 c;varying float ao;varying vec2 sd;uniform vec3 key,keyC,bg,eye,gnd,shc;uniform float fd,tm;${E.NOI.replace(/hs\(/g,'h_(')}
void main(){vec3 N=normalize(vN),W=normalize(eye-wp);float nv=clamp(dot(N,W),0.,1.);vec3 q=lp;float an=atan(abs(q.x),q.z+.03);float g=fb(vec2(q.x*16.+q.z*9.,q.y*26.)),g2=vn(vec2(q.x*70.+q.z*40.,q.y*34.));
 float part=c.r;float w=0.;vec3 tint=vec3(1.);
 if(part<.13){/* 몸: 앞은 희고 뒤는 까맣다 */float lim=mix(1.02,1.34,smoothstep(.10,.34,q.y))-.42*smoothstep(.56,.80,q.y)+(g-.5)*.10;w=smoothstep(.045,-.045,an-lim);w*=1.-smoothstep(.845,.875,q.y+(g-.5)*.03);float band=smoothstep(.05,0.,abs(an-lim-.055)-.03)*smoothstep(.55,.72,q.y)*(1.-step(.84,q.y));w*=1.-band;
  /* 귀 밑의 주황 무늬 */vec2 e=vec2((an-1.28)*.50,(q.y-.905)-.05*(an-1.28));e=vec2(e.x*.92+e.y*.38,e.y*.92-e.x*.38);float pt=smoothstep(1.06,.90,length(e/vec2(.155,.068))+(g-.5)*.10)*step(.82,q.y);float yl=smoothstep(.60,.82,q.y)*w;tint=mix(vec3(1.),vec3(1.,.70,.20),yl*.80);if(pt>0.){w=max(w,pt);tint=mix(tint,mix(vec3(1.,.36,.04),vec3(1.,.72,.16),smoothstep(.95,.84,q.y)),pt);}}
 else if(part<.4){float in_=smoothstep(.0,.35,-vN.y*.0+ (abs(q.x)<.262?1.:0.));w=in_*.0;float ed=smoothstep(.055,.075,abs(q.z+.004));w=max(w*.9,ed*.55);}
 else if(part<.67){w=smoothstep(.962,.955,q.y+q.z*.10-.02)*.9*smoothstep(.27,.22,q.z);tint=vec3(1.,.34,.16);}
 float nl=dot(N,key),li=smoothstep(-.12,.85,nl);vec3 H=normalize(key+W);float sp=pow(max(dot(N,H),0.),22.);
 vec3 ink=vec3(.012,.012,.016)*(.5+1.1*g)+keyC*(li*.018*(.4+g)+sp*.14*(.25+1.3*g2*g))+shc*pow(1.-nv,2.4)*.30*(.35+.65*N.y*.5+.33);
 vec3 wht=gnd*(.93+.10*(g-.5)+.05*(g2-.5))*tint*mix(shc*1.42,vec3(1.04),.34+.66*li)+keyC*li*.07*tint;wht*=mix(.62,1.,smoothstep(-.9,.3,N.y));wht+=keyC*pow(1.-nv,3.)*.10;
 vec3 o=mix(ink,wht,w);o*=mix(.38,1.,ao);
 /* 눈 */if(part<.13&&q.y>.9){vec3 ep=vec3(abs(q.x)-.0865,q.y-1.008,q.z-.074);float l=length(ep);o=mix(o,vec3(.30,.27,.25),smoothstep(.0185,.0165,l));o=mix(o,vec3(.004),smoothstep(.0150,.0130,l));o+=vec3(1.5)*smoothstep(.0052,.0036,length(ep-vec3(.002,.006,.006)));}
 float d=length(eye-wp);o=mix(o,bg,1.-exp(-pow(d*fd,1.35)));gl_FragColor=vec4(o,1.);}`;
export async function crowd(w,max=NP+10){const[Mh,Ml]=await Promise.all([A.mdl('peng',VER),A.mdl('pengl',VER)]),u={...w.u,shc:{value:new T.Color(.30,.33,.46)}},mk=M=>{const G=new T.InstancedBufferGeometry;for(const k of['position','normal','aC','aR','skinIndex','skinWeight'])G.setAttribute(k,M.G.attributes[k]);G.setIndex(M.G.index);const B={};for(const k of['iP','iA','iB','iC']){B[k]=new T.InstancedBufferAttribute(new Float32Array(max*4),4);B[k].setUsage(T.DynamicDrawUsage);G.setAttribute(k,B[k])}const m=new T.Mesh(G,new T.ShaderMaterial({uniforms:u,vertexShader:`${VH}uniform float tm;varying vec3 vN,wp,lp;varying vec4 c;varying float ao;varying vec2 sd;void main(){vec3 p=position,n=normal;lp=p;c=aC;ao=aR.z;sd=iC.xy;peng(p,n,tm);wp=p;vN=n;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:FS}));
  const dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});dm.onBeforeCompile=s=>{s.uniforms.tmP=U.t;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float tmP;\n'+VH.replace('attribute vec4 skinIndex;attribute vec4 skinWeight;','attribute vec4 skinIndex;attribute vec4 skinWeight;')).replace('#include <begin_vertex>','vec3 transformed=position;{vec3 nn=vec3(0.,1.,0.);peng(transformed,nn,tmP);}')};m.customDepthMaterial=dm;m.castShadow=true;m.frustumCulled=false;w.S.add(m);return{m,G,B,n:0}};
 const H=mk(Mh),L=mk(Ml);let NEAR=24;const api={H,L,u,near:v=>NEAR=v,begin(){H.n=L.n=0},put(x,y,z,h,p,ph,sd,sc=1,mk_=0){const e=w.cam.position,d=Math.hypot(x-e.x,z-e.z),q=d<NEAR?H:L;if(q.n>=max)return;const i=q.n++*4,{iP,iA,iB,iC}=q.B;iP.array[i]=x;iP.array[i+1]=y;iP.array[i+2]=z;iP.array[i+3]=h+p[5];iA.array[i]=p[0];iA.array[i+1]=ph;iA.array[i+2]=p[1];iA.array[i+3]=p[2];iB.array[i]=p[3];iB.array[i+1]=p[4];iB.array[i+2]=p[6];iB.array[i+3]=p[7];iC.array[i]=sd;iC.array[i+1]=0;iC.array[i+2]=sc;iC.array[i+3]=mk_},end(){for(const q of[H,L]){q.G.instanceCount=q.n;q.m.visible=q.n>0;for(const k in q.B)q.B[k].needsUpdate=true}}};return api}
