function createScene(c) {
// REPLACE this entire example block with custom artwork and production timing.
const W=320,H=180,N=24,F=24,track='';
const ctx=c.getContext('2d');
c.width=W;c.height=H;
const ready=Promise.resolve();
const drawFrame=i=>{
  ctx.fillStyle='#121623';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ff6232';ctx.beginPath();ctx.arc(30+250*i/(N-1),130-90*Math.sin(Math.PI*i/(N-1)),18,0,2*Math.PI);ctx.fill();
};

return {W,H,N,F,track,ready,drawFrame};
}
if(typeof module!=='undefined') module.exports=createScene;
