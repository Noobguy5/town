const bush=(x,y,z=1)=>g(x,y,e(0,0,58,24,'#568962')+many(10,i=>e(i*10-45,-(i*17%25),16,17,i%2?'#94bf69':'#73a35c'))+many(9,i=>flower(i*29%100-50,-(i*13%31),[milk,rose,gold][i%3],.54)),z),
tree=(x,y,z,pink)=>g(x,y,p('M-10 5L-6 -140H6L14 5','#98705f')+many(15,i=>e(Math.sin(i*7)*53,-135+Math.cos(i*7)*64,39,47,(pink?['#ee98a5','#ffbbba','#ffd0c3']:['#74a274','#9dc479','#c3d887'])[i%3]))+many(19,i=>e(Math.sin(i*3)*66,-140+Math.cos(i*5)*68,5,3,'#ffffff69')),z),
lamp=x=>g(x,0,r(-4,-143,8,143,ink)+r(-12,-19,24,21,ink,5)+p('M-16 -171H16L11 -135H-11Z','#ffe994',ink,4)+p('M-23 -171L0 -193 23 -171Z',ink)+e(0,-192,4,7,ink)+e(0,-155,28,28,'#ffe28d44','class="lit"')),
icon=i=>i===0?g(-50,-41,animal({a:0,b:1,d:5,f:[]},1),.5):i===1?p('M12 -8Q43 -13 18 9H10','none',ink,5)+p('M-23 -13H18Q20 20 -4 18Q-25 18 -23 -13',milk,ink,3)+e(-2,-12,20,4,'#a36449')+p('M-10 -20q-5 -7 0 -11M2 -20q5 -7 0 -11','none',ink,3)+flower(-3,2,rose,.7):r(-21,-13,42,35,rose,4,line)+r(-25,-15,50,10,'#ffb2bb',3,line)+r(-4,-15,8,37,gold)+bow(0,-15,gold,.68)
function house(i,x,y,z){
let a=['#d7626d','#459e8f','#9672b3'][i],b=['#ff9b91','#88d6b2','#c6a3de'][i],wall=['#ffd4b3','#fff1c7','#ffdae3'][i],wood='#895452'
let win=X=>g(X,0,r(-44,-155,88,124,wood,9)+r(-38,-149,76,112,'#ffce83',6,'class="window"')+p('M-37 -149h73l-73 82Z','#fff6c065')+many(2,j=>g(0,-82+j*28,many(2,k=>g(k*36-18,0,icon(i),.42))+r(-39,14,78,5,wood)))+r(-3,-148,6,108,wood)+r(-39,-113,78,5,wood)+r(-51,-40,102,11,milk,4,line)+bush(0,-24,.82)+r(-43,-20,86,21,'#b97356',4,line)+r(-46,-24,92,8,'#e8a872',3))
let roof=i===0?'M-195 -213L-153 -294 0 -400 153 -294 195 -213Z':i===1?'M-192 -213L-147 -347H147L192 -213Z':'M-195 -213Q-130 -231 -131 -329Q0 -414 131 -329Q130 -231 195 -213Z'
return `<g role="button" tabindex="0" aria-label="${shops[i]}" data-go="${i+1}" class="house" transform="translate(${x} ${y}) scale(${z})"><g class="bounce">`+
e(0,0,202,28,'#70554532')+r(89,-373,41,115,wall,4,line)+r(83,-380,54,18,a,4,line)+
r(-166,-236,332,237,wall,8,line)+many(12,j=>r(-165,-220+18*j,330,2,'#bd70551a'))+many(2,j=>r(-165+317*j,-211,13,210,wood,2))+
`<clipPath id="roof${i}">${p(roof,a)}</clipPath><g clip-path="url(#roof${i})">`+p(roof,a)+many(10,j=>many(11,k=>r(-226+42*k+j%2*21,-251-j*19,42,39,j%2?a:b,16,'stroke="#66334a44" stroke-width="2"')) )+'</g>'+p(roof,'none',wood,5)+
r(-194,-220,388,17,wood,6)+r(-192,-224,384,12,b,6,line)+
e(0,-306,51,51,wood)+e(0,-309,48,48,milk)+e(0,-309,41,41,'#fff0cf','stroke="'+a+'" stroke-width="3" stroke-dasharray="4 6"')+g(0,-305,icon(i),1.17)+
r(-151,-266,302,57,wood,18)+r(-148,-269,296,54,milk,16,line)+t(0,-233,shops[i],27)+flower(-131,-242,b,.85)+flower(131,-242,b,.85)+
win(-102)+win(102)+r(-46,-149,92,150,ink,42)+r(-46,-94,92,94,ink)+
'<g class="door">'+r(-40,-143,80,146,a,39)+r(-40,-94,80,94,a)+r(-30,-133,60,73,'#ffde9e',27,line)+r(-3,-133,6,73,milk)+r(-30,-102,60,5,milk)+r(-30,-46,60,36,b,5,line)+e(30,-53,6,6,gold,line)+'</g>'+
many(13,j=>g((j-6)*28,0,p('M-13 -206H13L14 -170Q14 -146 0 -146Q-14 -146 -14 -170Z',j%2?milk:b,'#6f39454d')+p('M-14 -170H14Q14 -147 0 -147Q-14 -147 -14 -170',j%2?'#ffeac9':a)))+
r(-57,-4,114,10,'#ab7964',4,line)+r(-66,6,132,9,'#f8d1a4',3,line)+bush(-163,0,.55)+bush(166,0,.58)+'</g></g>'
}
function scene(m){
let w=m?660:1440,h=m?1170:850,Y=m?770:658
return svg(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".62" stop-color="var(--haze)"/></linearGradient></defs>`+r(0,0,w,h,'url(#sky)')+
e(w*.84,122,58,58,'#fff3bc')+e(w*.84+22,103,50,50,'#39335f','class="moon"')+e(w*.84,122,76,76,'#ffffdd43')+
'<g class="cloud">'+many(7,i=>g((i*411)%w,55+i*73%247,e(0,0,102,22,'#fffcf0')+e(-27,-19,40,36,'#fffcf0')+e(20,-12,40,27,'#fffcf0'),.6+i%3*.32))+'</g>'+
many(38,i=>star(i*311%w,i*83%346,.25+i%4*.14,milk))+
'<g class="land">'+many(12,i=>e(i*w/10,Y-110+i%3*43,260,239,i%2?'#a0cdb2':'#c3dcc0'))+
many(16,i=>tree(i*w/15,Y-58,.73+(i*7%5)*.1,i%4===2))+r(0,Y-64,w,h-Y+65,'#b7d880')+
e(w/2,Y+30,w*.59,83,'#f4d5ae')+p('M'+w*.44+' '+Y+'L'+w*.56+' '+Y+'L'+w*.86+' '+h+'H'+w*.14+'Z','#f4d5ae')+
many(135,i=>r(i*97%w,Y+5+i*37%103,13+i%6*4,7,i%3?'#ffe8c5':'#dda887',4))+
many(70,i=>r(w/2+(i*41%431)-214,Y+114+i*47%(h-Y-111),28,10,'#ffe8c5',5))+
(m?house(1,330,676,.94)+house(0,166,989,.81)+house(2,494,989,.81):house(0,278,666,1.02)+house(1,720,627,1.09)+house(2,1162,666,1.02))+
g(0,m?1090:711,lamp(m?29:68)+lamp(w-(m?29:68)))+
many(12,i=>bush(i%2?w-i*20:i*20,h-14-i*27%82,1.45))+
many(54,i=>flower(i%2?w-i*7:i*7,h-i*47%100,[rose,milk,'#b595eb'][i%3],.7+i%4*.23))+'</g>'+
'<g class="petals" pointer-events="none">'+many(22,i=>g(i*353%w,i*97%h,e(0,0,7,3,'#ffabb3'),1,i*29))+'</g>',w,h)
}
