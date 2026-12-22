'use strict';
const app=document.getElementById('app');
const K=UNICConversion;
const leadTransportMode='connected';
const leadEndpoint='https://clinic-saas-api-prod.onrender.com/api/public/landing-page';
const leadRequestCache=new Map(),leadAcceptedMode=new Map();
const pages=['inicio','diagnostico','operacional','encerramento',...Object.keys(K.modes),...Object.values(UNICRecommendation.features).map(f=>f.page)];
const labels={inicio:'Início',diagnostico:'Diagnóstico personalizado',operacional:'Operação',encerramento:'Encerramento da apresentação',...Object.fromEntries(Object.values(UNICRecommendation.features).map(f=>[f.page,f.title]))};
const defaultRoute=['operacional','gestao','inteligencia','anatomia','diario'];
const state={page:'inicio',q:0,answers:[],route:defaultRoute.slice(),recommendation:null,op:0,intel:0,ask:-1,colors:true,completed:[],leads:{contato:null,contratar:null},contactReturn:'inicio',closingSource:'inicio',featureToggle:false,journey:'comercial'};
let orbitFrame=0,orbitPaused=false,opTimer=0,portraitAvailable=false,introTimer=0,introFrame=0,introSeen=false,intelTimer=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mod=[
 ['CRM','Da primeira conversa ao acompanhamento','▤','funil'],['WhatsApp','Gerencie sem sair da conversa','◉','whatsapp'],['Tarefas','Clareza sobre o que precisa ser feito','✓','tarefas'],['Inteligência','Descubra o que seus dados revelam','▥','inteligencia'],['Automações','Cuide de cada etapa','⌘','automacao'],['AnatomIA','Não procure respostas. Pergunte.','✧','anatomia'],['Campanhas','O relacionamento continua','◎','campanhas'],['Propostas','Personalize a apresentação','▱','propostas']
];
const C=UNICRecommendation;
const clearRecommendation=()=>{state.recommendation=null;state.route=defaultRoute.slice();state.completed=[];state.leads={contato:null,contratar:null};state.ask=-1;state.closingSource='inicio';};
const icons={operacional:'◉',...Object.fromEntries(Object.values(C.features).map(f=>[f.page,f.icon]))};
const opBounds=()=>state.page==='whatsapp'?[0,1]:state.page==='analise'?[2,5]:[0,7];
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const btn=(t,page,cls='button')=>'<button class="'+cls+'" data-page="'+page+'">'+t+'</button>';
const action=(t,a,cls='button')=>'<button class="'+cls+'" data-action="'+a+'">'+t+'</button>';
const disclaimer=(t='Simulação com dados fictícios.')=>'<div class="quiet">'+t+'</div>';
const img=(cls='')=>portraitAvailable?'<img class="'+cls+'" src="/lp-2026/assets/beatriz.webp" alt="Retrato fictício de Beatriz Azevedo">':'<div class="portrait portrait-fallback" aria-label="Avatar fictício de Beatriz Azevedo">BA</div>';
function stage(inner){return '<section class="stage">'+inner+'</section>'}
function paneHead(t,tail=''){return '<div class="panel-head"><strong>'+t+'</strong>'+tail+'<div class="bar-dots" aria-hidden="true"><i></i><i></i><i></i></div></div>'}
function nextPage(){const i=state.route.indexOf(state.page);return i<0||i>=state.route.length-1?'encerramento':state.route[i+1]}
function conversionActions(terminal=false){return '<div class="conversion-actions" role="group" aria-label="Próximos passos comerciais">'+btn(K.modes.contato.cta,'contato','button ghost')+btn(K.modes.contratar.cta,'contratar',terminal?'button':'button ghost contract-cta')+'</div>'}
function nextFeatureButton(){const p=nextPage();return p==='encerramento'?btn('Concluir apresentação','encerramento'):btn('Conhecer '+labels[p],p)}
function sectionNav(){const next=nextFeatureButton();return '<div class="section-nav">'+btn('Explorar outras soluções','inicio','textbutton')+'<div class="section-cta-stack">'+next+conversionActions(!next)+'</div></div>'}

function openPage(p,reset=false){if(!pages.includes(p))p='inicio';clearTimeout(introTimer);cancelAnimationFrame(introFrame);clearTimeout(intelTimer);clearTimeout(opTimer);cancelAnimationFrame(orbitFrame);document.body.classList.remove('intro-active');app.setAttribute('aria-live','polite');if(reset){state.q=0;state.answers=[];state.op=0;state.intel=0;state.ask=-1;state.leads={contato:null,contratar:null};state.contactReturn='inicio';state.closingSource='inicio';state.route=defaultRoute.slice();state.recommendation=null;state.completed=[];}const previous=state.page;const resume=K.isConversion(previous)&&p===state.contactReturn;
if(p==='encerramento'&&previous!=='encerramento'&&!K.isConversion(previous)){state.closingSource=previous;}
if(K.isConversion(p)&&!K.isConversion(previous)){state.contactReturn=previous;state.leads[p]=null;}
state.page=p;if(previous!==p&&!resume){state.featureToggle=false;if(p==='whatsapp'||p==='analise')state.op=opBounds()[0];if(p==='operacional')state.op=0;if(p==='inteligencia')state.intel=0;if(p==='anatomia')state.ask=-1;if(p==='funil')state.journey=state.recommendation?.journey??(state.answers[1]===6?'pre':state.answers[1]===7?'pos':'comercial');}if(p!=='inicio')orbitPaused=false;history.replaceState(null,'','#'+p);render();window.scrollTo({top:0,behavior:'instant'});document.querySelector('nav').classList.remove('open');document.getElementById('menu').setAttribute('aria-expanded','false')}
function render(){cancelAnimationFrame(orbitFrame);clearTimeout(opTimer);document.querySelectorAll('.topbar nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===state.page));switch(state.page){case'inicio':hero();break;case'diagnostico':diagnosis();break;case'operacional':case'whatsapp':case'analise':operational();break;case'gestao':management();break;case'inteligencia':intelligence();break;case'anatomia':anatomia();break;case'encerramento':closing();break;case'contato':case'contratar':contact();break;default:featureDemo();break;}}
function leadSource(){return labels[state.contactReturn==='encerramento'?state.closingSource:state.contactReturn]||'Início';}
function closing(){app.innerHTML=stage('<div class="presentation-close"><div class="closing-brand"><img src="/lp-2026/assets/logo.png" alt="UNIC"></div><div class="closing-status"><span aria-hidden="true">✓</span> Apresentação concluída</div><h2>Existe muito mais te esperando<br class="closing-break"> dentro da <span class="bronze">UNIC.</span></h2><div class="closing-actions" role="group" aria-label="Próximos passos comerciais">'+btn(K.modes.contato.cta,'contato')+btn(K.modes.contratar.cta,'contratar','button ghost')+'</div></div>');}

/* Sequência de abertura recuperada da LP original UNIC:
   decodificação binária, carregamento e expansão orbital. */
// Fixed two-line composition, with a real vertical 0/1 reel for each character.
function prepareBinary(el,lines,duration){
 const phrase=lines.join(' ');
 el.setAttribute('aria-label',phrase);
 el.textContent='';
 const cells=[];
 lines.forEach((line,lineIndex)=>{
   const row=document.createElement('span');row.className='decode-line';row.setAttribute('aria-hidden','true');
   for(const c of line){
     if(c===' '){const gap=document.createElement('span');gap.className='decode-space';row.append(gap);continue}
     const i=cells.length;
     const cell=document.createElement('span');cell.className='decode-cell';
     const base=document.createElement('span');base.className='decode-base';base.textContent=c;
     const window=document.createElement('span');window.className='decode-window';
     const reel=document.createElement('span');reel.className='decode-reel';
     // Two identical pairs make the downward rotation seamless; offset each reel.
     const first=(i+lineIndex)%2, speed=320+((i*37)%111);
     reel.style.setProperty('--reel-speed',speed+'ms');
     reel.style.setProperty('--reel-phase',-((i*73+lineIndex*37)%speed)+'ms');
     for(let j=0;j<4;j++){const digit=document.createElement('span');digit.className='decode-digit';digit.textContent=String((first+j)%2);reel.append(digit)}
     window.append(reel);
     const letter=document.createElement('span');letter.className='decode-letter';letter.textContent=c;
     cell.append(base,window,letter);row.append(cell);cells.push({cell,c,settled:false,at:0});
   }
   el.append(row);
 });
 // Release each letter separately. A variation in the interval keeps the rhythm organic.
 let position=0;
 const positions=cells.map((_,i)=>(position+=33+(i*17)%31));
 const firstStop=420,lastStop=duration-220,span=Math.max(1,positions.at(-1)-positions[0]);
 cells.forEach((entry,i)=>{entry.at=firstStop+(lastStop-firstStop)*(positions[i]-positions[0])/span});
 return cells;
}
function decodeBinary(cells,elapsed){
 for(const entry of cells){
   if(!entry.settled&&elapsed>=entry.at){
     entry.settled=true;
     entry.cell.classList.add('is-decoded');
   }
 }
}
// Keep the DOM and its line geometry intact even after the last glyph settles.
function finishBinary(cells){decodeBinary(cells,Infinity)}
function hero(){
 if(introSeen||reduced){heroUniverse(false);return}
 document.body.classList.add('intro-active');app.setAttribute('aria-live','off');
 app.innerHTML='<section class="manifesto binary-manifesto"><div class="manifesto-copy" id="intro-copy"><h1 id="phrase-one">Não adaptamos um sistema para a sua clínica.</h1><div class="manifesto-beam"></div><h1 id="phrase-two" class="bronze manifesto-two">Nós criamos um sistema único para você.</h1></div><div class="intro-loader" id="intro-loader" aria-hidden="true"><div class="load-label"><span>CARREGANDO</span><span id="load-percent">0%</span></div><div class="load-track" role="progressbar" aria-label="Carregando" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="load-fill"></i></div></div><div class="horizon"></div></section>';
 const one=document.getElementById('phrase-one'),two=document.getElementById('phrase-two'),copy=document.getElementById('intro-copy'),loader=document.getElementById('intro-loader'),fill=document.getElementById('load-fill'),percent=document.getElementById('load-percent'),track=loader.querySelector('.load-track');
 const firstDuration=2400,secondStart=3800,secondDuration=2100,secondEnd=secondStart+secondDuration,
       readEnd=7700,loaderStart=8200,loaderEnd=9300,collapseAt=9480,revealAt=9830;
 const cellsA=prepareBinary(one,['Não adaptamos um sistema','para a sua clínica.'],firstDuration);
 const cellsB=prepareBinary(two,['Nós criamos um sistema','único para você.'],secondDuration);
 const start=performance.now();let previousPhase=-1;
 function frame(now){
   if(state.page!=='inicio'||!copy.isConnected)return;
   const t=now-start;
   const phase=t<firstDuration?0:t<secondStart?1:t<secondEnd?2:t<readEnd?3:t<loaderStart?4:t<loaderEnd?5:t<collapseAt?6:t<revealAt?7:8;
   if(phase!==previousPhase){
     if(phase>=1&&previousPhase<1){finishBinary(cellsA);one.classList.add('decoded');}
     if(phase>=2)two.classList.add('phrase-visible');
     if(phase>=3&&previousPhase<3){finishBinary(cellsB);two.classList.add('decoded');}
     if(phase>=4)copy.classList.add('intro-copy-out');
     if(phase>=5){copy.setAttribute('aria-hidden','true');loader.classList.add('loader-visible');loader.setAttribute('aria-hidden','false')}
     if(phase>=7)loader.classList.add('loader-collapse');
     previousPhase=phase;
   }
   if(phase===0)decodeBinary(cellsA,t);
   if(phase===2)decodeBinary(cellsB,t-secondStart);
   if(phase>=5){
     const p=Math.min(1,Math.max(0,(t-loaderStart)/(loaderEnd-loaderStart)));const value=Math.round(p*100);
     fill.style.width=(p*100)+'%';percent.textContent=value+'%';track.setAttribute('aria-valuenow',String(value));
   }
   if(phase===8){heroUniverse(true);return}
   introFrame=requestAnimationFrame(frame);
 }
 introFrame=requestAnimationFrame(frame);
}
function heroUniverse(reveal=false){
 clearTimeout(introTimer);cancelAnimationFrame(introFrame);cancelAnimationFrame(orbitFrame);introSeen=true;
 const arrival=reveal&&!reduced;
 if(!arrival){document.body.classList.remove('intro-active');app.setAttribute('aria-live','polite')}
 app.innerHTML='<section class="hero universe'+(arrival?' universe-reveal':'')+'"><div class="hero-copy"'+(arrival?' inert':'')+'><div class="actions">'+btn('Começar minha experiência','diagnostico')+btn('Agendar demonstração','contato','button ghost')+btn('Explorar o produto','operacional','button ghost')+'</div></div><div class="orbit" id="orbit"'+(arrival?' inert':'')+'><i class="orbit-track"></i><i class="orbit-track"></i><i class="orbit-track"></i>'+(arrival?'<div class="universe-burst" aria-hidden="true"></div><div class="universe-wave" aria-hidden="true"></div>':'')+'<img class="orbit-center" src="/lp-2026/assets/logo.png" alt="UNIC"><div class="orbit-label"><button class="textbutton" data-action="orbit-toggle" id="orbit-toggle">Pausar movimento</button><span>·</span><span>Explore as soluções</span></div>'+mod.map((m,i)=>'<button class="orbit-node" data-page="'+m[3]+'" data-module="'+i+'"><b><span class="bronze">'+m[2]+'</span> '+m[0]+'</b><span>'+m[1]+'</span></button>').join('')+'</div></section>';
 const orbit=document.getElementById('orbit'),nodes=[...orbit.querySelectorAll('.orbit-node')],heroCopy=app.querySelector('.hero-copy'),universe=app.querySelector('.universe');
 let a=.35,last=0,started=performance.now(),ready=!arrival;orbitPaused=reduced;
 const ease=x=>1-Math.pow(1-x,3);
 function frame(t){
  if(state.page!=='inicio'||!orbit.isConnected)return;
  const dt=Math.min(50,t-(last||t));last=t;
  const elapsed=t-started;
  const justReady=!ready&&elapsed>=1250;
  if(justReady){ready=true;universe.classList.add('universe-ready');heroCopy.inert=false;orbit.inert=false;document.body.classList.remove('intro-active');app.setAttribute('aria-live','polite')}
  if(ready&&!orbitPaused&&!orbit.matches(':hover')&&!orbit.contains(document.activeElement))a+=dt*.00012;
  const w=orbit.clientWidth,h=orbit.clientHeight;
  nodes.forEach((n,i)=>{
    const th=a+i*Math.PI/4,depth=(Math.sin(th)+1)/2;
    const progress=arrival?ease(Math.max(0,Math.min(1,(elapsed-100-i*55)/760))):1;
    const s=(.78+depth*.23)*(.38+.62*progress),x=Math.cos(th)*w*.375*progress,y=Math.sin(th)*h*.325*progress;
    n.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px)) scale('+s+')';
    n.style.zIndex=Math.round(depth*15)+1;n.style.opacity=(.68+depth*.32)*progress;
  });
  orbitFrame=requestAnimationFrame(frame);
 }
 orbitFrame=requestAnimationFrame(frame);
 document.getElementById('orbit-toggle').textContent=orbitPaused?'Ativar movimento':'Pausar movimento';
}
function choice(o){return '<button class="choice'+(o.all?' choice-all':'')+'" data-answer="'+o.id+'"><span class="symbol">'+esc(o.icon)+'</span><span><b>'+esc(o.name)+'</b>'+(o.note?'<small>'+esc(o.note)+'</small>':'')+'</span></button>'}
function diagnosis(){
 if(state.q<0)state.q=0;
 if(state.q>=3){
  const r=C.recommend(...state.answers);
  state.recommendation=r;state.route=r.route.slice();
  const goal=r.goal.charAt(0).toLowerCase()+r.goal.slice(1);
  const countWord=['zero','uma','duas','três','quatro','cinco','seis','sete','oito','nove'][r.items.length]||String(r.items.length);
  const countLabel=countWord+' '+(r.items.length===1?'funcionalidade':'funcionalidades')+' da UNIC';
  const resultIntro=r.all?'Você não precisa escolher apenas uma necessidade. Destacamos <strong>'+countLabel+'</strong> para atender às quatro prioridades que você identificou.':'Para o seu momento, destacamos <strong>'+countLabel+'</strong> que '+(r.items.length===1?'pode':'podem')+' ajudar você a <strong>'+esc(goal)+'</strong>.';
  app.innerHTML=stage('<div class="result personalized-result"><div class="result-orb">'+icons[state.route[0]]+'</div><h2>'+esc(r.title)+'</h2><p class="result-intro">'+resultIntro+'</p><div class="recommendations'+(r.all?' recommendations-all':'')+(r.items.length===1?' recommendations-one':r.items.length===2?' recommendations-two':r.items.length>=3&&r.items.length!==4?' recommendations-three':'')+'" aria-label="Funcionalidades recomendadas">'+r.items.map(({title,benefit})=>'<div class="recommendation"><h3>'+esc(title)+'</h3><p>'+esc(benefit)+'</p></div>').join('')+'</div><p class="result-more">A UNIC vai muito além disso. Estas são apenas as soluções que destacamos para você.</p><div class="result-cta-stack">'+btn('Conhecer as funcionalidades',state.route[0])+conversionActions()+'</div>'+action('Refazer escolhas','restart-diagnosis','textbutton')+'</div>');
  return;
 }
 const q=C.question(state.q,state.answers);
 app.innerHTML=stage('<div class="diagnosis"><div class="prompt">'+(state.q===0?'<div class="eyebrow">Agora queremos conhecer você.</div>':'')+'<div class="progress" aria-label="Pergunta '+(state.q+1)+' de 3">'+[0,1,2].map(i=>'<span class="'+(i<=state.q?'done':'')+'"></span>').join('')+'</div><h2>'+esc(q.t)+'</h2></div><div class="choicegrid '+(state.q===1?'pain-grid':state.q===2?'objective-grid':'')+'">'+q.options.map(choice).join('')+'</div><div class="diagnosis-nav">'+action('Voltar','diag-back','back-link')+btn('Pular e explorar','operacional','textbutton')+'</div><p class="quiet">Suas escolhas personalizam a experiência. Elas só serão compartilhadas com a UNIC se você enviar uma solicitação.</p></div>');
}

const dialogue=[['m','Olá! Gostaria de saber o valor da consulta.'],['c','Olá, Beatriz! A consulta custa R$ 800 e temos horários na próxima semana.'],['m','Quero agendar, mas preciso verificar minha agenda e conversar com meu marido.'],['c','Posso retornar daqui a três dias?'],['m','Pode sim, depois das 14h.']];
function chatBubbles(a){return a.map(([side,t])=>'<div class="bubble '+(side==='m'?'out':'')+'">'+t+'</div>').join('')}
function avatar(who,hasImage=false){return '<div class="avatar">'+(hasImage&&portraitAvailable?'<img src="/lp-2026/assets/beatriz.webp" alt="">':who)+'</div>'}
function phone(body,composer=''){return '<div class="phone"><div class="chat-head">'+avatar('C')+'<div><strong>Sua clínica</strong><small>WhatsApp demonstrativo</small></div></div><div class="chat-area">'+body+'</div>'+composer+'</div>'}
function crmCard(name,value,tag,color,detail){return '<div class="crm-card">'+(state.colors?'<div class="ribbon" style="--tag:'+color+'"><span>'+tag+'</span></div>':'')+'<div class="crm-content"><b>'+name+'</b><strong>'+value+'</strong><small>'+detail+'</small>'+(state.colors?'<em style="color:'+color+';font-weight:650">'+tag+'</em>':'')+'</div></div>'}
function pipeline(after=false,full=false,initial=false){const rows=full?[
 ['Avaliação realizada','#7e8591',[['Beatriz Azevedo','R$ 800','ATUAR AGORA','#e63d57','Retorno combinado'],['Rafael Almeida','R$ 200','ATUAR AGORA','#e63d57','Agendar retorno']]],
 ['Proposta apresentada','#18a9c7',[['Débora Fonseca','R$ 200','EM DIA','#079d77','Enviar opções'],['Victor Carvalho','R$ 180','ATUAR AGORA','#e63d57','Retorno vencido']]],
 ['Em negociação','#8578dd',[['Helena Guimarães','R$ 190','ATENÇÃO','#dc8d25','Reforçar diferenciais'],['Letícia Rocha','R$ 190','EM DIA','#079d77','Verificar disponibilidade']]]
 ]:[
 ['Novo contato','#7e8591',initial?[['Beatriz Azevedo','R$ 800','EM DIA','#079d77','Novo atendimento']]:[['Camila Ribeiro','R$ 800','EM DIA','#079d77','Novo atendimento']]],
 ['Em atendimento','#18a9c7',initial?[]:after?[['Juliana Martins','R$ 800','ATUAR AGORA','#e63d57','Acompanhamento pendente']]:[['Beatriz Azevedo','R$ 800','ATENÇÃO','#dc8d25','Acompanhamento pendente']]],
 ['Acompanhamento','#8578dd',after?[['Beatriz Azevedo','R$ 800','EM DIA','#079d77','Retorno em 3 dias, 14h']]:[]]];
 return '<div class="'+(full?'board':'pipeline')+'">'+rows.map(([t,c,cards])=>'<div class="pipeline-col"><div class="pipe-title" style="border-color:'+c+'">'+t+'<span>'+cards.length+' oportunidade'+(cards.length===1?'':'s')+'</span></div>'+cards.map(a=>crmCard(...a)).join('')+'</div>').join('')+'</div>'}
function waList(updated){return '<div class="wa-list">'+[['Beatriz Azevedo','BA',updated,'Pode sim, depois das 14h.'],['Camila Ribeiro','CR',true,'Obrigada pelo atendimento!'],['Juliana Martins','JM',false,'Qual o valor da consulta?'],['Fernanda Costa','FC',true,'Combinado.'],['Patrícia Almeida','PA',false,'Conseguiu verificar?']].map((a,i)=>'<div class="wa-contact '+(i===0?'selected':'')+'">'+avatar(a[1],i===0)+'<div style="min-width:0"><b style="color:'+(a[2]?'#70d7a2':'#ff6372')+'">'+a[0]+'</b><small>'+a[3]+'</small></div></div>').join('')+'</div>'}
function wa(updated){return '<div class="wa-layout">'+waList(updated)+'<div class="wa-conv"><div class="chat-head">'+avatar('BA',true)+'<div><strong>Beatriz Azevedo</strong><small>Atendimento da clínica</small></div></div><div class="chat-area">'+chatBubbles(dialogue)+'</div></div></div>'}
function operational(){const s=state.op;let title,sub,view,button='',note='';const titles=['Veja como nossa tecnologia funciona.','O paciente mandou uma mensagem. O cadastro já está feito.','Seu vendedor atende. A UNIC preenche o sistema.','Revise o que a UNIC preparou.','Aprovou? O CRM já está atualizado.','A UNIC retoma o contato na data combinada.','Saiba quais pacientes precisam de atenção.','Automatize as mensagens da sua clínica.'];
 const [first,last]=opBounds();title=titles[s];if(s===0){sub='Imagine que você é um paciente da sua própria clínica. Envie a mensagem abaixo.';view=phone('<div class="quiet" style="text-align:center">Hoje</div>','<div class="composer"><input id="greeting" aria-label="Mensagem de demonstração" value="Oi" maxlength="30"><button class="send" data-action="send" aria-label="Enviar mensagem">➤</button></div>');}
 if(s===1){sub='Quando um novo paciente chama no WhatsApp, a UNIC salva seu nome e telefone, cria a oportunidade de venda e coloca o paciente no funil. Sua equipe não precisou cadastrar nada.';view='<div class="cards2"><div class="data-card"><div class="card-type">CONTATO CRIADO</div>'+avatar('BA',true)+'<strong style="margin-top:10px">Beatriz Azevedo</strong><p>(31) 00000-0000<br>Origem: WhatsApp</p><span class="success-note">✓ Cadastro automático</span></div><div class="data-card"><div class="card-type">OPORTUNIDADE CRIADA</div><strong>Consulta médica</strong><p class="data-value">R$ 800,00</p><p>Etapa: Novo contato</p><span class="success-note">✓ Vinculada à paciente</span></div></div><p class="quiet" style="margin:12px 0">Nenhum cadastro manual.</p>'+pipeline(false,false,true);button=action('Ver atendimento','op-next');note='Valor de consulta fictício.'}
 if(s===2){sub='Depois de negociar com o paciente, seu vendedor ainda teria de preencher o sistema. Na UNIC, com um clique em Análise Inteligente, ele gera o resumo do atendimento (follow-up), a próxima tarefa, a mensagem de retorno e a sugestão de mudança no funil.';view=wa(false)+'<div class="actions" style="justify-content:flex-end;margin-top:12px">'+action('✧ Análise Inteligente','op-next')+'</div>';note='O nome em vermelho indica acompanhamento desatualizado.'}
 if(s===3){sub='A UNIC leu a conversa e preparou as informações abaixo. Ao aprovar, o sistema salva o follow-up, agenda a próxima tarefa e movimenta a oportunidade no funil. Se houver retorno combinado, prepara a mensagem para envio conforme a automação configurada.';view='<div class="panel panel-pad"><div class="eyebrow">✧ Análise Inteligente</div><div class="analysis-items"><div class="analysis-item"><span class="ai-icon">▤</span><div><b>Follow-up: resumo do atendimento</b><p>Paciente interessada na consulta de R$ 800. Precisa confirmar agenda e conversar com o marido antes de agendar.</p></div></div><div class="analysis-item"><span class="ai-icon">◷</span><div><b>Próxima tarefa sugerida</b><p>Retornar em três dias, após as 14h.</p></div></div><div class="analysis-item"><span class="ai-icon">⇄</span><div><b>Mudança de etapa no funil</b><div class="transition"><span>Em atendimento</span> → <span>Acompanhamento</span></div></div></div><div class="analysis-item"><span class="ai-icon">◉</span><div><b>Mensagem de retorno</b><p>Olá, Beatriz! Conforme combinamos, conseguiu verificar a disponibilidade para sua consulta?</p></div></div></div></div>';view+='<div class="actions" style="justify-content:flex-end;margin-top:10px">'+action('Aprovar e atualizar o CRM','op-next')+'</div>';}
 if(s===4){sub='A UNIC salvou o follow-up, agendou a tarefa de retorno, preparou a mensagem e moveu a negociação para a etapa de acompanhamento. O vendedor não precisou preencher campos nem arrastar o card.';view='<div class="success-list"><span>✓ Follow-up salvo</span><span>✓ Tarefa agendada</span><span>✓ Mensagem preparada</span><span>✓ Etapa atualizada</span></div>'+pipeline(true)+'<div style="margin-top:15px">'+waList(true)+'</div>';button=action('Ver o retorno automático','op-next');note='O verde no WhatsApp indica que o follow-up está atualizado.'}
 if(s===5){sub='Três dias depois, às 14h, a mensagem de retorno é enviada automaticamente, conforme a automação configurada. O vendedor não precisa se lembrar de chamar Beatriz.';view='<div class="follow-msg">'+phone('<div class="quiet" style="text-align:center">TRÊS DIAS DEPOIS · 14H</div><div class="bubble">Olá, Beatriz! Conforme combinamos, conseguiu verificar a disponibilidade para sua consulta?<time>14:00 ✓✓</time></div><div class="bubble out">Sim! Podemos agendar.<time>14:05</time></div>')+'</div>';button=action('Ver a gestão visual','op-next');note='Envio simulado. Na UNIC, o envio automático depende da automação habilitada e configurada.'}
 if(s===6){sub='Defina as cores dos cards de acordo com as prioridades da sua clínica. Assim, o vendedor identifica quem precisa de retorno e quais negociações exigem atenção, sem abrir card por card.';view='<div class="compare-top"><strong>Oportunidades comerciais</strong><div class="toggle" aria-label="Visualização do funil"><button data-action="colors-off" class="'+(!state.colors?'on':'')+'">Convencional</button><button data-action="colors-on" class="'+(state.colors?'on':'')+'">UNIC</button></div></div>'+pipeline(false,true)+'<p class="quiet" style="margin-top:12px">Compare os dois modos de visualizar o funil.</p>';button=action('Conhecer as automações','op-next');note='Representação ilustrativa dos cards; não é uma tela de configuração.';}
 if(s===7){sub='Configure mensagens para momentos específicos, como retomadas de contato, lembretes e campanhas de relacionamento. A UNIC executa as rotinas conforme as automações configuradas.';view='<div class="communication-flow">'+[['◌','Paciente','Primeiro contato'],['◷','Rotinas','Mensagens programadas'],['✧','Campanhas','Relacionamento']].map(a=>'<div class="flow-node"><span>'+a[0]+'</span><b>'+a[1]+'</b><small>'+a[2]+'</small></div>').join('')+'</div><p class="quiet" style="text-align:center;margin-top:24px">Exemplo: programe o retorno de um paciente e prepare uma campanha para um grupo de pacientes.</p>';button=nextFeatureButton();note='Ilustração de comunicação automatizada; sem envio de mensagens.';}
 if(state.page!=='operacional'&&s===last){button=nextFeatureButton();}
 app.innerHTML=stage('<div class="demo-shell scene-motion"><div class="demo-copy"><div class="eyebrow">Gestão operacional</div><div class="scene-status" aria-label="Etapa '+(s-first+1)+' de '+(last-first+1)+'">'+titles.slice(first,last+1).map((_,i)=>'<span class="'+(i+first<=s?'active':'')+'"></span>').join('')+'</div><h2>'+title+'</h2><p>'+sub+'</p><div class="operational-cta-stack">'+button+conversionActions(s===last&&!button)+'</div>'+(s===6?'<div class="highlight">As prioridades ficam visíveis no próprio funil.</div>':'')+'</div><div class="panel">'+paneHead(s===0?'Experiência do paciente':s===6?'Funil de vendas':s===3?'Análise Inteligente':'UNIC — acompanhamento comercial')+'<div class="demo-view">'+view+'</div></div></div><div class="demo-bottom">'+action(s===first?(state.page==='operacional'?'Voltar ao início':'Voltar às recomendações'):'Voltar','op-back','back-link')+disclaimer(note||'Demonstração fictícia, sem contato com pacientes reais.')+action('Reiniciar','op-reset','back-link')+'</div>');
}
function management(){const metrics=[['Novas oportunidades','482','+18% no período'],['Taxa de conversão','32,4%','+4,2 p.p.'],['Vendas realizadas','R$ 248 mil','+18% no período'],['Em negociação','R$ 386 mil','']];app.innerHTML=stage('<div class="stage-head"><div><div class="eyebrow">Dashboard Executivo</div><h2>Acompanhe as vendas e o desempenho da sua equipe.</h2></div>'+disclaimer('Dados demonstrativos')+'</div><div class="metricgrid">'+metrics.map(m=>'<div class="metric"><small>'+m[0]+'</small><strong>'+m[1]+'</strong><span class="trend">'+m[2]+'</span></div>').join('')+'</div><div class="manager"><div class="panel chart"><h3>Evolução de vendas</h3><svg viewBox="0 0 540 210" role="img" aria-label="Vendas de julho a dezembro aumentam de 142 a 248 mil reais"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#d6a478" stop-opacity=".35"/><stop offset="1" stop-color="#d6a478" stop-opacity="0"/></linearGradient></defs>'+[35,85,135,185].map((y,i)=>'<line x1="48" y1="'+y+'" x2="525" y2="'+y+'" stroke="#ffffff16"/><text x="4" y="'+(y+4)+'" fill="#a99d92" font-size="11">'+[250,200,150,100][i]+'k</text>').join('')+'<path d="M50 143 C90 137 106 127 143 127 S200 135 237 136 S290 100 330 92 S388 78 425 75 S486 41 520 37 L520 185 L50 185Z" fill="url(#area)"/><path d="M50 143 C90 137 106 127 143 127 S200 135 237 136 S290 100 330 92 S388 78 425 75 S486 41 520 37" fill="none" stroke="#e2ad7b" stroke-width="3" stroke-linecap="round"/>'+[50,143,237,330,425,520].map((x,i)=>'<circle cx="'+x+'" cy="'+[143,127,136,92,75,37][i]+'" r="4" fill="#e2ad7b"/><text x="'+x+'" y="204" text-anchor="middle" font-size="11" fill="#b5a99d">'+['Jul','Ago','Set','Out','Nov','Dez'][i]+'</text>').join('')+'</svg></div><div class="panel chart"><h3>Vendas por profissional</h3><div class="professional">'+[['Dra. Helena',100,'R$ 91 mil'],['Dr. Rafael',79,'R$ 72 mil'],['Dra. Camila',55,'R$ 50 mil'],['Dr. André',38,'R$ 35 mil']].map(r=>'<div class="prof"><span>'+r[0]+'</span><div class="track"><div style="width:'+r[1]+'%"></div></div><b>'+r[2]+'</b></div>').join('')+'</div></div></div><p class="quiet" style="margin-top:12px">Exemplos ilustrativos de indicadores executivos, não resultados de clientes.</p>'+sectionNav());}
const iq=[
 {question:'De onde vêm meus pacientes?',category:'Localização',symbol:'⌖',impact:'Os endereços que você já registra podem revelar regiões com maior volume de pacientes. Ao cruzar localização com vendas e conversão, você ganha direcionamento para campanhas e investimentos em tráfego pago.'},
 {question:'Qual é a faixa etária dos meus compradores?',category:'Público',symbol:'♙',impact:'Entender quem realmente compra ajuda a definir com quem falar nas redes sociais, escolher conteúdos e adaptar campanhas. Compare as faixas que geram interesse com as que efetivamente compram.'},
 {question:'Como meus pacientes chegam até mim?',category:'Aquisição',symbol:'◎',impact:'Um canal pode gerar muitos contatos e poucas vendas. Compare a origem dos pacientes com as conversões e, quando registrados, os custos de aquisição, para decidir onde concentrar seus investimentos.'},
 {question:'Por que estou perdendo vendas?',category:'Objeções',symbol:'↗',impact:'Se preço é uma objeção recorrente, investigue a percepção de valor antes de rever a precificação. Se a dificuldade é agenda, avalie a disponibilidade. Motivos registrados direcionam ajustes específicos, em vez de mudanças por intuição.'},
 {question:'Qual é o perfil de IMC dos meus pacientes?',category:'Perfil',symbol:'◌',impact:'Cruzar o perfil dos pacientes com seus interesses e necessidades pode ajudar a avaliar serviços complementares, como acompanhamento nutricional, e parcerias de bem-estar. O IMC isolado não indica condicionamento físico nem necessidade individual.'},
 {question:'Como meus preços afetam a conversão?',category:'Precificação',symbol:'$',impact:'Compare preços ofertados, valores fechados e conversão para investigar seu posicionamento comercial. Assim você pode avaliar se precisa comunicar melhor seu valor ou ajustar a estratégia de preço, sem decidir apenas pela intuição.'},
 {question:'Meus pacientes voltam a comprar?',category:'Relacionamento',symbol:'↻',impact:'A recorrência ajuda a entender se o relacionamento continua depois da primeira compra. Analise o histórico e os retornos esperados para identificar oportunidades de acompanhamento e reativação, respeitando as necessidades de cada paciente.'}
];
const personDots=(n)=>'<div class="people">'+Array.from({length:n},(_,i)=>'<i class="person" style="animation-delay:'+Math.min(i*.017,.4)+'s"></i>').join('')+'</div>';
// Distribuição demonstrativa da mesma base de 1.200 pacientes.
const geoPatients=[['MG','Minas Gerais',240],['SP','São Paulo',216],['BA','Bahia',132],['RJ','Rio de Janeiro',120],['GO','Goiás',108],['PA','Pará',96],['PE','Pernambuco',84],['AM','Amazonas',72],['PR','Paraná',72],['RS','Rio Grande do Sul',60]];
function geographicColor(v){return v>=181?'#e2b283':v>=121?'#bb865c':v>=73?'#946345':v>0?'#664634':'#2c292c'}
function geographicView(){
 const total=geoPatients.reduce((n,p)=>n+p[2],0);
 const number=n=>n.toLocaleString('pt-BR');
 return '<div class="intel-result geo-result"><div class="geo-heading"><div><h3>Origem dos pacientes</h3><p class="quiet">Distribuição por estado</p></div><div class="geo-total"><strong>'+number(total)+'</strong><span>pacientes · '+geoPatients.length+' estados</span></div></div><div class="geo-layout"><div class="geo-map"><img src="/lp-2026/assets/brasil-pacientes.svg" alt="Mapa do Brasil com as 27 unidades federativas, coloridas conforme o volume fictício de pacientes por estado. Os maiores volumes estão em Minas Gerais e São Paulo."><div class="geo-key" aria-label="Legenda de volume de pacientes"><span><i style="background:#2c292c"></i> Sem pacientes</span><span class="geo-scale">Menos <i style="background:#664634"></i><i style="background:#946345"></i><i style="background:#bb865c"></i><i style="background:#e2b283"></i> Mais</span></div></div><div class="geo-ranking" aria-label="Quantidade de pacientes por estado"><div class="geo-rank-head"><span>Estado</span><span>Pacientes</span></div><div class="geo-rank-list">'+geoPatients.map(p=>'<div class="geo-rank-row"><span class="geo-state"><i style="background:'+geographicColor(p[2])+'"></i><abbr title="'+esc(p[1])+'">'+p[0]+'</abbr></span><span class="geo-rank-bar" aria-hidden="true"><i style="width:'+100*p[2]/geoPatients[0][2]+'%;background:'+geographicColor(p[2])+'"></i></span><strong>'+number(p[2])+'</strong></div>').join('')+'</div></div></div><p class="geo-source">Dados fictícios · Malhas territoriais do IBGE</p></div>';
}
function intelView(){switch(state.intel){case 0:return '<div class="profile">'+img('portrait')+'<div class="profile-data"><h3>Beatriz Azevedo</h3><div><small>LOCALIDADE</small><strong>Belo Horizonte · MG</strong></div><div><small>IDADE</small><strong>36 anos</strong></div><div><small>IMC</small><strong>24,8</strong></div><div><small>ORIGEM</small><strong>Instagram</strong></div></div></div>';case 1:return geographicView();case 2:return '<div class="intel-result"><h3>Faixa etária dos compradores</h3><p class="quiet">Distribuição ilustrativa dos compradores</p><div class="crowd-grid">'+[['18–29 anos',18],['30–39 anos',38],['40–49 anos',29],['50 anos ou mais',15]].map(a=>'<div class="crowd">'+personDots(Math.round(a[1]/2))+'<b>'+a[1]+'%</b><span class="quiet">'+a[0]+'</span></div>').join('')+'</div></div>';case 3:return '<div class="intel-result"><h3>Canais de aquisição dos pacientes</h3><div class="donut-area"><div class="donut"><div><strong>1.200</strong><span class="quiet">pacientes</span></div></div><div class="legend">'+[['Instagram',46,'#d8a477'],['Indicação',32,'#a27553'],['Google',15,'#705341'],['Outros',7,'#3c3029']].map(a=>'<div><i style="background:'+a[2]+'"></i>'+a[0]+' <b>'+a[1]+'%</b></div>').join('')+'</div></div></div>';case 4:return '<div class="intel-result"><h3>Entenda por que as negociações não avançam.</h3><div class="loss-layout">'+[['Preço',38],['Sem retorno',29],['Disponibilidade',21],['Outros',12]].map(a=>'<div class="loss"><span>'+a[0]+'</span><b>'+a[1]+'%</b></div>').join('')+'</div><p class="quiet" style="margin-top:20px">Motivos de perda · distribuição fictícia</p></div>';case 6:return '<div class="intel-result"><h3>Preço ofertado × preço fechado</h3><p class="quiet">Exemplo de comparação por faixa de preço de um procedimento</p><div class="sample-table"><div><b>Faixa ofertada</b><b>Fechado médio</b><b>Conversão</b></div>'+[['R$ 700–800','R$ 742','36%'],['R$ 800–900','R$ 816','32%'],['R$ 900–1.000','R$ 903','24%']].map(a=>'<div>'+a.map(v=>'<span>'+v+'</span>').join('')+'</div>').join('')+'</div><p class="quiet">Dados fictícios. A conversão depende do perfil das oportunidades e das condições comerciais.</p></div>';case 7:return '<div class="intel-result"><h3>Recorrência comercial</h3><div class="metricgrid sample-metrics"><div class="metric"><small>Pacientes compradores</small><strong>320</strong></div><div class="metric"><small>Pacientes recorrentes</small><strong>96</strong></div><div class="metric"><small>Taxa de recorrência</small><strong>30%</strong></div></div><p class="quiet">Exemplo fictício de histórico de compras. Recorrência comercial não equivale a procedimentos realizados.</p></div>';default:return '<div class="intel-result"><h3>Distribuição de IMC</h3><div class="crowd-grid">'+[['Abaixo de 18,5',5],['18,5 a 24,9',45],['25 a 29,9',35],['30 ou mais',15]].map(a=>'<div class="crowd">'+personDots(Math.max(3,Math.round(a[1]/2)))+'<b>'+a[1]+'%</b><span class="quiet">'+a[0]+'</span></div>').join('')+'</div><p class="quiet" style="margin-top:12px">Perfil ilustrativo, sem finalidade clínica.</p></div>'}}
function intelContent(){
 const selected=iq[state.intel-1];
 return '<div class="intel-data-area">'+intelView()+'</div>'+(selected?'<div class="intel-impact"><div class="intel-impact-mark" aria-hidden="true">✧</div><div><h4>Por que isso importa para sua clínica?</h4><p>'+selected.impact+'</p></div></div>':'<div class="intel-profile-caption">Este é um dos seus pacientes. Imagine o que os dados de todos eles, juntos, podem revelar sobre o seu negócio.</div>');
}
function intelligence(){app.innerHTML=stage('<div class="stage-head"><div><div class="eyebrow">Inteligência de Negócios</div><h2>Dados mostram. <span class="bronze">Inteligência revela.</span></h2></div></div><div class="intelligence-layout"><div class="panel intelligence-visual" id="intel-answer" aria-live="polite">'+intelContent()+'</div><div class="intelligence-aside"><div class="intel-aside-heading"><h3>O que a Inteligência da UNIC revela?</h3><p>Explore uma pergunta e descubra como os dados podem orientar suas decisões.</p></div><div class="intel-question-grid" aria-label="Perguntas sobre seu negócio">'+(state.recommendation?.intelOrder??[1,2,3,4,6,7,5]).map(i=>{const a=iq[i-1];return '<button class="intel-question '+(state.intel===i?'active':'')+'" data-intel="'+i+'" aria-pressed="'+(state.intel===i)+'" aria-controls="intel-answer"><span class="intel-question-topic"><span class="intel-question-symbol" aria-hidden="true">'+a.symbol+'</span>'+a.category+'</span><b>'+a.question+'</b></button>'}).join('')+'</div><button class="back-link intel-reset" data-action="intel-reset" '+(state.intel===0?'hidden':'')+'>Voltar ao perfil de Beatriz</button></div></div><div class="demo-bottom">'+disclaimer('Dados fictícios para demonstrar a Inteligência da UNIC.')+'</div>'+sectionNav());}
function changeIntel(n){if(state.intel===n)return;clearTimeout(intelTimer);state.intel=n;const panel=document.querySelector('.intelligence-visual');if(!panel){render();return}document.querySelectorAll('[data-intel]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.intel)===n);b.setAttribute('aria-pressed',String(Number(b.dataset.intel)===n))});const reset=document.querySelector('.intel-reset');if(reset)reset.hidden=n===0;panel.innerHTML=intelContent();if(n===0){document.querySelector('[data-intel]')?.focus({preventScroll:true});}else if(!reduced){const overlay=document.createElement('div');overlay.className='zoom-overlay';overlay.setAttribute('aria-hidden','true');overlay.innerHTML='<div class="zoom-center">'+avatar('BA',true)+'</div>'+Array.from({length:36},(_,i)=>'<i class="zoom-person" style="--x:'+(Math.cos(i*2.39996)*Math.sqrt(i+1)*8)+'px;--y:'+(Math.sin(i*2.39996)*Math.sqrt(i+1)*8)+'px;--d:'+(i*.012)+'s"></i>').join('')+'<span>De um paciente à visão do negócio</span>';panel.append(overlay);intelTimer=setTimeout(()=>overlay.remove(),850)}if(n>0&&matchMedia('(max-width:700px)').matches)panel.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}

const ai=[
 ['Por que minhas vendas diminuíram?','Nesta clínica fictícia, a conversão caiu de 36% para 29%, enquanto as oportunidades aumentaram. Compare as negociações sem acompanhamento atualizado e os motivos de perda antes de definir uma ação.','Conversão · Oportunidades · Motivos de perda'],
 ['Qual canal traz os melhores resultados?','As indicações converteram 42% das oportunidades, contra 26% do Instagram. O Instagram trouxe maior volume; avalie também o custo de aquisição para decidir onde investir.','Canais de aquisição · Conversão · Vendas'],
 ['Onde devo concentrar os esforços comerciais?','A base demonstrativa tem 42 oportunidades com acompanhamento pendente. Uma prioridade possível é revisar os retornos combinados e medir a evolução da conversão.','Oportunidades · Acompanhamentos'],
 ['O preço está prejudicando minhas vendas?','Preço representa 38% dos motivos de perda registrados. Esse dado, isolado, não prova que os valores são inadequados. Compare o perfil dos compradores, as propostas e a conversão.','Motivos de perda · Precificação · Perfil'],
 ['Quantas tarefas estão atrasadas?','Nesta clínica fictícia, 12 tarefas estão atrasadas de um total de 48 pendentes. Revise as prioridades e a distribuição das atividades com a equipe.','Tarefas · Prazos · Atividades'],
 ['Qual foi o ticket médio nas últimas vendas?','Na base de demonstração, o ticket médio das vendas com valor informado foi R$ 2.150. Consulte também o período e a composição dos procedimentos para interpretar a média.','Vendas · Ticket médio · Período']
];
function anatomia(){const interest=state.answers[1];let order=state.recommendation?.askOrder??(interest===4?[1,0,5,2]:interest===5?[3,5,0,2]:interest===8||interest===3?[4,5,0,2]:[2,0,1,3]);app.innerHTML=stage('<div class="anatomia-layout"><div class="demo-copy"><img class="anatomia-mark" src="/lp-2026/assets/anatomia.webp" alt="AnatomIA"><h2>Pergunte sobre os resultados da sua clínica.</h2><p>Não precisa abrir vários relatórios. Faça uma pergunta à AnatomIA e receba uma resposta gerencial baseada nos dados da clínica.</p></div><div class="panel">'+paneHead('AnatomIA · Clínica demonstrativa')+'<div class="anatomia-chat">'+(state.ask>=0?'<div class="ai-prompt">'+ai[state.ask][0]+'</div><div class="ai-answer"><b>✧ AnatomIA</b>'+ai[state.ask][1]+'<div class="sources">Informações consideradas: '+ai[state.ask][2]+'</div></div>':'<div style="display:grid;place-items:center;min-height:160px;text-align:center"><div><div style="font-size:3rem;color:#d6a478;margin-bottom:12px">✧</div><p class="muted">O que você gostaria de saber sobre sua clínica?</p></div></div>')+'<div class="suggestions">'+order.map(i=>'<button class="'+(state.ask===i?'active':'')+'" data-ask="'+i+'">'+ai[i][0]+'</button>').join('')+'</div><p class="quiet">Respostas pré-definidas para demonstração. Não há consulta à IA nem a dados reais.</p></div></div></div>'+sectionNav());}
function journeyBoard(){
 const data=state.journey==='pre'?[['Preparação','Documentos solicitados','Camila Ribeiro','Conferir documentação'],['Pendências','Itens a revisar','Beatriz Azevedo','Confirmar orientações'],['Organização','Atividades concluídas','Fernanda Costa','Próxima etapa']]:[['Acompanhamento','Primeiro retorno','Beatriz Azevedo','Confirmar retorno'],['Continuidade','Revisão programada','Camila Ribeiro','Acompanhar paciente'],['Relacionamento','Retorno futuro','Fernanda Costa','Manter acompanhamento']];
 return '<div class="journey-tabs" role="group" aria-label="Exemplo de funil">'+[['comercial','Comercial'],['pre','Pré-procedimento'],['pos','Pós-procedimento']].map(([id,title])=>'<button class="'+(state.journey===id?'on':'')+'" data-action="journey-'+(id==='comercial'?'commercial':id)+'" aria-pressed="'+String(state.journey===id)+'">'+title+'</button>').join('')+'</div>'+(state.journey==='comercial'?'<div class="compare-top"><strong>Oportunidades comerciais</strong><div class="toggle"><button data-action="colors-off" class="'+(!state.colors?'on':'')+'">Convencional</button><button data-action="colors-on" class="'+(state.colors?'on':'')+'">UNIC</button></div></div>'+pipeline(false,true):'<div class="journey-board">'+data.map((a,i)=>'<div class="journey-col"><h4>'+a[0]+'</h4><article class="journey-card" style="--severity:'+['#d6a478','#e26669','#66bb95'][i]+'"><b>'+a[2]+'</b><small>'+a[1]+'</small><span>'+a[3]+'</span></article></div>').join('')+'</div>')+'<p class="quiet">Exemplo ilustrativo de etapas configuráveis e prioridades da clínica.</p>';
}
function featureDemo(){
 const id=state.page,f=C.features[id],on=state.featureToggle;
 if(!f){openPage('inicio');return}
 let h='',sub='',view='',control='',note='Simulação ilustrativa com dados fictícios. Nenhuma informação é enviada.';
 switch(id){
 case'followup':
  h='Veja quem precisa de follow-up sem sair do WhatsApp.';sub='A UNIC compara a última conversa com o último follow-up registrado. Se houver uma conversa mais recente, o nome do paciente fica vermelho. Quando o follow-up é atualizado, fica verde.';
  view=wa(on)+'<div class="followup-legend"><span class="status-red">● Follow-up desatualizado</span><span class="status-green">● Follow-up atualizado</span></div><div class="sample-status"><span class="'+(on?'status-green':'status-red')+'">'+(on?'Acompanhamento atualizado':'Acompanhamento desatualizado')+'</span>'+action(on?'Simular nova conversa':'Atualizar follow-up','feature-toggle','button ghost')+'</div>';
  note='Demonstração da sinalização por cores na própria tela de WhatsApp; não é uma área separada do produto.';break;
 case'funil':
  h='Acompanhe cada etapa da venda e do atendimento.';sub='Veja em que etapa cada paciente está, quais negociações precisam de retorno e quais atividades do pré e pós-procedimento ainda precisam ser realizadas.';
  view=journeyBoard();break;
 case'tarefas':
  h='Distribua tarefas e acompanhe os prazos.';sub='Defina quem deve executar cada atividade e em qual prazo. A equipe vê suas pendências e o gestor acompanha o que ainda não foi concluído.';
  view='<div class="sample-table task-demo"><div><b>Atividade</b><b>Responsável</b><b>Situação</b></div>'+[['Retornar à Beatriz','Larissa',on?'Concluída':'Pendente'],['Conferir documentos','Camila','Em andamento'],['Confirmar retorno','Fernanda','Programada']].map(a=>'<div><span>'+a[0]+'</span><span>'+a[1]+'</span><span class="'+(a[2]==='Concluída'?'status-green':'')+'">'+a[2]+'</span></div>').join('')+'</div>'+action(on?'Reiniciar exemplo':'Simular conclusão da tarefa','feature-toggle','button ghost');break;
 case'automacao':
  h='Programe mensagens e tarefas automáticas.';sub='Defina quando a ação deve acontecer. Por exemplo, programe uma mensagem de retorno ao paciente para a data combinada, sem depender de lembretes manuais.';
  view='<div class="communication-flow sample-flow">'+[['◉','Gatilho','Acompanhamento combinado'],['◷','Rotina','Retorno programado'],['✧','Ação','Mensagem preparada']].map(a=>'<div class="flow-node"><span>'+a[0]+'</span><b>'+a[1]+'</b><small>'+a[2]+'</small></div>').join('')+'</div><div class="sample-status"><span class="'+(on?'status-green':'muted')+'">'+(on?'Ação simulada · nenhum envio real':'Rotina demonstrativa')+'</span>'+action(on?'Reiniciar exemplo':'Simular rotina','feature-toggle','button ghost')+'</div>';
  note='A execução real depende da configuração, da elegibilidade e da habilitação das automações.';break;
 case'campanhas':
  h='Volte a conversar com seus pacientes.';sub='Escolha um grupo de pacientes e prepare mensagens de relacionamento, retorno ou reativação, sem precisar selecionar cada contato manualmente.';
  view='<div class="sample-campaign"><div class="data-card"><div class="card-type">PÚBLICO DEMONSTRATIVO</div><strong>Pacientes com retorno previsto</strong><p>Segmentação por informações da jornada</p><span class="success-note">'+(on?'28 contatos fictícios identificados':'Filtro de relacionamento')+'</span></div><div class="data-card"><div class="card-type">MENSAGEM PERSONALIZADA</div><p>Olá, Beatriz! Gostaríamos de saber como você está e combinar seu próximo retorno.</p><span class="quiet">Prévia de mensagem</span></div></div>'+action(on?'Alterar público':'Visualizar público','feature-toggle','button ghost');break;
 case'diario':
  h='Receba os indicadores da clínica no WhatsApp.';sub='O DIAgnóstico envia um relatório diário com vendas, conversão, acompanhamentos e outros indicadores. Você acompanha a operação sem precisar abrir o sistema.';
  view=phone('<div class="quiet" style="text-align:center">HOJE · 08H</div><div class="diagnostic-image"><div class="diagnostic-brand"><img src="/lp-2026/assets/logo.png" alt="UNIC"><b>DIAgnóstico</b></div><div class="quiet">Resumo comercial diário · exemplo</div>'+[['Novas oportunidades','24','Últimas 24h'],['Conversão comercial','31%','Período mensal'],['Acompanhamentos pendentes','12','Situação atual'],['Meta comercial','74%','Realização no mês']].map(a=>'<div class="diagnostic-stat"><span>'+a[0]+'<small>'+a[2]+'</small></span><strong>'+a[1]+'</strong></div>').join('')+'<div class="diagnostic-bottom">Resumo diário enviado via WhatsApp.</div></div><div class="quiet">Relatório ilustrativo · 08:00</div>');
  note='Prévia fictícia de relatório recebido via WhatsApp. Nenhuma mensagem real é enviada.';break;
 case'metas':
  h='Veja quanto falta para atingir suas metas.';sub='Defina metas de consultas e vendas e acompanhe quanto já foi realizado no período.';
  view='<div class="sample-goals">'+[['Consultas agendadas',76,100,'76 de 100'],['Vendas realizadas',74,100,'74% da meta']].map(a=>'<div class="data-card"><div class="card-type">'+a[0]+'</div><strong>'+a[3]+'</strong><div class="track sample-track"><div style="width:'+a[1]+'%"></div></div><p>Período mensal · dados ilustrativos</p></div>').join('')+'</div>';break;
 case'relatorios':
  h='Consulte os resultados por período e profissional.';sub='Filtre os dados para descobrir quantas oportunidades foram abertas e quantas vendas foram realizadas por profissional.';
  view='<div class="sample-status"><strong>'+(on?'Últimos 30 dias':'Últimos 7 dias')+'</strong>'+action(on?'Ver 7 dias':'Ver 30 dias','feature-toggle','button ghost')+'</div><div class="sample-table"><div><b>Profissional</b><b>Oportunidades</b><b>Vendas</b></div>'+[['Dra. Helena',on?160:38,on?51:12],['Dr. Rafael',on?128:30,on?42:10],['Dra. Camila',on?96:24,on?31:8]].map(a=>'<div>'+a.map(v=>'<span>'+v+'</span>').join('')+'</div>').join('')+'</div>';break;
 case'propostas':
  h='Crie propostas comerciais personalizadas.';sub='Apresente ao paciente os serviços, valores e condições de atendimento em uma proposta padronizada.';
  view='<div class="proposal-preview"><img src="/lp-2026/assets/logo.png" alt="UNIC"><small>PROPOSTA DEMONSTRATIVA</small><h3>Preparada para Beatriz Azevedo</h3><div class="divider-line"></div><b>Consulta médica</b><p>Condições e detalhes do atendimento</p>'+(on?'<div class="proposal-total"><span>Valor ilustrativo da consulta</span><strong>R$ 800,00</strong></div>':'')+'<p class="quiet">Modelo fictício de apresentação personalizada.</p></div>'+action(on?'Recolher detalhes':'Ver detalhes da proposta','feature-toggle','button ghost');break;
 default:h=f.title;sub=f.benefit;view='<p>'+esc(f.benefit)+'</p>';
 }
 app.innerHTML=stage('<div class="demo-shell scene-motion feature-experience"><div class="demo-copy"><div class="eyebrow">'+esc(f.title)+'</div><h2>'+h+'</h2><p>'+sub+'</p>'+control+'</div><div class="panel">'+paneHead(f.title)+'<div class="demo-view feature-view">'+view+'</div></div></div><div class="demo-bottom">'+disclaimer(note)+'</div>'+sectionNav());
}
function contact(){
 const mode=K.modes[state.page],lead=state.leads[state.page],isHire=state.page==='contratar';
 const selected=C.answerLabels(state.answers);
 const goal=state.recommendation?.all?'Conheça as soluções para todas as suas prioridades':selected[2]??'Uma clínica mais inteligente.';
 const pain=selected[1]??'Conhecer a UNIC';
 const headline=isHire?'Vamos iniciar sua contratação.':esc(goal.replace(/\.$/,''))+'. <span class="bronze">Vamos construir juntos?</span>';
 const connected=leadTransportMode==='connected',sent=leadAcceptedMode.get(state.page)==='connected';
 const completed=lead?'<div class="completed"><div class="eyebrow">'+(sent?'Solicitação recebida':'Simulação concluída')+'</div><h3>'+esc(sent?'Recebemos sua solicitação.':mode.summaryTitle)+'</h3><p class="quiet">'+(sent?'Nossa equipe comercial entrará em contato para os próximos passos.':'Nada foi enviado à UNIC. Confira o resumo do teste local.')+'</p>'+(sent?'':'<div class="summary">'+esc(lead)+'</div>'+action('Copiar resumo','copy')+action('Simular novamente','lead-reset','textbutton'))+'</div>':'';
 const form='<form id="lead-form" class="contact-form"><h3>'+esc(mode.formTitle)+'</h3>'+(connected?'':'<div class="notice">Prévia privada: use exclusivamente dados fictícios. Nenhum lead real será enviado no modo de simulação.</div>')+'<label>Nome<input name="name" placeholder="Ex.: Dra. Ana" autocomplete="off" minlength="2" required maxlength="80"></label><label>Clínica<input name="clinic" placeholder="Nome da clínica" autocomplete="off" required minlength="2" maxlength="100"></label><label>WhatsApp<input name="phone" type="tel" inputmode="tel" placeholder="(31) 00000-0000" autocomplete="off" required minlength="10" maxlength="30"></label><label>E-mail (opcional)<input name="email" type="email" autocomplete="off" maxlength="200"></label><div class="lp-honeypot" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><label class="consent"><input type="checkbox" name="consent" required> '+(connected?'Autorizo a UNIC a receber meus dados e respostas do diagnóstico, se houver, para entrar em contato sobre esta solicitação.':'Confirmo que estou usando dados fictícios para este teste.')+'</label><p id="lead-error" class="quiet" role="alert" hidden></p><button class="button" type="submit">'+esc(connected?(isHire?'Solicitar contratação':'Agendar demonstração'):mode.submit)+'</button></form>';
 app.innerHTML=stage('<div class="conversion"><div><div class="eyebrow">'+esc(mode.eyebrow)+'</div><h2>'+headline+'</h2><p>'+esc(mode.description)+'</p><div class="route"><span>'+esc(pain)+'</span></div><div class="contact-options">'+btn(mode.alternativeText,mode.alternative,'button ghost')+btn('Voltar à experiência',state.contactReturn,'textbutton')+'</div></div><div class="panel">'+(lead?completed:form)+'</div></div>');
}

document.addEventListener('click',e=>{const b=e.target.closest('button,a[data-page]');if(!b)return;if(b.id==='menu'){const n=document.querySelector('nav');n.classList.toggle('open');b.setAttribute('aria-expanded',String(n.classList.contains('open')));return}if(b.dataset.page){if(Object.values(C.features).some(f=>f.page===state.page)||state.page==='operacional'){if(!state.completed.includes(state.page))state.completed.push(state.page)}openPage(b.dataset.page);return}
 if(b.dataset.answer!==undefined&&state.page==='diagnostico'&&state.q<3){const id=Number(b.dataset.answer);if(!C.question(state.q,state.answers).options.some(o=>o.id===id))return;clearRecommendation();state.answers=[...state.answers.slice(0,state.q),id];state.q++;render();window.scrollTo({top:0,behavior:'instant'});return}
 if(b.dataset.intel!==undefined){changeIntel(Number(b.dataset.intel));return}
 if(b.dataset.ask!==undefined){state.ask=Number(b.dataset.ask);render();return}
 switch(b.dataset.action){case'orbit-toggle':orbitPaused=!orbitPaused;b.textContent=orbitPaused?'Ativar movimento':'Pausar movimento';break;case'restart-diagnosis':state.q=0;state.answers=[];clearRecommendation();render();window.scrollTo({top:0,behavior:'instant'});break;case'diag-back':if(state.q===0)openPage('inicio');else{state.q--;state.answers=state.answers.slice(0,state.q);clearRecommendation();render();window.scrollTo({top:0,behavior:'instant'})}break;case'send':if(document.getElementById('greeting')?.value.trim()){state.op=1;render()}break;case'op-next':state.op=Math.min(opBounds()[1],state.op+1);render();break;case'op-back':if(state.op===opBounds()[0])openPage(state.page==='operacional'?'inicio':'diagnostico');else{state.op--;render()}break;case'op-reset':state.op=opBounds()[0];render();break;case'feature-toggle':state.featureToggle=!state.featureToggle;render();break;case'journey-commercial':state.journey='comercial';render();break;case'journey-pre':state.journey='pre';render();break;case'journey-pos':state.journey='pos';render();break;case'colors-on':state.colors=true;render();break;case'colors-off':state.colors=false;render();break;case'intel-reset':changeIntel(0);break;case'lead-reset':state.leads[state.page]=null;leadRequestCache.delete(state.page);leadAcceptedMode.delete(state.page);render();break;case'copy':navigator.clipboard?.writeText(state.leads[state.page]).then(()=>toast('Resumo copiado.')).catch(()=>toast('Selecione o texto para copiar.'));break;}});
document.addEventListener('submit',async e=>{
 if(e.target.id!=='lead-form'||!K.isConversion(state.page))return;
 e.preventDefault();
 const page=state.page,form=e.target,f=new FormData(form),button=form.querySelector('button[type="submit"]'),error=form.querySelector('#lead-error');
 if(button.disabled)return;
 const interests=C.answerLabels(state.answers);
 if(state.recommendation?.all)interests.splice(2,1,state.recommendation.goal,...state.recommendation.selectedGoals);
 const params=new URLSearchParams(location.search);
 const data={mode:page,name:String(f.get('name')||'').trim(),clinic:String(f.get('clinic')||'').trim(),phone:String(f.get('phone')||'').trim(),email:String(f.get('email')||'').trim(),consent:f.get('consent')==='on',website:String(f.get('website')||''),
 answers:state.answers.slice(),origin:(params.get('utm_source')||params.get('ref')||'').slice(0,120),medium:(params.get('utm_medium')||'').slice(0,120),campaign:(params.get('utm_campaign')||'').slice(0,120),ref:(params.get('ref')||'').slice(0,120),source:leadSource(),explored:state.completed.map(x=>labels[x]).filter(Boolean),ask:state.ask>=0?ai[state.ask][0]:''};
 function showError(message){error.textContent=message;error.hidden=false;button.disabled=false;}
 if(!/^\+?[0-9 ()-]{8,30}$/.test(data.phone)||data.phone.replace(/\D/g,'').length<10||data.phone.replace(/\D/g,'').length>15){showError('Informe o WhatsApp com DDD.');return;}
 const summary=K.summary(page,{name:data.name,clinic:data.clinic,contact:[data.phone,data.email].filter(Boolean).join(' · '),origin:data.origin,source:data.source,interests,recommended:state.recommendation?.items.map(x=>x.title)||[],explored:data.explored,ask:data.ask});
 const transport=leadTransportMode;
 if(!globalThis.crypto?.randomUUID){showError('Não foi possível preparar o envio neste navegador.');return;}
 const fingerprint=JSON.stringify(data);let saved=leadRequestCache.get(page);
 if(!saved||saved.fingerprint!==fingerprint){saved={fingerprint,submissionId:crypto.randomUUID()};leadRequestCache.set(page,saved);}
 button.disabled=true;error.hidden=true;
 try{
   const response=await fetch(leadEndpoint,{method:'POST',credentials:'omit',redirect:'error',headers:{'content-type':'application/json'},body:JSON.stringify({...data,submissionId:saved.submissionId}),signal:AbortSignal.timeout(12000)});
   const result=await response.json();
   if(!response.ok||result.accepted!==true||result.simulated!==false)throw Error(response.status===429?'Aguarde antes de enviar outra solicitação.':'Não foi possível confirmar o recebimento. Tente novamente com os mesmos dados.');
   leadAcceptedMode.set(page,transport);state.leads[page]=summary;if(state.page===page&&form.isConnected)render();
 }catch(err){if(form.isConnected)showError(err.message==='Failed to fetch'?'Não foi possível confirmar o recebimento. Tente novamente com os mesmos dados.':String(err.message||'Não foi possível confirmar o recebimento.'))}
});

function toast(t){const n=document.createElement('div');n.className='toast';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),2400)}
window.addEventListener('hashchange',()=>{const p=location.hash.slice(1);if(p!==state.page)openPage(p)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='greeting'&&e.target.value.trim()){e.preventDefault();state.op=1;render()}});
const portrait=new Image();portrait.onload=()=>{portraitAvailable=true;if(state.page==='inteligencia'||state.page==='operacional')render()};portrait.src='/lp-2026/assets/beatriz.webp';
openPage(location.hash.slice(1)||'inicio');
