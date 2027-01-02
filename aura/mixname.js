/* 합체 오라 이름 로고: 앞말은 둘째 오라 재질, 뒷말은 첫째 오라 재질 */
import*as L from './list.js?v=20270102120204';import M from './lgm.js?v=20270102120204';
const V=self.VER||'',IM={},CV={},UR={},img=n=>IM[n]||(IM[n]=new Promise((r,j)=>{const i=new Image;i.decoding='async';i.onload=()=>r(i);i.onerror=()=>{delete IM[n];j(n)};i.src='lg/'+n+'.webp'+V}));
export const W=720,H=440;
/* 글자 알맹이를 w×h 칸에 맞춰 그리고, 그린 높이를 돌려준다 */
const fit=(n,w,h)=>{const[as,cf]=M[n],P=(1-cf)/2;/* 그림 폭 1일 때: 높이 1/as, 여백 P */const ch=1/as-2*P;const s=Math.min(w/cf,h/ch);return{s,ih:s/as,p:P*s,ch:ch*s}};
export const canvas=k=>CV[k]||(CV[k]=(async()=>{if(k===L.DUO){const i=await img('duo'),c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(i,0,(H-i.height*W/i.width)/2,W,i.height*W/i.width);return c}const[a,b]=k.split('*'),na=a===b?'z_hands':'a_'+b,nb='b_'+a,[ia,ib]=await Promise.all([img(na),img(nb)]);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),A=fit(na,500,82),B=fit(nb,620,200),od=52,tot=A.ch+22+B.ch+od;let y=(H-tot)/2+4;const Y2=y+A.ch+22;x.drawImage(ib,(W-B.s)/2,Y2-B.p,B.s,B.ih);x.drawImage(ia,(W-A.s)/2,y-A.p,A.s,A.ih);
 const t=L.odd(k),ty=Y2+B.ch+od-8;x.font='34px song,serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=9;x.strokeStyle='rgba(6,4,8,.95)';x.strokeText(t,W/2,ty);const g=x.createLinearGradient(0,ty-28,0,ty+4);g.addColorStop(0,'#fff');g.addColorStop(1,'#cfc6b4');x.fillStyle=g;x.fillText(t,W/2,ty);return c})().catch(e=>{delete CV[k];return null}));
export const url=k=>UR[k]||(UR[k]=canvas(k).then(c=>c&&new Promise(r=>c.toBlob(b=>r(b?URL.createObjectURL(b):null),'image/png'))).then(u=>{if(!u)delete UR[k];return u}));
