// O aparelho: abre uma tela no tamanho real e, quando pedem, toca sozinho uma sequência. Usado pelo visualizador, pela jornada e pela galeria de movimento.
globalThis.Palco=(caixa,{muda=()=>{},recado=()=>{}}={})=>{
const q=document.createElement('iframe'),m=document.createElement('div');q.title='Tela do protótipo';m.className='aparelho';m.append(q);caixa.append(m);
let atual='',vez=0,vai=false,chegou=()=>{};
const cel=()=>atual.startsWith('paciente-');
const medir=()=>{const c=cel(),L=caixa.clientWidth,A=caixa.clientHeight,b=c&&L>=480?10:0;m.classList.toggle('e-celular',b>0);
 const w=c?b?390:Math.min(480,L):Math.min(1536,Math.max(1280,L)),h=c?b?844:A:Math.max(720,A*Math.max(1,w/L)),z=Math.min(1,(L-2*b)/w,(A-2*b)/h);
 q.style.width=w+'px';q.style.height=h+'px';q.style.transform=`scale(${z})`;m.style.width=w*z+2*b+'px';m.style.height=h*z+2*b+'px'};
const abrir=(t,limpa)=>{const outra=t!==atual;atual=t;medir();if(outra)muda(t);const u=t+'.html'+(limpa?'#limpa':'');if(outra)q.src=u;else{q.src='about:blank';setTimeout(()=>q.src=u,30)}};
const espera=ms=>new Promise(f=>setTimeout(f,ms));
const carga=ms=>new Promise(f=>{const r=setTimeout(()=>f(false),ms);chegou=()=>{clearTimeout(r);chegou=()=>{};f(true)}});
// Passo: '@tela' abre, 'Texto' toca, número espera em ms.
const tocar=async(passos,{passo=()=>{}}={})=>{const v=++vez;let n=0;for(const p of passos){if(v!==vez)return false;
  if(typeof p==='number'){await espera(p);continue}
  if(p[0]==='@'){const c=carga(6000);const [t,l]=p.slice(1).split('#');abrir(t,l==='limpa');await c;await espera(1500);continue}
  passo(++n,p);vai=false;const c=carga(9000);q.contentWindow.postMessage({toca:p},'*');for(let k=0;k<14&&!vai;k++)await espera(100);if(vai){await c;await espera(1500)}else chegou()}
 return v===vez};
addEventListener('message',e=>{if(e.source!==q.contentWindow)return;const d=e.data||{};if(d.ir)return abrir(d.ir);if(d.saindo)return vai=true;if(d.semAlvo)return console.warn('sem alvo',d.semAlvo,d.tela);if(d.tela){if(d.tela===atual)chegou()}});
new ResizeObserver(medir).observe(caixa);
return{abrir,tocar,parar(){vez++},get atual(){return atual}}};
