window.PRUEBA=1;reiniciar('juego');J.f=33;tb=3;c2.fillStyle='#7a8fc0';c2.fillRect(0,0,960,540);
c2.save();c2.scale(1.6,1.6);dGato(60,90,1,'#9c9ba2','#dd5f2a',null,true);dGato(170,90,1,'#9c9ba2','#dd5f2a',null,true,true);dGatoDuerme(280,90,1,'#5a5d68',null,'#b02a30');dEn({t:'p',x:390,y:90,vx:1,st:0,mecha:0});dEn({t:'m',x:480,y:90,vx:1,st:0,mecha:0});dEn({t:'c',x:550,y:90,vx:1,st:0,mecha:0});
for(let i=0;i<6;i++){J.f=10+i*4;dSpot({...J.p,x:60+i*104,y:190,vx:9,m:3,inv:0,dir:1,piso:true});}
for(let i=0;i<6;i++){J.f=10+i*6;dSpot({...J.p,x:50+i*80,y:290,vx:2.5,m:1,inv:0,dir:1,piso:true});}
c2.restore();dReina({x:850,y:430,st:0});
