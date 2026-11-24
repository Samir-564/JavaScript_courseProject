import { createElement } from './dom.js';

export class AppError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'AppError';
    this.status = status;
  }
}

export function getErrorMessage(error) {
  if (error instanceof AppError) {
    if (error.status === 404) {
      return 'The data was not found.';
    }
    return error.message;
  }
  return 'Something went wrong. Please try again later.';
}

export function renderError(container, message) {
  const box = createElement('div', {
    className: 'message message--error',
    text: message,
    attrs: { role: 'alert' }
  });
  container.replaceChildren(box);
}
