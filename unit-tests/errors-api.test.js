import { fetchJson, getData } from '../src/js/api.js';
import { AppError, getErrorMessage, renderError } from '../src/js/errors.js';

describe('AppError', () => {
  test('keeps message and status', () => {
    const error = new AppError('Oops', 500);
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('Oops');
    expect(error.status).toBe(500);
    expect(new AppError('x').status).toBe(0);
  });
});

describe('getErrorMessage', () => {
  test('handles a 404 error', () => {
    expect(getErrorMessage(new AppError('x', 404))).toBe('The data was not found.');
  });

  test('uses the message of an AppError', () => {
    expect(getErrorMessage(new AppError('Network error.'))).toBe('Network error.');
  });

  test('hides details of unknown errors', () => {
    expect(getErrorMessage(new Error('secret'))).toBe(
      'Something went wrong. Please try again later.'
    );
  });
});

describe('renderError', () => {
  test('shows an alert message', () => {
    const container = document.createElement('div');
    container.textContent = 'old';
    renderError(container, 'Failed');
    const box = container.firstChild;
    expect(container.children).toHaveLength(1);
    expect(box.textContent).toBe('Failed');
    expect(box.getAttribute('role')).toBe('alert');
  });
});

describe('fetchJson', () => {
  test('returns parsed data', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ a: 1 })
    });
    await expect(fetchJson('x.json')).resolves.toEqual({ a: 1 });
  });

  test('throws a network error', async () => {
    global.fetch = jest.fn().mockRejectedValue(new TypeError('fail'));
    await expect(fetchJson('x.json')).rejects.toThrow('Network error');
  });

  test('throws an error with the status for a bad response', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 404 });
    await expect(fetchJson('x.json')).rejects.toMatchObject({ status: 404 });
  });

  test('throws an error for wrong JSON', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.reject(new SyntaxError('bad'))
    });
    await expect(fetchJson('x.json')).rejects.toThrow('wrong format');
  });
});

describe('getData', () => {
  test('loads a file from the data folder', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([])
    });
    await getData('flowers');
    expect(global.fetch).toHaveBeenCalledWith('data/flowers.json');
  });
});
