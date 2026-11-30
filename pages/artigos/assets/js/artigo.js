/**
 * Modelo de artigo — menu do artigo (spec-08_modelo_artigo, FR-005)
 *
 * Entregue ao navegador como <script is:inline type="module"> dentro de #page-content
 * (import `?raw` em _ArtigoLayout.astro), para ser re-executado pelo roteador SPA a cada injeção.
 * Só os links com âncora (#…) participam; links com url (subpáginas) seguem para o roteador.
 */

const HEADER_GAP = 35;          // folga abaixo do cabeçalho fixo (FR-005.2)
const SPY_PAUSE_MS = 600;       // suspensão do scroll-spy após clique

function getScrollHost() {
  return document.getElementById('page-content-host');
}

// FR-005.1: altura do cabeçalho em --page-header-h (lida pelo scroll-margin-top de .subsection[id])
function publishHeaderHeight(wrapper, header) {
  const height = header ? header.offsetHeight : 0;
  wrapper.style.setProperty('--page-header-h', `${height}px`);
  return height;
}

function setActive(links, sectionId) {
  links.forEach((link) => {
    link.classList.toggle('is-ativo', link.getAttribute('href') === `#${sectionId}`);
  });
}

function scrollToSection(header, section) {
  const offset = (header ? header.offsetHeight : 0) + HEADER_GAP;
  const host = getScrollHost();

  if (host && host.contains(section)) {
    const top = section.getBoundingClientRect().top - host.getBoundingClientRect().top + host.scrollTop - offset;
    host.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  } else {
    const top = window.scrollY + section.getBoundingClientRect().top - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

function initArtigo() {
  if (typeof document === 'undefined') return;

  const wrapper = document.querySelector('.artigo-page');
  if (!wrapper || wrapper.dataset.listenerAttached === 'true') return;
  wrapper.dataset.listenerAttached = 'true';

  // Limpa o artigo anterior (navegação SPA entre artigos)
  if (window.__artigoCleanup) {
    window.__artigoCleanup();
    window.__artigoCleanup = null;
  }

  const header = wrapper.querySelector('.page-header');
  const links = Array.from(wrapper.querySelectorAll('.anchor-nav-link[href^="#"]'));
  const sections = Array.from(wrapper.querySelectorAll('.subsection[id]'));
  const state = { pausedUntil: 0, locked: false };

  publishHeaderHeight(wrapper, header);

  // FR-005.2: clique num item com âncora
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const sectionId = link.getAttribute('href').slice(1);
      const section = document.getElementById(sectionId);
      if (!section) return;

      state.pausedUntil = Date.now() + SPY_PAUSE_MS;
      state.locked = true;
      setActive(links, sectionId);
      scrollToSection(header, section);

      if (window.location.hash !== `#${sectionId}`) {
        history.pushState(history.state, '', `#${sectionId}`);
      }
    });
  });

  // FR-005.3: scroll-spy — última seção cujo topo passou da linha abaixo do cabeçalho
  const host = getScrollHost();
  const scrollTarget = host && host.contains(wrapper) ? host : window;

  const updateActive = () => {
    if (!wrapper.isConnected) return;
    if (state.locked || Date.now() < state.pausedUntil) return;
    const line = (header ? header.getBoundingClientRect().bottom : 0) + HEADER_GAP + 2;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    if (current) setActive(links, current.id);
  };

  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; updateActive(); });
  };

  // Após um clique, a seleção fica travada até o usuário rolar por conta própria.
  const unlock = () => {
    if (state.locked && Date.now() >= state.pausedUntil) {
      state.locked = false;
      updateActive();
    }
  };
  const userEvents = ['wheel', 'touchmove', 'keydown'];

  scrollTarget.addEventListener('scroll', onScroll, { passive: true });
  userEvents.forEach((type) => scrollTarget.addEventListener(type, unlock, { passive: true }));

  // FR-005.1: acompanha a altura do cabeçalho (largura, quebra do menu, fonte do navegador)
  let headerObserver = null;
  if (header && 'ResizeObserver' in window) {
    headerObserver = new ResizeObserver(() => publishHeaderHeight(wrapper, header));
    headerObserver.observe(header);
  }

  window.__artigoCleanup = () => {
    scrollTarget.removeEventListener('scroll', onScroll);
    userEvents.forEach((type) => scrollTarget.removeEventListener(type, unlock));
    if (frame) cancelAnimationFrame(frame);
    if (headerObserver) headerObserver.disconnect();
  };

  // Âncora inicial vinda da URL
  const initialHash = window.location.hash.slice(1);
  const initialSection = initialHash ? document.getElementById(initialHash) : null;
  if (initialSection && sections.includes(initialSection)) {
    state.pausedUntil = Date.now() + SPY_PAUSE_MS;
    state.locked = true;
    setActive(links, initialHash);
    requestAnimationFrame(() => scrollToSection(header, initialSection));
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initArtigo, { once: true });
  } else {
    initArtigo();
  }

  if (!window.__artigoBound) {
    window.__artigoBound = true;
    window.addEventListener('pageshow', initArtigo);
    window.addEventListener('spa:page-loaded', initArtigo);
  }
}

// Endpoint GET para compatibilidade com file-based routing do Astro (arquivo sob pages/)
export function GET() {
  return new Response(JSON.stringify({ module: 'artigo' }), {
    headers: { 'content-type': 'application/json' },
  });
}
