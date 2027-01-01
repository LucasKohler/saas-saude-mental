// O que a pessoa faz numa tela aparece nas seguintes. Também abre na própria tela o que antes não tinha tela.
globalThis.EST=(()=>{
const T=location.pathname.split('/').pop().replace('.html','');
let f={},de='';if(location.hash==='#limpa')try{for(const k of ['feito','de','msg','pedido'])sessionStorage.removeItem(k)}catch{}
try{f=JSON.parse(sessionStorage.feito||'{}');de=sessionStorage.de||''}catch{}
const guarda=()=>{try{sessionStorage.feito=JSON.stringify(f)}catch{}};
const grava=(k,v=1)=>{f[k]=v;guarda()};
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const txt=e=>(e?.innerText??e?.textContent??'').replace(/\s+/g,' ').trim();
const acha=(s,t)=>$$(s).find(e=>txt(e).startsWith(t));
const html=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const selo=(c='')=>`<svg class="selo ${c}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><polyline points="7 12.5 10.5 16 17 9"/></svg>`;
const seta='<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
if(T==='paciente-hoje'&&f.primeiro){delete f.primeiro;guarda()}

// ---- O que cada ação deixa feito ----
const humor=()=>{const h=globalThis.HUMOR||{},p=[];if(h.acima)p.push('acelerado '+h.acima+' de 4');if(h.abaixo)p.push('para baixo '+h.abaixo+' de 4');if(!p.length)p.push('bem');p.push('dormiu '+(txt($('.stepper-value'))||'6 h'));const s=p.join(', ');return s[0].toUpperCase()+s.slice(1)};
const ATOS={
'paciente-convite':{'Entrar':{k:'primeiro'}},
'paciente-diario':{'Salvar registro':{k:'registro',v:humor,azul:1,msg:'Registro salvo.',voz:'Registro salvo'}},
'paciente-revisar-pensamento':{'Enviar para Helena':{k:'pensamento',azul:1,msg:'Enviado para Helena.',voz:'Enviado para Helena'},'Guardar só para mim':{azul:1,msg:'Guardado. Só você vê.',voz:'Só você vê'}},
'paciente-tarefa':{'Enviar':{k:'caminhada',azul:1,msg:'Enviado para Helena.',voz:'Enviado para Helena'}},
'paciente-escala':{'Próxima':{k:'escala',azul:1,msg:'Resposta enviada para Helena.',voz:'Enviado para Helena'}},
'paciente-cartao-dbt':{'Salvar cartão':{azul:1,msg:'Cartão salvo.',voz:'Cartão salvo'}},
'paciente-medicacao-foco':{'Salvar':{azul:1,msg:'Registro salvo.',voz:'Registro salvo'}},
'paciente-ficha-perguntas':{'Continuar':{k:'ficha'},'Prefiro contar na sessão':{k:'ficha'}},
'paciente-contrato':{'Assinar':{k:'contrato',assina:'azul',azul:1,msg:'Contrato assinado.',voz:'Contrato assinado'}},
'paciente-pix':{'Copiar código Pix':{k:'pago'}},
'paciente-pauta':{'Mostrar para Helena':{azul:1,msg:'Helena vai ver antes da sessão.'}},
'paciente-remarcar':{'Pedir':{msg:'Pedido enviado. Helena confirma por aqui.'}},
'psicologo-revisar-evolucao':{'Assinar evolução':{k:'evolucao',assina:'verde',msg:'Evolução assinada. O áudio foi apagado.',voz:'Evolução assinada'}},
'psicologo-documento':{'Assinar':{assina:'verde',msg:'Relatório assinado.',voz:'Relatório assinado'}},
'psicologo-novo-paciente-registro':{'Enviar convite':{msg:'Convite enviado pelo WhatsApp.'}},
'psicologo-importar':{'Importar 35 pacientes':{msg:'35 pacientes importados.'}},
'painel-resposta-de-risco':{'Registrar o que foi feito':{k:'risco'}},
'painel-marcar-sessao':{'Marcar sessão':{msg:'Sessão marcada para 22 de setembro, 14:00.'}},
'painel-bloquear-horario':{'Bloquear horário':{msg:'Horário bloqueado em 16 de setembro.'}},
'painel-falta':{'Registrar falta':{msg:'Falta de Lívia Duarte registrada.'}},
'painel-cobrar-varios':{'Enviar para 2 pessoas':{msg:'Cobrança enviada para 2 pessoas.'}},
'painel-registrar-pagamento':{'Registrar pagamento':{msg:'Pagamento registrado.'}},
'painel-nova-despesa':{'Salvar despesa':{msg:'Despesa salva.'}},
'painel-oferecer-horario':{'Enviar pelo WhatsApp':{msg:'Horário oferecido para Luana Ferraz.'}},
'painel-reservar-sala':{'Reservar sala':{msg:'Sala 2 reservada para Igor Sales.'}},
'painel-enviar-tarefa':{'Enviar para Marina':{msg:'Enviado para Marina.'}},
'painel-adendo':{'Assinar adendo':{assina:'verde',msg:'Adendo assinado.'}},
'painel-nova-cobranca':{'Enviar cobrança':{msg:'Cobrança enviada.'}},
'painel-comprar-creditos':{'Comprar':{msg:'Créditos adicionados.'}},
'painel-convidar-equipe':{'Enviar convite':{msg:'Convite enviado para Laura Pires.'}},
'painel-encerrar-atendimento':{'Encerrar atendimento':{msg:'Atendimento encerrado.'}}
};
const ato=t=>{const m=ATOS[T]||{},k=Object.keys(m).find(k=>t===k||(k.length>4&&t.startsWith(k)));return k&&m[k]};
const faz=t=>{const a=ato(t);if(!a)return;if(a.k)grava(a.k,a.v?a.v():1);return a};

// ---- Caminhos que dependem de onde a pessoa veio ----
const rotas=()=>{const doPerfil=de==='paciente-perfil',r={};
 if(f.primeiro&&T.startsWith('paciente-'))r.Hoje='paciente-hoje-vazio';
 if(T==='paciente-compartilhar')Object.assign(r,doPerfil?{Salvar:de,Voltar:de}:{Continuar:'paciente-diario',Voltar:'paciente-convite'});
 if(T==='paciente-lembretes')Object.assign(r,doPerfil?{Salvar:de,Voltar:de}:{'Começar':'paciente-hoje-vazio',Voltar:'paciente-hoje-vazio'});
 if(T==='paciente-diario'&&f.primeiro&&!f.registro)r['Salvar registro']='paciente-lembretes';
 if(T==='paciente-ficha')r.Voltar='paciente-hoje-vazio';
 if(T==='paciente-contrato'&&/ficha|vazio/.test(de)){r.Voltar=de;r.Assinar='paciente-hoje-vazio'}
 if(T==='paciente-plano-seguranca')r.Voltar=/^paciente-/.test(de)&&de!==T?de:'paciente-hoje';
 return r};

// ---- As telas mostram o que já foi feito ----
const TELAS={
'paciente-hoje'(){
 if(f.registro){const c=$('.open-card'),mic=$('.link-mic',c);c.classList.add('feito');c.innerHTML=`<div class="feito-linha">${selo()}<span><strong style="font-weight:600">Registro de hoje</strong><small>${typeof f.registro==='string'?f.registro:'Bem, dormiu 6 h'}</small></span></div><a href="#" class="feito-link" data-vai="paciente-diario">Mudar</a>`;if(mic)c.append(mic)}
 if(f.presenca)confirmada($('.session-row .btn-outline'));
 if(f.caminhada){const m=$('.moment-body--stack');if(m){const d=html(`<div class="moment-body"><span class="feito-linha">${selo()}<span>Caminhar 20 minutos<small>Enviado para Helena</small></span></span></div>`);m.replaceWith(d)}}},
'paciente-hoje-vazio'(){
 if(f.registro){const c=$('.open-card');c.classList.add('feito');c.innerHTML=`<div class="feito-linha">${selo()}<span><strong style="font-weight:600">Seu primeiro registro</strong><small>${typeof f.registro==='string'?f.registro:'Bem, dormiu 6 h'}</small></span></div>`}
 for(const [k,t] of [['ficha','Sua ficha'],['contrato','Contrato terapêutico']])if(f[k]){const a=acha('.antes a',t);if(a)a.outerHTML=`<div class="feito-linha" style="min-height:64px;border-top:1px solid var(--s-linha)">${selo()}<span>${t}<small>${k==='ficha'?'Enviada para Helena':'Assinado'}</small></span></div>`}
 if(f.presenca)confirmada($('.session-row .btn-outline'))},
'paciente-compartilhar'(){if(de==='paciente-perfil')$('.btn-primary').textContent='Salvar'},
'paciente-lembretes'(){if(de==='paciente-perfil')$('.btn-primary').textContent='Salvar'},
'paciente-contrato'(){if(/ficha|vazio/.test(de))$('.top-action span').textContent='Voltar'},
'paciente-tarefas'(){
 if(f.pensamento){const c=$('.open-card');c.classList.add('feito');c.innerHTML=`<div class="feito-linha">${selo()}<span><strong style="font-weight:600">Registro de pensamentos</strong><small>Enviado hoje</small></span></div>`}
 for(const [k,t] of [['caminhada','Caminhar 20 minutos'],['escala','Responder escala']])if(f[k]){const r=acha('.task-row',t);if(r)r.replaceWith(html(`<div class="task-row"><span class="feito-linha">${selo()}<span>${t}<small>Enviado hoje</small></span></span></div>`))}},
'paciente-sessao'(){if(f.presenca)confirmada($('.open-card .btn-primary'),'Presença confirmada');if(f.pago){const r=acha('.nav-row','Pagar a sessão');if(r)r.replaceWith(html(`<div class="nav-row"><span class="feito-linha">${selo('selo--verde')}<span>Sessão paga<small>R$ 180,00</small></span></span></div>`))}},
'paciente-pagamentos'(){if(!f.pago)return;$('.open-card').remove();const l=$('.rows-list');l.prepend(html('<div class="paid-row"><span class="paid-date">Hoje</span><span class="paid-amount">R$ 180,00</span><a href="#" class="row-link">Recibo</a></div>'))},
'paciente-perfil'(){if(f.pago){const s=$('.row-secondary',acha('.nav-row','Pagamentos'));if(s)s.textContent='Em dia'}if(f.contrato){const s=$('.row-secondary',acha('.nav-row','Documentos'));if(s)s.textContent=''}},
'paciente-documentos'(){if(!f.contrato)return;$('.open-card').remove();$('.rows-list').prepend(html(`<a href="paciente-contrato.html" class="nav-row"><span class="row-info"><span class="row-title">Contrato terapêutico</span><span class="row-sub">Assinado hoje</span></span>${seta}</a>`))},
'paciente-historico'(){const l=$('.rows-list');if(f.registro)l.prepend(html(`<a href="#" class="nav-row"><div class="row-stack"><span class="row-title">Hoje</span><span class="row-sub">Diário</span></div>${seta}</a>`));if(f.pensamento)l.prepend(html(`<a href="#" class="nav-row"><div class="row-stack"><span class="row-title">Hoje</span><span class="row-sub">Áudio</span></div>${seta}</a>`))},
'psicologo-hoje'(){
 if(f.risco){const r=$('.risk-line');r.classList.add('resolvido');r.innerHTML='<span>Contato com Rafael Moura registrado às 13:52.</span>'}
 if(f.pensamento){const n=$('.open-note--muted');if(n){n.textContent='Fez o registro de pensamentos hoje.';n.classList.remove('open-note--muted')}}
 if(f.evolucao){const r=$('.timeline-row--open');r.replaceWith(html('<div class="timeline-row"><div class="hour-cell">14:00</div><div class="row-content"><div class="row-left"><a href="psicologo-paciente-prontuario.html" class="row-name row-name--past" style="text-decoration:none">Marina Lopes</a></div><div class="row-right"><span style="color:var(--s-sec);font-size:14px">Evolução assinada</span></div></div></div>'))}},
'psicologo-paciente-prontuario'(){if(!f.evolucao)return;const a=$('.open-note-surface'),n=a.cloneNode(true);$('.open-note-title',n).textContent='15 de setembro';$('.open-note-body',n).textContent='Paciente relata noites de 4 a 5 horas desde quinta e aumento de energia no fim de semana. Revisão da rotina da noite e identificação dos sinais combinados. Fala acelerada em parte da sessão. Combinado: voltar ao horário de dormir e falar com o psiquiatra ainda esta semana.';$('.open-note-meta',n).textContent='Assinada por Helena Prado, CRP 05/41872, em 15 de setembro, 15:04';const l=$('.notes-list'),r=l.firstElementChild.cloneNode(true);$('span',r).textContent='8 de setembro';l.prepend(r);a.replaceWith(n)},
'psicologo-paciente-resumo'(){if(f.pensamento)acha('.side-line-pending','Registro de pensamentos')?.remove();if(f.pago){const p=acha('.side-line','R$ 180,00 vence');if(p)p.textContent='R$ 180,00 pago hoje'}},
'psicologo-paciente-tarefas'(){if(!f.pensamento)return;const r=acha('[class*=row]','Registro de pensamentos');if(!r)return;const s=[...r.querySelectorAll('*')].find(e=>!e.children.length&&txt(e)==='Até hoje');if(s)s.textContent='Respondido hoje';[...r.querySelectorAll('a')].find(a=>txt(a)==='Lembrar')?.remove()},
'psicologo-paciente-documentos'(){if(!f.contrato)return;const r=acha('tr','Contrato terapêutico');$('.text-pending',r).outerHTML='<span class="col-secondary">Assinado hoje</span>';$('.text-action',r).textContent='Abrir'},
'relatorio-abrir'(){const i=$('#senha'),e=$('#senha-erro');i.removeAttribute('aria-invalid');i.style.borderColor='var(--s-controle)';e.hidden=true;e.style.display='none';
 $('.btn-primary').addEventListener('click',v=>{if(i.value.trim())return;v.stopPropagation();v.preventDefault();e.hidden=false;e.style.display='';i.setAttribute('aria-invalid','true');i.style.borderColor='';i.focus();globalThis.MOV?.nega(i)},true)}
};
const confirmada=(b,t='Confirmada')=>{if(!b)return;const n=html(`<span class="confirmada" role="status">${selo('selo--verde')}${t}</span>`);b.replaceWith(n);return n};

// ---- Peça: painel aberto na própria tela ----
const aviso=t=>globalThis.PROTO?.aviso(t);
const painel=({titulo,texto,campos=[],acao,risco,fim})=>{const d=html(`<dialog class="kit-painel" aria-labelledby="kit-t"><div class="kit-topo"><h2 id="kit-t"></h2><button type="button" class="kit-fechar">Fechar</button></div><div class="kit-corpo"></div><div class="kit-pe"><button type="button" class="kit-botao${risco?' kit-botao--risco':''}"></button></div></dialog>`);
 $('h2',d).textContent=titulo;$('.kit-botao',d).textContent=acao;const c=$('.kit-corpo',d);if(texto){const p=document.createElement('p');p.textContent=texto;c.append(p)}
 campos.forEach(([r,v,tipo],i)=>{if(Array.isArray(v)){const s=html('<fieldset class="kit-campo"><legend></legend><div class="kit-opcoes"></div></fieldset>');$('legend',s).textContent=r;v.forEach((o,j)=>{const b=html('<button type="button" class="kit-opcao"></button>');b.textContent=o;b.setAttribute('aria-pressed',j===0);b.onclick=()=>{const antes=$('[aria-pressed=true]',s);$$('.kit-opcao',s).forEach(x=>x.setAttribute('aria-pressed',x===b));globalThis.MOV?.escolha(antes,b)};$('div',s).append(b)});c.append(s);return}
  const g=html(`<div class="kit-campo"><label for="kit-${i}"></label>${tipo==='area'?'<textarea':'<input type="text"'} id="kit-${i}">${tipo==='area'?'</textarea>':''}</div>`);$('label',g).textContent=r;g.lastElementChild.value=v||'';c.append(g)});
 document.body.append(d);d.showModal();$('h2',d).scrollIntoView({block:'nearest'});globalThis.MOV?.abrePainel(d);
 const some=()=>{const x=()=>{d.close();d.remove()};globalThis.MOV?MOV.fechaPainel(d,x):x()};
 d.addEventListener('cancel',e=>{e.preventDefault();some()});d.addEventListener('click',e=>{e.stopPropagation();if(e.target===d&&e.offsetX<0)some()});$('.kit-fechar',d).onclick=some;
 $('.kit-botao',d).onclick=()=>{const v=[...$$('.kit-campo',d)].map(g=>g.matches('fieldset')?txt($('[aria-pressed=true]',g)):g.lastElementChild.value.trim());if(fim(v,d)===false)return;some()};
 return d};
// Mudar e Editar: um campo com o valor atual, e a linha já aparece mudada.
const editar=a=>{const l=a.closest('[class*=row],[class*=line],[class*=item],tr,li,.editable-block')||a.parentElement,ps=[...l.querySelectorAll('span,p,td,dt,dd,strong,div')].filter(e=>!e.children.length&&!e.closest('a,button')&&txt(e));
 const [r,v]=ps;if(!r)return false;const tem=v&&txt(v);painel({titulo:txt(r),campos:[[tem?'Valor atual':'Texto',tem||'',tem&&tem.length>48?'area':'']],acao:'Salvar',fim:([n])=>{if(!n)return false;if(v){v.textContent=n;globalThis.MOV?.destaca(l)}aviso('Salvo.')}});return true};
const abre=(a,h)=>{const n=html(`<div class="abre">${h}</div>`);a.after(n);a.hidden=true;a.style.display='none';globalThis.MOV?.desdobra(n);n.setAttribute('tabindex','-1');n.focus({preventScroll:true});return true};
const linha=(t,v)=>`<div class="abre-linha"><span>${t}</span><small>${v}</small></div>`;
const EXTRA={
'paciente-compartilhar|Como funciona':a=>abre(a,'<p>O áudio da sessão vira texto para Helena escrever a evolução. Ele é apagado quando ela assina.</p>'),
'paciente-plano-seguranca|Ver o plano inteiro':a=>abre(a,'<h3>Sinais de que estou piorando</h3><p class="fala">Durmo menos de 5 horas</p><p class="fala">Paro de responder as pessoas</p><h3>Pessoas e lugares que me distraem</h3><p class="fala">Casa da minha irmã</p><p class="fala">Praça Santos Dumont</p><h3>Deixar a casa segura</h3><p class="fala">Clara guarda os remédios</p>'),
'paciente-tarefas|Ver as que já fiz':a=>abre(a,linha('Ativação comportamental','5 de setembro')+linha('Escala PHQ-9','1 de setembro')+linha('Escala PHQ-9','18 de agosto')),
'paciente-medicacao-foco|Adicionar tarefa':a=>{painel({titulo:'Adicionar tarefa',campos:[['Tarefa','']],acao:'Adicionar',fim:([t])=>{if(!t)return false;const m=$$('label').filter(l=>l.querySelector('input[type=checkbox]')).pop(),n=m.cloneNode(true);$('.row-label',n).textContent=t;$('input',n).checked=false;m.after(n);globalThis.MOV?.desdobra(n)}});return true},
'psicologo-agenda-online|Sugerir outro':a=>{painel({titulo:'Sugerir outro horário',texto:'Sofia Andrade pediu quarta, 16 de setembro, 09:00.',campos:[['Horário',['Quinta, 10:00','Quinta, 15:00','Sexta, 16:00']],['Mensagem','Oi, Sofia. Quarta às 09:00 não consigo. Este horário serve?','area']],acao:'Enviar pelo WhatsApp',fim:([h])=>aviso('Enviado. '+h+' fica guardado por 24 horas.')});return true},
'psicologo-modelos|Novo modelo':a=>{painel({titulo:'Novo modelo',campos:[['Nome',''],['Tipo',['Evolução','Anamnese','Contrato','Mensagem']],['Texto','','area']],acao:'Criar modelo',fim:([n,t])=>{if(!n)return false;const alvo=$$('.settings-list')[{'Evolução':0,'Anamnese':1,'Contrato':2,'Mensagem':3}[t]]||$('.settings-list'),r=alvo.lastElementChild.cloneNode(true);$('.settings-label',r).textContent=n;alvo.append(r);globalThis.MOV?.desdobra(r);aviso('Modelo criado.')}});return true},
'psicologo-pacientes-espera|Adicionar à fila':a=>{painel({titulo:'Adicionar à fila',campos:[['Nome',''],['WhatsApp',''],['Procura',''],['Pode em',['Manhãs','Tardes','Depois das 18:00','Qualquer horário']]],acao:'Adicionar à fila',fim:([n,,p,h])=>{if(!n)return false;const rs=$$('.table-row'),r=rs[rs.length-1].cloneNode(true),c=r.children;c[0].textContent=n;c[1].textContent=p;c[2].textContent=h;c[3].textContent='Hoje';if(T.startsWith('psicologo'))c[4].textContent='';else c[4].textContent='Qualquer pessoa';rs[rs.length-1].after(r);globalThis.MOV?.desdobra(r)}});return true},
'clinica-financeiro|Nova despesa':a=>{painel({titulo:'Nova despesa',campos:[['Despesa',''],['Valor',''],['Vencimento','30 de setembro'],['Categoria',['Sala','Equipe','Contas','Sistemas']],['Repetir',['Não','Todo mês']]],acao:'Salvar despesa',fim:([n])=>{if(!n)return false;aviso('Despesa salva.')}});return true},
'psicologo-exportar|Cancelar assinatura':a=>{painel({titulo:'Cancelar assinatura',texto:'O plano Completo vale até 5 de outubro. Depois disso a conta fica só para leitura e exportação.',acao:'Cancelar assinatura',risco:1,fim:()=>aviso('Assinatura cancelada. Você tem acesso até 5 de outubro.')});return true},
'admin-conta|Suspender conta':a=>{painel({titulo:'Suspender conta',texto:'Fábio Nolasco deixa de entrar. Os dados continuam guardados.',campos:[['Motivo','','area']],acao:'Suspender conta',risco:1,fim:([m])=>{if(!m)return false;aviso('Conta suspensa.')}});return true}
};
EXTRA['clinica-pacientes-espera|Adicionar à fila']=EXTRA['psicologo-pacientes-espera|Adicionar à fila'];
EXTRA['clinica-pacientes-espera|Oferecer horário']=a=>{const n=txt(a.closest('.table-row').firstElementChild);painel({titulo:'Oferecer horário',campos:[['Horário livre',['Quarta, 15:00 com Igor','Quinta, 10:00 com Clarice','Quinta, 18:00 com Marcos']],['Mensagem','Oi, '+n.split(' ')[0]+'. Abriu um horário. Quer ficar com ele? Guardo por 24 horas.','area']],acao:'Enviar pelo WhatsApp',fim:()=>{a.outerHTML='<span class="cell-secondary">Oferecido hoje</span>';aviso('Horário oferecido para '+n+'.')}});return true};
const extra=(a,t)=>{const x=EXTRA[T+'|'+t];if(x)return x(a);
 if(/^(Confirmar|Confirmar presença)$/.test(t)&&/^paciente-(hoje|hoje-vazio|sessao)$/.test(T)){grava('presenca');const l=t==='Confirmar'?'Confirmada':'Presença confirmada';if(globalThis.MOV)MOV.confirma(a,()=>confirmada(a,l));else confirmada(a,l);return true}
 if(/^(Mudar|Editar|Ajustar|Editar .+)$/.test(t)&&!/salas$/.test(t))return editar(a)};

TELAS[T]?.();
return{f,faz,ato,rotas,extra,painel,grava,limpa(){f={};try{sessionStorage.removeItem('feito')}catch{}}};
})();
