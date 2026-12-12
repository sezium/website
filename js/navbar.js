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
        ${links.map(([nome, url]) =>
          `<a href="${new URL(url, base)}"><button class="button">${nome}</button></a>`
        ).join('')}
      </nav>`;
  }
}

customElements.define('nav-bar', NavBar);
