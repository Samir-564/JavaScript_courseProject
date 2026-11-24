import {
  collectQuantities,
  computeSummary,
  findById,
  initBuilder,
  renderFlowerRows,
  renderSummary,
  resetQuantities
} from '../src/js/pages/builder.js';
import { mockFetchWithData, readData } from './helpers.js';

const flowers = readData('flowers');
const wrappings = readData('wrappings');
const complexities = readData('complexity');

function setupDom() {
  document.body.innerHTML = `
    <div id="builder-flowers"></div>
    <select id="builder-wrapping"></select>
    <select id="builder-complexity"></select>
    <div id="builder-summary"></div>
    <button id="builder-reset"></button>`;
}

function setQuantity(id, value) {
  const input = document.querySelector(`[data-flower-id="${id}"]`);
  input.value = value;
  input.dispatchEvent(new Event('input'));
}

function choose(select, value) {
  select.value = value;
  select.dispatchEvent(new Event('change'));
}

describe('findById', () => {
  test('finds an item', () => {
    expect(findById(wrappings, 'box').price).toBe(6);
  });

  test('falls back to the first item', () => {
    expect(findById(wrappings, 'missing').id).toBe('none');
  });
});

describe('computeSummary', () => {
  test('calculates the price from flowers, wrapping and complexity', () => {
    const summary = computeSummary({
      flowers,
      quantities: { 'red-rose': 4 },
      wrapping: findById(wrappings, 'kraft'),
      complexity: findById(complexities, 'medium')
    });
    expect(summary.flowersCost).toBe(10);
    expect(summary.wrappingCost).toBe(2);
    expect(summary.multiplier).toBe(1.25);
    expect(summary.total).toBe(15);
    expect(summary.stems).toBe(4);
    expect(summary.lines).toEqual([{ name: 'Red Rose', quantity: 4, cost: 10 }]);
  });

  test('is 0 without flowers', () => {
    const summary = computeSummary({
      flowers,
      quantities: {},
      wrapping: findById(wrappings, 'box'),
      complexity: findById(complexities, 'complex')
    });
    expect(summary.total).toBe(0);
    expect(summary.lines).toHaveLength(0);
  });
});

describe('flower rows', () => {
  test('renders one row with an input for each flower', () => {
    const container = document.createElement('div');
    renderFlowerRows(container, flowers, jest.fn());
    expect(container.querySelectorAll('.builder__row')).toHaveLength(24);
    expect(container.querySelectorAll('input')).toHaveLength(24);
  });

  test('calls the change handler when a quantity changes', () => {
    const container = document.createElement('div');
    const onChange = jest.fn();
    renderFlowerRows(container, flowers, onChange);
    container.querySelector('input').dispatchEvent(new Event('input'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

describe('collectQuantities and resetQuantities', () => {
  test('reads valid numbers and fixes invalid ones', () => {
    const container = document.createElement('div');
    renderFlowerRows(container, flowers.slice(0, 4), jest.fn());
    const inputs = container.querySelectorAll('input');
    inputs[0].value = '3';
    inputs[1].value = '150';
    inputs[2].value = '-4';
    inputs[3].value = '';
    expect(collectQuantities(container)).toEqual({
      'red-rose': 3,
      'white-rose': 99,
      'pink-rose': 0,
      'yellow-rose': 0
    });
  });

  test('resets all inputs to 0', () => {
    const container = document.createElement('div');
    renderFlowerRows(container, flowers.slice(0, 2), jest.fn());
    container.querySelector('input').value = '5';
    resetQuantities(container);
    expect(container.querySelector('input').value).toBe('0');
  });
});

describe('renderSummary', () => {
  test('asks to add flowers when empty', () => {
    const container = document.createElement('div');
    renderSummary(container, { stems: 0 });
    expect(container.textContent).toContain('Add at least one flower');
  });

  test('shows lines and the total', () => {
    const container = document.createElement('div');
    renderSummary(container, computeSummary({
      flowers,
      quantities: { 'red-rose': 4 },
      wrapping: findById(wrappings, 'kraft'),
      complexity: findById(complexities, 'medium')
    }));
    expect(container.querySelectorAll('.summary__line')).toHaveLength(4);
    expect(container.querySelector('.summary__total').textContent).toBe('Total: $15.00');
  });
});

describe('initBuilder', () => {
  beforeEach(() => {
    mockFetchWithData();
    setupDom();
  });

  test('renders options and an empty summary', async () => {
    await initBuilder();
    expect(document.querySelectorAll('.builder__row')).toHaveLength(24);
    expect(document.getElementById('builder-wrapping').options).toHaveLength(5);
    expect(document.getElementById('builder-complexity').options).toHaveLength(3);
    expect(document.getElementById('builder-summary').textContent).toContain('Add at least one');
  });

  test('updates the price when the user changes the bouquet', async () => {
    await initBuilder();
    setQuantity('red-rose', '4');
    const total = () => document.querySelector('.summary__total').textContent;
    expect(total()).toBe('Total: $10.00');
    choose(document.getElementById('builder-wrapping'), 'kraft');
    expect(total()).toBe('Total: $12.00');
    choose(document.getElementById('builder-complexity'), 'medium');
    expect(total()).toBe('Total: $15.00');
  });

  test('clears the bouquet', async () => {
    await initBuilder();
    setQuantity('daisy', '5');
    document.getElementById('builder-reset').click();
    expect(document.querySelector('[data-flower-id="daisy"]').value).toBe('0');
    expect(document.getElementById('builder-summary').textContent).toContain('Add at least one');
  });
});
