/* 오라 목록: 열쇠, 이름, 1/몇, 섞일 때 앞말, 섞일 때 뒷말 */
export const AU=[['dust','먼지',2,'먼지 낀','먼지'],['firefly','반딧불',4,'반짝이는','반딧불'],['leaf','낙엽',8,'낙엽 지는','낙엽'],['bubble','물방울',16,'물에 잠긴','물방울'],['snow','눈꽃',32,'얼어붙은','눈꽃'],['ember','불꽃',64,'불붙은','불꽃'],['petal','벚꽃 폭풍',128,'꽃피는','꽃보라'],['frost','서리',160,'서리 낀','서리'],['arrow','화살비',200,'화살이 쏟아지는','화살비'],['bolt','벼락',256,'벼락 맞은','벼락'],['magma','용암',300,'끓어오르는','용암'],['saturn','토성',512,'고리 두른','토성'],['crystal','수정 궁전',1024,'수정으로 된','궁전'],['phoenix','불사조',2048,'불타는','불사조'],['swords','검의 무덤',4096,'칼에 꽂힌','검무덤'],['dragon','청룡',8192,'용이 감은','용'],['eclipse','불개',16384,'해를 삼킨','불개'],['gang','강강술래',24576,'손잡고 도는','강강술래'],['sky','무너진 하늘',32768,'깨진 하늘의','하늘'],['meteor','메테오',49152,'불타며 떨어지는','메테오'],['whale','별고래',65536,'별바다의','고래'],['clock','멈춘 시간',131072,'시간이 멈춘','시계'],['raijin','뇌신',196608,'천둥을 부르는','뇌신'],['hands','천 개의 손',262144,'천 개의 손을 가진','손'],['war','전쟁',393216,'전쟁터가 된','전쟁'],['galaxy','은하수',524288,'하늘에서 쏟아지는','은하수'],['tree','세계수',1048576,'뿌리내린','세계수'],['jiyun','J1YXN',1e9,'J1YXN이 거느린','J1YXN',1]].map(([k,n,o,a,b,sec=0],i)=>({k,n,o,a,b,sec,i}));
export const BY=Object.fromEntries(AU.map(a=>[a.k,a]));
export const mixKey=(a,b)=>{a=BY[a.split('*')[0]];b=BY[b.split('*')[0]];return a.i>=b.i?a.k+'*'+b.k:b.k+'*'+a.k};
export const odds=k=>k.split('*').reduce((s,x)=>s*BY[x].o,1);
export const name=k=>{const[a,b]=k.split('*');if(!b)return BY[a].n;return a===b?'거대한 '+BY[a].b:BY[b].a+' '+BY[a].b};
/* 그림 모음(th.webp) 안에서의 자리. 새 오라는 뒤에 붙인다 */
export const TH='dust firefly leaf bubble snow ember petal bolt saturn crystal phoenix swords dragon eclipse gang sky meteor whale clock jiyun hands galaxy tree raijin war frost magma arrow'.split(' ');
/* 맵: need번 뽑으면 열리고, a는 거기서만 나온다 */
export const MAPS=[['temple','검은 신전',0,['bolt','eclipse','clock','hands']],['valley','벚꽃 골짜기',50,['petal','dragon','gang','tree']],['ice','얼음 바다',150,['frost','crystal','whale']],['fire','불의 땅',300,['magma','phoenix','meteor']],['star','하늘 정원',500,['saturn','sky','galaxy']],['war','전쟁터',800,['arrow','swords','raijin','war']]].map(([k,n,need,a],i)=>({k,n,need,a,i}));
export const MAP=Object.fromEntries(MAPS.map(m=>[m.k,m])),ANY=AU.filter(a=>a.o<100).map(a=>a.k),pool=k=>new Set([...ANY,...(MAP[k]||MAPS[0]).a]);
export const sec=k=>k.split('*').some(x=>BY[x].sec),odd=k=>sec(k)?'비밀 한정':'1/'+num(odds(k));
export const num=n=>n>=1e12?(n/1e12).toFixed(1).replace('.0','')+'조':n>=1e8?(n/1e8).toFixed(n<1e10?1:0).replace('.0','')+'억':n>=1e6?Math.round(n/1e4).toLocaleString()+'만':n.toLocaleString();
export const tier=o=>o<100?0:o<1000?1:2;
/* 뽑기: 귀한 것부터 차례로 확인한다. luck이 클수록 귀한 쪽이 잘 나온다 */
export function draw(luck,min=0,pool=null,rn=Math.random){const A=AU.filter(a=>!a.sec&&(!pool||pool.has(a.k)));for(let i=A.length-1;i>0;i--){if(A[i].o<min)break;if(rn()<Math.min(1,luck/A[i].o)||A[i-1].o<min)return A[i].k}return A[0].k}
export const luck=(got,friends,roll)=>{const n=AU.filter(a=>got[a.k]).length;return(1+.25*Math.max(0,n-1))*(1+roll/300)*(1+.3*friends)*(roll%100===0?20:roll%10===0?3:1)};
export const grade=o=>o>=1e9?5:o<100?0:o<1000?1:o<10000?2:o<100000?3:4;
/* 오라마다 다른 글씨체 */
export const FONT={petal:'kir',bolt:'dokdo',frost:'dip',magma:'dokdo',arrow:'bwp',raijin:'dok',war:'bwp',saturn:'gugi',crystal:'dip',phoenix:'dokdo',swords:'bwp',dragon:'dok',eclipse:'dok',sky:'gas',whale:'song',meteor:'dokdo',galaxy:'song',gang:'bwp',jiyun:'anton',clock:'song',hands:'yeon',tree:'yeon'};
