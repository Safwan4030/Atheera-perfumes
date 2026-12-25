const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
all('.order').forEach(a=>a.href='https://wa.me/message/MPLKNFKMDOM7A1')
for(const [name,url] of Object.entries({Instagram:'www.instagram.com/atheera.perfumes/',Snapchat:'www.snapchat.com/add/atheeraperfumes',Facebook:'www.facebook.com/search/pages/?q=Atheera%20Perfumes',YouTube:'www.youtube.com/@atheeraperfumes',X:'x.com/atheeraperfumes',TikTok:'www.tiktok.com/@atheera.perfumes'})){
let a=document.createElement('a');a.innerHTML='<svg aria-hidden="true"><use href="#icon-'+name.toLowerCase()+'"/></svg>'+name;a.href='https://'+url;$('#social').append(a)}
all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const photos=all('.scene img'),dialog=$('#viewer'),model=$('#model'),full=$('#full'),drawer=$('#drawer'),body=$('#body')
const scents=['Oud','Floral','Amber','Citrus'],events=['Everyday','Evening','Gift'],people=['For him','For her','Unisex'],product='Atheera Extrait de Parfum',items=[product,...scents,...events,...people]
const ico=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const tile=i=>'<span class="tile" style="background-position:'+(i%2?100:0)+'% '+(i>1?100:0)+'%"></span>'
$('.grid').innerHTML=scents.map((n,i)=>'<button data-pref="'+n+'">'+tile(i)+'<span class="caption">'+n+'</span></button>').join('')
let current=0,start
const campaigns=[['The Signature Collection','Atheera Perfumes','scent leaves a legacy','Shop Now'],['Extrait de Parfum','The Golden Bottle','Discover Atheera from every angle.','View in 3D'],['After Dark','Evening Scents','Find a fragrance for your evening.','Explore']]
function slide(i){
current=(i+3)%3
photos.forEach((p,j)=>{p.hidden=current!==j;all('.dots button')[j].setAttribute('aria-current',current===j)})
$('.hero').classList.toggle('dark',current!==0)
;['article small','h1','article p','#cta'].forEach((s,j)=>$(s).textContent=campaigns[current][j])
$('#cta').insertAdjacentHTML('beforeend',ico('arrow'))
if(arabic)translateTree($('article'))
}
$('.prev').onclick=()=>slide(current-1);$('.next').onclick=()=>slide(current+1)
all('.dots button').forEach((b,i)=>b.onclick=()=>slide(i))
$('.hero').ontouchstart=e=>start=e.touches[0].clientX
$('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)slide(current+(dx<0?1:-1)*(arabic?-1:1))}
$('#cta').onclick=()=>current===1?$('.view').click():current===2?choose('Evening'):panel('Shop all')
let bag={},wish=[],remarks=''
try{remarks=sessionStorage.getItem('atheeraRemarks')||''}catch{}
function addRemarks(before,onChange){
 const label=document.createElement('label')
 label.className='remarks'
 label.innerHTML='<span>Remarks <span>Optional · for the whole request</span></span><textarea maxlength="450" rows="3" placeholder="Tell us your preferred perfumes, notes or budget…"></textarea>'
 const field=label.querySelector('textarea')
 field.dir='auto';field.value=remarks
 field.oninput=()=>{
   remarks=field.value
   try{sessionStorage.setItem('atheeraRemarks',remarks)}catch{}
   if(onChange)onChange()
 }
 before.before(label)
}
try{let stored=JSON.parse(localStorage.atheera22);const valid=k=>typeof k==='string'&&k.split(' · ').length===3&&k.split(' · ').every((v,i)=>[['Any scent',...scents],['Anyone',...people],['Any occasion',...events]][i].includes(v));bag=Object.fromEntries(Object.entries(stored.bag).filter(([k,v])=>valid(k)&&Number.isSafeInteger(v)&&v>0));wish=stored.wish.filter(valid)}catch{}
function sync(){
let w=$('.utilities b');w.hidden=!wish.length;w.textContent=wish.length
$('.utilities button:last-child b').textContent=Object.values(bag).reduce((a,b)=>a+b,0)
try{localStorage.atheera22=JSON.stringify({bag,wish})}catch{}
}
sync()
function show(title,markup){
$('#drawer h2').textContent=title;body.innerHTML=markup;drawer.scrollTop=0
if(!drawer.open)drawer.showModal()
}
const row=n=>'<button class="item" data-pref="'+n+'">'+(scents.includes(n)?tile(scents.indexOf(n)):'<img src="gold.jpg" alt="">')+'<span>'+n+(n===product?' · 50 ml':'')+'</span>'+ico('chev')+'</button>'
const option=(group,n,any)=>'<option value="'+any+'">'+any+'</option>'+group.map(v=>'<option value="'+v+'" '+(v===n?'selected':'')+'>'+v+'</option>').join('')
function choose(n){
show('Your fragrance','<div class="item"><img src="gold.jpg" alt=""><span>'+product+' · 50 ml</span></div><p class="hint">We’ll select fragrance options based on your request and share them with you on WhatsApp.</p>'+[['Scent',scents,'Any scent'],['Shopping for',people,'Anyone'],['Occasion',events,'Any occasion']].map(([label,group,any])=>'<label>'+label+'<select>'+option(group,n,any)+'</select></label>').join('')+'<button class="solid" id="add">Add to bag '+ico('bag')+'</button><button id="save"></button>')
addRemarks($('#add'))
const key=()=>all('#body select').map(x=>x.value).join(' · ')
function mark(){let saved=wish.includes(key());$('#save').innerHTML=ico('heart')+(saved?'Remove from wishlist':'Save to wishlist');$('#save').classList.toggle('saved',saved);if(arabic)translateTree($('#save'))}
all('#body select').forEach(s=>s.onchange=mark);mark()
$('#save').onclick=()=>{let k=key();wish=wish.includes(k)?wish.filter(x=>x!==k):[...wish,k];sync();mark()}
$('#add').onclick=()=>add(key());if(arabic)translateTree(drawer)
}
function add(k){bag[k]=(bag[k]||0)+1;sync();panel('Shopping bag')}
function panel(name){renderPanel(name);if(arabic)translateTree(drawer)}
function renderPanel(name){
if(name==='Contact'){
 show(name,'<p>Talk to Atheera Perfumes about fragrances, orders or delivery.</p><a class="solid" target="_blank" rel="noopener" href="https://wa.me/message/MPLKNFKMDOM7A1">'+ico('wa')+'Chat on WhatsApp</a><a class="item" href="tel:+96897475784">Call +968 9747 5784 '+ico('arrow')+'</a><h3>Visit our stores</h3>')
 all('.location').forEach(a=>{const link=document.createElement('a');link.className='item';link.href=a.href;link.target='_blank';link.rel='noopener';link.textContent=a.querySelector('.place').textContent+(arabic?'، ':', ')+a.querySelector('strong').textContent;link.insertAdjacentHTML('beforeend',ico('arrow'));body.append(link)})
 body.insertAdjacentHTML('beforeend','<a class="textlink" href="#contact">Follow us on social media</a>')
 return
}
if(name==='Menu'){show(name,$('nav').innerHTML);return}
if(name==='Shop all'){show(name,row(product)+'<h3>Find your scent</h3>'+scents.map(row).join(''));return}
if(name==='Shop by scent'||name==='Shop by occasion'){show(name,'<p>Choose a preference for your fragrance request.</p>'+(name==='Shop by scent'?scents:events).map(row).join(''));return}
if(name==='Search'){
show(name,'<input type="search" placeholder="Search perfumes, scents or occasions" aria-label="Search perfumes"><div id="results"></div>')
let input=$('#body input');input.oninput=()=>{const normalize=v=>v.toLowerCase().replace(/[إأآ]/g,'ا').replace(/[ًٌٍَُِّْ]/g,'').replace(/ة/g,'ه')
let q=normalize(input.value.trim()),extra=['عطور اثيرا عطر ٥٠ ريحة روايح روائح','عود خشبي اخشاب بخور دخون','زهري ورود ورد زهور ياسمين فل','عنبر دافئ','حمضيات منعش برغموت','يومي عمل','مساء ليلة سهرة عرس اعراس','هدايا هدية اهداء','رجالي رجال','نسائي نساء','للجنسين'],terms=['perfume 50 ml signature','woody wood','rose flowers','warm','fresh bergamot','daily work','night','gifting gifts','men male','women female','unisex'];$('#results').innerHTML=items.filter((n,i)=>normalize(n+' '+terms[i]+' '+extra[i]+' '+arabicText[n]).includes(q)).map(row).join('')||'<p>No matches. Ask us about a fragrance.</p><a href="https://wa.me/message/MPLKNFKMDOM7A1" target="_blank" rel="noopener">Chat on WhatsApp ↗</a>';if(arabic)translateTree($('#results'))};input.oninput();input.focus();return}
if(name==='Ordering & delivery'){show(name,'<p>Add your preferred scents to the bag, then continue to WhatsApp. Send the message to confirm prices, stock, payment and delivery with Atheera.</p><p>Your request becomes an order only after you confirm it with the team.</p><a href="tel:+96897475784">Call +968 9747 5784</a>');return}
let cart=name==='Shopping bag',keys=cart?Object.keys(bag):wish
show(name,(keys.length?keys.map((k,i)=>'<div class="item"><img src="gold.jpg" alt=""><div>'+product+' · 50 ml<p>'+k+'</p><div class="counter">'+(cart?'<button aria-label="Decrease quantity" data-d="-1">−</button>'+bag[k]+'<button aria-label="Increase quantity" data-d="1">+</button>':'<button data-d="add" style="width:auto;padding:4px 8px;font-size:13px">Add to bag</button>')+'<button data-d="remove">Remove</button></div></div></div>').join(''):'<p>Your '+name.toLowerCase()+' is empty.</p>')+'<button class="textlink" data-panel="Shop all">Continue shopping</button>')
all('.counter').forEach((el,i)=>el.onclick=e=>{let d=e.target.dataset.d,k=keys[i];if(!d)return;if(d==='add')return add(k);if(!cart)wish.splice(i,1);else if(d==='remove'||(bag[k]+=Number(d))<1){delete bag[k];if(!Object.keys(bag).length){remarks='';try{sessionStorage.removeItem('atheeraRemarks')}catch{}}}sync();panel(name)})
if(cart&&keys.length){
body.insertAdjacentHTML('beforeend','<p class="hint" id="quote">We’ll select fragrance options based on your request and confirm prices in OMR on WhatsApp.</p><a class="solid" id="sendRequest" target="_blank" rel="noopener">Continue to WhatsApp '+ico('wa')+'</a><a class="textlink" target="_blank" rel="noopener" href="https://wa.me/message/MPLKNFKMDOM7A1">Open business chat</a>')
function updateRequest(){
 const message=arabic?arabicRequest(keys,bag,remarks):'Hello Atheera Perfumes! Please select fragrance options based on my request.\n\n'+keys.map(k=>bag[k]+' × '+product+' 50 ml — '+k).join('\n')+(remarks.trim()?'\n\nRemarks: '+remarks.trim():'')+'\n\nPlease share the available options, prices in OMR and delivery details. Thank you!'
 $('#sendRequest').href='https://wa.me/96897475784?text='+encodeURIComponent(message)
}
addRemarks($('#quote'),updateRequest)
updateRequest()
}}
document.addEventListener('click',e=>{
let b=e.target.closest('button,a');if(!b)return
if(b.dataset.panel)panel(b.dataset.panel)
if(b.dataset.pref)choose(b.dataset.pref)
if(b.hasAttribute('data-close'))b.closest('dialog').close()
if(b.closest('#drawer')&&b.hash?.startsWith('#'))drawer.close()
if(b.classList.contains('view')){drawer.close();full.hidden=true;model.hidden=false;dialog.showModal();angle=0;render();c.focus({preventScroll:true})}
})
$('.zoom').onclick=()=>{model.hidden=true;full.hidden=false;dialog.showModal()}
for(let d of [drawer,dialog])d.onclick=e=>{if(e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right))d.close()}
const c=$('canvas'),g=c.getContext('2d'),tex=photos[1]
let angle=0,drag=null
// Revolved bottle profile, orthographic projection with a pitched viewing axis.
function render(){
if(!tex.naturalWidth)return
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,700,840)
g.setTransform(1.5,0,0,1.5,350,420)
function oval(y,r,color){g.fillStyle=color;g.beginPath();g.ellipse(0,y,r,r*.14,0,0,Math.PI*2);g.fill()}
g.shadowBlur=28;g.shadowColor='black';oval(224,155,'#11050099');g.shadowBlur=0
g.save()
g.clip(new Path2D('M-95 -207 Q-95 -226 95 -216 L95 -173 L68 -166 L55 -150 L55 -125 L66 -118 L66 -104 L78 -99 L78 -89 Q140 -84 140 -63 L140 202 Q140 232 0 232 Q-140 232 -140 202 L-140 -63 Q-140 -84 -78 -89 L-78 -99 L-66 -104 L-66 -118 L-55 -125 L-55 -150 L-68 -166 L-95 -173 Z'))
g.drawImage(tex,421,480,280,392,-140,-220,280,392)
let glass=g.createLinearGradient(-140,0,140,0)
;['493526','e7d9ab','463929','281c11','856a49','fff5d2','59472c'].forEach((v,i)=>glass.addColorStop(i/6,'#'+v))
g.fillStyle=glass;g.fillRect(-140,171,280,62)
oval(191,140,glass)
oval(207,140,"#d5ad68");oval(205,140,glass)
for(let x=-140;x<140;x++){
let theta=Math.asin((x+.5)/140),u=Math.atan2(Math.sin(theta-angle),Math.cos(theta-angle))
let z=Math.cos(theta),sx=557+140*Math.sin(u)
if(Math.abs(x)<76)g.drawImage(tex,477-Math.abs(x)*.48,661,1,204,x,-39,1.15,204)
if(Math.abs(u)<.56)g.drawImage(tex,sx,663,1,201,x,-37+18*(z-1),1.2,201)
g.fillStyle='rgba(255,239,176,'+(.13*Math.pow(Math.cos(theta*3+angle),14))+')';g.fillRect(x,-38,1,198)}
g.restore()
}
tex.addEventListener('load',render)
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*6/c.clientWidth;drag=e.clientX;render()}}
c.onlostpointercapture=()=>drag=null
function turn(d){angle+=d*.35;render()}
all('.rotate button').forEach((b,i)=>b.onclick=()=>turn(i?1:-1))
document.onkeydown=e=>{if(drawer.open||!['ArrowLeft','ArrowRight'].includes(e.key))return;let d=e.key==='ArrowLeft'?-1:1;if(dialog.open)turn(d);else slide(current+d*(arabic?-1:1))}

$('#language').onclick=()=>{
 arabic=!arabic
 try{localStorage.setItem('atheeraLanguage',arabic?'ar-OM':'en')}catch{}
 applyLanguage()
}
applyLanguage()
