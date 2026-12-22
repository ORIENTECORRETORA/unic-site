/* Two commercial intents. The private preview generates a local summary only. */
const UNICConversion=(()=>{
 const modes={
  contato:{intent:'Demonstração',cta:'Agendar demonstração',formTitle:'Agendar demonstração',eyebrow:'Demonstração individual',description:'Conheça a UNIC em uma demonstração individual, focada nas necessidades da sua clínica.',submit:'Simular pedido de demonstração',summaryTitle:'Resumo do pedido de demonstração',nextAction:'Entrar em contato para agendar uma demonstração individual.',alternative:'contratar',alternativeText:'Já decidiu? Quero contratar',notice:'Prévia privada: use dados fictícios. Este formulário simula o pedido de demonstração; não agenda uma reunião nem envia informações.'},
  contratar:{intent:'Contratação',cta:'Quero contratar',formTitle:'Solicitar contratação',eyebrow:'Solicitação de contratação',description:'Já decidiu contratar? Informe seus dados para que a equipe comercial entre em contato e alinhe as condições e os próximos passos da contratação, sem precisar agendar uma demonstração.',submit:'Simular pedido de contratação',summaryTitle:'Resumo do pedido de contratação',nextAction:'Entrar em contato para alinhar as condições e formalizar a contratação. Não foi solicitada demonstração.',alternative:'contato',alternativeText:'Ainda quero conhecer o sistema',notice:'Prévia privada: use dados fictícios. Este formulário simula uma solicitação de contratação; não gera contrato, cobrança nem envia informações.'}
 };
 const isConversion=page=>Object.prototype.hasOwnProperty.call(modes,page);
 function summary(page,data){
  if(!isConversion(page))throw new RangeError('Intenção inválida');
  const mode=modes[page];
  return [
   'Intenção comercial: '+mode.intent,
   'Próxima ação: '+mode.nextAction,
   'Nome: '+data.name,
   'Clínica: '+data.clinic,
   'Contato: '+data.contact,
   'Origem: '+(data.origin||'Não informada'),
   'Área de origem: '+(data.source||'Início'),
   'Interesses: '+(data.interests.join(' · ')||'Exploração livre'),
   'Funcionalidades recomendadas: '+(data.recommended.join(', ')||'Exploração livre'),
   'Áreas exploradas: '+(data.explored.join(', ')||'Não registradas'),
   'AnatomIA: '+(data.ask||'Não explorada')
  ].join('\n');
 }
 return {modes,isConversion,summary};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=UNICConversion;
