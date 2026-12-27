import slugify from 'slugify';
import { parseISO } from 'date-fns';

import graveyard from '../graveyard.json';
import { Product, ProductWithSlug } from '../types/Product';

slugify.extend({
    '+': '-plus',
    '@': '-at',
});

export const processedItems: ProductWithSlug[] = (graveyard as Product[])
    .map((item) => ({
        ...item,
        type: item.type ?? '',
        slug: slugify(item.name, { lower: true }),
    }))
    .sort(
        (a, b) => {
            if (!a.dateClose && !b.dateClose) return 0;
            if (!a.dateClose) return 1;
            if (!b.dateClose) return -1;

            return (
                parseISO(b.dateClose).getTime() -
                parseISO(a.dateClose).getTime()
            );
        },
    );
