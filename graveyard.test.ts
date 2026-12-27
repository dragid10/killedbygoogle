import { describe, test, expect } from '@jest/globals';

import { parseItem, readItems } from './lib/items';

const item = (top: string, body = 'Yogos were great.') => `---\n${top}\n---\n\n${body}\n`;
const valid = 'name: Yogos\nlink: https://example.com';

describe('items/', () => {
  test('Every item file is valid', () => {
    expect(readItems().length).toBeGreaterThan(0);
  });

  test('Item names are unique', () => {
    const names = readItems().map(({ name }) => name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });
});

describe('parseItem', () => {
  test('Keeps dates exactly as written', () => {
    const parsed = parseItem('yogos.md', item(`${valid}\nintroduced: 2005\nkilled: 2010-06-01\ntype: food`));
    expect(parsed).toEqual({
      name: 'Yogos',
      slug: 'yogos',
      description: 'Yogos were great.',
      link: 'https://example.com',
      type: 'food',
      dateOpen: '2005',
      dateClose: '2010-06-01',
    });
  });

  test('Accepts Windows line endings and empty optional fields', () => {
    const source = item(`${valid}\nkilled:\nimage:`).replace(/\n/g, '\r\n');
    expect(parseItem('yogos.md', source).dateClose).toBeUndefined();
  });

  test('Accepts born and died', () => {
    const parsed = parseItem('a.md', item(`${valid}\nborn: 1946-04-19\ndied: 2026-08-25`));
    expect(parsed).toMatchObject({ dateOpen: '1946-04-19', dateClose: '2026-08-25' });
  });

  test.each([
    ['no top block', 'Yogos were great.', /two --- lines/],
    ['missing name', item('link: https://example.com'), /"name" is missing/],
    ['missing link', item('name: Yogos'), /"link" is missing/],
    ['bad link', item('name: Yogos\nlink: example.com'), /https:\/\//],
    ['misspelled field', item(`${valid}\nkiled: 2010`), /"kiled" isn't a known field/],
    ['bad date', item(`${valid}\nkilled: June 2010`), /"June 2010" isn't a date/],
    ['impossible date', item(`${valid}\nkilled: 2010-13`), /"2010-13" isn't a date/],
    ['dates in the wrong order', item(`${valid}\nintroduced: 2010\nkilled: 2005`), /should be after/],
    ['missing picture', item(`${valid}\nimage: nope.webp`), /no picture at public\/items\/nope\.webp/],
    ['missing description', item(valid, ''), /description/],
  ])('Explains the problem: %s', (_label, source, message) => {
    expect(() => parseItem('yogos.md', source)).toThrow(message);
    expect(() => parseItem('yogos.md', source)).toThrow(/^items\/yogos\.md: /);
  });
});
