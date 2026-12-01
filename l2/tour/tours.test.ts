/// <mls fileReference="_100554_/l2/tour/tours.test.ts" enhancement="_blank" />
// The tours of this project's panels: every anchor marked in its panel, offered once, reopened by the "?", every word
// in both catalogs, and the ids carrying the project prefix.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (name: string): string => readFileSync(new URL(name, import.meta.url), 'utf8').replace(/\r\n/gu, '\n');

const anchorsOf = (tours: string, name: string): string[] => {
  const start = tours.indexOf(`export const ${name}`);
  return [...tours.slice(start, tours.indexOf('\n};', start)).matchAll(/data-tour="([\w-]+)"/gu)].map(m => m[1]);
};

test('the Save tour: every anchor marked in serviceSave2, offered once, reopened by the "?"', () => {
  const tours = read('tours.ts');
  const anchors = anchorsOf(tours, 'SAVE_TOUR');
  assert.equal(anchors.length, 7);
  const panel = read('../serviceSave2.ts');
  for (const anchor of anchors) assert.ok(panel.includes(`data-tour="${anchor}"`), anchor);
  assert.ok(panel.includes('offerTour(SAVE_TOUR,') && panel.includes('.tour=${SAVE_TOUR}'));
  assert.ok(panel.includes("from '/_102027_/l2/tour/tour.js'") && panel.includes("import '/_102027_/l2/tour/tourHelp.js'"));
});

test('every key named in tours.ts has words in both catalogs', () => {
  const tours = read('tours.ts');
  const messages = read('tourMessages.ts');
  const keys = [...tours.matchAll(/'(tour\.[\w.]+)'/gu)].map(m => m[1]);
  assert.ok(keys.length >= 10);
  for (const key of new Set(keys)) assert.equal(messages.split(`'${key}':`).length - 1, 2, key);
});

test('every tour id carries the project prefix (one browser record is shared by the tours of every project)', () => {
  const ids = [...read('tours.ts').matchAll(/^ {2}id: '([^']+)',$/gmu)].map(m => m[1]);
  assert.ok(ids.length >= 1);
  for (const id of ids) assert.match(id, /^100554-[A-Za-z]+$/u, id);
  assert.equal(new Set(ids).size, ids.length, 'no two tours share an id');
});
