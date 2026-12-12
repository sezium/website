const base = document.currentScript.src;

const links = [
  ['Home', '../home.html'],
  ['Playground', '../playground.html'],
  ['Blog', '../blog.html'],
  ['Projects', '../projects.html'],
];

class NavBar extends HTMLElement {
  connectedCallback() {
    this.style.display = 'block';
    this.innerHTML = `
<div class="card">
  <div class="card-footer" style="display:flex; margin:0;">
    <nav class="card-row" style="gap:8px;">
      <!-- <button type="button" class="arrow-button" data-href="${new URL('../home.html', base)}" onclick="location.href=this.dataset.href"> -->
      <button type="button" class="arrow-button" data-href="${new URL('../home.html', base)}">
        <span>Sezium</span>
      </button>

      <div style="flex:1;"></div>

      ${links.map(([nome, url]) =>
        `<button type="button" class="button" style="flex:none;" data-href="${new URL(url, base)}" onclick="location.href=this.dataset.href">${nome}</button>`
      ).join('')}
    </nav>
  </div>
</div>`;
  }
}

customElements.define('nav-bar', NavBar);
