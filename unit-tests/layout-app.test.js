import { bootstrap, pages } from '../src/js/app.js';
import { AppError } from '../src/js/errors.js';
import { initLayout, renderFooter } from '../src/js/layout.js';
import { mockFetchWithData, readData } from './helpers.js';

function setupLayoutDom() {
  document.body.innerHTML = `
    <div id="slider"></div>
    <button id="burger"></button>
    <nav id="main-nav"></nav>
    <nav id="breadcrumbs"></nav>
    <div id="content"></div>
    <footer id="footer"></footer>`;
}

describe('renderFooter', () => {
  test('shows name, address and phone', () => {
    const footer = document.createElement('footer');
    const florist = readData('florist');
    renderFooter(footer, florist);
    expect(footer.children).toHaveLength(3);
    expect(footer.firstChild.textContent).toContain(florist.name);
    expect(footer.textContent).toContain(florist.address);
    expect(footer.textContent).toContain(florist.phone);
  });
});

describe('initLayout', () => {
  test('renders menu, breadcrumbs, slider and footer', async () => {
    mockFetchWithData();
    setupLayoutDom();
    await initLayout('flowers.html');
    expect(document.querySelectorAll('.menu__item--top')).toHaveLength(5);
    expect(document.querySelectorAll('.breadcrumbs__item')).toHaveLength(3);
    expect(document.querySelectorAll('.slider__slide')).toHaveLength(3);
    expect(document.querySelectorAll('.footer__item')).toHaveLength(3);
    document.getElementById('burger').click();
    expect(document.getElementById('main-nav').classList.contains('nav--open')).toBe(true);
  });
});

describe('bootstrap', () => {
  const originalPages = { ...pages };

  beforeEach(() => {
    mockFetchWithData();
    setupLayoutDom();
  });

  afterEach(() => {
    Object.assign(pages, originalPages);
  });

  test('builds the layout and starts the page script', async () => {
    document.body.dataset.page = 'home';
    pages.home = jest.fn().mockResolvedValue();
    await bootstrap();
    expect(document.querySelectorAll('.menu__item--top')).toHaveLength(5);
    expect(pages.home).toHaveBeenCalledTimes(1);
  });

  test('works for a page without a script', async () => {
    document.body.dataset.page = 'unknown';
    await bootstrap();
    expect(document.querySelector('.message--error')).toBeNull();
  });

  test('shows an error when the page script fails', async () => {
    document.body.dataset.page = 'home';
    pages.home = jest.fn().mockRejectedValue(new AppError('Network error.'));
    await bootstrap();
    expect(document.querySelector('#content [role="alert"]').textContent).toBe('Network error.');
  });

  test('shows an error when the data cannot be loaded', async () => {
    document.body.dataset.page = 'home';
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 404 });
    await bootstrap();
    expect(document.querySelector('#content [role="alert"]').textContent).toBe(
      'The data was not found.'
    );
  });
});
