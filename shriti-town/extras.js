function extra(o){
let {k,a,b,c}=o,C=colors[b],charm=(x,y,z)=>g(x,y,[star(0,0,3,C),e(0,0,33,33,gold)+e(12,-9,28,28,milk),icon(0),many(2,j=>g(j?19:-19,0,e(0,-12,17,22,C,line)+e(0,14,14,16,rose,line),1,j*40-20))+r(-4,-19,8,44,ink,4),flower(0,0,C,3.6)][a],z)
switch(k){
case 3:return many(7,i=>g(100,147,p('M0 0V-87','none',leaf,4)+e(9,-64,10,18,leaf)+[flower(0,-91,C,2)+flower(0,-91,rose),p('M-15 -112l12 10 7 -12 12 5Q14 -53 -15 -90Z',C),flower(0,-88,gold,2)+e(0,-88,10,10,'#7c4c30'),flower(0,-89,C,2),many(6,j=>e(j%2*9-4,-75-j*7,6,8,C))][a],1-i%2*.22,i*14-42))+p('M43 93L157 93 121 179H79Z',C,ink)+bow(100,135,rose)
case 4:return r(20,42,160,125,C,c?32:6,line)+many(9,i=>r(34+i%3*46,53+Math.floor(i/3)*35,38,30,['#542832','#97563b',milk][a],c?15:5,line)+star(53+i%3*46,68+Math.floor(i/3)*35,.48,gold))
case 5:return r(48,71,104,104,C,c?34:8,line)+e(100,72,52,12,milk,line)+p('M100 71Q68 67 103 17Q132 65 100 71',gold)+r(56,100,88,42,milk,8)+t(100,125,opts[k][a],11)
case 6:return e(100,46,27,27,'none','stroke="#ca9553" stroke-width="6"')+r(96,70,8,32,gold)+r(88,88,24,16,C,6)+charm(100,134,1)
case 7:return r(37,32,126,102,C,19,line)+r(47,41,106,82,milk,15)+[p('M100 61l-32 38h64Z',rose)+e(100,56,11,11,gold)+p('M80 69h40M100 98v20','none',ink,4),g(100,83,icon(0),.72),star(100,82,2.5)][a]+r(24,119,152,57,C,14,line)+bow(100,143,gold,.67)
case 8:return e(100,91,69,69,a===2?ink:'#ccebf3',line)+many(9,i=>star(59+i*37%83,46+i*19%67,.53,milk))+(a===0?r(75,92,50,40,rose)+p('M63 94L100 62 136 94',milk)+r(93,104,14,28,gold):a===1?bush(100,119,.87):star(100,96,2))+r(42,142,116,31,C,10,line)
case 9:return many(18,i=>g(100,91,g(0,58,e(0,0,11,11,i%3?C:gold,line)+e(-3,-3,3,3,milk)),1,i*20))+charm(100,154,.72)
case 10:return r(20,43,160,120,C,7,line)+r(28,51,144,104,milk,6)+[flower(100,90,C,3),star(100,90,2,C),bow(100,89,C)][a]+t(100,139,'For you',18)
}}
function art(o,S=3){return o.k===0?animal(o,S):o.k<3?food(o,S):extra(o)}
function packed(o){return o.k===2?r(7,14,186,181,colors[o.d],17,line)+r(15,21,170,162,milk,14)+g(12,10,art(o),.88)+bow(100,22,rose,.55)+r(26,163,148,27,milk,7,line)+t(100,182,Array.from(o.n).slice(0,16).join(''),13):art(o)}

