// حط هنا رابط الـ Worker بتاعك
const URL_='https://delivery-api.alaaaboanas2021.workers.dev';
(()=>{
const gate=el('div'),panel=el('div');gate.id='gate';panel.id='panel';
if(!URL_){say('حسابات المدير والطيارين لسه مش متفعلة: حط رابط الـ Worker في team.js');return}
let me=JSON.parse(localStorage.getItem('me')||'null'),pos={},tick;
const quit=()=>{localStorage.removeItem('me');location.reload()};
async function api(action,more){const r=await fetch(URL_,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,token:me&&me.token,...more})});
 const j=await r.json();if(r.status===401&&me)quit();if(!r.ok)throw new Error(j.error);return j}
const field=(p,t)=>{const i=el('input');i.placeholder=p;i.type=t||'text';return i};
const out=()=>btn('تسجيل خروج',quit,'wide');

const css=el('style');css.textContent=`#gate{background:linear-gradient(165deg,#0754e8,#0a8fe0 35%,#d6eaff 35.2%)}
#gate .brand{color:#fff;-webkit-text-fill-color:#fff;margin-top:20px;font-size:1.9rem}#gate .sub{color:#fff;text-align:center;margin-bottom:36px}
#gate .card{background:#fff;border-radius:26px;padding:20px;box-shadow:0 16px 40px #05489c44;text-align:center}
#gate .role{display:block;width:100%;border-radius:20px!important;padding:18px!important;margin:12px 0;font-size:1.15rem;white-space:pre-line}`;document.head.append(css);
const show=(...x)=>{const card=el('div','','card');card.append(...x);gate.replaceChildren(el('h1','خط سير التوصيل','brand'),el('p','إدارة الطيارين والأوردرات','sub'),card);document.body.append(gate)};
const enter=j=>{localStorage.setItem('me',JSON.stringify(j));location.reload()};

function login(){show(el('h2','ادخل بصفتك'),btn('🏢 مدير الشركة\nتابع طياريك وأوردراتهم',()=>sign('manager'),'role'),btn('🛵 طيار\nأوردراتك وخط سيرك',()=>sign('driver'),'role go'))}

function sign(role,isNew){
 const boss=role==='manager',m=field('اسم المستخدم'),p=field('كلمة السر','password'),p2=field('أكد كلمة السر','password'),e=el('p');
 const go=async()=>{if(isNew&&p.value!==p2.value)return e.textContent='كلمتين السر مش زي بعض';
  try{enter(await api(isNew?'register':'login',{name:m.value,pass:p.value,role}))}catch(x){e.textContent=x.message||'راجع النت'}};
 const forgot=async()=>{if(!m.value.trim())return e.textContent='اكتب اسم المستخدم الأول';
  try{await api('forgot',{name:m.value});e.textContent='لو الاسم صح، الطلب وصل لمديرك. كلمه علشان يديك كلمة سر مؤقتة.'}catch{e.textContent='راجع النت'}};
 show(el('h2',isNew?'حساب مدير جديد':boss?'دخول المدير':'دخول الطيار'),m,p,...(isNew?[p2]:[]),btn(isNew?'إنشاء الحساب':'دخول',go,'go wide'),
  ...(boss?[btn(isNew?'عندي حساب':'إنشاء حساب جديد',()=>sign(role,!isNew),'wide')]:[btn('نسيت كلمة السر',forgot,'wide')]),btn('رجوع',login,'wide'),e)}

function newPass(){const p=field('كلمة سر جديدة (8 على الأقل)','password'),p2=field('أكدها','password'),e=el('p');
 show(el('h2','اختار كلمة سر جديدة'),p,p2,btn('احفظ',async()=>{if(p.value!==p2.value)return e.textContent='كلمتين السر مش زي بعض';
  try{await api('changePass',{pass:p.value});enter({...me,temp:0})}catch(x){e.textContent=x.message}},'go wide'),out(),e)}

function chat(driver,refresh){
 const box=el('div','','o'),log=el('div','','log'),i=field('اكتب رسالة');let n=-1;
 const show=all=>{const data=all.filter(x=>x.driver_id===driver),last=data[data.length-1];
  if(n>=0&&last&&last.id!==n&&last.sender!==me.id){navigator.vibrate&&navigator.vibrate(300);say('رسالة جديدة: '+last.body)}
  n=last?last.id:0;log.replaceChildren(...data.map(x=>el('p',x.body,x.sender===me.id?'mine':'their')))};
 box.append(log,i,btn('ابعت',async()=>{const body=i.value.trim();if(!body)return;
  try{await api('send',{driver,body});i.value='';refresh()}catch{say('الرسالة ماتبعتتش')}},'go wide'));
 return{box,show}}

async function thumb(f){const im=await createImageBitmap(f),k=Math.min(1,320/Math.max(im.width,im.height)),c=el('canvas');
 c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.7)}

const total=w=>Math.round(w.reduce((s,x)=>s+(x.paid||0),0)*100)/100;
function wallet(w){const ret=w.filter(x=>x.status==='مرتجع'),ok=w.filter(x=>x.status!=='مرتجع'),box=el('div','','o');
 box.append(el('h2','المطلوب توريده: '+total(w)+' ج'),el('p',`اتسلم ${ok.length}: ${total(ok)} ج`),el('p',`مرتجع ${ret.length}: ${total(ret)} ج شحن`),
  ...w.map(x=>el('p',`${x.status==='مرتجع'?'مرتجع':'اتسلم'} | ${x.name||''} | ${x.paid||0} ج`)));return box}

function manager(){
 const area=el('div'),marks={};area.dir='ltr';area.style.cssText='height:55vh;border-radius:20px;border:3px solid #fff';let live,fitted=false;
 const ago=t=>{const m=Math.max(0,Math.round((Date.now()-new Date(t))/60000));return m<2?'دلوقتي':'من '+m+' دقيقة'};
 const track=drivers=>{if(!live)return;const box=new maplibregl.LngLatBounds();
  for(const d of drivers){if(!d.lat)continue;const at=[d.lng,d.lat];box.extend(at);
   if(!marks[d.id])marks[d.id]=new maplibregl.Marker({element:el('div','','pin'),anchor:'bottom'}).setLngLat(at).addTo(live);
   marks[d.id].setLngLat(at).getElement().textContent='🛵 '+d.name+' ('+ago(d.seen)+')'}
  if(!fitted&&!box.isEmpty()){live.fitBounds(box,{padding:60,maxZoom:15});fitted=true}};
 const pics={},mine=field('رقم واتساب التواصل بتاعك','tel');let full=true;
 function form(d){const x=el('details'),n=field('اسم الطيار'),pw=field('كلمة سر (8 على الأقل)'),ph=field('رقم تليفونه','tel'),no=field('ملاحظات (العربية، العنوان...)'),f=field('','file');
  f.accept='image/*';let photo;f.onchange=async()=>{if(f.files[0])photo=await thumb(f.files[0])};
  x.append(el('summary',d?'تعديل البيانات':'ضيف طيار'),...(d?[]:[n,pw]),ph,no,el('small','صورة الطيار (اختياري)'),f,btn('احفظ',async()=>{
   try{await api(d?'editDriver':'addDriver',{driver:d&&d.id,name:n.value,pass:pw.value,phone:ph.value,note:no.value,photo});
    say('اتحفظ');if(!d){n.value=pw.value=ph.value=no.value=f.value='';photo=undefined}full=true;load()}catch(e){say(e.message)}},'go wide'));
  if(d){ph.value=d.phone||'';no.value=d.note||''}return x}
 const list=el('div'),chats={};
 const row=(o,s)=>el('p',[s,o.name,o.phone,o.area,o.addr,o.support?'خدمة العملاء: '+o.support:'',(o.paid||o.amount||'0')+' ج'].filter(Boolean).join(' | '));
 const load=async()=>{let r;try{r=await api('admin',{full});full=false}catch{return say('مش قادر أحدث البيانات، راجع النت')}
  if(r.phone&&!mine.value&&document.activeElement!==mine)mine.value=r.phone;
  track(r.drivers);
  for(const d of r.drivers){
   if(d.photo)pics[d.id]=d.photo;
   let c=chats[d.id];
   if(!c){const card=el('details','','o'),head=el('summary'),body=el('div'),ch=chat(d.id,load);
    const tp=field('كلمة سر مؤقتة (8 على الأقل)'),rs=el('details');
    rs.append(el('summary','تغيير كلمة السر'),tp,btn('غيّرها',async()=>{try{await api('resetPass',{driver:d.id,pass:tp.value});say('اتغيرت. ابعت الكلمة المؤقتة للطيار.');tp.value='';load()}catch(x){say(x.message)}},'go wide'));
    card.append(head,body,form(d),rs,ch.box);list.append(card);c=chats[d.id]={head,body,ch}}
   const data=JSON.parse(d.data||'{}'),orders=data.orders||[],done=data.done||[],back=done.filter(o=>o.status==='مرتجع');
   c.head.textContent=(d.reset?'🔑 طالب كلمة سر جديدة — ':'')+`${d.name}: معاه ${orders.length}، سلّم ${done.length-back.length}، مرتجع ${back.length}`;
   const mine_=r.wallet.filter(x=>x.driver_id===d.id);c.head.textContent+=`، عليه ${total(mine_)} ج`;
   let sure=false;const got=btn(`استلمت ${total(mine_)} ج`,async()=>{if(!sure){sure=true;got.textContent='دوس تاني للتأكيد';return}
    try{await api('settle',{driver:d.id,upto:mine_[mine_.length-1].id});say('اتسجل التوريد');load()}catch(x){say(x.message)}},'go wide');
   const where=el('div');
   if(d.lat)where.append(btn('اعرض مكانه على الخريطة',()=>{if(!live)return;live.flyTo({center:[d.lng,d.lat],zoom:16});area.scrollIntoView({behavior:'smooth'})},'go wide'),
    link('افتح في جوجل ماب',`https://maps.google.com/?q=${d.lat},${d.lng}`,'wide'));else where.append(el('p','لسه مابعتش مكانه'));
   const img=el('img');img.src=pics[d.id]||'';img.hidden=!pics[d.id];img.style.cssText='width:96px;height:96px;object-fit:cover;border-radius:50%';
   c.body.replaceChildren(wallet(mine_),...(mine_.length?[got]:[]),img,el('p',[d.phone,d.note].filter(Boolean).join(' | ')),...(d.phone?[link('اتصل بالطيار','tel:'+d.phone,'wide')]:[]),where,el('small',d.seen?'آخر تحديث للمكان: '+new Date(d.seen).toLocaleString('ar-EG'):''),
    ...orders.map(o=>row(o,'معاه')),...done.map(o=>row(o,o.status)));
   c.ch.show(r.messages)}};
 panel.append(el('h1','متابعة الطيارين'),mine,btn('احفظ رقمي',async()=>{try{await api('setPhone',{phone:mine.value});say('اتحفظ، هيظهر عند طياريك')}catch(e){say(e.message)}},'go wide'),form(),area,list,out());document.body.append(panel);
 if(window.maplibregl)try{live=new maplibregl.Map({container:area,style:'https://tiles.openfreemap.org/styles/liberty',center:[30.12,31.15],zoom:11});live.addControl(new maplibregl.NavigationControl(),'top-left')}catch{area.hidden=true}else area.hidden=true;panel.prepend($('msg'));
 load();setInterval(load,15000)}

function driver(){
 // الشاشة تفضل منورة علشان المكان يفضل يتبعت
 const awake=()=>{if(!document.hidden&&navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})};awake();document.addEventListener('visibilitychange',awake);
 // مفتاح القراية محفوظ في Cloudflare، الطيار مش محتاج يكتب حاجة
 $('keyBox').hidden=true;
 window.readApi=(u,o)=>fetch(URL_,{method:'POST',signal:o.signal,headers:{'content-type':'application/json'},
  body:JSON.stringify({action:'read',token:me.token,model:u.split('/models/')[1].split(':')[0],req:o.body})});
 let full=true;const contact=el('a','تواصل مع المدير','b go wide');contact.target='_blank';contact.hidden=true;
 const apply=p=>{S.rider=p.name;S.riderPhone=p.phone||'';if(p.photo)S.riderImg=p.photo;if(p.boss)S.boss=p.boss;old();
  $('rider').value=S.rider;$('riderPhone').value=S.riderPhone;if(S.riderImg){$('riderImg').src=S.riderImg;$('riderImg').style.display='block'}
  if(p.boss){let n=p.boss.replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'');if(n[0]==='0')n='2'+n;contact.href='https://wa.me/'+n;contact.hidden=false;$('boss').closest('details').hidden=true}};
 const purse=el('details'),sum=el('summary','محفظتي'),inside=el('div');purse.append(sum,inside);
 // رقم ثابت لكل أوردر خلص علشان فلوسه تتحسب مرة واحدة
 (S.done||[]).forEach((o,i)=>o.t||(o.t=Date.now()-i));
 const end=finish;window.finish=(o,status,paid)=>{o.t=Date.now();end(o,status,paid)};
 const push=async()=>{try{const r=await api('sync',{data:{orders:S.orders.map(({img,...o})=>o),done:(S.done||[]).map(({img,...o})=>({...o,paid:digits(String(o.paid||'0'))}))},full,...pos});full=false;apply(r.profile);sum.textContent='محفظتي: '+total(r.wallet)+' ج';inside.replaceChildren(wallet(r.wallet));c.show(r.messages)}catch{}};
 const c=chat(me.id,push),d=el('details'),main=document.querySelector('main');
 const old=save;window.save=()=>{old();clearTimeout(tick);tick=setTimeout(push,3000)};
 navigator.geolocation.watchPosition(g=>{pos={lat:g.coords.latitude,lng:g.coords.longitude,seen:new Date().toISOString()}},
  ()=>say('شغّل اللوكيشن علشان المدير يشوف مكانك'),{enableHighAccuracy:true});
 d.append(el('summary','رسايل المدير'),c.box);main.prepend(contact,purse,d);main.append(out());push();setInterval(push,30000)}

if(!me)return login();
if(me.temp)return newPass();
if(me.role==='manager')return manager();
const owner=localStorage.getItem('owner'),id=String(me.id);
 if(owner&&owner!==id){ // كل طيار بياناته لوحده حتى على نفس الموبايل
  localStorage.setItem('route:'+owner,localStorage.getItem('route')||'{}');
  localStorage.setItem('route',localStorage.getItem('route:'+id)||'{}');
  localStorage.setItem('owner',id);return location.reload()}
 localStorage.setItem('owner',id);driver();
})();
