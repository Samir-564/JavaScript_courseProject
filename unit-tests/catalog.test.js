import { createFlowerCard } from '../src/js/components/cards.js';
import { getVisibleItems, initCatalog } from '../src/js/components/catalog.js';
import { mockFetchWithData, readData } from './helpers.js';

const config = {
  dataName: 'flowers',
  createCard: createFlowerCard,
  filterField: 'type',
  searchKeys: ['name', 'type', 'color']
};

function setupDom(withFilter = true) {
  document.body.innerHTML = `
    <div id="content">
      <input id="catalog-search">
      ${withFilter ? '<select id="catalog-filter"><option value="all">All</option></select>' : ''}
      <select id="catalog-sort">
        <option value="name-asc">Name</option>
        <option value="price-desc">Price</option>
      </select>
      <p id="catalog-count"></p>
      <div id="catalog-list"></div>
      <nav id="catalog-pagination"></nav>
    </div>`;
}

function type(input, value) {
  input.value = value;
  input.dispatchEvent(new Event('input'));
}

function choose(select, value) {
  select.value = value;
  select.dispatchEvent(new Event('change'));
}

describe('getVisibleItems', () => {
  const flowers = readData('flowers');

  test('filters, searches and sorts together', () => {
    const state = { query: 'red', filter: 'Rose', sort: 'price-desc', page: 1 };
    const result = getVisibleItems(flowers, state, config);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Red Rose');
  });

  test('sorts by name when nothing is filtered', () => {
    const state = { query: '', filter: 'all', sort: 'name-asc', page: 1 };
    const result = getVisibleItems(flowers, state, config);
    expect(result).toHaveLength(flowers.length);
    expect(result[0].name).toBe('Anthurium');
  });
});

describe('initCatalog', () => {
  beforeEach(() => {
    mockFetchWithData();
    setupDom();
  });

  test('shows 10 items on the first page and 3 pages', async () => {
    await initCatalog(config);
    expect(document.getElementById('catalog-list').children).toHaveLength(10);
    expect(document.getElementById('catalog-pagination').children).toHaveLength(5);
    expect(document.getElementById('catalog-count').textContent).toBe('24 found');
  });

  test('fills the filter with unique types', async () => {
    await initCatalog(config);
    const options = document.getElementById('catalog-filter').options;
    expect(options).toHaveLength(7);
  });

  test('goes to another page', async () => {
    await initCatalog(config);
    document.getElementById('catalog-pagination').children[3].click();
    expect(document.getElementById('catalog-list').children).toHaveLength(4);
  });

  test('searches by text and goes back to page 1', async () => {
    await initCatalog(config);
    document.getElementById('catalog-pagination').children[2].click();
    type(document.getElementById('catalog-search'), 'rose');
    expect(document.getElementById('catalog-list').children).toHaveLength(4);
    expect(document.getElementById('catalog-count').textContent).toBe('4 found');
    expect(document.getElementById('catalog-pagination').children).toHaveLength(0);
  });

  test('filters by type', async () => {
    await initCatalog(config);
    choose(document.getElementById('catalog-filter'), 'Lily');
    expect(document.getElementById('catalog-list').children).toHaveLength(3);
  });

  test('sorts by price', async () => {
    await initCatalog(config);
    choose(document.getElementById('catalog-sort'), 'price-desc');
    const first = document.querySelector('.card__title');
    expect(first.textContent).toBe('Orchid');
  });

  test('shows a message when nothing is found', async () => {
    await initCatalog(config);
    type(document.getElementById('catalog-search'), 'zzz');
    expect(document.getElementById('catalog-list').textContent).toBe('Nothing found.');
  });

  test('works without a filter control', async () => {
    setupDom(false);
    await initCatalog({ ...config, filterField: undefined });
    expect(document.getElementById('catalog-list').children).toHaveLength(10);
  });
});
