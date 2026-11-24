import { initBouquets } from '../src/js/pages/bouquets.js';
import { initContacts, renderContacts } from '../src/js/pages/contacts.js';
import { initFlowers } from '../src/js/pages/flowers.js';
import { initGallery } from '../src/js/pages/gallery.js';
import { initHome, renderAbout } from '../src/js/pages/home.js';
import { mockFetchWithData, readData } from './helpers.js';

const florist = readData('florist');

const catalogDom = `
  <div id="content">
    <input id="catalog-search">
    <select id="catalog-filter"></select>
    <select id="catalog-sort"><option value="name-asc">Name</option></select>
    <p id="catalog-count"></p>
    <div id="catalog-list"></div>
    <nav id="catalog-pagination"></nav>
  </div>`;

beforeEach(() => {
  mockFetchWithData();
});

describe('home page', () => {
  test('renderAbout shows name, description, services and hours', () => {
    const container = document.createElement('article');
    renderAbout(container, florist);
    expect(container.querySelector('h1').textContent).toBe('Bloom House');
    expect(container.querySelectorAll('li')).toHaveLength(4);
    expect(container.textContent).toContain('Opening hours');
  });

  test('initHome shows the florist and 3 popular bouquets', async () => {
    document.body.innerHTML = '<article id="about"></article><div id="featured"></div>';
    await initHome();
    expect(document.querySelector('#about h1').textContent).toBe('Bloom House');
    expect(document.querySelectorAll('#featured .card')).toHaveLength(3);
  });
});

describe('catalog pages', () => {
  test('flowers page shows the first 10 flowers', async () => {
    document.body.innerHTML = catalogDom;
    await initFlowers();
    expect(document.querySelectorAll('#catalog-list .card')).toHaveLength(10);
  });

  test('bouquets page shows all 8 bouquets', async () => {
    document.body.innerHTML = catalogDom;
    await initBouquets();
    expect(document.querySelectorAll('#catalog-list .card')).toHaveLength(8);
  });
});

describe('gallery page', () => {
  test('shows bouquets and flowers', async () => {
    document.body.innerHTML = '<div id="gallery"></div>';
    await initGallery();
    expect(document.querySelectorAll('.gallery__item')).toHaveLength(32);
  });
});

describe('contacts page', () => {
  test('renderContacts lists the contact details', () => {
    const list = document.createElement('ul');
    renderContacts(list, florist);
    expect(list.children).toHaveLength(4);
    expect(list.textContent).toContain(florist.email);
  });

  test('initContacts fills the details and the map', async () => {
    document.body.innerHTML = '<ul id="contacts-info"></ul><iframe id="contacts-map"></iframe>';
    await initContacts();
    expect(document.querySelectorAll('#contacts-info li')).toHaveLength(4);
    expect(document.getElementById('contacts-map').getAttribute('src')).toBe(florist.mapUrl);
  });
});
