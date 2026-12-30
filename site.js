const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const um = (s, de = document) => de.querySelector(s), todos = (s, de = document) => [...de.querySelectorAll(s)];
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Rolagem: topo, saída do título, frases e cenas ---------- */
const abertura = um('.abertura'), palco = um('.palco'), topo = um('.topo'), frases = todos('.chegada span'), cenas = todos('.cena'), blocoCenas = um('.cenas');
let avanco = 0;
function rolou() {
  const h = innerHeight, y = scrollY;
  avanco = entre(y / Math.max(1, abertura.offsetHeight - h));
  topo.classList.toggle('cheio', y > abertura.offsetHeight - h * .6);
  if (calmo) return;
  palco.style.setProperty('--saida', entre(avanco * 1.9)); palco.style.setProperty('--fim', entre((avanco - .72) / .28));
  for (const f of frases) f.style.setProperty('--luz', .14 + .86 * entre((h * .82 - f.getBoundingClientRect().top) / (h * .28)));
  const topoCenas = blocoCenas.getBoundingClientRect().top, passo = h * 1.45;
  cenas.forEach((c, i) => {
    c.style.setProperty('--entra', entre((h - (topoCenas + i * passo)) / h)); c.style.setProperty('--sai', i < cenas.length - 1 ? entre((h - (topoCenas + (i + 1) * passo)) / h) : 0);
  });
}
addEventListener('scroll', rolou, { passive: true }); addEventListener('resize', rolou); rolou();

/* ---------- Abertura: a câmera anda dentro da foto ---------- */
const VERTICE = 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0.,1.);}';
const FRAGMENTO = `precision highp float;varying vec2 uv;uniform sampler2D cor,fundo;uniform vec2 tela,lado;uniform float avanco,tempo,falha,foco;
float ale(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float nuvem(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ale(i),ale(i+vec2(1,0)),f.x),mix(ale(i+vec2(0,1)),ale(i+vec2(1,1)),f.x),f.y);}
void main(){
  float a=tela.x/tela.y;vec2 corte=a>2.?vec2(1.,2./a):vec2(a/2.,1.);
  vec2 p=clamp(vec2(foco,.5)-corte*.5,vec2(0.),1.-corte)+uv*corte;
  float quadro=floor(tempo*22.),linha=floor(uv.y*46.+ale(vec2(quadro,3.))*9.);
  float solta=step(1.-falha*.75,ale(vec2(linha,quadro)));p.x+=solta*(ale(vec2(quadro,linha))-.5)*.32*falha;
  vec2 v=vec2(.5,.568),s=p;float d=0.;
  for(int i=0;i<7;i++){d=texture2D(fundo,s).r;s=v+(p-v)*(1.-avanco*d)-lado*d;}
  float cisao=falha*.0035+solta*falha*.004;
  vec3 c=vec3(texture2D(cor,s+vec2(cisao,0.)).r,texture2D(cor,s).g,texture2D(cor,s-vec2(cisao,0.)).b);
  float nevoa=nuvem(s*vec2(5.,9.)+vec2(tempo*.05,0.))*.6+nuvem(s*vec2(11.,20.)-vec2(tempo*.08,tempo*.01))*.4;
  float longe=smoothstep(.3,.0,d)*smoothstep(.30,.56,s.y)*smoothstep(.74,.56,s.y);
  c=mix(c,vec3(.56,.53,.47),longe*nevoa*.5);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.05,1.,.93),min(1.,falha*1.6));
  c=mix(c,vec3(.85,.26,.16),step(.985,ale(vec2(linha,quadro+7.)))*step(ale(vec2(linha,1.)),uv.x)*step(uv.x,ale(vec2(linha,1.))+.12)*step(.02,falha));
  c*=1.-falha*.35*step(.5,fract(uv.y*tela.y/6.));
  c+=(ale(uv*tela+fract(tempo)*91.)-.5)*.028;
  gl_FragColor=vec4(c,1.);}`;

async function camera() {
  const tela = um('.camera'), gl = tela.getContext('webgl', { alpha: false, antialias: false }); if (!gl || !window.CENA) return;
  const abre = async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; }, [cor, fundo] = await Promise.all([abre(CENA.cor), abre(CENA.fundo)]);
  const prog = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, FRAGMENTO]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); gl.attachShader(prog, s); }
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return console.warn('abertura sem câmera:', gl.getProgramInfoLog(prog));
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(prog, n);
  [cor, fundo].forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]); });
  gl.uniform1i(u('cor'), 0); gl.uniform1i(u('fundo'), 1);
  const lugar = Object.fromEntries(['tela', 'lado', 'avanco', 'tempo', 'falha', 'foco'].map((n) => [n, u(n)]));
  const mira = { x: 0, y: 0 }, olho = { x: 0, y: 0 }; let anda = 0, comeco = 0, visivel = true;
  const mede = () => { const dpr = Math.min(devicePixelRatio, 1.75); tela.width = palco.clientWidth * dpr; tela.height = palco.clientHeight * dpr; gl.viewport(0, 0, tela.width, tela.height); };
  mede(); new ResizeObserver(mede).observe(palco); new IntersectionObserver(([e]) => { if (e.isIntersecting && !visivel) { visivel = true; requestAnimationFrame(pinta); } else visivel = e.isIntersecting; }).observe(palco);
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { mira.x = e.clientX / innerWidth - .5; mira.y = e.clientY / innerHeight - .5; } }, { passive: true });
  function pinta(agora) {
    if (!visivel) return;
    comeco ||= agora; const t = (agora - comeco) / 1000;
    olho.x += (mira.x - olho.x) * .045; olho.y += (mira.y - olho.y) * .045; anda += (avanco - anda) * .12;
    gl.uniform2f(lugar.tela, tela.width, tela.height); gl.uniform1f(lugar.foco, innerWidth < innerHeight ? .56 : .5); gl.uniform1f(lugar.tempo, t);
    gl.uniform2f(lugar.lado, olho.x * .03 + Math.sin(t * .23) * .006, olho.y * .012 + Math.sin(t * .31) * .002);
    gl.uniform1f(lugar.avanco, .07 + Math.sin(t * .17) * .03 + anda * .26); gl.uniform1f(lugar.falha, entre(1 - t / 1.1) ** 1.5);
    gl.drawArrays(gl.TRIANGLES, 0, 3); tela.classList.add('pronta'); requestAnimationFrame(pinta);
  }
  requestAnimationFrame(pinta); return true;
}

/* Folhas secas que cruzam a rua */
function folhas() {
  const tela = um('.folhas'), c = tela.getContext('2d'), cores = ['#8a4a22', '#a3632a', '#6f3a1c', '#b07c35']; let l, a, dpr, visivel = true;
  const mede = () => { dpr = Math.min(devicePixelRatio, 1.5); l = palco.clientWidth; a = palco.clientHeight; tela.width = l * dpr; tela.height = a * dpr; }; mede(); new ResizeObserver(mede).observe(palco);
  const nova = (solta) => { const perto = Math.random() ** 2.2; return { x: Math.random() * l * 1.3 - l * .1, y: solta ? -30 : Math.random() * a, perto, t: 2.5 + perto * 11, vx: -(12 + perto * 60), vy: 14 + perto * 48, g: Math.random() * 6, vg: .6 + Math.random() * 1.6, r: Math.random() * 6, vr: Math.random() - .5, cor: cores[Math.random() * 4 | 0] }; };
  const soltas = Array.from({ length: l < 700 ? 14 : 30 }, () => nova(false)); let antes = 0;
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !visivel) { visivel = true; antes = 0; requestAnimationFrame(pinta); } else visivel = e.isIntersecting; }).observe(palco);
  function pinta(agora) {
    if (!visivel) return; const d = Math.min(.05, (agora - (antes || agora)) / 1000); antes = agora; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, l, a);
    soltas.forEach((f, i) => {
      f.g += f.vg * d; f.r += f.vr * d; f.x += (f.vx + Math.sin(f.g) * 34) * d; f.y += (f.vy + Math.cos(f.g * 1.3) * 16) * d; if (f.y > a + 30 || f.x < -40) soltas[i] = nova(true);
      c.save(); c.translate(f.x, f.y); c.rotate(f.r); c.scale(1, .25 + .75 * Math.abs(Math.sin(f.g))); c.globalAlpha = .35 + f.perto * .5; c.fillStyle = f.cor; c.filter = f.perto > .55 && l > 700 ? `blur(${(f.perto * 2.4).toFixed(1)}px)` : 'none';
      c.beginPath(); c.moveTo(-f.t, 0); c.quadraticCurveTo(-f.t * .2, -f.t * .75, f.t, 0); c.quadraticCurveTo(-f.t * .2, f.t * .75, -f.t, 0); c.fill(); c.restore();
    });
    requestAnimationFrame(pinta);
  }
  requestAnimationFrame(pinta);
}
const parada = () => { if (window.CENA) um('.foto').src = CENA.cor; }; // sem movimento ou sem placa de vídeo: a mesma foto, em tamanho cheio
if (calmo) parada(); else { camera().then((foi) => foi || parada(), parada); folhas(); }

/* ---------- Mochila: nomes, tamanhos e textos do jogo ---------- */
const ITENS = {
  metalaxe: ['Machado de metal', 1, 3, 'Lâmina forjada e cabo firme. Corta madeira em menos golpes.'], metalpickaxe: ['Picareta de metal', 2, 3, 'Cabeça de aço inteira. Quebra pedra e sucata em menos golpes.'],
  carbattery: ['Bateria de carro', 2, 2, 'Pesada e com os polos oxidados. O chumbo ainda vale alguma coisa.'], wood: ['Madeira', 1, 2, 'Lenha e galhos cortados. Servirá para fogo, reparos e construção.'],
  stone: ['Pedra', 1, 1, 'Pedaço de rocha do tamanho da mão. Pesada, dura e fácil de achar.'], metalscrap: ['Sucata metálica', 1, 1, 'Chapas e peças retorcidas. Ainda dá para aproveitar.'],
  cloth: ['Tecido', 1, 1, 'Retalho de algodão grosso, usado para curativos e improvisos.'], cannedfood: ['Comida enlatada', 1, 1, 'Conserva sem data legível. A lata está amassada, mas fechada.'],
  waterbottle: ['Garrafa de água', 1, 2, 'Garrafa de plástico com água limpa.'], bandage: ['Curativo', 1, 1, 'Rolo de gaze ainda na embalagem.'], battery: ['Pilha', 1, 1, 'Pilha comum. Talvez ainda tenha carga.'],
  backpack: ['Mochila', 3, 3, 'Lona grossa e alças remendadas. Leva muito mais do que os bolsos.'], axe: ['Machado improvisado', 1, 3, 'Lâmina de sucata amarrada com corda em um galho torto. Corta madeira.'],
};
const COLUNAS = 6, LINHAS = 7, grade = um('.grade'), exposto = um('.exposto');
const nela = [['metalaxe', 0, 0], ['metalpickaxe', 1, 0], ['carbattery', 3, 0], ['wood', 5, 0, 50], ['wood', 3, 2, 14], ['stone', 4, 2, 37], ['metalscrap', 5, 2, 18], ['cloth', 0, 3, 9], ['cannedfood', 1, 3, 4], ['waterbottle', 2, 3], ['bandage', 4, 3, 3], ['battery', 5, 3, 7], ['backpack', 3, 4], ['axe', 0, 4]]
  .map(([id, x, y, n]) => { const [nome, w, h, fala] = ITENS[id]; return { id, x, y, w, h, n, nome, fala }; });
const cabe = (o, x, y) => x >= 0 && y >= 0 && x + o.w <= COLUNAS && y + o.h <= LINHAS && nela.every((p) => p === o || x + o.w <= p.x || p.x + p.w <= x || y + o.h <= p.y || p.y + p.h <= y);
const vaga = Object.assign(document.createElement('div'), { className: 'vaga', hidden: true }); grade.append(vaga);
const poe = (e, o, x = o.x, y = o.y) => { for (const [k, v] of Object.entries({ x, y, w: o.w, h: o.h })) e.style.setProperty('--' + k, v); };
function mostra(o) {
  for (const p of nela) p.botao.setAttribute('aria-pressed', p === o);
  const im = um('img', exposto); if (!im.src.endsWith(`/${o.id}-g.webp`)) im.src = `img/itens/${o.id}-g.webp`; um('h3', exposto).textContent = t(o.nome); um('.fala', exposto).textContent = t(o.fala);
}
const rotulo = (o) => o.botao.setAttribute('aria-label', o.n ? `${t(o.nome)}, ${o.n}` : t(o.nome));
for (const o of nela) {
  const b = o.botao = document.createElement('button'); b.type = 'button'; b.className = 'item'; rotulo(o); poe(b, o);
  const im = new Image(o.w * 180, o.h * 180); im.loading = 'lazy'; im.alt = ''; im.src = `img/itens/${o.id}.webp`; b.append(im); if (o.n) b.append(Object.assign(document.createElement('span'), { textContent: o.n }));
  b.addEventListener('click', () => mostra(o));
  b.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button) return; e.preventDefault(); b.focus({ preventScroll: true }); mostra(o); b.setPointerCapture(e.pointerId);
    const cela = grade.clientWidth / COLUNAS, x0 = e.clientX, y0 = e.clientY; let alvo = null;
    const move = (m) => {
      const dx = m.clientX - x0, dy = m.clientY - y0; if (!alvo && Math.hypot(dx, dy) < 5) return; b.classList.add('levado'); b.style.setProperty('--dx', dx + 'px'); b.style.setProperty('--dy', dy + 'px');
      const x = Math.round(o.x + dx / cela), y = Math.round(o.y + dy / cela); alvo = { x, y, livre: cabe(o, x, y) }; vaga.hidden = x < 0 || y < 0 || x + o.w > COLUNAS || y + o.h > LINHAS; vaga.classList.toggle('cheia', !alvo.livre); poe(vaga, o, x, y);
    };
    const solta = () => { b.removeEventListener('pointermove', move); b.classList.remove('levado'); vaga.hidden = true; if (alvo?.livre) { o.x = alvo.x; o.y = alvo.y; poe(b, o); } };
    b.addEventListener('pointermove', move); b.addEventListener('lostpointercapture', solta, { once: true });
  });
  grade.append(b);
}
mostra(nela.find((o) => o.id === 'cannedfood'));
document.addEventListener('idioma', () => { nela.forEach(rotulo); mostra(nela.find((o) => o.botao.getAttribute('aria-pressed') === 'true')); rolou(); });

/* ---------- Imagens em tela cheia ---------- */
const luz = um('.luz'), fotos = todos('.mosaico button'); let atual = 0;
function abre(i) { atual = (i + fotos.length) % fotos.length; const f = fotos[atual], alt = um('img', f).alt, im = um('img', luz); im.src = f.dataset.grande; im.alt = alt; um('p', luz).textContent = alt; if (!luz.open) luz.showModal(); }
fotos.forEach((f, i) => f.addEventListener('click', () => abre(i)));
um('.volta').addEventListener('click', () => abre(atual - 1)); um('.segue').addEventListener('click', () => abre(atual + 1)); um('.fecha').addEventListener('click', () => luz.close());
luz.addEventListener('click', (e) => { if (e.target === luz || e.target.matches('.luz > img')) luz.close(); });
luz.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') abre(atual - 1); if (e.key === 'ArrowRight') abre(atual + 1); });
