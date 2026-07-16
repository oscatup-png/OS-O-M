const fs=require("fs");const {JSDOM}=require("jsdom");
const dom=new JSDOM(fs.readFileSync("Boletim Catu.html","utf8"),{runScripts:"dangerously",pretendToBeVisual:true});
const w=dom.window,doc=w.document;
w.HTMLCanvasElement.prototype.getContext=()=>({setTransform(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(){}});
w.HTMLCanvasElement.prototype.toDataURL=()=>"";
const setV=(id,v)=>{const e=doc.getElementById(id);e.value=v;e.dispatchEvent(new w.Event("change"));};
const shown=(op,sel)=>{const el=op.querySelector(sel);return !!el && el.style.display!=="none";};
setTimeout(()=>{try{
  setV("equipamento","UCAQ"); setV("polo","Recôncavo");
  let op=doc.querySelector("#opsBox .op");
  console.log("op has Campo select:", !!op.querySelector(".opCampo"), "| Poço input:", !!op.querySelector(".opPocoNum"));
  // choose campo in op -> prefix
  const c=op.querySelector(".opCampo"); c.value="Aratu"; c.dispatchEvent(new w.Event("change"));
  console.log("op campo Aratu prefix:", op.querySelector(".opPocoPrefix").textContent);
  console.log("carreg row visible (UCAQ):", shown(op,'.pf[data-show=\"carreg\"]'));
  // UDMC: no carreg
  setV("equipamento","UDMC");
  let ud=doc.querySelector("#opsBox .op");
  console.log("UDMC carreg visible:", shown(ud,'.pf[data-show=\"carreg\"]'), "| udmc fields:", shown(ud,'.pf[data-show=\"udmc\"]'));
  // member sig pads exist inside Equipe section
  const equipeCard=[...doc.querySelectorAll(".card")].find(c=>/Equipe Perbras/.test(c.textContent));
  console.log("Equipe has sigPadM1:", !!equipeCard.querySelector("#sigPadM1"), "| sigPadM2:", !!equipeCard.querySelector("#sigPadM2"));
  console.log("membro1 is INPUT:", doc.getElementById("membro1").tagName);
  console.log("RESULT_OK");
}catch(e){console.log("ERR",e.message,e.stack);}process.exit(0);},400);
