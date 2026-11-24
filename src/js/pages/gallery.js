import { getData } from '../api.js';
import { createGalleryItem, renderList } from '../components/cards.js';

export async function initGallery() {
  const [bouquets, flowers] = await Promise.all([
    getData('bouquets'),
    getData('flowers')
  ]);
  renderList(
    document.getElementById('gallery'),
    [...bouquets, ...flowers],
    createGalleryItem
  );
}
