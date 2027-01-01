/* 어떤 오라에 장면이 있는지, 그리고 불러오기 */
import*as E from './eng.js?v=20270101113040';import*as SN from './snd.js?v=20270101113040';
export const FILM={eclipse:()=>import('./film_dog.js?v=20270101113040'),whale:()=>import('./film_whale.js?v=20270101113040'),hands:()=>import('./film_hands.js?v=20270101113040'),dragon:()=>import('./film_dragon.js?v=20270101113040')};
export async function loadFilm(k,o){const M=await FILM[k]();const f=await M.make(o);try{await Promise.race([E.R.r.compileAsync(f.w.S,f.w.cam),new Promise(r=>setTimeout(r,9000))])}catch(e){}if(f.sound)f.au=await Promise.race([SN.track(f.sound+(self.VER||'')),new Promise(r=>setTimeout(()=>r(null),8000))]).catch(()=>null);return f}
