export const FALLBACK_IMAGE = 'images/placeholder.svg';

export function createElement(tag, options = {}) {
  const element = document.createElement(tag);
  if (options.className) {
    element.className = options.className;
  }
  if (options.text !== undefined) {
    element.textContent = options.text;
  }
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([name, value]) => {
      element.setAttribute(name, value);
    });
  }
  return element;
}

export function attachImageFallback(image, fallback = FALLBACK_IMAGE) {
  image.addEventListener('error', () => {
    if (image.getAttribute('src') !== fallback) {
      image.setAttribute('src', fallback);
    }
  }, { once: true });
}

export function createImage(src, alt, className) {
  const image = createElement('img', {
    className,
    attrs: { src, alt, loading: 'lazy' }
  });
  attachImageFallback(image);
  return image;
}

export function fillSelect(select, options) {
  const elements = options.map(({ value, label }) =>
    createElement('option', { text: label, attrs: { value } })
  );
  select.append(...elements);
}
