const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),small=matchMedia('(max-width:700px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),copy=structuredClone,
item=k=>({k,a:0,b:[0,3,0,3,8,4,7,4,5,3,3][k],c:k===2?1:0,d:k===2?5:0,f:[],n:'',date:''}),
empty=()=>({items:[],pack:[0,3,0,0,8,0,2,0,0],to:'',from:'Shriti',msg:'',why:''}),
state={bag:[],q:empty(),toy:{...item(0),c:5},order:item(1),extra:item(3),night:false,sound:false}
try{Object.assign(state,JSON.parse(localStorage.shritiV1||'{}'))}catch{}
let page=0,tab=0,busy=false,guest,step=8,preview=false,focusItem,timer,ctx,drag,visitor=false
function note(msg){clearTimeout(timer);$('aside').textContent=msg;timer=setTimeout(()=>$('aside').textContent='',3300)}
function save(){try{localStorage.shritiV1=JSON.stringify(state)}catch{note('Browser storage unavailable. Keep this page open.')}}
function sound(){
if(!state.sound||!window.AudioContext)return
ctx??=new AudioContext()
let b=ctx.createBuffer(1,2400,ctx.sampleRate),v=b.getChannelData(0)
for(let j=0;j<v.length;j++)v[j]=(Math.random()-.5)*.11*(1-j/v.length)**4
let a=ctx.createBufferSource();a.buffer=b;a.connect(ctx.destination);a.start()
}
const btn=(v,a,c='',attr='')=>`<button class="${c}" data-act="${a}" ${attr}>${v}</button>`,field=(label,key,value,max=36,long=false)=>`<label>${label}${long?'<textarea rows="3"':'<input value="'+esc(value)+'"'} data-field="${key}" maxlength="${max}">${long?esc(value)+'</textarea>':''}</label>`,
name=o=>o.n||opts[o.k][o.a],names=['Cream','Cocoa','White','Pink','Lavender','Mint','Blue','Honey','Cherry','Plum'],
describe=o=>[opts[o.k][o.a],...(o.k===0?[names[o.b],o.d===5?wear[5]:names[o.c]+' '+wear[o.d],...o.f.map(i=>extras[i])]:o.k===2?[flavors[o.b],o.c?flavors[o.c-1]+' frosting':'No frosting',...o.f.map(i=>toppings(o)[i])]:o.k===1?[names[o.b]+' cup',...o.f.map(i=>toppings(o)[i])]:[names[o.b]])].join(' · '),
toppings=o=>o.k===1?['Whipped cream','Chocolate drizzle','Sprinkles','Marshmallows','Ice']:['','Drizzle','Sprinkles','Cherries'],
current=()=>page===1?state.toy:page===2?state.order:state.extra,
pic=o=>svg(packed(o)),gift=(q,s=8)=>svg(parcel(q,s),480,430),
drawHeader=()=>{
document.body.classList.toggle('night',state.night)
$('header').innerHTML=(page===4&&!preview?'':page?btn('← Town','home'): '<strong>'+svg(g(22,21,icon(2),.59),44)+' By Piyu</strong>')+'<nav>'+
btn(svg(state.night?e(12,12,5,5,gold,line)+many(8,j=>g(12,12,p('M0 -8v-2','none',ink),1,j*45)):p('M20 16A9 9 0 0 1 8 3A9 9 0 1 0 20 16Z',ink)+star(17,6,.35),24),'night','','aria-label="Switch lighting"')+
btn(svg(p('M2 9H6L12 4V20L6 15H2Z',ink)+p(state.sound?'M15 8Q19 12 15 16M18 5Q25 12 18 19':'M16 9l6 6m0 -6l-6 6','none',ink),24),'sound','','aria-label="Sound effects" aria-pressed="'+state.sound+'"')+
(page===4?'':btn(svg(p('M4 8H20L22 22H2Z M8 10V6A4 4 0 0 1 16 6V10','none',ink),24)+' Bag <b>'+state.bag.length+'</b>','bag','bag'))+'</nav>'
}
function draw(){
drawHeader()
document.body.dataset.page=page
if(page===0){main.innerHTML='<div id="map">'+scene(small.matches)+'<div class="welcome"><small>✦　 WELCOME TO　 ✦</small><h1>Shriti’s Little Town</h1><p>Pick a shop to step inside</p></div></div>';return}
if(page===4)return unbox()
let o=current(),q=state.q
main.innerHTML='<section><div class="studio"><div class="room">'+room(page)+'<div class="model"></div></div><h2>'+shops[page-1]+'</h2><p id="hint"></p></div><article></article></section>'
$('.room>svg').setAttribute('preserveAspectRatio','none');$('.model').innerHTML=page===3?gift(q,3):svg(art(o))
$('#hint').textContent=page===3?q.items.length+' items in your gift':describe(o)
let out='',choose=(title,key,values,v=o[key],skip=[])=>'<h4>'+title+'</h4><div class="choices">'+values.map((val,i)=>skip.includes(i)?'':btn(values===names?'':val,'set:'+key+':'+i,(values===names?'swatch ':'')+([v].flat().includes(i)?'on':''),'aria-pressed="'+[v].flat().includes(i)+'" '+(values===names?'style="background:'+colors[i]+'" title="'+val+'" aria-label="'+val+'"':''))).join('')+'</div>',
tabs=arr=>'<div class="tabs">'+arr.map((v,i)=>btn(v,'tab:'+i,tab===i?'on':'')).join('')+'</div>'
if(page===1)out=choose('Choose a friend','a',species)+choose('Fur colour','b',names)+choose('Outfit','d',wear)+(o.d===5?'':choose('Fabric','c',names))+choose('Accessories','f',extras)+field('Give your friend a name','n',o.n,24)+btn('Stitch & adopt','make','primary')
if(page===2)out=tabs(['Drinks','Desserts'])+choose('On the menu','a',opts[o.k])+ (tab?choose('Flavour','b',flavors)+choose('Frosting','c',['None',...flavors])+choose('Takeaway box','d',names):choose('Cup design','c',['Flowers','Stars','Ribbon'])+choose('Cup colour','b',names)+(cold(o.a)?choose('Straw','d',['Berry','Mint','Midnight']):''))+choose('Toppings','f',toppings(o),o.f,tab?[0]:cold(o.a)?[3]:[4])+field('Name on the order','n',o.n,24)+btn('Prepare my order','make','primary')
if(page===3){
out=tabs(['Fill','Wrap','Send'])
if(tab===0){
out+='<h4>Inside your gift</h4>'+list(q.items,'edit')+'<h4>From your bag</h4>'+list(state.bag,'add')+btn('+ Make a plush','go:1')+btn('+ Visit café','go:2')+
choose('Boutique collection','kind',kinds.slice(3),o.k-3)+'<div class="mini">'+pic(o)+'</div>'+choose('Design','a',opts[o.k])+choose('Colour','b',names)+([4,5].includes(o.k)?choose(o.k===4?'Box':'Jar','c',['Classic','Rounded']):'')+(o.k===10?field('Inside your card','n',o.n,240,true):'')+btn('Add to bag & gift','addExtra','primary')+btn('Choose wrapping →','tab:1')
}else if(tab===1)out+=[boxes,names,['Small','Medium','Large'],papers,names,ribbons,names,stickers,tags].map((values,j)=>choose(['Container','Colour','Size','Wrapping paper','Ribbon','Knot','Tissue','Sticker','Tag'][j],'p'+j,values,q.pack[j])).join('')+btn('Write a message →','tab:2','primary')
else out+=field('To','to',q.to)+field('From','from',q.from)+field('Occasion (optional)','why',q.why)+['Birthday','Friendship','Congratulations','Good luck','Thank you','Just because'].map(v=>btn(v,'why:'+v)).join('')+field('A little note','msg',q.msg,400,true)+btn('Wrap & save gift','wrap','primary')+btn('Start a new gift','reset')
}
$('article').innerHTML=out
}
function list(arr,mode){
return arr.map((o,i)=>mode==='add'&&o.items?'':`<div class="row" ${mode==='edit'?'draggable="true" data-index="'+i+'"':''}>`+btn((o.items?gift(o):pic(o))+'<span>'+esc(o.items?'Gift for '+o.to:o.k===10?'Greeting card':name(o))+'</span>','see:'+mode+':'+i,'inspect')+(mode==='edit'?(i?btn('↑','move:'+i+':-1','', 'aria-label="Move up"'):'')+(i<arr.length-1?btn('↓','move:'+i+':1','','aria-label="Move down"'):'')+btn('×','drop:'+i,'','aria-label="Remove"'):mode==='add'?btn('+ Add','add:'+i):mode==='bag'?btn('Remove','del:'+i):'')+'</div>').join('')||'<p>No items yet.</p>'
}
function show(html){modal.innerHTML=btn('×','close','close','aria-label="Close"')+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function bag(){show('<h2>Shopping bag</h2>'+list(state.bag,'bag')+btn('Visit Gift Boutique','go:3','primary'))}
function inspect(o,mode,i){
if(o.items)return share(o,true)
focusItem=o
show('<div class="mini">'+pic(o)+'</div><h2>'+esc(o.k===10?'Greeting card':name(o))+'</h2><p>'+esc(describe(o))+'</p>'+(o.k===10?'<blockquote>'+esc(o.n)+'</blockquote>':'')+(o.k===0?'<h3>Certificate of adoption</h3>Adopted by Shriti · '+esc(o.date)+btn('Save certificate','cert','primary'):'')+(mode==='bag'?((o.k<3?field('Rename','rename',o.n,24)+btn('Update','rename:'+i):'')+btn('Add to gift','add:'+i)):'' ))
}
function storeItem(o){let v=copy(o);v.id=Date.now().toString(36)+Math.random().toString(36).slice(2);state.bag.unshift(v);save();drawHeader()
if(!reduce.matches&&$('.bag')){
let dest=$('.bag').getBoundingClientRect(),fly=document.createElement('div'),host=modal.open?modal:document.body
fly.className='flying';fly.innerHTML=o.items?gift(o):pic(o);host.append(fly)
let x=innerWidth/2-59,y=innerHeight/2-59
fly.style.left=x+'px';fly.style.top=y+'px'
fly.animate([{transform:'translate(0,0)'},{transform:'translate('+(dest.left-x)+'px,'+(dest.top-y-30)+'px) scale(.08)',opacity:.35}],620).onfinish=()=>fly.remove()
$('.bag').animate([{transform:'scale(1.25)'},{}],{duration:350,delay:500})}
return v}
function add(o){let q=state.q;if(q.items.length>=12){note('This gift is full. Remove an item first.');return false}let v=copy(o);delete v.id;q.items.push(v);fit();return true}
function fit(){let q=state.q,min=q.items.length>6?2:q.items.length>2?1:0;if(q.pack[2]<min){q.pack[2]=min;note('Sized up to fit your gifts.')}save()}

