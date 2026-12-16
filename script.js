'use strict';

/* ===============================================================
   CONFIGURAÇÃO DO PORTFÓLIO
   Preencha os campos somente após validação técnica e autorização.
   Nenhum projeto acadêmico é exposto quando publicationAuthorized
   é false. Veja README.md para exemplos e instruções.
   =============================================================== */
const portfolioConfig = {
  academicProjects: {
    ecopoint: {
    publicationAuthorized: true,
    systemUrl: 'https://ecopoint-demo.vercel.app/',
    repositoryUrl: '',
    images: [],
    documentation: []
    },
    hypermarketing: {
    publicationAuthorized: true,
    systemUrl: 'https://hypermarketing-final-public.vercel.app/',
    repositoryUrl: '',
    images: [],
    documentation: []
    },
    vitamed: {
    publicationAuthorized: true,
    systemUrl: 'https://vitamed-demo-ten.vercel.app/',
    repositoryUrl: '',
    images: [],
    documentation: []
    }
  },

  // Somente PDFs revisados e autorizados. Cada conquista pode ter vários arquivos.
  achievementDocuments: {
  '2026': [
    {
      label: 'Comprovante de Menção Honrosa - OBMEP',
      url: 'assets/conquistas/2026-obmep-comprovante-provisorio.pdf'
    },
    {
      label: 'Certificado OBA 2026',
      url: 'assets/conquistas/2026-oba.pdf'
    }
  ],
  '2025': [
    {
      label: 'Registro fotográfico de medalhas',
      url: 'assets/conquistas/medalhas-registro-fotografico.pdf'
    }
  ],
  '2024': [
    {
      label: 'Certificado OBA 2024',
      url: 'assets/conquistas/2024-oba.pdf'
    }
  ],
  '2023': [
    {
      label: 'Certificado de Destaque Acadêmico',
      url: 'assets/conquistas/2023-destaque-academico.pdf'
    }
  ]
},

  // Itens com visible: true aparecem na seção Projetos individuais.
  // Exemplo fictício de estrutura (não é exibido):
  // {
  //   visible: true,
  //   title: 'Nome do seu futuro projeto',
  //   problem: 'Problema abordado',
  //   solution: 'Solução implementada',
  //   contribution: 'Sua contribuição individual',
  //   technologies: ['Tecnologia usada'],
  //   publicationAuthorized: false,
  //   systemUrl: '', repositoryUrl: '', images: [], documentation: []
  // }
  individualProjects: []
};

/* ===============================================================
   IMPLEMENTAÇÃO — Não é necessário editar para adicionar conteúdo.
   =============================================================== */
document.documentElement.classList.add('js');

function makeElement(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof value === 'string') node.textContent = value;
  return node;
}

// Links de sistemas e repositórios precisam ser URLs HTTP(S) absolutas.
function safeHttpUrl(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const url = new URL(raw.trim());
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

// Mídia/documentação podem estar no próprio portfólio, dentro de assets/.
// Não permite protocolos executáveis, caminhos absolutos ou travessia de pastas.
function safeAssetOrHttpUrl(raw) {
  const remote = safeHttpUrl(raw);
  if (remote) return remote;
  if (typeof raw !== 'string') return null;
  const path = raw.trim();
  if (!path.startsWith('assets/') || /[\\%?#:]/.test(path) ||
      path.split('/').some(part => !part || part === '.' || part === '..' || !/^[\p{L}\p{N}._ ()-]+$/u.test(part))) return null;
  return path;
}

function hasText(value) {
  return typeof value === 'string' && Boolean(value.trim());
}

function makeLink(label, href, primary = false) {
  const link = makeElement('a', 'button ' + (primary ? 'primary' : 'secondary'), label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const arrow = makeElement('span', '', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(' ', arrow);
  return link;
}

function renderProjectLinks(slot, config) {
  if (!slot || config?.publicationAuthorized !== true) return;
  const fragment = document.createDocumentFragment();
  const systemUrl = safeHttpUrl(config.systemUrl);
  const repositoryUrl = safeHttpUrl(config.repositoryUrl);
  if (systemUrl) fragment.append(makeLink('Acessar sistema', systemUrl, true));
  if (repositoryUrl) fragment.append(makeLink('Ver repositório', repositoryUrl));
  if (Array.isArray(config.documentation)) {
    for (const doc of config.documentation) {
      const href = safeAssetOrHttpUrl(doc?.url);
      if (href && hasText(doc?.label)) fragment.append(makeLink(doc.label.trim(), href));
    }
  }
  // Se não existir sistema, o aviso permanece inclusive quando há documentação.
  if (!systemUrl) {
    let pending = slot.querySelector('.pending');
    if (!pending) {
      pending = makeElement('span', 'pending');
      pending.append(makeElement('i'), ' Publicação em breve');
    }
    fragment.append(pending);
  }
  slot.replaceChildren(fragment);
}

// Imagens reais só aparecem após o carregamento. Não há ilustrações provisórias.
function renderImages(container, items, onFirstLoad) {
  if (!container || !Array.isArray(items)) return;
  let loaded = false;
  for (const item of items) {
    const src = safeAssetOrHttpUrl(item?.src);
    if (!src || !hasText(item?.alt)) continue;
    const figure = makeElement('figure');
    figure.hidden = true;
    const img = makeElement('img');
    img.alt = item.alt.trim();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    figure.append(img);
    if (hasText(item.caption)) figure.append(makeElement('figcaption', '', item.caption.trim()));
    container.append(figure);
    img.addEventListener('load', () => {
      figure.hidden = false;
      container.hidden = false;
      if (!loaded) {
        loaded = true;
        if (typeof onFirstLoad === 'function') onFirstLoad();
      }
    }, { once: true });
    img.addEventListener('error', () => figure.remove(), { once: true });
    img.src = src;
  }
}

for (const slot of document.querySelectorAll('[data-project]')) {
  const key = slot.dataset.project;
  const config = portfolioConfig.academicProjects[key];
  if (config?.publicationAuthorized !== true) continue;
  renderProjectLinks(slot, config);
  const gallery = document.querySelector('[data-gallery="' + key + '"]');
  renderImages(gallery, config.images);
}

// Documentos de conquista: somente PDFs locais dentro da pasta dedicada.
// Não há widgets vazios, botões provisórios ou links de exemplo na interface.
function safeAchievementPdf(raw) {
  const path = safeAssetOrHttpUrl(raw);
  if (!path || !path.startsWith('assets/conquistas/') || !/\.pdf$/i.test(path)) return null;
  return path;
}
function renderAchievementDocuments(slot, items) {
  if (!slot || !Array.isArray(items)) return;
  for (const item of items) {
    const url = safeAchievementPdf(item?.url);
    if (!url || !hasText(item?.label)) continue;
    const label = item.label.trim();
    const documentRow = makeElement('div', 'achievement-document');
    const title = makeElement('p', '', label);
    const marker = makeElement('span', 'document-type', 'PDF');
    const view = makeLink('Ver PDF', url);
    view.setAttribute('aria-label', 'Ver PDF: ' + label + ' (abre em nova aba)');
    const download = makeElement('a', 'button secondary', 'Baixar ↓');
    download.href = url;
    download.download = '';
    download.setAttribute('aria-label', 'Baixar PDF: ' + label);
    documentRow.append(title, marker, view, download);
    slot.append(documentRow);
    slot.hidden = false;
  }
}
for (const slot of document.querySelectorAll('[data-achievement]')) {
  renderAchievementDocuments(slot, portfolioConfig.achievementDocuments[slot.dataset.achievement]);
}

function renderIndividualProjects() {
  const grid = document.querySelector('#individual-projects');
  const section = document.querySelector('#individual-section');
  if (!grid || !Array.isArray(portfolioConfig.individualProjects)) return;
  for (const project of portfolioConfig.individualProjects) {
    // Não publicar cartões incompletos ou não autorizados para exibição.
    if (project?.visible !== true || !hasText(project.title)) continue;
    const card = makeElement('article', 'individual-card');
    const gallery = makeElement('div', 'media-gallery');
    gallery.hidden = true;
    const content = makeElement('div', 'project-content');
    content.append(makeElement('p', 'project-type', 'Projeto individual'), makeElement('h3', '', project.title.trim()));
    const detail = makeElement('dl', 'project-details');
    for (const [label, key] of [['Problema abordado', 'problem'], ['Solução', 'solution'], ['Minha contribuição', 'contribution']]) {
      if (!hasText(project[key])) continue;
      const line = makeElement('div');
      line.append(makeElement('dt', '', label), makeElement('dd', '', project[key].trim()));
      detail.append(line);
    }
    if (detail.childElementCount) content.append(detail);
    if (Array.isArray(project.technologies)) {
      const tags = makeElement('ul', 'tags');
      tags.setAttribute('aria-label', 'Tecnologias');
      for (const tech of project.technologies) if (hasText(tech)) tags.append(makeElement('li', '', tech.trim()));
      if (tags.childElementCount) content.append(tags);
    }
    const links = makeElement('div', 'project-links');
    const pending = makeElement('span', 'pending');
    pending.append(makeElement('i'), ' Publicação em breve');
    links.append(pending);
    content.append(links);
    card.append(gallery, content);
    grid.append(card);
    renderProjectLinks(links, project);
    if (project.publicationAuthorized === true) renderImages(gallery, project.images);
  }
  if (grid.childElementCount && section) section.hidden = false;
}
renderIndividualProjects();

/* Explorador de perfil — abas acessíveis com teclas de seta, Home e End. */
function setupProfileExplorer() {
  const tablist = document.querySelector('#profile-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  if (!tabs.length || panels.some(panel => !panel)) return;
  function selectTab(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(next, true);
    });
  });
  selectTab(0);
  tablist.hidden = false;
}
setupProfileExplorer();

/* Copiar endereço profissional (somente com API disponível). */
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');
const emailLink = document.querySelector('.email-link');
if (copyButton && copyStatus && emailLink && typeof navigator.clipboard?.writeText === 'function') {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
      copyStatus.textContent = 'E-mail copiado.';
    } catch {
      copyStatus.textContent = 'Não foi possível copiar. Selecione o endereço para copiar manualmente.';
    }
  });
}

/* Navegação responsiva, teclado e seção atual. */
const menu = document.querySelector('#menu');
const menuLabel = document.querySelector('#menu-label');
const links = document.querySelector('#links');
const nav = document.querySelector('.nav');
const header = document.querySelector('.site-header');
const readingProgress = document.querySelector('#reading-progress');
const compact = window.matchMedia('(max-width: 1060px)');

function closeMenu(restoreFocus = false) {
  if (!links.classList.contains('open')) return;
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menuLabel.textContent = 'Menu';
  if (restoreFocus) menu.focus();
}

menu.addEventListener('click', () => {
  if (links.classList.contains('open')) {
    closeMenu();
    return;
  }
  links.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menuLabel.textContent = 'Fechar';
});

links.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  const wasOpen = compact.matches && links.classList.contains('open');
  closeMenu();
  if (wasOpen) {
    const target = document.getElementById(anchor.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu(true);
});
document.addEventListener('click', event => {
  if (!nav.contains(event.target)) closeMenu();
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenu();
});
if (typeof compact.addEventListener === 'function') compact.addEventListener('change', () => closeMenu());
else compact.addListener(() => closeMenu());

const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
const sections = navAnchors.map(anchor => document.getElementById(anchor.hash.slice(1)));
let scheduled = false;
function updateCurrentSection() {
  scheduled = false;
  if (readingProgress) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.max(0, Math.min(1, window.scrollY / total)) : 0;
    readingProgress.style.transform = "scaleX(" + ratio + ")";
  }
  const threshold = header.offsetHeight + Math.min(180, window.innerHeight * .24);
  let current = 0;
  for (let i = 0; i < sections.length; i++) {
    if (sections[i]?.getBoundingClientRect().top <= threshold) current = i;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = sections.length - 1;
  navAnchors.forEach((anchor, index) => {
    if (index === current) anchor.setAttribute('aria-current', 'location');
    else anchor.removeAttribute('aria-current');
  });
}
function scheduleUpdate() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateCurrentSection);
  }
}
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate, { passive: true });
window.addEventListener('load', scheduleUpdate, { once: true });
// Mudanças de altura causadas por abas, detalhes ou mídias também atualizam a leitura.
if (typeof ResizeObserver === 'function') {
  const content = document.querySelector('main');
  if (content) new ResizeObserver(scheduleUpdate).observe(content);
}
updateCurrentSection();
