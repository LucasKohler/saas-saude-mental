/* Movimento do design system. As funções de base são as mesmas de docs/prototipo/telas/movimento.js. */
window.SaudeMental=(()=>{
const VERDE='#1D6650',AZUL='#2B5C94';
const reduz=matchMedia('(prefers-reduced-motion: reduce)'),parado=()=>reduz.matches;
const raiz=document.documentElement,$=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const espera=ms=>new Promise(r=>setTimeout(r,parado()?0:ms)),cache={};
const mola=(rigidez,atrito)=>{const c=rigidez+'/'+atrito;if(cache[c])return cache[c];
 const w=Math.sqrt(rigidez),z=Math.min(.999,atrito/(2*w)),a=w*Math.sqrt(1-z*z),x=t=>1-Math.exp(-z*w*t)*(Math.cos(a*t)+z*w/a*Math.sin(a*t));
 let fim=0;for(let t=0;t<4;t+=.01)if(Math.abs(1-x(t))>.005)fim=t;fim+=.01;
 const p=Array.from({length:49},(_,i)=>+x(fim*i/48).toFixed(4));p[48]=1;
 return cache[c]={duration:Math.round(fim*1000),easing:`linear(${p})`}};
const MOLAS={toque:[520,46],troca:[320,36],entra:[190,28],cena:[120,22]}; // no ponto crítico: chegam e param, sem passar do lugar
const curva=n=>mola(...MOLAS[n]);
const CORTE='cubic-bezier(.76,0,.18,1)',CHEGA='cubic-bezier(.16,1,.3,1)';
const an=(e,k,{m,...o}={})=>e&&!parado()?e.animate(k,{fill:'backwards',...(m?curva(m):{duration:400,easing:CHEGA}),...o}):null;
const fala=(e,o={})=>{const t=e.textContent;if(e.children.length||t.length>260)return an(e,[{opacity:0},{opacity:1}],{duration:600,delay:o.delay||0});
 const ps=t.trim().split(/\s+/),passo=Math.min(60,1100/ps.length);e.textContent='';let ult,d=o.delay||0;
 ps.forEach((w,i)=>{const s=document.createElement('span');s.className='mov-palavra';s.textContent=w;e.append(s,i<ps.length-1?' ':'');
  ult=an(s,[{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{m:'entra',delay:d});d+=passo*(/[.,;”]$/.test(w)?2.2:1)});
 const volta=()=>{e.textContent=t};ult?ult.finished.then(volta,volta):volta();return d};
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
const escorre=(a,b,{cor,raio=10,borda='',z=0,pai}={})=>{if(parado()||!a||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)<2)return;const d=document.createElement('div');d.setAttribute('aria-hidden','true');
 const o=pai?pai.getBoundingClientRect():{left:-scrollX,top:-scrollY};d.style.cssText=`position:absolute;pointer-events:none;border-radius:${raio}px;background:${cor};z-index:${z};box-sizing:border-box;${borda&&'border:'+borda}`;(pai||document.body).append(d);
 const k=r=>({left:r.x-o.left+(pai?pai.scrollLeft:0)+'px',top:r.y-o.top+(pai?pai.scrollTop:0)+'px',width:r.w+'px',height:r.h+'px'});
 const m={x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.max(a.x+a.w,b.x+b.w)-Math.min(a.x,b.x),h:Math.max(a.y+a.h,b.y+b.h)-Math.min(a.y,b.y)};
 const A=d.animate([{...k(a),easing:'cubic-bezier(.4,0,.6,1)'},{...k(m),offset:.4,easing:'cubic-bezier(.2,.6,.2,1)'},k(b)],{duration:360,fill:'both'});A.finished.then(()=>d.remove(),()=>d.remove());return A};
const simbolo=(svg,o={})=>{const [a,b,c]=$$('path',svg);if(!c)return;const d=o.delay||0,x=12*(o.forca||1);svg.style.overflow='visible';
 an(a,[{transform:`translateX(${-x}px)`,opacity:0},{transform:'none',opacity:1}],{m:'cena',delay:d});
 an(b,[{transform:`translateX(${x}px)`,opacity:0},{transform:'none',opacity:1}],{m:'cena',delay:d});
 an(c,[{opacity:0},{opacity:1}],{duration:300,delay:d+380,easing:'ease-out'})};
const selo=(s,delay=0)=>{an($('circle',s),[{opacity:0,transform:'scale(.6)',transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'none',transformBox:'fill-box',transformOrigin:'center'}],{m:'toque',delay});const p=$('polyline',s);if(p&&!parado()){const l=p.getTotalLength();an(p,[{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:320,delay:delay+200,easing:CHEGA})}};
const qr=(svg,volta)=>{const N=$$('path',svg);if(!N.length||parado())return;const ps=[];N.forEach(p=>{const pedacos=p.getAttribute('d').split(/(?=M)/).map(s=>s.trim()).filter(Boolean),furo=p.getAttribute('fill-rule')==='evenodd';(furo?[pedacos.join(' ')]:pedacos).forEach(d=>{const n=document.createElementNS('http://www.w3.org/2000/svg','path');n.setAttribute('d',d);if(furo)n.setAttribute('fill-rule','evenodd');n.setAttribute('fill','#000');p.before(n);ps.push(n)});p.remove()});
 return Promise.all(ps.map(n=>{const b=n.getBBox(),x=b.x+b.width/2-12.5,y=b.y+b.height/2-12.5,r=Math.hypot(x,y),g={transformBox:'fill-box',transformOrigin:'center'},fora={opacity:0,transform:'scale(.5)',...g},ok={opacity:1,transform:'none',...g};
  return an(n,volta?[ok,fora]:[fora,ok],volta?{duration:240,easing:'ease-out',delay:(17-r)*12,fill:'both'}:{m:'toque',delay:80+r*18})?.finished}))};
const confirmaBotao=async(b,cor=VERDE,voz='')=>{if(parado())return;const st=getComputedStyle(b),s=document.createElement('div');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;pointer-events:none;color:#fff;white-space:nowrap';s.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><polyline points="5 12.5 10 17.5 19.5 7"/></svg>';
 if(st.position==='static')b.style.position='relative';b.append(s);if(voz){const t=document.createElement('span');t.textContent=voz;s.append(t);if(t.offsetWidth+32>b.clientWidth-16)t.remove()}
 b.animate([{color:st.color,backgroundColor:st.backgroundColor,borderColor:st.borderColor},{color:'transparent',backgroundColor:cor,borderColor:cor}],{duration:180,easing:'ease-out',fill:'forwards'});an(s,[{opacity:0},{opacity:1}],{duration:180,delay:80,easing:'ease-out'});
 const l=30;an($('polyline',s),[{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:260,delay:140,easing:CHEGA});await espera(voz?620:420)};
const ASSINATURA='M6 62C20 20 34 6 38 16 44 34 18 78 24 80 34 82 44 40 52 40 58 40 48 66 56 66 66 66 70 40 78 42 84 44 70 66 80 66 92 66 100 12 110 12 118 14 98 66 108 68 120 70 124 40 134 42 140 44 126 66 138 66 150 66 154 40 162 42 168 44 158 66 168 66 184 66 190 24 206 14 228 4 226 40 200 44 194 46 204 66 218 62 232 58 236 42 246 44 252 46 242 64 254 64 266 64 274 14 284 12 292 12 276 64 288 66 300 68 304 42 314 44 322 48 304 66 320 66 336 66 350 52 366 40';
const caixa=(e,p)=>{const r=e.getBoundingClientRect(),o=p.getBoundingClientRect();return{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height,dentro:[r.top-o.top,o.right-r.right,o.bottom-r.bottom,r.left-o.left].map(n=>n.toFixed(1)+'px').join(' ')}};
const fim=a=>a?a.finished.catch(()=>{}):Promise.resolve();
// O botão diz o que foi feito, no próprio lugar. A cor reaparece, clara, onde a coisa ficou.
const conclui=async(b,{cor=VERDE,voz='',troca,ate})=>{await confirmaBotao(b,cor,voz);troca();b.getAnimations().forEach(a=>a.cancel());$('[aria-hidden]',b)?.remove();
 const e=ate();an(e,[{backgroundColor:cor===AZUL?'#BCD3EE':'#C5DDD2'},{backgroundColor:getComputedStyle(e).backgroundColor}],{duration:1400,delay:120,easing:'ease-out'})};
// A voz vira texto: cada barra vai até a sua palavra.
const vozEmTexto=async(barras,texto)=>{const t=texto.dataset.t||(texto.dataset.t=texto.textContent),ps=t.split(' ');texto.textContent='';texto.style.visibility='visible';
 const ws=ps.map((w,i)=>{const s=document.createElement('span');s.className='mov-palavra';s.textContent=w;texto.append(s,i<ps.length-1?' ':'');return s});
 if(parado()){texto.textContent=t;return}
 await Promise.all(ws.map((w,i)=>{const b=barras[Math.floor(i*barras.length/ws.length)],r=b.getBoundingClientRect(),q=w.getBoundingClientRect(),g=b.cloneNode();g.className='barra-solta';g.style.cssText=`left:${q.left+scrollX}px;top:${q.top+scrollY}px;width:${q.width}px;height:${q.height}px`;document.body.append(g);
  an(w,[{opacity:0},{opacity:1}],{duration:260,easing:'ease-out',delay:480+i*45});
  return fim(g.animate([{transform:`translate(${r.left-q.left}px,${r.top-q.top}px) scale(${r.width/q.width},${r.height/q.height})`,transformOrigin:'0 0',opacity:1},{transform:'none',transformOrigin:'0 0',opacity:.5,offset:.75},{transform:'none',transformOrigin:'0 0',opacity:0}],{duration:760,delay:i*45,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'})).then(()=>g.remove())}));
 texto.textContent=t};
// O fio liga a frase do rascunho ao registro de onde ela saiu.
const fio=async(palco,a,b)=>{$('.fio',palco)?.remove();const p=caixa(a,palco),q=caixa(b,palco),x1=p.x+p.w,y1=p.y+p.h/2,x2=q.x,y2=q.y+q.h/2,m=(x1+x2)/2,s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','fio');s.setAttribute('aria-hidden','true');
 s.innerHTML=`<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}" fill="none" stroke="${AZUL}" stroke-width="2.5" stroke-linecap="round"/><rect x="${x1-4}" y="${y1-4}" width="8" height="8" fill="${AZUL}"/><rect x="${x2-4}" y="${y2-4}" width="8" height="8" fill="${AZUL}"/>`;palco.append(s);
 const l=$('path',s),n=l.getTotalLength(),[u,v]=$$('rect',s),g={transformBox:'fill-box',transformOrigin:'center'};an(u,[{transform:'scale(0)',...g},{transform:'none',...g}],{m:'toque'});an(l,[{strokeDasharray:n,strokeDashoffset:n},{strokeDasharray:n,strokeDashoffset:0}],{duration:620,delay:120,easing:CORTE});an(v,[{transform:'scale(0)',...g},{transform:'none',...g}],{m:'toque',delay:640});const f=getComputedStyle(b).backgroundColor;an(b,[{backgroundColor:f},{backgroundColor:'#D6E4F4',offset:.35},{backgroundColor:f}],{duration:900,delay:660,easing:'ease-out'})};
// A assinatura se escreve na linha.
const assinatura=(e,{cor=VERDE,nome=''}={})=>{e.innerHTML=`<svg viewBox="0 0 372 90" aria-hidden="true"><path d="M0 76H372" stroke="#DBE2DE" stroke-width="1.5"/><path class="a" d="${ASSINATURA}" fill="none" stroke="${cor}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><p></p>`;$('p',e).textContent=nome;const p=$('.a',e),l=p.getTotalLength();
 an(e,[{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{m:'troca'});
 return fim(an(p,[{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:900,delay:260,easing:'cubic-bezier(.45,0,.4,1)'}))};
// Toca uma vez quando aparece e de novo quando a pessoa pede.
const toca=(quem,botao,fn)=>{let vivo=false;const roda=async()=>{if(vivo)return;vivo=true;try{await fn()}finally{vivo=false}};if(botao)botao.addEventListener('click',roda);
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();if(!parado())setTimeout(roda,500)}},{threshold:.4}).observe(quem);return roda};
return{mola,MOLAS,curva,an,fala,desenha,escorre,simbolo,selo,qr,conclui,vozEmTexto,fio,assinatura,toca,espera,caixa,fim,parado,VERDE,AZUL,$,$$}
})();
