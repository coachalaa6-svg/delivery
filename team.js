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

function manager(){
 const list=el('div'),chats={},name=field('اسم الطيار'),pass=field('كلمة سر (8 على الأقل)'),add=el('details');
 const row=(o,s)=>el('p',[s,o.name,o.phone,o.area,o.addr,(o.paid||o.amount||'0')+' ج'].filter(Boolean).join(' | '));
 const load=async()=>{let r;try{r=await api('admin')}catch{return say('مش قادر أحدث البيانات، راجع النت')}
  for(const d of r.drivers){
   let c=chats[d.id];
   if(!c){const card=el('details','','o'),head=el('summary'),body=el('div'),ch=chat(d.id,load);
    card.append(head,body,ch.box);list.append(card);c=chats[d.id]={head,body,ch}}
   const data=JSON.parse(d.data||'{}'),orders=data.orders||[],done=data.done||[],back=done.filter(o=>o.status==='مرتجع');
   c.head.textContent=`${d.name}: معاه ${orders.length}، سلّم ${done.length-back.length}، مرتجع ${back.length}`;
   const where=d.lat?link('آخر مكان على الخريطة',`https://maps.google.com/?q=${d.lat},${d.lng}`,'go wide'):el('p','لسه مابعتش مكانه');
   c.body.replaceChildren(where,el('small',d.seen?'آخر تحديث للمكان: '+new Date(d.seen).toLocaleString('ar-EG'):''),
    ...orders.map(o=>row(o,'معاه')),...done.map(o=>row(o,o.status)));
   c.ch.show(r.messages)}};
 add.append(el('summary','ضيف طيار'),name,pass,btn('ضيف',async()=>{
  try{await api('addDriver',{name:name.value,pass:pass.value});name.value=pass.value='';say('اتضاف');load()}catch(x){say(x.message)}},'go wide'));
 panel.append(el('h1','متابعة الطيارين'),add,list,out());document.body.append(panel);panel.prepend($('msg'));
 load();setInterval(load,15000)}

function driver(){
 const push=async()=>{try{const r=await api('sync',{data:{orders:S.orders,done:S.done||[]},...pos});c.show(r.messages)}catch{}};
 const c=chat(me.id,push),d=el('details'),main=document.querySelector('main');
 const old=save;window.save=()=>{old();clearTimeout(tick);tick=setTimeout(push,3000)};
 navigator.geolocation.watchPosition(g=>{pos={lat:g.coords.latitude,lng:g.coords.longitude,seen:new Date().toISOString()}},
  ()=>say('شغّل اللوكيشن علشان المدير يشوف مكانك'),{enableHighAccuracy:true});
 d.append(el('summary','رسايل المدير'),c.box);main.prepend(d);main.append(out());push();setInterval(push,30000)}

if(!me)return login();
if(me.role==='manager')return manager();
const owner=localStorage.getItem('owner'),id=String(me.id);
 if(owner&&owner!==id){ // كل طيار بياناته لوحده حتى على نفس الموبايل
  localStorage.setItem('route:'+owner,localStorage.getItem('route')||'{}');
  localStorage.setItem('route',localStorage.getItem('route:'+id)||'{}');
  localStorage.setItem('owner',id);return location.reload()}
 localStorage.setItem('owner',id);driver();
})();
