import { createElement } from '../dom.js';

const HOME = { title: 'Home', href: 'index.html' };

export function findPath(items, href, trail = []) {
  for (const item of items) {
    const path = [...trail, { title: item.title, href: item.href }];
    if (item.href === href) {
      return path;
    }
    if (item.children) {
      const found = findPath(item.children, href, path);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

export function buildTrail(menu, href) {
  if (href === HOME.href) {
    return [HOME];
  }
  return [HOME, ...(findPath(menu, href) || [])];
}

function createMenuItem(item, currentHref, isTop) {
  const li = createElement('li', {
    className: isTop ? 'menu__item menu__item--top' : 'menu__item'
  });
  const link = createElement('a', {
    className: item.href === currentHref
      ? 'menu__link menu__link--active'
      : 'menu__link',
    text: item.title,
    attrs: { href: item.href || '#' }
  });
  if (!item.href) {
    link.setAttribute('aria-haspopup', 'true');
    link.addEventListener('click', (event) => event.preventDefault());
  }
  li.append(link);
  if (item.children) {
    const submenu = createElement('ul', { className: 'menu__submenu' });
    submenu.append(
      ...item.children.map((child) => createMenuItem(child, currentHref, false))
    );
    li.append(submenu);
  }
  return li;
}

export function renderMenu(container, items, currentHref) {
  const list = createElement('ul', { className: 'menu' });
  list.append(...items.map((item) => createMenuItem(item, currentHref, true)));
  container.replaceChildren(list);
}

export function renderBreadcrumbs(container, trail) {
  const list = createElement('ol', { className: 'breadcrumbs__list' });
  trail.forEach((step, position) => {
    const item = createElement('li', { className: 'breadcrumbs__item' });
    const isLast = position === trail.length - 1;
    if (isLast) {
      item.append(
        createElement('span', {
          className: 'breadcrumbs__current',
          text: step.title,
          attrs: { 'aria-current': 'page' }
        })
      );
    } else if (step.href) {
      item.append(
        createElement('a', { text: step.title, attrs: { href: step.href } })
      );
    } else {
      item.append(createElement('span', { text: step.title }));
    }
    list.append(item);
  });
  container.replaceChildren(list);
}

export function initBurger(button, nav) {
  button.addEventListener('click', () => {
    const open = nav.classList.toggle('nav--open');
    button.setAttribute('aria-expanded', String(open));
  });
}
