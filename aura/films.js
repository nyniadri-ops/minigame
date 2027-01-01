/* 어떤 오라에 장면이 있는지, 그리고 불러오기 */
import*as E from './eng.js?v=20270101092302';
export const FILM={eclipse:()=>import('./film_dog.js?v=20270101092302')};
export async function loadFilm(k,o){const M=await FILM[k]();const f=await M.make(o);try{await Promise.race([E.R.r.compileAsync(f.w.S,f.w.cam),new Promise(r=>setTimeout(r,9000))])}catch(e){}return f}
