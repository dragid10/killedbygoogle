import { describe, test, expect } from '@jest/globals';
import { isValid, parseISO } from 'date-fns';
import slugify from 'slugify';

import { Product } from './types/Product';

import graveyard from './graveyard.json';
const data = graveyard as Product[];
const DATE_PATTERN = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;

slugify.extend({
  '+': 'plus',
  '@': 'at',
});

describe('graveyard.json', () => {
  test('All values are complete', () => {
    data.forEach((product: Product) => {
      expect(product.description).not.toBeNull();
      expect(product.link).not.toBeNull();
      expect(product.name).not.toBeNull();
    });
  });

  test('Categories are optional non-empty strings', () => {
    data.forEach((product: Product) => {
      if (product.type !== undefined) {
        expect(typeof product.type).toBe('string');
        expect(product.type.trim()).not.toBe('');
      }
    });
  });

  test('Unique product names', () => {
    const slugs = data.map((product: Product) => slugify(product.name, { lower: true }));
    const slugSet = new Set(slugs);
    expect(slugSet.size).toBe(data.length);
  });

  describe('Dates', () => {
    test('Formatted correctly (yyyy, yyyy-mm or yyyy-mm-dd)', () => {
      data.forEach((product: Product) => {
        if (product.dateClose !== undefined) {
          expect(product.dateClose).toMatch(DATE_PATTERN);
        }
        if (product.dateOpen !== undefined) {
          expect(product.dateOpen).toMatch(DATE_PATTERN);
        }
      });
    });

    test('Dates are valid', () => {
      data.forEach((product: Product) => {
        if (product.dateClose !== undefined) {
          expect(isValid(parseISO(product.dateClose))).toBe(true);
        }
        if (product.dateOpen !== undefined) {
          expect(isValid(parseISO(product.dateOpen))).toBe(true);
        }
      });
    });

    test('`dateClose` is after `dateOpen`', () => {
      data.forEach((product: Product) => {
        if (product.dateClose !== undefined && product.dateOpen !== undefined) {
          const dateClose = parseISO(product.dateClose);
          const dateOpen = parseISO(product.dateOpen);
          expect(dateClose.getTime()).toBeGreaterThan(dateOpen.getTime());
        }
      });
    });
  });
});
