/* 1시간 진행표: 관리자 기기가 차례를 맞춰 모두에게 보낸다 */
import*as L from './list.js?v=20270102124128';
/* OX 문제: 게임 안에서 확인할 수 있는 것만 */
export const QZ=()=>[['J1YXN은 뽑기에서 나온다',0],[`오라는 모두 ${L.AU.length}개다`,1],['황금 치킨의 확률은 777분의 1이다',1],['메갈로돈이 티라노보다 나오기 어렵다',0],[`맵은 모두 ${L.MAPS.length-1}개다`,0],['밴 망치는 어뷰즈 때만 얻을 수 있다',1],['백호가 기계신보다 나오기 어렵다',0],['거미 여왕이 아누비스보다 나오기 어렵다',1],['먼지는 두 번에 한 번 꼴로 나온다',1],['오라 두 개를 하나로 합칠 수 있다',1]];
/* m: 몇 분, l: 끝나고 남는 동안의 행운, c: 할 일 [이름, 값, 초 또는 'end'] */
const LB='lobby';export const PLAN=[
{n:'오픈식',y:'다들 왔지? 오늘 첫 어드민 어뷰즈 시작한다',d:'카운트다운, 대문이 열리는 컷신, 한 명씩 소개, 그랜드 오픈 오라',m:5,l:777,c:x=>[['seq',{q:[[0,'cnt']]},12.5],['film','open','film'],['intro',{n:x.fn},x.fn.length*2.7+8],['gift',{k:'open',t:'첫날 온 사람 모두에게'},7],['fire',0,4]]},
{n:'무궁화 꽃이 피었습니다',y:'무궁화 꽃이 피었습니다 할 건데, 탈은 내가 한다',d:'네가 탈이야. 노래하고, 돌아보고, 속여서 잡아. 3판',m:8,l:300,c:x=>[0,1,2].map(v=>['red',{p:x.f,a:x.a,v},'end'])},
{n:'도깨비 방망이 피하기',y:'방망이 떨어뜨릴 거니까 알아서 피해',d:'네가 바닥을 눌러 방망이를 떨어뜨려. 3판',m:5,l:300,c:x=>[0,1,2].map(()=>['dodge',{p:x.f,a:x.a},'end'])},
{n:'도깨비 감투',y:'감투 쓰면 안 보여. 첫 판은 내가 쓴다',d:'한 명이 안 보이는 도깨비. 첫 판은 너',m:4,l:300,c:x=>x.turn(3).map(h=>['gam',{p:x.p,h},'end'])},
{n:'장승 OX 퀴즈',y:'OX 퀴즈 간다. 틀리면 날아가',d:'10문제. 틀리면 하늘로 날아가요',m:5,l:500,c:x=>[...x.quiz.map(([q,a],i)=>['ox',{q,a,r:i?0:1},'end']),['oxe',0,8]]},
{n:'모두 돌하르방',y:'전부 돌하르방 돼라',d:'전원이 돌하르방으로 변하고 무중력까지',m:3,l:500,c:()=>[['seq',{q:[[0,'nug'],[1,'yeo'],[14,'moon']]},46]]},
{n:'폭탄 돌리기',y:'폭탄 돌리기다. 터질 때 들고 있으면 탈락',d:'터질 때 들고 있으면 탈락. 3판',m:4,l:500,c:x=>[0,1,2].map(()=>['bomb',{p:x.p,h:x.pick()},'end'])},
{n:'도깨비 씨름',y:'씨름 한 판 하자. 밖으로 밀려나면 끝',d:'가운데 단추로 밀쳐서 밖으로. 3판',m:5,l:700,c:x=>[0,1,2].map(()=>['ssi',{p:x.p},'end'])},
{n:'보스전 3마리',y:'보스 세 마리 나온다. 나도 같이 때릴게',d:'해태, 이무기, 도깨비 대왕. 잡으면 전원 그 오라',m:7,l:700,c:()=>[['boss',{k:'haet',h:.75},'end'],['boss',{k:'imug',h:.85},'end'],['boss',{k:'dking',h:1.15},'end']]},
{n:'서강을 이겨라',y:'이제 내가 보스야. 이겨 봐',d:'네가 최종 보스. 개발자 기술로 막아. 2판',m:7,l:1000,c:x=>[['vs',{a:x.me,p:x.fr,h:1},'end'],['vs',{a:x.me,p:x.fr,h:1.15},'end']]},
{n:'경품 추첨',y:'경품 뽑는다. 누가 받을까',d:'방망이, 이무기, 도깨비 대왕 오라를 한 명씩',m:3,l:3000,c:x=>x.prize(['dbat','imug','dking']).map(r=>['rou',r,24])},
{n:'보름달 피날레',y:'마지막이다. 보름달 보면서 뽑아',d:'하늘을 채우는 보름달, 행운 1만 배, 오늘의 결과',m:3,l:10000,c:()=>[['seq',{q:[[0,'@luck',10000,170],[0,'sky','moon'],[5,'fire'],[9,'yeo'],[20,'lan']]},46],['gift',{k:'moon'},7],['res',0,12],['fire',0,3],['say',{a:'다음 업데이트',b:'동양풍 퀘스트'},7]]},
{n:'단체 사진',y:'사진 찍자. 다 모여',d:'다 같이 모여서 찍고 각자 저장',m:1,l:10000,c:x=>[['photo',{p:x.p},16],['seq',{q:[[0,'@end'],[.5,'fire']]},30]]}].map(p=>({...p,w:LB}));PLAN.reduce((t,p)=>(p.at=t)+p.m,0);
/* H: send(종류,값), map(맵), G(), w(), ids(), names(), pid(), on() */
export function director(H){let s=null,tm=0;const KEY='sg-plan',sv=()=>{try{s?localStorage.setItem(KEY,JSON.stringify({i:s.i,t0:s.t0,auto:s.auto,d:Date.now()})):localStorage.removeItem(KEY)}catch(e){}};
const ctx=()=>{const p=H.ids(),me=H.pid(),fr=p.filter(x=>x!==me),N=H.names(),won=new Set,rnd=a=>a[Math.random()*a.length|0],sh=a=>[...a].sort(()=>Math.random()-.5),fs=sh(fr);return{p,me,fr,f:fr.length?fr:[me],a:fr.length?me:'',fn:fr.map(x=>N[x]||'친구'),turn:n=>[me,...Array.from({length:n-1},(_,i)=>fs.length?fs[i%fs.length]:me)],pick:()=>rnd(p),quiz:sh(QZ()),prize:ks=>{const pool=fr.length?fr:[me];return ks.map(k=>{let c=pool.filter(x=>!won.has(x));if(!c.length)c=pool;const id=rnd(c);won.add(id);return{k,id,w:N[id]||'',n:pool.map(x=>N[x]||'')}})}}};
const go=i=>{if(i>=PLAN.length)return stop();const now=Date.now(),t0=s&&!s.man?s.t0:now-PLAN[i].at*6e4;s={i,t0,auto:s?s.auto:1,ph:'map',t:now,j:-1,q:null};sv();H.send('stop0');H.send('talk',PLAN[i].y);s.mv=H.w()!==PLAN[i].w||H.far();H.map(PLAN[i].w);H.on()};
const jump=i=>{if(s)s.man=1;go(i)};const stop=()=>{s=null;sv();clearInterval(tm);tm=0;H.send('stop');H.on()};
const tick=()=>{if(!s)return;const now=Date.now(),P=PLAN[s.i],el=(now-s.t)/1e3;if(s.ph==='map'){if(!s.mv?el>1.2:(H.w()===P.w&&el>11||el>25)){s.ph='do';s.q=P.c(ctx());s.j=-1;s.nx=0}}else if(s.ph==='do'){const c=s.q[s.j],e=s.j<0||(c[2]==='end'?(el>6&&!H.G()||el>260):c[2]==='film'?(H.film()?(s.fl=now,el>70):el>9&&now-(s.fl||0)>3200):el>c[2]);if(e){if(s.j>=0&&c[2]==='end'&&!s.gp){s.gp=now;return}if(s.gp&&now-s.gp<1800)return;s.gp=0;s.j++;const n=s.q[s.j];if(n){s.t=now;H.send(n[0],n[1])}else{s.ph='rest';const N=PLAN[s.i+1];if(!N)return stop();s.to=Math.max(now+25e3,s.t0+N.at*6e4);H.send('rest',{t:Math.round((s.to-now)/1e3),n:N.n,l:P.l});sv();H.on()}}}else if(s.ph==='rest'){if(now>=s.to&&s.auto){go(s.i+1)}}H.tk&&H.tk()};
const start=i=>{s=null;go(i||0);if(!tm)tm=setInterval(tick,250)};
return{start,jump:i=>{if(!s)return start(i);jump(i)},next:()=>s&&(s.i+1<PLAN.length?(s.ph==='rest'?go(s.i+1):jump(s.i+1)):stop()),stop,auto:v=>{if(s){s.auto=v===undefined?(s.auto?0:1):v;sv();H.on()}},get s(){return s},
/* 새로 고침을 했을 때 이어서 하기 */
saved(){try{const o=JSON.parse(localStorage.getItem(KEY));return o&&Date.now()-o.d<20*6e4?o:null}catch(e){return null}},resume(){const o=this.saved();if(!o)return;s={i:o.i,t0:o.t0,auto:o.auto};const i=Math.min(PLAN.length-1,o.i+1);go(i);if(!tm)tm=setInterval(tick,250)}}}
