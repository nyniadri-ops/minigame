/* 비밀 코드: 관리자가 서명한 쪽지를 공개 중계 서버에 남겨 두고, 코드를 아는 사람만 찾아서 연다 */
import*as AD from './admin.js?v=20270102220409';const te=new TextEncoder,hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
export const norm=w=>String(w).normalize('NFC').toLowerCase().replace(/[\s\-_.]/g,'').slice(0,30);
export async function hash(w){const k=await crypto.subtle.importKey('raw',te.encode(norm(w)),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('seogang-aura-code'),iterations:120000},k,128))}
/* 게임에 처음부터 들어 있는 코드 */const BUILT={'ea69e67a9c8212e0a8ff361378113b05':'jiyun'};const TP='seogang-mini/code/';
const net=load=>load().then(()=>window.LuckNet);
/* 서버 두 곳에 남긴다. 하나라도 되면 된다 */
export async function post(load,h,pack){const N=await net(load);return Promise.race([new Promise(r=>setTimeout(()=>r(false),9000)),...N.BR.map(u=>new Promise(ok=>{let got=0;const c=N.relay(u,TP+h,m=>{if(!got&&m&&m[1]===pack[1]){got=1;ok(true);setTimeout(()=>c.off(),400)}},()=>c.pub(TP+h,pack,1));setTimeout(()=>c.off(),12000)}))])}
const fetch_=(N,h)=>new Promise(ok=>{let n=N.BR.length,fin=0;const cs=N.BR.map(u=>{const c=N.relay(u,TP+h,async m=>{const o=Array.isArray(m)&&await open(m,h);if(o&&!fin){fin=1;cs.forEach(x=>x.off());ok(o)}});return c});setTimeout(()=>{if(!fin){fin=1;cs.forEach(x=>x.off());ok(null)}},8000)});
export async function open(pack,h){const o=await AD.check(pack[0],pack[1]);return o&&o.c==='code'&&typeof o.h==='string'&&(!h||o.h===h)?o:null}
export async function make(w,k,hours){const h=await hash(w),o={c:'code',h,k,t:Date.now(),to:hours?Date.now()+hours*36e5:0};return{h,o,pack:await AD.sign(o)}}
/* 관리자 열쇠가 바뀌면 예전에 만든 코드에 새로 서명한다 */export async function renew(c){if(await open(c.pack||[],c.h))return c;return{...c,pack:await AD.sign({c:'code',h:c.h,k:c.k,t:Date.now(),to:c.to||0})}}
/* 코드 찾기: 내장된 것, 방에서 받은 것, 서버에 남은 것 차례로 */
export async function find(load,w,kept={}){const h=await hash(w);if(BUILT[h])return{h,k:BUILT[h],to:0};if(kept[h]){const o=await open(kept[h],h);if(o)return o}let N;try{N=await net(load)}catch(e){return null}return fetch_(N,h)}
export const link=p=>location.origin+location.pathname+'#code='+btoa(unescape(encodeURIComponent(JSON.stringify(p)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export const unlink=s=>{try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return null}};
