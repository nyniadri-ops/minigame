/* 올림포스 2: 신들이 진짜 모습으로 나온다. 배경은 그대로 두고 가운데만 바꾼다 */
import*as E from './eng.js?v=20270102111019';import*as A from './act.js?v=20270102111019';import{L,parts,floor}from './vfx.js?v=20270102111019';import{tc,tcr,mdl,f,lo,hold}from './more10.js?v=20270102111019';import GP from './grips.js?v=20270102111019';
const{T,U}=E,V=T.Vector3,S=Math.sin,C=Math.cos,PI=Math.PI;
const has=(o,M)=>o.geometry&&M.some(m=>o.geometry.attributes.position===m.G.attributes.position);
async function strip(g,names){if(!names.length)return[];const M=await mdl(...names),out=[];g.traverse(o=>{if(has(o,M))out.push(o)});out.forEach(o=>o.removeFromParent());return out}
const own=(M,K,o={})=>tc(M,1,'z=1.;',K,{rim:o.rim??.42,bu:.03,ns:4,tb:1.2,...o});
/* 손에 쥐어 준다: 길이는 +y */
const grip=(fg,ob,k,n,sc,sl=0)=>{const q=new T.Group,[p,d]=GP[k][n];q.add(ob);ob.scale.setScalar(sc);ob.position.y=sl;q.position.set(...p);q.quaternion.setFromUnitVectors(new V(0,1,0),new V(...d).normalize());fg.add(q);return q};
const fire=(x,y,z,c0,c1,h=3.2,n=46,r=.6)=>parts(lo()?n>>1:n,`float l=fract(s.y+t*(.55+.4*s.z));float a=s.x*60.;float r=${f(r)}*s.w*(1.-l*.5);p=vec3(${f(x)}+sin(a)*r,${f(y)}+l*${f(h)},${f(z)}+cos(a)*r);z=(.55+.55*s.w)*(1.-l*.65)*${f(h/3.2)};c=vec4(mix(vec3(${f(...c0)}),vec3(${f(...c1)}),l)*.62,sin(min(1.,l*1.3)*3.14)*.9);`,'flame',{solid:.12,ro:20});
/* 서 있는 신: sc 크기, at 자리, bob 흔들림 */
function swap(k,o){const old=L[k];L[k]=async()=>{const r=await old(),g=r.g;await strip(g,o.del||[]);if(o.cut)[...g.children].forEach(c=>{if(o.cut(c))c.removeFromParent()});const[M]=await mdl('g_'+k),fg=new T.Group,K=o.K||[2.6,2.1,1.2];fg.add(own(M,K,o.mat));const q=new T.Group;q.add(fg);
  if(o.giant){/* 구름에서 솟은 거인: 원래 몸이 있던 묶음에 넣는다 */const G=g.children.find(c=>c.isGroup&&Math.abs(c.scale.x-o.giant)<.01);G.add(fg);if(o.sc)fg.scale.setScalar(o.sc);if(o.add)await o.add(fg,g,r,G,q)}
  else{fg.scale.setScalar(o.sc||.74);g.add(q);if(o.add)await o.add(fg,g,r,null,q)}
  const up=r.up;r.up=(dt,t)=>{up&&up(dt,t);if(!o.giant){const a=o.at||[0,0,-4.2];q.position.set(a[0],a[1]+10.55*(o.sc||.74)+(o.bob||0)*S(t*.95),a[2]);q.rotation.set((o.rx||0)+.02*S(t*.7),(o.ry||0)+(o.sw??.10)*S(t*.42),.015*S(t*.6))}o.up&&o.up(dt,t,r,q,fg)};return r}}
const TXT=s=>c=>c.material&&(c.material.vertexShader||'').includes(s),GM=(w,h)=>c=>c.geometry&&c.geometry.parameters&&c.geometry.parameters.widthSegments===w&&c.geometry.parameters.heightSegments===h;
swap('icaro',{sc:.60,at:[0,.9,-2.1],bob:.35,K:[3.,1.7,.5]});
swap('hermes',{del:['cadu','sand'],sc:.74,at:[0,1.0,-4.0],bob:.40,async add(fg){const[c]=await mdl('cadu');grip(fg,own(c,[2.9,2.1,.75]),'hermes','cadu',.92,.9)}});
swap('demet',{del:['corn'],sc:.76,async add(fg){const[c,w]=await mdl('corn','wheat');const h=own(c,[2.9,2.1,.75]);grip(fg,h,'demet','corn',.72,.9);const q=new T.Group;q.add(tc(w,26,'float a=s.x*40.;float r=.34*sqrt(s.y);p=vec3(sin(a)*r,-1.5+.5*s.z,cos(a)*r);z=1.15+.3*s.w;ro=ax(vec3(cos(a),0.,-sin(a)),.28*s.y)*ax(vec3(0.,1.,0.),s.w*6.);',[3.,2.,.6],{bu:.03,rim:.4}));grip(fg,q,'demet','wheat',1)}});
swap('janus',{del:['janu'],sc:.76,at:[0,0,-4.0],async add(fg,g){for(const c of g.children)if(c.position.z===-4.4&&c.position.y>7){c.position.z=-7.6;c.scale.multiplyScalar(1.12)}},up(dt,t,r,q){const k=(t%14)/7,e=k<1?Math.max(0,(k-.72)/.28):1+Math.max(0,(k-1.72)/.28),z=Math.floor(e)+(e%1)*(e%1)*(3-2*(e%1));q.rotation.y=z*PI+.10*S(t*.5)}});
swap('artem',{del:['deer','bow'],sc:.76,at:[-1.3,0,-3.9],ry:-.25,async add(fg,g){const[d]=await mdl('deer');const m=own(d,[1.5,2.,3.3]);m.scale.setScalar(1.02);m.position.set(4.1,.1,-5.6);m.rotation.y=-.45;g.add(m)}});
swap('hepha',{del:['hamr'],sc:.84,at:[0,.6,-5.6],async add(fg){const[h]=await mdl('hamr');grip(fg,own(h,[3.6,1.35,.25]),'hepha','hamr',.86,1.4)}});
swap('hera',{del:['peac'],sc:.78,at:[0,0,-3.7]});
swap('ares',{del:['helm','hopl'],sc:.78,at:[0,0,-4.0],async add(fg){const[s,h]=await mdl('spear2','hopl');grip(fg,own(s,[3.2,1.,.3]),'ares','spear',.98,1.0);const q=new T.Group,m=own(h,[3.2,1.,.3]);m.scale.setScalar(.98);q.add(m);q.position.set(...GP.ares.hopl[0]);q.position.z+=.35;q.rotation.y=.12;fg.add(q)}});
swap('apoll',{del:['lyre'],sc:.76,at:[0,0,-3.9],async add(fg){const[y]=await mdl('lyre');const m=own(y,[3.2,2.1,.6]);m.scale.setScalar(.56);m.position.set(.85,1.55,3.05);m.rotation.set(-.08,.22,-.22);fg.add(m)}});
swap('athen',{del:['owl','aegi','fthr'],sc:.80,at:[0,0,-4.0],async add(fg){const[w,a,s]=await mdl('owl','aegi','spear2');grip(fg,own(s,[2.,2.3,3.]),'athen','spear',.98,1.);const q=new T.Group,m=own(a,[2.,2.3,3.]);m.scale.setScalar(.66);q.add(m);q.position.set(...GP.athen.aegi[0]);q.position.z+=.3;q.rotation.y=.14;fg.add(q);const o=own(w,[2.,2.3,3.]);o.scale.setScalar(.40);o.position.set(-1.95,3.75,-.05);o.rotation.y=.3;fg.add(o)}});
swap('medus',{del:['medu'],cut:GM(1,24),sc:.76,at:[0,0,-4.2],K:[.7,2.6,.8]});
swap('pando',{up(dt,t,r){for(const c of r.g.children)if(c.userData.sx!=null&&c.position.x<1.2)c.position.x+=2.5},sc:.78,at:[-3.2,0,-3.4],ry:.42,K:[2.2,1.1,3.],async add(fg,g){for(const c of g.children)if(!(c.material&&c.material.polygonOffset)){c.userData.sx=c.position.x;c.position.x+=2.5}const b=g.children.find(c=>c.isGroup&&Math.abs(c.scale.x-1.75)<.01);if(b){b.scale.setScalar(1.30);b.position.y=2.05}}});
swap('siren',{del:['sire'],sc:.74,at:[0,0,-4.0],K:[.6,2.2,2.6]});
const G2=(k,del,giant,w,o={})=>swap(k,{del,giant,...o,async add(fg,g,r,G){if(w){const[n,key,sc,sl]=w,q=G.children.find(c=>c.isGroup&&c!==fg&&c.children.length===1&&c.children[0].geometry);if(q){const[p,d]=GP[k][key];q.position.set(...p);q.quaternion.setFromUnitVectors(new V(0,1,0),new V(...d).normalize());if(sc)q.children[0].scale.setScalar(sc);if(sl!=null)q.children[0].position.y=sl}}if(o.more)await o.more(fg,g,r,G)}});
G2('posei',['zeus','posh'],1.95,['trid','trid',.98,.5],{K:[.5,2.2,2.8]});
G2('hades',['zeus','hadh'],1.95,['bide','bide',1.0,.8],{K:[.45,2.6,1.8],async more(fg){const p=GP.hades.fire[0];fg.add(fire(p[0],p[1]+.35,p[2],[.9,3.6,2.4],[.05,1.,.6],2.2,40,.5))}});
G2('krono',['zeus','krnh'],1.95,['skyt','skyt',1.0,2.6],{K:[2.8,2.,1.]});
G2('prome',['prom','tith'],1.62,null,{up(dt,t,r){for(const c of r.g.children)if(c.isGroup&&c.position.y>11)c.position.y+=4.2},K:[3.4,1.5,.5],cut:c=>GM(90,6)(c)||TXT('15.6+l*3.8')(c)||TXT('16.6,-5.')(c),async more(fg){const p=GP.prome.fire[0];fg.add(fire(p[0],p[1]+.1,p[2],[4.2,2.3,.6],[2.8,.4,.05],3.0,60,.62));fg.add(parts(2,`p=vec3(${f(p[0],p[1]+.9,p[2])});z=s.x<.5?3.4:1.5;c=vec4(vec3(3.2,1.3,.25)*(s.x<.5?.28:.8),1.);`,'dot',{solid:0}))}});
G2('atlas',['atla','tith'],1.72,null,{K:[1.3,1.8,3.],up(dt,t,r){r.g.children.forEach(c=>{const a=c.geometry&&c.geometry.type==='SphereGeometry'||Math.abs(c.position.y-19.6)<.4;if(a&&!c.isGroup)c.position.y+=1.7})}});
G2('zeus',['zeus','zeush'],3.35,['kera','bolt',.92,0],{K:[2.3,2.3,2.9]});
swap('minot',{del:['mino','laby'],sc:.84,at:[0,0,-4.4],K:[3.,1.2,.4],async add(fg){const[x]=await mdl('laby');for(const n of['ax1','ax2'])grip(fg,own(x,[3.,1.4,.5]),'minot',n,1.05,1.6)}});
