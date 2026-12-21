// Usage: node render.cjs scene.js spec.json master.mp4 [mix.wav]
const {createCanvas}=require('@napi-rs/canvas');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
const path=require('node:path');
async function run() {
  const [scene,json,out,mix] = process.argv.slice(2);
  const spec=JSON.parse(fs.readFileSync(json,'utf8'));
  const {frames,width,height,fps}=spec;
  if (!out || fs.existsSync(out) || ![frames,width,height].every(x=>Number.isInteger(x)&&x>0)
      || width%2 || height%2 || !!spec.audio!==!!mix) throw Error('Check output path, dimensions, frames and mix');
  const canvas=createCanvas(width,height);
  const film=require(path.resolve(scene))(canvas);
  await film.ready;
  const [n,d=1]=String(fps).split('/').map(Number);
  if(film.W!==width||film.H!==height||film.N!==frames||Math.abs(film.F-n/d)>1e-6||!(n/d>0))
    throw Error('Scene and spec differ');
  let proc;
  try {
    const args=['-v','error','-n','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0'];
    if(mix) args.push('-i',mix,'-map','0:v','-map','1:a:0','-c:a','aac','-b:a','256k');
    proc=spawn('ffmpeg',[...args,'-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
    const done=once(proc,'close');
    proc.stdin.on('error',()=>{});
    for(let i=0;i<frames;i++){
      film.drawFrame(i);
      const png=canvas.toBuffer('image/png');
      await new Promise((resolve,reject)=>proc.stdin.write(png,e=>e?reject(e):resolve()));
    }
    proc.stdin.end();
    if((await done)[0]!==0) throw Error('Encode failed');
  } finally {
    if(proc && proc.exitCode===null) proc.kill();

  }
}
run().catch(e=>{console.error(e);process.exitCode=1});
