const sleep=ms=>new Promise(resolve=>setTimeout(resolve,reduce.matches?0:ms))
async function navigate(n,el){
modal.close()
if(busy)return;if(el){busy=true;el.classList.add('enter');let map=$('#map'),b=el.getBoundingClientRect(),m=map.getBoundingClientRect();map.style.transformOrigin=(b.left+b.width/2-m.left)+'px '+(b.bottom-m.top-55)+'px';map.classList.add('zoom');await sleep(540);busy=false}
if(location.hash&&n===0)history.replaceState(null,'',location.href.split('#')[0])
page=n;tab=n===2?state.order.k-1:0;draw();window.scrollTo(0,0)
}
async function make(){
let o=current(),q=state.q,P=page===3
if(P&&(!q.items.length||!q.to.trim()||!q.from.trim()))return note('Add at least one item and both names.')
if(!P&&!o.n.trim())o.n=opts[o.k][o.a]
busy=true
let stages=P?['Arranging gifts','Folding tissue','Tucking everything in','Closing the lid','Wrapping','Tying the bow','Adding the tag','All wrapped!']:page===1?['Stuffing','Stitching','Dressing','Ready to meet you!']:o.k===1?['Setting the cup','Pouring '+drinks[o.a],o.f.includes(4)?'Adding ice':'Mixing','Ready!']:['Mixing '+flavors[o.b],'Baking',o.c?'Adding '+flavors[o.c-1]+' frosting':'Cooling','Fresh from the café']
show('<div class="making"></div><h3></h3>');modal.querySelector('button').hidden=true
for(let j=0;j<stages.length;j++){
let model=$('.making')
model.innerHTML=P?gift(q,j+1):svg(art(o,j)+(o.k===1&&j===1?r(93,-14,11,80,liquid[o.a],5,'class="pour"'):page===1&&j===1?p('M86 170Q100 179 114 170','none',ink,3).replace('<path','<path stroke-dasharray="4 3"'):''))
$('dialog h3').textContent=stages[j]
if(!reduce.matches)model.animate([{transform:j===0?'scale(.46)':P&&j===5?'scaleX(.4) rotate(14deg)':'translateY(-15px) rotate(-4deg)'},{transform:'scale(1.04)'},{transform:'none'}],410)
sound();await sleep(480)
}
busy=false
if(P){share(q);storeItem(q)}
else if(page===1){o.date=new Date().toLocaleDateString('en-GB');inspect(o,'new');storeItem(o);modal.insertAdjacentHTML('beforeend',btn('Add to gift','add:0')+btn('Make another','another'));save()}
else show('<div class="mini">'+svg(art(o))+'</div><h2>'+esc(o.n)+'</h2>'+btn('Enjoy here','enjoy:-1')+btn('Pack for later','pack','primary'))
}
function enjoy(i){
let o=state.order,friend=state.bag[i]
show('<h2>A table for you</h2><div class="table">'+room(2)+svg((friend?g(25,144,art(friend),1.35):'')+g(friend?275:135,202,art(o),1.45),600,520)+'</div>'+state.bag.map((b,i)=>b.k===0?btn('Sit with '+esc(b.n),'enjoy:'+i):'').join('')+btn('Pack for later','pack','primary'))
}
document.oninput=ev=>{
let k=ev.target.dataset.field;if(!k||k==='rename')return
if(k==='n')current().n=ev.target.value
else state.q[k]=ev.target.value
save()
}
function move(i,j){let a=state.q.items;a.splice(j,0,a.splice(i,1)[0]);save();draw()}
document.ondragstart=ev=>{let row=ev.target.closest('[data-index]');if(row){drag=+row.dataset.index;ev.dataTransfer.setData('text/plain',drag)}}
document.ondragover=ev=>{if(drag!=null)ev.preventDefault()}
document.ondrop=ev=>{let row=ev.target.closest('[data-index]');if(row&&drag!=null){ev.preventDefault();move(drag,+row.dataset.index)}drag=null}
document.ondragend=()=>drag=null
document.onkeydown=ev=>{if(ev.target.matches('.house')&&['Enter',' '].includes(ev.key)){ev.preventDefault();navigate(+ev.target.dataset.go,ev.target)}}
modal.oncancel=ev=>{if(busy)ev.preventDefault()}
document.onclick=async ev=>{
let el=ev.target.closest('button,[data-go]');if(!el||busy)return
sound()
if(el.dataset.go)return navigate(+el.dataset.go,el)
let [a,b,c]=el.dataset.act.split(':'),i=+b,j=+c,o=current(),q=state.q
switch(a){
case 'night':case 'sound':state[a]=!state[a];save();return drawHeader()
case 'home':return navigate(0)
case 'go':return navigate(i)
case 'bag':return bag()
case 'close':return modal.close()
case 'set':
if(b==='kind')state.extra=item(j+3)
else if(b.startsWith('p')){q.pack[+b[1]]=j;fit()}
else if(b==='f'){let f=o.f;if(f.includes(j))f.splice(f.indexOf(j),1);else{if(page===1&&[2,5].includes(j))o.f=f.filter(v=>![2,5].includes(v));o.f.push(j)}}
else{if(b==='a'&&o.n===opts[o.k][o.a])o.n='';o[b]=j;if(b==='a'&&o.k===1)o.f=o.f.filter(v=>v!==(cold(j)?3:4))}
break
case 'tab':tab=i;if(page===2&&i!==o.k-1){state['last'+o.k]=o;state.order=state['last'+(i+1)]||item(i+1)};window.scrollTo(0,0);break
case 'make':case 'wrap':return make()
case 'another':state.toy={...item(0),c:5};modal.close();break
case 'enjoy':return enjoy(i)
case 'pack':show('<div class="mini">'+pic(o)+'</div><h2>Packed for later</h2>'+btn('Add to gift','add:0')+btn('Back to menu','close'));storeItem(o);break
case 'addExtra':if(o.k===10&&!o.n.trim())return note('Write something inside your card first.');if(add(o)){storeItem(o);note('Added to your gift and bag')}break
case 'add':modal.close();if(add(state.bag[i])){if(page!==3)return navigate(3);note('Added to your gift')}break
case 'del':state.bag.splice(i,1);save();draw();return bag()
case 'drop':q.items.splice(i,1);break
case 'move':return move(i,i+j)
case 'see':return inspect((b==='guest'?guest.items:b==='edit'?q.items:state.bag)[j],b,j)
case 'rename':state.bag[i].n=$('[data-field=rename]').value.trim()||name(state.bag[i]);save();draw();return bag()
case 'why':q.why=b;break
case 'reset':return show('<h2>Clear this draft?</h2>'+btn('Keep it','close')+btn('Clear draft','clear'))
case 'clear':state.q=empty();tab=0;modal.close();break
case 'reuse':state.q=copy(guest);delete state.q.id;save();return navigate(3)
case 'preview':preview=true;step=8;return navigate(4)
case 'back':navigate(3);return share(guest)
case 'open':step=step===8?5:step-1;unbox();if(step===3&&!reduce.matches)for(let n=0;n<42;n++){let dot=document.createElement('i');document.body.append(dot);dot.style.background=colors[n%10];dot.animate([{transform:'translate(0,0)'},{transform:'translate('+(Math.random()-.5)*100+'vw,'+(Math.random()-.85)*110+'vh) rotate(500deg)',opacity:0}],1450).onfinish=()=>dot.remove()}return
case 'replay':step=8;window.scrollTo(0,0);return unbox()
case 'cert':return png(focusItem,true)
case 'png':return png(guest)
case 'copy':try{await navigator.clipboard.writeText(link(guest));$('#status').textContent='Link copied'}catch{$('dialog input').select();$('#status').textContent='Copy the selected link.'}return
case 'native':try{await navigator.share({title:'A little gift',url:link(guest)})}catch{}return
}
save();draw()
if(a==='set'){let next=Array.from(document.querySelectorAll('article button')).find(v=>v.dataset.act===el.dataset.act);next?.focus({preventScroll:true})}
}
small.onchange=()=>{if(!page)draw()}
route()

