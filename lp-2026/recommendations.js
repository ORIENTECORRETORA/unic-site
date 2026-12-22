/* Catálogo comercial: somente soluções autorizadas para a apresentação.
   O ERP, o Dashboard Financeiro, Contatos/Pacientes e IA autônoma não são recomendações. */
const UNICRecommendation = (() => {
 const features = {
  whatsapp:{title:'WhatsApp',page:'whatsapp',benefit:'Crie o cadastro e a oportunidade automaticamente quando um paciente inicia uma conversa.',icon:'◉'},
  followup:{title:'WhatsApp — Follow-up',page:'followup',benefit:'Identifique pelo nome em vermelho quais pacientes precisam de atualização do follow-up, sem sair do WhatsApp.',icon:'◉'},
  analise:{title:'Análise Inteligente',page:'analise',benefit:'Clique em Análise Inteligente e aprove o follow-up, a próxima tarefa e a mudança de etapa no funil, sem preencher tudo manualmente.',icon:'✧'},
  funil:{title:'Oportunidades — Funis',page:'funil',benefit:'Veja a etapa de cada paciente, as negociações que precisam de retorno e as pendências do pré e pós-procedimento.',icon:'▤'},
  tarefas:{title:'Tarefas',page:'tarefas',benefit:'Distribua responsabilidades e acompanhe os prazos da equipe.',icon:'✓'},
  automacao:{title:'Comunicação — Automações',page:'automacao',benefit:'Programe mensagens e ações automáticas para os momentos definidos pela clínica.',icon:'⌘'},
  campanhas:{title:'Comunicação — Campanhas',page:'campanhas',benefit:'Selecione grupos de pacientes e prepare campanhas de retorno e reativação.',icon:'◎'},
  gestao:{title:'Dashboard Executivo',page:'gestao',benefit:'Acompanhe vendas, evolução histórica e desempenho dos profissionais.',icon:'▥'},
  inteligencia:{title:'Inteligência',page:'inteligencia',benefit:'Entenda aquisição, perfil de compradores, preços, conversão e perdas.',icon:'✧'},
  anatomia:{title:'AnatomIA',page:'anatomia',benefit:'Pergunte sobre os dados da clínica e receba respostas gerenciais objetivas.',icon:'✳'},
  diario:{title:'DIAgnóstico',page:'diario',benefit:'Receba um relatório diário dos indicadores no WhatsApp, sem precisar acessar o sistema.',icon:'◷'},
  metas:{title:'Metas',page:'metas',benefit:'Defina metas de consultas e vendas e veja quanto falta para atingi-las.',icon:'◎'},
  relatorios:{title:'Relatórios',page:'relatorios',benefit:'Consulte vendas e oportunidades por período e profissional.',icon:'▤'},
  propostas:{title:'Propostas',page:'propostas',benefit:'Padronize a apresentação dos orçamentos e propostas aos pacientes.',icon:'▱'}
 };
 const stages = [
  {name:'Construindo minha clínica',note:'Começando a empreender',icon:'◌',priority:['funil','whatsapp','metas','inteligencia','analise','propostas','tarefas','automacao','gestao','followup','campanhas','diario','anatomia','relatorios']},
  {name:'Consolidando minha operação',note:'Organizando pessoas e processos',icon:'▤',priority:['analise','followup','funil','tarefas','automacao','gestao','whatsapp','diario','inteligencia','campanhas','metas','relatorios','anatomia','propostas']},
  {name:'Expandindo meu negócio',note:'Crescendo com estrutura',icon:'↗',priority:['inteligencia','gestao','automacao','metas','campanhas','funil','diario','tarefas','anatomia','relatorios','followup','analise','propostas','whatsapp']},
  {name:'Buscando uma nova forma de gerir',note:'Evoluindo a gestão',icon:'✧',priority:['anatomia','diario','inteligencia','gestao','relatorios','metas','analise','followup','automacao','tarefas','funil','campanhas','whatsapp','propostas']}
 ];
 const pains = [
  {name:'Minha equipe e o uso do CRM',note:'Adesão, trabalho manual e autonomia',icon:'♙',primary:'analise',priority:['analise','whatsapp','followup','funil','tarefas','automacao','gestao','diario','metas','inteligencia','anatomia','relatorios','campanhas','propostas'],titles:['Comece com um CRM que sua equipe consiga usar.','Uma equipe que sabe o que fazer.','Cresça sem multiplicar o trabalho manual.','Um CRM que trabalha junto com sua equipe.']},
  {name:'Meu atendimento digital',note:'Conectar WhatsApp e automatizar rotinas',icon:'◉',primary:'whatsapp',priority:['whatsapp','automacao','analise','followup','funil','tarefas','campanhas','gestao','inteligencia','diario','anatomia','metas','propostas','relatorios'],titles:['Conecte sua clínica desde o primeiro contato.','Um atendimento digital que acompanha sua operação.','Escale o atendimento sem perder a conexão.','Menos etapas manuais. Mais atendimento.']},
  {name:'Minhas vendas e follow-up',note:'Conversão, retornos e oportunidades perdidas',icon:'↗',primary:'followup',priority:['followup','funil','analise','inteligencia','automacao','propostas','gestao','whatsapp','tarefas','metas','campanhas','diario','anatomia','relatorios'],titles:['Comece certo, desde a primeira oportunidade.','Cada oportunidade importa.','Cresça sem deixar oportunidades escaparem.','Dê uma nova direção às suas vendas.']},
  {name:'Minha gestão e controle',note:'Indicadores, metas e tomada de decisão',icon:'▥',primary:'gestao',priority:['gestao','diario','anatomia','inteligencia','metas','relatorios','tarefas','funil','followup','analise','automacao','campanhas','propostas','whatsapp'],titles:['Construa sua gestão com clareza.','Sua operação sob controle.','Cresça sem perder o controle.','Enxergue além dos números.']},
  {name:'Meu marketing e aquisição',note:'Público, localização e canais de aquisição',icon:'⌖',primary:'inteligencia',priority:['inteligencia','gestao','anatomia','campanhas','funil','relatorios','metas','followup','whatsapp','diario','automacao','analise','propostas','tarefas'],titles:['Conheça quem compra de você.','Entenda o que realmente gera vendas.','Saiba onde concentrar seu crescimento.','Transforme aquisição em decisões melhores.'],intel:[3,1,2,4,6,7,5]},
  {name:'Minha precificação',note:'Preços, descontos e conversão',icon:'$',primary:'inteligencia',priority:['inteligencia','propostas','anatomia','gestao','relatorios','metas','funil','diario','followup','analise','campanhas','automacao','tarefas','whatsapp'],titles:['Comece a construir uma política de preços com dados.','Entenda como o preço influencia suas vendas.','Evolua seus preços com informação.','Precifique com mais clareza.'],intel:[6,4,2,3,1,7,5]},
  {name:'Minha jornada do paciente',note:'Pré e pós-procedimento, prazos e entregas',icon:'▤',primary:'funil',priority:['funil','tarefas','automacao','followup','whatsapp','diario','gestao','analise','campanhas','metas','inteligencia','anatomia','relatorios','propostas'],titles:['Estruture a jornada desde o começo.','Cada etapa do paciente importa.','Garanta continuidade ao crescer.','Organize a jornada de ponta a ponta.']},
  {name:'Meu relacionamento e recompra',note:'Retornos, reativação e continuidade',icon:'◎',primary:'campanhas',priority:['campanhas','funil','automacao','followup','inteligencia','whatsapp','tarefas','gestao','anatomia','analise','diario','propostas','metas','relatorios'],titles:['Construa relacionamentos desde o primeiro atendimento.','O relacionamento não termina na venda.','Cresça também com quem já confia em você.','Retome o relacionamento com seus pacientes.'],intel:[7,3,2,1,4,6,5]},
  {name:'Meu tempo',note:'Menos rotinas manuais e leitura de relatórios',icon:'◷',primary:'anatomia',priority:['anatomia','diario','automacao','analise','tarefas','whatsapp','gestao','followup','funil','inteligencia','campanhas','metas','relatorios','propostas'],titles:['Mais tempo para construir sua clínica.','Mais tempo para exercer a medicina.','Recupere tempo enquanto sua clínica cresce.','Menos relatórios. Mais clareza.']}
 ];
 // A segunda pergunta conserva todas as dores possíveis, mas muda a linguagem e a ordem conforme a fase.
 const phaseQuestions=[
  {prompt:'O que você mais precisa estruturar ao começar sua clínica?',order:[4,5,1,2,0,6,3,7,8],options:[
   ['Preparar minha equipe para usar o sistema','Atendimento e registros desde o começo'],
   ['Estruturar meu atendimento digital','WhatsApp, novos contatos e automação'],
   ['Organizar minhas primeiras vendas','Funil, retornos e conversão'],
   ['Definir como vou acompanhar a clínica','Indicadores, relatórios e metas'],
   ['Atrair meus primeiros pacientes','Marketing, público e canais de aquisição'],
   ['Definir os preços dos meus serviços','Preços, propostas e descontos'],
   ['Organizar a jornada dos pacientes','Etapas antes e depois dos procedimentos'],
   ['Construir relacionamento com pacientes','Retornos e continuidade'],
   ['Conciliar a medicina com a gestão','Menos tarefas manuais e relatórios']
  ]},
  {prompt:'O que mais está dificultando a organização da sua clínica hoje?',order:[0,2,1,3,4,5,6,7,8],options:[
   ['Fazer minha equipe usar o CRM','Adesão e preenchimento do sistema'],
   ['Melhorar meu atendimento digital','WhatsApp e rotinas automatizadas'],
   ['Melhorar minhas vendas e follow-up','Negociações, retornos e perdas'],
   ['Acompanhar melhor minha operação','Indicadores, vendas e desempenho da equipe'],
   ['Melhorar meu marketing e aquisição','Público, canais e resultados'],
   ['Rever minha precificação','Descontos, propostas e conversão'],
   ['Organizar a jornada do paciente','Pré e pós-procedimento e pendências'],
   ['Aumentar o retorno dos pacientes','Relacionamento e recompra'],
   ['Reduzir o tempo que gasto gerindo','Rotinas manuais e leitura de relatórios']
  ]},
  {prompt:'Qual é o principal desafio para sua clínica continuar crescendo?',order:[4,2,0,3,1,5,6,7,8],options:[
   ['Crescer sem sobrecarregar a equipe','Adoção do sistema e divisão de trabalho'],
   ['Atender mais contatos sem perder qualidade','WhatsApp e automação'],
   ['Converter mais oportunidades em vendas','Volume, follow-up e conversão'],
   ['Acompanhar resultados à medida que cresço','Metas, profissionais e indicadores'],
   ['Expandir minha aquisição de pacientes','Novos públicos, regiões e canais'],
   ['Ajustar a precificação para crescer','Preços praticados, descontos e conversão'],
   ['Manter a jornada organizada com mais pacientes','Etapas, prazos e responsabilidades'],
   ['Crescer também com os pacientes que já tenho','Recorrência e reativação'],
   ['Liberar meu tempo para a expansão','Menos trabalho manual e relatórios']
  ]},
  {prompt:'O que você mais gostaria de mudar na forma de gerir sua clínica?',order:[3,8,0,2,4,5,1,6,7],options:[
   ['Ter uma equipe que use o sistema de verdade','Autonomia e menos preenchimento manual'],
   ['Modernizar o atendimento digital','WhatsApp, registros e automação'],
   ['Ter mais controle sobre minhas vendas','Conversão e acompanhamento das negociações'],
   ['Tomar decisões com base em dados','Indicadores, relatórios e metas'],
   ['Investir melhor na aquisição de pacientes','Perfil, canais e conversão'],
   ['Tomar melhores decisões sobre preços','Dados de propostas e perdas'],
   ['Acompanhar toda a jornada do paciente','Pré e pós-procedimento e pendências'],
   ['Melhorar a continuidade do relacionamento','Retornos, reativação e recompra'],
   ['Gerir a clínica com menos tempo de tela','Respostas rápidas e controle diário']
  ]}
 ];
 // Cada dor tem quatro objetivos próprios. Cada objetivo define duas funcionalidades diretamente
 // relacionadas, apoios específicos e, quando pertinente, o primeiro recorte de Inteligência.
 // Os quatro rótulos de cada objetivo correspondem às quatro fases da clínica.
 const objective=(names,icon,core,support,extra={})=>({names,icon,core,support,...extra});
 const objectives=[
  {prompt:'O que mais ajudaria sua equipe a usar o sistema?',choices:[
   objective(['Evitar que a equipe tenha de preencher tudo à mão','Reduzir o preenchimento manual do CRM','Evitar que o aumento de atendimentos gere mais digitação','Atualizar o CRM sem depender de preenchimento manual'],'✧',['analise','whatsapp'],['followup','automacao','tarefas','funil']),
   objective(['Mostrar à equipe quais pacientes precisam de atenção','Saber quais atendimentos estão sem follow-up','Identificar pendências mesmo com muitos atendimentos','Ver o que está desatualizado sem cobrar cada vendedor'],'◉',['followup','tarefas'],['analise','funil','automacao','diario']),
   objective(['Definir quem faz cada atividade e em qual prazo','Distribuir tarefas e acompanhar responsabilidades','Dividir o trabalho entre mais pessoas','Acompanhar responsabilidades sem depender de cobranças'],'✓',['tarefas','funil'],['followup','automacao','analise','gestao']),
   objective(['Criar o hábito de acompanhar as negociações no sistema','Ver se as oportunidades estão sendo acompanhadas','Acompanhar todas as negociações com o volume crescente','Identificar negociações e retornos que exigem atenção'],'▤',['funil','followup'],['analise','tarefas','gestao','diario'])
  ]},
  {prompt:'O que você quer melhorar no atendimento pelo WhatsApp?',choices:[
   objective(['Cadastrar automaticamente quem entrar em contato','Parar de cadastrar pacientes manualmente','Registrar novos contatos sem aumentar o trabalho','Criar contatos e oportunidades direto das conversas'],'◉',['whatsapp','funil'],['automacao','analise','followup','tarefas']),
   objective(['Programar minhas primeiras mensagens de retorno','Automatizar mensagens repetitivas','Automatizar retornos mesmo com muitos contatos','Diminuir tarefas manuais com mensagens programadas'],'⌘',['automacao','whatsapp'],['analise','followup','tarefas','campanhas']),
   objective(['Usar o atendimento para preparar o próximo passo','Gerar o follow-up a partir do atendimento','Atualizar o sistema com menos trabalho por atendimento','Transformar conversas em tarefas e registros com um clique'],'✧',['analise','automacao'],['whatsapp','followup','funil','tarefas']),
   objective(['Não deixar novos pacientes sem resposta de retorno','Saber quais pacientes precisam de follow-up','Evitar que retornos se percam com o aumento de contatos','Identificar os retornos pendentes no próprio WhatsApp'],'◉',['followup','automacao'],['whatsapp','analise','funil','tarefas'])
  ]},
  {prompt:'Qual parte das vendas você mais quer melhorar?',choices:[
   objective(['Criar uma rotina de retorno desde os primeiros contatos','Evitar que minha equipe esqueça os retornos','Acompanhar mais negociações sem esquecer retornos','Identificar e retomar os acompanhamentos pendentes'],'◉',['followup','analise'],['automacao','funil','tarefas','whatsapp']),
   objective(['Converter meus primeiros contatos em consultas','Aumentar a conversão das negociações em vendas','Melhorar a conversão enquanto o volume aumenta','Identificar em quais etapas a conversão pode melhorar'],'↗',['inteligencia','gestao'],['funil','followup','metas','analise'],{intel:[4,3,6],benefit:'Compare conversões e motivos de perda para identificar onde as negociações precisam melhorar.'}),
   objective(['Registrar os motivos pelos quais perco vendas','Descobrir por que estou perdendo vendas','Identificar os principais motivos de perda no crescimento','Entender as objeções que mais prejudicam as vendas'],'▤',['inteligencia','anatomia'],['relatorios','gestao','funil','propostas'],{intel:[4,6,3],ask:[0,3,2],benefit:'Analise os motivos de perda registrados, como preço, falta de retorno e disponibilidade.'}),
   objective(['Organizar cada negociação em etapas','Visualizar em que etapa está cada negociação','Controlar o volume de negociações por etapa','Saber em que etapa preciso atuar em cada negociação'],'▤',['funil','followup'],['analise','tarefas','automacao','gestao'])
  ]},
  {prompt:'Que tipo de informação mais ajudaria você a gerir a clínica?',choices:[
   objective(['Começar a acompanhar vendas e conversão','Ver vendas e desempenho por profissional','Comparar resultados das equipes e profissionais','Consultar os resultados por período e profissional'],'▥',['gestao','relatorios'],['metas','inteligencia','anatomia','diario']),
   objective(['Receber um resumo diário do início da operação','Receber os indicadores da clínica no WhatsApp','Acompanhar diariamente os resultados enquanto cresço','Ter controle diário sem abrir o sistema'],'◷',['diario','gestao'],['metas','relatorios','followup','tarefas']),
   objective(['Fazer perguntas aos dados conforme o histórico crescer','Perguntar sobre os resultados sem ler relatórios','Obter respostas rápidas sobre o desempenho','Consultar meus indicadores apenas fazendo perguntas'],'✳',['anatomia','gestao'],['inteligencia','relatorios','diario','metas'],{ask:[0,5,2,4]}),
   objective(['Estabelecer minhas primeiras metas de consultas e vendas','Acompanhar quanto falta para atingir minhas metas','Definir e acompanhar metas conforme a clínica cresce','Comparar metas com resultados realizados'],'◎',['metas','gestao'],['relatorios','diario','anatomia','inteligencia'])
  ]},
  {prompt:'Qual é sua prioridade na aquisição de pacientes?',choices:[
   objective(['Descobrir qual é o perfil de paciente que compra de mim','Entender quem realmente compra na minha clínica','Identificar os perfis de pacientes com potencial de crescimento','Definir meu público com base em quem realmente compra'],'♙',['inteligencia','anatomia'],['gestao','relatorios','funil','metas'],{intel:[2,5,1,3],ask:[1,5,2,0],benefit:'Identifique as faixas etárias e os perfis dos compradores para orientar conteúdo e comunicação.'}),
   objective(['Descobrir de quais regiões vêm meus pacientes','Identificar as regiões onde tenho melhores resultados','Descobrir onde posso ampliar minha atuação','Direcionar minhas campanhas às regiões com melhores conversões'],'⌖',['inteligencia','relatorios'],['gestao','anatomia','metas','funil'],{intel:[1,3,2],ask:[1,0,2,5],benefit:'Cruze a localização dos pacientes com vendas e conversão para orientar o tráfego pago e as campanhas regionais.'}),
   objective(['Descobrir quais canais trazem pacientes que compram','Saber quais canais de aquisição geram mais vendas','Identificar os canais que sustentam meu crescimento','Comparar canais para direcionar melhor o investimento em marketing'],'◎',['inteligencia','gestao'],['relatorios','anatomia','whatsapp','metas'],{intel:[3,1,2,4],ask:[1,0,5,2],benefit:'Compare canais de aquisição, oportunidades e vendas para identificar aqueles que efetivamente convertem.'}),
   objective(['Transformar os primeiros contatos de campanhas em consultas','Converter mais contatos do marketing em vendas','Aumentar a conversão dos contatos gerados pelo marketing','Identificar e corrigir oportunidades de melhoria entre o contato e a venda'],'↗',['inteligencia','whatsapp','followup'],['analise','funil','gestao','automacao'],{intel:[3,4,6],ask:[1,2,0,3],benefit:'Compare a aquisição com a conversão para descobrir quais contatos avançam para venda.'})
  ]},
  {prompt:'O que você precisa resolver na precificação?',choices:[
   objective(['Criar uma base de preços e acompanhar as primeiras vendas','Avaliar se meus preços fazem sentido comercialmente','Revisar minha política de preços conforme cresço','Avaliar meu posicionamento de preço com dados'],'$',['inteligencia','propostas'],['gestao','relatorios','anatomia','metas'],{intel:[6,4,2],benefit:'Compare preços ofertados, valores fechados e conversão para avaliar sua estratégia de preços.'}),
   objective(['Registrar as objeções de preço das primeiras negociações','Entender se preço é um motivo frequente de perda','Descobrir quais ofertas têm mais objeções de preço','Entender se a percepção de valor está afetando as vendas'],'↗',['inteligencia','anatomia'],['propostas','relatorios','gestao','funil'],{intel:[4,6,2],ask:[3,5,0,2],benefit:'Compare os motivos de perda com os preços praticados antes de decidir por mudanças.'}),
   objective(['Padronizar minhas primeiras propostas','Padronizar os valores e condições que apresento','Manter as propostas consistentes entre profissionais','Controlar a apresentação dos valores e condições comerciais'],'▱',['propostas','inteligencia'],['funil','gestao','relatorios','analise'],{intel:[6,4,2],benefit:'Compare ofertas e valores fechados para avaliar como as condições comerciais se relacionam com as vendas.'}),
   objective(['Registrar os valores oferecidos e fechados','Acompanhar descontos e valores fechados','Comparar descontos, preços e conversão no crescimento','Avaliar o impacto dos descontos na conversão'],'▥',['inteligencia','gestao'],['relatorios','propostas','anatomia','metas'],{intel:[6,4,2],ask:[5,3,0,2],benefit:'Analise preços ofertados, valores fechados, descontos e conversão para orientar suas decisões.'})
  ]},
  {prompt:'Em qual parte da jornada do paciente você mais precisa de ajuda?',choices:[
   objective(['Estruturar o preparo antes do procedimento','Controlar pendências do pré-procedimento','Organizar o pré-procedimento de mais pacientes','Visualizar o que ainda falta antes de cada procedimento'],'▤',['funil','tarefas'],['automacao','followup','whatsapp','diario'],{journey:'pre'}),
   objective(['Definir uma rotina de acompanhamento pós-procedimento','Acompanhar os retornos depois dos procedimentos','Manter o pós-procedimento organizado com mais pacientes','Controlar os retornos previstos após os procedimentos'],'▤',['funil','automacao'],['tarefas','followup','campanhas','whatsapp'],{journey:'pos'}),
   objective(['Definir responsáveis e prazos de cada etapa','Evitar tarefas pendentes e atrasadas','Distribuir as atividades da jornada entre a equipe','Ver o que está pendente e quem é responsável'],'✓',['tarefas','funil'],['automacao','gestao','diario','followup'],{journey:'pre'}),
   objective(['Programar lembretes para os pacientes','Automatizar mensagens ao longo da jornada','Programar lembretes sem aumentar trabalho manual','Garantir comunicação programada antes e depois do procedimento'],'⌘',['automacao','funil'],['tarefas','whatsapp','followup','campanhas'],{journey:'pre'})
  ]},
  {prompt:'Como você gostaria de melhorar o relacionamento com seus pacientes?',choices:[
   objective(['Começar a entender quais pacientes retornam','Descobrir quais pacientes costumam voltar','Identificar oportunidades de recorrência na minha base','Entender o perfil dos pacientes que voltam a comprar'],'◎',['inteligencia','funil'],['campanhas','relatorios','gestao','anatomia'],{intel:[7,2,3],benefit:'Analise a recorrência e os perfis dos pacientes que voltam a comprar.'}),
   objective(['Preparar uma rotina para reativar contatos','Retomar negociações que deixaram de responder','Reativar oportunidades da minha base de pacientes','Identificar e retomar oportunidades que ficaram paradas'],'◉',['campanhas','followup'],['automacao','analise','funil','inteligencia'],{intel:[7,4,3]}),
   objective(['Programar retornos depois do primeiro atendimento','Acompanhar retornos e manter contato na data certa','Automatizar retornos de um volume maior de pacientes','Não depender da memória da equipe para retomar o contato'],'⌘',['automacao','funil'],['tarefas','followup','campanhas','whatsapp'],{journey:'pos'}),
   objective(['Criar campanhas para grupos de pacientes','Enviar campanhas para públicos específicos da minha base','Segmentar minha base para campanhas de relacionamento','Criar campanhas com base no histórico de relacionamento'],'◎',['campanhas','inteligencia'],['automacao','funil','relatorios','gestao'],{intel:[7,2,3],benefit:'Analise grupos e recorrência para orientar ações de relacionamento com a base existente.'})
  ]},
  {prompt:'O que mais ajudaria a liberar seu tempo?',choices:[
   objective(['Consultar meus dados sem abrir vários relatórios','Obter respostas sem abrir vários relatórios','Obter respostas rápidas durante a expansão','Responder perguntas pontuais sem ler relatórios inteiros'],'✳',['anatomia','gestao'],['inteligencia','relatorios','diario','metas'],{ask:[0,5,2,4]}),
   objective(['Receber os primeiros indicadores no WhatsApp','Receber diariamente os resultados da clínica','Receber um resumo dos indicadores a cada manhã','Receber meus indicadores no WhatsApp sem abrir o sistema'],'◷',['diario','gestao'],['metas','relatorios','followup','anatomia']),
   objective(['Registrar os primeiros atendimentos sem digitação manual','Atualizar o CRM a partir da conversa','Reduzir o preenchimento manual conforme cresço','Registrar informações do WhatsApp sem digitá-las novamente'],'✧',['analise','whatsapp'],['followup','automacao','tarefas','funil']),
   objective(['Programar lembretes de retorno','Automatizar tarefas e retornos repetitivos','Programar rotinas para reduzir trabalho manual','Diminuir as cobranças de atividades e retornos com automações'],'⌘',['automacao','tarefas'],['followup','funil','whatsapp','analise'])
  ]}
 ];
 function question(step,answers=[]){
  if(step===0)return {t:'Em que momento da sua história você está?',options:stages.map((o,id)=>({id,name:o.name,note:o.note,icon:o.icon}))};
  const s=answers[0],p=answers[1],phase=phaseQuestions[s];
  if(!phase)throw new RangeError('Fase inválida');
  if(step===1)return {t:phase.prompt,options:phase.order.map(id=>({id,name:phase.options[id][0],note:phase.options[id][1],icon:pains[id].icon}))};
  const branch=objectives[p];
  if(step!==2||!branch)throw new RangeError('Dor inválida');
  return {t:branch.prompt,options:[...branch.choices.map((o,id)=>({id,name:o.names[s],note:'',icon:o.icon})),{id:branch.choices.length,name:'Todas as opções acima',note:'Quero soluções para todas essas necessidades.',icon:'✧',all:true}]};
 }
 function answerLabels(answers=[]){return answers.map((id,step)=>question(step,answers).options.find(o=>o.id===id)?.name).filter(Boolean)}
 const specialBenefits={
  0:{analise:'Clique em Análise Inteligente e aprove o follow-up, a próxima tarefa e a mudança de etapa no funil, sem preencher tudo manualmente.',whatsapp:'Atenda pelo WhatsApp e deixe a UNIC criar o contato e a oportunidade automaticamente.',followup:'O nome do paciente fica vermelho no WhatsApp quando seu follow-up está desatualizado.'},
  1:{whatsapp:'Quando o paciente chama, a UNIC cria o contato e a oportunidade no funil automaticamente.',automacao:'Programe mensagens e ações automáticas, como o retorno combinado com o paciente.'},
  2:{followup:'Veja pelo nome em vermelho no WhatsApp quais pacientes precisam de atualização do follow-up.',funil:'Visualize cada oportunidade, sua etapa e as prioridades de retorno.',inteligencia:'Entenda conversão, comportamento da equipe e motivos de perda.'},
  3:{diario:'Receba um relatório diário dos indicadores no seu WhatsApp, sem abrir o sistema.',anatomia:'Pergunte sobre os resultados da clínica e receba respostas sem abrir vários relatórios.',gestao:'Acompanhe vendas, históricos e desempenho por profissional.'},
  4:{inteligencia:'Identifique o perfil comprador, distribuição geográfica e canais que geram vendas.',anatomia:'Faça perguntas sobre os resultados dos canais de aquisição.',gestao:'Acompanhe a evolução das vendas e conversões.'},
  5:{inteligencia:'Compare preços ofertados e fechados, descontos e conversão com seus dados.',propostas:'Padronize a apresentação e os valores das propostas.'},
  6:{funil:'Organize as etapas comerciais, pré e pós-procedimento, e visualize as pendências.',tarefas:'Defina responsáveis e prazos para as atividades de cada etapa.',automacao:'Organize ações recorrentes vinculadas à jornada do paciente.'},
  7:{campanhas:'Segmente pacientes e prepare ações de relacionamento e reativação.',funil:'Acompanhe retornos e a continuidade do relacionamento no pós-procedimento.',inteligencia:'Entenda a recorrência comercial e os perfis de quem retorna.',automacao:'Programe ações de comunicação conforme os fluxos configurados.'},
  8:{anatomia:'Pergunte sobre seus indicadores sem precisar navegar por relatórios.',diario:'Receba um relatório diário dos indicadores no WhatsApp.',analise:'A UNIC prepara o follow-up, a próxima tarefa e a movimentação no funil a partir da conversa; sua equipe revisa e aprova.'}
 };

 const goalTitles=[
  ['Reduza o preenchimento manual do CRM.','Identifique os acompanhamentos pendentes.','Organize as responsabilidades da equipe.','Tenha as negociações sob controle.'],
  ['Cadastre pacientes direto do WhatsApp.','Automatize as mensagens de retorno.','Transforme conversas em registros e tarefas.','Acompanhe os retornos no WhatsApp.'],
  ['Cada oportunidade importa.','Melhore a conversão das negociações.','Entenda por que você perde vendas.','Veja em que etapa está cada negociação.'],
  ['Acompanhe o desempenho comercial.','Controle da sua clínica, todos os dias.','Pergunte sobre os dados da sua clínica.','Acompanhe o progresso de suas metas.'],
  ['Conheça quem compra de você.','Entenda de onde vêm seus pacientes.','Descubra quais canais geram vendas.','Transforme mais contatos em consultas.'],
  ['Avalie sua estratégia de preços.','Entenda as objeções de preço.','Padronize suas propostas comerciais.','Compare preços e conversão.'],
  ['Organize o pré-procedimento.','Acompanhe o pós-procedimento.','Acompanhe tarefas e prazos da jornada.','Programe a comunicação com seus pacientes.'],
  ['Entenda a recorrência dos pacientes.','Retome oportunidades que ficaram paradas.','Programe os retornos de seus pacientes.','Crie campanhas para sua base de pacientes.'],
  ['Obtenha respostas sem abrir relatórios.','Receba seus indicadores pelo WhatsApp.','Atualize o CRM com menos trabalho manual.','Automatize as rotinas repetitivas.']
 ];
 const rank=(a,id)=>{const i=a.indexOf(id);return i<0?0:1-i/Math.max(1,a.length-1)};
 const intelDefault=[1,2,3,4,6,7,5],askDefault=[2,0,1,3,4,5];
 // Modo completo: reúne as funcionalidades essenciais de cada um dos quatro objetivos,
 // sem duplicar telas nem cortar uma solução necessária para manter um número artificial de cartões.
 const allTitles=[
  'Sua equipe pode trabalhar com menos esforço manual.',
  'Conecte e automatize toda a rotina de atendimento.',
  'Acompanhe cada oportunidade, do contato à venda.',
  'Tenha uma visão completa da gestão comercial.',
  'Da aquisição de pacientes à conversão em vendas.',
  'Precifique e acompanhe seus resultados comerciais.',
  'Organize toda a jornada do paciente.',
  'Mantenha o relacionamento com seus pacientes.',
  'Liberte seu tempo das rotinas manuais.'
 ];
 const allBenefits=[
  {analise:'Prepare e aprove follow-ups, tarefas e mudanças de etapa a partir da conversa.',whatsapp:'Cadastre contatos e oportunidades automaticamente pelo WhatsApp.',followup:'Veja pelo nome em vermelho quais pacientes precisam de atualização.',tarefas:'Defina responsáveis e prazos e acompanhe as pendências.',funil:'Visualize a etapa de cada negociação e as prioridades de retorno.'},
  {whatsapp:'Crie automaticamente o cadastro e a oportunidade a partir do primeiro contato.',funil:'Acompanhe as etapas de cada atendimento e negociação.',automacao:'Programe mensagens de retorno, lembretes e outras rotinas.',analise:'Transforme conversas em follow-ups, tarefas e sugestões de atualização.',followup:'Identifique os acompanhamentos desatualizados no WhatsApp.'},
  {followup:'Identifique retornos desatualizados sem sair do WhatsApp.',analise:'Prepare o follow-up e a próxima tarefa sem preencher tudo manualmente.',inteligencia:'Compare conversões e motivos de perda para identificar pontos de melhoria.',gestao:'Acompanhe vendas, conversão e desempenho por profissional.',anatomia:'Pergunte sobre vendas e perdas e receba respostas baseadas nos dados.',funil:'Saiba qual é a etapa de cada negociação e onde é necessário atuar.'},
  {gestao:'Acompanhe vendas, conversão, históricos e desempenho por profissional.',relatorios:'Consulte resultados detalhados por período e profissional.',diario:'Receba os indicadores da clínica diariamente no WhatsApp.',anatomia:'Pergunte sobre os dados sem precisar abrir vários relatórios.',metas:'Defina metas comerciais e acompanhe os resultados realizados.'},
  {inteligencia:'Compare o perfil dos compradores, as regiões, os canais de aquisição e a conversão para orientar seu marketing.',whatsapp:'Crie o cadastro e a oportunidade quando um novo paciente entra em contato.',followup:'Identifique os contatos vindos do marketing que precisam de acompanhamento.',gestao:'Acompanhe a evolução das oportunidades, vendas e conversão.',anatomia:'Pergunte sobre os resultados da aquisição e os dados dos pacientes.',relatorios:'Consulte os resultados comerciais por período e profissional.'},
  {inteligencia:'Compare preços ofertados e fechados, descontos, conversão e motivos de perda.',propostas:'Padronize valores e condições das propostas apresentadas aos pacientes.',anatomia:'Pergunte sobre preços, vendas e objeções com base no histórico.',gestao:'Acompanhe vendas, conversão e desempenho comercial.'},
  {funil:'Organize o pré e o pós-procedimento e visualize a etapa e as pendências de cada paciente.',tarefas:'Defina responsáveis e prazos para as atividades da jornada.',automacao:'Programe mensagens e lembretes antes e depois do procedimento.',followup:'Veja quais pacientes precisam de atualização no WhatsApp.',whatsapp:'Acompanhe as conversas e os contatos de cada paciente.'},
  {inteligencia:'Analise a recorrência e os perfis de quem volta a comprar.',funil:'Acompanhe retornos e etapas do relacionamento com cada paciente.',campanhas:'Segmente sua base e prepare campanhas de retorno e reativação.',followup:'Identifique oportunidades com acompanhamento desatualizado.',automacao:'Programe ações e mensagens de retorno conforme as configurações.'},
  {anatomia:'Faça perguntas aos dados e receba respostas sem abrir vários relatórios.',gestao:'Veja os principais resultados da clínica em um só lugar.',diario:'Receba o relatório diário de indicadores no WhatsApp.',analise:'Prepare follow-ups, tarefas e atualizações a partir da conversa.',whatsapp:'Crie contatos e oportunidades automaticamente.',automacao:'Programe rotinas e mensagens automáticas.',tarefas:'Organize prazos e responsabilidades sem depender da memória da equipe.'}
 ];
 function recommendAll(stageIndex,painIndex){
  const stage=stages[stageIndex],pain=pains[painIndex],branch=objectives[painIndex];
  if(!stage||!pain||!branch)throw new RangeError('Respostas inválidas');
  const goals=branch.choices,coreIds=[...new Set(goals.flatMap(g=>g.core))];
  const countCore=id=>goals.filter(g=>g.core.includes(id)).length;
  const score=id=>.45*rank(stage.priority,id)+.55*rank(pain.priority,id);
  const ids=coreIds.sort((a,b)=>Number(b===pain.primary)-Number(a===pain.primary)||countCore(b)-countCore(a)||score(b)-score(a));
  const support=[...new Set(goals.flatMap(g=>g.support))].filter(id=>!ids.includes(id)).sort((a,b)=>score(b)-score(a));
  while(ids.length<4&&support.length)ids.push(support.shift());
  const labels=answerLabels([stageIndex,painIndex,goals.length]);
  const intelOrder=[...new Set([...(pain.intel??[]),...goals.flatMap(g=>g.intel??[]),...intelDefault])];
  const askOrder=[...new Set([...goals.flatMap(g=>g.ask??[]),...askDefault])].slice(0,4);
  return {all:true,title:allTitles[painIndex],stage:labels[0],pain:labels[1],goal:labels[2],selectedGoals:goals.map(g=>g.names[stageIndex]),
   coverage:goals.map(g=>({goal:g.names[stageIndex],features:g.core.slice()})),
   items:ids.map(id=>({...features[id],id,benefit:stageIndex===0&&id==='inteligencia'?'Conforme seu histórico crescer, '+(allBenefits[painIndex]?.[id]||features[id].benefit).replace(/^./,c=>c.toLowerCase()):allBenefits[painIndex]?.[id]||specialBenefits[painIndex]?.[id]||features[id].benefit})),
   route:ids.map(id=>features[id].page),intelOrder,askOrder,journey:painIndex===6?'pre':painIndex===7?'pos':undefined};
 }
 function recommend(stageIndex,painIndex,goalIndex){
  if(objectives[painIndex]&&goalIndex===objectives[painIndex].choices.length)return recommendAll(stageIndex,painIndex);
  const stage=stages[stageIndex],pain=pains[painIndex],goal=objectives[painIndex]?.choices[goalIndex];
  if(!stage||!pain||!goal)throw new RangeError('Respostas inválidas');
  const score=id=>.38*rank(stage.priority,id)+.22*rank(pain.priority,id)+.40*rank(goal.support,id);
  const ids=[...goal.core,...goal.support.slice().sort((a,b)=>score(b)-score(a)||goal.support.indexOf(a)-goal.support.indexOf(b)).slice(0,4-goal.core.length)];
  const labels=answerLabels([stageIndex,painIndex,goalIndex]);
  const intelOrder=[...new Set([...(goal.intel??pain.intel??[]),...intelDefault])];
  const benefits={
   ...(goal.benefit?{inteligencia:goal.benefit}:{}),
   ...(painIndex===4&&goalIndex===0?{anatomia:'Pergunte sobre o perfil de quem compra na sua clínica e receba respostas com base no histórico.'}:{}),
   ...(painIndex===4&&goalIndex===1?{relatorios:'Consulte os resultados comerciais em detalhe para complementar a análise das regiões que geram vendas.'}:{}),
   ...(painIndex===4&&goalIndex===2?{gestao:'Acompanhe a evolução das vendas e a conversão para avaliar o resultado da aquisição.'}:{}),
   ...(painIndex===4&&goalIndex===3?{whatsapp:'Ao receber um novo contato de campanha, a UNIC cria o cadastro e a oportunidade automaticamente.',followup:'Veja no WhatsApp quais negociações vindas do marketing precisam de atualização do follow-up.'}:{})
  };
  const benefitFor=id=>{
   let copy=benefits[id]||specialBenefits[painIndex]?.[id]||features[id].benefit;
   if(stageIndex===0&&id==='inteligencia')copy='Conforme seu histórico crescer, '+copy.charAt(0).toLowerCase()+copy.slice(1);
   return copy;
  };
  return {title:goalTitles[painIndex][goalIndex],stage:labels[0],pain:labels[1],goal:labels[2],
   items:ids.map(id=>({id,...features[id],benefit:benefitFor(id)})),
   route:ids.map(id=>features[id].page),intelOrder,askOrder:[...new Set([...(goal.ask??[]),...askDefault])].slice(0,4),journey:goal.journey};
 }
 return {features,stages,pains,objectives,phaseQuestions,question,answerLabels,recommend};

})();
if(typeof module!=='undefined'&&module.exports)module.exports=UNICRecommendation;
