/* 어떤 오라에 장면이 있는지, 그리고 불러오기 */
import*as E from './eng.js?v=20270101121143';import*as SN from './snd.js?v=20270101121143';
export const FILM={eclipse:()=>import('./film_dog.js?v=20270101121143'),whale:()=>import('./film_whale.js?v=20270101121143'),hands:()=>import('./film_hands.js?v=20270101121143'),dragon:()=>import('./film_dragon.js?v=20270101121143'),...Object.fromEntries(['meteor','galaxy','phoenix','swords','clock','tree','sky','crystal','gang','jiyun'].map(k=>[k,()=>import('./film_set.js?v=20270101121143')]))};
export const hasF=k=>!!k&&(k.includes('*')||!!FILM[k]);
export async function loadFilm(k,o){const M=await(k.includes('*')?import('./film_mix.js?v=20270101121143'):FILM[k]());const f=await M.make({...o,key:k});try{await Promise.race([E.R.r.compileAsync(f.w.S,f.w.cam),new Promise(r=>setTimeout(r,45000))])}catch(e){}if(f.sound)f.au=await Promise.race([SN.track(f.sound+(self.VER||'')),new Promise(r=>setTimeout(()=>r(null),8000))]).catch(()=>null);return f}
