import { getData } from '../api.js';
import { createElement, fillSelect } from '../dom.js';
import {
  calculateBouquetPrice,
  calculateFlowersCost,
  countStems
} from '../pricing.js';
import { formatPrice } from '../utils.js';

const MAX_QUANTITY = 99;

export function findById(items, id) {
  return items.find((item) => item.id === id) || items[0];
}

export function computeSummary({ flowers, quantities, wrapping, complexity }) {
  const lines = flowers
    .filter((flower) => quantities[flower.id] > 0)
    .map((flower) => ({
      name: flower.name,
      quantity: quantities[flower.id],
      cost: calculateFlowersCost([flower], quantities)
    }));
  const flowersCost = calculateFlowersCost(flowers, quantities);
  return {
    lines,
    stems: countStems(quantities),
    flowersCost,
    wrappingName: wrapping.name,
    wrappingCost: wrapping.price,
    complexityName: complexity.name,
    multiplier: complexity.multiplier,
    total: calculateBouquetPrice(flowersCost, wrapping.price, complexity.multiplier)
  };
}

export function renderFlowerRows(container, flowers, onChange) {
  const rows = flowers.map((flower) => {
    const row = createElement('div', { className: 'builder__row' });
    const info = createElement('div');
    info.append(
      createElement('p', { className: 'builder__name', text: flower.name }),
      createElement('p', {
        className: 'builder__price',
        text: `${formatPrice(flower.price)} each`
      })
    );
    const input = createElement('input', {
      className: 'builder__quantity',
      attrs: {
        type: 'number',
        min: '0',
        max: String(MAX_QUANTITY),
        value: '0',
        'data-flower-id': flower.id,
        'aria-label': `Quantity of ${flower.name}`
      }
    });
    input.addEventListener('input', onChange);
    row.append(info, input);
    return row;
  });
  container.replaceChildren(...rows);
}

export function collectQuantities(container) {
  const quantities = {};
  container.querySelectorAll('input[data-flower-id]').forEach((input) => {
    const value = parseInt(input.value, 10);
    const valid = Number.isNaN(value) ? 0 : Math.min(Math.max(value, 0), MAX_QUANTITY);
    quantities[input.dataset.flowerId] = valid;
  });
  return quantities;
}

export function resetQuantities(container) {
  container.querySelectorAll('input[data-flower-id]').forEach((input) => {
    input.value = '0';
  });
}

function createLine(label, value) {
  const line = createElement('li', { className: 'summary__line' });
  line.append(createElement('span', { text: label }), createElement('span', { text: value }));
  return line;
}

export function renderSummary(container, summary) {
  if (summary.stems === 0) {
    container.replaceChildren(
      createElement('p', {
        className: 'message message--empty',
        text: 'Add at least one flower to see the price.'
      })
    );
    return;
  }
  const list = createElement('ul', { className: 'summary__list' });
  summary.lines.forEach((line) => {
    list.append(createLine(`${line.quantity} × ${line.name}`, formatPrice(line.cost)));
  });
  list.append(
    createLine('Flowers', formatPrice(summary.flowersCost)),
    createLine(summary.wrappingName, formatPrice(summary.wrappingCost)),
    createLine(summary.complexityName, `× ${summary.multiplier}`)
  );
  container.replaceChildren(
    list,
    createElement('p', {
      className: 'summary__total',
      text: `Total: ${formatPrice(summary.total)}`
    })
  );
}

export async function initBuilder() {
  const [flowers, wrappings, complexities] = await Promise.all([
    getData('flowers'),
    getData('wrappings'),
    getData('complexity')
  ]);
  const list = document.getElementById('builder-flowers');
  const wrappingSelect = document.getElementById('builder-wrapping');
  const complexitySelect = document.getElementById('builder-complexity');
  const summary = document.getElementById('builder-summary');
  const reset = document.getElementById('builder-reset');

  fillSelect(wrappingSelect, wrappings.map((item) => ({
    value: item.id,
    label: `${item.name} (${formatPrice(item.price)})`
  })));
  fillSelect(complexitySelect, complexities.map((item) => ({
    value: item.id,
    label: item.name
  })));

  function update() {
    renderSummary(summary, computeSummary({
      flowers,
      quantities: collectQuantities(list),
      wrapping: findById(wrappings, wrappingSelect.value),
      complexity: findById(complexities, complexitySelect.value)
    }));
  }

  renderFlowerRows(list, flowers, update);
  wrappingSelect.addEventListener('change', update);
  complexitySelect.addEventListener('change', update);
  reset.addEventListener('click', () => {
    resetQuantities(list);
    update();
  });
  update();
}
