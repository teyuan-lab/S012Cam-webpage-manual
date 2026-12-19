// Runs inside the existing clip-en.html viewer. All distances in model space are mm.
window.illustrate = async name => {
 const blue='#1262ba', sea='#00796f', navy='#122d48', yellow='#ffb331', mist='#f2f6fa';
 const txt=(s,x,y,size=40,c=navy)=>tx(s,x,y,size,c,650,'center');
 const dot=(x,y,r,fill)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()};
 const tri=(x,y,a,h,col)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-h,-h*.52);ctx.lineTo(-h,h*.52);ctx.fill();ctx.restore()};
 function arrow(p,q,c,w,h,both=false){
  const a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  path([p,q].map(([x,y],i)=>[x+(i?-1:both?1:0)*h*.6*cos(a),y+(i?-1:both?1:0)*h*.6*sin(a)]),c,w);
  tri(...q,a,h,c);if(both)tri(...p,a+PI,h,c)
 }
 function curve(x,y,r,dir){
  const a=-1.05,b=.21;
  ctx.beginPath();ctx.arc(x,y,r,dir>0?a:PI-b,dir>0?b:PI-a);
  ctx.lineWidth=13;ctx.strokeStyle=sea;ctx.stroke();
  tri(x+dir*r*cos(b),y+r*sin(b),PI/2+dir*b,35,sea)
 }
 function init(w,h){
  start(w,h);ctx.fillStyle='white';ctx.fillRect(0,0,w,h);t=55
 }
 function model(x,y,k,a=0,mode='full',e=90){
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  cam(x,y,k,0,e);
  if(mode==='full'){draw('phone');clamp();hardware()}
  if(mode!=='lid'){base();cubes()}
  wheel(0,a,0,0,0,mode!=='lid',mode!=='lid');
  if(mode!=='lid')optics(a,0,0,mode!=='pads');
  ctx.save();ctx.shadowColor='#102c4429';ctx.shadowOffsetY=k*.85;ctx.shadowBlur=k*1.4;paint();ctx.restore();
 }
 function axis(x,y,r,a=0){
  const p=[x-r*cos(a),y-r*sin(a)],q=[x+r*cos(a),y+r*sin(a)];
  arrow(p,q,'#fff',r*.105,r*.28,true);arrow(p,q,blue,r*.061,r*.225,true);
 }
 function marker(x,y,k){tri(x,y-43.1*k,PI/2,k*3.45,yellow)}
 function badge(x,y,n){
  dot(x,y,32,'white');dot(x,y,28,blue);txt(String(n),x,y+13,38,'white')
 }
 function pads(x,y,k){
  for(const i of [-1,1])for(const j of [-1,1]){
   const pts=[[0,-7.07],[7.07,0],[0,7.07],[-7.07,0],[0,-7.07]];
   path(pts.map(([u,v])=>[x+k*(22.7*i+u),y+k*(22.7*j+v)]),'#96f5ff',4);
  }
 }
 function box(x,y,k){
  path([[-30,-30],[30,-30],[30,30],[-30,30],[-30,-30]].map(([a,b])=>[x+a*k,y+b*k]),'#1287aa',4,[13,9])
 }
 function lead(p,q,c=sea){
  path([p,q],'white',9);path([p,q],c,4);dot(...p,10,'white');dot(...p,6,c)
 }
 if(name==='s012cam-dial-guide'){
  init(1620,1100);
  const x=810,y=550,k=10.5;
  model(x,y,k,0,'lid');
  for(let i=0;i<8;i++){
   const a=i*PI/4-PI/2; badge(x+506*cos(a),y+506*sin(a),[1,4,3,2][i%4])
  }
  box(x,y,k);pads(x,y,k);
  for(let i of [-1,1])arrow([x-106,y+i*347],[x+106,y+i*347],yellow,8,24,true);
  lead([x-394,y],[185,430]);txt('Ø4.2 mm',175,397,41);
  lead([x-238,y+238],[174,780]);txt('10 × 10 mm',179,840,40);
  lead([x+315,y-189],[1255,179]);txt('60 × 60 mm',1384,149,40);
  ctx.beginPath();ctx.arc(x,y,553,-.57,.21);ctx.lineWidth=13;ctx.strokeStyle=sea;ctx.stroke();tri(x+553*cos(.21),y+553*sin(.21),PI/2+.21,35,sea);txt('45°',1438,477,50,sea);
  txt('0°',x,y+22,77,blue);axis(x,y+110,158);
 }else if(name==='s012cam-rotator-positions'){
  init(2000,1460);
  for(let j=0;j<4;j++){
   const u=j%2*1000,v=Math.floor(j/2)*730,x=u+714,y=v+287,k=5.12,a=j*PI/4;
   ctx.fillStyle=mist;ctx.beginPath();ctx.roundRect(u+11,v+11,978,708,30);ctx.fill();
   model(x,y,k,-a);axis(x,y,k*21,a);marker(x,y,k);
   // A magnified view of the actual ridge group at twelve o'clock.
   const ix=u+167,iy=v+142;
   path([[ix+100,iy-50],[u+360,v+47],[x-25,v+47]],'#638197',3);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   cam(150,150+41*16,16,0,90);wheel(0,-a,0,0,0,true,false);
   ctx.save();ctx.beginPath();ctx.arc(ix,iy,110,0,2*PI);ctx.clip();
   ctx.fillStyle='white';ctx.fillRect(ix-110,iy-110,220,220);
   ctx.drawImage(G,40,40,220,220,ix-110,iy-110,220,220);ctx.restore();
   ctx.beginPath();ctx.arc(ix,iy,110,0,2*PI);ctx.strokeStyle='#a6bacc';ctx.lineWidth=3;ctx.stroke();
   badge(ix+89,iy-73,j+1);txt(j*45+'°',x,v+683,64,blue)
  }
 }else if(name==='s012cam-polarizer-pads'||name==='s012cam-polarizer-fit'){
  const fitting=name.endsWith('fit');
  init(1540,1150);const x=988,y=535,k=10.6;
  model(x,y,k,0,fitting?'film':'pads');marker(x,y,k);
  if(!fitting){
   box(x,y,k);pads(x,y,k);
   txt('4 ×',267,214,76,sea);txt('10 × 10 mm',267,284,43);
   lead([x-22.7*k,y-22.7*k],[427,275]);
  }else{
   for(let i of [-1,1])arrow([x-116,y+i*350],[x+116,y+i*350],yellow,8,26,true);
   const p=[x-205,y-288],q=[x-84,y-288];
   path([p,q],'white',17);path([p,q],blue,10);
   txt('0°',262,235,76,blue);axis(262,305,120);
   lead([p[0]-15,p[1]],[444,260],blue);
   path([[-30,-30],[30,-30],[30,30],[-30,30],[-30,-30]].map(([a,b])=>[x+a*k,y+b*k]),'#09829b',4);
  }
 }else if(name==='clip-operation'){
  init(2000,1490);
  const k=4.86,y=383;
  function stand(x,baseY){
   ctx.save();ctx.translate(x,baseY);
   const metal=(x,y,w,h,r)=>{
    const g=ctx.createLinearGradient(x,y,x+w,y);
    ['#192934','#576977','#273949','#142536'].forEach((c,i)=>g.addColorStop(i/3,c));
    ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
   };
   for(let a of [-.94,0,.94]){
    ctx.save();ctx.rotate(a);metal(-20,32,40,a===0?115:191,8);metal(-22,a===0?122:196,44,29,6);ctx.restore()
   }
   metal(-68,0,136,34,7);metal(-51,33,102,48,7);metal(48,43,48,25,5);metal(87,34,32,42,6);
   ctx.fillStyle='#20a7b4';ctx.fillRect(-51,43,102,5);ctx.restore()
  }
  const screen=new Image();
  screen.src="data:image/jpeg;base64,"+window.screenJPEG;await screen.decode();
  for(let side of [1,-1]){
   let x=side===1?701:1299;
   txt(side===1?'Camera side':'Screen side',side===1?500:1500,70,52);
   // The clamp's end socket is centred at (-62.75, -62.185).
   stand(x-side*62.75*k,y+62.185*k-2);
   if(side===1){
    model(x,y,k);axis(x,y,100);curve(x,y,k*49,1);
   }else{
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    cam(x,y,k,180,-90);draw('phone');clamp();base();wheel();cubes();hardware();optics();paint();
    const sx=x-21.8*k,sy=y-16.4*k,sw=145.7*k,sh=67.8*k;
    ctx.save();ctx.beginPath();ctx.roundRect(sx,sy,sw,sh,60);ctx.clip();
    ctx.drawImage(screen,sx,sy,sw,sh);ctx.restore();
    const shutter=[sx+.878*sw,sy+.48*sh];
    ctx.beginPath();ctx.arc(...shutter,46,0,2*PI);ctx.strokeStyle=yellow;ctx.lineWidth=8;ctx.stroke();
    curve(x,y,k*49,-1);
   }
  }
  path([[1000,45],[1000,876]],'#d0dce5',3);
  path([[56,915],[1944,915]],'#c9d9e2',3);
  for(let i=0;i<4;i++){
   const x=250+500*i,y=1141,a=i*PI/4;
   ctx.save();ctx.beginPath();ctx.arc(x,y,169,0,2*PI);ctx.clip();
   model(x,y,4.1,-a);ctx.restore();
   axis(x,y,102,a);marker(x,y,4.1);txt(i*45+'°',x,1403,62,blue);
   if(i<3)arrow([x+193,y],[x+299,y],sea,10,26);
  }
 }else throw Error(name);
 return C.toDataURL()
}
