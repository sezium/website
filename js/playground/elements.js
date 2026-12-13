import { element } from './dom.js';

customElements.define('play-card', class extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild?.classList.contains('card')) return;
    const title = this.title || '⚠ Add title="..." to this play-card';
    this.removeAttribute('title');

    const footers = [...this.querySelectorAll(':scope > footer')];
    footers.forEach((footer) => {
      footer.className = 'card-footer';
      footer.remove();
    });
    const warnings = footers.length > 1 ? ['⚠ Use only one <footer> per card.'] : [];

    this.append(element('div', { className: 'card' },
      element('h2', { className: 'card-title', textContent: title }),
      element('div', { className: 'card-content' }, ...this.childNodes),
      ...footers,
      ...warnings,
    ));
  }
});

const names = Object.getOwnPropertyNames(Math);
const scale = (min, max, size) => (value) => ((value - min) / (max - min || 1)) * size;

customElements.define('math-plot', class extends HTMLElement {
  connectedCallback() {
    const from = Number(this.getAttribute('from') ?? -5);
    const to = Number(this.getAttribute('to') ?? 5);
    const f = new Function(...names, 'x', `return ${this.getAttribute('fn')}`);
    const points = Array.from({ length: 201 }, (_, i) => {
      const x = from + ((to - from) * i) / 200;
      return [x, f(...names.map((name) => Math[name]), x)];
    }).filter(([, y]) => Number.isFinite(y));

    const ys = points.map(([, y]) => y);
    const px = scale(from, to, 600);
    const up = scale(Math.min(0, ...ys), Math.max(0, ...ys), 180);
    const py = (y) => 190 - up(y);

    this.innerHTML = `<svg viewBox="0 0 600 200" role="img" fill="none">
      <path d="M0 ${py(0)}H600 M${px(0)} 0V200" stroke="var(--gray)"/>
      <polyline points="${points.map(([x, y]) => `${px(x)},${py(y)}`).join(' ')}"
                stroke="var(--link)" stroke-width="2"/>
    </svg>`;
  }
});
