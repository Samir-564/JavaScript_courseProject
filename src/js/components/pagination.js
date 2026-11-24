import { createElement } from '../dom.js';

function createPageButton(label, page, options, onChange) {
  const button = createElement('button', {
    className: options.active
      ? 'pagination__button pagination__button--active'
      : 'pagination__button',
    text: label,
    attrs: { type: 'button', 'aria-label': options.ariaLabel }
  });
  if (options.active) {
    button.setAttribute('aria-current', 'page');
  }
  button.disabled = Boolean(options.disabled);
  button.addEventListener('click', () => onChange(page));
  return button;
}

export function renderPagination(container, totalPages, currentPage, onChange) {
  container.replaceChildren();
  if (totalPages <= 1) {
    return;
  }
  const buttons = [
    createPageButton('‹', currentPage - 1, {
      disabled: currentPage === 1,
      ariaLabel: 'Previous page'
    }, onChange)
  ];
  for (let page = 1; page <= totalPages; page += 1) {
    buttons.push(
      createPageButton(String(page), page, {
        active: page === currentPage,
        ariaLabel: `Page ${page}`
      }, onChange)
    );
  }
  buttons.push(
    createPageButton('›', currentPage + 1, {
      disabled: currentPage === totalPages,
      ariaLabel: 'Next page'
    }, onChange)
  );
  container.append(...buttons);
}
