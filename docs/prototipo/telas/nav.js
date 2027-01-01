// Liga os botões do protótipo: texto clicado -> tela. Vale o mapa da tela, depois o do grupo.
{
const T=location.pathname.split('/').pop().replace('.html','');
const conta={'Assinatura e créditos':'psicologo-assinatura','Configurações':'psicologo-configuracoes','Cobrança':'psicologo-cobranca','Modelos':'psicologo-modelos','Histórico de acessos':'psicologo-acessos','Exportar e cancelar':'psicologo-exportar'};
const abas={'Resumo':'psicologo-paciente-resumo','Linha do tempo':'psicologo-paciente-linha-do-tempo','Prontuário':'psicologo-paciente-prontuario','Tarefas e escalas':'psicologo-paciente-tarefas','Plano de segurança':'psicologo-paciente-plano-seguranca','Sessões e pagamentos':'psicologo-paciente-sessoes','Documentos':'psicologo-paciente-documentos','Cadastro':'psicologo-paciente-cadastro','Dados':'psicologo-paciente-cadastro','Acompanhamento':'psicologo-paciente-acompanhamento','Anamnese':'psicologo-paciente-anamnese','Anotações privadas':'psicologo-paciente-anotacoes','Perguntar ao histórico':'painel-perguntar-ao-historico'};
const fin={'Visão geral':'psicologo-financeiro','Cobranças':'psicologo-recebimentos','Despesas':'psicologo-despesas','Extrato':'psicologo-extrato','Recibos e notas':'psicologo-receita-saude','Receita Saúde':'psicologo-receita-saude','Notas fiscais':'psicologo-notas-fiscais','Relatórios':'psicologo-relatorios','Nova cobrança':'painel-nova-cobranca','Nova despesa':'painel-nova-despesa','Renovar':'painel-nova-cobranca'};
const lista={'Em atendimento':'psicologo-pacientes','Fila de espera':'psicologo-pacientes-espera','Sem sessão marcada':'psicologo-pacientes-sem-sessao','Encerrados':'psicologo-pacientes-encerrados','Importar':'psicologo-importar','Novo paciente':'psicologo-novo-paciente'};
const psi={'Hoje':'psicologo-hoje','Agenda':'psicologo-agenda','Pacientes':'psicologo-pacientes','Financeiro':'psicologo-financeiro','Helena Prado':'psicologo-assinatura','Marcar sessão':'painel-marcar-sessao'};
const pac={'Hoje':'paciente-hoje','Tarefas':'paciente-tarefas','Histórico':'paciente-historico','Perfil':'paciente-perfil','Preciso de ajuda':'paciente-plano-seguranca'};
const cli={'Em atendimento':'clinica-pacientes','Fila de espera':'clinica-pacientes-espera','Agenda':'clinica-agenda','Pacientes':'clinica-pacientes','Salas':'clinica-salas','Visão geral':'clinica-financeiro','Repasses':'clinica-repasses','Relatórios':'clinica-relatorios','Equipe':'clinica-equipe','Financeiro':'clinica-financeiro','Dados da clínica':'clinica-dados'};
const adm={'Contas':'admin-contas','Cobranças':'admin-cobrancas','Falhas':'admin-falhas','Pedidos de dados':'admin-pedidos-de-dados'};
const site={'Início':'site-inicio','Preços':'site-precos','Segurança':'site-seguranca','Entrar':'psicologo-entrar','Criar conta':'psicologo-criar-conta','Termos':'site-termos','Privacidade':'site-privacidade','Termos de uso':'site-termos','Política de privacidade':'site-privacidade','Ver preços':'site-precos','Começar grátis':'psicologo-criar-conta','Ler a política':'site-privacidade'};
const M={
'psicologo-entrar':{'Entrar':'psicologo-codigo','Criar conta':'psicologo-criar-conta'},
'psicologo-codigo':{'Confirmar':'psicologo-hoje'},
'psicologo-ativar-codigo':{'Ativar':'psicologo-hoje-vazio'},
'psicologo-criar-conta':{'Criar conta':'psicologo-ativar-codigo','Já tenho conta':'psicologo-entrar','termos':'site-termos','política de privacidade':'site-privacidade'},
'psicologo-hoje':{'Iniciar sessão':'psicologo-sessao','Abrir resumo completo':'psicologo-paciente-resumo','Marina Lopes':'psicologo-paciente-resumo','Ver resposta':'painel-resposta-de-risco','Assinar evolução':'psicologo-revisar-evolucao','Perguntar ao histórico':'painel-perguntar-ao-historico'},
'psicologo-hoje-vazio':{'Ver a semana':'psicologo-agenda'},
'psicologo-agenda':{'Bloquear horário':'painel-bloquear-horario','Agendamento online':'psicologo-agenda-online','Google Agenda conectado':'psicologo-configuracoes','09:00 Pedido de Sofia':'psicologo-agenda-online','17:00 Lívia Duarte':'painel-falta','Lívia Duarte':'painel-falta','14:00 Marina Lopes':'psicologo-paciente-resumo','Marina Lopes':'psicologo-paciente-resumo'},
'psicologo-pacientes':{'Novo paciente':'psicologo-novo-paciente','Marina Lopes':'psicologo-paciente-resumo','Paula Meireles':'psicologo-linha-do-tempo-vazio','Marcou risco na escala':'painel-resposta-de-risco','Rafael Moura':'painel-resposta-de-risco'},
'psicologo-pacientes-vazio':{'Importar uma planilha':'psicologo-importar','Novo paciente':'psicologo-novo-paciente'},
'psicologo-novo-paciente':{'Continuar':'psicologo-novo-paciente-registro','Acompanhamento':'psicologo-novo-paciente-registro','Salvar e sair':'psicologo-pacientes'},
'psicologo-novo-paciente-registro':{'Enviar convite':'psicologo-pacientes','Cadastro':'psicologo-novo-paciente','Ver a mensagem':'paciente-convite'},
'psicologo-importar':{'Importar 35 pacientes':'psicologo-pacientes','Cancelar':'psicologo-pacientes'},
'psicologo-pacientes-espera':{'Oferecer horário':'painel-oferecer-horario'},
'psicologo-agenda-online':{'Voltar para a agenda':'psicologo-agenda','Ver a página':'paciente-agendar'},
'psicologo-paciente-sessoes':{'Ver':'psicologo-paciente-prontuario','Registrar pagamento':'painel-registrar-pagamento'},
'psicologo-paciente-cadastro':{'Encerrar atendimento':'painel-encerrar-atendimento'},
'psicologo-paciente-anamnese':{'Trocar modelo':'psicologo-modelos'},
'psicologo-paciente-documentos':{'Novo documento':'painel-novo-documento','Continuar':'psicologo-documento'},
'psicologo-documento':{'Voltar para documentos':'psicologo-paciente-documentos','Assinar':'psicologo-paciente-documentos','Buscar no prontuário':'painel-perguntar-ao-historico'},
'psicologo-financeiro':{'Cobrar':'painel-cobrar-varios','2 cobranças em atraso':'painel-cobrar-varios'},
'psicologo-linha-do-tempo-vazio':{'Reenviar convite':'psicologo-pacientes'},
'psicologo-paciente-resumo':{'Ver':'psicologo-paciente-sessoes','Iniciar sessão':'psicologo-sessao','Ver os dias':'psicologo-paciente-linha-do-tempo','8 de setembro':'psicologo-paciente-prontuario','Domingo, 21:10':'painel-registro-do-paciente'},
'psicologo-paciente-linha-do-tempo':{'Ver os dias':'painel-registro-do-paciente','“No sábado eu não parava.”':'painel-registro-do-paciente'},
'psicologo-paciente-prontuario':{'Anotações privadas':'psicologo-paciente-anotacoes','Adicionar adendo':'painel-adendo'},
'psicologo-paciente-tarefas':{'Enviar tarefa ou escala':'painel-enviar-tarefa'},
'psicologo-paciente-plano-seguranca':{'Ver como a paciente vê':'paciente-plano-seguranca'},
'psicologo-paciente-acompanhamento':{'O que ela compartilha com você':'painel-o-que-e-compartilhado','Ver':'painel-o-que-e-compartilhado'},
'psicologo-sessao':{'Encerrar sessão':'estado-preparando-rascunho','Ver a linha do tempo':'psicologo-paciente-linha-do-tempo'},
'psicologo-sem-creditos':{'Encerrar sessão':'psicologo-revisar-evolucao','Comprar créditos':'painel-comprar-creditos','Ver a linha do tempo':'psicologo-paciente-linha-do-tempo'},
'estado-preparando-rascunho':{'Escrever eu mesma':'psicologo-revisar-evolucao','Marina Lopes':'psicologo-paciente-resumo','Preparando o rascunho':'psicologo-revisar-evolucao'},
'estado-erro-transcricao':{'Tentar de novo':'estado-preparando-rascunho','Escrever a evolução':'psicologo-revisar-evolucao','Marina Lopes':'psicologo-paciente-resumo'},
'psicologo-revisar-evolucao':{'Assinar evolução':'psicologo-paciente-prontuario','Marina Lopes':'psicologo-paciente-resumo','Diário de 12 de setembro':'painel-registro-do-paciente'},
'psicologo-recebimentos':{'Registrar pagamento':'painel-registrar-pagamento','Cobrar pelo WhatsApp':'painel-cobrar-varios'},
'psicologo-assinatura':{'Comprar créditos':'painel-comprar-creditos'},
'painel-perguntar-ao-historico':{'Diário de':'painel-registro-do-paciente','Áudio de domingo':'painel-registro-do-paciente'},
'painel-novo-documento':{'Criar documento':'psicologo-documento'},
'painel-encerrar-atendimento':{'Encerrar atendimento':'psicologo-pacientes-encerrados','Cobrar':'painel-nova-cobranca'},
'painel-bloquear-horario':{'Remarcar':'painel-marcar-sessao'},
'painel-registro-do-paciente':{'Usar na evolução':'psicologo-revisar-evolucao'},
'painel-resposta-de-risco':{'Registrar o que foi feito':'psicologo-hoje'},
'paciente-convite':{'Entrar':'paciente-compartilhar'},
'paciente-ficha':{'Continuar':'paciente-ficha-perguntas','Terminar depois':'paciente-hoje-vazio'},
'paciente-ficha-perguntas':{'Continuar':'paciente-contrato','Prefiro contar na sessão':'paciente-contrato','Voltar':'paciente-ficha'},
'paciente-contrato':{'Assinar':'paciente-hoje-vazio','Documentos':'paciente-documentos'},
'paciente-pagamentos':{'Pagar com Pix':'paciente-pix'},
'paciente-documentos':{'Ler e assinar':'paciente-contrato','Contrato terapêutico':'paciente-contrato'},
'paciente-agendar':{'Pedir':'paciente-agendar-enviado'},
'paciente-agendar-enviado':{'Cancelar o pedido':'paciente-agendar'},
'paciente-hoje':{'Fazer registro':'paciente-diario','Gravar um pensamento':'paciente-gravar','Caminhar 20 minutos':'paciente-tarefa','Sessão com Helena':'paciente-sessao','Remédio tomado':'paciente-medicacao-foco'},
'paciente-hoje-vazio':{'Sua ficha':'paciente-ficha','Contrato terapêutico':'paciente-contrato','Fazer o primeiro registro':'paciente-diario','Sessão com Helena':'paciente-sessao'},
'paciente-sem-internet':{'Fazer registro':'paciente-diario','Gravar um pensamento':'paciente-gravar','Caminhar 20 minutos':'paciente-tarefa'},
'paciente-diario':{'Salvar registro':'paciente-hoje','Contar com a voz':'paciente-gravar'},
'paciente-medicacao-foco':{'Salvar':'paciente-hoje'},
'paciente-gravar':{'Terminar':'paciente-revisar-pensamento','Escrever em vez de falar':'paciente-revisar-pensamento'},
'paciente-revisar-pensamento':{'Enviar para Helena':'paciente-hoje','Guardar só para mim':'paciente-hoje','Gravar de novo':'paciente-gravar'},
'paciente-cartao-dbt':{'Salvar cartão':'paciente-hoje'},
'paciente-escala':{'Próxima':'paciente-tarefas','Voltar':'paciente-tarefas'},
'paciente-tarefas':{'Fazer agora':'paciente-gravar','Caminhar 20 minutos':'paciente-tarefa','Responder escala':'paciente-escala'},
'paciente-tarefa':{'Enviar':'paciente-tarefas'},
'paciente-sessao':{'Confirmar presença':'paciente-hoje','Remarcar':'paciente-remarcar','O que quero conversar':'paciente-pauta','Pagar a sessão':'paciente-pix'},
'paciente-sessao-na-hora':{'O que quero conversar':'paciente-pauta','Pagar a sessão':'paciente-pix'},
'paciente-remarcar':{'Pedir':'paciente-sessao'},
'paciente-pix':{'Copiar código Pix':'paciente-pix-pago'},
'paciente-pix-vencido':{'Gerar novo código':'paciente-pix'},
'paciente-pauta':{'Mostrar para Helena':'paciente-sessao'},
'paciente-historico':{'Enviar ao psiquiatra':'paciente-enviar-psiquiatra'},
'paciente-enviar-psiquiatra':{'Criar link':'relatorio-abrir'},
'paciente-assistente':{'Ver o que ele já consultou':'paciente-quem-viu'},
'paciente-perfil':{'Pagamentos':'paciente-pagamentos','Documentos':'paciente-documentos','O que Helena pode ver':'paciente-compartilhar','Lembretes':'paciente-lembretes','Relógio':'paciente-relogio','Assistente':'paciente-assistente','Quem viu meus dados':'paciente-quem-viu','Sair':'paciente-convite'},
'paciente-relogio':{'Conectar Apple Health':'paciente-perfil'},
'relatorio-abrir':{'Abrir relatório':'relatorio'},
'clinica-equipe':{'Convidar':'painel-convidar-equipe'},
'clinica-salas':{'Reservar sala':'painel-reservar-sala'},
'clinica-repasses':{'Ver sessões':'clinica-relatorios'},
'clinica-dados':{'Mudar':'psicologo-assinatura'},
'clinica-agenda':{'Marcar sessão':'painel-marcar-sessao'},
'admin-contas':{'Fábio Nolasco':'admin-conta'},
'site-inicio':{'Criar conta grátis':'psicologo-criar-conta'}
};
const volta={'painel-marcar-sessao':'psicologo-agenda','painel-resposta-de-risco':'psicologo-hoje','painel-perguntar-ao-historico':'psicologo-paciente-resumo','painel-registro-do-paciente':'psicologo-paciente-linha-do-tempo','painel-enviar-tarefa':'psicologo-paciente-tarefas','painel-adendo':'psicologo-paciente-prontuario','painel-o-que-e-compartilhado':'psicologo-paciente-acompanhamento','painel-nova-cobranca':'psicologo-recebimentos','painel-comprar-creditos':'psicologo-assinatura','painel-convidar-equipe':'clinica-equipe','painel-bloquear-horario':'psicologo-agenda','painel-falta':'psicologo-agenda','painel-cobrar-varios':'psicologo-recebimentos','painel-registrar-pagamento':'psicologo-recebimentos','painel-nova-despesa':'psicologo-despesas','painel-oferecer-horario':'psicologo-pacientes-espera','painel-novo-documento':'psicologo-paciente-documentos','painel-encerrar-atendimento':'psicologo-paciente-cadastro','painel-reservar-sala':'clinica-salas'};
const fim={'painel-bloquear-horario':'Bloquear horário','painel-falta':'Registrar falta','painel-cobrar-varios':'Enviar para 2 pessoas','painel-registrar-pagamento':'Registrar pagamento','painel-nova-despesa':'Salvar despesa','painel-oferecer-horario':'Enviar pelo WhatsApp','painel-reservar-sala':'Reservar sala','painel-marcar-sessao':'Marcar sessão','painel-enviar-tarefa':'Enviar para Marina','painel-adendo':'Assinar adendo','painel-nova-cobranca':'Enviar cobrança','painel-comprar-creditos':'Comprar','painel-convidar-equipe':'Enviar convite'};
const g=/^paciente-agendar/.test(T)?{}:T.startsWith('paciente-')?(/^paciente-(diario|medicacao|gravar|revisar|cartao|escala|tarefa$|sessao|remarcar|pix|pauta|enviar|relogio|assistente|quem|pagamentos|documentos|contrato|ficha)/.test(T)?{...pac,'Sessão':'paciente-sessao'}:pac):T.startsWith('clinica-')?cli:T.startsWith('admin-')?adm:T.startsWith('site-')?site:T.startsWith('relatorio')?{}:{...psi,...conta,...(/psicologo-paciente-|linha-do-tempo|carregando-grafico/.test(T)?abas:{}),...(/financeiro|recebimentos|despesas|extrato|receita-saude|notas-fiscais|relatorios/.test(T)?fin:{}),...(/psicologo-pacientes|importar|carregando-lista/.test(T)?lista:{})};
let de='';try{de=sessionStorage.de||'';sessionStorage.removeItem('de')}catch{}
const fecha=volta[T]&&(de&&de!==T&&!de.startsWith('painel-')?de:volta[T]);
const proprio=Object.assign(fecha?{'Fechar':fecha,[fim[T]||'Fechar']:fecha,...M[T]}:{...M[T]},globalThis.EST?.rotas());
if(T==='paciente-contrato'&&de==='paciente-documentos')proprio.Assinar=de;
const geral=fecha?{}:g;
const txt=e=>(e.innerText??e.textContent??'').replace(/\s+/g,' ').trim();
const achar=(e,m,n=7)=>{const ks=Object.keys(m).sort((a,b)=>b.length-a.length);for(let i=0;e&&e!==document.body&&i<n;i++,e=e.parentElement){const t=txt(e)||e.getAttribute('aria-label')||'';if(t.length>140)return;const k=ks.find(k=>t===k)||(e.matches('a,button,tr,li,label,[role=button],[role=row],[class*=row],[class*=item],[class*=link],[class*=block],[class*=card]')&&ks.find(k=>k.length>4&&t.startsWith(k)));if(k)return m[k]}};
const link=e=>e.closest('[data-vai]')?.dataset.vai||e.closest('a[href$=".html"]')?.getAttribute('href').split('/').pop().replace('.html','');
const base=e=>e.closest('a,button,[role=button],[class*=nav-user]');
const ESC='.choice-btn,.choice-option,.choice-chip,.choice-sm,.view-choice,.square-choice,.radio-option,.role-option,.option-card,.period-option,.report-link,.switch-option,a.tab';
const alvo=e=>{if(e.closest('[inert],dialog')||fecha&&e.closest('h1,h2,h3'))return'';if(e.closest('[data-vai]'))return link(e);if(e.matches('.panel-backdrop'))return fecha;if(e.closest('button')?.matches(ESC))return'';return achar(e,proprio)||(fecha?'':link(e))||achar(base(e),geral,1)};
const ir=(d,el,t='')=>{const ato=el&&globalThis.EST?.faz(t)||{};if(el&&parent!==window)parent.postMessage({saindo:d},'*');const vai=()=>{try{sessionStorage.de=T;if(ato.msg&&!(ato.voz&&globalThis.MOV&&!MOV.parado()))sessionStorage.msg=ato.msg}catch{}return parent===window?location.href=d+'.html':parent.postMessage({ir:d},'*')};return globalThis.MOV&&el?MOV.sair(d,el,vai,ato):vai()};
let relogio;const aviso=t=>{let c=document.getElementById('proto-aviso');if(!c){c=document.createElement('div');c.id='proto-aviso';c.setAttribute('role','status');c.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#17211D;color:#fff;padding:12px 20px;border-radius:10px;font:16px/24px Schibsted Grotesk,sans-serif;z-index:99';document.body.append(c)}const k=document.querySelector('.bottom-dock');c.style.bottom=(k?k.offsetHeight+12:24)+'px';c.style.width='max-content';c.style.maxWidth='calc(100vw - 32px)';c.style.boxSizing='border-box';c.textContent=t;c.hidden=false;globalThis.MOV?.an(c,[{transform:'translate(-50%,8px)',opacity:0},{transform:'translate(-50%,0)',opacity:1}],{m:'troca'});clearTimeout(relogio);relogio=setTimeout(()=>c.hidden=true,2600)};

// Ações pequenas: o que a pessoa vê depois do clique, sem trocar de tela.
const FEZ=[[/^(Mudar|Editar|Ajustar|Editar .*)$/,'Abre este item para editar.'],[/^(Abrir o Meet|Entrar na chamada)$/,'Abre a videochamada no Meet.'],[/^Ligar para/,'Abre o telefone com o número pronto.'],[/^(Contato|Falar com a gente)$/,'Abre um e-mail para a equipe.'],[/^Abrir$/,'Abre o arquivo.'],[/^Abrir consulta do CRP$/,'Abre a consulta pública do CRP.'],[/^(Enviar arquivo|Anexar|Trocar arquivo)$/,'Abre a escolha de arquivo.'],[/^Enviar novo Pix$/,'Novo Pix enviado.'],[/^Tentar de novo$/,'Cobrança refeita.'],[/^Estornar$/,'Valor estornado.'],[/^Confirmar CRP$/,'CRP confirmado.'],[/^Suspender conta$/,'Pede uma confirmação antes de suspender.'],[/^Cancelar assinatura$/,'Pede uma confirmação antes de cancelar.'],[/^Reenviar$/,'Convite enviado de novo.'],[/^Pagar com cartão$/,'Abre o pagamento com cartão.'],[/Ouvir/,'Tocando o áudio.'],[/^Responder falando$/,'Grava a resposta em áudio.'],[/^Esqueci a senha$/,'Enviamos um link para o seu e-mail.'],[/^Usar um código de reserva$/,'O campo passa a aceitar um código de reserva.'],[/^Digitar a chave$/,'Mostra a chave para digitar no aplicativo.'],[/^Desconectar$/,'Desconectado.'],[/^Juntar$/,'Os dois cadastros viram um.'],[/^Deixar de fora$/,'Fica de fora da importação.'],[/^Não conheço essa pessoa$/,'Convite recusado. Nada foi compartilhado.'],[/^Ver autorização$/,'Abre a autorização assinada.'],[/^Corrigir o resumo$/,'Abre o resumo para editar.'],[/^Completar anamnese$/,'Abre as perguntas que faltam.'],[/^Perguntar$/,'O protótipo só tem a resposta desta pergunta.'],
[/^Lembrar$/,'Lembrete enviado.'],[/^(Baixar|Exportar|Ver em PDF|Preparar arquivo|Comprovante|Para o imposto|Para pedir reembolso)/,'Arquivo pronto para baixar.'],[/^(Ver recibo|Recibo)$/,'Recibo aberto.'],[/^Copiar/,'Copiado.'],[/^Marcar como paga$/,'Despesa marcada como paga.'],[/^Reabrir$/,'Atendimento reaberto.'],[/^Aceitar$/,'Sessão marcada. Sofia recebe a confirmação pelo WhatsApp.'],[/^Já importei$/,'Recibos marcados como emitidos.'],[/^Emitir/,'Notas enviadas para a prefeitura.'],[/^Cancelar até/,'Recibo cancelado.'],[/^Pagar \d+ repasses?/,'Repasses pagos.'],[/^Mandar mensagem$/,'Mensagem enviada.'],[/^(Enviar extrato)$/,'Extrato enviado para Marina.'],[/^Pedir atualização$/,'Marina recebe um link para atualizar os dados.'],[/^Perguntar na sessão$/,'Entrou na pauta da próxima sessão.'],[/^Salvar/,'Salvo.'],[/^Colocar na agenda$/,'Sessão na sua agenda.'],[/^Nenhum horário serve/,'Você entrou na fila. Helena avisa quando abrir um horário.'],[/^Refazer$/,'Tentando de novo.'],[/^Avisar a conta$/,'Aviso enviado.'],[/^Incluir$/,'Entrou na pauta.'],[/^Reenviar convite$/,'Convite enviado de novo.'],[/^Parar gravação$/,'Gravação parada.'],[/^(Preencher|Corrigir)$/,'Aqui abre o cadastro do paciente. No protótipo, só a ficha de Marina Lopes está montada.'],[/^(Mostrar mais|Ver todos|Mais dias|Ver recebidos)$/,'O protótipo mostra só esta parte da lista.']];
const responde=(b,t)=>{const r=b.getAttribute('aria-label')||'';
 if(/anterior|próxim|seguinte|voltar .*(mês|semana|dia)|avançar/i.test(r))return aviso('O protótipo só tem este período.');
 if(/^Remover/.test(r)){const l=b.closest('li,[class*=row],[class*=item]')||b,f=()=>{l.remove();medir()};return globalThis.MOV?MOV.tira(l,f):f()}
 if(b.matches('[class*=row]')||b.closest('[class*=table-row],tr')&&!b.matches('[class*=action],[class*=link]'))return aviso('No protótipo, só a ficha de Marina Lopes está montada.');
 aviso(FEZ.find(x=>x[0].test(t))?.[1]||'Esta ação ainda não tem tela no protótipo.')};

// Escolhas, interruptores, contadores, filtros e busca.
const marca=(e,v)=>{e.classList.toggle('is-selected',v);for(const a of ['aria-pressed','aria-checked','aria-selected'])if(e.hasAttribute(a))e.setAttribute(a,v);if(e.matches('a')){v?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')}const i=e.querySelector('input[type=radio],input[type=checkbox]');if(i)i.checked=v};
const dia=/^(segunda|terça|quarta|quinta|sexta)/i;
const grupo=e=>{const g=e.closest('[role=radiogroup],[role=group]')||e.parentElement;return dia.test(g.getAttribute('aria-label')||'')?document:g};
const varias=new WeakSet;addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[role=group]').forEach(g=>{if(g.querySelectorAll('.is-selected').length>1||/registrar/i.test(g.getAttribute('aria-label')||''))varias.add(g)}));
const escolhe=e=>{const g=grupo(e),c0=[...e.classList].find(c=>e.matches('.'+c)&&ESC.includes('.'+c)),antes=varias.has(g)?null:[...g.querySelectorAll('.'+c0)].find(x=>x!==e&&x.classList.contains('is-selected')&&(g!==document||x.closest('[role=group]')));if(varias.has(g))marca(e,!e.classList.contains('is-selected'));else{const c=[...e.classList].find(c=>e.matches('.'+c)&&ESC.includes('.'+c));for(const x of g.querySelectorAll('.'+c))if(g!==document||dia.test(x.closest('[role=group]')?.getAttribute('aria-label')||''))marca(x,x===e)}
 globalThis.MOV?.escolha(antes,e);
 const bola=g.querySelector?.('.radio-dot');if(bola)e.querySelector('.radio-circle')?.append(bola);
 const t=txt(e),b=document.querySelector('.btn-primary');
 if(g===document&&b)b.textContent=`Pedir ${e.closest('[role=group]').getAttribute('aria-label').split(',')[0].toLowerCase()} às ${t}`;
 if(T==='painel-comprar-creditos')[...document.querySelectorAll('.side-panel .btn-primary')].forEach(b=>b.textContent='Comprar '+t.match(/\d+ créditos/)[0]);
 if(e.matches('.period-option,.view-choice,.report-link,a.tab')||/^(clinica-relatorios|psicologo-relatorios|psicologo-financeiro|paciente-historico)$/.test(T))aviso('O protótipo mostra os mesmos dados em todas as opções.');
 if(T==='psicologo-recebimentos')filtra();return true};
const val=n=>{const i=[...document.querySelectorAll('label')].find(l=>txt(l)===n);const c=i&&(document.getElementById(i.htmlFor)||i.parentElement.querySelector('select,input'));return c?.value||''};
const ETI={'Rafael Moura':'Humor','Marina Lopes':'Humor','Lívia Duarte':'Humor','Davi Coelho':'Humor','Otávio Reis':'TDAH','Tiago Senna':'TDAH','Caio Ramos':'Ansiedade','Beatriz Nunes':'Ansiedade'};
const filtra=()=>globalThis.MOV?MOV.flip([...document.querySelectorAll('.table-row,tbody tr,.group-title-row')],filtra0):filtra0();
const filtra0=()=>{const busca=(val('Nome, telefone ou CPF')||val('Paciente')).toLowerCase(),sit=txt(document.querySelector('.choice-btn.is-selected,.choice-chip.is-selected,.choice-option.is-selected,.choice-sm.is-selected')||document.createElement('i'));
 const F={'psicologo-pacientes':t=>[['Etiqueta',v=>Object.entries(ETI).some(([n,x])=>x===v&&t.startsWith(n))],['Formato',v=>t.includes(v.toLowerCase())],['Pagamento',v=>v==='Em atraso'?t.includes('em atraso'):/R\$/.test(t)]],'psicologo-extrato':t=>[['Tipo',v=>/[−–-] ?R\$/.test(t)===(v==='Saídas')],['Categoria',v=>t.includes(v)]],'clinica-pacientes':t=>[['Profissional',v=>t.includes(v)],['Cadastro',v=>t.includes(v)]]}[T];
 let grupoAtual='';for(const l of document.querySelectorAll('.table-row,tbody tr,.group-title-row')){if(l.matches('.group-title-row')){grupoAtual=txt(l)||l.textContent.trim();l.hidden=T==='psicologo-recebimentos'&&sit!=='Todas'&&sit!==grupoAtual;l.style.display=l.hidden?'none':'';continue}
  const t=(l.innerText||l.textContent).replace(/\s+/g,' ').trim();let ok=!busca||t.toLowerCase().includes(busca);
  if(F)for(const [n,f] of F(t)){const v=val(n);if(v&&!/^(Tod[ao]s|Entradas e saídas)$/.test(v)&&!f(v))ok=false}
  if(T==='psicologo-recebimentos'&&grupoAtual&&!l.closest('section:last-of-type:not(:first-of-type)')&&sit!=='Todas'&&sit!==grupoAtual)ok=false;
  l.style.display=ok?'':'none'}
 if(T==='psicologo-recebimentos'){document.querySelector('.bulk-bar').style.display=sit==='Recebidas'?'none':'';document.querySelector('.show-more-wrap').style.display=/Todas|A receber/.test(sit)?'':'none'}medir()};
addEventListener('input',e=>{if(e.target.matches('input[type=text],input[type=search],input:not([type]),select')&&/^(psicologo-(pacientes|extrato|recebimentos)|clinica-pacientes)/.test(T))filtra()});
addEventListener('change',e=>{const o=e.target.closest('.role-option');if(o)for(const x of o.parentElement.querySelectorAll('.role-option'))marca(x,x===o)});
addEventListener('change',e=>{if(!e.target.matches('input[type=checkbox]')||!/recebimentos|notas-fiscais/.test(T))return;const m=[...document.querySelectorAll('.table-row,tbody tr')].filter(l=>l.querySelector('input:checked')),n=m.length,v=m.reduce((a,l)=>a+Number((txt(l).match(/R\$ ([\d.,]+)/)||[0,'0'])[1].replace(/\./g,'').replace(',','.')),0);
 if(T==='psicologo-notas-fiscais')document.querySelector('main .btn-primary').textContent=`Emitir ${n} ${n===1?'nota':'notas'}`;
 else{const s=[...document.querySelectorAll('main *')].find(x=>!x.children.length&&/^\d+ selecionadas?,/.test(txt(x)));if(s)s.textContent=`${n} ${n===1?'selecionada':'selecionadas'}, ${v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}`}});
addEventListener('click',e=>{if(e.target.closest('dialog'))return;const a=e.target.closest('a,button'),d=alvo(e.target),h=a?.getAttribute('href')||'',t=a?txt(a)||a.getAttribute('aria-label')||'':'';if(a||d)e.preventDefault();
 if(a&&!e.target.closest('[inert]')&&globalThis.EST?.extra(a,t,d))return medir();if(d&&d!==T)return ir(d,a||e.target,t);if(!a||e.target.closest('[inert]')||a.matches('[aria-current=page]'))return;if(d===T)return scrollTo(0,0);
 if(h.length>1&&h[0]==='#'&&document.querySelector(h))return document.querySelector(h).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if(a.matches('[role=switch]')){const v=a.getAttribute('aria-checked')!=='true';a.setAttribute('aria-checked',v);a.classList.toggle('is-on',v);globalThis.MOV?.liga(a);return}
 if(a.matches('.stepper-btn')){const c=a.parentElement.querySelector('.stepper-value'),n=Math.min(14,Math.max(0,parseInt(c.textContent)+(/Aument|mais/i.test(a.getAttribute('aria-label')||'')?1:-1)));globalThis.MOV?.rola(c,n>parseInt(c.textContent));c.textContent=n+' h';return}
 if(a.matches(ESC)){e.stopImmediatePropagation();return void escolhe(a)}
 if(a.getAttribute('role')==='tab'||a.disabled)return;responde(a,t)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&fecha&&!document.querySelector('dialog[open]'))ir(fecha,document.querySelector('.panel-close'));if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=link][tabindex]')){e.preventDefault();e.target.click()}});
// Linha que abre uma tela também abre pelo teclado.
addEventListener('DOMContentLoaded',()=>{const I='a,button,input,select,textarea,label,[role=link],[role=button],[tabindex]';for(const e of document.querySelectorAll('body *')){if(e.children.length>12||e.closest(I)||e.closest('[inert],svg')||e.querySelector(I))continue;const t=txt(e);if(!t||t.length>90)continue;const d=alvo(e);if(!d||d===T)continue;let p=e.parentElement;while(p&&!p.querySelector(I))p=p.parentElement;if(p&&p.children.length<9&&[...p.querySelectorAll('a,button')].some(b=>(achar(b,proprio,1)||link(b)||achar(b,geral,1))===d))continue;e.setAttribute('role','link');e.tabIndex=0}});
addEventListener('submit',e=>e.preventDefault(),true);
addEventListener('mouseover',e=>{e.target.style.cursor=alvo(e.target)||base(e.target)?'pointer':''});
document.head.insertAdjacentHTML('beforeend','<style>button[role=switch][aria-checked=false]{background-color:#6B7A72!important;justify-content:flex-start!important}button[role=switch][aria-checked=true]{background-color:#1D6650!important;justify-content:flex-end!important}button[role=switch]{display:inline-flex!important;align-items:center!important;padding:3px!important}button[role=switch]>span{flex:none;transform:none!important;position:static!important}</style>');
const medir=()=>parent.postMessage({tela:T,altura:Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,844)},'*');
addEventListener('load',()=>{medir();let m='';try{m=sessionStorage.msg||'';sessionStorage.removeItem('msg')}catch{}if(m)setTimeout(()=>aviso(m),globalThis.MOV?.parado()===false?520:60);document.fonts?.ready.then(medir)});
// Diário: cada toque na seta sobe um nível, de 0 a 4, e volta ao zero.
if(T==='paciente-diario')addEventListener('DOMContentLoaded',()=>{const svg=document.querySelector('.mood-chart-svg'),N='http://www.w3.org/2000/svg',novo=(t,a,pai)=>{const x=document.createElementNS(N,t);for(const k in a)x.setAttribute(k,a[k]);pai.append(x);return x};
 [...svg.querySelectorAll('rect[width="48"][height="48"]')].forEach((q,i)=>{const seta=q.nextElementSibling,s=i?1:-1,g=novo('g',{role:'button',tabindex:0,'aria-label':i?'Para baixo hoje':'Acelerado hoje',style:'cursor:pointer'},q.parentNode);const fio=novo('line',{x1:295,x2:295,y1:88,y2:88,stroke:'#2B5C94','stroke-width':2},svg.lastElementChild===g?svg:q.parentNode);q.parentNode.insertBefore(fio,g);g.append(q,seta);
  const n=novo('text',{x:295,'text-anchor':'middle','font-size':18,'font-weight':600,fill:'#17211D'},g);let v=0;const toca=()=>{const c0=88+s*Math.max(28,17*v);v=(v+1)%5;const c=88+s*Math.max(28,17*v);globalThis.HUMOR={...globalThis.HUMOR,[i?'abaixo':'acima']:v};globalThis.MOV?.an(g,[{transform:`translateY(${c0-c}px)`},{transform:'none'}],{m:'toque'});globalThis.MOV?.an(fio,[{transform:`scaleY(${(c0-88)/(c-88)})`,transformBox:'view-box',transformOrigin:'0 88px'},{transform:'none',transformBox:'view-box',transformOrigin:'0 88px'}],{m:'toque'});q.setAttribute('y',c-24);seta.style.display=v?'none':'';n.textContent=v||'';n.setAttribute('y',c+6);fio.setAttribute('y2',c);g.setAttribute('aria-label',(i?'Para baixo hoje':'Acelerado hoje')+', '+v+' de 4')};
  g.addEventListener('click',toca);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toca()}})});svg.style.overflow='visible'});
// O pedido enviado repete o horário escolhido na página de agendamento.
if(T==='paciente-agendar')addEventListener('click',e=>{if(!e.target.closest('.btn-primary'))return;const h=[...document.querySelectorAll('[role=group] .is-selected')][0],m=document.querySelector('[role=radiogroup] .is-selected');try{if(h&&m)sessionStorage.pedido=`${h.closest('[role=group]').getAttribute('aria-label')}, ${txt(h)}, ${txt(m).split(',')[0].toLowerCase()}.`}catch{}},true);
if(T==='paciente-agendar-enviado')addEventListener('DOMContentLoaded',()=>{let x='';try{x=sessionStorage.pedido||''}catch{}const l=[...document.querySelectorAll('p,span,div')].find(e=>!e.children.length&&/^Quarta, 16 de setembro/.test(txt(e)));if(x&&l)l.textContent=x});
// O pagamento aberto pela ficha é da Marina, não da Lívia.
if(T==='painel-registrar-pagamento'&&de==='psicologo-paciente-sessoes')addEventListener('DOMContentLoaded',()=>{const w=document.createTreeWalker(document.querySelector('.side-panel'),4);while(w.nextNode()){const n=w.currentNode;n.data=n.data.replace('Lívia Duarte, sessão de 8 de setembro','Marina Lopes, sessão de hoje').replace('Lívia Duarte','Marina Lopes')}});
// Primeiro registro: ainda não há dias anteriores no gráfico.
if(T==='paciente-diario'&&globalThis.EST?.f.primeiro&&!EST.f.registro)addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.mood-chart-svg [stroke="#2B5C94"],.mood-chart-svg rect[width="6"]').forEach(e=>{if((+e.getAttribute('x')||+e.getAttribute('x1')||0)<260)e.remove()}));
// O rascunho fica pronto sozinho quando a sessão acabou de terminar.
if(T==='estado-preparando-rascunho'&&/^(psicologo-sessao|estado-erro)/.test(de))setTimeout(()=>ir('psicologo-revisar-evolucao',document.querySelector('.status-text')),4200);
document.querySelectorAll('[data-animacoes]').forEach(c=>{c.checked=!globalThis.MOV?.calma();c.addEventListener('change',()=>{globalThis.MOV?.calma(!c.checked);aviso(c.checked?'Animações ligadas.':'Animações desligadas.')})});
// Toque de demonstração: a jornada e a galeria pedem um texto, o dedo vai até ele e toca.
const tocar=async q=>{const v=e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&!e.closest('[inert]')};const lista=[...document.querySelectorAll('a,button,[role=button],[role=link],label,input,.table-row,tr')].filter(v);
 const e=lista.find(e=>txt(e)===q)||lista.find(e=>(e.getAttribute('aria-label')||'').startsWith(q))||lista.find(e=>txt(e).startsWith(q));if(!e)return parent.postMessage({semAlvo:q,tela:T},'*');
 const r0=e.getBoundingClientRect();if(r0.top<60||r0.bottom>innerHeight-60){let c=e.parentElement;while(c&&c!==document.body&&!(c.scrollHeight>c.clientHeight+4&&/auto|scroll/.test(getComputedStyle(c).overflowY)))c=c.parentElement;(c&&c!==document.body?c:document.scrollingElement).scrollBy({top:r0.top+r0.height/2-innerHeight/2,behavior:globalThis.MOV?.parado()?'auto':'smooth'})}await new Promise(f=>setTimeout(f,r0.top<60||r0.bottom>innerHeight-60?450:0));
 const r=e.getBoundingClientRect(),x=r.left+Math.min(r.width/2,r.width-20),y=r.top+r.height/2,d=document.createElement('div');d.setAttribute('aria-hidden','true');d.style.cssText=`position:fixed;left:${x-22}px;top:${y-22}px;width:44px;height:44px;border-radius:50%;background:rgba(23,33,29,.28);border:2px solid #fff;z-index:120;pointer-events:none`;document.body.append(d);
 await d.animate([{transform:'translate(40px,120px) scale(1.5)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'}).finished;await d.animate([{transform:'none'},{transform:'scale(.72)'}],{duration:130,fill:'forwards'}).finished;
 e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:x,clientY:y}));e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));d.animate([{transform:'scale(.72)',opacity:1},{transform:'scale(1.4)',opacity:0}],{duration:260,fill:'forwards'}).finished.then(()=>d.remove())};
addEventListener('message',e=>{if(e.source===parent&&e.data?.toca)tocar(String(e.data.toca))});
globalThis.PROTO={alvo,T,txt,aviso,ir,tocar};
}
