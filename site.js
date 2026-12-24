{
const S = window.SITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');

/* ---------- ilustrações das coberturas ---------- */
const flor = (x, y, r, c) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="${r * .5}" ry="${r * .72}" cy="${-r * .62}" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="${r * .4}" fill="#f0bb4a"/></g>`;
const capelo = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-42 8v30q42 24 84 0V8z" fill="#101014"/><path d="M0-34 88 2 0 38-88 2z" fill="#26262c"/><path d="M0-34 88 2 0 6z" fill="#3a3a43"/><path d="M0 2 62 14v44" fill="none" stroke="#f0bb4a" stroke-width="5"/><path d="M55 56h14l4 28H51z" fill="#f0bb4a"/></g>`;
const DES = {
  porca: `<svg viewBox="110 -150 480 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect y="-400" width="700" height="1200" fill="#f49ab0"/><rect y="335" width="700" height="500" fill="#8e1f40"/><circle cx="350" cy="190" r="178" fill="#f8b4c4"/>
    <path d="M232 128q-34-66 22-78 40 10 56 56zM468 128q34-66-22-78-40 10-56 56z" fill="#d96f8b"/>
    <ellipse cx="350" cy="196" rx="138" ry="122" fill="#ffd0da"/><path d="M350 74a138 122 0 0 1 0 244q74-40 74-122T350 74z" fill="#f6b3c2"/>
    <path d="M272 178q16 16 34 0M394 178q18 16 34 0" fill="none" stroke="#3a1822" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="350" cy="226" rx="50" ry="36" fill="#ee8ba3"/><ellipse cx="333" cy="226" rx="8" ry="12" fill="#8f3a50"/><ellipse cx="367" cy="226" rx="8" ry="12" fill="#8f3a50"/>
    <path d="M286 200q-12 20 0 28 12-8 0-28z" fill="#fff"/>
    <ellipse cx="350" cy="86" rx="118" ry="19" fill="#17151a"/><path d="M288 84q4-60 62-60t62 60z" fill="#26232b"/><path d="M288 84q0-10 2-18h120q2 8 2 18z" fill="#f0bb4a"/>
    <path d="M234 90h232q8 62-24 92-92 28-184 0-32-30-24-92z" fill="#17151a" opacity=".2"/>
    ${[[120, 300, 44, '#fff'], [205, 330, 36, '#c62f55'], [580, 300, 44, '#fff'], [495, 330, 36, '#c62f55'], [50, 335, 38, '#c62f55'], [650, 335, 38, '#c62f55'], [350, 345, 38, '#fff'], [275, 352, 28, '#fff3d8'], [425, 352, 28, '#fff3d8']].map(f => flor(...f)).join('')}</svg>`,
  formatura: `<svg viewBox="110 -150 480 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ceu" x2="0" y2="1"><stop stop-color="#1d63d8"/><stop offset="1" stop-color="#8cc4f5"/></linearGradient></defs><rect y="-400" width="700" height="1200" fill="url(#ceu)"/>
    <g fill="#fff" opacity=".55"><ellipse cx="120" cy="250" rx="120" ry="26"/><ellipse cx="180" cy="232" rx="70" ry="28"/><ellipse cx="590" cy="200" rx="110" ry="22"/><ellipse cx="560" cy="184" rx="60" ry="24"/></g>
    ${capelo(345, 120, 1.35, 8)}${capelo(270, -45, .75, -18)}${capelo(440, -70, .6, 20)}${capelo(270, 285, .7, -12)}${capelo(430, 262, .6, 16)}${capelo(150, 90, .8, -24)}${capelo(555, 60, .8, 22)}</svg>`,
  palco: `<svg viewBox="110 -150 480 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect y="-400" width="700" height="1200" fill="#19141f"/><rect y="350" width="700" height="500" fill="#0c090f"/>
    <g fill="#f0bb4a"><path d="M120 0 20 300h190zM350 0 230 300h240zM580 0 490 300h190z" opacity=".3"/><path d="M120 0 230 300h180zM580 0 290 300h180z" opacity=".2"/></g>
    <rect y="0" width="700" height="14" fill="#3a3145"/>${[120, 350, 580].map(x => `<path d="M${x - 22} 10h44l-8 34h-28z" fill="#51445f"/><ellipse cx="${x}" cy="44" rx="16" ry="6" fill="#fff3cf"/>`).join('')}
    <path d="M0 262h700v98H0z" fill="#4b2f4f"/><path d="M0 262h700v12H0z" fill="#f0bb4a"/>
    <g fill="#fff3cf"><circle cx="350" cy="150" r="19"/><path d="M318 262l8-76q24-14 48 0l8 76z"/><path d="M372 184l40-52 9 7-38 62z"/></g><path d="M411 134l14-20 9 6-14 20z" fill="#51445f"/>
    <g fill="#0c090f">${Array.from({ length: 15 }, (_, i) => { const x = i * 50, y = 312 + (i * 37 % 26); return `<circle cx="${x}" cy="${y}" r="19"/><path d="M${x - 33} 380q0-46 33-46t33 46z"/>` + (i % 4 == 1 ? `<path d="M${x + 18} ${y + 30}l10-72h11l-5 78z"/>` : ''); }).join('')}</g></svg>`,
};

/* ---------- cases ---------- */
const caixa = (cls, link, nome, dentro) => link
  ? `<a class="${cls}" href="${esc(link)}" target="_blank" rel="noopener" aria-label="Ver vídeo: ${esc(nome)}">${dentro}</a>`
  : `<article class="${cls}">${dentro}</article>`;
$('#cases').innerHTML = S.cases.map(c => caixa('case', c.link, c.nome,
  `<img src="${esc(c.capa)}" alt="Capa do vídeo de ${esc(c.nome)}"><b>${esc(c.numero)} <small>${esc(c.medida)}</small></b><strong>${esc(c.nome)}</strong><span>${esc(c.fizemos)}</span>`)).join('');
/* views nos prints da página inicial: o número vem do conteudo.js, pelo nome */
$$('[data-views]').forEach(b => { const c = S.cases.find(x => x.nome === b.dataset.views); if (c) b.textContent = c.numero; });
const t = $('#cases'), ant = $('#ant'), prox = $('#prox');
const passo = d => t.scrollBy({ left: d * t.clientWidth * .6, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
const pontas = () => { ant.disabled = t.scrollLeft < 8; prox.disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 8; };
ant.onclick = () => passo(-1); prox.onclick = () => passo(1);
t.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); passo(d); } });
t.addEventListener('scroll', pontas, { passive: true }); addEventListener('resize', pontas); addEventListener('load', pontas); pontas();

/* ---------- antes e depois ---------- */
const regua = $('#regua'), corta = () => $('#comp').style.setProperty('--p', regua.value + '%');
regua.addEventListener('input', corta); corta();

/* ---------- coberturas: stories ---------- */
const nst = c => (c.stories || []).length;
$('#coberturas').innerHTML = S.coberturas.map((c, i) => {
  const titulo = nst(c) ? `<button type="button" class="vs-abre" data-i="${i}" aria-label="Ver stories: ${esc(c.nome)}">${esc(c.nome)}</button>`
    : c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.nome)}</a>` : esc(c.nome);
  return `<article class="st${i ? '' : ' on'}">${c.capa ? `<img src="${esc(c.capa)}" alt="" loading="lazy">` : DES[c.desenho] || DES.palco}${c.previa ? `<video class="vs-previa" data-src="${esc(c.previa)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}<div><h3>${titulo}</h3>${c.texto ? `<p>${esc(c.texto)}</p>` : ''}${nst(c) ? `<span class="vs-selo" aria-hidden="true">${nst(c) > 1 ? `Ver ${nst(c)} stories` : 'Ver story'}</span>` : ''}</div></article>`;
}).join('');
$$('.st').forEach(s => ['pointerenter', 'click'].forEach(ev => s.addEventListener(ev, () => $$('.st').forEach(o => o.classList.toggle('on', o === s)))));

/* ---------- anúncios: um cartão por formato ---------- */
$('#formatos').innerHTML = S.anuncios.map(c => `<article><div class="fm"><img src="${esc(c.capa)}" alt="" loading="lazy"><video class="vs-previa" data-src="${esc(c.previa)}" muted loop playsinline preload="none" aria-hidden="true"></video></div><h3>${esc(c.nome)}</h3></article>`).join('');

/* mostra o vídeo só quando a primeira imagem dele já está pronta; até lá fica a capa por baixo, sem piscar */
const aoPintar = (v, f) => { v.requestVideoFrameCallback ? v.requestVideoFrameCallback(f) : v.addEventListener('timeupdate', f, { once: true }); };

/* as prévias (sem som) só baixam e rodam quando estão na tela */
{
  const visiveis = new Set();
  const roda = v => { if (!v.src) { v.src = v.dataset.src; aoPintar(v, () => v.classList.add('vs-viva')); } v.muted = true; v.play().catch(() => {}); };
  const ve = l => l.forEach(({ target: v, isIntersecting: na }) => {
    if (na) { visiveis.add(v); if (!$('#vs').open) roda(v); } else { visiveis.delete(v); v.pause(); }
  });
  /* a da página inicial (data-cedo) já começa antes de chegar na tela */
  const perto = new IntersectionObserver(ve, { rootMargin: '700px 0px' }), dentro = new IntersectionObserver(ve, { threshold: .3 });
  $$('.vs-previa').forEach(v => ('cedo' in v.dataset ? perto : dentro).observe(v));
  /* no modo de pouca energia o celular segura o vídeo até o primeiro toque; ao fechar os stories, volta a rodar */
  const retoma = () => { if (!$('#vs').open) visiveis.forEach(v => v.paused && roda(v)); };
  ['touchend', 'click'].forEach(e => addEventListener(e, retoma, { passive: true }));
  $('#vs').addEventListener('close', retoma);
}

/* visualizador em tela cheia, no jeito do Instagram */
{
  const cx = $('#vs'), tela = $('.vs-tela'), vid = $('.vs-video'), img = $('.vs-foto'), barras = $('.vs-barras'), som = $('.vs-som'), FOTO = 6000;
  const prox1 = document.createElement('video'); prox1.muted = true; prox1.preload = 'auto';
  let lista = [], n = 0, mudo = false, pausa = false, t0 = 0, passou = 0, quadro = 0, dono = null, saindo = false, alturaY = 0, desceu = 0, seguro = 0;
  const ehFoto = () => !/\.mp4$/i.test(lista[n]);
  const pintaSom = () => { som.setAttribute('aria-pressed', !mudo); som.setAttribute('aria-label', mudo ? 'Ligar o som' : 'Tirar o som'); som.hidden = ehFoto(); };
  const toca = () => vid.play().catch(e => { if (e.name === 'NotAllowedError' && !vid.muted) { mudo = vid.muted = true; pintaSom(); vid.play().catch(() => {}); } });
  const mostra = i => {
    n = i; passou = 0; t0 = performance.now(); pausa = false;
    const src = 'stories/' + lista[n], foto = ehFoto();
    [...barras.children].forEach((b, k) => b.style.setProperty('--v', k < n ? 1 : 0));
    img.hidden = !foto; vid.hidden = foto; pintaSom();
    if (foto) { vid.pause(); vid.removeAttribute('src'); vid.load(); img.src = src; }
    else {
      vid.classList.remove('vs-pinta'); tela.style.backgroundImage = `url("${src.replace(/mp4$/i, 'webp')}")`;
      vid.src = src; vid.muted = mudo; toca();
      aoPintar(vid, () => { if (vid.getAttribute('src') === src) vid.classList.add('vs-pinta'); });
    }
    $('.vs-conta').textContent = `Story ${n + 1} de ${lista.length}`;
    if (lista[n + 1] && /\.mp4$/i.test(lista[n + 1])) { prox1.src = 'stories/' + lista[n + 1]; new Image().src = prox1.src.replace(/mp4$/i, 'webp'); }
  };
  const anda = d => { if (saindo) return; const i = n + d; if (i >= lista.length) fecha(); else mostra(Math.max(0, i)); };
  const para = p => { if (p === pausa) return; pausa = p; if (ehFoto()) { if (p) passou += performance.now() - t0; else t0 = performance.now(); } else p ? vid.pause() : toca(); };
  const gira = () => {
    if (!cx.open) return;
    const f = ehFoto() ? (passou + (pausa ? 0 : performance.now() - t0)) / FOTO : vid.duration ? vid.currentTime / vid.duration : 0;
    barras.children[n].style.setProperty('--v', Math.min(1, f));
    if (ehFoto() && f >= 1) anda(1);
    quadro = requestAnimationFrame(gira);
  };
  const abre = b => {
    const c = S.coberturas[b.dataset.i]; dono = b; lista = c.stories; mudo = false;
    $('.vs-nome').textContent = c.nome; barras.innerHTML = '<i></i>'.repeat(lista.length);
    $$('.vs-previa').forEach(v => v.pause());
    cx.showModal(); document.documentElement.classList.add('vs-trava');
    alturaY = scrollY; history.scrollRestoration = 'manual'; history.pushState({ vs: 1 }, ''); mostra(0); quadro = requestAnimationFrame(gira);
  };
  const some = () => {
    saindo = false; if (!cx.open) return; cx.close(); cancelAnimationFrame(quadro); vid.pause(); vid.removeAttribute('src'); vid.load(); prox1.removeAttribute('src'); prox1.load();
    document.documentElement.classList.remove('vs-trava'); dono?.focus({ preventScroll: true });
    /* a página fica onde estava: sem isto, voltar no histórico leva ao topo */
    const fica = () => scrollTo({ top: alturaY, behavior: 'instant' }); fica(); requestAnimationFrame(() => { fica(); history.scrollRestoration = 'auto'; });
  };
  /* fechar volta no histórico, para o "voltar" do celular também só fechar os stories */
  const fecha = () => { if (saindo || !cx.open) return; saindo = true; if (history.state?.vs) history.back(); else some(); };
  addEventListener('popstate', some);
  if (history.state?.vs) history.replaceState(null, '');
  $$('.vs-abre').forEach(b => b.addEventListener('click', () => abre(b)));
  vid.addEventListener('ended', () => anda(1));
  vid.addEventListener('error', () => { if (cx.open && vid.getAttribute('src')) anda(1); });
  cx.addEventListener('cancel', e => { e.preventDefault(); fecha(); });
  cx.addEventListener('click', e => { if (e.target === cx) fecha(); });
  $('.vs-fecha').onclick = fecha; $('.vs-ant').onclick = () => anda(-1); $('.vs-prox').onclick = () => anda(1);
  som.onclick = () => { mudo = !mudo; vid.muted = mudo; pintaSom(); };
  addEventListener('keydown', e => {
    if (!cx.open) return;
    if (e.key === 'ArrowRight') anda(1); else if (e.key === 'ArrowLeft') anda(-1);
    else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); para(!pausa); }
  });
  document.addEventListener('visibilitychange', () => { if (cx.open) para(document.hidden); });
  /* tocar na esquerda volta, na direita avança; segurar pausa; arrastar para baixo fecha */
  const area = $('.vs-toque'); let x0 = 0, y0 = 0;
  area.addEventListener('pointerdown', e => { if (e.button) return; area.setPointerCapture(e.pointerId); desceu = performance.now(); x0 = e.clientX; y0 = e.clientY; clearTimeout(seguro); seguro = setTimeout(() => { para(true); cx.classList.add('vs-segura'); }, 220); });
  const solta = e => {
    clearTimeout(seguro); cx.classList.remove('vs-segura'); if (!desceu) return;
    const dt = performance.now() - desceu, dx = e.clientX - x0, dy = e.clientY - y0; desceu = 0;
    if (e.type === 'pointercancel') return para(false);
    if (dy > 90 && dy > Math.abs(dx)) return fecha();
    if (Math.abs(dx) > 50) return anda(dx < 0 ? 1 : -1);
    if (dt < 260) { const r = area.getBoundingClientRect(); return anda(e.clientX - r.left < r.width * .33 ? -1 : 1); }
    para(false);
  };
  area.addEventListener('pointerup', solta); area.addEventListener('pointercancel', solta);
  area.addEventListener('contextmenu', e => e.preventDefault());
  /* sem isto, um arrasto rápido deixa um embalo que engole o próximo toque na página */
  area.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
}
$('#tipo').innerHTML = ['Festa de 15 anos', 'Festa de aniversário', 'Formaturas', 'Eventos', 'Cobertura para DJ', 'Outro'].map(n => `<option>${esc(n)}</option>`).join('');

/* ---------- contato ---------- */
const ids = ['nome', 'perfil', 'tipo', 'data', 'cidade', 'msg', 'marca'], v = i => $('#' + i).value.trim();
const servico = () => $('[name=servico]:checked').value;
const aviso = $('#aviso'), padrao = aviso.textContent;
const fala = (txt, erro) => { aviso.textContent = txt; aviso.classList.toggle('erro', !!erro); };
const texto = () => {
  const l = [`Oi! ${v('nome') ? `Aqui é ${v('nome')}. ` : ''}` + { conteudo: 'Quero falar sobre criação de conteúdo.', realtime: 'Quero uma cobertura real time.', anuncios: 'Quero falar sobre criação de anúncios.' }[servico()]];
  const add = (r, x) => x && l.push(`${r}: ${x}`);
  if (servico() === 'conteudo') { add('Perfil', v('perfil')); }
  else if (servico() === 'anuncios') { add('Marca', v('marca')); }
  else { add('Evento', v('tipo')); add('Data', v('data').split('-').reverse().join('/')); add('Cidade', v('cidade')); }
  if (v('msg')) l.push('', v('msg'));
  return l.join('\n');
};
const atualiza = () => {
  const s = servico();
  $$('[data-g]').forEach(g => g.hidden = g.dataset.g !== s);
  $('#rot').textContent = { conteudo: 'O que você quer comunicar?', realtime: 'Conte sobre o evento', anuncios: 'O que você precisa vender?' }[s];
  $('#balao').textContent = texto();
  if (S.whatsapp) { $('#enviar').href = `https://wa.me/${S.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto())}`; $('#enviar').target = '_blank'; $('#enviar').rel = 'noopener'; }
  try { sessionStorage.rascunho = JSON.stringify({ s, c: ids.map(i => $('#' + i).value) }); } catch {}
};
const escolhe = s => { $('#s-' + s).checked = true; };
try { const r = JSON.parse(sessionStorage.rascunho); escolhe(r.s); ids.forEach((id, i) => $('#' + id).value = r.c[i] || ''); } catch {}
if ($('#tipo').selectedIndex < 0) $('#tipo').selectedIndex = 0;   // rascunho com uma opção que não existe mais
$('#form').addEventListener('input', () => { if (v('nome')) $('#nome').removeAttribute('aria-invalid'); fala(padrao); atualiza(); });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#enviar').click(); });
$$('[data-servico]').forEach(a => a.addEventListener('click', () => { escolhe(a.dataset.servico); fala(padrao); atualiza(); }));
$('#enviar').addEventListener('click', e => {
  if (!v('nome')) { e.preventDefault(); $('#nome').setAttribute('aria-invalid', 'true'); $('#nome').focus(); return fala('Falta o seu nome.', true); }
  if (!S.whatsapp) { e.preventDefault(); fala('Prévia do site: o número do WhatsApp ainda não foi cadastrado, então nada foi enviado.', true); }
});
atualiza();

/* ---------- cenas: o que muda conforme a página rola ---------- */
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, luz = $('.luz');
const lim = x => Math.min(1, Math.max(0, x));
/* celular deitado (tela muito baixa): não cabe uma etapa por tela, então a dobra vira uma página comum, com tudo aceso.
   Só é reavaliado quando a largura muda, para o teclado do celular não mexer na página. */
const viva = () => luz.classList.toggle('viva', innerHeight > (innerWidth > innerHeight ? 520 : 500));
viva();
/* a lâmpada é um pêndulo de verdade: a cada troca de lado ela vai, passa um pouco do ponto e volta até parar.
   Roda em todos os celulares, também com "reduzir movimento", e nunca mexe na rolagem. */
const foco = $('.foco'), PUXA = 11, FREIO = 2.1;   // força que leva ao lugar e atrito que faz parar
let alvo = 0, ang = 0, giro = 0, tPend = 0, balanca = 0;
const pendulo = t => {
  let dt = Math.min(.05, (t - tPend) / 1000 || .016); tPend = t;
  for (; dt > 0; dt -= .008) { const d = Math.min(dt, .008); giro += (-PUXA * (ang - alvo) - FREIO * giro) * d; ang += giro * d; }
  const parou = Math.abs(ang - alvo) < .05 && Math.abs(giro) < .05;
  if (parou) { ang = alvo; giro = 0; }
  foco.style.rotate = ang.toFixed(2) + 'deg';
  balanca = parou ? 0 : requestAnimationFrame(pendulo);
};
const solta = () => { if (!balanca) { tPend = performance.now(); balanca = requestAnimationFrame(pendulo); } };
const mira = a => { if (a !== alvo) { alvo = a; solta(); } };
/* quem passa depressa vê a cena correr junto: com a página rápida, as trocas quase não demoram */
let yAntes = scrollY, tAntes = 0, correndo = false, calma = 0;
const corre = () => {
  if (!correndo) { correndo = true; luz.classList.add('luz-voa'); }
  clearTimeout(calma); calma = setTimeout(() => { correndo = false; luz.classList.remove('luz-voa'); }, 260);
};
const ritmo = () => {
  const y = scrollY, t = performance.now(), dt = t - tAntes;
  if (dt > 0 && dt < 200 && Math.abs(y - yAntes) / dt > 1.1) corre();
  yAntes = y; tAntes = t;
};
/* no toque: o primeiro arrasto chega na história, o segundo mostra os números, o terceiro segue para baixo.
   A página nunca é puxada nem segurada. O que muda é o comprimento da dobra, abaixo da tela, a cada toque:
   na história sobra espaço para os números aparecerem; nos números quase não sobra, e a pessoa já sai. */
let largo = innerWidth;
const dedo = matchMedia('(pointer:coarse) and (max-width:860px)').matches, cena = $('.cena');
let etapa = -1, base = 0, yDedo = 0, xDedo = 0, varios = false, yPagina = 0, andou = 0, tocando = false, quieto = 0, aberta = false, abre2 = 0;
const sobra = r => r.bottom - 52 - cena.offsetHeight;   // quanto ainda se rola com a cena parada na tela
const ajusta = () => {
  const r = luz.getBoundingClientRect(), resto = sobra(r);
  if (!r.height || !luz.classList.contains('viva') || etapa < 1 || r.top > innerHeight * .2 || resto < -4) return false;
  const quer = innerHeight * (etapa === 1 ? 2.4 : .04);
  if (etapa === 1 ? resto < quer - 60 : resto > quer + 4) luz.style.height = r.height + quer - resto + 'px';
  return true;
};
// só conta arrasto para cima ou para baixo: toque leve e arrasto de lado não trocam nada
const mede = d => { const y = yDedo - d.clientY; andou = Math.abs(y) > Math.abs(xDedo - d.clientX) ? y : 0; };
if (dedo) {
  addEventListener('touchstart', e => { tocando = true; clearTimeout(quieto); if (pede) rola(); xDedo = e.touches[0].clientX; varios = e.touches.length > 1; yDedo = e.touches[0].clientY; yPagina = scrollY; andou = 0; base = ajusta() ? etapa : 0; }, { passive: true });
  // a troca responde ao dedo, sem esperar a página andar
  addEventListener('touchmove', e => { if (!varios) mede(e.touches[0]); if (base) agenda(); }, { passive: true });
  const parou = () => { clearTimeout(quieto); if (!tocando) quieto = setTimeout(ajusta, 140); };
  for (const n of ['touchend', 'touchcancel']) addEventListener(n, e => { tocando = e.touches.length > 0; if (!varios) mede(e.changedTouches[0]); if (base) agenda(); parou(); }, { passive: true });
  /* enquanto a página ainda desliza, o iPhone não avisa que houve um novo toque. A inércia só perde velocidade;
     se a página volta a ganhar velocidade, é um arrasto novo, e ele conta como os outros. */
  let marcas = [], piso = Infinity, espera = 0, sentido = 0, desde = 0;
  const novoArrasto = v => {
    base = 0; andou = 0; yPagina = scrollY;
    if (!ajusta()) return;
    if (v > 0 && etapa === 1) etapa = 2; else if (v < 0 && etapa === 2) etapa = 1; else return;
    agenda();
  };
  addEventListener('touchstart', () => { marcas = []; }, { passive: true });
  addEventListener('touchend', () => { marcas = []; piso = Infinity; espera = performance.now() + 120; }, { passive: true });
  // link do menu rolando a página não é arrasto
  addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { base = 0; espera = performance.now() + 1500; } }, { passive: true });
  addEventListener('scroll', () => {
    const t = performance.now(); if (tocando) return;
    marcas.push([t, scrollY]); while (marcas.length > 2 && t - marcas[1][0] > 45) marcas.shift();
    const [t0, y0] = marcas[0]; if (t - t0 < 25) return;
    const v = (scrollY - y0) / (t - t0), a = Math.abs(v), s = Math.sign(v);
    if (t < espera) { piso = a; sentido = s; return; }
    if (piso < Infinity && ((s && sentido && s !== sentido && a > .15) || a > piso * 1.45 + .15)) {
      if (!desde) desde = t;
      if (t - desde < 28) return;          // precisa se confirmar: um quadro atrasado não conta
      desde = 0; espera = t + 400; piso = a; sentido = s; novoArrasto(v); return; }
    desde = 0; piso = Math.min(piso, a); if (s) sentido = s;
  }, { passive: true });
  addEventListener('scroll', parou, { passive: true });   // com a página parada, já deixa o espaço certo para o próximo arrasto
  addEventListener('resize', () => { if (innerWidth !== largo) luz.style.height = ''; });
}
const rola = () => {
  const vh = innerHeight; ritmo();
  $$('[data-cena]').forEach(e => { const r = e.getBoundingClientRect(); if (r.height) e.style.setProperty('--p', calmo ? 1 : lim((vh - r.top) / (vh / 2 + r.height / 2)).toFixed(3)); });
  const r = luz.getBoundingClientRect(); if (!r.height) return;
  if (!luz.classList.contains('viva')) { luz.style.height = ''; luz.classList.remove('luz-esq', 'luz-dir', 'toda'); luz.classList.toggle('acesa', r.top < vh * .7); etapa = -1; mira(0); return; }
  const p = lim((52 - r.top) / (r.height - vh + 52));
  let passo = r.top > vh * .62 ? -1 : r.top > vh * (dedo && etapa > 0 ? .2 : .12) ? 0 : p < .36 ? 1 : p < .7 ? 2 : 3;
  if (dedo) {
    // num peteleco curto o dedo quase não anda, mas a página desliza: vale o que tiver andado
    const pag = scrollY - yPagina, desce = andou > 12 || pag > 4, sobe = andou < -24 || pag < -16;
    if (passo < 1) { etapa = passo; base = 0; if (r.top > vh) luz.style.height = ''; }
    else if (sobra(r) < -vh * .5) etapa = 2;            // já passou da dobra: na volta, os números vêm primeiro
    else if (etapa < 1) etapa = 1;
    else if (!base && etapa === 1 && sobra(r) < vh * .8) etapa = 2;   // arrasto muito forte: os números ainda aparecem antes do fim
    else if (base === 1) etapa = desce ? 2 : sobe ? 1 : etapa;
    else if (base === 2) etapa = sobe ? 1 : desce ? 2 : etapa;
    passo = etapa;
    if (passo < 2) { clearTimeout(abre2); abre2 = 0; aberta = false; }
    else if (!abre2) abre2 = setTimeout(() => { aberta = true; rola(); }, 2600);
    passo = passo >= 2 ? (aberta ? 3 : 2) : passo;
  }
  if (passo >= 0 && !luz.classList.contains('acesa')) { giro += 48; solta(); }   // ao acender, um empurrãozinho
  luz.classList.toggle('acesa', passo >= 0); luz.classList.toggle('toda', passo === 3);
  luz.classList.toggle('luz-esq', passo >= 1); luz.classList.toggle('luz-dir', passo >= 2);
  mira(innerWidth <= 860 ? [0, 0, 17, -17, 0][passo + 1] : [0, 0, 27, -27, 0][passo + 1]);
};
/* no celular a cena ocupa uma tela só: o texto diminui o necessário para caber inteiro nela */
const cabe = () => {
  const hist = $('.historia'), lados = $('.lados'); hist.style.removeProperty('--fh');
  if (innerWidth > 860 || !lados.clientHeight || !luz.classList.contains('viva')) return;
  for (let f = parseFloat(getComputedStyle(hist.querySelector('p:last-child')).fontSize); hist.scrollHeight > lados.clientHeight - 24 && f > 11.5;) { f -= .25; hist.style.setProperty('--fh', f + 'px'); }
};
addEventListener('resize', () => { if (innerWidth !== largo) { largo = innerWidth; viva(); cabe(); } });
addEventListener('load', cabe); document.fonts?.ready.then(cabe);
let pede = 0; const agenda = () => { pede ||= requestAnimationFrame(() => { pede = 0; rola(); }); };
addEventListener('scroll', agenda, { passive: true }); addEventListener('resize', agenda); addEventListener('load', agenda); rola();
const hora = () => { $('#agora').textContent = new Date().toLocaleTimeString('pt-BR'); }; hora(); setInterval(hora, 1000);

/* poeira que só aparece dentro do feixe */
{
  const tela = $('.po'), g = tela.getContext('2d');
  const grao = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, f: Math.random() * 6.3 }));
  let vivo = false, brilho = 0;
  const pinta = t => {
    const W = tela.clientWidth, H = tela.clientHeight;
    if (tela.width !== W || tela.height !== H) { tela.width = W; tela.height = H; }
    g.clearRect(0, 0, W, H);
    const acesa = luz.classList.contains('acesa');
    brilho += ((acesa ? 1 : 0) - brilho) * .05;
    const rad = ang * Math.PI / 180;
    const alto = foco.offsetHeight, abre = luz.classList.contains('toda') ? .62 : .33;
    for (const p of grao) {
      const x = ((p.x + Math.sin(t / 9000 + p.f) * .03 + t * 4e-6 * p.z) % 1) * W, y = ((p.y + 1 + Math.sin(t / 7000 + p.f * 2) * .03 - t * 5e-6 * p.z) % 1 + 1) % 1 * H;
      const dx = x - W / 2, dy = y - alto * .2, u = dx * Math.cos(rad) + dy * Math.sin(rad), v = dy * Math.cos(rad) - dx * Math.sin(rad);
      if (v < alto * .8) continue;
      const dentro = 1 - Math.abs(u) / (v * abre); if (dentro <= 0) continue;
      g.globalAlpha = Math.min(1, dentro * 2.5) * brilho * p.z * (.35 + .3 * Math.sin(t / 1300 + p.f)) * Math.max(.25, 1 - v / H);
      g.fillStyle = '#fff1cf'; g.beginPath(); g.arc(x, y, .5 + p.z * 1.1, 0, 6.3); g.fill();
    }
    if (vivo && !calmo) requestAnimationFrame(pinta);
  };
  new IntersectionObserver(([e]) => { const antes = vivo; vivo = e.isIntersecting && !calmo; if (vivo && !antes) requestAnimationFrame(pinta); }).observe(tela);
}

/* ---------- telas: início, criação de conteúdo, real time e anúncios ---------- */
const DONO = { inicio: 'inicio', quem: 'inicio', conteudo: 'conteudo', planos: 'conteudo', realtime: 'realtime', anuncios: 'anuncios' };
const TIT = { inicio: 'Cocriamos', conteudo: 'Criação de conteúdo | Cocriamos', realtime: 'Real time | Cocriamos', anuncios: 'Criação de anúncios | Cocriamos' };
const abre = () => {
  const h = location.hash.slice(1), tela = DONO[h] || (h === 'contato' ? document.body.dataset.v : 'inicio');
  document.body.dataset.v = tela; document.title = TIT[tela];
  $$('.nav nav a').forEach(a => a.hash === '#' + tela ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (h === tela && tela !== 'inicio') { escolhe(tela); fala(padrao); atualiza(); }
  if (['quem', 'contato'].includes(h)) $('#' + h).scrollIntoView();
  else scrollTo({ top: 0, behavior: 'instant' });
  pontas(); cabe(); rola();
};
addEventListener('hashchange', abre); if (location.hash) abre();
}
