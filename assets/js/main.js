/* FOTO DE COZINHA: salve em assets/img/banco/ e escreva o caminho aqui. Vazio = foto do lavatório no cartão Bancadas. */
const COZINHA = '';

window.dataLayer = window.dataLayer || [];
const track = (event, extra) => dataLayer.push({ event, ...extra });

if (COZINHA) document.querySelector('[data-banco=cozinha] img').src = COZINHA;

document.querySelectorAll('[data-wa]').forEach(a => a.addEventListener('click', () => track('whatsapp_click')));

// amostras de rocha
const amostras = [...document.querySelectorAll('.amostras button')];
amostras.forEach(b => b.addEventListener('click', () => {
  amostras.forEach(x => { x.setAttribute('aria-pressed', x === b); document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b; });
  track('material_view', { material: b.dataset.nome });
}));

// vídeo toca só quando visível
const video = document.querySelector('video'), pausa = document.getElementById('pausa');
let parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rotulo = () => { pausa.textContent = parado ? 'Tocar vídeo' : 'Pausar vídeo'; pausa.setAttribute('aria-pressed', parado); };
rotulo();
pausa.addEventListener('click', () => { parado = !parado; parado ? video.pause() : video.play().catch(() => {}); rotulo(); });
new IntersectionObserver(([e]) => { if (e.isIntersecting && !parado) video.play().catch(() => {}); else video.pause(); }, { threshold: .25 }).observe(video);

// revelação ao rolar
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.duas, .larga, .tres div, .cards figure, .passos li, .cab').forEach(el => { el.classList.add('rev'); io.observe(el); });
}

// formulário: botão só libera com tudo válido
const form = document.getElementById('form'), btn = form.querySelector('[type=submit]'), tel = form.elements.telefone;
tel.addEventListener('input', () => {
  const d = tel.value.replace(/\D/g, '').slice(0, 11);
  tel.value = d.length > 2 ? `(${d.slice(0,2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}${d.length > 6 ? '-' + d.slice(d.length > 10 ? 7 : 6) : ''}` : d;
});
let iniciou = false;
['input', 'change'].forEach(ev => form.addEventListener(ev, () => {
  if (!iniciou) { iniciou = true; track('form_start'); }
  btn.disabled = !form.checkValidity();
}));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) return;
  const v = Object.fromEntries(new FormData(form));
  const msg = `Olá, vim pelo site da marmoraria e gostaria de solicitar um orçamento.\n\nNome: ${v.nome}\nWhatsApp: ${v.telefone}\nLocal da obra: ${v.local}\nPreciso de: ${v.peca}\nPedra: ${v.material}\nMomento da obra: ${v.momento}`;
  const url = 'https://wa.me/5584996653779?text=' + encodeURIComponent(msg);
  track('generate_lead', { peca: v.peca, material: v.material });
  try { sessionStorage.setItem('wa', url); } catch (_) {}
  const w = window.open(url, '_blank');
  if (w) { w.opener = null; location.href = 'obrigado.html'; } else location.href = url;
});
