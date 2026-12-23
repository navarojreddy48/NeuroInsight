import {readdirSync, readFileSync} from 'node:fs';
import {expect, it} from 'vitest';

// Every page must describe only the models that run now. Comments are ignored; the related-work table is about other people's studies.
it('mentions no older or retired model anywhere on the site', () => {
  const files = readdirSync('src', {recursive: true}).map(String).filter((f) => /\.(tsx?|json)$/.test(f) && !f.includes('__tests__'));
  expect(files.length).toBeGreaterThan(50);
  const retired = /ensemble classif|stacked|baseline model|earlier (3D|model)|MedicalNet|late fusion|deep-learning branches|15-dimensional|14,787,489|64 coalitions|logistic|swin|cbam/i;
  const found = files.flatMap((f) =>
    readFileSync(`src/${f}`, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*|\{\/\*)/.test(l) && !/\{study:/.test(l) && retired.test(l)).map((l) => `${f}: ${l.trim().slice(0, 140)}`));
  expect(found).toEqual([]);
});
