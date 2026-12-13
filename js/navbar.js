const PAGES = {
  Home: 'home.html',
  Playground: 'playground.html',
  Blog: 'blog.html',
  Projects: 'projects.html',
};
const root = new URL('..', document.currentScript.src);

const button = ([name, page]) =>
  `<button type="button" class="button" data-href="${new URL(page, root)}">${name}</button>`;

customElements.define('nav-bar', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="card"><div class="card-footer"><nav class="card-row">
        <button type="button" class="arrow-button"><span>Sezium</span></button>
        <div class="spacer"></div>
        ${Object.entries(PAGES).map(button).join('')}
      </nav></div></div>`;
    this.onclick = ({ target }) => {
      const href = target.closest('[data-href]')?.dataset.href;
      if (href) location.href = href;
    };
  }
});
