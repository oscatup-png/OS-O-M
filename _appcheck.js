
(function(){
  const LOGO="x";
  const $ = s => document.querySelector(s);
  const DRAFT_KEY = "boletim_catu_draft_v6";

  const CAMPOS = {
    "Rio Ventura": [["Água Grande","AG"],["Bonsucesso","BSU"],["Pedrinhas","PDR"],["Pojuca Central","PC"],["Rio Pojuca","RPJ"]],
    "Recôncavo": [["Aratu","A"],["Candeias","C"],["Cexis","CX"],["Dom João","DJ"],["HBV","HBV"],["NRR","NRR"],["Socorro","SC"],["Mapele","MP"],["Massuí","MUI"],["São Domingos","SDS"],["Muribeca","MRB"]]
  };
  const EQUIP_UNITS = {
    "Bomba de lama":["BL 01","BL 02"], "Caldeira":["GV"],
    "UCAQ":["UN PB-01","UN PB-02","UN PB-05","UN PB-07"], "UCOQ":["UN PB-01","UN PB-02","UN PB-07"], "UDMC":["Faca 01"]
  };
  const OPERACOES = {
    "Bomba de lama":["Anular","Coluna","Linha","Teste Hidrostático"],
    "UCAQ":["Anular","Coluna","Linha","Teste Hidrostático"],
    "UCOQ":["Anular","Coluna","Linha","Teste Hidrostático"],
    "Caldeira":["Anular","Vaso","Linha","Tanque","Limpeza"],
    "UDMC":["Checamento de coluna"]
  };
  const EQUIP_VIEW = {
    "Bomba de lama": { pressao:true,  volumes:true,  temp:false, local:true,  udmc:false, aguardar:true,  carreg:true  },
    "UCAQ":          { pressao:true,  volumes:true,  temp:true,  local:true,  udmc:false, aguardar:true,  carreg:true  },
    "UCOQ":          { pressao:true,  volumes:true,  temp:true,  local:true,  udmc:false, aguardar:true,  carreg:true  },
    "Caldeira":      { pressao:false, volumes:false, temp:true,  local:true,  udmc:false, aguardar:true,  carreg:true  },
    "UDMC":          { pressao:false, volumes:false, temp:false, local:false, udmc:true,  aguardar:false, carreg:false }
  };
  const VIEW_DEFAULT = { pressao:false, volumes:true, temp:true, local:true, udmc:false, aguardar:false, carreg:true };
  function viewFor(eq){ return EQUIP_VIEW[eq] || VIEW_DEFAULT; }

  const EQUIP_CHECK = {
    "UCAQ": [
      {title:"Descrição do item a ser verificado", type:"ARNA", items:[
        {n:1,q:"Existência e fixação da proteção no eixo de acionamento da bomba Kobe"},
        {n:2,q:"Existência e fixação adequada da proteção no eixo da bomba Viking (UCOQ) / Centrífuga (UCAQ)"},
        {n:3,q:"Existência e fixação adequada da proteção no eixo do soprador do aquecedor"},
        {n:4,q:"Existência e fixação adequada da proteção no eixo cardan entre a tomada de força do caminhão e a bomba hidráulica"}
      ]},
      {title:"Recomendações gerais de segurança", type:"SN", items:[
        {n:5,q:"Foi verificado se a válvula de alívio de pressão (PSV) do equipamento está calibrada? (validade)"},
        {n:6,q:"Foi verificado se os manômetros e termômetro do equipamento estão calibrados? (validade)"},
        {n:7,q:"Foi verificado se o tanque de fluido do equipamento (UCOQ) está inspecionado? (validade do CIPP)"},
        {n:8,q:"Estão utilizando os EPIs necessários, inclusive máscara para gases se necessário?"},
        {n:9,q:"Foi verificado a pressão, integridade do lacre e estado geral dos extintores? (validade da inspeção)"},
        {n:10,q:"A Unidade Operacional está sem vazamentos?"}
      ]}
    ],
    "Bomba de lama": [
      {title:"Verificação da unidade/equipamento", type:"ARNA", items:[
        {n:1,q:"Existência e fixação adequada da proteção no eixo cardan entre motor e bomba de lama"}
      ]},
      {title:"Recomendações gerais de segurança", type:"SN", items:[
        {n:2,q:"Foi verificado se a válvula de alívio de pressão (PSV) do equipamento está calibrada? (validade)"},
        {n:3,q:"Foi verificado se os manômetros do equipamento estão calibrados? (validade)"},
        {n:4,q:"Estão utilizando os EPIs necessários, inclusive máscara para gases se necessário?"},
        {n:5,q:"Foi verificado a pressão, integridade do lacre e estado geral dos extintores? (validade da inspeção)"},
        {n:6,q:"A Unidade Operacional está sem vazamentos?"}
      ]}
    ],
    "UDMC": [
      {title:"Itens para verificação", type:"ARNA", items:[
        {n:1,q:"Existência e fixação da grade de proteção no caminhão"},
        {n:2,q:"Existência e fixação adequada da proteção da manivela do carretel"},
        {n:3,q:"Existência e fixação adequada da proteção do Operador do guincho"}
      ]}
    ],
    "Caldeira": [
      {title:"Descrição do item a ser verificado", type:"ARNA", items:[
        {n:1,q:"Existência e fixação da Proteção de correias de acionamento do soprador, bomba d'água triplex e polias do motor."}
      ]}
    ]
  };
  EQUIP_CHECK["UCOQ"] = EQUIP_CHECK["UCAQ"];

  const OP_CHECK = {
    "UCAQ": [
      {title:"Recomendações de segurança e preparação p/ o início da injeção de óleo/água/n-parafina", type:"SN", items:[
        {n:"A",q:"Foi autorizada a operação na instalação envolvida?"},
        {n:"B",q:"O veículo está posicionado corretamente? (mínimo de 10 metros do poço)"},
        {n:"C",q:"Foi verificado a existência de vazamentos (gases/outros) na área do poço?"},
        {n:"D",q:"Foi verificado que não existem outras atividades sendo executadas no local que possam interferir na operação?"},
        {n:"E",q:"A mangueira de injeção foi totalmente desenrolada e devidamente ancorada (algema de segurança) no local de operação?"},
        {n:"F",q:"Confirmada a despressurização do sistema, antes da abertura dos pontos de injeção?"}
      ]}
    ],
    "UDMC": [
      {title:"Recomendações de segurança e preparação para início da operação", type:"SN", items:[
        {n:"A",q:"Foi autorizada a operação na instalação envolvida?"},
        {n:"B",q:"O veículo está posicionado corretamente?"},
        {n:"C",q:"Foi verificado a existência de vazamentos (gases / outros) na área do poço?"},
        {n:"D",q:"Foi sinalizado corretamente a área onde será feita a operação?"},
        {n:"E",q:"Foi verificado que não existem outras atividades sendo executadas no local que possam interferir na operação?"},
        {n:"F",q:"Estão utilizando os EPIs necessários, inclusive cinto de segurança para subir no mastro?"},
        {n:"G",q:"Foi verificado se o suporte da polia da boca de poço está em bom estado e se foi bem fixado na árvore de natal?"},
        {n:"H",q:"Foi verificado o estado dos degraus do mastro lubrificador, antes de subir no mesmo (caso necessário)?"},
        {n:"I",q:"Foi verificado o estado dos degraus e fixação da escada de acesso a carroceria do caminhão?"}
      ]}
    ],
    "Caldeira": [
      {title:"Recomendações gerais de segurança", type:"SN", items:[
        {n:"A",q:"Foi autorizada a operação na instalação envolvida?"},
        {n:"B",q:"Foi verificado se o poço está programado para teste?"},
        {n:"C",q:"O veículo está posicionado corretamente? (mínimo 10 metros do poço)"},
        {n:"D",q:"Foi verificada a existência de vazamento (gases/outros) na área de poço?"},
        {n:"E",q:"Foi verificada se a válvula do equipamento está calibrada?"},
        {n:"F",q:"Foi verificado se os manômetros e termômetro do equipamento estão calibrados?"},
        {n:"G",q:"Foi verificado que não existem outras atividades sendo executadas no local que possam interferir na operação?"},
        {n:"H",q:"Está utilizando os EPIs necessários, inclusive máscara para gases se necessário?"}
      ]},
      {title:"Preparação para o início de injeção de vapor", type:"SN", items:[
        {n:1,q:"A mangueira foi ancorada?"},
        {n:2,q:"O sistema (equipamento) está sem vazamento?"},
        {n:3,q:"Confirmada a despressurização do sistema, antes da abertura da câmara de PIG ou outros pontos de injeção?"}
      ]}
    ],
    "Bomba de lama": [
      {title:"Recomendações de segurança p/ início da injeção de óleo/água/n-parafina", type:"SN", items:[
        {n:"A",q:"Foi autorizada a operação na instalação envolvida?"},
        {n:"B",q:"O veículo está posicionado corretamente? (mínimo de 8 metros do poço)"},
        {n:"C",q:"Foi verificado a existência de vazamentos (gases/outros) na área do poço?"},
        {n:"D",q:"Foi verificado que não existem outras atividades sendo executadas no local que possam interferir na operação?"},
        {n:"E",q:"A mangueira de injeção foi totalmente desenrolada e devidamente ancorada (algema de segurança) no local de operação?"},
        {n:"F",q:"Foi feito o correto alinhamento das válvulas das linhas do poço para executar a operação?"},
        {n:"G",q:"O sistema de bombeio do poço foi corretamente desligado? (Deslocamento de PIG / Teste de Coluna / Amortecimento de Poços)"},
        {n:"H",q:"Foi realizada a dupla verificação do desligamento junto ao operador de campo? (Deslocamento de PIG / Teste de Coluna / Amortecimento de Poços)"},
        {n:"I",q:"Confirmada a despressurização do sistema, antes da abertura dos pontos de injeção?"}
      ]},
      {title:"Recomendações de segurança p/ finalização da injeção de óleo/água/n-parafina", type:"SN", items:[
        {n:"J",q:"Confirmada a despressurização do sistema, antes dos procedimentos de finalização?"},
        {n:"L",q:"Foi realizada a correta desconexão da mangueira de injeção?"},
        {n:"M",q:"Foi verificado a existência de vazamentos?"},
        {n:"N",q:"Foi feito o correto alinhamento das válvulas das linhas do poço para finalizar a operação (normalização)?"},
        {n:"O",q:"O sistema de bombeio do poço foi corretamente desligado? (Deslocamento de PIG / Teste de Coluna / Amortecimento de Poços)"},
        {n:"P",q:"Foi realizada a dupla verificação do desligamento junto ao operador de campo? (Deslocamento de PIG / Teste de Coluna / Amortecimento de Poços)"}
      ]}
    ]
  };
  OP_CHECK["UCOQ"] = OP_CHECK["UCAQ"];

  function opFieldsHTML(){
    return `
      <div class="chk-group">Parâmetros da operação</div>
      <div class="grid2 pf" data-show="pressao">
        <div class="field"><label>Pressão Máx. (PSI)</label><input type="number" inputmode="decimal" data-f="pressaoMax" placeholder="Ex: 1200"></div>
        <div class="field"><label>Pressão Mín. (PSI)</label><input type="number" inputmode="decimal" data-f="pressaoMin" placeholder="Ex: 300"></div>
      </div>
      <div class="grid2 pf" data-show="volumes">
        <div class="field"><label>Volume Injetado (bbl)</label><input type="number" inputmode="decimal" data-f="volInjetado" placeholder="Ex: 120"></div>
        <div class="field"><label>Volume do Carregamento (bbl) <span class="opt">(opcional)</span></label><input type="number" inputmode="decimal" data-f="volCarreg" placeholder="Ex: 200"></div>
      </div>
      <div class="grid2 pf" data-show="udmc">
        <div class="field"><label>Profundidade (m)</label><input type="number" inputmode="decimal" data-f="profundidade" placeholder="Ex: 1800"></div>
        <div class="field"><label>Diâmetro da coluna (Pol)</label><input type="text" data-f="diametro" placeholder="Ex: 2 3/8&quot;" autocomplete="off"></div>
      </div>
      <div class="field pf" data-show="temp"><label>Temperatura média (°C) <span class="opt">(opcional)</span></label><input type="number" inputmode="decimal" data-f="tempMedia" placeholder="Ex: 60"></div>
      <div class="field pf" data-show="local"><label>Local do carregamento</label><input type="text" data-f="localCarreg" placeholder="Ex: Base Catu" autocomplete="off"></div>
      <div class="grid2 pf" data-show="carreg">
        <div class="field"><label>Hora início do carregamento</label><input type="time" data-f="horaCarregIni"></div>
        <div class="field"><label>Hora fim do carregamento</label><input type="time" data-f="horaCarregFim"></div>
      </div>
      <div class="grid2 pf" data-show="always">
        <div class="field"><label>Início de operação</label><input type="time" data-f="horaInicio"></div>
        <div class="field"><label>Término da operação</label><input type="time" data-f="horaTermino"></div>
      </div>
      <div class="grid2 pf" data-show="always">
        <div class="field"><label>Hora de chegada</label><input type="time" data-f="horaChegada"></div>
        <div class="field"><label>Hora de saída</label><input type="time" data-f="horaSaida"></div>
      </div>
      <div class="grid2 pf" data-show="aguardar">
        <div class="field"><label>Hora início aguardando</label><input type="time" data-f="horaAguardIni"></div>
        <div class="field"><label>Hora fim aguardando</label><input type="time" data-f="horaAguardFim"></div>
      </div>
      <div class="field pf" data-show="always"><label>KM rodados <span class="opt">(opcional)</span></label><input type="number" inputmode="numeric" data-f="kmRodados" placeholder="Ex: 85"></div>
      <div class="field pf" data-show="always"><label>Observações <span class="opt">(opcional)</span></label><textarea data-f="observacoes" placeholder="Registre aqui observações relevantes..."></textarea></div>
    `;
  }

  try{ $("#logoImg").src = LOGO; }catch(e){}
  function todayISO(){ const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  if(!$("#data").value) $("#data").value = todayISO();
  function show(sel,on){ const el=$(sel); if(el) el.style.display = on ? "" : "none"; }

  // ---- Campos por Polo (usado pelas operações) ----
  function currentCampos(){ return CAMPOS[$("#polo").value] || []; }
  function prefixFor(campo){ const f=currentCampos().find(x=>x[0]===campo); return f?f[1]:""; }
  function populateOpCampo(sel, keep){
    const list=currentCampos(); sel.innerHTML="";
    const ph=document.createElement("option"); ph.value=""; ph.disabled=true;
    ph.textContent=list.length?"Selecione o campo":"Selecione o polo primeiro"; if(!keep) ph.selected=true; sel.appendChild(ph);
    list.forEach(function(c){ const o=document.createElement("option"); o.value=c[0]; o.textContent=c[0]; sel.appendChild(o); });
    if(keep && list.some(x=>x[0]===keep)) sel.value=keep; else sel.value="";
  }
  function updateOpPoco(w){
    const campo=w.querySelector(".opCampo").value; const pref=prefixFor(campo);
    const pfx=w.querySelector(".opPocoPrefix"); const num=w.querySelector(".opPocoNum");
    if(pref){ pfx.textContent=pref+"-"; num.disabled=false; num.placeholder="Número do poço"; }
    else{ pfx.textContent="—"; num.disabled=true; num.placeholder="Selecione o campo primeiro"; }
    updateOpPocoFull(w);
  }
  function opPocoFull(w){ const campo=w.querySelector(".opCampo").value; const pref=prefixFor(campo); const n=w.querySelector(".opPocoNum").value.trim(); return (pref&&n!=="")?pref+"-"+n:""; }
  function updateOpPocoFull(w){ const v=opPocoFull(w); const out=w.querySelector(".opPocoFull"); if(v){out.textContent="Poço: "+v;out.classList.add("on");}else{out.textContent="";out.classList.remove("on");} }
  function pocoFullFromParams(p){ const pref=prefixFor(p.campo||""); const n=(p.pocoNum||"").trim(); return (pref&&n!=="")?pref+"-"+n:""; }

  $("#polo").addEventListener("change", function(){
    $("#opsBox").querySelectorAll(".op").forEach(function(w){ const sel=w.querySelector(".opCampo"); populateOpCampo(sel, sel.value); updateOpPoco(w); });
    scheduleSave();
  });

  // ---- Checklist helpers ----
  function segOpts(type){ return type==="ARNA" ? [["A","Aprovado"],["R","Reprovado"],["NA","N/A"]] : [["S","Sim"],["N","Não"]]; }
  function setRowVal(row,v){
    row.dataset.val=v; const type=row.dataset.type;
    row.querySelectorAll(".seg button").forEach(function(b){
      b.classList.remove("on-y","on-n","on-na");
      if(b.dataset.v===v){ if(type==="ARNA") b.classList.add(v==="A"?"on-y":(v==="R"?"on-n":"on-na")); else b.classList.add(v==="S"?"on-y":"on-n"); }
    });
  }
  function renderChecklist(container, def){
    container.innerHTML="";
    if(!def||!def.length){ container.innerHTML='<div class="op-note">Sem checklist para este equipamento.</div>'; return; }
    def.forEach(function(group){
      const h=document.createElement("div"); h.className="chk-group"; h.textContent=group.title; container.appendChild(h);
      group.items.forEach(function(it){
        const row=document.createElement("div"); row.className="chk"; row.dataset.key=String(it.n); row.dataset.type=group.type;
        const top=document.createElement("div"); top.className="chk-top";
        top.innerHTML='<span class="chk-id">'+it.n+'</span><span class="chk-q"></span>';
        top.querySelector(".chk-q").textContent=it.q; row.appendChild(top);
        const seg=document.createElement("div"); seg.className="seg";
        segOpts(group.type).forEach(function(o){ const b=document.createElement("button"); b.type="button"; b.dataset.v=o[0]; b.innerHTML=o[0]+'<span class="lab">'+o[1]+'</span>'; seg.appendChild(b); });
        row.appendChild(seg); container.appendChild(row);
      });
    });
    container.addEventListener("click", function(e){ const b=e.target.closest(".seg button"); if(!b||!container.contains(b))return; setRowVal(b.closest(".chk"), b.dataset.v); scheduleSave(); });
  }
  function readChecklist(container){ const ans={}; container.querySelectorAll(".chk").forEach(function(row){ if(row.dataset.val) ans[row.dataset.key]=row.dataset.val; }); return ans; }
  function applyChecklist(container, ans){ if(!ans) return; container.querySelectorAll(".chk").forEach(function(row){ const v=ans[row.dataset.key]; if(v) setRowVal(row,v); }); }

  // ---- Equipamento ----
  function populateEquipUnits(keep){
    const sel=$("#equipUnidade"); const list=EQUIP_UNITS[$("#equipamento").value]||[]; sel.innerHTML="";
    const ph=document.createElement("option"); ph.value=""; ph.disabled=true; ph.textContent=list.length?"Selecione":"Selecione o equipamento primeiro"; if(!keep) ph.selected=true; sel.appendChild(ph);
    if(list.length){ sel.disabled=false; list.forEach(function(u){ const o=document.createElement("option"); o.value=u; o.textContent=u; sel.appendChild(o); }); if(keep&&list.indexOf(keep)>=0) sel.value=keep; else sel.value=""; }
    else{ sel.disabled=true; sel.value=""; }
  }
  function renderEquipCheck(ans){
    const eq=$("#equipamento").value; const def=EQUIP_CHECK[eq];
    show("#secEquipCheck", !!def);
    if(def){ renderChecklist($("#equipCheckBox"), def); if(ans) applyChecklist($("#equipCheckBox"), ans); }
    else $("#equipCheckBox").innerHTML="";
  }

  // ---- Operações ----
  let opSeq=0;
  function opTypeOptions(sel, keep){
    const list=OPERACOES[$("#equipamento").value]||[]; sel.innerHTML="";
    const ph=document.createElement("option"); ph.value=""; ph.disabled=true; ph.textContent="Selecione"; if(!keep) ph.selected=true; sel.appendChild(ph);
    list.forEach(function(op){ const o=document.createElement("option"); o.value=op; o.textContent=op; sel.appendChild(o); });
    if(keep && list.indexOf(keep)>=0) sel.value=keep; else sel.value="";
  }
  function applyOpVisibility(pf, v){ pf.querySelectorAll(".pf").forEach(function(el){ const k=el.dataset.show; el.style.display=(k==="always"||v[k])?"":"none"; }); }
  function makeOperation(data){
    const eq=$("#equipamento").value; if(!eq) return;
    const p=(data&&data.params)||{};
    opSeq++; const idx=opSeq;
    const wrap=document.createElement("div"); wrap.className="op";
    const head=document.createElement("div"); head.className="op-h";
    head.innerHTML='<span class="opn">Operação <span>#'+idx+'</span></span><button type="button" class="op-del">Remover</button>';
    const body=document.createElement("div"); body.className="op-b";

    const ft=document.createElement("div"); ft.className="field"; ft.innerHTML='<label>Operação</label>';
    const sel=document.createElement("select"); sel.className="opTipo"; ft.appendChild(sel); body.appendChild(ft);

    const fc=document.createElement("div"); fc.className="field"; fc.innerHTML='<label>Campo</label>';
    const selC=document.createElement("select"); selC.className="opCampo"; selC.setAttribute("data-f","campo"); fc.appendChild(selC); body.appendChild(fc);

    const fp=document.createElement("div"); fp.className="field";
    fp.innerHTML='<label>Poço</label><div class="poco-row"><span class="poco-prefix opPocoPrefix">—</span><input type="number" inputmode="numeric" class="opPocoNum" data-f="pocoNum" placeholder="Selecione o campo primeiro" disabled></div><span class="poco-full opPocoFull"></span>';
    body.appendChild(fp);

    const chk=document.createElement("div"); chk.className="opCheck"; body.appendChild(chk);
    const pf=document.createElement("div"); pf.className="opParams"; pf.innerHTML=opFieldsHTML(); body.appendChild(pf);

    wrap.appendChild(head); wrap.appendChild(body); $("#opsBox").appendChild(wrap);

    opTypeOptions(sel, data&&data.tipo);
    populateOpCampo(selC, p.campo);
    const pocoNumEl=fp.querySelector(".opPocoNum"); if(p.pocoNum!==undefined) pocoNumEl.value=p.pocoNum;
    updateOpPoco(wrap);
    renderChecklist(chk, OP_CHECK[eq]); if(data&&data.check) applyChecklist(chk, data.check);
    applyOpVisibility(pf, viewFor(eq));
    pf.querySelectorAll("[data-f]").forEach(function(el){ if(p[el.dataset.f]!==undefined) el.value=p[el.dataset.f]; });

    selC.addEventListener("change", function(){ updateOpPoco(wrap); scheduleSave(); });
    pocoNumEl.addEventListener("input", function(){ updateOpPocoFull(wrap); scheduleSave(); });
    sel.addEventListener("change", scheduleSave);
    head.querySelector(".op-del").addEventListener("click", function(){ wrap.remove(); renumberOps(); updateOpCount(); scheduleSave(); });
    updateOpCount();
  }
  function renumberOps(){ $("#opsBox").querySelectorAll(".op .opn span").forEach(function(s,i){ s.textContent="#"+(i+1); }); }
  function updateOpCount(){ const n=$("#opsBox").querySelectorAll(".op").length; $("#opCount").textContent=n+(n===1?" operação":" operações"); }
  function clearOps(){ $("#opsBox").innerHTML=""; opSeq=0; updateOpCount(); }
  function collectOps(){
    const arr=[];
    $("#opsBox").querySelectorAll(".op").forEach(function(w){
      const params={}; w.querySelectorAll("[data-f]").forEach(function(el){ params[el.dataset.f]=el.value; });
      arr.push({ tipo:w.querySelector(".opTipo").value, check:readChecklist(w.querySelector(".opCheck")), params:params });
    });
    return arr;
  }
  function updateOpsAvailability(){ const eq=$("#equipamento").value; $("#addOp").disabled=!eq; $("#opsHint").style.display=eq?"none":""; }
  $("#addOp").addEventListener("click", function(){ if($("#equipamento").value){ makeOperation(); scheduleSave(); } });
  function onEquipChange(){ populateEquipUnits(); renderEquipCheck(); clearOps(); updateOpsAvailability(); if($("#equipamento").value) makeOperation(); }
  $("#equipamento").addEventListener("change", function(){ onEquipChange(); scheduleSave(); });

  // ---- Membros ----
  function updateMemberNames(){ $("#m1name").textContent=$("#membro1").value?"— "+$("#membro1").value:""; $("#m2name").textContent=$("#membro2").value?"— "+$("#membro2").value:""; }
  $("#membro1").addEventListener("input", updateMemberNames);
  $("#membro2").addEventListener("input", updateMemberNames);

  // ---- Assinaturas ----
  function makeSigPad(sfx){
    const pad=$("#sigPad"+sfx), canvas=$("#sigCanvas"+sfx), ctx=canvas.getContext("2d");
    const hint=$("#sigHint"+sfx), status=$("#sigStatus"+sfx);
    let drawing=false,last=null,has=false;
    function fit(){ const r=pad.getBoundingClientRect(); const dpr=window.devicePixelRatio||1; const prev=has?canvas.toDataURL():null;
      canvas.width=Math.round(r.width*dpr); canvas.height=Math.round(r.height*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.lineWidth=2.4;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#16202c";
      if(prev){ const im=new Image(); im.onload=function(){ ctx.drawImage(im,0,0,r.width,r.height); }; im.src=prev; } }
    function pos(e){ const r=canvas.getBoundingClientRect(); const t=e.touches?e.touches[0]:e; return {x:t.clientX-r.left,y:t.clientY-r.top}; }
    function mark(){ has=true; hint.style.opacity="0"; status.textContent="Assinado"; status.classList.add("ok"); }
    function start(e){ e.preventDefault(); drawing=true; last=pos(e); if(!has)mark(); }
    function move(e){ if(!drawing)return; e.preventDefault(); const p=pos(e); ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke(); last=p; }
    function end(){ if(drawing){ drawing=false; scheduleSave(); } }
    canvas.addEventListener("pointerdown",start); canvas.addEventListener("pointermove",move); window.addEventListener("pointerup",end);
    canvas.addEventListener("touchstart",start,{passive:false}); canvas.addEventListener("touchmove",move,{passive:false}); window.addEventListener("touchend",end);
    function clear(){ ctx.clearRect(0,0,canvas.width,canvas.height); has=false; hint.style.opacity=""; status.textContent="Pendente"; status.classList.remove("ok"); }
    $("#sigClear"+sfx).addEventListener("click", function(){ clear(); scheduleSave(); });
    function restore(url){ const im=new Image(); im.onload=function(){ const r=pad.getBoundingClientRect(); ctx.drawImage(im,0,0,r.width,r.height); mark(); }; im.src=url; }
    setTimeout(fit,60);
    return { fit:fit, clear:clear, restore:restore, dataURL:function(){ return has?canvas.toDataURL("image/png"):""; }, get has(){ return has; } };
  }
  const padCli=makeSigPad(""), padM1=makeSigPad("M1"), padM2=makeSigPad("M2");
  window.addEventListener("resize", function(){ setTimeout(function(){ padCli.fit(); padM1.fit(); padM2.fit(); },80); });

  // ---- Toast ----
  let toastT=null;
  function toast(msg, err){ const t=$("#toast"); t.textContent=msg; t.classList.toggle("err",!!err); t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(function(){ t.classList.remove("show"); },2600); }

  // ---- Coleta / aplica ----
  const GLOBAL_IDS=["data","polo","equipamento","equipUnidade","membro1","membro2","clienteAssin","matricula"];
  const GLOBAL_SIMPLE=["data","membro1","membro2","clienteAssin","matricula"];
  function collect(){
    const d={};
    GLOBAL_IDS.forEach(function(id){ const el=$("#"+id); if(el) d[id]=el.value; });
    d.equipCheck = $("#secEquipCheck").style.display!=="none" ? readChecklist($("#equipCheckBox")) : {};
    d.operacoes = collectOps();
    d.assinatura=padCli.dataURL(); d.assinaturaM1=padM1.dataURL(); d.assinaturaM2=padM2.dataURL();
    return d;
  }
  function apply(d){
    GLOBAL_SIMPLE.forEach(function(id){ const el=$("#"+id); if(el && d[id]!==undefined) el.value=d[id]; });
    if(d.polo!==undefined) $("#polo").value=d.polo;
    if(d.equipamento!==undefined) $("#equipamento").value=d.equipamento;
    populateEquipUnits(d.equipUnidade);
    renderEquipCheck(d.equipCheck);
    updateOpsAvailability();
    clearOps();
    if(d.operacoes && d.operacoes.length) d.operacoes.forEach(function(op){ makeOperation(op); });
    else if($("#equipamento").value) makeOperation();
    updateMemberNames();
    padCli.clear(); padM1.clear(); padM2.clear();
    if(d.assinatura) padCli.restore(d.assinatura);
    if(d.assinaturaM1) padM1.restore(d.assinaturaM1);
    if(d.assinaturaM2) padM2.restore(d.assinaturaM2);
  }

  // ---- Salvar / carregar ----
  const Store={
    set:function(v){ try{ localStorage.setItem(DRAFT_KEY, JSON.stringify(v)); return true; }catch(e){ return false; } },
    get:function(){ try{ const s=localStorage.getItem(DRAFT_KEY); return s?JSON.parse(s):null; }catch(e){ return null; } },
    del:function(){ try{ localStorage.removeItem(DRAFT_KEY); }catch(e){} }
  };
  let saveT=null;
  function scheduleSave(){ clearTimeout(saveT); saveT=setTimeout(function(){ if(Store.set(collect())){ const dot=$("#autosaveDot"); dot.classList.add("on"); setTimeout(function(){ dot.classList.remove("on"); },1400); } },500); }
  document.addEventListener("input", scheduleSave); document.addEventListener("change", scheduleSave);

  $("#btnDraft").addEventListener("click", function(){ if(Store.set(collect())) toast("Rascunho salvo neste aparelho"); else toast("Não foi possível salvar",true); });
  $("#btnLoad").addEventListener("click", function(){ const d=Store.get(); if(d){ apply(d); toast("Rascunho carregado"); } else toast("Nenhum rascunho salvo",true); });
  $("#btnClear").addEventListener("click", function(){
    if(!confirm("Limpar todos os campos deste boletim?")) return;
    document.querySelectorAll("select").forEach(function(s){ s.selectedIndex=0; });
    ["clienteAssin","matricula","membro1","membro2"].forEach(function(id){ const el=$("#"+id); if(el) el.value=""; });
    padCli.clear(); padM1.clear(); padM2.clear();
    populateEquipUnits(); renderEquipCheck(); clearOps(); updateOpsAvailability(); updateMemberNames();
    $("#data").value=todayISO(); Store.del(); toast("Tudo limpo");
  });

  (function(){
    const d=Store.get();
    if(d){ apply(d); }
    else { populateEquipUnits(); renderEquipCheck(); updateOpsAvailability(); updateMemberNames(); }
  })();

  // ---- Duração ----
  function durMin(t1,t2){ if(!t1||!t2) return null; const a=t1.split(":"),b=t2.split(":"); if(a.length<2||b.length<2) return null; let m1=parseInt(a[0],10)*60+parseInt(a[1],10); let m2=parseInt(b[0],10)*60+parseInt(b[1],10); if(isNaN(m1)||isNaN(m2)) return null; let dd=m2-m1; if(dd<0) dd+=1440; return dd; }
  function durStr(t1,t2){ const dd=durMin(t1,t2); if(dd==null) return ""; const h=Math.floor(dd/60), m=dd%60; return (h>0?(h+"h "):"")+(String(m).padStart(h>0?2:1,"0"))+"min"; }

  // ---- PDF ----
  function fmtDate(iso){ if(!iso) return "-"; const p=iso.split("-"); return p.length===3?(p[2]+"/"+p[1]+"/"+p[0]):iso; }
  function generatePDF(){
    if(!window.jspdf || !window.jspdf.jsPDF){ toast("Biblioteca PDF não carregou (sem internet?)",true); return; }
    const jsPDF = window.jspdf.jsPDF;
    const doc=new jsPDF({unit:"mm",format:"a4"});
    const W=210, M=14; let y=16;
    const BRAND=[26,137,253], NAVY=[10,44,82], INK=[22,32,44], SOFT=[90,102,117], LINE=[210,218,230], GREEN=[31,146,84], RED=[210,54,43];
    const g=function(id){ const el=$("#"+id); return el?el.value:""; };
    const eq=g("equipamento"), unid=g("equipUnidade");

    try{ const li=new Image(); li.src=LOGO; const lc=document.createElement("canvas"); lc.width=li.width||360; lc.height=li.height||150; lc.getContext("2d").drawImage(li,0,0); doc.addImage(lc.toDataURL("image/png"),"PNG",M,9,26,26*(lc.height/lc.width)); }catch(e){}
    doc.setFont("helvetica","bold"); doc.setFontSize(14); doc.setTextColor(14,111,214); doc.text("OS O&M", M+29, 19);
    doc.setFont("helvetica","bold"); doc.setFontSize(13); doc.setTextColor(NAVY[0],NAVY[1],NAVY[2]); doc.text("Brava Energia", W-M, 19, {align:"right"});
    // título + separador com equipamento
    let title="BOLETIM DIÁRIO DE OPERAÇÕES";
    if(eq){ title += " - " + eq + (unid?(" / "+unid):""); }
    let fs=16; doc.setFont("helvetica","bold"); doc.setTextColor(NAVY[0],NAVY[1],NAVY[2]); doc.setFontSize(fs);
    while(doc.getTextWidth(title) > (W-2*M-2) && fs>9){ fs-=0.5; doc.setFontSize(fs); }
    doc.text(title, W/2, 42, {align:"center"});
    y=46; doc.setDrawColor(BRAND[0],BRAND[1],BRAND[2]); doc.setLineWidth(0.8); doc.line(M,y,W-M,y); y+=8;

    function checkBreak(h){ if(y+h>285){ doc.addPage(); y=18; } }
    function section(t){ checkBreak(14); doc.setFillColor(NAVY[0],NAVY[1],NAVY[2]); doc.rect(M,y-4.5,W-2*M,7,"F"); doc.setFont("helvetica","bold"); doc.setFontSize(9.5); doc.setTextColor(255,255,255); doc.text(t.toUpperCase(), M+2.5, y); y+=8; }
    function row(label,val){
      const lines=doc.splitTextToSize((val==null||val==="")?"-":String(val), W-2*M);
      checkBreak(11+lines.length*5);
      doc.setFont("helvetica","bold"); doc.setFontSize(8.5); doc.setTextColor(SOFT[0],SOFT[1],SOFT[2]); doc.text(label.toUpperCase(), M, y);
      doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(INK[0],INK[1],INK[2]); doc.text(lines, M, y+5);
      const lineY=y+5+(lines.length-1)*5+4; doc.setDrawColor(LINE[0],LINE[1],LINE[2]); doc.setLineWidth(0.2); doc.line(M,lineY,W-M,lineY); y=lineY+6;
    }
    function two(l1,v1,l2,v2){
      checkBreak(16); const colW=(W-2*M)/2;
      doc.setFont("helvetica","bold"); doc.setFontSize(8.5); doc.setTextColor(SOFT[0],SOFT[1],SOFT[2]); doc.text(l1.toUpperCase(), M, y); doc.text(l2.toUpperCase(), M+colW, y);
      doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(INK[0],INK[1],INK[2]);
      doc.text((v1==null||v1==="")?"-":String(v1), M, y+5); doc.text((v2==null||v2==="")?"-":String(v2), M+colW, y+5);
      const lineY=y+5+4; doc.setDrawColor(LINE[0],LINE[1],LINE[2]); doc.setLineWidth(0.2); doc.line(M,lineY,W-M,lineY); y=lineY+6;
    }
    function timeRow(label,t1,t2,wait){
      checkBreak(16);
      doc.setFont("helvetica","bold"); doc.setFontSize(8.5); doc.setTextColor(SOFT[0],SOFT[1],SOFT[2]); doc.text(label.toUpperCase(), M, y);
      const dur=durStr(t1,t2); const col=wait?RED:SOFT;
      doc.setFont("helvetica","bold"); doc.setFontSize(8.5); doc.setTextColor(col[0],col[1],col[2]); doc.text(dur?("Duração: "+dur):"—", W-M, y, {align:"right"});
      doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(INK[0],INK[1],INK[2]); doc.text(((t1||"-")+"  -  "+(t2||"-")), M, y+5);
      const lineY=y+5+4; doc.setDrawColor(LINE[0],LINE[1],LINE[2]); doc.setLineWidth(0.2); doc.line(M,lineY,W-M,lineY); y=lineY+6;
    }
    const VLAB={A:"Aprovado",R:"Reprovado",NA:"N/A",S:"Sim",N:"Não"};
    function chkGroupTitle(t){ const l=doc.splitTextToSize(t.toUpperCase(), W-2*M); checkBreak(l.length*4+3); doc.setFont("helvetica","bold"); doc.setFontSize(8); doc.setTextColor(NAVY[0],NAVY[1],NAVY[2]); doc.text(l, M, y); y+=l.length*4+1.5; }
    function chkLine(n,q,val){ const label=n+". "+q; const lines=doc.splitTextToSize(label, W-2*M-30); checkBreak(lines.length*4.2+3); doc.setFont("helvetica","normal"); doc.setFontSize(8.6); doc.setTextColor(INK[0],INK[1],INK[2]); doc.text(lines, M, y); const col=(val==="A"||val==="S")?GREEN:((val==="R"||val==="N")?RED:SOFT); doc.setFont("helvetica","bold"); doc.setTextColor(col[0],col[1],col[2]); doc.text(val?VLAB[val]:"-", W-M, y, {align:"right"}); y += lines.length*4.2 + 2.4; }
    function renderCheckPDF(def, ans){ if(!def) return; def.forEach(function(grp){ chkGroupTitle(grp.title); grp.items.forEach(function(it){ chkLine(it.n, it.q, ans?ans[String(it.n)]:""); }); }); }

    section("Identificação");
    two("Data", fmtDate(g("data")), "Polo", g("polo"));
    two("Equipamento", eq, "Identificação do equip.", unid);

    if(EQUIP_CHECK[eq]){ section("Checklist do Equipamento — "+eq); renderCheckPDF(EQUIP_CHECK[eq], readChecklist($("#equipCheckBox"))); y+=2; }

    const ops=collectOps(); const v=viewFor(eq);
    ops.forEach(function(op,i){
      section("Operação #"+(i+1)+(op.tipo?" - "+op.tipo:""));
      const p=op.params||{};
      two("Campo", p.campo, "Poço", pocoFullFromParams(p));
      renderCheckPDF(OP_CHECK[eq], op.check);
      chkGroupTitle("Parâmetros da operação");
      if(v.pressao) two("Pressão Máx. (PSI)", p.pressaoMax, "Pressão Mín. (PSI)", p.pressaoMin);
      if(v.volumes) two("Volume Injetado (bbl)", p.volInjetado, "Volume Carregamento (bbl)", p.volCarreg);
      if(v.udmc) two("Profundidade (m)", p.profundidade, "Diâmetro da coluna (Pol)", p.diametro);
      if(v.temp) row("Temperatura média (°C)", p.tempMedia);
      if(v.local) row("Local do carregamento", p.localCarreg);
      if(v.carreg) timeRow("Carregamento (início / fim)", p.horaCarregIni, p.horaCarregFim, false);
      timeRow("Operação (início / término)", p.horaInicio, p.horaTermino, false);
      timeRow("Chegada / Saída", p.horaChegada, p.horaSaida, false);
      if(v.aguardar) timeRow("Aguardando (início / fim)", p.horaAguardIni, p.horaAguardFim, true);
      row("KM rodados", p.kmRodados);
      row("Observações", p.observacoes);
      y+=2;
    });

    function drawSig(label,pad){ checkBreak(40); doc.setFont("helvetica","bold"); doc.setFontSize(8.5); doc.setTextColor(SOFT[0],SOFT[1],SOFT[2]); doc.text(label.toUpperCase(), M, y); if(pad.has){ try{ doc.addImage(pad.dataURL(),"PNG",M,y+2,70,26); }catch(e){} y+=30; } else{ doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(INK[0],INK[1],INK[2]); doc.text("Pendente",M,y+6); y+=12; } doc.setDrawColor(LINE[0],LINE[1],LINE[2]); doc.setLineWidth(0.3); doc.line(M,y,M+70,y); y+=8; }

    section("Equipe Perbras");
    two("Membro 1", g("membro1"), "Membro 2", g("membro2"));
    drawSig("Assinatura Membro 1"+(g("membro1")?" - "+g("membro1"):""), padM1);
    drawSig("Assinatura Membro 2"+(g("membro2")?" - "+g("membro2"):""), padM2);

    checkBreak(50);
    section("Assinatura do Cliente");
    two("Cliente", g("clienteAssin"), "Matrícula", g("matricula"));
    drawSig("Assinatura do Cliente", padCli);

    const c=(ops[0]&&ops[0].params&&ops[0].params.campo)||"boletim"; const data=g("data")||"";
    const fname="Boletim_"+String(c).replace(/\s+/g,"_")+"_"+data+".pdf";
    try{ doc.save(fname); }catch(e){ try{ window.open(doc.output("bloburl"),"_blank"); }catch(e2){} }
    toast("PDF gerado");
  }
  $("#btnPdf").addEventListener("click", generatePDF);

})();
