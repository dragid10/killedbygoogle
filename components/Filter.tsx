'use client';

import { useMemo } from 'react';

import SRT from '@/components/SRT';
import { Product } from '@/types/Product';

type Props = {
  items: Product[];
  value: string;
  filterHandler: (value: string) => void;
};

export const ALL_FILTER = '__all__';
export const UNCATEGORIZED_FILTER = '__uncategorized__';

/** Keep filtering stable when labels differ only by case or whitespace. */
export const normalizeCategory = (value: unknown): string =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').toLowerCase() : '';

export const categoryFilterValue = (category: string): string => `category:${category}`;

const CHEVRON_BG = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
  backgroundPosition: 'right 8px center',
  backgroundSize: '16px 16px',
} as const;

const Filter: React.FC<Props> = ({ items, value, filterHandler }) => {
  const categories = useMemo(() => {
    const found = new Map<string, { label: string; count: number }>();

    for (const item of items) {
      const rawType = (item as Product & { type?: unknown }).type;
      const category = normalizeCategory(rawType);
      if (!category) continue;

      const existing = found.get(category);
      if (existing) existing.count += 1;
      else found.set(category, { label: typeof rawType === 'string' ? rawType.trim() : category, count: 1 });
    }

    return [...found.entries()];
  }, [items]);

  const uncategorizedCount = items.length - categories.reduce((total, [, category]) => total + category.count, 0);

  return (
    <label id="listFilter" className="block">
      <SRT>Filter Graveyard List</SRT>
      <select
        id="filter-select"
        value={value}
        onChange={(event) => filterHandler(event.target.value)}
        style={CHEVRON_BG}
        className="block w-full min-w-[200px] cursor-pointer appearance-none rounded border border-input bg-popover bg-no-repeat px-3 py-2 pr-8 font-[inherit] text-sm text-foreground hover:border-input-hover focus:border-ring focus:ring-2 focus:ring-ring/25 focus:outline-none"
      >
        <option value={ALL_FILTER}>All ({items.length})</option>
        {categories.map(([category, details]) => (
          <option key={category} value={categoryFilterValue(category)}>
            {details.label} ({details.count})
          </option>
        ))}
        {uncategorizedCount > 0 && (
          <option value={UNCATEGORIZED_FILTER}>Uncategorized ({uncategorizedCount})</option>
        )}
      </select>
    </label>
  );
};

export default Filter;
