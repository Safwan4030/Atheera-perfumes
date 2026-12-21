const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
all('.order').forEach(a=>a.href='https://wa.me/message/MPLKNFKMDOM7A1')
for(const [name,url] of Object.entries({Instagram:'www.instagram.com/atheera.perfumes/',Snapchat:'www.snapchat.com/add/atheeraperfumes',Facebook:'www.facebook.com/search/pages/?q=Atheera%20Perfumes',YouTube:'www.youtube.com/@atheeraperfumes',X:'x.com/atheeraperfumes',TikTok:'www.tiktok.com/@atheera.perfumes'})){
let a=document.createElement('a');a.innerHTML='<svg aria-hidden="true"><use href="#icon-'+name.toLowerCase()+'"/></svg>'+name;a.href='https://'+url;$('#social').append(a)}
all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('#menu').click()}
const photos=all('.scene img'),dialog=$('dialog'),model=$('#model'),full=$('#full')
let current=0
function slide(d){
current=(current+d+3)%3
photos.forEach((img,i)=>img.classList.toggle('active',current===i))
$('.controls span').textContent='0'+(current+1)
$('.controls i').style.setProperty('--progress',(current+1)*100/3+'%')}
all('.controls button').forEach((b,i)=>b.onclick=()=>slide(i?1:-1))
let start
$('.hero').ontouchstart=e=>start=e.touches[0].clientX
$('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)slide(dx<0?1:-1)}
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)
$('.hero').onpointermove=e=>$('.scene').style.transform='translate3d('+12*(e.clientX/innerWidth-.5)+'px,'+10*(e.clientY/innerHeight-.5)+'px,0)'
photos.forEach((img,index)=>{
let b=document.createElement('button');b.append(img.cloneNode());$('.photos').append(b)
b.onclick=()=>{slide(index-current);model.hidden=true;full.src=img.src;full.alt=img.alt;full.style.display='block';dialog.showModal()}})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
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
all('.view').forEach(b=>b.onclick=()=>{full.style.display='none';model.hidden=false;dialog.showModal();angle=0;render();c.focus({preventScroll:true})})
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*6/c.clientWidth;drag=e.clientX;render()}}
c.onlostpointercapture=()=>drag=null
function turn(d){angle+=d*.35;render()}
all('.rotate button').forEach((b,i)=>b.onclick=()=>turn(i?1:-1))
document.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return
let d=e.key==='ArrowLeft'?-1:1
if(dialog.open){if(!model.hidden)turn(d);else{slide(d);full.src=photos[current].src;full.alt=photos[current].alt}}else slide(d)}
