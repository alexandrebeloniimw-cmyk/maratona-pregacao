// Cards de Ano Novo da Sala do aluno: desenha o nome de quem entrou sobre o card, no próprio aparelho.
// Nenhum nome fica neste arquivo nem no site; o nome vem da Sala, depois da entrada com o e-mail.
(function(){
const BASE='share/ano-novo/',W=1080,H=1920,ALT=72;
const MODELOS=[
 {id:'metalico',nome:'Metálico',y:190,sombra:'rgba(6,8,16,.85)',metal:[[0,'#FFE2BA'],[.42,'#E2A468'],[.56,'#C47A42'],[1,'#F0BC86']]},
 {id:'pedra',nome:'Mármore e dourado',y:160,sombra:'',metal:[[0,'#9E6C28'],[.45,'#805018'],[.58,'#6A3E10'],[1,'#926022']]}];
const css=document.createElement('style');
css.textContent='.an-g{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:560px}.an-g figure{margin:0;min-width:0}.an-g img{display:block;width:100%;aspect-ratio:9/16;border-radius:14px;background:var(--linha);box-shadow:var(--sh)}.an-g figcaption{font-size:13.5px;color:var(--cinza);margin:8px 0 6px;text-align:center}.an-b{display:grid;gap:7px}.an-b .btn{width:100%;font-size:14.5px;padding:11px 8px}.an-e{margin:12px 0 0;font-size:13.5px;color:var(--cinza)}';
document.head.append(css);
let fonte;const pronta={};
const carregaFonte=()=>fonte||(fonte=new FontFace('Poppins Card','url('+BASE+'poppins-600.woff2)',{weight:'600'}).load().then(f=>{document.fonts.add(f)}).catch(e=>{fonte=null;throw e}));
const carregaImg=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
const larg=(c,t,sp)=>[...t].reduce((s,x)=>s+c.measureText(x).width+sp,-sp);
function linhas(c,nome,tam){c.font='600 '+tam+'px "Poppins Card"';const out=[];let l='';for(const p of nome.split(/\s+/)){const n=(l+' '+p).trim();if(l&&larg(c,n,4)>880){out.push(l);l=p}else l=n}out.push(l);return out}
async function desenha(m,nome){
 const [img]=await Promise.all([carregaImg(BASE+m.id+'.jpg'),carregaFonte()]);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.drawImage(img,0,0,W,H);
 nome=nome.trim().toLocaleUpperCase('pt-BR');
 let t=58,L=linhas(c,nome,t);while((L.length>2||L.some(l=>larg(c,l,4)>900))&&t>30){t-=2;L=linhas(c,nome,t)}
 // última linha sempre no mesmo lugar; a de cima sobe
 L.forEach((l,i)=>{const base=m.y+61-ALT*(L.length-1-i),cap=t*.7,g=c.createLinearGradient(0,base-cap,0,base);m.metal.forEach(p=>g.addColorStop(p[0],p[1]));
  for(const s of m.sombra?[1,0]:[0]){let x=(W-larg(c,l,4))/2;c.shadowColor=s?m.sombra:'transparent';c.shadowBlur=s?22:0;c.fillStyle=s?m.sombra:g;for(const ch of l){c.fillText(ch,x,base);x+=c.measureText(ch).width+4}}});
 const blob=await new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(),'image/jpeg',.92));
 return {url:URL.createObjectURL(blob),arq:new File([blob],'Feliz-2027-'+m.id+'.jpg',{type:'image/jpeg'})};
}
const faz=(m,nome)=>{const k=m.id+'|'+nome;return pronta[k]||(pronta[k]=desenha(m,nome).catch(e=>{delete pronta[k];throw e}))};
const podeEnviar=a=>{try{return !!(navigator.canShare&&navigator.canShare({files:[a]})&&matchMedia('(pointer:coarse)').matches)}catch(x){return false}};
window.anoNovo={
 html:'<div class="card" id="ano-novo"><span class="eyebrow">Presente para você</span><h2>Seus cards de Feliz 2027</h2><p class="sub">São dois modelos, já com o seu nome. Escolha um e compartilhe no Status do WhatsApp ou nos Stories do Instagram.</p><div class="an-g">'+MODELOS.map(m=>'<figure data-an="'+m.id+'"><img alt=""><figcaption>'+m.nome+'</figcaption><div class="an-b"></div></figure>').join('')+'</div><p class="an-e" role="status"></p></div>',
 monta(nome){
  const q=document.getElementById('ano-novo');if(!q)return;const st=q.querySelector('.an-e');
  MODELOS.forEach(async m=>{const f=q.querySelector('[data-an="'+m.id+'"]'),b=f.querySelector('.an-b');
   try{const r=await faz(m,nome),i=f.querySelector('img');i.src=r.url;i.alt='Card '+m.nome+': '+nome+' e sua família desejam a você um Feliz 2027. O ano aceitável do Senhor, Lucas 4.19';
    if(podeEnviar(r.arq)){const s=document.createElement('button');s.type='button';s.className='btn';s.textContent='Compartilhar';s.onclick=()=>navigator.share({files:[r.arq]}).catch(e=>{if(e.name!=='AbortError')st.textContent='Não foi possível abrir o compartilhamento. Toque em Baixar.'});b.append(s)}
    const a=document.createElement('a');a.className='btn'+(b.childElementCount?' leve':'');a.href=r.url;a.download=r.arq.name;a.textContent='Baixar';b.append(a);
    st.textContent='Se o botão não funcionar, toque e segure na imagem para salvar.';
   }catch(e){f.querySelector('figcaption').textContent='Não foi possível abrir este card. Confira a internet e recarregue a página.'}});
 }};
})();
