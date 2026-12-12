const base = document.currentScript.src;

const links = [
  ['Home', '../home.html'],
  ['Playground', '../playground.html'],
  ['Blog', '../blog.html'],
  ['Projects', '../projects.html'],
];

class NavBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<nav class="card-row" style="display:flex; gap:8px; justify-content:flex-end;">
      <button type="button" class="arrow-button" style="margin-right:auto;">
      <span>Sezium</span>
      </button>
      ${links.map(([nome, url]) =>
        `<button type="button" class="button" style="flex:none;" data-href="${new URL(url, base)}" onclick="location.href=this.dataset.href">${nome}</button>`
      ).join('')}
      </nav>`;
  }
}

customElements.define('nav-bar', NavBar);
