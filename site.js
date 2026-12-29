// 웹판에서만: 첫 손길에 전체 화면, 뒤로 가기에 종료 묻기, 오래 켜 둔 화면에 새 버전 알리기, 앱 받기
(()=>{const d=document,e=d.documentElement,app_=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches,touch=matchMedia('(pointer:coarse)').matches;
try{navigator.storage?.persist?.().catch(()=>{})}catch(x){}
let want=!app_&&touch&&!!e.requestFullscreen,mine=-9e3,trap=0,bye=0,off=0;
let apE=null;const back=()=>{if(apE&&!apE.hidden)return apX();try{backKey()}catch(x){}},set=()=>{try{history.pushState({g:1},'');trap=1}catch(x){}};
// 손이 닿아야 전체 화면으로 갈 수 있고, 뒤로 가기도 그때부터 붙잡을 수 있다
addEventListener('pointerup',async v=>{if(!trap)set();if(!want||v.pointerType=='mouse'||d.fullscreenElement||v.target?.closest?.('[data-q="1"],#full'))return;try{await e.requestFullscreen({navigationUI:'hide'});await screen.orientation?.lock?.('landscape')}catch(x){}},true);
d.getElementById('full')?.addEventListener('click',()=>{mine=performance.now();want=false},true);
addEventListener('popstate',()=>{if(bye)return;trap=0;back();set()});
// 전체 화면에서는 뒤로 가기가 전체 화면부터 푼다. 그때도 게임에 뒤로 가기를 전한다
d.addEventListener('fullscreenchange',()=>{if(d.fullscreenElement){want=false;return}if(off){off=0;return}if(bye||!touch||performance.now()-mine<1500)return;want=true;back()});
window.siteQuit=async()=>{bye=1;try{if(d.fullscreenElement)await d.exitFullscreen()}catch(x){}const go=()=>{go.d||(go.d=1,location.replace('../?bye'))};if(trap){addEventListener('popstate',go,{once:true});history.back()}else go();setTimeout(go,700)};
/* ───── 앱 받기: 안드로이드 폰에서만. 앱 파일도 잠긴 채 올라가 있어서, 비밀번호로 들어온 이 화면이 풀어서 건네준다 ─────
   삼성 브라우저는 누른 뒤에 만들어서 주는 파일을 막는다. 그래서 창을 열 때 미리 풀어 두고, 누르는 것은 진짜 링크로 한다 */
let apU='',apB=0,apW=false;const E=(1<<20)+28,ua=navigator.userAgent,inA=/; wv\)|KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua),$q=i=>apE.querySelector(i);
const kv=k=>new Promise((r,j)=>{const q=indexedDB.open('gangsi-site',1);q.onerror=()=>j(q.error);q.onsuccess=()=>{const b=q.result,g=b.transaction('k').objectStore('k').get(k);g.onsuccess=()=>{b.close();r(g.result)};g.onerror=()=>{b.close();j(g.error)}}});
const apM=async()=>{const k=await kv('k'),q=await fetch('../a.bin',{cache:'no-cache'});if(!k||!q.ok)throw 0;const b=new Uint8Array(await q.arrayBuffer()),o=[];
 for(let i=0;i*E<b.length;i++){const c=b.subarray(i*E,(i+1)*E);o.push(await crypto.subtle.decrypt({name:'AES-GCM',iv:c.subarray(0,12),additionalData:new TextEncoder().encode('a:'+i)},k,c.subarray(12)))}
 return URL.createObjectURL(new Blob(o,{type:'application/vnd.android.package-archive'}))};
// 게임 파일이 모두 몇 MB인지: 지금 버전의 목록에서 센다
const apN=async()=>{const s=new Set;let n=0;for(const l of(await kv('m')).split('\n').slice(1)){const c=l.split('\t');if(!s.has(c[1])){s.add(c[1]);n+=+c[4]}}return Math.round(n/1048576)};
async function apP(){if(apU||apB||inA)return;apB=1;const a=$q('.apd');a.removeAttribute('href');a.textContent='준비하는 중';
 try{apU=await apM();a.href=apU;a.textContent='앱 파일 받기'}catch(x){a.textContent='다시 하기';$q('.aps').textContent='앱 파일을 가져오지 못했습니다. 인터넷을 확인하고 다시 눌러 주세요.'}apB=0}
function apX(){if(!apE||apE.hidden)return;try{Snd.play('ui')}catch(x){}apE.hidden=true;want=apW}
function apO(){try{Snd.start();Snd.play('ui')}catch(x){}
 if(!apE){const R=e.style;if(!R.getPropertyValue('--note'))R.setProperty('--note',`url(${Skin.note()})`);const c=d.createElement('style');
  c.textContent='#apw{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:#060302c4;animation:nwf .2s;touch-action:manipulation}#apw[hidden]{display:none}#apw .nwp{width:min(90%,650px);height:auto;max-height:97%;padding:16px 30px 16px 34px}#apw h2{font-size:34px;margin:0 0 5px;padding-bottom:5px}#apw .nwl{flex:0 1 auto;margin:0;-webkit-mask-image:none;mask-image:none}#apw .nwl li{padding-top:1.5px;padding-bottom:1.5px}#apw .aps{margin:5px 0 0;min-height:20px;font:400 15px/1.3 var(--f);color:#7c140a}#apw .aps a{color:inherit;display:inline-block;padding:6px 0}#apw .apb{display:flex;gap:14px;align-items:center;justify-content:flex-end;margin-top:4px}#apw .apb>*{display:grid;place-items:center;box-sizing:border-box;min-height:50px;text-decoration:none;cursor:pointer;-webkit-user-select:none;user-select:none}#apw .apd{min-width:172px}#apw .big.alt{min-width:104px}';d.head.append(c);
  apE=d.createElement('div');apE.id='apw';apE.hidden=true;
  apE.innerHTML=`<div class="nwp" role="dialog" aria-label="앱 받기"><h2>앱 받기</h2><div class="sc nwl"><ul>${inA?'<li><b>여기서는 받을 수 없습니다</b>삼성 브라우저나 크롬으로 이 사이트를 열면 앱 파일을 받을 수 있습니다.</li>':"<li><b>받기</b>아래 버튼을 누르면 강시야행록.apk를 받습니다. 1MB입니다. 받을지 물으면 받기를 고르세요.</li><li><b>설치</b>받은 파일을 누릅니다. '이 출처 허용'이 나오면 켜고 설치합니다.</li>"}<li><b>처음 켤 때</b>게임 파일 <span class="apn">190</span>MB를 스스로 받습니다. 와이파이에서 켜세요.</li><li><b>설치가 막히면</b>폰 설정의 '보안 및 개인정보 보호'에서 '보안 위험 자동 차단'을 끄고 설치한 뒤 다시 켜세요.</li><li><b>예전 앱이 있으면</b>지우지 말고 그 위에 설치하세요. 저장이 그대로 이어집니다.</li><li><b>사이트의 저장</b>앱으로 옮겨지지 않습니다. 앱에서는 처음부터 시작합니다.</li></ul></div><p class="aps" role="status"></p><div class="apb">${inA?'':'<a class="big apd" role="button" tabindex="0" download="강시야행록.apk">준비하는 중</a>'}<button class="big alt">닫기</button></div></div>`;
  for(const t of['pointerdown','pointerup','click'])apE.addEventListener(t,v=>{v.stopPropagation();if(t!='click')return;const a=v.target.closest('.apd');
   if(a){if(!apU){v.preventDefault();$q('.aps').textContent='';return apP()}if(d.fullscreenElement){off=1;d.exitFullscreen().catch(()=>{off=0})}
    $q('.aps').innerHTML='받은 파일은 알림이나 내 파일의 다운로드에 있습니다. <a href="../app.apk">안 받아지면 여기를 누르세요</a>';return}
   if(v.target==apE||v.target.closest('.alt'))apX()});
  d.getElementById('app').append(apE);apN().then(n=>{if(n)$q('.apn').textContent=n}).catch(()=>{})}
 apW=want||!!d.fullscreenElement&&!app_;want=false;$q('.aps').textContent='';apE.hidden=false;apP()}
if(touch&&!window.GangsiApp&&!/iPhone|iPad|iPod|Macintosh|Windows|CrOS/.test(ua))window.siteApp=apO;
// 다시 돌아왔을 때 새 버전이 있으면 위에 띠를 띄운다. 누르면 저장하고 새로 연다
let t=Date.now(),tag=null,bar=null;const look=async()=>{try{const q=await fetch('../m.bin?'+Date.now(),{cache:'no-store'});if(!q.ok)return null;const b=new Uint8Array(await q.arrayBuffer());return Array.from(b.subarray(0,12)).join()}catch(x){return null}};
look().then(v=>tag=v);
d.addEventListener('visibilitychange',async()=>{if(d.hidden||bar||Date.now()-t<6e5)return;t=Date.now();const v=await look();if(!v||!tag){tag=tag||v;return}if(v==tag)return;
 bar=d.createElement('div');bar.style.cssText='position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;display:flex;gap:10px;align-items:center;padding:8px 10px 8px 16px;border-radius:10px;background:#241814f2;border:1px solid #d8a84880;color:#ecdcb4;font:500 14px/1.3 sans-serif;white-space:nowrap';
 bar.innerHTML='새 버전이 나왔습니다 <button style="min-height:40px;padding:0 14px;border-radius:8px;background:#b8382a;color:#fff;font:inherit">저장하고 업데이트</button><button aria-label="닫기" style="width:40px;height:40px;border-radius:8px;background:#0000;color:#b8a480;font:inherit;font-size:18px">✕</button>';
 const[a,b]=bar.querySelectorAll('button');a.onclick=()=>{bye=1;let w;try{w=save(1)}catch(x){}try{Op.once()}catch(x){}Promise.race([w,new Promise(r=>setTimeout(r,1800))]).finally(()=>location.replace('../'))};b.onclick=()=>{bar.remove()};d.body.append(bar)})})();
