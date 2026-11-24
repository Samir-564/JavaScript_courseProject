import { AppError } from './errors.js';

export async function fetchJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new AppError('Network error. Check your connection.');
  }
  if (!response.ok) {
    throw new AppError(`Request failed (${response.status}).`, response.status);
  }
  try {
    return await response.json();
  } catch {
    throw new AppError('The data has a wrong format.');
  }
}

export function getData(name) {
  return fetchJson(`data/${name}.json`);
}
