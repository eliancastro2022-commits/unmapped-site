/* Idiomas do site. O português fica na própria página; aqui está o mesmo texto em inglês e em espanhol.
   Mudou uma frase em português na página? Mude também a primeira coluna aqui, senão ela aparece em português nos outros idiomas.
   Para ter mais um idioma: uma linha em LINGUAS, a bandeira em img/bandeiras e mais uma coluna em TEXTOS. */
const LINGUAS = [
  { codigo: 'pt-BR', sigla: 'BRA', nome: 'Português', bandeira: 'br' },
  { codigo: 'en', sigla: 'ENG', nome: 'English', bandeira: 'gb' },
  { codigo: 'es', sigla: 'ESP', nome: 'Español', bandeira: 'es' },
];
const TEXTOS = [
  // Navegador e topo
  ['UNMAPPED: sobrevivência em primeira pessoa', 'UNMAPPED: first-person survival', 'UNMAPPED: supervivencia en primera persona'],
  ['Jogo de sobrevivência em primeira pessoa e mundo aberto. Reviste prédios abandonados, tire da mata o que falta e leve a própria luz.', 'A first-person, open-world survival game. Search abandoned buildings, take what you lack from the woods and carry your own light.', 'Juego de supervivencia en primera persona y mundo abierto. Registra edificios abandonados, saca del bosque lo que te falta y lleva tu propia luz.'],
  ['UNMAPPED, voltar ao início', 'UNMAPPED, back to top', 'UNMAPPED, volver al inicio'],
  ['Seções', 'Sections', 'Secciones'],
  ['Idioma', 'Language', 'Idioma'],
  ['O jogo', 'The game', 'El juego'],
  ['Mochila', 'Backpack', 'Mochila'],
  ['Imagens', 'Images', 'Imágenes'],
  ['Perguntas', 'Questions', 'Preguntas'],
  ['Discord em breve', 'Discord coming soon', 'Discord muy pronto'],
  ['Entrar no Discord', 'Join the Discord', 'Entrar al Discord'],
  // Abertura
  ['O mapa termina aqui.', 'The map ends here.', 'El mapa termina aquí.'],
  ['Conhecer o jogo', 'See the game', 'Conocer el juego'],
  ['Você chega sem nada.', 'You arrive with nothing.', 'Llegas sin nada.'],
  ['O que sobrou está nos prédios.', 'What’s left is in the buildings.', 'Lo que quedó, en los edificios.'],
  ['O que falta está na mata.', 'What’s missing is in the woods.', 'Lo que falta, en el bosque.'],
  // Cenas
  ['O que você faz no jogo', 'What you do in the game', 'Qué haces en el juego'],
  ['Entre', 'Go in', 'Entra'],
  ['O prédio está aberto. Suba os andares, abra as portas e reviste o que ficou: guarda-roupas, geladeiras, gavetas, porta-malas.', 'The building is open. Climb the floors, open the doors and search what was left behind: wardrobes, fridges, drawers, car trunks.', 'El edificio está abierto. Sube los pisos, abre las puertas y registra lo que quedó: armarios, neveras, cajones, maleteros.'],
  ['Derrube', 'Cut down', 'Derriba'],
  ['As árvores caem inteiras e as rochas quebram em pedaços. O primeiro machado é uma chapa enferrujada amarrada num galho.', 'Trees come down whole and rocks break into pieces. Your first axe is a rusty plate tied to a branch.', 'Los árboles caen enteros y las rocas se rompen en pedazos. La primera hacha es una chapa oxidada atada a una rama.'],
  ['Acenda', 'Light up', 'Enciende'],
  ['De noite, só existe o que a sua tocha alcança.', 'At night, only what your torch reaches exists.', 'De noche, solo existe lo que alcanza tu antorcha.'],
  // Mochila
  ['Escolha o que levar', 'Choose what to carry', 'Elige qué llevar'],
  ['Cada coisa ocupa o espaço que tem.', 'Everything takes up the space it really has.', 'Cada cosa ocupa el espacio que tiene.'],
  ['Arraste para arrumar, como no jogo.', 'Drag to rearrange, just like in the game.', 'Arrastra para ordenar, como en el juego.'],
  ['Toque num item para ver de perto.', 'Tap an item to see it up close.', 'Toca un objeto para verlo de cerca.'],
  ['Itens na mochila', 'Items in the backpack', 'Objetos en la mochila'],
  ['Machado de metal', 'Metal axe', 'Hacha de metal'],
  ['Lâmina forjada e cabo firme. Corta madeira em menos golpes.', 'Forged blade, solid handle. Cuts wood in fewer swings.', 'Hoja forjada y mango firme. Corta madera con menos golpes.'],
  ['Picareta de metal', 'Metal pickaxe', 'Pico de metal'],
  ['Cabeça de aço inteira. Quebra pedra e sucata em menos golpes.', 'Solid steel head. Breaks stone and scrap in fewer swings.', 'Cabeza de acero de una pieza. Rompe piedra y chatarra con menos golpes.'],
  ['Bateria de carro', 'Car battery', 'Batería de coche'],
  ['Pesada e com os polos oxidados. O chumbo ainda vale alguma coisa.', 'Heavy, with corroded terminals. The lead is still worth something.', 'Pesada y con los bornes oxidados. El plomo todavía vale algo.'],
  ['Madeira', 'Wood', 'Madera'],
  ['Lenha e galhos cortados. Servirá para fogo, reparos e construção.', 'Firewood and cut branches. Will be useful for fires, repairs and building.', 'Leña y ramas cortadas. Servirá para fuego, reparaciones y construcción.'],
  ['Pedra', 'Stone', 'Piedra'],
  ['Pedaço de rocha do tamanho da mão. Pesada, dura e fácil de achar.', 'A hand-sized chunk of rock. Heavy, hard and easy to find.', 'Trozo de roca del tamaño de la mano. Pesada, dura y fácil de encontrar.'],
  ['Sucata metálica', 'Scrap metal', 'Chatarra metálica'],
  ['Chapas e peças retorcidas. Ainda dá para aproveitar.', 'Twisted sheets and parts. Still good for something.', 'Chapas y piezas retorcidas. Todavía se pueden aprovechar.'],
  ['Tecido', 'Cloth', 'Tela'],
  ['Retalho de algodão grosso, usado para curativos e improvisos.', 'A scrap of thick cotton, used for bandages and quick fixes.', 'Retazo de algodón grueso, usado para vendajes y apaños.'],
  ['Comida enlatada', 'Canned food', 'Comida enlatada'],
  ['Conserva sem data legível. A lata está amassada, mas fechada.', 'No readable date. The can is dented, but still sealed.', 'Conserva sin fecha legible. La lata está abollada, pero cerrada.'],
  ['Garrafa de água', 'Water bottle', 'Botella de agua'],
  ['Garrafa de plástico com água limpa.', 'A plastic bottle of clean water.', 'Botella de plástico con agua limpia.'],
  ['Curativo', 'Bandage', 'Vendaje'],
  ['Rolo de gaze ainda na embalagem.', 'A roll of gauze, still in its wrapper.', 'Rollo de gasa todavía en su envoltorio.'],
  ['Pilha', 'Battery', 'Pila'],
  ['Pilha comum. Talvez ainda tenha carga.', 'An ordinary battery. It may still hold some charge.', 'Pila común. Quizá todavía tenga carga.'],
  ['Lona grossa e alças remendadas. Leva muito mais do que os bolsos.', 'Heavy canvas and patched straps. Holds far more than your pockets.', 'Lona gruesa y correas remendadas. Lleva mucho más que los bolsillos.'],
  ['Machado improvisado', 'Makeshift axe', 'Hacha improvisada'],
  ['Lâmina de sucata amarrada com corda em um galho torto. Corta madeira.', 'A scrap blade tied with rope to a crooked branch. Cuts wood.', 'Hoja de chatarra atada con cuerda a una rama torcida. Corta madera.'],
  // Imagens
  ['Capturado no jogo', 'Captured in game', 'Capturado en el juego'],
  ['Rua abandonada: um carro queimado no asfalto rachado, um prédio de concreto e a mata em volta.', 'Abandoned street: a burnt-out car on cracked asphalt, a concrete building and the woods all around.', 'Calle abandonada: un coche quemado sobre el asfalto agrietado, un edificio de hormigón y el bosque alrededor.'],
  ['Entrada de um prédio de concreto abandonado, com o corredor escuro atrás da porta.', 'Entrance of an abandoned concrete building, with a dark hallway behind the door.', 'Entrada de un edificio de hormigón abandonado, con el pasillo oscuro detrás de la puerta.'],
  ['Mata de pinheiros altos com capim seco e uma rocha no primeiro plano.', 'Tall pine woods with dry grass and a rock in the foreground.', 'Bosque de pinos altos con hierba seca y una roca en primer plano.'],
  ['Corredor de um prédio iluminado pela tocha acesa na mão do jogador.', 'A building hallway lit by the burning torch in the player’s hand.', 'Pasillo de un edificio iluminado por la antorcha encendida en la mano del jugador.'],
  ['Van enferrujada parada em frente ao prédio', 'Rusty van parked in front of the building', 'Furgoneta oxidada parada frente al edificio'],
  ['Casa abandonada no meio do capim alto', 'Abandoned house in the tall grass', 'Casa abandonada en medio de la hierba alta'],
  ['Quarto com a cama ainda feita e o papel de parede rasgado', 'Bedroom with the bed still made and torn wallpaper', 'Dormitorio con la cama todavía hecha y el papel pintado roto'],
  ['Escada do prédio, com a tinta verde descascando', 'Building stairway with peeling green paint', 'Escalera del edificio, con la pintura verde descascarada'],
  ['Machado de metal na mão, no meio da rua', 'Metal axe in hand, in the middle of the street', 'Hacha de metal en la mano, en medio de la calle'],
  ['Sala revirada, com a porta do quarto aberta', 'Ransacked living room, with the bedroom door open', 'Sala revuelta, con la puerta del dormitorio abierta'],
  ['Esquina do prédio com o muro caído e a mata atrás', 'Corner of the building, with the fallen wall and the woods behind', 'Esquina del edificio con el muro caído y el bosque detrás'],
  ['Imagem ampliada', 'Enlarged image', 'Imagen ampliada'],
  ['Imagem anterior', 'Previous image', 'Imagen anterior'],
  ['Próxima imagem', 'Next image', 'Imagen siguiente'],
  ['Fechar', 'Close', 'Cerrar'],
  // Perguntas
  ['Quando o jogo sai?', 'When does the game come out?', '¿Cuándo sale el juego?'],
  ['Ainda não há data. O UNMAPPED está em desenvolvimento, e as novidades saem primeiro no Discord.', 'There is no date yet. UNMAPPED is in development, and news comes out first on Discord.', 'Todavía no hay fecha. UNMAPPED está en desarrollo y las novedades salen primero en Discord.'],
  ['Já dá para jogar?', 'Can I play it now?', '¿Ya se puede jugar?'],
  ['Ainda não existe uma versão aberta ao público. Quando existir, o aviso sai no Discord.', 'There is no public version yet. When there is one, it will be announced on Discord.', 'Todavía no hay una versión abierta al público. Cuando la haya, se avisará en Discord.'],
  ['Dá para jogar com outras pessoas?', 'Can I play with other people?', '¿Se puede jugar con otras personas?'],
  ['Sim. O jogo é feito para se jogar sozinho ou com outras pessoas num servidor.', 'Yes. The game is made to be played alone or with other people on a server.', 'Sí. El juego está hecho para jugar a solas o con otras personas en un servidor.'],
  ['Em que plataforma?', 'On which platform?', '¿En qué plataforma?'],
  ['PC com Windows.', 'Windows PC.', 'PC con Windows.'],
  ['As imagens são do jogo?', 'Are the images from the game?', '¿Las imágenes son del juego?'],
  ['São capturas do jogo rodando, com ajuste de cor. Ele ainda está em desenvolvimento e tudo pode mudar.', 'They are captures of the game running, with color grading. It is still in development and everything may change.', 'Son capturas del juego en marcha, con ajuste de color. Todavía está en desarrollo y todo puede cambiar.'],
  // Convite e rodapé
  ['Ajude a desenhar o resto do mapa', 'Help draw the rest of the map', 'Ayuda a dibujar el resto del mapa'],
  ['No Discord você acompanha cada versão, deixa sugestões e fala com quem faz o jogo.', 'On Discord you can follow each version, leave suggestions and talk to the people making the game.', 'En Discord puedes seguir cada versión, dejar sugerencias y hablar con quienes hacen el juego.'],
  ['© 2026 UNMAPPED. Todos os direitos reservados.', '© 2026 UNMAPPED. All rights reserved.', '© 2026 UNMAPPED. Todos los derechos reservados.'],
];

const tabela = new Map([...TEXTOS, ...(window.TEXTOS_DIARIO ?? [])].map((linha) => [linha[0], linha]));
let lingua = 0;
const t = (pt) => tabela.get(pt)?.[lingua] ?? pt;

/* Guarda o português de cada texto da página, para poder ir e voltar. */
const limpo = (s) => s.replace(/\u2011/g, '-').replace(/\s+/g, ' ').trim(), trechos = [];
const anda = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, (n) => (n.data.trim() && !n.parentElement.closest('script, style') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT));
while (anda.nextNode()) { const no = anda.currentNode, [antes] = no.data.match(/^\s*/), [depois] = no.data.match(/\s*$/); trechos.push({ pt: limpo(no.data), poe: (s) => { no.data = antes + s + depois; } }); } // o espaço das pontas fica, senão a frase gruda no link ao lado
for (const atributo of ['alt', 'aria-label', 'content'])
  for (const e of document.querySelectorAll(atributo === 'content' ? 'meta[name=description]' : `[${atributo}]`)) if (e.getAttribute(atributo)) trechos.push({ pt: limpo(e.getAttribute(atributo)), poe: (s) => e.setAttribute(atributo, s) });

function troca(i, lembra) {
  lingua = i; document.documentElement.lang = LINGUAS[i].codigo;
  for (const x of trechos) x.poe(t(x.pt));
  if (lembra) try { localStorage.setItem('idioma', LINGUAS[i].codigo); } catch { /* navegador sem memória: vale só nesta visita */ }
  document.dispatchEvent(new Event('idioma'));
}

/* O botão com a bandeira, no topo */
const caixa = document.querySelector('.lingua'), bandeira = (l) => `<img src="img/bandeiras/${l.bandeira}.svg" width="60" height="40" alt="">`;
caixa.innerHTML = `<button type="button" class="atual" aria-expanded="false" aria-controls="linguas"></button><ul id="linguas" hidden>${LINGUAS.map((l) => `<li><button type="button" lang="${l.codigo}">${bandeira(l)}${l.nome}</button></li>`).join('')}</ul>`;
const abridor = caixa.querySelector('.atual'), lista = caixa.querySelector('ul'), opcoes = [...lista.querySelectorAll('button')];
const mostraLista = (sim) => { lista.hidden = !sim; abridor.setAttribute('aria-expanded', sim); };
document.addEventListener('idioma', () => {
  const l = LINGUAS[lingua]; abridor.innerHTML = `${bandeira(l)}<span>${l.sigla}</span>`; abridor.setAttribute('aria-label', `${t('Idioma')}: ${l.nome}`);
  opcoes.forEach((o, i) => o.toggleAttribute('aria-current', i === lingua));
});
abridor.addEventListener('click', () => mostraLista(lista.hidden));
opcoes.forEach((o, i) => o.addEventListener('click', () => { troca(i, true); mostraLista(false); abridor.focus(); }));
caixa.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lista.hidden) { mostraLista(false); abridor.focus(); } });
caixa.addEventListener('focusout', (e) => { if (e.relatedTarget && !caixa.contains(e.relatedTarget)) mostraLista(false); });
document.addEventListener('pointerdown', (e) => { if (!caixa.contains(e.target)) mostraLista(false); });

/* Qual idioma abre: o do endereço (?lang=en), o que a pessoa já escolheu ou o do navegador. Quem não fala nenhum deles vê em inglês. */
let guardado = null; try { guardado = localStorage.getItem('idioma'); } catch { /* sem memória */ }
const acha = (c) => (c ? LINGUAS.findIndex((l) => l.codigo.slice(0, 2) === c.slice(0, 2).toLowerCase()) : -1);
const pedidos = [new URLSearchParams(location.search).get('lang'), guardado, ...navigator.languages].map(acha);
troca(pedidos.find((i) => i >= 0) ?? 1);
