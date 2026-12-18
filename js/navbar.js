const PAGES = {
  Home: './',
  Playground: 'playground.html',
  Blog: 'blog.html',
  Projects: 'projects.html',
};
const root = new URL('..', document.currentScript.src);

const url = (page) => new URL(page, root);

const button = ([name, page]) =>
  `<button type="button" class="button" data-href="${url(page)}">${name}</button>`;

customElements.define('nav-bar', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="card"><div class="card-footer"><nav class="card-row">
      <a href="${url('playground.html#random')}" class="arrow-button"
         style="text-decoration: none;"
         title="Open a random card">
        Random
      </a>
        <div class="nav-links">${Object.entries(PAGES).map(button).join('')}</div>
      </nav></div></div>`;
    this.onclick = ({ target }) => {
      const href = target.closest('[data-href]')?.dataset.href;
      if (href) location.href = href;
    };
  }
});
