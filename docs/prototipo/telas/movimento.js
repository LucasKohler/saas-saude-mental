// Movimento do produto. A página fica parada: só se mexe a peça que explica algo, e ela para sem balançar.
// A fala do paciente entra palavra por palavra, o gráfico se desenha, o botão diz o que foi feito. Em tela de risco nada se mexe.
globalThis.MOV=(()=>{
const T=location.pathname.split('/').pop().replace('.html','')||'index',raiz=document.documentElement;
const ler=(o,k)=>{try{return o[k]||''}catch{return''}},gravar=(o,k,v)=>{try{v===null?o.removeItem(k):o[k]=v}catch{}};
let mem={};try{mem=JSON.parse(ler(sessionStorage,'mov')||'{}')}catch{}gravar(sessionStorage,'mov',null);
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
let calmo=ler(localStorage,'calma')==='1';
const parado=()=>calmo||reduz.matches;
const SOCORRO=/^(paciente-plano-seguranca|painel-resposta-de-risco)$/;
const PAINEL=T.startsWith('painel-');
const VERDE='#1D6650',MENU='#17473A',AZUL='#2B5C94',CLARO='#EAF1F9';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const espera=ms=>new Promise(r=>setTimeout(r,ms));

// Mola: a física vira uma curva linear(). Rigidez e atrito são os mesmos números do withSpring no Expo.
const cache={};
const mola=(rigidez,atrito)=>{const c=rigidez+'/'+atrito;if(cache[c])return cache[c];
 const w=Math.sqrt(rigidez),z=Math.min(.999,atrito/(2*w)),a=w*Math.sqrt(1-z*z),x=t=>1-Math.exp(-z*w*t)*(Math.cos(a*t)+z*w/a*Math.sin(a*t));
 let fim=0;for(let t=0;t<4;t+=.01)if(Math.abs(1-x(t))>.005)fim=t;fim+=.01;
 const p=Array.from({length:49},(_,i)=>+x(fim*i/48).toFixed(4));p[48]=1;
 return cache[c]={duration:Math.round(fim*1000),easing:`linear(${p})`}};
const MOLAS={toque:[520,46],troca:[320,36],entra:[190,28],cena:[120,22]}; // no ponto crítico: chegam e param, sem passar do lugar
const curva=n=>mola(...MOLAS[n]);
const CORTE='cubic-bezier(.76,0,.18,1)',CHEGA='cubic-bezier(.16,1,.3,1)';
const an=(e,k,{m,...o}={})=>e&&!parado()?e.animate(k,{fill:'backwards',...(m?curva(m):{duration:400,easing:CHEGA}),...o}):null;
const solto=(cls,css='')=>{const d=document.createElement('div');d.className=cls;d.style.cssText=css;d.setAttribute('aria-hidden','true');document.body.append(d);return d};
const ret=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}};
const casa=e=>{let x=0,y=0,o=e;while(o){x+=o.offsetLeft;y+=o.offsetTop;o=o.offsetParent}return{x,y,w:e.offsetWidth,h:e.offsetHeight}}; // lugar final, sem contar o que está em movimento
// As folhas do símbolo: a verde tem o canto vivo embaixo à esquerda; a azul, em cima à direita.

if(!parado()){if(mem.tipo!=='fecha')raiz.classList.add(PAINEL?'mov-espera-painel':'mov-espera');setTimeout(()=>raiz.classList.remove('mov-espera','mov-espera-painel'),2500)}
if(calmo)raiz.classList.add('calma');

// ---------- Peças de movimento ----------
const titulo=(h,o={})=>an(h,[{opacity:0},{opacity:1}],{duration:240,easing:'ease-out',...o});
// A fala: cada palavra entra no ritmo de quem está falando.
const fala=(e,o={})=>{const t=e.textContent;if(e.children.length||t.length>260)return an(e,[{opacity:0},{opacity:1}],{duration:600,delay:o.delay||0});
 const ps=t.trim().split(/\s+/),passo=Math.min(60,1100/ps.length);e.textContent='';let ult,d=o.delay||0;
 ps.forEach((w,i)=>{const s=document.createElement('span');s.className='mov-palavra';s.textContent=w;e.append(s,i<ps.length-1?' ':'');
  ult=an(s,[{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{m:'entra',delay:d});d+=passo*(/[.,;”]$/.test(w)?2.2:1)});
 const volta=()=>{e.textContent=t};ult?ult.finished.then(volta,volta):volta();return d};
// O gráfico: a linha corre da esquerda para a direita e cada ponto aparece quando ela passa.
const desenha=(svg,o={})=>{const R=svg.getBoundingClientRect();if(R.width<56)return;const D=o.duration||(R.width>500?1200:900),d0=o.delay||0;
 const quando=x=>D*(1-Math.sqrt(1-Math.min(1,Math.max(0,x)))),ida=`linear(${Array.from({length:25},(_,i)=>+(1-(1-i/24)**2).toFixed(4))})`;
 const itens=$$('rect,path,polyline,polygon,circle,line,text',svg).filter(e=>!e.closest('defs,clipPath'));
 const quad=Math.abs(R.width-R.height)<6&&itens.length<=9&&$$('text',svg).length===0;
 if(quad)return itens.forEach((e,i)=>i&&an(e,[{opacity:0},{opacity:1}],{duration:300,easing:'ease-out',delay:d0+i*60}));
 const meio=itens.filter(e=>e.matches('line')&&e.getAttribute('y1')===e.getAttribute('y2')).map(e=>+e.getAttribute('y1'));
 itens.forEach(e=>{const b=e.getBoundingClientRect(),x=(b.left+b.width/2-R.left)/R.width,c=getComputedStyle(e);
  if(e.matches('text'))return an(e,[{opacity:0},{opacity:1}],{duration:300,easing:'ease-out',delay:d0+quando(x)});
  const dado=(e.matches('polyline')||e.matches('path')&&c.fill==='none')&&b.width>24;
  if(dado)return an(e,[{clipPath:'inset(-12px 100% -12px -12px)'},{clipPath:'inset(-12px -12px -12px -12px)'}],{duration:D,easing:ida,delay:d0});
  if(e.matches('line')){const vert=e.getAttribute('x1')===e.getAttribute('x2'),y1=+e.getAttribute('y1'),y2=+e.getAttribute('y2');
   if(vert&&/43, 92, 148/.test(c.stroke)){const y=meio.find(y=>y>=Math.min(y1,y2)&&y<=Math.max(y1,y2))??Math.max(y1,y2);return an(e,[{transform:'scaleY(0)',transformBox:'view-box',transformOrigin:`0 ${y}px`},{transform:'none',transformBox:'view-box',transformOrigin:`0 ${y}px`}],{m:'cena',delay:d0+quando(x)})}
   return an(e,[{opacity:0},{opacity:1}],{duration:500,delay:d0+(vert?quando(x):0)})}
  if(b.width<18&&b.height<18)return an(e,[{transform:'scale(0)',transformBox:'fill-box',transformOrigin:'center'},{transform:'none',transformBox:'fill-box',transformOrigin:'center'}],{m:'toque',delay:d0+quando(x)});
  an(e,[{opacity:0},{opacity:1}],{duration:500,delay:d0})})};
// O marcador escorre: a frente chega antes e o fim vem atrás, como gota.
const escorre=(a,b,{cor,raio=10,borda='',z=0,pai}={})=>{if(parado()||!a||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)<2)return;const d=document.createElement('div');d.setAttribute('aria-hidden','true');
 const o=pai?pai.getBoundingClientRect():{left:-scrollX,top:-scrollY};d.style.cssText=`position:absolute;pointer-events:none;border-radius:${raio}px;background:${cor};z-index:${z};box-sizing:border-box;${borda&&'border:'+borda}`;(pai||document.body).append(d);
 const k=r=>({left:r.x-o.left+(pai?pai.scrollLeft:0)+'px',top:r.y-o.top+(pai?pai.scrollTop:0)+'px',width:r.w+'px',height:r.h+'px'});
 const m={x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.max(a.x+a.w,b.x+b.w)-Math.min(a.x,b.x),h:Math.max(a.y+a.h,b.y+b.h)-Math.min(a.y,b.y)};
 const A=d.animate([{...k(a),easing:'cubic-bezier(.4,0,.6,1)'},{...k(m),offset:.4,easing:'cubic-bezier(.2,.6,.2,1)'},k(b)],{duration:360,fill:'both'});A.finished.then(()=>d.remove(),()=>d.remove());return A};
const some=(e,ms)=>an(e,[{backgroundColor:'transparent',boxShadow:'none',borderColor:'transparent'},{backgroundColor:'transparent',boxShadow:'none',borderColor:'transparent'}],{duration:ms,easing:'linear'});
// Marca do toque: a cor se espalha a partir do dedo.
const toque=(e,x,y)=>{if(parado())return;const r=e.getBoundingClientRect(),s=getComputedStyle(e),d=solto('mov-toque',`left:${r.left+scrollX}px;top:${r.top+scrollY}px;width:${r.width}px;height:${r.height}px;border-radius:${s.borderRadius};color:${e.matches('.btn-primary,.kit-botao')?'rgba(255,255,255,.2)':e.closest('.nav-rail')?'rgba(255,255,255,.12)':e.closest('.open-card.feito,.choices,.choice-row')&&T.startsWith('paciente-')?'rgba(43,92,148,.12)':'rgba(29,102,80,.1)'}`);
 const i=document.createElement('i'),t=2*Math.hypot(Math.max(x-r.left,r.right-x),Math.max(y-r.top,r.bottom-y));i.style.cssText=`width:${t}px;height:${t}px;left:${x-r.left-t/2}px;top:${y-r.top-t/2}px`;d.append(i);
 i.animate([{transform:'scale(0)',opacity:1},{transform:'scale(1)',opacity:1,offset:.55},{transform:'scale(1)',opacity:0}],{duration:480,easing:CHEGA}).finished.then(()=>d.remove(),()=>d.remove())};
// Símbolo: as duas vozes chegam de lados opostos e se encontram.
const simbolo=(svg,o={})=>{const [a,b,c]=$$('path',svg);if(!c)return;const d=o.delay||0,x=12*(o.forca||1);svg.style.overflow='visible';
 an(a,[{transform:`translateX(${-x}px)`,opacity:0},{transform:'none',opacity:1}],{m:'cena',delay:d});
 an(b,[{transform:`translateX(${x}px)`,opacity:0},{transform:'none',opacity:1}],{m:'cena',delay:d});
 an(c,[{opacity:0},{opacity:1}],{duration:300,delay:d+380,easing:'ease-out'})};
const selo=(s,delay=0)=>{an($('circle',s),[{opacity:0,transform:'scale(.6)',transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'none',transformBox:'fill-box',transformOrigin:'center'}],{m:'toque',delay});const p=$('polyline',s);if(p&&!parado()){const l=p.getTotalLength();an(p,[{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:320,delay:delay+200,easing:CHEGA})}};
const qr=(svg,volta)=>{const N=$$('path',svg);if(!N.length||parado())return;const ps=[];N.forEach(p=>{const pedacos=p.getAttribute('d').split(/(?=M)/).map(s=>s.trim()).filter(Boolean),furo=p.getAttribute('fill-rule')==='evenodd';(furo?[pedacos.join(' ')]:pedacos).forEach(d=>{const n=document.createElementNS('http://www.w3.org/2000/svg','path');n.setAttribute('d',d);if(furo)n.setAttribute('fill-rule','evenodd');n.setAttribute('fill','#000');p.before(n);ps.push(n)});p.remove()});
 return Promise.all(ps.map(n=>{const b=n.getBBox(),x=b.x+b.width/2-12.5,y=b.y+b.height/2-12.5,r=Math.hypot(x,y),g={transformBox:'fill-box',transformOrigin:'center'},fora={opacity:0,transform:'scale(.5)',...g},ok={opacity:1,transform:'none',...g};
  return an(n,volta?[ok,fora]:[fora,ok],volta?{duration:240,easing:'ease-out',delay:(17-r)*12,fill:'both'}:{m:'toque',delay:80+r*18})?.finished}))};
const ASSINATURA='M6 62C20 20 34 6 38 16 44 34 18 78 24 80 34 82 44 40 52 40 58 40 48 66 56 66 66 66 70 40 78 42 84 44 70 66 80 66 92 66 100 12 110 12 118 14 98 66 108 68 120 70 124 40 134 42 140 44 126 66 138 66 150 66 154 40 162 42 168 44 158 66 168 66 184 66 190 24 206 14 228 4 226 40 200 44 194 46 204 66 218 62 232 58 236 42 246 44 252 46 242 64 254 64 266 64 274 14 284 12 292 12 276 64 288 66 300 68 304 42 314 44 322 48 304 66 320 66 336 66 350 52 366 40';
// Assinar: uma folha aparece por cima do botão, a assinatura se escreve na linha e só então a tela muda.
const assina=async(cor,e)=>{if(parado())return;const r=e.getBoundingClientRect(),w=Math.min(400,Math.max(300,innerWidth-40)),x=Math.max(20,Math.min(r.left,innerWidth-w-20)),d=solto('mov-solto mov-folha',`position:fixed;left:${x}px;bottom:${innerHeight-r.top+12}px;width:${w}px`);
 d.innerHTML=`<svg viewBox="0 0 372 90" width="100%" style="overflow:visible;display:block"><path d="M0 76H372" stroke="#DBE2DE" stroke-width="1.5"/><path class="a" d="${ASSINATURA}" fill="none" stroke="${cor==='azul'?AZUL:VERDE}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><p>${cor==='azul'?'Marina Lopes':'Helena Prado, CRP 05/41872'}</p>`;
 const p=$('.a',d),l=p.getTotalLength();an(d,[{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{m:'troca'});
 await p.animate([{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:900,delay:220,easing:'cubic-bezier(.5,.1,.3,1)',fill:'both'}).finished;await espera(200)};

// ---------- Saída: o que acontece entre o toque e a próxima tela ----------
let saindo=false;
const nav=(b,s)=>[...(b?b.querySelectorAll(s):[])];
const sair=(d,el,ir,ato={})=>{
 if(saindo)return;const e=el?.closest?.('a,button,[role=link],tr,li,[class*=row],[class*=block]')||el;
 const m={de:T,tipo:'avanca'};const fim=()=>{gravar(sessionStorage,'mov',JSON.stringify(m));ir()};
 if(parado()||!e?.getBoundingClientRect||SOCORRO.test(d)&&!d.startsWith('painel-'))return ir();
 const cheio=e.matches('.btn-primary,.btn-primary-white,.kit-botao')||getComputedStyle(e).backgroundColor==='rgb(29, 102, 80)';saindo=true;setTimeout(()=>saindo=false,1800);
 const rail=e.closest('.nav-rail'),barra=e.closest('.bottom-nav'),aba=e.closest('.tabs-bar,.sub-tabs,.switch-group,.header-nav,.page-tabs,[class*=tabs]');
 if(d.startsWith('painel-')&&!PAINEL){m.tipo='painel';return fim()}
 if(PAINEL&&!d.startsWith('painel-')&&$('.side-panel')){m.tipo='fecha';return fecha(cheio?e:null).then(fim)}
 if(rail){const is=nav(rail,'.nav-link,.nav-user'),at=is.find(x=>x.matches('.is-current,[aria-current]'));m.tipo='menu';m.r=at&&ret(at);m.i=is.indexOf(at);return some1(m,fim)}
 if(barra){const is=nav(barra,'.nav-item'),at=is.find(x=>x.matches('.is-current'));m.tipo='barra';m.r=at&&ret(at);m.i=is.indexOf(at);return some1(m,fim)}
 if(aba){const is=nav(aba,'a,button'),at=is.find(x=>x.matches('.is-selected,.is-current,[aria-current]'));m.tipo='aba';m.r=at&&ret(at);m.i=is.indexOf(at);return some1(m,fim)}
 if(e.closest('.top-bar,.back-link')||/^(Voltar|Já tenho)/.test(e.textContent.trim())){m.tipo='volta';return some1(m,fim)}
 if(T==='paciente-gravar'&&d==='paciente-revisar-pensamento'){m.tipo='onda';m.barras=$$('.level-bar').map(ret);return fim()}
 if(T==='estado-preparando-rascunho'){m.tipo='rascunho';return fim()}
 if(T==='paciente-pix'&&d==='paciente-pix-pago'){m.tipo='pago';e.textContent='Código copiado';return espera(520).then(()=>qr($('.qr-svg'),true)).then(fim)}
 if(T==='psicologo-codigo'&&cheio)return codigo().then(()=>some1(m,fim));
 if(ato.assina)return assina(ato.assina,e).then(()=>conclui(e,m,ato,fim));
 if(cheio)return conclui(e,m,ato,fim);
 // Linha tocada: ela fica acesa enquanto o resto some, e o nome vira o título da próxima tela.
 const nome=nomeDe(el,e);if(nome)m.t=nome.textContent.trim()
 return some1(m,fim,nome)};
const nomeDe=(el,e)=>{const c=[el,...$$('span,h2,h3,strong,div,p',e),e].filter(x=>x&&x.textContent&&![...x.children].some(k=>!k.matches('svg'))&&x.textContent.trim().length>2);return c.find(x=>!/^\d\d:\d\d$/.test(x.textContent.trim()))};
const some1=(m,fim,fica)=>{const p=$('main')||$('.mobile-shell');folhas(p).filter(x=>!fica||!x.contains(fica)).slice(0,24).forEach(x=>x.animate([{opacity:1},{opacity:0}],{duration:110,easing:'ease-out',fill:'forwards'}));setTimeout(fim,110)};
// Ação concluída: o próprio botão diz o que foi feito. A cor reaparece, clara, onde a coisa ficou.
const conclui=(e,m,ato,fim)=>{if(!ato.voz&&!ato.azul)return some1(m,fim);m.tipo='cor';m.azul=ato.azul?1:0;m.voz=ato.voz||'';return confirmaBotao(e,ato.azul?AZUL:VERDE,m.voz).then(()=>some1(m,fim))};
const codigo=async()=>{const cs=$$('.code-box'),fal=['4','8','1','5','0','7'];cs.forEach((c,i)=>{if(!c.value)setTimeout(()=>{c.value=fal[i];an(c,[{opacity:.3},{opacity:1}],{duration:200})},(i-2)*110)});await espera(cs.some(c=>!c.value)?400:0);
 cs.forEach((c,i)=>c.animate([{backgroundColor:'#fff',color:'#17211D'},{backgroundColor:VERDE,color:'#fff'}],{duration:260,delay:i*45,easing:'ease-out',fill:'forwards'}));await espera(560)};
const fecha=async b=>{if(b)await confirmaBotao(b);$('.panel-backdrop').animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',fill:'forwards'});
 await $('.side-panel').animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(24px)'}],{duration:180,easing:'ease-out',fill:'forwards'}).finished};
// Botão que confirma: o texto dá lugar ao certo, sem mudar de tamanho.
const confirmaBotao=async(b,cor=VERDE,voz='')=>{if(parado())return;const st=getComputedStyle(b),s=document.createElement('div');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;pointer-events:none;color:#fff;white-space:nowrap';s.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><polyline points="5 12.5 10 17.5 19.5 7"/></svg>';
 if(st.position==='static')b.style.position='relative';b.append(s);if(voz){const t=document.createElement('span');t.textContent=voz;s.append(t);if(t.offsetWidth+32>b.clientWidth-16)t.remove()}
 b.animate([{color:st.color,backgroundColor:st.backgroundColor,borderColor:st.borderColor},{color:'transparent',backgroundColor:cor,borderColor:cor}],{duration:180,easing:'ease-out',fill:'forwards'});an(s,[{opacity:0},{opacity:1}],{duration:180,delay:80,easing:'ease-out'});
 const l=30;an($('polyline',s),[{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:260,delay:140,easing:CHEGA});await espera(voz?620:420)};

// ---------- Entrada ----------
const folhas=(e,s=[],n=0)=>{if(!e)return s;for(const c of e.children){if(c.matches('script,style,.nav-rail,.bottom-dock,.panel-backdrop,h1,.risk-line,[inert],.mov-solto,.agora,dialog'))continue;const st=getComputedStyle(c),r=c.getBoundingClientRect();
  if(st.display==='contents'){folhas(c,s,n+1);continue}if(!r.width||!r.height||st.position==='absolute')continue;
  const caixa=st.backgroundColor!=='rgba(0, 0, 0, 0)'&&st.backgroundColor!=='rgb(255, 255, 255)'||parseFloat(st.borderTopWidth)>0&&parseFloat(st.borderLeftWidth)>0||st.boxShadow!=='none';
  if(n<8&&(c.querySelector('h1')||c.children.length>1&&r.height>120&&!caixa||c.children.length===1&&r.height>200&&!caixa))folhas(c,s,n+1);else s.push(c)}return s};
const entra=()=>{
 raiz.classList.remove('mov-espera','mov-espera-painel');if(parado()||SOCORRO.test(T))return;
 if(PAINEL)return entraPainel();
 const tipo=mem.tipo||'abre';if(tipo==='fecha')return; // a página de trás nunca saiu do lugar
 const h=$('h1:not([inert] h1)'),alvo=$('main:not([inert] main)')||$('.mobile-shell')||document.body,frente=es=>es.forEach(x=>{x.style.position='relative';x.style.zIndex=1});
 if(tipo==='aba'&&mem.r){const b=$$('.tabs-bar,.sub-tabs,.switch-group,.header-nav,[class*=tabs]').find(b=>[...b.querySelectorAll('a,button')].some(x=>Math.abs(ret(x).y-mem.r.y)<8)),a=b&&[...b.querySelectorAll('a,button')].find(x=>x.matches('.is-selected,.is-current,[aria-current]'));
  if(a){const n=ret(a);escorre({x:mem.r.x,y:n.y+n.h-2,w:mem.r.w,h:2},{x:n.x,y:n.y+n.h-2,w:n.w,h:2},{cor:VERDE,raio:0,z:4});some(a,360)}}
 if(tipo==='menu'&&mem.r){const n=$('.nav-rail .nav-link.is-current,.nav-rail .nav-user[aria-current]'),ra=$('.nav-rail');if(n){const is=$$('.nav-link,.nav-user',ra),v=is[mem.i];frente(is);if(v&&v!==n)an(v,[{color:MENU},{color:'#fff'}],{duration:260});escorre(mem.r,ret(n),{cor:'#fff',z:0,pai:ra});an(n,[{backgroundColor:'transparent',color:'#fff'},{backgroundColor:'transparent',color:MENU,offset:.6},{backgroundColor:'transparent',color:MENU}],{duration:360})}}
 if(tipo==='barra'&&mem.r){const n=$('.bottom-nav .is-current'),ba=$('.bottom-nav');if(n){ba.style.position='relative';frente($$('.nav-item',ba));escorre(mem.r,ret(n),{cor:'#E4EFEA',z:0,pai:ba});some(n,360)}}
 if(tipo==='cor')pousa();
 // Título: o nome tocado reaparece no alto, subindo 8 px. A faixa verde do app não pisca.
 if(h&&getComputedStyle(h).backgroundColor!=='rgb(23, 71, 58)'){if(mem.t&&h.textContent.trim().startsWith(mem.t.replace(/…$/,'')))an(h,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{m:'troca'});
  else if(tipo!=='aba')titulo(h)}
 // O conteúdo aparece no lugar. Só na abertura e depois de concluir algo ele sobe 8 px, em ordem de leitura.
 const cena=/^(cor|abre)$/.test(tipo);
 folhas(alvo).filter(e=>!e.matches('.tabs-bar')||cena).forEach((e,i)=>{const d=cena?Math.min(180,i*30):0;e.dataset.movd=d;cena?an(e,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{m:'entra',delay:d}):an(e,[{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'})});
 cenas()};
// Pouso: a cor do botão reaparece clara no lugar onde a coisa ficou e se dissolve.
const pousa=()=>{if(mem.voz){const s=document.createElement('p');s.className='mov-dito';s.setAttribute('role','status');document.body.append(s);setTimeout(()=>s.textContent=mem.voz+'.',300)}
 const e=$('.feito')||$('.feito-linha');if(e)an(e,[{backgroundColor:mem.azul?'#BCD3EE':'#C5DDD2'},{backgroundColor:getComputedStyle(e).backgroundColor}],{duration:1400,delay:260,easing:'ease-out'})};
const entraPainel=()=>{const p=$('.side-panel');an($('.panel-backdrop'),[{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});
 an(p,[{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{m:'troca'});falas(p,260)};
const literata=e=>/^"?Literata/.test(getComputedStyle(e).fontFamily);
const falas=(p,base)=>{let d=base;$$('p,span,div,blockquote,h2',p).filter(e=>!e.children.length&&e.textContent.trim().length>9&&e.getClientRects().length&&!e.closest('[inert],svg,.nav-rail,textarea')&&literata(e)).slice(0,10).forEach(e=>{const x=fala(e,{delay:d});d=typeof x==='number'?x+120:d+160})};
const agora=e=>an(e,[{transform:'scaleX(0)',transformOrigin:'0 50%'},{transform:'none',transformOrigin:'0 50%'}],{m:'cena',delay:300});
const cenas=()=>{const vivo=e=>!e.closest('[inert]');
 $$('.skeleton-bar,.static-bar').forEach((b,i)=>b.style.setProperty('--i',i%9+Math.floor(i/9)));
 $$('svg').filter(s=>vivo(s)&&s.getBoundingClientRect().width>=56&&!s.closest('.recording-block')&&!s.matches('.qr-svg,.marca,.selo--grande,.nav-symbol')&&$$('*',s).length>5).forEach(s=>{const d=160+(+s.closest('[data-movd]')?.dataset.movd||0);s.closest('.lower-content')?visto(s,()=>desenha(s)):desenha(s,{delay:d})});
 $$('.agora').forEach(agora);
 $$('.selo').filter(vivo).forEach((s,i)=>selo(s,300+i*120));
 $$('.qr-svg,.qr-code svg,[class*=qr] svg').forEach(s=>qr(s));
 $$('.marca').forEach(s=>simbolo(s));
 $$('.level-bar').forEach((b,i)=>an(b,[{transform:'scaleY(0)'},{transform:'none'}],{m:'cena',delay:120+Math.abs(i-11)*24}));
 $$('[class*=heat] td,[class*=heat-cell],.heat-cell').forEach((c,i)=>an(c,[{opacity:0},{opacity:1}],{duration:300,easing:'ease-out',delay:120+(i%6+Math.floor(i/6))*30}));
 $$('.category-bar,.bar-fill,.progress-fill,[class*=progress] > *').filter(e=>e.getBoundingClientRect().height<9).forEach((e,i)=>an(e,[{transform:'scaleX(0)',transformOrigin:'0 50%'},{transform:'none',transformOrigin:'0 50%'}],{m:'cena',delay:160+i*50}));
 if(mem.tipo!=='onda'&&T!=='psicologo-revisar-evolucao')falas(document,300);
 CENA[T]?.()};
const visto=(e,f)=>{const o=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){o.disconnect();f()}},{threshold:.35});o.observe(e)};

// ---------- Cenas próprias ----------
const CENA={
'paciente-gravar'(){const b=$('.recording-block'),bars=$$('.level-bar'),alt=bars.map(x=>parseFloat(x.style.height)),tm=$('.timer-display');b.style.position='relative';
 const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg');s.setAttribute('viewBox','-160 -160 320 320');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;left:50%;top:50%;width:340px;height:340px;margin:-170px 0 0 -170px;overflow:visible;z-index:0;pointer-events:none';
 const ms=[[132,'#EAF1F9'],[104,'#D6E4F4'],[78,'#C3D8F0']].map(([r,c])=>{const p=document.createElementNS(N,'path');p.setAttribute('fill',c);s.append(p);return[p,r]});b.prepend(s);[...b.children].forEach(c=>c!==s&&(c.style.position='relative',c.style.zIndex=1));
 an(s,[{opacity:0},{opacity:1}],{duration:600,easing:'ease-out'});let seg=12,ant=performance.now();
 const voz=t=>Math.max(0,.5+.5*Math.sin(t*1.3)*Math.sin(t*.5+1))*(.7+.3*Math.sin(t*2.9)*Math.sin(t*1.7));
 const q=a=>{if(!b.isConnected||parado())return;const t=a/1000,v=voz(t);ms.forEach(([p,r],k)=>{const n=9,ps=[];for(let i=0;i<n;i++){const g=i/n*Math.PI*2,w=r*(.92+.08*v)+r*.03*Math.sin(t*(.8+k*.25)+i*2.4);ps.push([Math.cos(g)*w,Math.sin(g)*w])}
   let d='';for(let i=0;i<n;i++){const [x0,y0]=ps[i],[x1,y1]=ps[(i+1)%n],mx=(x0+x1)/2,my=(y0+y1)/2;d+=(i?'':`M${(ps[n-1][0]+x0)/2} ${(ps[n-1][1]+y0)/2}`)+`Q${x0} ${y0} ${mx} ${my}`}p.setAttribute('d',d+'Z')});
  bars.forEach((x,i)=>x.style.height=Math.max(5,alt[i]*(.45+1.1*voz(t-Math.abs(i-11)*.06)*(.8+.2*Math.sin(t*3+i*1.9))))+'px');if(a-ant>1000){ant=a;seg++;const v=Math.floor(seg/60)+':'+String(seg%60).padStart(2,'0');tm.textContent=v}requestAnimationFrame(q)};requestAnimationFrame(q)},
'paciente-revisar-pensamento'(){ // Cada barra da gravação vira uma palavra.
 if(mem.tipo!=='onda'||!mem.barras?.length)return;const ws=[];$$('.block-text').forEach(e=>{const t=e.textContent,ps=t.trim().split(/\s+/);e.textContent='';ps.forEach((w,i)=>{const s=document.createElement('span');s.className='mov-palavra';s.textContent=w;e.append(s,i<ps.length-1?' ':'');ws.push(s)});setTimeout(()=>e.textContent=t,2600)});
 ws.forEach((w,i)=>{const b=mem.barras[Math.floor(i*mem.barras.length/ws.length)],r=casa(w),d=solto('mov-solto',`left:0;top:0;width:${r.w}px;height:${r.h}px;background:${AZUL};border-radius:3px;transform-origin:0 0`),dl=120+i*36;
  d.animate([{transform:`translate(${b.x}px,${b.y+scrollY}px) scale(${3/r.w},${b.h/r.h})`,opacity:1,easing:'cubic-bezier(.45,0,.2,1)'},{transform:`translate(${r.x}px,${r.y+r.h*.42}px) scale(1,.12)`,opacity:.5,offset:.72},{transform:`translate(${r.x}px,${r.y}px) scale(1,1)`,opacity:0}],{duration:900,delay:dl,fill:'both'}).finished.then(()=>d.remove(),()=>d.remove());
  an(w,[{opacity:0},{opacity:1}],{duration:260,easing:'ease-out',delay:dl+620})})},
'estado-preparando-rascunho'(){$$('.static-bar').forEach((b,i)=>an(b,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:700,delay:200+i*150,easing:CHEGA}))},
'psicologo-revisar-evolucao'(){const fr=$$('.draft-body>span');fr.forEach((e,i)=>an(e,[{clipPath:'inset(-2px 100% -6px 0)'},{clipPath:'inset(-2px 0 -6px 0)'}],{duration:760,delay:240+i*260,easing:'cubic-bezier(.4,0,.3,1)'}));$$('.source-excerpt').forEach(e=>fala(e,{delay:1200}));
 setTimeout(()=>fr.forEach((e,i)=>setTimeout(()=>liga(i,900),i*420)),1600)},
'paciente-pix-pago'(){const s=$('.selo--grande');if(!s)return;const o0=casa(s.parentElement),x=o0.x+32+parseFloat(getComputedStyle(s.parentElement).paddingLeft),y=o0.y+32+parseFloat(getComputedStyle(s.parentElement).paddingTop); // As duas vozes se encontram e fecham o círculo.
 [[-1,VERDE,'32px 32px 32px 0'],[1,'#A9C8EC','32px 0 32px 32px']].forEach(([l,c,ra])=>{const d=solto('mov-solto',`left:${x-32}px;top:${y-32}px;width:64px;height:64px;background:${c};border-radius:${ra}`);d.animate([{transform:`translateX(${l*44}px)`,opacity:0,easing:'cubic-bezier(.3,0,.1,1)'},{transform:'none',opacity:1,offset:.6},{transform:'none',borderRadius:'50%',opacity:1,offset:.85},{transform:'none',borderRadius:'50%',opacity:0}],{duration:900,fill:'both',delay:120}).finished.then(()=>d.remove(),()=>d.remove())});
 selo(s,820)},
'site-inicio':()=>site()
};
// Evolução: a linha liga a frase do rascunho ao trecho que a originou.
const ORIGEM=[1,2,0,2];
const liga=(i,ms)=>{const f=$$('.draft-body>span')[i],alvo=[$('.source-block'),...$$('.right-column .nav-row')][ORIGEM[i]];if(!f||!alvo||parado())return;const rs=[...f.getClientRects()].pop(),b=alvo.getBoundingClientRect(),x1=rs.right+scrollX+4,y1=rs.top+scrollY+rs.height/2,x2=b.left+scrollX-6,y2=b.top+scrollY+Math.min(28,b.height/2),mx=(x1+x2)/2,N='http://www.w3.org/2000/svg';
 const s=document.createElementNS(N,'svg');s.setAttribute('aria-hidden','true');s.setAttribute('class','mov-solto mov-fio');s.style.cssText=`left:0;top:0;width:${raiz.scrollWidth}px;height:${raiz.scrollHeight}px;overflow:visible`;s.innerHTML=`<path d="M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${AZUL}" stroke-width="2.5" stroke-linecap="round"/><rect x="${x1-4}" y="${y1-4}" width="8" height="8" fill="${AZUL}"/><rect x="${x2-4}" y="${y2-4}" width="8" height="8" fill="${AZUL}" class="fim"/>`;document.body.append(s);
 const p=$('path',s),l=p.getTotalLength();p.animate([{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:420,easing:CORTE,fill:'both'});$$('rect',s).forEach((r,k)=>r.animate([{transform:'scale(0)',transformBox:'fill-box',transformOrigin:'center'},{transform:'none',transformBox:'fill-box',transformOrigin:'center'}],{...curva('toque'),delay:k*340,fill:'backwards'}));
 alvo.animate([{backgroundColor:getComputedStyle(alvo).backgroundColor},{backgroundColor:'#D6E4F4',offset:.35},{backgroundColor:getComputedStyle(alvo).backgroundColor}],{duration:900,delay:300,easing:'ease-out'});
 const tira=()=>s.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).finished.then(()=>s.remove(),()=>s.remove());if(ms)setTimeout(tira,ms);return tira};
// Site: as folhas do símbolo ocupam o fundo, paradas.
const site=()=>{const l=$('.hero-left'),r=$('.hero-right');if(!l||!r)return;[[l,'#1D5646','right:-150px;top:-190px;border-radius:50% 50% 50% 0'],[r,'#DCE8F6','left:-150px;bottom:-190px;border-radius:50% 0 50% 50%']].forEach(([p,c,o])=>{p.style.position='relative';p.style.overflow='hidden';const d=document.createElement('div');d.setAttribute('aria-hidden','true');d.style.cssText=`position:absolute;width:520px;height:520px;background:${c};${o};z-index:0`;p.prepend(d);[...p.children].forEach(x=>x!==d&&(x.style.position='relative',x.style.zIndex=1));
  an(d,[{opacity:0},{opacity:1}],{duration:900,easing:'ease-out'})});
 $$('.pillar').forEach((p,i)=>{const s=$('svg',p);if(!s)return;const toca=()=>pilar(s,i);visto(p,()=>setTimeout(toca,i*200));p.addEventListener('pointerenter',toca)})};
const pilar=(s,i)=>{if(parado())return;const g={transformBox:'fill-box'};
 $$('.b',s).forEach((e,k)=>e.animate([{transform:'scaleY(0)',...g,transformOrigin:'50% 50%'},{transform:'none',...g,transformOrigin:'50% 50%'}],{...curva('cena'),delay:k*70,fill:'backwards'}));
 $$('.l',s).forEach((e,k)=>{const l=e.getTotalLength();e.animate([{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:i===2?1300:560,delay:k*220,easing:CORTE,fill:'backwards'})});
 $$('.p',s).forEach((e,k)=>e.animate([{transform:'scale(0)',...g,transformOrigin:'center'},{transform:'none',...g,transformOrigin:'center'}],{...curva('toque'),delay:260+k*220,fill:'backwards'}))};

// ---------- Pequenas respostas, chamadas pelo resto do protótipo ----------
const escolha=(a,b)=>{if(!a||!b||a===b||parado())return;const s=getComputedStyle(b),pai=b.parentElement;if(getComputedStyle(pai).position==='static')pai.style.position='relative';
 [a,b].forEach(x=>{if(getComputedStyle(x).position==='static')x.style.position='relative';x.style.zIndex=1});escorre(ret(a),ret(b),{cor:s.backgroundColor,borda:`2px solid ${s.borderColor}`,raio:parseFloat(s.borderRadius)||10,z:0,pai:pai.contains(a)?pai:null});some(b,360)};
const liga2=b=>{const t=b.querySelector('span');if(t)an(t,[{transform:`translateX(${b.getAttribute('aria-checked')==='true'?-20:20}px)`},{transform:'none'}],{m:'toque'})};
const rola=(e,sobe)=>an(e,[{transform:`translateY(${sobe?6:-6}px)`,opacity:0},{transform:'none',opacity:1}],{m:'toque'});
const nega=e=>an(e,[{boxShadow:'0 0 0 4px rgba(179,38,30,.3)'},{boxShadow:'0 0 0 4px rgba(179,38,30,0)'}],{duration:900,easing:'ease-out'});
const desdobra=n=>{if(parado())return;const h=n.offsetHeight;n.animate([{height:0,opacity:0,overflow:'hidden'},{height:h+'px',opacity:1,overflow:'hidden'}],{duration:280,easing:'cubic-bezier(.3,0,.1,1)'})};
const destaca=l=>an(l,[{backgroundColor:'#E4EFEA'},{backgroundColor:'transparent'}],{duration:1200,easing:'ease-out'});
const confirma=(b,troca)=>{if(parado())return troca();confirmaBotao(b).then(()=>{const n=troca();if(n)an(n,[{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'})})};
const abrePainel=d=>an(d,[{opacity:0,transform:innerWidth<=600?'translateY(24px)':'translateX(24px)'},{opacity:1,transform:'none'}],{m:'troca'});
const fechaPainel=(d,f)=>{if(parado())return f();d.animate([{opacity:1,transform:'none'},{opacity:0,transform:innerWidth<=600?'translateY(24px)':'translateX(24px)'}],{duration:180,easing:'ease-out',fill:'forwards'}).finished.then(f,f)};
const flip=(es,f)=>{if(parado())return f();const a=new Map(es.filter(e=>e.offsetParent).map(e=>[e,e.getBoundingClientRect().top]));f();es.forEach((e,i)=>{if(!e.offsetParent)return;const y=e.getBoundingClientRect().top;a.has(e)?a.get(e)!==y&&an(e,[{transform:`translateY(${a.get(e)-y}px)`},{transform:'none'}],{m:'troca'}):an(e,[{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'})})};
const tira=(e,f)=>{if(parado())return f();const h=e.offsetHeight;e.animate([{opacity:1,height:h+'px'},{opacity:0,height:h+'px',offset:.45},{opacity:0,height:0,minHeight:0,paddingBlock:0}],{duration:360,easing:'ease-in-out',fill:'forwards'}).finished.then(f,f)};

addEventListener('pointerdown',e=>{const b=e.target.closest?.('a,button,.switch-row,[role=link]');if(b&&!b.closest('[inert]')&&!SOCORRO.test(T)&&b.getBoundingClientRect().height>=36)toque(b,e.clientX,e.clientY)},{passive:true});
let fio;addEventListener('pointerover',e=>{if(T!=='psicologo-revisar-evolucao')return;const s=e.target.closest?.('.draft-body>span');if(!s)return;fio?.();fio=liga($$('.draft-body>span').indexOf(s))});
addEventListener('pointerout',e=>{if(fio&&e.target.closest?.('.draft-body>span')){fio();fio=null}});
addEventListener('pageshow',e=>{if(e.persisted){$$('.mov-solto').forEach(x=>x.remove());saindo=false}});
if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>requestAnimationFrame(entra));else entra();
return{sair,escolha,liga:liga2,rola,nega,desdobra,destaca,confirma,abrePainel,fechaPainel,flip,tira,an,titulo,fala,desenha,simbolo,selo,qr,assina,escorre,confirmaBotao,curva,MOLAS,parado,
 calma(v){if(v===undefined)return calmo;calmo=!!v;gravar(localStorage,'calma',v?'1':null);raiz.classList.toggle('calma',calmo)}};
})();
