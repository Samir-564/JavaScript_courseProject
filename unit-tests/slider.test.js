import { initSlider } from '../src/js/components/slider.js';

const slides = [
  { src: 'a.svg', alt: 'A', title: 'One', text: 'First' },
  { src: 'b.svg', alt: 'B', title: 'Two', text: 'Second' },
  { src: 'c.svg', alt: 'C', title: 'Three', text: 'Third' }
];

function activeIndex(root) {
  return [...root.querySelectorAll('.slider__slide')].findIndex((slide) =>
    slide.classList.contains('slider__slide--active')
  );
}

describe('initSlider', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders slides and controls with the first slide active', () => {
    const root = document.createElement('div');
    initSlider(root, slides, { autoplay: false });
    expect(root.querySelectorAll('.slider__slide')).toHaveLength(3);
    expect(root.querySelectorAll('.slider__button')).toHaveLength(2);
    expect(activeIndex(root)).toBe(0);
    expect(root.getAttribute('aria-roledescription')).toBe('carousel');
  });

  test('moves with next and prev and wraps around', () => {
    const root = document.createElement('div');
    const slider = initSlider(root, slides, { autoplay: false });
    slider.next();
    expect(slider.getIndex()).toBe(1);
    slider.prev();
    slider.prev();
    expect(slider.getIndex()).toBe(2);
    expect(activeIndex(root)).toBe(2);
    slider.next();
    expect(slider.getIndex()).toBe(0);
  });

  test('buttons change the slide', () => {
    const root = document.createElement('div');
    initSlider(root, slides, { autoplay: false });
    const [prev, next] = root.querySelectorAll('.slider__button');
    next.click();
    expect(activeIndex(root)).toBe(1);
    prev.click();
    expect(activeIndex(root)).toBe(0);
  });

  test('hides inactive slides from screen readers', () => {
    const root = document.createElement('div');
    initSlider(root, slides, { autoplay: false });
    const elements = root.querySelectorAll('.slider__slide');
    expect(elements[0].getAttribute('aria-hidden')).toBe('false');
    expect(elements[1].getAttribute('aria-hidden')).toBe('true');
  });

  test('changes slides automatically', () => {
    jest.useFakeTimers();
    const root = document.createElement('div');
    const slider = initSlider(root, slides, { interval: 1000 });
    jest.advanceTimersByTime(1000);
    expect(slider.getIndex()).toBe(1);
    jest.advanceTimersByTime(2000);
    expect(slider.getIndex()).toBe(0);
  });

  test('pauses on hover and continues after leaving', () => {
    jest.useFakeTimers();
    const root = document.createElement('div');
    const slider = initSlider(root, slides, { interval: 1000 });
    root.dispatchEvent(new Event('mouseenter'));
    jest.advanceTimersByTime(3000);
    expect(slider.getIndex()).toBe(0);
    root.dispatchEvent(new Event('mouseleave'));
    jest.advanceTimersByTime(1000);
    expect(slider.getIndex()).toBe(1);
  });

  test('uses 5 seconds by default', () => {
    jest.useFakeTimers();
    const root = document.createElement('div');
    const slider = initSlider(root, slides);
    jest.advanceTimersByTime(5000);
    expect(slider.getIndex()).toBe(1);
  });

  test('does nothing for an empty list', () => {
    const root = document.createElement('div');
    const slider = initSlider(root, []);
    expect(root.children).toHaveLength(0);
    expect(() => slider.stop()).not.toThrow();
  });
});
