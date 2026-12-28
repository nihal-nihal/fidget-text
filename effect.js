// Each letter has its own rotational spring, height and release velocity.
const word='Fidget';
const letters=Array.from(word,(_,i)=>({x:65+i*50,y:0,v:0,r:0,w:0}));
let previous=0;
run(380,500,(dt,t)=>{
  letters.forEach((p,i)=>{
    const d=pointer.x-p.x,weight=pointer.down?exp(-d*d/2600):0;
    const target=clamp(pointer.y-250,-116,116)*weight-30*weight;
    const rotation=-d*.013*weight;
    for(let k=0;k<3;k++){
      const h=dt/3;
      p.v+=((target-p.y)*210-11*p.v)*h;p.y+=p.v*h;
      p.w+=((rotation-p.r)*170-10*p.w)*h;p.r+=p.w*h;
    }
    c.save();c.translate(p.x,250+p.y);c.rotate(p.r);
    c.scale(.92+weight*.12,1+weight*.24);
    text(word[i],0,0,82,'hsl('+(234+i*8)+' '+(12+weight*70)+'% '+(13+weight*42)+'%)',850);
    c.restore();
    dot(p.x,410,2+weight*3,weight>.2?'#7159ec':'#d2d0c9');
  });
},(type,x)=>{
  if(type==='start')previous=x;
  if(type!=='end'){
    for(const p of letters){
      if((p.x-x)*(p.x-previous)<=0||abs(x-p.x)<22&&type==='start'){
        p.v=-420;p.w=clamp((x-previous)*.45,-9,9);
      }
    }
    previous=x;
  }
});
