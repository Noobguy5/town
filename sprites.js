const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),
svg=(s,w=200,h=w)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>',
g=(x,y,s,z=1,a=0,c='')=>`<g class="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${s}</g>`,
r=(x,y,w,h,f,b=0,m='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${f}" ${m}/>`,
e=(x,y,w,h,f,m='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" ${m}/>`,
p=(d,f='none',s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
t=(x,y,v,n=16,c=ink)=>`<text text-anchor="middle" x="${x}" y="${y}" font-family="Georgia,serif" font-size="${n}" font-weight="bold" fill="${c}">${esc(v)}</text>`,
ink='#523844',milk='#fff9ea',rose='#ed8194',gold='#ffca65',leaf='#639976',line='stroke="#754c50" stroke-width="3"', colors=['#ffe5bb','#bf805a','#fffaf7','#f6a6be','#bca9ef','#87c9b3','#90bdea','#f4bd52','#d85368','#55416e'],
flower=(x,y,c,z=1)=>g(x,y,many(5,i=>g(0,0,e(0,-5,4,5,c),1,i*72))+e(0,0,3,3,gold),z),
star=(x,y,z=1,c=gold)=>g(x,y,p('M0 -14 Q2 -2 11 0 Q2 2 0 14 Q-2 2 -11 0 Q-2 -2 0 -14',c),z),
bow=(x,y,c,z=1)=>g(x,y,p('M0 0l-16 31 11 -4 6 6 1 -27 10 26 4 -7 9 2Z',c)+p('M0 0Q-39 -35 -30 2Q-29 22 0 3Q33 24 32 0Q36 -31 0 0',c,'#67334760')+e(0,0,8,8,c,line),z),
shops=['Teddy Workshop','Comfort Café','Gift Boutique'],
drinks=['Hot chocolate','Iced coffee','Strawberry milkshake','Matcha','Cappuccino','Blueberry milkshake'],sweets=['Cupcake','Cookies','Macarons','Brownie','Doughnut','Mini cake'],flavors=['Vanilla','Chocolate','Strawberry','Pistachio'],foods=['#ffe5ae','#854931','#f392aa','#a7ca74'],liquid=['#83432b','#be8053','#ff98ba','#a8c571','#d7a478','#a390d8'],cold=a=>[1,2,5].includes(a),
kinds=['Plush','Drink','Dessert','Bouquet','Chocolates','Candle','Keychain','Music box','Snow globe','Bracelet','Greeting card'],species=['Teddy bear','Panda','Bunny','Penguin'],wear=['Hoodie','Sweater','Dress','Overalls','Pyjamas','No clothing'],extras=['Bow','Glasses','Hat','Scarf','Handbag','Flower crown'],opts=[species,drinks,sweets,['Roses','Tulips','Sunflowers','Daisies','Lavender'],['Dark','Milk','White'],['Vanilla clouds','Cedar mist','Rose tea'],['Star','Moon','Bear','Butterfly','Flower'],['Ballerina','Carousel','Moonlight'],['Snowy village','Flower garden','Starry sky'],['Star','Moon','Bear','Butterfly','Flower'],['Garden','Starlight','Ribbon']]
function animal(o,S=3){
let {a,b,d,f}=o,C=colors[b],D=colors[o.c],B=a===1||a===3?ink:C,A=j=>S>2&&f.includes(j),cloth=S>1&&d!==5
let sides=s=>g(100,0,s)+g(100,0,s).replace('scale(1)','scale(-1 1)')
return sides(a===2?g(28,44,e(0,-6,15,35,C,line)+e(0,-8,8,25,'#f6b0ad'),1,14):a===3?'':e(39,50,20,20,B,line)+e(39,50,12,12,a?ink:'#e79988'))+
e(100,137,47,49,B,line)+e(100,143,35,37,a===3?C:milk)+
sides(g(45,135,e(0,0,14,28,cloth&&d!==2&&d!==3?D:B,line),1,-24)+e(34,174,22,17,a===3?gold:B,line)+e(34,176,12,9,a===3?'#ee9440':'#f5bca8'))+
(cloth?(d===0?e(100,109,54,31,D,line):'')+p(d===2?'M69 107H131L153 171Q100 190 47 171Z':d===3?'M69 105H80V126H120V105H131L143 167Q100 183 57 167Z':'M69 106H131L143 158Q100 176 57 158Z',D,ink)+
[r(80,140,40,15,'#ffffff60',6)+p('M91 116v17M109 116v17','none',milk,3),many(3,j=>p('M64 '+(130+j*10)+'q36 10 72 0','none',milk,4)),bow(100,130,milk,.53),e(75,134,4,4,gold)+e(125,134,4,4,gold)+r(89,138,22,16,'#ffffff66',4),many(6,j=>star(77+j%3*23,131+Math.floor(j/3)*17,.48,milk))][d]:'')+
e(100,80,59,46,a===3?ink:C,line)+(a===3?e(80,84,30,32,C)+e(120,84,30,32,C)+e(100,97,38,23,C):'')+
sides((a===1?g(25,81,e(0,0,15,19,ink),1,-29):'')+e(24,81,6,8,ink)+e(22,78,2.5,2.5,'white')+e(38,93,8,4,'#f4888b99'))+
(a===3?p('M88 93Q100 84 112 93L100 103Z',gold,ink):e(100,98,19,14,milk)+e(100,92,6,4,ink)+p('M100 95v5q-5 6 -10 0M100 100q5 6 10 0','none',ink))+
(A(1)?sides(e(24,82,18,16,'#ffffff25',line))+p('M94 81h12','none',ink,3):'')+
(A(2)?r(69,15,62,35,D,15,line)+r(52,41,96,11,D,5,line):A(5)?many(7,j=>flower(58+14*j,47+Math.abs(j-3)*4,[rose,milk,gold][j%3])):'')+
(A(0)?bow(59,56,rose,.58):'')+(A(3)?r(62,116,76,14,rose,7,line)+r(116,121,13,32,rose,5,line):'')+
(A(4)?p('M61 113l78 44','none',ink,3)+r(117,143,36,26,gold,7,line)+flower(135,155,milk,.7):'')
}
function food(o,S=3){
let {k,a,b,c,d,f}=o,C=colors[b],F=foods[b],H=foods[c-1],has=j=>S>=3&&f.includes(j),ice=k===1&&cold(a),L=liquid[a],Y=k===1?63:[68,84,60,89,87,69][a]
let top=(has(1)?p('M61 '+Y+'q8 -14 17 0t17 0t17 0t17 0t17 0','none','#653121',5):'')+(has(2)?many(22,i=>g(62+i*29%79,Y-13+i*13%27,r(0,0,3,8,colors[3+i%6],2),1,i*29)):'')+(has(3)?many(3,i=>g(71+i*29,Y-14,r(-9,-10,18,18,k===1?milk:'#d54259',k===1?5:9,line),1,17*i)):'')
if(k===1)return (!ice?e(151,109,32,30,'none','stroke="'+C+'" stroke-width="14"'):g(121,74,r(0,-68,9,80,[rose,leaf,ink][d])+many(6,i=>r(0,-66+i*12,9,4,milk)),1,17))+
p('M43 66H157L144 164Q100 183 56 164Z',ice?C+'a0':C,ink,3)+(ice&&S?p('M49 76H151L140 159Q100 176 60 159Z',L):'')+
e(100,66,57,16,S?L:milk,line)+(S>1&&f.includes(4)?many(4,i=>g(64+i*22,76+i%2*22,r(-9,-9,19,19,'#ffffffaa',4),1,i*26)):'')+
[flower(100,124,milk,2),many(3,j=>star(74+j*25,126-j%2*13,1,milk)),bow(100,125,milk,.91)][c]+(S>=2&&f.includes(0)?many(4,i=>e(100+i%2*3,63-i*11,48-i*11,13,milk)):'')+top
let mac=(x,y)=>g(x,y,r(-42,-18,84,37,F,17,line)+r(-44,-4,88,10,milk,4,line))
return [p('M42 87H158L136 168H64Z',rose,ink,3)+many(6,j=>p('M'+(52+j*19)+' 96l'+(14-j*6)+' 61','none','#ffd4bf',5))+e(100,88,59,28,F,line),
many(3,j=>g(100+(j-1)*31,134-j*22,e(0,0,49,32,F,line)+many(8,i=>e(i*17%66-33,i*11%33-16,5,4,ink)),1,j*9)),
mac(68,145)+mac(131,115)+mac(86,76),r(34,83,132,74,F,12,line)+r(34,117,132,8,'#50262c55'),e(100,109,73,54,F,line),r(34,66,132,99,F,18,line)+many(2,i=>r(35,105+i*30,130,10,milk,4))][a]+
(S>=2&&c?(a===0?many(4,i=>e(100,88-i*13,56-i*12,16,H)):e(100,Y+7,a===2?42:63,a===4?39:22,H)):'')+
(a===4?e(100,99,20,15,'#fff2da',line):'')+top
}

