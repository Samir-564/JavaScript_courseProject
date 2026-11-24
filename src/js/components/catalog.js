import { getData } from '../api.js';
import { fillSelect } from '../dom.js';
import {
  filterByField,
  paginate,
  parseSort,
  searchItems,
  sortItems,
  uniqueValues
} from '../utils.js';
import { renderList } from './cards.js';
import { renderPagination } from './pagination.js';

export function getVisibleItems(items, state, config) {
  const filtered = filterByField(items, config.filterField, state.filter);
  const found = searchItems(filtered, state.query, config.searchKeys);
  const { key, direction } = parseSort(state.sort);
  return sortItems(found, key, direction);
}

export async function initCatalog(config) {
  const perPage = config.perPage || 10;
  const search = document.getElementById('catalog-search');
  const filter = document.getElementById('catalog-filter');
  const sort = document.getElementById('catalog-sort');
  const list = document.getElementById('catalog-list');
  const pagination = document.getElementById('catalog-pagination');
  const count = document.getElementById('catalog-count');
  const content = document.getElementById('content');

  const items = await getData(config.dataName);

  if (filter) {
    const values = uniqueValues(items, config.filterField);
    fillSelect(filter, values.map((value) => ({ value, label: value })));
  }

  const state = {
    query: '',
    filter: 'all',
    sort: sort.value,
    page: 1
  };

  function render() {
    const visible = getVisibleItems(items, state, config);
    const pageData = paginate(visible, state.page, perPage);
    state.page = pageData.page;
    renderList(list, pageData.items, config.createCard);
    renderPagination(pagination, pageData.totalPages, pageData.page, (page) => {
      state.page = page;
      render();
      content.scrollTop = 0;
    });
    count.textContent = `${visible.length} found`;
  }

  search.addEventListener('input', () => {
    state.query = search.value;
    state.page = 1;
    render();
  });

  if (filter) {
    filter.addEventListener('change', () => {
      state.filter = filter.value;
      state.page = 1;
      render();
    });
  }

  sort.addEventListener('change', () => {
    state.sort = sort.value;
    state.page = 1;
    render();
  });

  render();
}
