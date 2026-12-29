// 강시야행록 웹판: 잠긴 파일을 그때그때 풀어서 게임에 건네준다
const BASE=new URL('./',self.registration.scope).pathname,G=BASE+'g/',CH=1<<20,EC=CH+28,CF='gs-file',CS='gs-page';
const MT={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',mp3:'audio/mpeg',mp4:'video/mp4',woff2:'font/woff2',json:'application/json'};
const T=new TextEncoder,D=new TextDecoder;let K=null,M=null;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data=='new')K=M=null});
const db=()=>new Promise((r,j)=>{const q=indexedDB.open('gangsi-site',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const get=async k=>{const d=await db();try{return await new Promise((r,j)=>{const q=d.transaction('k').objectStore('k').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})}finally{d.close()}};
const key=async()=>K||(K=await get('k')||null);
const man=async()=>{if(M)return M;const s=await get('m');if(!s)return null;const o=new Map;for(const l of s.split('\n').slice(1)){const [p,n,z,g,e]=l.split('\t');o.set(p,{n,z:+z,g:+g,e:+e})}return M=o};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);if(u.origin!=location.origin||!u.pathname.startsWith(BASE))return;
 if(u.pathname==BASE+'app.apk')e.respondWith(apk().catch(home));
 else if(u.pathname.startsWith(G))e.respondWith(game(e,r,u).catch(()=>new Response('',{status:503})));
 else if(r.mode=='navigate'||/\.(png|webp|webmanifest)$/.test(u.pathname))e.respondWith(page(e,r))});
// 잠금 화면은 새것을 먼저, 인터넷이 없으면 받아 둔 것을
async function page(e,r){const C=await caches.open(CS),k=r.mode=='navigate'?BASE:r.url;try{const q=await fetch(r);if(q.ok)e.waitUntil(C.put(k,q.clone()).catch(()=>{}));return q}catch(x){const q=await C.match(k);if(q)return q;throw x}}
const home=()=>Response.redirect(BASE,302);
const fresh=u=>{const t=parseInt(u.search.slice(1),36);return Math.abs(Date.now()-t)<6e4};
async function game(e,r,u){const nav=r.mode=='navigate';let p=decodeURIComponent(u.pathname.slice(G.length))||'index.html';
 if(nav&&!fresh(u))return home();// 즐겨찾기나 다시 읽기로 와도 새 버전부터 살핀다
 const k=await key(),m=await man();if(!k||!m)return nav?home():new Response('',{status:403});
 const f=m.get(p);if(!f)return nav?home():new Response('',{status:404});
 const ty=MT[p.slice(p.lastIndexOf('.')+1)]||'application/octet-stream',H={'Content-Type':ty,'Cache-Control':'no-cache','Accept-Ranges':'bytes'};
 const url=BASE+'f/'+f.n.slice(0,2)+'/'+f.n.slice(2),C=await caches.open(CF);let q=await C.match(url);
 if(f.g||f.e<=2*EC){// 작은 것은 통째로
  if(!q){q=await fetch(url,{cache:'no-store'});if(!q.ok)throw 0;e.waitUntil(C.put(url,q.clone()).catch(()=>{}))}
  let b=await whole(k,f,new Uint8Array(await q.arrayBuffer()));
  if(f.g)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if(p=='index.html')b=T.encode(D.decode(b).replace('</head>','<link rel="manifest" href="../manifest.webmanifest"><meta name="theme-color" content="#0b0706"><meta name="robots" content="noindex,nofollow"></head>').replace('</body>','<script src="../site.js"></script></body>'));
  return part(r,b.length,H,(a,z)=>b.subarray(a,z+1))}
 // 영상처럼 큰 것은 한 토막씩 풀어 바로 튼다
 const g=range(r,f.z),a=g?g[0]:0,z=g?g[1]:f.z-1,c0=a>>20;let s,skip=0;
 if(q)s=(c0?(await q.blob()).slice(c0*EC):q).stream?.()||q.body;
 else if(!c0){q=await fetch(url,{cache:'no-store'});if(!q.ok)throw 0;const[x,y]=q.body.tee();s=x;e.waitUntil(C.put(url,new Response(y,{headers:{'Content-Type':'application/octet-stream','Content-Length':f.e}})).catch(()=>{}))}
 else{q=await fetch(url,{cache:'no-store',headers:{Range:`bytes=${c0*EC}-`}});if(!q.ok)throw 0;s=q.body;if(q.status!=206)skip=c0*EC}
 const b=melt(k,f,s,c0,a,z,skip);H['Content-Length']=String(z-a+1);if(!g)return new Response(b,{headers:H});
 H['Content-Range']=`bytes ${a}-${z}/${f.z}`;return new Response(b,{status:206,headers:H})}
// 앱 파일도 잠겨 있다. 풀어서 파일로 건네준다
async function apk(){const k=await key();if(!k)return home();const q=await fetch(BASE+'a.bin',{cache:'no-cache'});if(!q.ok)throw 0;const b=await whole(k,{n:'a'},new Uint8Array(await q.arrayBuffer()));
 return new Response(b,{headers:{'Content-Type':'application/vnd.android.package-archive','Content-Length':String(b.length),'Content-Disposition':`attachment; filename="gangsi.apk"; filename*=UTF-8''${encodeURIComponent('강시야행록.apk')}`}})}
const range=(r,n)=>{const m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range')||'');if(!m||+m[1]>=n)return null;return[+m[1],m[2]?Math.min(+m[2],n-1):n-1]};
const part=(r,n,H,cut)=>{const g=range(r,n),a=g?g[0]:0,z=g?g[1]:n-1,b=cut(a,z);H['Content-Length']=String(b.length);if(!g)return new Response(b,{headers:H});H['Content-Range']=`bytes ${a}-${z}/${n}`;return new Response(b,{status:206,headers:H})};
const dec=(k,n,i,b)=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12),additionalData:T.encode(n+':'+i)},k,b.subarray(12));
async function whole(k,f,b){const o=[];let n=0;for(let i=0;i*EC<b.length;i++){const p=new Uint8Array(await dec(k,f.n,i,b.subarray(i*EC,(i+1)*EC)));o.push(p);n+=p.length}if(o.length==1)return o[0];const w=new Uint8Array(n);n=0;for(const p of o){w.set(p,n);n+=p.length}return w}
// 잠긴 토막이 다 모일 때마다 풀어서 필요한 만큼만 내보낸다
function melt(k,f,s,c,a,z,skip){const rd=s.getReader();let buf=new Uint8Array(EC),n=0,rest=null,left=f.e-c*EC,end=false;
 return new ReadableStream({async pull(ct){for(;;){const need=Math.min(EC,left);
   while(n<need){let v=rest;rest=null;if(!v){const q=await rd.read();if(q.done)throw new Error('짧음');v=q.value}
    if(skip){const d=Math.min(skip,v.length);skip-=d;v=v.subarray(d);if(!v.length)continue}
    const d=Math.min(need-n,v.length);buf.set(v.subarray(0,d),n);n+=d;if(d<v.length)rest=v.subarray(d)}
   const p=new Uint8Array(await dec(k,f.n,c,buf.subarray(0,need))),o=c*CH;n=0;c++;left-=need;
   const x=p.subarray(Math.max(0,a-o),Math.min(p.length,z-o+1));end=c*CH>z||left<=0;if(x.length)ct.enqueue(x);
   if(end){ct.close();rd.cancel().catch(()=>{});return}if(x.length)return}},cancel(w){return rd.cancel(w)}},{highWaterMark:1})}
