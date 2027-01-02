/* 관리자: 열쇠를 가진 기기만 명령에 서명할 수 있고, 모두가 그 서명을 확인한다 */
const PUB={kty:'EC',crv:'P-256',x:'aeW4TfwBc_h8x7-J4hQjWWMcZ_iUKH4jmVMkDYczyhc',y:'2T4yCvH8ZfHapqn6FGg9-uUoQ2n2pqiU29nITBQbPXU'},AL={name:'ECDSA',namedCurve:'P-256'},SG={name:'ECDSA',hash:'SHA-256'},te=new TextEncoder,b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),KEY='sg-adm';
let pk=null,sk=null;const pub=async()=>pk||(pk=await crypto.subtle.importKey('jwk',PUB,AL,false,['verify']));
export const is=()=>!!sk;
export async function sign(o){const s=JSON.stringify(o);return[s,b64(await crypto.subtle.sign(SG,sk,te.encode(s)))]}
export async function check(s,g){try{if(typeof s!=='string'||s.length>600||typeof g!=='string')return null;return await crypto.subtle.verify(SG,await pub(),un(g),te.encode(s))?JSON.parse(s):null}catch(e){return null}}
async function load(d){try{const k=await crypto.subtle.importKey('jwk',{...PUB,d},AL,false,['sign']);const s=await crypto.subtle.sign(SG,k,te.encode('a'));if(!await crypto.subtle.verify(SG,await pub(),s,te.encode('a')))return false;sk=k;return true}catch(e){return false}}
/* 관리자 링크로 한 번 열면 이 기기가 기억한다 */
export async function init(){if(!globalThis.crypto?.subtle)return false;let d='';const m=location.hash.match(/^#admin=([\w-]{40,46})$/);if(m){history.replaceState(null,'',location.pathname+location.search);if(await load(m[1])){try{localStorage.setItem(KEY,m[1])}catch(e){}return true}}try{d=localStorage.getItem(KEY)||''}catch(e){}if(!d)return false;if(await load(d))return true;/* 예전 링크의 열쇠는 지운다 */try{localStorage.removeItem(KEY)}catch(e){}return false}
export const forget=()=>{sk=null;try{localStorage.removeItem(KEY)}catch(e){}};
