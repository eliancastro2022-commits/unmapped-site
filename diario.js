/* Datas no idioma escolhido */
function datas() {
  const f = new Intl.DateTimeFormat(document.documentElement.lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  for (const e of document.querySelectorAll('time[data-de]')) e.textContent = f.formatRange(new Date(e.dataset.de), new Date(e.dateTime));
}
document.addEventListener('idioma', datas); datas();

/* Antes e depois */
for (const corte of document.querySelectorAll('.corte')) {
  const barra = corte.querySelector('input'), poe = () => corte.style.setProperty('--p', barra.value);
  barra.addEventListener('input', poe); poe();
  barra.addEventListener('keydown', (e) => {
    const passo = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4 }[e.key]; if (!passo) return;
    e.preventDefault(); barra.value = +barra.value + passo; poe();
  });
}

/* Vídeos: tocam quando aparecem na tela. Se a pessoa pausou, ficam pausados; com movimento reduzido ou economia de dados, só no botão. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const fora = new WeakSet(), olho = new IntersectionObserver((vistos) => {
    for (const { target: v, isIntersecting } of vistos) {
      if (isIntersecting && !fora.has(v)) v.play().catch(() => {});
      else if (!isIntersecting && !v.paused) { v.dataset.saiu = 1; v.pause(); }
    }
  }, { threshold: .5 });
  for (const v of document.querySelectorAll('video')) {
    v.addEventListener('pause', () => { if (v.dataset.saiu) delete v.dataset.saiu; else fora.add(v); });
    v.addEventListener('play', () => fora.delete(v));
    olho.observe(v);
  }
}
