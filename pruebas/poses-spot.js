window.PRUEBA=1;reiniciar('juego');J.t=99;c2.fillStyle='#7a8fc0';c2.fillRect(0,0,960,540);
const B={...J.p,inv:0,st:0,agacha:false,boca:null,piso:true,dir:1,paredT:0,h:56,vy:0,carga:0,ladra:0};
const PO=[{vx:0,m:1},{vx:3,m:1},{vx:6,m:2},{vx:9,m:3},{vx:12,m:4},{vx:8,m:3,piso:false,vy:-12},{vx:8,m:3,piso:false,vy:10},{vx:7,m:2,agacha:true},{vx:0,m:1,ladra:9},{vx:0,m:1,carga:30},{vx:0,m:2,piso:false,pared:1,paredT:9},{vx:2,m:1,boca:'p'}];
PO.forEach((o,i)=>{J.f=40+i*9;tb=Math.floor(J.f/7);c2.save();c2.translate(110+(i%4)*240,150+Math.floor(i/4)*175);c2.scale(1.5,1.5);dSpot({...B,...o,x:0,y:0});c2.restore();});
