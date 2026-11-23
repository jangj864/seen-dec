'use strict';
function createSeenChristmasDecor({ctx,project:p,unit,box,shadow=()=>{}}){
// Seasonal props share the existing planter footprint and the scene's projection.
// Steady bulbs avoid extra animation frames and respect reduced-motion preferences.
function christmasBulb(q,r=.025,color='#ffe0a0'){
 const halo=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,unit()*r*4);
 halo.addColorStop(0,'#ffe3a555');halo.addColorStop(1,'#ffe3a500');
 ctx.fillStyle=halo;ctx.beginPath();ctx.arc(q.x,q.y,unit()*r*4,0,Math.PI*2);ctx.fill();
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(q.x,q.y,unit()*r,0,Math.PI*2);ctx.fill();
}
function christmasBow(q,size=.12){
 ctx.save();ctx.translate(q.x,q.y);ctx.scale(unit()*size,unit()*size);
 ctx.fillStyle='#a9343e';
 for(const sign of [-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(sign*2.1,-1.65,sign*2.3,1.2,0,.25);ctx.fill()}
 ctx.fillStyle='#b64247';ctx.beginPath();ctx.moveTo(-.3,.1);ctx.lineTo(-.7,1.8);ctx.lineTo(0,1.4);ctx.lineTo(.65,1.8);ctx.lineTo(.25,.1);ctx.fill();
 ctx.fillStyle='#d2ab64';ctx.beginPath();ctx.arc(0,0,.29,0,Math.PI*2);ctx.fill();ctx.restore();
}
function christmasGarland(left,right,y,z,sag=.12,bows=3){
 const count=Math.ceil((right-left)/.13);
 for(let i=0;i<=count;i++){
  const t=i/count,q=p(left+(right-left)*t,y,z-Math.sin(t*Math.PI*bows)**2*sag);
  ctx.fillStyle=i%2?'#345b42':'#244a37';ctx.beginPath();ctx.ellipse(q.x,q.y,unit()*.105,unit()*.047,i%2?.05:.85,0,Math.PI*2);ctx.fill();
  if(i%3===0)christmasBulb({x:q.x,y:q.y+unit()*.035},.019);
 }
 for(let i=0;i<=bows;i++)christmasBow(p(left+(right-left)*i/bows,y,z),.08);
}
function christmasPresent(x,y,width,depth,height,colors){
 box(x,y,.02,width,depth,height,...colors);
 const ribbon=width*.12;
 box(x+width*.44,y,.02,ribbon,depth,height+.008,'#e6c580','#dfbd78','#c19d58');
 box(x,y+depth*.43,height+.025,width,depth*.14,.009,'#edd39b','#dfbd78','#c19d58');
 christmasBow(p(x+width*.5,y+depth*.5,height+.05),.035);
}
function planter(x,y){
 shadow(x,y,.55,.55,.12);box(x+.12,y+.13,0,.31,.31,.44,'#d5b573','#aa8956','#8e7046');
 for(const [z,width,height] of [[.49,.52,1.03],[1.02,.41,.94],[1.52,.29,.88]]){
  const base=p(x+.275,y+.275,z),tip=p(x+.275,y+.275,z+height),half=unit()*width;
  ctx.fillStyle='#255c42';ctx.beginPath();ctx.moveTo(tip.x,tip.y);ctx.quadraticCurveTo(base.x+half*.48,base.y-half*.36,base.x+half,base.y);ctx.quadraticCurveTo(base.x,base.y+unit()*.13,base.x-half,base.y);ctx.quadraticCurveTo(base.x-half*.45,base.y-half*.36,tip.x,tip.y);ctx.fill();
  ctx.fillStyle='#1c4937';ctx.beginPath();ctx.moveTo(tip.x,tip.y);ctx.lineTo(base.x,base.y+unit()*.08);ctx.quadraticCurveTo(base.x-half*.6,base.y+unit()*.07,base.x-half,base.y);ctx.quadraticCurveTo(base.x-half*.45,base.y-half*.36,tip.x,tip.y);ctx.fill();
  ctx.strokeStyle='#c4a266';ctx.lineWidth=unit()*.015;ctx.beginPath();ctx.moveTo(base.x-half*.66,base.y-unit()*.19);ctx.quadraticCurveTo(base.x,base.y+unit()*.02,base.x+half*.68,base.y-unit()*.16);ctx.stroke();
  for(let j=0;j<5;j++){
   const t=j/4,q={x:base.x+(t-.5)*half*1.32,y:base.y-unit()*(.16+Math.abs(t-.5)*.19)};
   christmasBulb(q,.018);
   if(j%2===0){ctx.fillStyle=j===2?'#d9b86c':'#bd4d4d';ctx.beginPath();ctx.arc(q.x+unit()*.025,q.y+unit()*.09,unit()*.043,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff3d8aa';ctx.beginPath();ctx.arc(q.x+unit()*.014,q.y+unit()*.078,unit()*.011,0,Math.PI*2);ctx.fill()}
  }
 }
 christmasBow(p(x+.275,y+.275,2.42),.105);
 christmasPresent(x-.035,y+.33,.25,.22,.21,['#b7474b','#a1373c','#842d35']);
 christmasPresent(x+.27,y+.35,.25,.20,.30,['#52715a','#3b5945','#2b4938']);
}

function wreath(x,y,z,r=.28){
 const q=p(x,y,z);ctx.save();ctx.translate(q.x,q.y);ctx.transform(.86,.43,0,1,0,0);
 ctx.lineWidth=unit()*.095;ctx.strokeStyle='#315a40';ctx.beginPath();ctx.arc(0,0,unit()*r,0,Math.PI*2);ctx.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;christmasBulb({x:Math.cos(a)*unit()*r,y:Math.sin(a)*unit()*r},.017,i%3?'#ffe0a0':'#b94049')}
 ctx.restore();christmasBow(p(x,y,z-r),.08);
}
return Object.freeze({bulb:christmasBulb,bow:christmasBow,garland:christmasGarland,tree:planter,present:christmasPresent,wreath});
}
