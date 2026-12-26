// 웹판에서만: 첫 손길에 전체 화면, 뒤로 가기에 종료 묻기, 오래 켜 둔 화면에 새 버전 알리기
(()=>{const d=document,e=d.documentElement,app_=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches,touch=matchMedia('(pointer:coarse)').matches;
try{navigator.storage?.persist?.().catch(()=>{})}catch(x){}
let want=!app_&&touch&&!!e.requestFullscreen,mine=-9e3,trap=0,bye=0;
const back=()=>{try{backKey()}catch(x){}},set=()=>{try{history.pushState({g:1},'');trap=1}catch(x){}};
// 손이 닿아야 전체 화면으로 갈 수 있고, 뒤로 가기도 그때부터 붙잡을 수 있다
addEventListener('pointerup',async v=>{if(!trap)set();if(!want||v.pointerType=='mouse'||d.fullscreenElement||v.target?.closest?.('[data-q="1"],#full'))return;try{await e.requestFullscreen({navigationUI:'hide'});await screen.orientation?.lock?.('landscape')}catch(x){}},true);
d.getElementById('full')?.addEventListener('click',()=>{mine=performance.now();want=false},true);
addEventListener('popstate',()=>{if(bye)return;trap=0;back();set()});
// 전체 화면에서는 뒤로 가기가 전체 화면부터 푼다. 그때도 게임에 뒤로 가기를 전한다
d.addEventListener('fullscreenchange',()=>{if(d.fullscreenElement){want=false;return}if(bye||!touch||performance.now()-mine<1500)return;want=true;back()});
window.siteQuit=async()=>{bye=1;try{if(d.fullscreenElement)await d.exitFullscreen()}catch(x){}const go=()=>{go.d||(go.d=1,location.replace('../?bye'))};if(trap){addEventListener('popstate',go,{once:true});history.back()}else go();setTimeout(go,700)};
// 다시 돌아왔을 때 새 버전이 있으면 위에 띠를 띄운다. 누르면 저장하고 새로 연다
let t=Date.now(),tag=null,bar=null;const look=async()=>{try{const q=await fetch('../m.bin?'+Date.now(),{cache:'no-store'});if(!q.ok)return null;const b=new Uint8Array(await q.arrayBuffer());return Array.from(b.subarray(0,12)).join()}catch(x){return null}};
look().then(v=>tag=v);
d.addEventListener('visibilitychange',async()=>{if(d.hidden||bar||Date.now()-t<6e5)return;t=Date.now();const v=await look();if(!v||!tag){tag=tag||v;return}if(v==tag)return;
 bar=d.createElement('div');bar.style.cssText='position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;display:flex;gap:10px;align-items:center;padding:8px 10px 8px 16px;border-radius:10px;background:#241814f2;border:1px solid #d8a84880;color:#ecdcb4;font:500 14px/1.3 sans-serif;white-space:nowrap';
 bar.innerHTML='새 버전이 나왔습니다 <button style="min-height:40px;padding:0 14px;border-radius:8px;background:#b8382a;color:#fff;font:inherit">저장하고 업데이트</button><button aria-label="닫기" style="width:40px;height:40px;border-radius:8px;background:#0000;color:#b8a480;font:inherit;font-size:18px">✕</button>';
 const[a,b]=bar.querySelectorAll('button');a.onclick=()=>{bye=1;let w;try{w=save(1)}catch(x){}try{Op.once()}catch(x){}Promise.race([w,new Promise(r=>setTimeout(r,1800))]).finally(()=>location.replace('../'))};b.onclick=()=>{bar.remove()};d.body.append(bar)})})();
