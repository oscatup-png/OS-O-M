const fs=require("fs");const {JSDOM}=require("jsdom");
const dom=new JSDOM(fs.readFileSync("_light.html","utf8"),{runScripts:"dangerously",pretendToBeVisual:true});
const w=dom.window,doc=w.document;
w.HTMLCanvasElement.prototype.getContext=()=>({setTransform(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(){}});
w.HTMLCanvasElement.prototype.toDataURL=()=>"";
setTimeout(()=>{try{
  console.log("brava text:", doc.querySelector(".brava-text") && doc.querySelector(".brava-text").textContent);
  console.log("svg BRAVA present:", !!doc.querySelector(".brava-logo"));
  const e=doc.getElementById("equipamento"); e.value="UCAQ"; e.dispatchEvent(new w.Event("change"));
  console.log("op created:", doc.querySelectorAll("#opsBox .op").length);
  console.log("RESULT_OK");
}catch(err){console.log("ERR",err.message);}process.exit(0);},400);
