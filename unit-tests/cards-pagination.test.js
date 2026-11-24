import {
  createBouquetCard,
  createFlowerCard,
  createGalleryItem,
  renderList
} from '../src/js/components/cards.js';
import { renderPagination } from '../src/js/components/pagination.js';

describe('cards', () => {
  test('flower card shows name, type, color and price', () => {
    const card = createFlowerCard({
      name: 'Red Rose',
      type: 'Rose',
      color: 'Red',
      price: 2.5,
      image: 'a.svg'
    });
    expect(card.querySelector('.card__title').textContent).toBe('Red Rose');
    expect(card.querySelector('.card__meta').textContent).toBe('Rose · Red');
    expect(card.querySelector('.card__price').textContent).toBe('$2.50');
    expect(card.querySelector('img').getAttribute('alt')).toBe('Red Rose');
  });

  test('bouquet card shows description and composition', () => {
    const card = createBouquetCard({
      name: 'Romance',
      description: 'Nice',
      composition: '11 roses',
      price: 38,
      image: 'b.svg'
    });
    const meta = card.querySelectorAll('.card__meta');
    expect(meta[0].textContent).toBe('Nice');
    expect(meta[1].textContent).toBe('Includes: 11 roses');
    expect(card.querySelector('.card__price').textContent).toBe('$38.00');
  });

  test('gallery item has an image and a caption', () => {
    const item = createGalleryItem({ name: 'Daisy', image: 'd.svg' });
    expect(item.tagName).toBe('FIGURE');
    expect(item.querySelector('.gallery__image')).not.toBeNull();
    expect(item.querySelector('figcaption').textContent).toBe('Daisy');
  });
});

describe('renderList', () => {
  test('renders all items', () => {
    const container = document.createElement('div');
    renderList(container, [1, 2, 3], (n) => {
      const el = document.createElement('span');
      el.textContent = n;
      return el;
    });
    expect(container.children).toHaveLength(3);
  });

  test('shows a message for an empty list', () => {
    const container = document.createElement('div');
    renderList(container, [], () => document.createElement('span'));
    expect(container.textContent).toBe('Nothing found.');
  });
});

describe('renderPagination', () => {
  test('renders nothing for one page', () => {
    const container = document.createElement('nav');
    renderPagination(container, 1, 1, jest.fn());
    expect(container.children).toHaveLength(0);
  });

  test('renders previous, page and next buttons', () => {
    const container = document.createElement('nav');
    renderPagination(container, 3, 2, jest.fn());
    expect(container.children).toHaveLength(5);
    const active = container.querySelector('.pagination__button--active');
    expect(active.textContent).toBe('2');
    expect(active.getAttribute('aria-current')).toBe('page');
  });

  test('disables previous on the first page and next on the last', () => {
    const container = document.createElement('nav');
    renderPagination(container, 3, 1, jest.fn());
    expect(container.firstChild.disabled).toBe(true);
    renderPagination(container, 3, 3, jest.fn());
    expect(container.lastChild.disabled).toBe(true);
  });

  test('calls onChange with the page number', () => {
    const container = document.createElement('nav');
    const onChange = jest.fn();
    renderPagination(container, 3, 1, onChange);
    container.children[3].click();
    expect(onChange).toHaveBeenCalledWith(3);
    container.lastChild.click();
    expect(onChange).toHaveBeenCalledWith(2);
  });
});
