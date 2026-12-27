import { contact, github, layers, projects } from './data.js';

const base = import.meta.env.BASE_URL;
let stack = null; // the 3D stack, once it has loaded

/** Small element builder. Text is always set as text, never as HTML. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter(Boolean));
  return node;
}

const layerById = Object.fromEntries(layers.map((l) => [l.id, l]));

function projectVisual(p) {
  if (p.images) {
    const { desktop, phone } = p.images;
    return el('div', { class: 'shots' },
      el('img', { class: 'shot-desktop', src: base + desktop.src, alt: desktop.alt, width: desktop.width, height: desktop.height, loading: 'lazy' }),
      phone && el('img', { class: 'shot-phone', src: base + phone.src, alt: phone.alt, width: phone.width, height: phone.height, loading: 'lazy' }));
  }
  if (p.phones) {
    return el('div', { class: 'phones', role: 'group', 'aria-label': `${p.title} screens` },
      ...p.phones.map((s) => el('img', { src: base + s.src, alt: s.alt, width: s.width, height: s.height, loading: 'lazy' })));
  }
  return el('ol', { class: 'flow', 'aria-label': `How ${p.title} works` },
    ...p.flow.map((s) => el('li', { class: s.layer }, el('strong', {}, s.title), el('span', {}, s.text))));
}

function projectView(p, index) {
  return el('article', { class: `project${index === 0 ? ' project-lead' : ''}` },
    projectVisual(p),
    el('div', { class: 'project-copy' },
      el('h3', {}, p.title),
      el('p', { class: 'summary' }, p.summary),
      el('details', { class: 'more' }, el('summary', {}, `More about ${p.title}`), el('p', {}, p.detail)),
      el('ul', { class: 'tabs', 'aria-label': 'Layers used' },
        ...p.layers.map((id) => el('li', { class: id }, layerById[id].short ?? layerById[id].name))),
      el('dl', {},
        el('div', {}, el('dt', {}, 'Role'), el('dd', {}, p.role)),
        el('div', {}, el('dt', {}, 'Built with'), el('dd', {}, p.tech.join(', ')))),
      p.links.length > 0 && el('p', { class: 'project-links' },
        ...p.links.map((l) => el('a', { class: 'text-link', href: l.href, target: '_blank', rel: 'noopener' }, l.label))),
      p.note && el('p', { class: 'note' }, p.note)));
}

document.querySelector('#project-list').append(...projects.map(projectView));

// Phones get a shorter list: the extra paragraph folds away and the app screens swipe sideways.
const narrow = matchMedia('(max-width: 860px)');
const swipes = matchMedia('(max-width: 560px)');
function fitProjects() {
  document.querySelectorAll('.more').forEach((d) => { d.open = !narrow.matches; });
  document.querySelectorAll('.phones').forEach((row) => {
    if (swipes.matches) row.tabIndex = 0; // lets a keyboard scroll the row
    else row.removeAttribute('tabindex');
  });
}
narrow.addEventListener('change', fitProjects);
swipes.addEventListener('change', fitProjects);
fitProjects();

document.querySelector('#layer-list').append(...layers.map((l) =>
  el('div', { class: `layer ${l.id}`, id: `skill-${l.id}` },
    el('div', {}, el('h3', {}, l.name), el('p', {}, l.role)),
    el('ul', {}, ...l.skills.map((s) => el('li', {}, s))))));

// Dark mode: light by default, and the visitor's choice is saved.
const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const isDark = () => root.dataset.theme === 'dark';

function showTheme() {
  themeToggle.setAttribute('aria-pressed', String(isDark()));
  document.querySelector('meta[name="theme-color"]').content = isDark() ? '#0f1122' : '#f3f5fc';
  stack?.setDark(isDark());
}

themeToggle.addEventListener('click', () => {
  if (isDark()) delete root.dataset.theme;
  else root.dataset.theme = 'dark';
  try { localStorage.setItem('theme', isDark() ? 'dark' : 'light'); } catch { /* storage is blocked: the choice lasts for this visit */ }
  showTheme();
});

// GitHub: the list is always there; live details are added when GitHub answers.
const repoList = document.querySelector('#repo-list');
const repoRows = new Map(github.repos.map((repo) => {
  const meta = el('span', { class: 'repo-meta' });
  repoList.append(el('li', {},
    el('a', { class: 'text-link', href: `https://github.com/${github.user}/${repo.name}`, target: '_blank', rel: 'noopener' }, repo.name),
    el('span', {}, repo.text), meta));
  return [repo.name, meta];
}));

async function loadRepos() {
  const key = 'github-repos';
  const hour = 60 * 60 * 1000;
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(key)); } catch { /* ignore */ }
  let repos = saved && Date.now() - saved.time < hour ? saved.repos : null;
  if (!repos) {
    const response = await fetch(`https://api.github.com/users/${github.user}/repos?per_page=100&sort=pushed`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    repos = (await response.json()).map(({ name, language, pushed_at }) => ({ name, language, pushed_at }));
    try { sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), repos })); } catch { /* ignore */ }
  }
  const date = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric' });
  for (const repo of repos) {
    const meta = repoRows.get(repo.name);
    if (meta) meta.textContent = [repo.language, `updated ${date.format(new Date(repo.pushed_at))}`].filter(Boolean).join(', ');
  }
}

new IntersectionObserver(([entry], self) => {
  if (!entry.isIntersecting) return;
  self.disconnect();
  loadRepos().catch((error) => console.info('Live GitHub details are unavailable.', error));
}, { rootMargin: '800px 0px' }).observe(repoList);

// Highlight the section being read in the navigation.
const navLinks = [...document.querySelectorAll('.site-header nav a')];
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const a of navLinks) {
      if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main > section').forEach((s) => observer.observe(s));

// The stack: labels and project picker work on their own; 3D is added on top.
const explore = document.querySelector('#stack');
const stackView = document.querySelector('#stack-view');
const picker = document.querySelector('#stack-picker');
const status = document.querySelector('#stack-status');
const toggle = document.querySelector('#stack-toggle');
const labels = layers.map((l) => el('li', { class: l.id }, el('strong', {}, l.short ?? l.name), el('span', {}, l.role)));
document.querySelector('#stack-labels').append(...labels);

const listNames = new Intl.ListFormat('en', { type: 'conjunction' });
let picked = null;
let opened = false;

function pick(project) {
  picked = project;
  const chosen = [...picker.children].find((b) => b.textContent === (project?.title ?? 'All layers'));
  picker.scrollTo({ left: chosen.offsetLeft - picker.clientWidth / 3 });
  for (const b of picker.children) b.setAttribute('aria-pressed', String(b.textContent === (project?.title ?? 'All layers')));
  labels.forEach((node, i) => node.classList.toggle('is-dim', Boolean(project) && !project.layers.includes(layers[i].id)));
  status.textContent = project
    ? `${project.title} uses ${listNames.format(project.layers.map((id) => (layerById[id].short ?? layerById[id].name).toLowerCase()))}.`
    : '';
  stack?.setActive(project ? project.layers : null);
}

picker.append(...[null, ...projects].map((project) => {
  const button = el('button', { type: 'button', 'aria-pressed': String(!project) }, project?.title ?? 'All layers');
  button.addEventListener('click', () => {
    pick(project);
    setOpened(true);
  });
  return button;
}));

// Opening is always a click or tap, so scrolling only ever scrolls the page.
function setOpened(value) {
  opened = value;
  toggle.textContent = opened ? 'Put it back together' : 'Take it apart';
  stack?.setOpen(opened);
}

function toggleStack() {
  if (opened && picked) pick(null); // a closed stack has no layers to highlight
  setOpened(!opened);
}

toggle.addEventListener('click', toggleStack);
stackView.querySelector('canvas').addEventListener('click', toggleStack);

async function startStack() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const { createStack } = await import('./stack3d.js');
    stack = createStack({ canvas: stackView.querySelector('canvas'), labels, order: layers.map((l) => l.id), still });
  } catch (error) {
    console.info('3D is unavailable, showing the flat stack instead.', error);
    return;
  }
  explore.classList.add('is-3d');
  stack.setDark(isDark());
  stack.setActive(picked?.layers ?? null);
  stack.setOpen(opened);
}

// Load Three.js only when the visitor gets close to the section.
new IntersectionObserver(([entry], self) => {
  if (!entry.isIntersecting) return;
  self.disconnect();
  startStack();
}, { rootMargin: '600px 0px' }).observe(explore);

showTheme();

// Contact form
const form = document.querySelector('#contact-form');
const success = document.querySelector('#form-success');
const checks = {
  name: (v) => (v ? '' : 'Enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email, like name@example.com.'),
  message: (v) => (v.length >= 10 ? '' : 'Write a message of at least 10 characters.'),
};

function validate(name) {
  const input = form.elements[name];
  const error = checks[name](input.value.trim());
  input.setAttribute('aria-invalid', String(Boolean(error)));
  document.querySelector(`#e-${name}`).textContent = error;
  return !error;
}

form.addEventListener('input', (e) => {
  if (e.target.getAttribute('aria-invalid') === 'true') validate(e.target.name);
  success.replaceChildren();
});

const submitButton = form.querySelector('button[type=submit]');
let sending = false;

async function deliver({ name, email, message, botcheck }) {
  if (!contact.accessKey) throw new Error('No form access key is set');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: contact.accessKey,
      subject: `Portfolio message from ${name}`,
      name, email, message,
      ...(botcheck && { botcheck: true }), // only a bot can tick the hidden box
    }),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(`Form service answered ${response.status}`);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (sending) return;
  const invalid = Object.keys(checks).filter((name) => !validate(name));
  if (invalid.length) {
    success.replaceChildren();
    form.elements[invalid[0]].focus();
    return;
  }
  const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
  sending = true;
  submitButton.setAttribute('aria-disabled', 'true');
  submitButton.textContent = 'Sending...';
  success.replaceChildren();
  try {
    await deliver(data);
    success.replaceChildren(
      el('strong', {}, `Success! Thanks, ${data.name}.`),
      el('p', {}, 'Your message is on its way to my inbox.'));
    form.reset();
  } catch (error) {
    // Keep what they typed, and offer a way that does not need the service.
    console.info('The message was not sent.', error);
    const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio message from ${data.name}`)}&body=${encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)}`;
    success.replaceChildren(
      el('strong', {}, 'Your message was not sent.'),
      el('p', {}, 'What you wrote is still in the form. Try again in a moment, or send it by email instead.'),
      el('a', { class: 'text-link', href: mail }, 'Open it in my email app'));
  } finally {
    sending = false;
    submitButton.removeAttribute('aria-disabled');
    submitButton.textContent = 'Submit message';
    success.focus();
  }
});
