async function read(path) {
  const response = await fetch(`playground/${path}`);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
}

const clean = (name) => name.replace(/^\d+-/, '');
const words = (name) => clean(name).replaceAll('-', ' ');
const title = (name) => words(name).replace(/^./, (letter) => letter.toUpperCase());

const cardTitles = (html) =>
  [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('play-card')]
    .map((card) => card.title || 'untitled');

async function loadEntry(folder, file) {
  const entry = { id: `${clean(folder)}/${clean(file)}`, title: title(file), cards: [] };
  try {
    entry.html = await read(`${folder}/${file}.html`);
    entry.cards = cardTitles(entry.html);
  } catch (error) {
    entry.error = error.message;
  }
  return entry;
}

export async function loadCategories() {
  const index = JSON.parse(await read('index.json'));
  return Promise.all(Object.entries(index).map(async ([folder, files]) => ({
    name: words(folder),
    entries: await Promise.all(files.map((file) => loadEntry(folder, file))),
  })));
}
