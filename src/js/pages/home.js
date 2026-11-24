import { getData } from '../api.js';
import { createBouquetCard, renderList } from '../components/cards.js';
import { createElement } from '../dom.js';

export function renderAbout(container, florist) {
  const services = createElement('ul', { className: 'about__list' });
  services.append(
    ...florist.services.map((service) => createElement('li', { text: service }))
  );
  container.replaceChildren(
    createElement('h1', { text: florist.name }),
    createElement('p', { className: 'about__lead', text: florist.description }),
    createElement('h2', { className: 'about__subtitle', text: 'Our services' }),
    services,
    createElement('p', { text: `Opening hours: ${florist.hours}` })
  );
}

export async function initHome() {
  const [florist, bouquets] = await Promise.all([
    getData('florist'),
    getData('bouquets')
  ]);
  renderAbout(document.getElementById('about'), florist);
  renderList(document.getElementById('featured'), bouquets.slice(0, 3), createBouquetCard);
}
