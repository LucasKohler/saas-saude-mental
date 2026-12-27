// Liga os botões do protótipo: texto clicado -> tela. Vale o mapa da tela, depois o do grupo.
{
const T=location.pathname.split('/').pop().replace('.html','');
const conta={'Assinatura e créditos':'psicologo-assinatura','Configurações':'psicologo-configuracoes','Histórico de acessos':'psicologo-acessos','Exportar e cancelar':'psicologo-exportar'};
const abas={'Resumo':'psicologo-paciente-resumo','Linha do tempo':'psicologo-paciente-linha-do-tempo','Prontuário':'psicologo-paciente-prontuario','Tarefas e escalas':'psicologo-paciente-tarefas','Plano de segurança':'psicologo-paciente-plano-seguranca','Acompanhamento':'psicologo-paciente-acompanhamento','Perguntar ao histórico':'painel-perguntar-ao-historico'};
const psi={'Hoje':'psicologo-hoje','Agenda':'psicologo-agenda','Pacientes':'psicologo-pacientes','Financeiro':'psicologo-recebimentos','Helena Prado':'psicologo-assinatura','Marcar sessão':'painel-marcar-sessao'};
const pac={'Hoje':'paciente-hoje','Tarefas':'paciente-tarefas','Histórico':'paciente-historico','Perfil':'paciente-perfil','Preciso de ajuda':'paciente-plano-seguranca'};
const cli={'Agenda':'clinica-agenda','Equipe':'clinica-equipe','Financeiro':'clinica-financeiro','Dados da clínica':'clinica-dados'};
const adm={'Contas':'admin-contas','Cobranças':'admin-cobrancas','Falhas':'admin-falhas','Pedidos de dados':'admin-pedidos-de-dados'};
const site={'Início':'site-inicio','Preços':'site-precos','Segurança':'site-seguranca','Entrar':'psicologo-entrar','Criar conta':'psicologo-criar-conta','Termos':'site-termos','Privacidade':'site-termos','Ver preços':'site-precos','Começar grátis':'psicologo-criar-conta','Ler a política':'site-termos'};
const M={
'psicologo-entrar':{'Entrar':'psicologo-codigo','Criar conta':'psicologo-criar-conta'},
'psicologo-codigo':{'Confirmar':'psicologo-hoje'},
'psicologo-ativar-codigo':{'Ativar':'psicologo-hoje-vazio'},
'psicologo-criar-conta':{'Criar conta':'psicologo-ativar-codigo','Já tenho conta':'psicologo-entrar','termos':'site-termos','política de privacidade':'site-termos'},
'psicologo-hoje':{'Iniciar sessão':'psicologo-sessao','Abrir resumo completo':'psicologo-paciente-resumo','Marina Lopes':'psicologo-paciente-resumo','Ver resposta':'painel-resposta-de-risco','Assinar evolução':'psicologo-revisar-evolucao','Perguntar ao histórico':'painel-perguntar-ao-historico'},
'psicologo-hoje-vazio':{'Ver a semana':'psicologo-agenda'},
'psicologo-agenda':{'14:00 Marina Lopes':'psicologo-paciente-resumo','Marina Lopes':'psicologo-paciente-resumo'},
'psicologo-pacientes':{'Novo paciente':'psicologo-novo-paciente','Marina Lopes':'psicologo-paciente-resumo','Paula Meireles':'psicologo-linha-do-tempo-vazio','Rafael Moura':'painel-resposta-de-risco'},
'psicologo-pacientes-vazio':{'Novo paciente':'psicologo-novo-paciente'},
'psicologo-novo-paciente':{'Enviar convite':'psicologo-pacientes'},
'psicologo-linha-do-tempo-vazio':{'Reenviar convite':'psicologo-pacientes'},
'psicologo-paciente-resumo':{'Iniciar sessão':'psicologo-sessao','Ver os dias':'psicologo-paciente-linha-do-tempo','8 de setembro':'psicologo-paciente-prontuario','Domingo, 21:10':'painel-registro-do-paciente'},
'psicologo-paciente-linha-do-tempo':{'Ver os dias':'painel-registro-do-paciente','“No sábado eu não parava.”':'painel-registro-do-paciente'},
'psicologo-paciente-prontuario':{'Anotações privadas':'psicologo-paciente-anotacoes','Adicionar adendo':'painel-adendo'},
'psicologo-paciente-tarefas':{'Enviar tarefa ou escala':'painel-enviar-tarefa'},
'psicologo-paciente-plano-seguranca':{'Ver como a paciente vê':'paciente-plano-seguranca'},
'psicologo-paciente-acompanhamento':{'O que ela compartilha com você':'painel-o-que-e-compartilhado','Ver':'painel-o-que-e-compartilhado','Arquivar paciente':'psicologo-pacientes'},
'psicologo-sessao':{'Encerrar sessão':'estado-preparando-rascunho','Ver a linha do tempo':'psicologo-paciente-linha-do-tempo'},
'psicologo-sem-creditos':{'Encerrar sessão':'psicologo-revisar-evolucao','Comprar créditos':'painel-comprar-creditos','Ver a linha do tempo':'psicologo-paciente-linha-do-tempo'},
'estado-preparando-rascunho':{'Escrever eu mesma':'psicologo-revisar-evolucao','Marina Lopes':'psicologo-paciente-resumo','Preparando o rascunho':'psicologo-revisar-evolucao'},
'estado-erro-transcricao':{'Tentar de novo':'estado-preparando-rascunho','Escrever a evolução':'psicologo-revisar-evolucao','Marina Lopes':'psicologo-paciente-resumo'},
'psicologo-revisar-evolucao':{'Assinar evolução':'psicologo-paciente-prontuario','Marina Lopes':'psicologo-paciente-resumo','Diário de 12 de setembro':'painel-registro-do-paciente'},
'psicologo-recebimentos':{'Nova cobrança':'painel-nova-cobranca','Cobrar':'painel-nova-cobranca','Renovar':'painel-nova-cobranca','Receita Saúde':'psicologo-receita-saude'},
'psicologo-receita-saude':{'Recebimentos':'psicologo-recebimentos'},
'psicologo-assinatura':{'Comprar créditos':'painel-comprar-creditos'},
'painel-perguntar-ao-historico':{'Diário de':'painel-registro-do-paciente','Áudio de domingo':'painel-registro-do-paciente'},
'painel-registro-do-paciente':{'Usar na evolução':'psicologo-revisar-evolucao'},
'painel-resposta-de-risco':{'Registrar o que foi feito':'psicologo-hoje'},
'paciente-convite':{'Entrar':'paciente-compartilhar'},
'paciente-compartilhar':{'Continuar':'paciente-lembretes','Voltar':'paciente-convite'},
'paciente-lembretes':{'Começar':'paciente-hoje-vazio','Voltar':'paciente-compartilhar'},
'paciente-hoje':{'Fazer registro':'paciente-diario','Gravar um pensamento':'paciente-gravar','Caminhar 20 minutos':'paciente-tarefa','Sessão com Helena':'paciente-sessao','Confirmar':'paciente-sessao','Remédio tomado':'paciente-medicacao-foco'},
'paciente-hoje-vazio':{'Fazer o primeiro registro':'paciente-diario','Sessão com Helena':'paciente-sessao','Confirmar':'paciente-sessao'},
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
'paciente-remarcar':{'Pedir quarta':'paciente-sessao'},
'paciente-pix':{'Copiar código Pix':'paciente-pix-pago'},
'paciente-pix-vencido':{'Gerar novo código':'paciente-pix'},
'paciente-pauta':{'Mostrar para Helena':'paciente-sessao'},
'paciente-historico':{'Enviar ao psiquiatra':'paciente-enviar-psiquiatra'},
'paciente-enviar-psiquiatra':{'Criar link':'relatorio-abrir'},
'paciente-perfil':{'O que Helena pode ver':'paciente-compartilhar','Lembretes':'paciente-lembretes','Relógio':'paciente-relogio','Assistente':'paciente-assistente','Quem viu meus dados':'paciente-quem-viu','Sair':'paciente-convite'},
'paciente-relogio':{'Conectar Apple Health':'paciente-perfil'},
'relatorio-abrir':{'Abrir relatório':'relatorio'},
'clinica-equipe':{'Convidar':'painel-convidar-equipe'},
'clinica-dados':{'Mudar':'psicologo-assinatura'},
'clinica-agenda':{'Marcar sessão':'painel-marcar-sessao'},
'admin-contas':{'Fábio Nolasco':'admin-conta'},
'site-inicio':{'Criar conta grátis':'psicologo-criar-conta'}
};
const volta={'painel-marcar-sessao':'psicologo-hoje','painel-resposta-de-risco':'psicologo-hoje','painel-perguntar-ao-historico':'psicologo-paciente-linha-do-tempo','painel-registro-do-paciente':'psicologo-paciente-linha-do-tempo','painel-enviar-tarefa':'psicologo-paciente-tarefas','painel-adendo':'psicologo-paciente-prontuario','painel-o-que-e-compartilhado':'psicologo-paciente-acompanhamento','painel-nova-cobranca':'psicologo-recebimentos','painel-comprar-creditos':'psicologo-assinatura','painel-convidar-equipe':'clinica-equipe'};
const fim={'painel-marcar-sessao':'Marcar sessão','painel-enviar-tarefa':'Enviar para Marina','painel-adendo':'Assinar adendo','painel-nova-cobranca':'Enviar cobrança','painel-comprar-creditos':'Comprar 50 créditos','painel-convidar-equipe':'Enviar convite'};
const g=T.startsWith('paciente-')?(/^paciente-(diario|medicacao|gravar|revisar|cartao|escala|tarefa$|sessao|remarcar|pix|pauta|enviar|relogio|assistente|quem)/.test(T)?{...pac,'Sessão':'paciente-sessao'}:pac):T.startsWith('clinica-')?cli:T.startsWith('admin-')?adm:T.startsWith('site-')?site:T.startsWith('relatorio')?{}:{...psi,...conta,...(/psicologo-paciente-|linha-do-tempo|carregando-grafico/.test(T)?abas:{})};
const proprio=volta[T]?{'Fechar':volta[T],[fim[T]||'Fechar']:volta[T],...M[T]}:M[T]||{};
const geral=volta[T]?{}:g;
const txt=e=>(e.innerText??e.textContent??'').replace(/\s+/g,' ').trim();
const achar=(e,m)=>{const ks=Object.keys(m).sort((a,b)=>b.length-a.length);for(let i=0;e&&e!==document.body&&i<7;i++,e=e.parentElement){const t=txt(e)||e.getAttribute('aria-label')||'';if(t.length>140)return;const k=ks.find(k=>t===k)||(e.matches('a,button,tr,li,label,[role=button],[role=row],[class*=row],[class*=item],[class*=link],[class*=block],[class*=card]')&&ks.find(k=>k.length>5&&t.startsWith(k)));if(k)return m[k]}};
const link=e=>e.closest('a[href$=".html"]')?.getAttribute('href').split('/').pop().replace('.html','');
const alvo=e=>achar(e,proprio)||(volta[T]?'':link(e))||achar(e,geral);
addEventListener('click',e=>{const a=e.target.closest('a,button');const d=alvo(e.target);if(a||d)e.preventDefault();if(d&&d!==T)parent===window?location.href=d+'.html':parent.postMessage({ir:d},'*')},true);
addEventListener('submit',e=>e.preventDefault(),true);
addEventListener('mouseover',e=>{e.target.style.cursor=alvo(e.target)?'pointer':''});
const medir=()=>parent.postMessage({tela:T,altura:Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,844)},'*');
addEventListener('load',()=>{medir();document.fonts?.ready.then(medir)});
globalThis.PROTO={alvo,T,txt};
}
