const fs=require("fs");const {JSDOM}=require("jsdom");
process.stdout.write("start\n");
const dom=new JSDOM(fs.readFileSync("_light.html","utf8"),{runScripts:"dangerously",pretendToBeVisual:true});
const w=dom.window,doc=w.document;
w.HTMLCanvasElement.prototype.getContext=()=>({setTransform(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(){}});
w.HTMLCanvasElement.prototype.toDataURL=()=>"";
process.stdout.write("constructed\n");
setTimeout(()=>{ process.stdout.write("init-done\n"); process.exit(0); }, 300);
