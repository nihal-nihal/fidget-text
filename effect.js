const phrase='Happy Birthday';
c.font='700 34px system-ui';
let cursor=(380-c.measureText(phrase).width)/2;
const letters=Array.from(phrase,ch=>{
  const w=c.measureText(ch).width;cursor+=w;return {x:cursor-w/2,ch,z:0,v:0};
});
run(380,520,dt=>{
  for(const p of letters){
    const d=p.x-pointer.x;
    const target=pointer.down?exp(-d*d/480):0;
    const h=dt/3;
    for(let k=0;k<3;k++){p.v+=(450*(target-p.z)-23*p.v)*h;p.z+=p.v*h}
  }
  for(const p of [...letters].sort((a,b)=>a.z-b.z)){
    const z=clamp(p.z,0,1.14);
    text(p.ch,p.x,260-28*z,34+22*z,'rgb(255,'+(255-73*z)+','+(255-180*z)+')',700);
  }
},()=>{});
