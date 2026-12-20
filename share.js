function link(q){
let data=[q.to,q.from,q.why,q.msg,q.pack,q.items.map(o=>[o.k,o.a,o.b,o.c,o.d,o.f,o.n,o.date])]
return location.href.split('#')[0]+'#gift1='+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data)))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function decode(s){
function check(ok){if(!ok)throw Error('Invalid gift')}
const num=(x,max)=>Number.isInteger(x)&&x>=0&&x<max,str=(x,n)=>typeof x==='string'&&x.length<=n
check(/^#gift1=[\w-]+$/.test(s)&&s.length<=16000)
let [to,from,why,msg,pack,rows]=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s.slice(7).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))))
check(str(to,36)&&to.trim()&&str(from,36)&&from.trim()&&str(why,36)&&str(msg,400)&&Array.isArray(pack)&&pack.length===9&&pack.every((v,i)=>num(v,[4,10,3,3,10,3,10,3,3][i]))&&Array.isArray(rows)&&rows.length&&rows.length<=12)
let items=rows.map(([k,a,b,c,d,f,n,date])=>{
check(num(k,11)&&num(a,opts[k].length)&&num(b,k===2?4:10)&&num(c,[10,3,5][k]||2)&&num(d,[6,3,10][k]||1)&&Array.isArray(f)&&f.length<=6&&f.every(x=>num(x,k===0?6:k===1?5:4))&&str(n,k===10?240:24)&&str(date,32))
return {k,a,b,c,d,f,n,date}
})
return {to,from,why,msg,pack,items}
}
function share(q,saved=false){
guest=copy(q)
let url=link(q)
show('<h2>Ready for '+esc(q.to)+'</h2><div class="mini">'+gift(q)+'</div>'+btn('Preview unboxing','preview','primary')+btn('Save PNG','png')+(saved?btn('Reuse gift','reuse'):'')+(url.length>16000?'<p>Shorten the notes before sharing this large gift.</p>':'<p>Anyone with this link can open your gift and read your message.</p>'+(location.protocol==='file:'?'<p>Local preview only. Open this site on GitHub Pages to create links for other devices.</p>':'')+'<input readonly aria-label="Gift link" value="'+esc(url)+'">'+btn('Copy gift link','copy')+(navigator.share&&location.protocol!=='file:'?btn('Share','native'):'')+'<p id="status"></p>'))
}
function unbox(){
let q=guest
main.innerHTML='<div class="recipient"><small>'+esc(q.why||'JUST FOR YOU')+'</small><h2>A little gift for '+esc(q.to)+'</h2>From '+esc(q.from)+(step>3?btn(gift(q,step)+({8:'Untie the ribbon',5:'Remove the wrapping',4:'Open your gift'})[step],'open','parcel'):'<div class="reveal">'+gift(q,3)+'</div><blockquote>'+esc(q.msg)+'</blockquote>'+list(q.items,'guest')+btn('Save PNG','png')+btn('Replay','replay'))+(preview?btn('Back to sharing','back'):'')+'</div>'
}
async function png(q,cert=false){
let c=document.createElement('canvas'),u=c.getContext('2d'),rows=cert?0:Math.ceil(q.items.length/3),h=1000+rows*350
c.width=1600;c.height=h+550
u.fillStyle='#fff4df';u.fillRect(0,0,c.width,c.height)
u.strokeStyle='#cf826d';u.lineWidth=6;u.strokeRect(38,38,1524,c.height-76)
async function paint(src,x,y,w,h){
let img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src.replace('<svg ','<svg width="'+w+'" height="'+h+'" '));await img.decode();u.drawImage(img,x,y,w,h)
}
function label(v,x,y,size,w=1390){
u.fillStyle=ink;u.font='bold '+size+'px Georgia';u.textAlign='center';u.fillText(v,x,y,w)
}
await paint(svg(many(20,i=>flower(i%2?1456:144,112+Math.floor(i/2)*(c.height-224)/9,i%3?rose:'#bda6e6',3)),1600,c.height),0,0,1600,c.height)
label(cert?'Certificate of adoption':'A little gift for '+q.to,800,155,72,1200)
label(cert?q.n:'From '+q.from+'   '+q.why,800,241,48,1190)
await paint(cert?pic(q):gift(q),420,269,760,cert?760:681)
if(cert){label(describe(q),800,1144,39,1210);label('Adopted by Shriti on '+q.date,800,1262,49)}
else{
for(let i=0;i<q.items.length;i++){
let o=q.items[i],x=800+(i%3-(Math.min(3,q.items.length-3*Math.floor(i/3))-1)/2)*395,y=975+350*Math.floor(i/3)
await paint(pic(o),x-139,y,278,278);label(o.k===10?'Greeting card':name(o),x,y+311,33,365)
}
let lines=Array.from(q.msg.replace(/\s+/g,' '));for(let j=0;j<10&&lines.length;j++)label(lines.splice(0,45).join(''),800,h+32+j*41,35,1180)
}
label('✦   Shriti’s Little Town   ✦',800,c.height-83,28)
let a=document.createElement('a');a.download=cert?'adoption.png':'gift.png';a.href=c.toDataURL();a.click()
}
function route(){
preview=false;step=8
if(!location.hash){page=0;draw();return}
try{guest=decode(location.hash);page=4;draw()}catch{page=0;draw();show('<h2>This gift link is incomplete</h2><p>Ask the sender for the full link, including everything after the #.</p>'+btn('Visit town','home'))}
}
window.onhashchange=route

