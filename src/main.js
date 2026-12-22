import { layers, projects } from './data.js';

const base = import.meta.env.BASE_URL;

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
  return el('ol', { class: 'flow', 'aria-label': `How ${p.title} works` },
    ...p.flow.map((s) => el('li', { class: s.layer }, el('strong', {}, s.title), el('span', {}, s.text))));
}

function projectView(p, index) {
  return el('article', { class: `project${index === 0 ? ' project-lead' : ''}` },
    projectVisual(p),
    el('div', { class: 'project-copy' },
      el('h3', {}, p.title),
      el('p', { class: 'summary' }, p.summary),
      el('p', {}, p.detail),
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
document.querySelector('#layer-list').append(...layers.map((l) =>
  el('div', { class: `layer ${l.id}`, id: `skill-${l.id}` },
    el('div', {}, el('h3', {}, l.name), el('p', {}, l.role)),
    el('ul', {}, ...l.skills.map((s) => el('li', {}, s))))));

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
const labels = layers.map((l) => el('li', { class: l.id }, el('strong', {}, l.short ?? l.name), el('span', {}, l.role)));
document.querySelector('#stack-labels').append(...labels);

const listNames = new Intl.ListFormat('en', { type: 'conjunction' });
let stack = null;
let picked = null;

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
  button.addEventListener('click', () => pick(project));
  return button;
}));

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
  const stage = explore.querySelector('.explore-stage');
  const update = () => {
    // Without a pinned stage (reduced motion, very short screens) show it open.
    if (getComputedStyle(stage).position !== 'sticky') {
      stack.setOpen(1);
      return;
    }
    const travel = explore.offsetHeight - innerHeight;
    // Fully open at 70% of the scroll, leaving time to look at it.
    stack.setOpen(-explore.getBoundingClientRect().top / (travel * 0.7));
  };
  if (!still) {
    document.querySelector('#stack-hint').textContent = 'Scroll to take it apart, or pick a project to see the layers I worked with.';
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
  }
  update();
  pick(picked);
}

// Load Three.js only when the visitor gets close to the section.
new IntersectionObserver(([entry], self) => {
  if (!entry.isIntersecting) return;
  self.disconnect();
  startStack();
}, { rootMargin: '600px 0px' }).observe(explore);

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

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const invalid = Object.keys(checks).filter((name) => !validate(name));
  if (invalid.length) {
    success.replaceChildren();
    form.elements[invalid[0]].focus();
    return;
  }
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const mail = `mailto:henreaidenrysaludo16@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${name.trim()}`)}&body=${encodeURIComponent(`${message.trim()}\n\n${name.trim()}\n${email.trim()}`)}`;
  // The form has no mail server yet, so say so and offer a way that really sends.
  success.replaceChildren(
    el('strong', {}, `Success! Thanks, ${name.trim()}.`),
    el('p', {}, 'Your form is complete. This site does not deliver messages yet, so please send it from your email app.'),
    el('a', { class: 'text-link', href: mail }, 'Open it in my email app'));
  form.reset();
  success.focus();
});
