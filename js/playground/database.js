async function read(path) {
  const response = await fetch(`playground/${path}`);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
}

const cardTitles = (html) =>
  [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('play-card')]
    .map((card) => card.title || 'untitled');

async function loadEntry(id, title) {
  try {
    const html = await read(`${id}.html`);
    return { id, title, html, cards: cardTitles(html) };
  } catch (error) {
    return { id, title, error: error.message, cards: [] };
  }
}

export async function loadCategories() {
  const index = JSON.parse(await read('index.json'));
  return Promise.all(Object.entries(index).map(async ([name, files]) => ({
    name,
    entries: await Promise.all(
      Object.entries(files).map(([file, title]) => loadEntry(`${name}/${file}`, title)),
    ),
  })));
}
