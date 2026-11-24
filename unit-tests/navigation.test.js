import {
  buildTrail,
  findPath,
  initBurger,
  renderBreadcrumbs,
  renderMenu
} from '../src/js/components/navigation.js';
import { readData } from './helpers.js';

const menu = readData('menu');

describe('findPath', () => {
  test('finds a top level item', () => {
    expect(findPath(menu, 'gallery.html')).toEqual([
      { title: 'Gallery', href: 'gallery.html' }
    ]);
  });

  test('finds an item inside a submenu', () => {
    expect(findPath(menu, 'bouquets.html').map((s) => s.title)).toEqual([
      'Catalog',
      'Bouquets'
    ]);
  });

  test('returns null for an unknown page', () => {
    expect(findPath(menu, 'nope.html')).toBeNull();
  });
});

describe('buildTrail', () => {
  test('home has only itself', () => {
    expect(buildTrail(menu, 'index.html').map((s) => s.title)).toEqual(['Home']);
  });

  test('starts with Home for other pages', () => {
    expect(buildTrail(menu, 'flowers.html').map((s) => s.title)).toEqual([
      'Home',
      'Catalog',
      'Flowers'
    ]);
  });

  test('returns only Home for an unknown page', () => {
    expect(buildTrail(menu, 'nope.html')).toHaveLength(1);
  });
});

describe('renderMenu', () => {
  test('renders a nav list with a submenu', () => {
    const nav = document.createElement('nav');
    renderMenu(nav, menu, 'flowers.html');
    expect(nav.querySelectorAll('.menu > .menu__item')).toHaveLength(5);
    expect(nav.querySelectorAll('.menu__submenu li')).toHaveLength(2);
  });

  test('marks the current page', () => {
    const nav = document.createElement('nav');
    renderMenu(nav, menu, 'flowers.html');
    const active = nav.querySelectorAll('.menu__link--active');
    expect(active).toHaveLength(1);
    expect(active[0].textContent).toBe('Flowers');
  });

  test('parent link does not navigate', () => {
    const nav = document.createElement('nav');
    renderMenu(nav, menu, 'index.html');
    const parent = nav.querySelector('[aria-haspopup]');
    const event = new MouseEvent('click', { cancelable: true });
    parent.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('renderBreadcrumbs', () => {
  test('renders links, plain text and the current page', () => {
    const container = document.createElement('nav');
    renderBreadcrumbs(container, [
      { title: 'Home', href: 'index.html' },
      { title: 'Catalog', href: null },
      { title: 'Flowers', href: 'flowers.html' }
    ]);
    const items = container.querySelectorAll('.breadcrumbs__item');
    expect(items).toHaveLength(3);
    expect(items[0].querySelector('a').getAttribute('href')).toBe('index.html');
    expect(items[1].querySelector('a')).toBeNull();
    expect(items[1].textContent).toBe('Catalog');
    expect(items[2].querySelector('[aria-current="page"]').textContent).toBe('Flowers');
  });
});

describe('initBurger', () => {
  test('toggles the menu', () => {
    const button = document.createElement('button');
    const nav = document.createElement('nav');
    initBurger(button, nav);
    button.click();
    expect(nav.classList.contains('nav--open')).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    expect(nav.classList.contains('nav--open')).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});
