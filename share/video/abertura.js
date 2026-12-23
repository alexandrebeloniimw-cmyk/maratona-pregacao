// Vídeo de abertura: abre em janela ao tocar em [data-abertura]. Nada do vídeo é baixado antes do toque.
// Tela em pé usa o vídeo vertical; tela deitada ou computador usa o horizontal.
(() => {
  const css = document.createElement('style');
  css.textContent = `
.ab-capa{position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;border-radius:18px;overflow:hidden;cursor:pointer;background:#070D18 url(share/video/chamada-capa.jpg) center/cover;box-shadow:0 0 0 1px rgba(224,160,48,.45),0 18px 44px rgba(0,0,0,.35);transition:transform .2s,box-shadow .2s}
.ab-capa:hover{transform:translateY(-2px);box-shadow:0 0 0 2px #F3CB72,0 22px 50px rgba(0,0,0,.4)}
.ab-capa span{position:absolute;left:73%;bottom:12%;transform:translateX(-50%);display:flex;align-items:center;gap:9px;white-space:nowrap;background:linear-gradient(180deg,#F3CB72,#E0A030);color:#1A1405;font:800 15px/1 Archivo,Arial,sans-serif;padding:12px 18px 12px 15px;border-radius:999px;box-shadow:0 6px 22px rgba(0,0,0,.45)}
.ab-capa svg{width:15px;height:15px;fill:currentColor}
.ab-capa:focus-visible,.ab-x:focus-visible{outline:3px solid #F3CB72;outline-offset:3px}
.ab-jan{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:rgba(4,8,16,.94)}
.ab-jan[open]{display:grid;place-items:center}
.ab-jan::backdrop{background:transparent}
.ab-jan video{display:block;max-width:min(1180px,96vw);max-height:calc(100vh - 116px);max-height:calc(100dvh - 116px);width:auto;height:auto;border-radius:14px;background:#000 url(share/video/chamada-capa.jpg) center/contain no-repeat}
.ab-jan video.h{width:min(1180px,96vw,calc((100vh - 116px)*16/9));aspect-ratio:16/9}
.ab-jan video.v{width:min(96vw,calc((100vh - 116px)*9/16));width:min(96vw,calc((100dvh - 116px)*9/16));aspect-ratio:9/16}
.ab-x{position:absolute;top:10px;right:12px;min-height:44px;border:0;border-radius:999px;padding:0 18px;background:rgba(255,255,255,.14);color:#fff;font:700 15px Archivo,Arial,sans-serif;cursor:pointer}
.ab-erro{position:absolute;left:16px;right:16px;bottom:14px;margin:0;text-align:center;color:#fff;font:15px/1.4 Arial,sans-serif}
@media (max-width:820px){.ab-capa span{font-size:14px;padding:11px 16px 11px 13px;bottom:11%}}
@media (prefers-reduced-motion:reduce){.ab-capa{transition:none}}`;
  document.head.append(css);

  let jan;
  function abrir() {
    if (jan) return;
    const emPe = innerHeight > innerWidth, voltar = document.activeElement;
    jan = document.createElement('dialog');
    jan.className = 'ab-jan';
    jan.setAttribute('aria-label', 'Vídeo de abertura da Maratona');
    jan.innerHTML = '<video class="' + (emPe ? 'v' : 'h') + '" controls playsinline preload="auto" src="share/video/chamada-' + (emPe ? 'vertical' : 'horizontal') + '.mp4"></video><button type="button" class="ab-x">✕ Fechar</button><p class="ab-erro" role="alert"></p>';
    document.body.append(jan);
    const v = jan.querySelector('video'), rolagem = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const fechar = () => { if (!jan) return; v.pause(); v.removeAttribute('src'); v.load(); jan.remove(); jan = null; document.documentElement.style.overflow = rolagem; if (voltar && voltar.isConnected) voltar.focus({ preventScroll: true }); };
    v.onerror = () => { if (jan) jan.querySelector('.ab-erro').textContent = 'O vídeo não carregou. Confira a internet, feche e toque de novo.'; };
    v.onended = fechar;
    jan.querySelector('.ab-x').onclick = fechar;
    jan.addEventListener('click', e => { if (e.target === jan) fechar(); });
    jan.addEventListener('cancel', e => { e.preventDefault(); fechar(); });
    jan.showModal();
    v.play().catch(() => {}); // se o aparelho barrar, o botão de tocar do próprio vídeo aparece
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-abertura]')) abrir(); });
})();
