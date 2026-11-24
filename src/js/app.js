import { getErrorMessage, renderError } from './errors.js';
import { initLayout } from './layout.js';
import { getCurrentFile } from './utils.js';
import { initBouquets } from './pages/bouquets.js';
import { initBuilder } from './pages/builder.js';
import { initContacts } from './pages/contacts.js';
import { initFlowers } from './pages/flowers.js';
import { initGallery } from './pages/gallery.js';
import { initHome } from './pages/home.js';

export const pages = {
  home: initHome,
  flowers: initFlowers,
  bouquets: initBouquets,
  builder: initBuilder,
  gallery: initGallery,
  contacts: initContacts
};

export async function bootstrap() {
  const page = document.body.dataset.page;
  try {
    await initLayout(getCurrentFile(window.location.pathname));
    const init = pages[page];
    if (init) {
      await init();
    }
  } catch (error) {
    renderError(document.getElementById('content'), getErrorMessage(error));
  }
}
