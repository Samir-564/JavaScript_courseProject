import { createElement, createImage } from '../dom.js';
import { formatPrice } from '../utils.js';

export function createFlowerCard(flower) {
  const card = createElement('article', { className: 'card' });
  const body = createElement('div', { className: 'card__body' });
  body.append(
    createElement('h3', { className: 'card__title', text: flower.name }),
    createElement('p', {
      className: 'card__meta',
      text: `${flower.type} · ${flower.color}`
    }),
    createElement('p', { className: 'card__price', text: formatPrice(flower.price) })
  );
  card.append(createImage(flower.image, flower.name, 'card__image'), body);
  return card;
}

export function createBouquetCard(bouquet) {
  const card = createElement('article', { className: 'card' });
  const body = createElement('div', { className: 'card__body' });
  body.append(
    createElement('h3', { className: 'card__title', text: bouquet.name }),
    createElement('p', { className: 'card__meta', text: bouquet.description }),
    createElement('p', {
      className: 'card__meta',
      text: `Includes: ${bouquet.composition}`
    }),
    createElement('p', { className: 'card__price', text: formatPrice(bouquet.price) })
  );
  card.append(createImage(bouquet.image, bouquet.name, 'card__image'), body);
  return card;
}

export function createGalleryItem(item) {
  const figure = createElement('figure', { className: 'gallery__item' });
  figure.append(
    createImage(item.image, item.name, 'gallery__image'),
    createElement('figcaption', { className: 'gallery__caption', text: item.name })
  );
  return figure;
}

export function renderList(container, items, createItem) {
  if (items.length === 0) {
    container.replaceChildren(
      createElement('p', {
        className: 'message message--empty',
        text: 'Nothing found.'
      })
    );
    return;
  }
  container.replaceChildren(...items.map(createItem));
}
