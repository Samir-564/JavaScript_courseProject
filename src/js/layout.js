import { getData } from './api.js';
import { createElement } from './dom.js';
import { initSlider } from './components/slider.js';
import {
  buildTrail,
  initBurger,
  renderBreadcrumbs,
  renderMenu
} from './components/navigation.js';

export function renderFooter(container, florist) {
  const year = new Date().getFullYear();
  container.replaceChildren(
    createElement('p', {
      className: 'footer__item',
      text: `© ${year} ${florist.name}`
    }),
    createElement('p', { className: 'footer__item', text: florist.address }),
    createElement('p', { className: 'footer__item', text: florist.phone })
  );
}

export async function initLayout(currentFile) {
  const [menu, slides, florist] = await Promise.all([
    getData('menu'),
    getData('slides'),
    getData('florist')
  ]);
  const nav = document.getElementById('main-nav');
  renderMenu(nav, menu, currentFile);
  renderBreadcrumbs(
    document.getElementById('breadcrumbs'),
    buildTrail(menu, currentFile)
  );
  initSlider(document.getElementById('slider'), slides);
  renderFooter(document.getElementById('footer'), florist);
  initBurger(document.getElementById('burger'), nav);
}
