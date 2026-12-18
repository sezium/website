import { loadCategories } from './database.js';
import { element } from './dom.js';
import './elements.js';

const tree = document.querySelector('#tree .card-content');
const view = document.getElementById('entry');
const entries = new Map();

const folder = (label, ...children) =>
  element('details', {}, element('summary', { textContent: label }), ...children);

function entryNode(entry) {
  const links = entry.cards.map((title, i) =>
    element('a', { textContent: title, href: `#${entry.id}/${i}` }));
  const node = folder(entry.title, ...(entry.error ? [entry.error] : links));
  if (!entry.error) entries.set(entry.id, { ...entry, node });
  return node;
}

function openRandomCard() {
  const links = [...tree.querySelectorAll('a')];
  location.replace(links[Math.floor(Math.random() * links.length)].hash);
}

function show() {
  const [category, file, card] = location.hash.slice(1).split('/');
  if (category === 'random') return openRandomCard();
  const entry = entries.get(`${category}/${file}`) ?? entries.values().next().value;
  if (!entry) return;

  view.innerHTML = entry.html;
  view.querySelectorAll('pre code').forEach((code) => window.hljs?.highlightElement(code));
  window.renderMathInElement?.(view, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
    ],
  });

  entry.node.open = entry.node.parentElement.open = true;
  tree.querySelectorAll('a').forEach((a) =>
    a.toggleAttribute('aria-current', a.hash === location.hash));
  view.querySelectorAll('play-card')[card]?.scrollIntoView();
}

const goUp = document.querySelector('.go-up');
const bottomMargin = () => parseFloat(getComputedStyle(document.body).marginBottom);
const updateGoUp = () => {
  goUp.hidden = view.getBoundingClientRect().bottom + scrollY + bottomMargin() <= innerHeight;
};
new ResizeObserver(updateGoUp).observe(document.documentElement);
new ResizeObserver(updateGoUp).observe(document.body);

try {
  const categories = await loadCategories();
  tree.append(...categories.map(({ name, entries }) => folder(name, ...entries.map(entryNode))));
  addEventListener('hashchange', show);
  show();
} catch (error) {
  view.textContent = `Could not load entries (${error.message}). Serve the site over HTTP.`;
}
