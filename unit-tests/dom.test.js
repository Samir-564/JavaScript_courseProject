import {
  FALLBACK_IMAGE,
  attachImageFallback,
  createElement,
  createImage,
  fillSelect
} from '../src/js/dom.js';

describe('createElement', () => {
  test('creates a bare element', () => {
    const element = createElement('div');
    expect(element.tagName).toBe('DIV');
    expect(element.className).toBe('');
  });

  test('sets class, text and attributes', () => {
    const element = createElement('a', {
      className: 'link',
      text: 'Go',
      attrs: { href: '/x' }
    });
    expect(element.className).toBe('link');
    expect(element.textContent).toBe('Go');
    expect(element.getAttribute('href')).toBe('/x');
  });

  test('allows empty text', () => {
    expect(createElement('p', { text: '' }).textContent).toBe('');
  });
});

describe('attachImageFallback', () => {
  test('replaces a broken image once', () => {
    const image = document.createElement('img');
    image.setAttribute('src', 'broken.png');
    attachImageFallback(image);
    image.dispatchEvent(new Event('error'));
    expect(image.getAttribute('src')).toBe(FALLBACK_IMAGE);
  });

  test('does not replace the fallback itself', () => {
    const image = document.createElement('img');
    image.setAttribute('src', FALLBACK_IMAGE);
    attachImageFallback(image);
    image.dispatchEvent(new Event('error'));
    expect(image.getAttribute('src')).toBe(FALLBACK_IMAGE);
  });
});

describe('createImage', () => {
  test('creates a lazy image with alt text', () => {
    const image = createImage('a.png', 'Alt', 'pic');
    expect(image.getAttribute('src')).toBe('a.png');
    expect(image.getAttribute('alt')).toBe('Alt');
    expect(image.getAttribute('loading')).toBe('lazy');
    expect(image.className).toBe('pic');
  });
});

describe('fillSelect', () => {
  test('adds options', () => {
    const select = document.createElement('select');
    fillSelect(select, [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B' }
    ]);
    expect(select.options).toHaveLength(2);
    expect(select.options[1].value).toBe('b');
    expect(select.options[1].textContent).toBe('B');
  });
});
