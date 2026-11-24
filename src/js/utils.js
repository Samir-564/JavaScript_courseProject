export function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

export function searchItems(items, query, keys) {
  const text = query.trim().toLowerCase();
  if (!text) {
    return items;
  }
  return items.filter((item) =>
    keys.some((key) => String(item[key]).toLowerCase().includes(text))
  );
}

export function filterByField(items, field, value) {
  if (!field || !value || value === 'all') {
    return items;
  }
  return items.filter((item) => item[field] === value);
}

export function sortItems(items, key, direction = 'asc') {
  const factor = direction === 'desc' ? -1 : 1;
  return [...items].sort((a, b) => {
    const first = a[key];
    const second = b[key];
    if (typeof first === 'number' && typeof second === 'number') {
      return (first - second) * factor;
    }
    return String(first).localeCompare(String(second)) * factor;
  });
}

export function paginate(items, page, perPage = 10) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages
  };
}

export function uniqueValues(items, field) {
  return [...new Set(items.map((item) => item[field]))].sort();
}

export function parseSort(value) {
  const [key, direction] = value.split('-');
  return { key, direction };
}

export function getCurrentFile(pathname) {
  const last = pathname.split('/').pop();
  return last || 'index.html';
}
