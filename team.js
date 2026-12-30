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

function login(){
 const m=field('اسم المستخدم'),p=field('كلمة السر','password'),e=el('p');
 const go=async action=>{try{const j=await api(action,{name:m.value,pass:p.value});localStorage.setItem('me',JSON.stringify(j));location.reload()}
  catch(x){e.textContent=x.message||'راجع النت'}};
 gate.replaceChildren(el('h1','تسجيل الدخول'),m,p,btn('دخول',()=>go('login'),'go wide'),
  el('p','صاحب شركة وأول مرة؟ اكتب اسم وكلمة سر فوق ودوس:'),btn('إنشاء حساب مدير',()=>go('register'),'wide'),e);
 document.body.append(gate)}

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

function manager(){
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
  for(const d of r.drivers){
   if(d.photo)pics[d.id]=d.photo;
   let c=chats[d.id];
   if(!c){const card=el('details','','o'),head=el('summary'),body=el('div'),ch=chat(d.id,load);
    card.append(head,body,form(d),ch.box);list.append(card);c=chats[d.id]={head,body,ch}}
   const data=JSON.parse(d.data||'{}'),orders=data.orders||[],done=data.done||[],back=done.filter(o=>o.status==='مرتجع');
   c.head.textContent=`${d.name}: معاه ${orders.length}، سلّم ${done.length-back.length}، مرتجع ${back.length}`;
   const where=d.lat?link('آخر مكان على الخريطة',`https://maps.google.com/?q=${d.lat},${d.lng}`,'go wide'):el('p','لسه مابعتش مكانه');
   const img=el('img');img.src=pics[d.id]||'';img.hidden=!pics[d.id];img.style.cssText='width:96px;height:96px;object-fit:cover;border-radius:50%';
   c.body.replaceChildren(img,el('p',[d.phone,d.note].filter(Boolean).join(' | ')),...(d.phone?[link('اتصل بالطيار','tel:'+d.phone,'wide')]:[]),where,el('small',d.seen?'آخر تحديث للمكان: '+new Date(d.seen).toLocaleString('ar-EG'):''),
    ...orders.map(o=>row(o,'معاه')),...done.map(o=>row(o,o.status)));
   c.ch.show(r.messages)}};
 panel.append(el('h1','متابعة الطيارين'),mine,btn('احفظ رقمي',async()=>{try{await api('setPhone',{phone:mine.value});say('اتحفظ، هيظهر عند طياريك')}catch(e){say(e.message)}},'go wide'),form(),list,out());document.body.append(panel);panel.prepend($('msg'));
 load();setInterval(load,15000)}

function driver(){
 // مفتاح القراية محفوظ في Cloudflare، الطيار مش محتاج يكتب حاجة
 $('keyBox').hidden=true;
 window.readApi=(u,o)=>fetch(URL_,{method:'POST',signal:o.signal,headers:{'content-type':'application/json'},
  body:JSON.stringify({action:'read',token:me.token,model:u.split('/models/')[1].split(':')[0],req:o.body})});
 let full=true;const contact=el('a','تواصل مع المدير','b go wide');contact.target='_blank';contact.hidden=true;
 const apply=p=>{S.rider=p.name;S.riderPhone=p.phone||'';if(p.photo)S.riderImg=p.photo;if(p.boss)S.boss=p.boss;old();
  $('rider').value=S.rider;$('riderPhone').value=S.riderPhone;if(S.riderImg){$('riderImg').src=S.riderImg;$('riderImg').style.display='block'}
  if(p.boss){let n=p.boss.replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'');if(n[0]==='0')n='2'+n;contact.href='https://wa.me/'+n;contact.hidden=false;$('boss').closest('details').hidden=true}};
 const push=async()=>{try{const r=await api('sync',{data:{orders:S.orders,done:S.done||[]},full,...pos});full=false;apply(r.profile);c.show(r.messages)}catch{}};
 const c=chat(me.id,push),d=el('details'),main=document.querySelector('main');
 const old=save;window.save=()=>{old();clearTimeout(tick);tick=setTimeout(push,3000)};
 navigator.geolocation.watchPosition(g=>{pos={lat:g.coords.latitude,lng:g.coords.longitude,seen:new Date().toISOString()}},
  ()=>say('شغّل اللوكيشن علشان المدير يشوف مكانك'),{enableHighAccuracy:true});
 d.append(el('summary','رسايل المدير'),c.box);main.prepend(contact,d);main.append(out());push();setInterval(push,30000)}

if(!me)return login();
if(me.role==='manager')return manager();
const owner=localStorage.getItem('owner'),id=String(me.id);
 if(owner&&owner!==id){ // كل طيار بياناته لوحده حتى على نفس الموبايل
  localStorage.setItem('route:'+owner,localStorage.getItem('route')||'{}');
  localStorage.setItem('route',localStorage.getItem('route:'+id)||'{}');
  localStorage.setItem('owner',id);return location.reload()}
 localStorage.setItem('owner',id);driver();
})();
