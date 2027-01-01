// حط هنا رابط الـ Worker بتاعك
const URL_='https://delivery-api.alaaaboanas2021.workers.dev';
(()=>{
const gate=el('div'),panel=el('div');gate.id='gate';panel.id='panel';
if(!URL_){say('حسابات المدير والمناديب لسه مش متفعلة: حط رابط الـ Worker في team.js');return}
let me=JSON.parse(localStorage.getItem('me')||sessionStorage.getItem('me')||'null'),pos={},tick;
const quit=()=>{localStorage.removeItem('me');sessionStorage.removeItem('me');location.reload()};
async function api(action,more){const r=await fetch(URL_,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,token:me&&me.token,...more})});
 const j=await r.json();if(r.status===401&&me)quit();if(!r.ok)throw new Error(j.error);return j}
const field=(p,t)=>{const i=el('input');i.placeholder=p;i.type=t||'text';return i};
const out=()=>btn('تسجيل خروج',quit,'wide');

const css=el('style');css.textContent=`#gate{background:linear-gradient(165deg,#0754e8,#0a8fe0 35%,#d6eaff 35.2%)}
#gate .brand{color:#fff;-webkit-text-fill-color:#fff;margin-top:20px;font-size:1.9rem}#gate .sub{color:#fff;text-align:center;margin-bottom:36px}
#gate .card{background:#fff;border-radius:26px;padding:20px;box-shadow:0 16px 40px #05489c44;text-align:center}
#gate .role{display:block;width:100%;border-radius:20px!important;padding:18px!important;margin:12px 0;font-size:1.15rem;white-space:pre-line}`;document.head.append(css);
const ic=p=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2306185c'%3E${p}%3C/svg%3E")`;
css.textContent+=`
body{background:linear-gradient(#0a4fd0,#2f8cf0 180px,#d6eaff 420px,#e8f4ff) fixed}
#gate{background:url(foot.jpg) bottom/100% auto no-repeat,url(head-login.jpg) top/100% auto no-repeat,linear-gradient(#0a62e6,#0a55cf)}
#gate .brand,#gate .sub{text-shadow:0 2px 8px #002a7a}#gate .brand{margin:0 auto;font-size:2.4rem}#gate .sub{font-size:1.15rem;margin:0 auto 14px}#gate>img{width:110px!important;border:3px solid #fff;box-shadow:0 0 26px #7cc4ff}
#gate .card{background:linear-gradient(#fff,#e6f0ff);border:3px solid #9ed0ff;box-shadow:0 0 28px #6bb8ff,0 14px 30px #002a7a66;margin-bottom:60px}
#gate .role{min-height:104px;border-radius:24px!important;text-align:center;font-size:1rem;border:3px solid #fff!important;background:url(i-boss.png) left 6px center/84px no-repeat,linear-gradient(#fff,#e4efff)!important;padding-left:88px!important}
#gate .role.go{background:url(i-driver.png) left 6px center/88px no-repeat,linear-gradient(90deg,#17cf7a,#0a8fe0 45%,#0643c9)!important}
#gate .role::first-line{font-size:1.5rem;font-weight:800}
#gate input[placeholder]{background:${ic("%3Ccircle cx='12' cy='7' r='5'/%3E%3Cpath d='M3 22c0-12 18-12 18 0z'/%3E")} left 20px center/22px no-repeat,linear-gradient(#fff,#e4efff)!important}
#gate input[type=password]{background-image:${ic("%3Crect x='4' y='10' width='16' height='12' rx='2'/%3E%3Cpath d='M7 10V7a5 5 0 0 1 10 0v3h-3V7a2 2 0 0 0-4 0v3z'/%3E")},linear-gradient(#fff,#e4efff)!important}
main{background:url(head-driver.jpg) top/100% auto no-repeat,linear-gradient(#cfe5ff,#e4f1ff)!important;border-radius:0!important;border:0!important;box-shadow:none!important}
main>#logo{border:3px solid #fff;box-shadow:0 0 18px #4aa8ff}main>h1{margin:0;font-size:2.2rem;text-shadow:0 0 10px #fff,0 0 4px #fff}
main>.o,#panel .o{background:linear-gradient(#fff,#e8f2ff);border:3px solid #9ed0ff;box-shadow:0 4px 16px #1673ff55;border-radius:999px}#panel .o{border-radius:24px}
body>nav{background:linear-gradient(#2f8cf0,#0643c9)!important;border-radius:26px 26px 0 0;border-top:3px solid #9ed0ff;padding-top:10px!important}
body>nav button{border-radius:20px!important;font-size:.9rem;padding:8px 2px}
body>nav button.go{background:linear-gradient(#2f9bff,#0643c9)!important}
#gate h2{border:0!important;padding:0!important;text-align:center;font-size:1.5rem}
.go{box-shadow:0 0 0 2px #7cc4ff,0 5px 0 #05358f,0 0 18px #3da5ff99!important}
main .maplibregl-map{border:4px solid #9ed0ff;border-radius:20px;box-shadow:0 0 18px #4aa8ff88}
#gate:has(input){background:url(foot.jpg) bottom/100% auto no-repeat,var(--van,url(head-van.jpg)) top/100% auto no-repeat,linear-gradient(#0a62e6,#0a55cf)}
main{background-image:var(--drv,url(head-driver.jpg)),linear-gradient(#cfe5ff,#e4f1ff)!important}
#panel>h1{background:linear-gradient(90deg,#0643c9,#2f8cf0);color:#fff!important;-webkit-text-fill-color:#fff;border-radius:999px;padding:8px 0;border:3px solid #9ed0ff;font-size:1.6rem}
#panel>div:not(#msg)>div:first-child button,#panel button{min-height:52px}
#panel label.b,main label.b{display:block;border-radius:24px!important;padding:14px!important;cursor:pointer}
input[type=file]{background:none!important;border:0!important;box-shadow:none!important;width:100%;font-size:.85rem}
input[type=file]::file-selector-button{background:linear-gradient(90deg,#00c795,#0754e8);color:#fff;border:0;border-radius:999px;padding:10px 18px;margin-inline-end:10px;font-weight:700}
.o h2,#panel h2{border:0!important;padding:6px 12px!important;text-align:center;color:#fff!important;background:linear-gradient(90deg,#0643c9,#2f8cf0);border-radius:999px;font-size:1.1rem}
details.o,#panel details.o{border-radius:24px!important;padding:8px;margin-top:12px}
#panel p,main .o p{background:#fff;border:1px solid #bcdcff;border-radius:14px;padding:8px 12px;margin:6px 0}
.log{background:#dcecff;border-radius:18px;padding:6px}.log p{border:0!important}.log p.mine{background:linear-gradient(90deg,#0a8fe0,#0643c9)!important;color:#fff}
.tabhead{background:linear-gradient(90deg,#0643c9,#2f8cf0);color:#fff;text-align:center;border-radius:20px;border:3px solid #9ed0ff;padding:10px;margin:10px 0;font-size:1.25rem;font-weight:800;box-shadow:0 0 16px #4aa8ff88}
#panel{background:var(--drv,url(head-driver.jpg)) top/100% auto no-repeat,linear-gradient(#cfe5ff,#e4f1ff)}#panel>h1{margin-top:40px;text-shadow:0 0 10px #fff,0 0 4px #fff}
`;
css.textContent+='[hidden]{display:none!important}';
const show=(...x)=>{const card=el('div','','card');card.append(...x);const l=localStorage.getItem('logo'),pic=el('img');if(l){pic.src=l;pic.style.cssText='display:block;margin:0 auto;width:96px;border-radius:24px'}
 gate.replaceChildren(...(l?[pic]:[]),el('h1',localStorage.getItem('brand')||'خط سير التوصيل','brand'),el('p','إدارة المناديب والأوردرات','sub'),card);document.body.append(gate);
 card.querySelectorAll('input[type=password]').forEach(i=>{const eye=btn('👁 إظهار',()=>{const s=i.type==='password';i.type=s?'text':'password';eye.textContent=s?'🙈 إخفاء':'👁 إظهار'});i.after(eye)})};
const enter=(j,keep)=>{(keep?localStorage:sessionStorage).setItem('me',JSON.stringify(j));location.reload()};
// لوجو الشركة: في التطبيق وأيقونته
function setLogo(url){if(!url)return;localStorage.setItem('logo',url);
 let img=$('logo');if(!img){img=el('img');img.id='logo';img.style.cssText='display:block;margin:0 auto;width:80px;height:80px;border-radius:20px';document.querySelector('main').prepend(img)}img.src=url;
 document.querySelectorAll('link[rel*=icon]').forEach(x=>x.remove());
 const add=(rel,href)=>{const l=el('link');l.rel=rel;l.href=href;document.head.append(l)};add('icon',url);add('apple-touch-icon',url);
}
// اسم الشركة على العربية وصندوق المندوب
function paintArt(name){if(!name)return;for(const[src,v,x,y,w,size]of[['head-van.jpg','--van',106,295,62,40],['head-driver.jpg','--drv',118,109,40,30]]){const im=new Image();im.onload=()=>{
 const c=el('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
 let f=size;do g.font=`800 ${f}px Cairo,sans-serif`;while(g.measureText(name).width>w&&--f>9);g.fillText(name,x,y);
 document.documentElement.style.setProperty(v,`url(${c.toDataURL('image/jpeg',.85)})`)};im.src=src}}
function setBrand(name,c){paintArt(name);if(c){document.querySelectorAll('link[rel=manifest]').forEach(x=>x.remove());const l=el('link');l.rel='manifest';l.href=URL_+'/m?c='+c;document.head.append(l);localStorage.setItem('company',c)}
 if(name){localStorage.setItem('brand',name);document.title=name;const h=document.querySelector('main h1');if(h)h.textContent=name}}
setBrand(localStorage.getItem('brand'),localStorage.getItem('company'));
{const c=Number(new URLSearchParams(location.search).get('c'));if(c)fetch(URL_+'/brand?c='+c).then(r=>r.json()).then(x=>{setBrand(x.name,c);if(x.logo)setLogo(URL_+'/icon?c='+c);const h=document.querySelector('#gate .brand');if(h)h.textContent=x.name}).catch(()=>{})}
async function square(f){const im=await createImageBitmap(f),c=el('canvas');c.width=c.height=192;const k=192/Math.max(im.width,im.height),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,192,192);
 x.drawImage(im,(192-im.width*k)/2,(192-im.height*k)/2,im.width*k,im.height*k);return c.toDataURL('image/png')}
setLogo(localStorage.getItem('logo'));

function login(){show(el('h2','ادخل بصفتك'),btn('🏢 مدير الشركة\nتابع مناديبك وأوردراتهم',()=>sign('manager'),'role'),btn('🛵 مندوب شحن\nأوردراتك وخط سيرك',()=>sign('driver'),'role go'))}

function sign(role,isNew){
 const boss=role==='manager',m=field('اسم المستخدم'),p=field('كلمة السر','password'),p2=field('أكد كلمة السر','password'),e=el('p'),rem=el('input'),remL=el('label','تذكرني');rem.type='checkbox';rem.checked=true;rem.style.cssText='width:auto;min-height:0;margin:0 8px';remL.prepend(rem);
 const inv=field('كود الدعوة (لو معاك)');
 const go=async()=>{if(isNew&&p.value!==p2.value)return e.textContent='كلمتين السر مش زي بعض';
  try{const j=await api(isNew?'register':'login',{name:m.value,pass:p.value,role,invite:inv.value});
   if(j.code)return show(el('h2','كود استرجاع حسابك'),el('h1',j.code),el('p','صوّره أو اكتبه. هتحتاجه لو نسيت كلمة السر.'),btn('حفظته، ادخل',()=>enter(j,rem.checked),'go wide'));enter(j,rem.checked)}catch(x){e.textContent=x.message||'راجع النت'}};
 const forgot=async()=>{if(!m.value.trim())return e.textContent='اكتب اسم المستخدم الأول';
  try{await api('forgot',{name:m.value});e.textContent='لو الاسم صح، الطلب وصل لمديرك. كلمه علشان يديك كلمة سر مؤقتة.'}catch{e.textContent='راجع النت'}};
 show(el('h2',isNew?'حساب مدير جديد':boss?'دخول المدير':'دخول مندوب الشحن'),m,p,...(isNew?[p2,inv]:[]),remL,btn(isNew?'إنشاء الحساب':'دخول',go,'go wide'),
  ...(boss&&!isNew?[btn('نسيت كلمة السر',recover,'wide')]:[]),...(boss?[btn(isNew?'عندي حساب':'إنشاء حساب جديد',()=>sign(role,!isNew),'wide')]:[btn('نسيت كلمة السر',forgot,'wide')]),btn('رجوع',login,'wide'),e)}

function recover(){const m=field('اسم المستخدم'),c=field('كود الاسترجاع'),p=field('كلمة سر جديدة','password'),e=el('p');
 show(el('h2','استرجاع حساب المدير'),m,c,p,btn('غيّر كلمة السر',async()=>{try{await api('recover',{name:m.value,code:c.value,pass:p.value});sign('manager')}catch(x){e.textContent=x.message}},'go wide'),btn('رجوع',login,'wide'),e)}
function newPass(){const p=field('كلمة سر جديدة (8 على الأقل)','password'),p2=field('أكدها','password'),e=el('p');
 show(el('h2','اختار كلمة سر جديدة'),p,p2,btn('احفظ',async()=>{if(p.value!==p2.value)return e.textContent='كلمتين السر مش زي بعض';
  try{await api('changePass',{pass:p.value});enter({...me,temp:0},!!localStorage.getItem('me'))}catch(x){e.textContent=x.message}},'go wide'),out(),e)}

const waNum=p=>{let n=String(p||'').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'');return n[0]==='0'?'2'+n:n};
async function notify(body){if(!window.Notification||Notification.permission!=='granted')return;
 const o={body,icon:localStorage.getItem('logo')||undefined,vibrate:[200,100,200]};
 try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)await r.showNotification('خط سير التوصيل',o);else new Notification('خط سير التوصيل',o)}catch{}}
const bell=()=>{const b=btn('🔔 فعّل إشعارات الرسايل',async()=>{if(!window.Notification)return say('الموبايل ده مش بيدعم الإشعارات');const ok=await Notification.requestPermission()==='granted';if(ok)b.style.display='none';say(ok?'الإشعارات اتفعلت':'الإشعارات مقفولة من إعدادات المتصفح')},'wide');
 if(window.Notification&&Notification.permission==='granted')b.style.display='none';return b};
// الرسالة الصفرا تختفي لوحدها
{const m=$('msg');let t;new MutationObserver(()=>{m.style.display='';clearTimeout(t);t=setTimeout(()=>m.style.display='none',4000)}).observe(m,{childList:true,characterData:true,subtree:true})}

const twice=(label,run,cls)=>{let sure=false;const b=btn(label,async()=>{if(!sure){sure=true;b.textContent='دوس تاني للتأكيد';return}sure=false;b.textContent=label;try{await run()}catch(x){say(x.message||'محتاج نت')}},cls||'wide');return b};

const mapUrl=u=>{try{const x=new URL(u,location.href);if(!/(^|\.)google\.[a-z.]+$/.test(x.hostname)||!(x.hostname.startsWith('maps.')||x.pathname.startsWith('/maps')))return null;
 const to=x.searchParams.get('destination'),q=x.searchParams.get('q')||x.searchParams.get('query')||(x.pathname.match(/-?\d+\.\d+,-?\d+\.\d+/)||[])[0];
 return to?'https://maps.google.com/maps?output=embed&hl=ar&daddr='+encodeURIComponent(to)+'&saddr='+encodeURIComponent(x.searchParams.get('origin')||'My Location'):q?'https://maps.google.com/maps?output=embed&hl=ar&z=17&q='+encodeURIComponent(q):null}catch{return null}};
function showMapInside(src){const box=el('div'),f=el('iframe');box.style.cssText='position:fixed;inset:0;z-index:7000;background:#d6eaff;display:flex;flex-direction:column;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)';
 f.src=src;f.style.cssText='flex:1;border:0';box.append(btn('✖ رجوع للتطبيق',()=>box.remove(),'go wide'),f);document.body.append(box)}
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]'),src=a&&mapUrl(a.href);if(src){e.preventDefault();e.stopPropagation();showMapInside(src)}},true);
{const open0=window.open.bind(window);window.open=(u,...r)=>{const src=u&&mapUrl(u);if(src){showMapInside(src);return null}return open0(u,...r)}}

const overlay=(title,...x)=>{const box=el('div','','o');box.style.cssText='position:fixed;left:10px;right:10px;top:8%;max-height:80%;overflow:auto;z-index:6500;border-radius:24px;padding:14px;box-shadow:0 10px 40px #0008';box.append(el('h2',title),...x,btn('✖ إغلاق',()=>box.remove(),'wide'));document.body.append(box);return box};
async function showHistory(names){let r;try{r=await api('history')}catch{return say('السجل محتاج نت')}
 const who=id=>names[id]?names[id]+' | ':'',none=[el('p','لسه مفيش')];
 overlay('📚 السجل',el('h2','💵 التوريدات'),...(r.pays.length?r.pays.map(x=>el('p',`${who(x.driver_id)}${new Date(x.settled).toLocaleString('ar-EG')} | ${x.total||0} ج (${x.n} أوردر)`)):none),
  el('h2','📅 الأيام'),...(r.days.length?r.days.map(x=>el('p',`${x.d} | ${who(x.driver_id)}اتسلم ${x.ok} | مرتجع ${x.ret} | ${x.total||0} ج`)):[el('p','لسه مفيش')]))}
const daysLeft=d=>Math.ceil((new Date(d)-Date.now())/864e5);
const licText=l=>[['رخصة القيادة',l&&l.me],['رخصة الموتوسيكل',l&&l.bike]].filter(x=>x[1]&&daysLeft(x[1])<=30).map(([n,d])=>daysLeft(d)<0?`⚠️ ${n} منتهية`:`⚠️ ${n} فاضل عليها ${daysLeft(d)} يوم`);

function chat(driver,refresh){
 const box=el('div','','o'),log=el('div','','log'),i=field('اكتب رسالة');let n=-1;
 let shown=[];const hid='cleared:'+driver;const show=all=>{shown=all;const from=me.role==='manager'?0:Number(localStorage.getItem(hid))||0,data=all.filter(x=>x.driver_id===driver&&x.id>from),last=data[data.length-1];
  if(n>=0&&last&&last.id!==n&&last.sender!==me.id){navigator.vibrate&&navigator.vibrate(300);say('رسالة جديدة: '+last.body);notify(last.body);box.onNew&&box.onNew()}
  n=last?last.id:0;log.replaceChildren(...data.map(x=>{const p=el('p',x.body,x.sender===me.id?'mine':'their');if(x.sender===me.id){let sure=false;
   p.onclick=async()=>{if(!sure){sure=true;p.textContent='دوس تاني للمسح 🗑';return}try{await api('delMsg',{driver,id:x.id});refresh()}catch{say('المسح محتاج نت')}}}return p}))};
 box.append(log,i,btn('ابعت',async()=>{const body=i.value.trim();if(!body)return;
  try{await api('send',{driver,body});i.value='';refresh()}catch{say('الرسالة ماتبعتتش')}},'go wide'));
 return{box,show}}

async function thumb(f){const im=await createImageBitmap(f),k=Math.min(1,320/Math.max(im.width,im.height)),c=el('canvas');
 c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.7)}

const total=w=>Math.round(w.reduce((s,x)=>s+(x.paid||0),0)*100)/100;
function wallet(w){const ret=w.filter(x=>x.status==='مرتجع'),ok=w.filter(x=>x.status!=='مرتجع'),box=el('div','','o');
 box.append(el('h2','المطلوب توريده: '+total(w)+' ج'),el('p',`اتسلم ${ok.length}: ${total(ok)} ج`),el('p',`مرتجع ${ret.length}: ${total(ret)} ج شحن`),
  ...w.map(x=>el('p',`${x.status==='مرتجع'?'مرتجع':'اتسلم'} | ${x.name||''} | ${x.paid||0} ج`)));return box}

async function shrinkBig(file){const im=await createImageBitmap(file),k=Math.min(1,1600/Math.max(im.width,im.height)),c=el('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}

function manager(){
 const sum=el('div','','o');sum.style.cssText='border-radius:24px;padding:10px';const report=el('div'),stopped=el('div');let last=[],showMap=()=>{};
 function assign(d){const x=el('details'),f=[['name','اسم العميل'],['phone','موبايله'],['addr','العنوان'],['amount','المبلغ']].map(([k,p])=>[k,field(p)]),sel=el('select');
  sel.append(...S.areas.map(a=>el('option',a)));const pic=el('input');pic.type='file';pic.accept='image/*';pic.onchange=async()=>{const file=pic.files[0];if(!file)return;say('بقرا البوليصة...');
   const img=(await shrinkBig(file)).split(',')[1],q='بوليصة شحن مصرية. رد بـ JSON بس: {"name":"","phone":"","addr":"","amount":""} name اسم المستلم، phone موبايله، addr العنوان كامل، amount المطلوب تحصيله. اللي مش واضح سيبه فاضي.';
   for(const model of ['gemini-3.5-flash','gemini-3.5-flash-lite']){try{const j=await api('read',{model,req:JSON.stringify({contents:[{parts:[{text:q},{inline_data:{mime_type:'image/jpeg',data:img}}]}],generationConfig:{responseMimeType:'application/json'}})});
     const v=JSON.parse(j.candidates[0].content.parts[0].text);for(const[k,i]of f)i.value=v[k]||'';return say('راجع البيانات واختار المنطقة ودوس ابعت')}catch{}}
   say('معرفتش أقرا البوليصة، جرّب تاني أو اكتب بإيدك')};
  x.append(el('summary','📤 ابعتله أوردر'),el('small','📷 صوّر البوليصة والبيانات تتملي'),pic,...f.map(y=>y[1]),sel,btn('ابعت',async()=>{const o={area:sel.value,mark:'',loc:'',support:'',info:'من المدير'};for(const[k,i]of f)o[k]=i.value.trim();
   if(!o.phone||!o.addr)return say('اكتب الموبايل والعنوان');try{await api('assign',{driver:d.id,order:o});f.forEach(y=>y[1].value='');say('الأوردر اتبعت')}catch(e){say(e.message)}},'go wide'));return x}
 const rows=()=>last.flatMap(d=>{const x=JSON.parse(d.data||'{}');return[...(x.orders||[]).map(o=>[d,o,'معاه']),...(x.done||[]).map(o=>[d,o,o.status])]});
 const csv=()=>{const cell=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};
  const text='\ufeff'+[['المندوب','الحالة','السبب','العميل','الموبايل','المنطقة','العنوان','المطلوب','المدفوع','التاريخ'],...rows().map(([d,o,s])=>[d.name,s,o.reason,o.name,o.phone,o.area,o.addr,o.amount,o.paid,o.t?new Date(o.t).toLocaleDateString('en-CA'):''])].map(r=>r.map(cell).join(',')).join('\n');
  const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download='report.csv';document.body.append(a);a.click();a.remove()};
 const daily=()=>{const today=new Date().toDateString();report.replaceChildren(el('h2','تقرير النهارده'),...last.map(d=>{const x=JSON.parse(d.data||'{}'),t=(x.done||[]).filter(o=>new Date(o.t).toDateString()===today),ok=t.filter(o=>o.status!=='مرتجع');
   return el('p',`${d.name}: اتسلم ${ok.length} | مرتجع ${t.length-ok.length} | معاه ${(x.orders||[]).length} | حصّل ${t.reduce((s,o)=>s+(Number(o.paid)||0),0)} ج`)}),btn('⬇️ تصدير Excel (CSV)',csv,'go wide'))};
 const cname=field('اسم الشركة (هيبقى اسم التطبيق)'),share=el('details'),qr=el('div'),url=new URL('install.html?c='+me.id,location.href).href;
 qr.style.cssText='background:#fff;padding:14px;width:fit-content;margin:auto';share.append(el('summary','📲 رابط و QR تحميل تطبيق شركتك'),qr,link('افتح صفحة التحميل',url,'wide'),btn('انسخ الرابط',()=>navigator.clipboard.writeText(url).then(()=>say('اتنسخ'))));
 const lib=el('script');lib.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';lib.onload=()=>new QRCode(qr,{text:url,width:220,height:220});document.head.append(lib);
 const logoBox=el('label','🖼 لوجو الشركة (اختار صورة)','b wide'),lf=el('input');lf.type='file';lf.accept='image/*';logoBox.append(lf);
 lf.onchange=async()=>{if(!lf.files[0])return;try{const logo=await square(lf.files[0]);await api('setLogo',{logo});setLogo(logo);say('اللوجو اتحفظ')}catch{say('اللوجو ماتحفظش')}};
 const area=el('div'),marks={};area.dir='ltr';area.style.cssText='height:55vh;border-radius:20px;border:3px solid #fff';let live,fitted=false;
 const ago=t=>{const m=Math.max(0,Math.round((Date.now()-new Date(t))/60000));return m<2?'دلوقتي':m<60?'من '+m+' دقيقة':m<1440?'من '+Math.round(m/60)+' ساعة':'من '+Math.round(m/1440)+' يوم'};
 const info=el('div'),places={};
 const place=async(d,p)=>{const k=d.lat.toFixed(3)+','+d.lng.toFixed(3);if(!(k in places)){places[k]='';try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ar&zoom=17&lat=${d.lat}&lon=${d.lng}`)).json();places[k]=String(j.display_name||'').split('،').join(',').split(',').slice(0,4).join('، ')}catch{delete places[k]}}p.textContent='📍 '+(places[k]||'اسم المكان مش متاح')};
 const details=drivers=>info.replaceChildren(...drivers.filter(d=>d.lat).map(d=>{const c=el('div','','o'),p=el('p','📍 بنجيب اسم المكان…');c.style.cssText='border-radius:20px;padding:10px;margin-top:10px';
  c.append(el('h2','🛵 '+d.name),p,el('p','آخر تحديث: '+ago(d.seen)+((Date.now()-new Date(d.seen))>6e5?' — ⚠️ المندوب مش فاتح التطبيق':'')),link('افتح في جوجل ماب',`https://maps.google.com/?q=${d.lat},${d.lng}`,'go wide'));place(d,p);return c}));
 const track=drivers=>{if(!live)return;const box=new maplibregl.LngLatBounds();
  for(const d of drivers){if(!d.lat)continue;const at=[d.lng,d.lat];box.extend(at);
   if(!marks[d.id])marks[d.id]=new maplibregl.Marker({element:el('div','','pin'),anchor:'bottom'}).setLngLat(at).addTo(live);
   marks[d.id].setLngLat(at).getElement().textContent='🛵 '+d.name+' ('+ago(d.seen)+')'}
  if(!fitted&&!box.isEmpty()){live.fitBounds(box,{padding:60,maxZoom:15});fitted=true}};
 const pics={},mine=field('رقم واتساب التواصل بتاعك','tel');let full=true;
 function form(d){const x=el('details'),n=field('اسم مندوب الشحن'),pw=field('كلمة سر (8 على الأقل)'),ph=field('رقم تليفونه','tel'),no=field('ملاحظات (العربية، العنوان...)'),f=field('','file');
  f.accept='image/*';let photo;f.onchange=async()=>{if(f.files[0])photo=await thumb(f.files[0])};
  x.append(el('summary',d?'تعديل البيانات':'ضيف مندوب شحن'),...(d?[]:[n,pw]),ph,no,el('small','صورة مندوب الشحن (اختياري)'),f,btn('احفظ',async()=>{
   try{await api(d?'editDriver':'addDriver',{driver:d&&d.id,name:n.value,pass:pw.value,phone:ph.value,note:no.value,photo});
    say('اتحفظ');if(!d){n.value=pw.value=ph.value=no.value=f.value='';photo=undefined}full=true;load()}catch(e){say(e.message)}},'go wide'));
  if(d){ph.value=d.phone||'';no.value=d.note||''}return x}
 const list=el('div'),chats={};
 const row=(o,s)=>el('p',[s,o.reason,o.name,o.phone,o.area,o.addr,o.support?'خدمة العملاء: '+o.support:'',(o.paid||o.amount||'0')+' ج'].filter(Boolean).join(' | '));
 const load=async()=>{let r;try{r=await api('admin',{full});full=false}catch{return say('مش قادر أحدث البيانات، راجع النت')}
  if(r.phone&&!mine.value&&document.activeElement!==mine)mine.value=r.phone;
  setLogo(r.logo);setBrand(r.company,me.id);track(r.drivers);
  if(r.company&&!cname.value&&document.activeElement!==cname)cname.value=r.company;
  last=r.drivers;daily();{const today=new Date().toDateString(),all=last.map(d=>JSON.parse(d.data||'{}')),done=all.flatMap(x=>x.done||[]).filter(o=>new Date(o.t).toDateString()===today),back=done.filter(o=>o.status==='مرتجع').length;
   sum.replaceChildren(el('h2','ملخص النهارده'),el('p',`✅ اتسلم ${done.length-back}  |  ↩️ مرتجع ${back}  |  📦 لسه ${all.reduce((n,x)=>n+(x.orders||[]).length,0)}`),el('p',`💰 فلوس مع المناديب: ${Math.round(r.wallet.reduce((n,x)=>n+(x.paid||0),0))} ج`))}details(r.drivers);stopped.replaceChildren(...(r.off||[]).map(x=>btn('▶️ رجّع '+x.name,async()=>{await api('offDriver',{driver:x.id,on:true});load()},'wide')));
  for(const d of r.drivers){
   if(d.photo)pics[d.id]=d.photo;
   let c=chats[d.id];
   if(!c){const card=el('details','','o'),head=el('summary'),body=el('div'),ch=chat(d.id,load);
    const tp=field('كلمة سر مؤقتة (8 على الأقل)'),rs=el('details');
    rs.append(el('summary','تغيير كلمة السر'),tp,btn('غيّرها',async()=>{try{await api('resetPass',{driver:d.id,pass:tp.value});say('اتغيرت. ابعت الكلمة المؤقتة لمندوب الشحن.');tp.value='';load()}catch(x){say(x.message)}},'go wide'));
    const pf=el('details'),pl=el('div');pf.append(el('summary','📷 صور إثبات التسليم'),pl);
    pf.addEventListener('toggle',async()=>{if(!pf.open)return;try{const r=await api('proofs',{driver:d.id});pl.replaceChildren(...(r.proofs.length?r.proofs.flatMap(x=>{const i=el('img');i.src=x.img;i.style.cssText='width:100%;border-radius:14px';return[el('p',(x.name||'')+' — '+new Date(x.at).toLocaleString('ar-EG')),i]}):[el('p','مفيش صور لسه')]))}catch{say('محتاج نت')}});
    card.append(head,body,pf,assign(d),form(d),rs,twice('⛔ إيقاف المندوب',async()=>{await api('offDriver',{driver:d.id});card.remove();delete chats[d.id];load()}),ch.box,twice('🗑 امسح المحادثة',async()=>{await api('delMsg',{driver:d.id});load()}),
     twice('♻️ تصفير المحفظة من غير توريد',async()=>{await api('resetWallet',{driver:d.id});load()}));list.append(card);c=chats[d.id]={head,body,ch}}
   const data=JSON.parse(d.data||'{}'),orders=data.orders||[],done=data.done||[],back=done.filter(o=>o.status==='مرتجع');
   c.head.textContent=(d.reset?'🔑 طالب كلمة سر جديدة — ':'')+`${d.name}: معاه ${orders.length}، سلّم ${done.length-back.length}، مرتجع ${back.length}`;
   const mine_=r.wallet.filter(x=>x.driver_id===d.id);c.head.textContent+=`، عليه ${total(mine_)} ج`;
   const sent=mine_.filter(x=>x.asked),due=sent.length?sent:mine_;if(sent.length)c.head.textContent='💰 مستني تأكيدك — '+c.head.textContent;
   let sure=false;const got=btn(`${sent.length?'تأكيد استلام':'استلمت'} ${total(due)} ج`,async()=>{if(!sure){sure=true;got.textContent='دوس تاني للتأكيد';return}
    try{await api('settle',{driver:d.id,upto:due[due.length-1].id});say('اتسجل التوريد');load()}catch(x){say(x.message)}},'go wide');
   const where=el('div');
   if(d.lat)where.append(btn('اعرض مكانه على الخريطة',()=>{if(!live)return location.href=`https://maps.google.com/?q=${d.lat},${d.lng}`;showMap();live.resize();live.jumpTo({center:[d.lng,d.lat],zoom:16})},'go wide'),
    link('افتح في جوجل ماب',`https://maps.google.com/?q=${d.lat},${d.lng}`,'wide'));else where.append(el('p','لسه مابعتش مكانه'));
   const img=el('img');img.src=pics[d.id]||'';img.hidden=!pics[d.id];img.style.cssText='width:96px;height:96px;object-fit:cover;border-radius:50%';
   c.body.replaceChildren(wallet(mine_),...(mine_.length?[got]:[]),img,el('p',[d.phone,d.note].filter(Boolean).join(' | ')),...(d.phone?[link('اتصل بمندوب الشحن','tel:'+d.phone,'wide')]:[]),where,el('small',d.seen?'آخر تحديث للمكان: '+new Date(d.seen).toLocaleString('ar-EG'):''),
    ...licText(data.lic).map(x=>el('p',x)),...(data.later||[]).map(o=>row(o,'مؤجل')),...orders.flatMap(o=>{const drop=()=>api('assign',{driver:d.id,order:{cmd:'cancel',phone:o.phone,addr:o.addr}});
     return[row(o,'معاه'),twice('❌ إلغاء الأوردر',async()=>{await drop();say('الإلغاء اتبعت للمندوب')}),btn('🔁 حوّله لمندوب تاني',()=>{const box=overlay('حوّله لمين؟',...last.filter(x=>x.id!==d.id).map(x=>btn(x.name,async()=>{box.remove();try{await api('assign',{driver:x.id,order:o});await drop();say('اتحوّل')}catch(e){say('التحويل ماكملش، راجع النت')}},'wide')))},'wide')]}),...done.map(o=>row(o,o.status)));
   c.ch.show(r.messages)}};
 panel.append(el('h1','متابعة المناديب'),mine,btn('احفظ رقمي',async()=>{try{await api('setPhone',{phone:mine.value});say('اتحفظ، هيظهر عند مناديبك')}catch(e){say(e.message)}},'go wide'),bell(),form(),cname,btn('احفظ اسم الشركة',async()=>{try{await api('setName',{name:cname.value});setBrand(cname.value.trim(),me.id);say('اتحفظ')}catch{say('الاسم ماتحفظش')}},'go wide'),logoBox,share,area,list,out());document.body.append(panel);
 if(window.maplibregl)try{live=new maplibregl.Map({container:area,style:'https://tiles.openfreemap.org/styles/liberty',center:[30.12,31.15],zoom:11});live.addControl(new maplibregl.NavigationControl(),'top-left')}catch{area.hidden=true}else area.hidden=true;panel.prepend($('msg'));
 const tabs=el('div'),panes=[];tabs.style.cssText='display:flex;gap:4px;position:sticky;top:0;z-index:5';
 const open_=i=>{panes.forEach((p,j)=>{p[0].hidden=i!==j;p[1].className=i===j?'go':''});live&&live.resize()};
 const h=panel.querySelector('h1'),rest=[...panel.children].filter(x=>x!==h&&x.id!=='msg');
 const code=btn('🔑 كود لاسترجاع كلمة السر لو نسيتها',async()=>{try{code.textContent='الكود: '+(await api('newCode')).code+' (احفظه)'}catch{say('محتاج نت')}},'wide');
 for(const name of ['🛵 المناديب','🗺 الخريطة','📊 التقرير','⚙️ الإعدادات']){const i=panes.length,b=btn(name,()=>open_(i));b.style.flex=1;tabs.append(b);panes.push([el('div'),b])}
 for(const x of rest){const i=x===area?1:x===list||x.textContent.startsWith('ضيف مندوب')?0:3;panes[i][0].append(x)}
 panes[1][0].append(info);panes[0][0].prepend(sum);panes[0][0].append(stopped);panes[2][0].append(btn('📚 سجل الأيام والتوريدات',()=>showHistory(Object.fromEntries(last.map(d=>[d.id,d.name]))),'wide'),report);panes[3][0].append(code);
 panel.append(tabs,...panes.map(p=>p[0]));
 // بعد الحفظ الخانة تستخبى ويفضل زرار تعديل
 var folds=[[mine,'📞 رقمك'],[cname,'🏢 الشركة']].map(([i,label])=>{const save=i.nextElementSibling,edit=btn('',()=>{edit.hidden=true;i.hidden=save.hidden=false},'wide');edit.hidden=true;save.after(edit);
  const fold=()=>{if(!i.value.trim())return;edit.textContent=`${label}: ${i.value} ✏️ تعديل`;edit.hidden=false;i.hidden=save.hidden=true};
  save.addEventListener('click',()=>setTimeout(fold,1500));return fold});let folded=false;
 const first=new MutationObserver(()=>{if(!folded&&(mine.value||cname.value)){folded=true;folds.forEach(f=>f());first.disconnect()}});first.observe(list,{childList:true,subtree:true});setTimeout(()=>folds.forEach(f=>f()),4000);open_(0);showMap=()=>{open_(1);panel.scrollTop=0};
 load();setInterval(load,15000)}

// لو الصوت راجع خام من غير رأس WAV نضيفه
const wav=a=>{if(a.startsWith('UklGR'))return 'data:audio/wav;base64,'+a;const p=atob(a),n=p.length,h=new DataView(new ArrayBuffer(44)),t=(o,s)=>[...s].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');h.setUint32(4,36+n,true);t(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,24000,true);h.setUint32(28,48000,true);h.setUint16(32,2,true);h.setUint16(34,16,true);t(36,'data');h.setUint32(40,n,true);
 return 'data:audio/wav;base64,'+btoa(String.fromCharCode(...new Uint8Array(h.buffer))+p)};
async function loadVoice(){if(S.tts===1)return;
 try{const all={};for(let i=0;i<CLIPS.length;i++)all[CLIPS[i][0]]=wav((await api('voice',{i})).audio);S.voice=all;S.tts=1;save();say('صوت التوجيه الجديد جاهز')}catch{setTimeout(loadVoice,70000)}}

// تنبيه لو السرعة عدّت 60 كم في الساعة
let warned=0;function speedCheck(v){const k=Math.round((v||0)*3.6);if(k<=60||Date.now()-warned<30000)return;warned=Date.now();
 say(`⚠️ سرعتك ${k} كم/س، هدّي السرعة`);navigator.vibrate&&navigator.vibrate([300,150,300]);
 try{const u=new SpeechSynthesisUtterance('هدّي السرعة');u.lang='ar-EG';speechSynthesis.speak(u)}catch{}}

function driver(){
 loadVoice();
 // الشاشة تفضل منورة علشان المكان يفضل يتبعت
 const awake=()=>{if(!document.hidden&&navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})};awake();document.addEventListener('visibilitychange',awake);
 // مفتاح القراية محفوظ في Cloudflare، مندوب الشحن مش محتاج يكتب حاجة
 $('keyBox').hidden=true;
 const failed=()=>{form.hidden=false};
 window.readApi=(u,o)=>fetch(URL_,{method:'POST',signal:o.signal,headers:{'content-type':'application/json'},
  body:JSON.stringify({action:'read',token:me.token,model:u.split('/models/')[1].split(':')[0],req:o.body})}).then(r=>{if(!r.ok)failed();return r},e=>{failed();throw e});
 let full=true;const contact=el('a','تواصل مع المدير','b go wide');contact.target='_blank';contact.hidden=true;
 const apply=p=>{S.rider=p.name;S.riderPhone=p.phone||'';if(p.photo)S.riderImg=p.photo;if(p.boss)S.boss=p.boss;old();
  $('rider').value=S.rider;$('riderPhone').value=S.riderPhone;if(S.riderImg){$('riderImg').src=S.riderImg;$('riderImg').style.display='block'}
  if(p.boss){let n=p.boss.replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'');if(n[0]==='0')n='2'+n;contact.href='https://wa.me/'+n;contact.hidden=false;$('boss').closest('details').hidden=true}};
 const purse=el('div'),inside=el('div'),pay=el('div');purse.append(inside,pay);
 // رقم ثابت لكل أوردر خلص علشان فلوسه تتحسب مرة واحدة
 (S.done||[]).forEach((o,i)=>o.t||(o.t=Date.now()-i));
 const end=finish;window.finish=(o,status,paid)=>{o.t=Date.now();end(o,status,paid)};
 // رسايل جاهزة للعميل على واتساب (مندوب الشحن بيدوس إرسال)
 const toCustomer=(o,text,label)=>{const a=el('a',label,'b go wide');a.href='https://wa.me/'+waNum(o.phone)+'?text='+encodeURIComponent(text);a.target='_blank';return a};
 const company=()=>localStorage.getItem('brand')||'شركة الشحن';
 const sign=()=>`\n\n${S.rider||''} - مندوب الشحن\n${company()}${S.riderPhone?'\n📞 '+S.riderPhone:''}`;
 // رسالة التحرك: من مكانك الفعلي دلوقتي، ووقت الطريق الحقيقي
 const onWay=async o=>{let here=null,from='',eta='';
  try{const g=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,maximumAge:10000,timeout:12000}));here=[g.coords.latitude,g.coords.longitude]}catch{if(pos.lat&&Date.now()-new Date(pos.seen)<120000)here=[pos.lat,pos.lng]}
  const to=coords(o.loc),get=async u=>(await fetch(u,{signal:AbortSignal.timeout(8000)})).json();
  if(here){from=`\n📍 مكاني دلوقتي: https://maps.google.com/?q=${here[0].toFixed(6)},${here[1].toFixed(6)}`;
   try{const j=await get(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ar&zoom=17&lat=${here[0]}&lon=${here[1]}`),n=String(j.display_name||'').split('،').join(',').split(',').slice(0,3).join('، ');if(n)from=`\n📍 اتحركت من: ${n}`+from}catch{}
   if(to)try{const j=await get(`https://router.project-osrm.org/route/v1/driving/${here[1]},${here[0]};${to[1]},${to[0]}?overview=false`);eta=`\n⏱️ الوصول خلال حوالي ${Math.max(5,Math.round(j.routes[0].duration*1.2/300)*5)} دقيقة`}catch{}}
  return `أهلاً ${o.name||'بحضرتك'} 👋\nمعاك مندوب الشحن من ${company()}، أنا في الطريق لتسليم طلبك.${from}${eta}${o.amount?'\n💰 المطلوب عند الاستلام: '+o.amount+' ج':''}\nياريت تليفونك يبقى متاح.`+sign()};
 const noAnswer=o=>`أهلاً ${o.name||'بحضرتك'} 👋\nمعاك مندوب الشحن من ${company()}.\nحاولت أتصل بحضرتك علشان أسلمك طلبك ومقدرتش أوصلك.${o.addr?'\n🏠 العنوان المسجل: '+o.addr:''}${o.amount?'\n💰 المطلوب عند الاستلام: '+o.amount+' ج':''}\n\nمن فضلك كلمني أو رد على الرسالة دي، وحدد الميعاد المناسب، وابعت لوكيشنك علشان أوصلك بسهولة.\nشكراً لحضرتك 🙏`+sign();
 const oldHelp=help;window.help=o=>{const w=el('div');const c=coords(o.loc),dest=encodeURIComponent(c?c.join():[o.addr,o.area,'مصر'].filter(Boolean).join('، ')),go=el('a','🧭 وجّهني بجوجل مابس','b wide');
  go.href=/Android/i.test(navigator.userAgent)?`google.navigation:q=${dest}&mode=l`:`https://www.google.com/maps/dir/?api=1&destination=${dest}`;if(go.href.startsWith('http'))go.target='_blank';
  w.append(btn('🔍 دوّر على العنوان في جوجل',()=>showMapInside(`https://maps.google.com/maps?output=embed&hl=ar&z=16&q=${dest}`),'go wide'),go);w.append(btn('⏰ أجّل الأوردر',()=>{S.later=[...(S.later||[]),o];S.orders=S.orders.filter(x=>x!==o);save();render();drawLater()},'wide'));const n=sorted(S.orders).indexOf(o)+1;if(n)w.append(el('p',`🔢 ترتيبه في الرحلة: ${n}`+(coords(o.loc)&&!o.approx?' — ✅ مكان محدد':' — ⚠️ مكانه تقريبي، هات لوكيشن من العميل')));w.append(toCustomer(o,noAnswer(o),'📵 مردش؟ ابعتله رسالة'));const h=oldHelp(o);if(h)w.append(h);return w};
 const oldNav=nav;window.nav=o=>{oldNav(o);$('tell')&&$('tell').remove();const b=el('div');b.id='tell';b.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:4000';
  const a=toCustomer(o,'','⏳ بنحدد مكانك…');a.style.pointerEvents='none';
  onWay(o).then(t=>{a.href='https://wa.me/'+waNum(o.phone)+'?text='+encodeURIComponent(t);a.textContent='🛵 بلّغ العميل إنك في الطريق';a.style.pointerEvents=''});a.addEventListener('click',()=>setTimeout(()=>b.remove(),300));b.append(a,btn('إغلاق',()=>b.remove(),'wide'));document.body.append(b)};
 render();
 const KEY_='cache:'+me.id;let cache=JSON.parse(localStorage.getItem(KEY_)||'{"wallet":[],"sent":[],"messages":[]}');
 const stats=el('div','','o');stats.style.cssText='text-align:center;border-radius:20px;padding:6px';
 const paint=()=>{const done=S.done||[],sent=new Set(cache.sent),w=[...cache.wallet,...done.filter(o=>!sent.has(o.t)).map(o=>({name:o.name,status:o.status,paid:Number(digits(String(o.paid||'0')))||0,local:1}))];
  const today=new Date().toDateString();
  stats.textContent=`${navigator.onLine?'🟢 متصل':'🔴 من غير نت'}  |  📦 متبقي ${S.orders.length}  |  ✅ النهارده ${done.filter(o=>o.status!=='مرتجع'&&new Date(o.t).toDateString()===today).length}  |  💰 ${total(w)} ج`;
  inside.replaceChildren(w.length?wallet(w):el('p','💰 محفظتك فاضية'));
  const waiting=w.length&&w.every(x=>x.asked);
  pay.replaceChildren(...(waiting?[el('p','⏳ مستني المدير يأكد الاستلام')]:w.length?[twice(`أنا وردت ${total(w)} ج`,async()=>{if(!await push())throw new Error('محتاج نت');await api('handover');await push()},'go wide')]:[]),
   ...(cache.last&&localStorage.getItem('seen:'+me.id)!==String(cache.last.settled)?[el('p',`✅ آخر توريد اتأكد: ${cache.last.total} ج`),btn('✖ امسح الإشعار ده',()=>{localStorage.setItem('seen:'+me.id,cache.last.settled);paint()},'wide')]:[]),
   ...(done.length?[twice('🗑 امسح الأوردرات المتسلمة',async()=>{if(!await push())throw new Error('اتصل بالنت الأول علشان الفلوس تتسجل');S.done=[];save();render();renderDone();paint()})]:[]))};
 let got=[],ready=!!(S.orders.length||(S.done||[]).length);
 const push=async()=>{if(!ready){try{const x=(await api('restore')).data;if(x&&!S.orders.length&&!(S.done||[]).length){const o=JSON.parse(x);S.orders=o.orders||[];S.done=o.done||[];S.later=o.later||[];S.lic=o.lic;old();render();renderDone()}ready=true}catch{paint();return false}}
  const done=(S.done||[]).map(({img,...o})=>({...o,paid:digits(String(o.paid||'0'))}));
  try{const r=await api('sync',{data:{orders:S.orders.map(({img,...o})=>o),done,later:(S.later||[]).map(({img,...o})=>o),lic:S.lic},full,got,...pos});
  S.got=S.got||[];let added=0;for(const x of r.inbox||[]){if(!S.got.includes(x.id)){const n=JSON.parse(x.data);if(n.cmd==='cancel'){S.orders=S.orders.filter(o=>!(o.phone===n.phone&&o.addr===n.addr));say('المدير لغى أوردر');notify('المدير لغى أوردر')}else S.orders.push(n);S.got.push(x.id);added++}}got=(r.inbox||[]).map(x=>x.id);
  if(added){S.got=S.got.slice(-50);old();render();say('المدير بعتلك أوردر جديد');notify('أوردر جديد من المدير')}
  cache={wallet:r.wallet,last:r.last,messages:r.messages,sent:done.map(o=>o.t)};localStorage.setItem(KEY_,JSON.stringify(cache));full=false;setLogo(r.profile.logo);setBrand(r.company,r.boss_id);apply(r.profile);paint();c.show(r.messages);return true}catch{paint();return false}};
 addEventListener('online',push);addEventListener('offline',paint);
 const fin=window.finish;window.finish=(o,status,paid)=>{if(status!=='مرتجع')return fin(o,status,paid);const box=el('div','','o');box.style.cssText='position:fixed;left:12px;right:12px;top:20%;z-index:6000;border-radius:24px;padding:14px;box-shadow:0 10px 40px #0008';
  box.append(el('h2','سبب المرتجع'),...['العميل رفض','مش بيرد','العنوان غلط','أجّل الاستلام','المنتج مش مطابق'].map(x=>btn(x,()=>{box.remove();o.reason=x;fin(o,status,paid);paint()},'wide')),btn('إلغاء',()=>box.remove()));document.body.append(box)};
 const PQ='proofs:'+me.id,queue=()=>JSON.parse(localStorage.getItem(PQ)||'[]');
 let sending=false;const flush=async()=>{if(sending)return;sending=true;try{let x;while((x=queue()[0])){await api('proof',x);localStorage.setItem(PQ,JSON.stringify(queue().filter(y=>y.t!==x.t)))}}catch{}sending=false};
 addEventListener('online',flush);setInterval(flush,60000);flush();
 const shrink=async f=>{const im=await createImageBitmap(f),k=Math.min(1,640/Math.max(im.width,im.height)),cv=el('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',.6)};
 const done_=window.finish;window.finish=(o,status,paid)=>{done_(o,status,paid);if(status==='مرتجع')return;
  const box=el('div','','o');box.style.cssText='position:fixed;left:12px;right:12px;top:25%;z-index:6000;border-radius:24px;padding:14px;box-shadow:0 10px 40px #0008';
  const f=el('input');f.type='file';f.accept='image/*';f.capture='environment';const l=el('label','📷 صوّر إثبات التسليم','b go wide');f.hidden=true;l.append(f);
  f.onchange=async()=>{if(!f.files[0])return;try{localStorage.setItem(PQ,JSON.stringify([...queue(),{t:o.t,name:o.name,img:await shrink(f.files[0])}].slice(-15)));box.remove();say('الصورة اتحفظت');flush()}catch{say('الصورة ماتحفظتش، جرّب تاني')}};
  box.append(el('p','تم التسليم ✅'),l,btn('تخطي',()=>box.remove(),'wide'));document.body.append(box)};
 const c=chat(me.id,push),d=el('details'),main=document.querySelector('main');
 const old=save;window.save=()=>{old();clearTimeout(tick);tick=setTimeout(push,3000)};
 navigator.geolocation.watchPosition(g=>{pos={lat:g.coords.latitude,lng:g.coords.longitude,seen:new Date().toISOString()};setPos([pos.lat,pos.lng]);speedCheck(g.coords.speed)},
  ()=>say('شغّل اللوكيشن علشان المدير يشوف مكانك'),{enableHighAccuracy:true});
 c.box.append(twice('🗑 امسح المحادثة',async()=>{const last=Math.max(0,...(cache.messages||[]).map(x=>x.id));localStorage.setItem('cleared:'+me.id,last);c.show(cache.messages||[])}));
 d.append(el('summary','رسايل المدير'),c.box);main.append(contact,d,out());
 const panes={},bar=el('nav');bar.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;gap:4px;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));background:#d6eaff';
 const tab=k=>{for(const x in panes){panes[x][0].hidden=x!==k;panes[x][1].className=x===k?'go':''}scrollTo(0,0);dispatchEvent(new Event('resize'))};
 for(const[k,name]of[['new','➕ جديد'],['list','📦 أوردراتي'],['money','💰 محفظتي'],['more','💬 المدير']]){const b=btn(name,()=>tab(k));b.style.flex=1;bar.append(b);panes[k]=[el('div'),b]}
 // كل حاجة تصوير وتسجيل الأوردر في قسم "جديد" بس
 const startBtn=$('start');
 const form=el('div');form.hidden=true;const nd=$('phone').closest('details');nd.open=true;nd.querySelector('summary').style.display='none';
 $('phone').before(form);while(form.nextSibling){const n=form.nextSibling;form.append(n);if(n.id==='add'||(n.querySelector&&n.querySelector('#add')))break}
 for(const x of [...main.children]){if(['H1','SMALL'].includes(x.tagName)||x.id==='msg'||x.id==='logo')continue;
  const has=q=>x.matches(q)||x.querySelector(q);let k='list';
  if(x===nd)k='new';else if(x.id==='done')k='money';else if(x===contact||x===d||x.textContent.includes('تسجيل خروج')||x.textContent.startsWith('ابعت تقريري'))k='more';
  else if(has('#voices')||has('#areas')||has('#rider')||has('#keyBox')||has('#boss'))x.style.display='none';
  panes[k][0].append(x)}
 panes.more[0].prepend(bell());d.open=true;const tb=panes.more[1];c.box.onNew=()=>{if(panes.more[0].hidden)tb.textContent='🔴 رسالة جديدة'};tb.addEventListener('click',()=>tb.textContent='💬 المدير');
 const h=document.querySelector('main h1');h&&h.after(stats);c.show(cache.messages);paint();if(h)h.after($('msg'));
 panes.new[0].prepend(el('p','📷 صوّر البوليصة، والبيانات هتتكتب لوحدها علشان تراجعها وتأكد.'));panes.money[0].prepend(purse);
 startBtn.textContent='🚀 ابدأ الرحلة';panes.list[0].prepend(startBtn);
 for(const[k,t]of[['new','📷 أوردر جديد'],['money','💰 محفظتي'],['more','💬 التواصل مع المدير']])panes[k][0].prepend(el('div',t,'tabhead'));
 main.append(...Object.values(panes).map(p=>p[0]));main.style.paddingBottom='90px';document.body.append(bar);
 $('add').textContent='تأكيد وحفظ الأوردر';
 $('add').addEventListener('click',()=>{if(!$('name').value&&!$('phone').value){form.hidden=true;$('add').textContent='تأكيد وحفظ الأوردر';tab('list')}});
 const warn=el('div','','o');warn.hidden=true;form.prepend(warn);
 // فحص الأرقام قبل التأكيد
 const check=()=>{const v=k=>digits($(k).value).replace(/[^\d+]/g,'').replace(/^\+?20(?=1\d{9}$)/,'0'),p=v('phone'),sup=v('support'),bad=[];
  const mark=(k,m)=>{$(k).style.outline=m?'3px solid #e5484d':'';if(m)bad.push(m)};
  mark('phone',/^01[0125]\d{8}$/.test(p)?'':'رقم العميل مش 11 رقم صح، قارنه بالبوليصة');
  mark('support',!sup?'رقم خدمة العملاء ما اتقراش':sup===p?'رقم خدمة العملاء هو نفسه رقم العميل':sup.length<5?'رقم خدمة العملاء ناقص':'');
  mark('addr',$('addr').value.trim()?'':'العنوان فاضي');
  if(S.orders.some(o=>o!==editing&&digits(o.phone)===p&&p))bad.push('فيه أوردر تاني بنفس رقم العميل، اتأكد إنه مش متكرر');
  warn.hidden=!bad.length;warn.replaceChildren(...bad.map(x=>el('p','⚠️ '+x)))};
 form.addEventListener('input',check);$('add').addEventListener('click',()=>{if(!$('phone').value){warn.hidden=true;for(const k of ['phone','support','addr'])$(k).style.outline=''}});
 window.onRead=()=>{form.hidden=false;check();say('راجع البيانات، عدّل لو محتاج، ودوس تأكيد.');form.scrollIntoView()};
 const later=el('div');panes.list[0].append(later);
 function drawLater(){later.replaceChildren(...((S.later||[]).length?[el('h2','⏰ المؤجلين'),...S.later.map(o=>btn(`رجّع: ${o.name||o.phone} — ${o.area||''}`,()=>{S.later=S.later.filter(x=>x!==o);S.orders.push(o);save();render();drawLater()},'wide'))]:[]))}drawLater();
 const sos=twice('🆘 طوارئ: ابعت مكاني للمدير',async()=>{await api('send',{body:'🆘 طوارئ! محتاج مساعدة.'+(pos.lat?' مكاني: https://maps.google.com/?q='+pos.lat+','+pos.lng:' (المكان مش متاح)')});say('الاستغاثة اتبعتت. اتصل بالمدير كمان.');push()},'go wide');
 const jar=()=>{const l=S.lic=S.lic||{saved:0,goal:0},num=(p,v)=>{const i=field(p,'number');i.value=v||'';return i},date=v=>{const i=field('','date');i.value=v||'';return i};
  const goal=num('تمن الرخصة',l.goal),add=num('حوّشت كام دلوقتي؟'),a=date(l.me),b=date(l.bike);
  const box=overlay('🪪 حصالة ورخص',el('p',`حوّشت ${l.saved} ج`+(l.goal?` | فاضل ${Math.max(0,l.goal-l.saved)} ج`:'')),goal,add,el('p','انتهاء رخصة القيادة'),a,el('p','انتهاء رخصة الموتوسيكل'),b,
   btn('احفظ',()=>{l.goal=+goal.value||0;l.saved=Math.max(0,l.saved+(+add.value||0));l.me=a.value;l.bike=b.value;save();box.remove();say('اتحفظ')},'go wide'))};
 const passBox=()=>{const o=field('كلمة السر الحالية','password'),n=field('الجديدة (8 على الأقل)','password'),n2=field('أكد الجديدة','password'),e=el('p');
  const box=overlay('🔐 تغيير كلمة السر',o,n,n2,btn('👁 إظهار / إخفاء',()=>{for(const i of [o,n,n2])i.type=i.type==='password'?'text':'password'},'wide'),btn('احفظ',async()=>{
   if(n.value!==n2.value)return e.textContent='كلمتين السر مش زي بعض';
   try{await api('changePass',{old:o.value,pass:n.value});box.remove();say('كلمة السر اتغيرت ✅')}catch(x){e.textContent=x.message||'محتاج نت'}},'go wide'),e)};
 panes.money[0].append(btn('📚 سجل أيامي وتوريداتي',()=>showHistory({}),'wide'),btn('🪪 حصالة الرخصة ومواعيدها',jar,'wide'));panes.more[0].prepend(sos);panes.more[0].append(btn('🔐 غيّر كلمة السر',passBox,'wide'));
 licText(S.lic).forEach(x=>panes.list[0].prepend(el('p',x)));
 // اللوكيشن أوتوماتيك: من تسليمات الشركة السابقة، ولو مفيش نبحث بالعنوان (تقريبي)
 const norm=t=>String(t||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
 const keysOf=o=>[digits(o.phone||'').replace(/\D/g,''),norm(o.addr).length>8?'a:'+norm(o.area)+'|'+norm(o.addr):''];
 let finding=false;const locate=async()=>{if(finding||!navigator.onLine)return;finding=true;
  for(const o of S.orders.filter(o=>!o.loc&&!o.tried)){try{let p=await api('where',{keys:keysOf(o)});
     if(p.lat){o.loc=p.lat+','+p.lng;o.approx=false;say('📍 مكان '+(o.name||'العميل')+' معروف من تسليم قبل كده')}
     else{const c=areaPoint(o.area),j=await(await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=eg&q='+encodeURIComponent(o.addr+', '+o.area))).json(),x=j[0];
      if(x&&c&&Math.hypot(x.lat-c[0],x.lon-c[1])<.12&&!['boundary','place'].includes(x.category)){o.loc=(+x.lat).toFixed(6)+','+(+x.lon).toFixed(6);o.approx=true}
      await new Promise(r=>setTimeout(r,1100))}
     o.tried=true}catch{break}}
  finding=false;save();render()};
 $('add').addEventListener('click',()=>setTimeout(locate,300));addEventListener('online',locate);setTimeout(locate,4000);
 const learn=window.finish;window.finish=(o,status,paid)=>{learn(o,status,paid);if(status!=='مرتجع'&&pos.lat&&Date.now()-new Date(pos.seen)<60000)api('place',{keys:keysOf(o),lat:pos.lat,lng:pos.lng}).catch(()=>{})};
 // كارت أصغر: الأزرار المهمة ظاهرة والباقي في المزيد، وكارت للأوردر الحالي
 const now=el('div','','o');now.style.cssText='border-radius:24px;padding:12px';panes.list[0].prepend(now);
 const draw=window.render;window.render=()=>{draw();
  for(const d of $('list').querySelectorAll('.row')){const card=d.parentNode;if(card.dataset.m||!/وديني/.test(d.textContent))continue;card.dataset.m=1;
   const more=el('details');more.append(el('summary','⋯ المزيد'));
   for(const x of [...d.children])if(!/وديني|اتسلّم|مرتجع/.test(x.textContent)&&!String(x.href||'').startsWith('tel:'))more.append(x);
   while(d.nextSibling)more.append(d.nextSibling);card.append(more)}
  const o=sorted(S.orders)[0];now.hidden=!o;if(!o)return;
  now.replaceChildren(el('h2','👉 الأوردر اللي عليه الدور'),el('p',[o.name,o.area,o.addr].filter(Boolean).join(' — ')),el('p','💰 '+(o.amount||0)+' ج'),
   btn('🛵 وديني',()=>nav(o),'go wide'),link('📞 اتصل بالعميل','tel:'+digits(o.phone||''),'go wide'))};
 render();
 // تصوير كذا بوليصة ورا بعض وبعدين مراجعتهم واحدة واحدة
 let shots=[];const multi=el('label','📚 صوّر كذا بوليصة (اختار صور كتير)','b wide'),mi=el('input'),cam=el('label','📸 صوّر بوليصة وضيفها للطابور','b wide'),ci=el('input'),start=btn('',()=>feed(),'go wide');
 for(const i of [mi,ci]){i.type='file';i.accept='image/*';i.hidden=true}mi.multiple=true;ci.capture='environment';multi.append(mi);cam.append(ci);start.hidden=true;
 const count=()=>{start.hidden=!shots.length;start.textContent=`✅ راجع البوالص (${shots.length})`};
 const feed=()=>{if(!shots.length||$('snap').disabled)return;const f=shots.shift();count();$('snap').onchange({target:{files:[f],value:''}})};
 mi.onchange=ci.onchange=e=>{shots.push(...e.target.files);e.target.value='';count()};panes.new[0].append(cam,multi,start);
 $('add').addEventListener('click',()=>setTimeout(()=>{if(!$('phone').value&&shots.length){tab('new');feed()}},200));
 window.onEdit=()=>{form.hidden=false;tab('new')};tab('list');push();setInterval(push,30000)}

if(!me)return login();
if(me.temp)return newPass();
if(me.role==='manager')return manager();
const owner=localStorage.getItem('owner'),id=String(me.id);
 if(owner&&owner!==id){ // كل مندوب شحن بياناته لوحده حتى على نفس الموبايل
  localStorage.setItem('route:'+owner,localStorage.getItem('route')||'{}');
  localStorage.setItem('route',localStorage.getItem('route:'+id)||'{}');
  localStorage.setItem('owner',id);return location.reload()}
 localStorage.setItem('owner',id);
 try{driver();$('start').closest('main').querySelector('small')&&($('start').closest('main').querySelector('small').textContent='إصدار 15')}
 catch(x){console.error(x);const m=document.querySelector('main');m.prepend(el('p','⚠️ حصل خطأ، ابعت صورة للشاشة دي: '+x.message),out());say('حصل خطأ في فتح الشاشة')}
})();
