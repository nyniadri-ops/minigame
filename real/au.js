/* 소리: 녹음한 것만 쓴다 */
let ac=null,out,mus,B={},ms=null,V={m:.9,b:.5};const L=['whistle','honk0','honk1','honk2','crowd','throw','snow','pop','bad','st0','st1','st2','st3','eat','fish','ui','drum','tick','growl','mus'];
export function start(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}out=ac.createGain();out.gain.value=V.m;out.connect(ac.destination);mus=ac.createGain();mus.gain.value=V.b*.55;mus.connect(ac.destination);for(const k of L)fetch('s/'+k+'.mp3'+(self.VER||'')).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>{B[k]=b;if(k==='mus')music()}).catch(()=>{})}
export function vol(m,b){V={m,b};if(ac){out.gain.value=m;mus.gain.value=b*.55}}
export const me={x:0,z:0,yaw:0};
/* p: [x,z] 이면 거리와 방향에 맞춰 들린다 */
export function play(k,o={}){if(!ac||ac.state!=='running'||!B[k])return;let v=o.v??1,pan=0;if(o.p){const dx=o.p[0]-me.x,dz=o.p[1]-me.z,d=Math.hypot(dx,dz);v*=1/(1+Math.pow(d/(o.r0||7),1.6));pan=d<.3?0:Math.max(-.8,Math.min(.8,(dx*Math.cos(me.yaw)-dz*Math.sin(me.yaw))/d))}if(v<.012)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=B[k];s.playbackRate.value=(o.r||1)*(1+(Math.random()-.5)*(o.j??.08));g.gain.value=v;s.connect(g);if(pan&&ac.createStereoPanner){const q=ac.createStereoPanner();q.pan.value=pan;g.connect(q);q.connect(out)}else g.connect(out);s.start(ac.currentTime+(o.d||0))}
function music(){if(ms||!B.mus)return;ms=ac.createBufferSource();ms.buffer=B.mus;ms.loop=true;ms.loopEnd=B.mus.duration-.05;ms.connect(mus);ms.start()}
export const duck=k=>{if(ac)mus.gain.setTargetAtTime(V.b*.55*k,ac.currentTime,.4)};
