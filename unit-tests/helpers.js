import fs from 'fs';
import path from 'path';

export function readData(name) {
  const file = path.join(__dirname, '../src/data', `${name}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function mockFetchWithData(overrides = {}) {
  global.fetch = jest.fn((url) => {
    const name = url.replace('data/', '').replace('.json', '');
    const data = name in overrides ? overrides[name] : readData(name);
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(data)
    });
  });
}
