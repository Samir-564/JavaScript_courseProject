import {
  filterByField,
  formatPrice,
  getCurrentFile,
  paginate,
  parseSort,
  searchItems,
  sortItems,
  uniqueValues
} from '../src/js/utils.js';

const items = [
  { name: 'Rose', type: 'A', price: 3 },
  { name: 'Tulip', type: 'B', price: 1 },
  { name: 'Lily', type: 'A', price: 2 }
];

describe('formatPrice', () => {
  test('formats a number with two decimals', () => {
    expect(formatPrice(2.5)).toBe('$2.50');
  });
});

describe('searchItems', () => {
  test('returns all items for an empty query', () => {
    expect(searchItems(items, '  ', ['name'])).toBe(items);
  });

  test('finds items ignoring case', () => {
    expect(searchItems(items, 'ROS', ['name'])).toEqual([items[0]]);
  });

  test('searches in several keys', () => {
    expect(searchItems(items, 'b', ['name', 'type'])).toEqual([items[1]]);
  });

  test('returns an empty list when nothing matches', () => {
    expect(searchItems(items, 'xyz', ['name'])).toEqual([]);
  });
});

describe('filterByField', () => {
  test('returns all items for "all"', () => {
    expect(filterByField(items, 'type', 'all')).toBe(items);
  });

  test('returns all items when no field is set', () => {
    expect(filterByField(items, undefined, 'A')).toBe(items);
  });

  test('filters by value', () => {
    expect(filterByField(items, 'type', 'A')).toHaveLength(2);
  });
});

describe('sortItems', () => {
  test('sorts numbers ascending', () => {
    expect(sortItems(items, 'price').map((i) => i.price)).toEqual([1, 2, 3]);
  });

  test('sorts numbers descending', () => {
    expect(sortItems(items, 'price', 'desc').map((i) => i.price)).toEqual([3, 2, 1]);
  });

  test('sorts strings', () => {
    expect(sortItems(items, 'name').map((i) => i.name)).toEqual(['Lily', 'Rose', 'Tulip']);
  });

  test('does not change the original array', () => {
    sortItems(items, 'price');
    expect(items[0].name).toBe('Rose');
  });
});

describe('paginate', () => {
  const numbers = Array.from({ length: 25 }, (_, i) => i + 1);

  test('returns the first page', () => {
    const result = paginate(numbers, 1, 10);
    expect(result.items).toHaveLength(10);
    expect(result.totalPages).toBe(3);
  });

  test('returns the last short page', () => {
    expect(paginate(numbers, 3, 10).items).toEqual([21, 22, 23, 24, 25]);
  });

  test('keeps the page in range', () => {
    expect(paginate(numbers, 99, 10).page).toBe(3);
    expect(paginate(numbers, -5, 10).page).toBe(1);
  });

  test('uses 10 per page by default', () => {
    expect(paginate(numbers, 1).items).toHaveLength(10);
  });

  test('has one page for an empty list', () => {
    expect(paginate([], 1, 10)).toEqual({ items: [], page: 1, totalPages: 1 });
  });
});

describe('uniqueValues', () => {
  test('returns sorted unique values', () => {
    expect(uniqueValues(items, 'type')).toEqual(['A', 'B']);
  });
});

describe('parseSort', () => {
  test('splits key and direction', () => {
    expect(parseSort('price-desc')).toEqual({ key: 'price', direction: 'desc' });
  });
});

describe('getCurrentFile', () => {
  test('returns the file name', () => {
    expect(getCurrentFile('/site/flowers.html')).toBe('flowers.html');
  });

  test('returns index.html for the root', () => {
    expect(getCurrentFile('/')).toBe('index.html');
    expect(getCurrentFile('')).toBe('index.html');
  });
});
