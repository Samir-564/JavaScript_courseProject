import { createFlowerCard } from '../components/cards.js';
import { initCatalog } from '../components/catalog.js';

export function initFlowers() {
  return initCatalog({
    dataName: 'flowers',
    createCard: createFlowerCard,
    filterField: 'type',
    searchKeys: ['name', 'type', 'color']
  });
}
