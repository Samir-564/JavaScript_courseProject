import { createElement, createImage } from '../dom.js';

function createSlide(slide) {
  const element = createElement('div', { className: 'slider__slide' });
  const caption = createElement('div', { className: 'slider__caption' });
  caption.append(
    createElement('h2', { className: 'slider__title', text: slide.title }),
    createElement('p', { className: 'slider__text', text: slide.text })
  );
  element.append(createImage(slide.src, slide.alt, 'slider__image'), caption);
  return element;
}

export function initSlider(root, slides, options = {}) {
  const autoplay = options.autoplay !== false;
  const interval = options.interval || 5000;
  const elements = slides.map(createSlide);
  let index = 0;
  let timer = null;

  function show(next) {
    index = (next + elements.length) % elements.length;
    elements.forEach((element, position) => {
      const active = position === index;
      element.classList.toggle('slider__slide--active', active);
      element.setAttribute('aria-hidden', String(!active));
    });
  }

  function next() {
    show(index + 1);
  }

  function prev() {
    show(index - 1);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    if (autoplay && elements.length > 1) {
      timer = setInterval(next, interval);
    }
  }

  function getIndex() {
    return index;
  }

  if (elements.length === 0) {
    return { show, next, prev, stop, getIndex };
  }

  const controls = createElement('div', { className: 'slider__controls' });
  const prevButton = createElement('button', {
    className: 'slider__button',
    text: '‹',
    attrs: { type: 'button', 'aria-label': 'Previous slide' }
  });
  const nextButton = createElement('button', {
    className: 'slider__button',
    text: '›',
    attrs: { type: 'button', 'aria-label': 'Next slide' }
  });
  prevButton.addEventListener('click', prev);
  nextButton.addEventListener('click', next);
  controls.append(prevButton, nextButton);

  root.setAttribute('aria-roledescription', 'carousel');
  root.append(...elements, controls);
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  show(0);
  start();

  return { show, next, prev, stop, getIndex };
}
