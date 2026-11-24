import { createBouquetCard } from '../components/cards.js';
import { initCatalog } from '../components/catalog.js';

export function initBouquets() {
  return initCatalog({
    dataName: 'bouquets',
    createCard: createBouquetCard,
    searchKeys: ['name', 'description', 'composition']
  });
}
