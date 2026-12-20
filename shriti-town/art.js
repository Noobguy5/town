const boxes=['Square','Rectangle','Round','Wicker basket'],papers=['Polka dots','Stars','Blossoms'],ribbons=['Classic','Double','Crossed'],tags=['Ivory','Blush','Mint'],stickers=['Flower','Star','Bow']
function parcel(q,s=8){
let [shape,B,size,pattern,R,style,T,st,tag]=q.pack,C=colors[B],D=colors[R],basket=shape===3,round=shape===2,w=[326,414,352,392][shape]*(.84+size*.08),h=[326,282,352,300][shape]*(.84+size*.08),x=240-w/2,y=217-h/2,b=round?w/2:basket?70:19,
base=r(x,y+17,w,h,basket?'#ae7151':C,b,line)+r(x,y,w,h,basket?'#e8ad6e':C,b,line),
paper=many(81,i=>{let u=(i%9-4)/10,v=(Math.floor(i/9)-4)/10;return round&&u*u+v*v>.19?'':g(240+u*w,217+v*h,[e(0,0,5,5,milk),star(0,0,.6,milk),flower(0,0,milk,.8)][pattern])}),
n=q.items.length,cols=Math.max(Math.ceil(Math.sqrt(n*(shape===1?1.35:1))),1),rows=Math.ceil(n/cols),scale=Math.min((w-45)/cols,(h-40)/Math.max(rows,1))*(round?.78:1)/200,
inside=q.items.map((o,i)=>g(240+(i%cols-Math.min(cols,n-Math.floor(i/cols)*cols)/2)*scale*200,217+(Math.floor(i/cols)-rows/2)*scale*200,packed(o),scale)).join('')
return e(240,387,192,26,'#7748421e')+(s?base:'')+(basket?weave(x,y,w,h):'')+
(s>=2?r(x+14,y+14,w-28,h-28,colors[T],b)+many(18,i=>g(240,217,p('M-23 -94L0 -'+(h*.48)+'L21 -94',colors[T]),1,i*20)):'')+
(s<4?(s===2?"":inside):base+(basket?weave(x,y,w,h):""))+(s>=5?paper:'')+(s>=6?r(222,y,36,h,D)+r(227,y,5,h,'#ffffff55')+(style!==0?r(x,201,w,32,D):'')+bow(240,209,D,2.6)+(style===1?bow(240,212,milk,1.55):''):'')+
(s>=7?g(297,281,r(-68,-25,136,50,[milk,'#ffd8df','#cef4dc'][tag],9,line)+t(0,6,'To '+Array.from(q.to||'you').slice(0,12).join(''),15)+[flower(59,-20,rose,1.6),star(59,-20,1.2),bow(59,-20,rose,.54)][st],1,-12):'')+
(s===8?star(64,70,1.6)+star(418,330,1.5)+star(412,85):'')
}
function weave(x,y,w,h){
return many(9,i=>many(8,j=>r(x+w*(.1+j*.1),y+h*(.08+i*.095),w*.094,h*.085,(i+j)%2?'#ba7654':'#ffd090',5)))+p('M'+(x+16)+' '+(y+84)+' Q240 '+(y-120)+' '+(x+w-16)+' '+(y+84),'none','#a46644',13)
}
function room(i){
let C=['#de8085','#65ad95','#a986cb'][i-1]
return svg(r(0,0,600,520,['#ffe0cb','#f8efd7','#f5dfed'][i-1])+many(21,j=>r(j*30,0,12,424,'#ffffff35'))+r(179,15,242,353,milk,120,line)+r(193,30,214,322,'#bce3eb',107)+e(316,100,65,20,milk)+r(294,30,12,300,milk)+r(189,130,220,12,milk)+
many(2,k=>g(k*457,0,many(3,j=>g(0,95+j*110,r(0,0,143,12,'#ba7c59',4,line)+many(2,l=>g(l*65+4,-71,i===2?food({k:2,a:j*2+l,b:l,c:3,f:[2]}):i===3?extra({k:3+j*2+l,a:0,b:j+3,c:l}):j===0?icon(2):animal({a:j+l,b:1+l,d:5,f:[]}),.34))))))+
many(12,j=>r(j*50,-33,50,76,j%2?milk:C,23))+p('M0 376Q300 326 600 376V520H0Z','#d69971',ink)+many(4,j=>r(0,385+j*37,600,4,'#9d604c40'))+e(300,422,210,60,milk)+e(300,422,187,49,'#f5d6bd'),600,520)
}
