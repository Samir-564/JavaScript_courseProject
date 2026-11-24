import { getData } from '../api.js';
import { createElement } from '../dom.js';

export function renderContacts(container, florist) {
  const rows = [
    ['Address', florist.address],
    ['Phone', florist.phone],
    ['Email', florist.email],
    ['Hours', florist.hours]
  ];
  container.replaceChildren(
    ...rows.map(([label, value]) =>
      createElement('li', {
        className: 'info-list__item',
        text: `${label}: ${value}`
      })
    )
  );
}

export async function initContacts() {
  const florist = await getData('florist');
  renderContacts(document.getElementById('contacts-info'), florist);
  document.getElementById('contacts-map').setAttribute('src', florist.mapUrl);
}
