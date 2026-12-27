import { formatDistance, parseISO } from 'date-fns';
import { marked } from 'marked';

import { ProductWithHtml, ProductWithSlug } from '../types/Product';
import { readItems } from './items';

function lifespan({ dateOpen, dateClose, type }: ProductWithSlug): string {
    if (!dateOpen || !dateClose || type === 'person') return '';

    const end = parseISO(dateClose);
    const verb = end.getTime() < Date.now() ? 'was' : 'will be';
    return ` It ${verb} ${formatDistance(end, parseISO(dateOpen))} old.`;
}

/** Every item, most recently killed first, then the ones with no killed date. */
export function getItems(): ProductWithHtml[] {
    return readItems()
        .map((item) => ({
            ...item,
            html: marked.parse(item.description + lifespan(item), { async: false }),
        }))
        .sort((a, b) => {
            if (!a.dateClose && !b.dateClose) return 0;
            if (!a.dateClose) return 1;
            if (!b.dateClose) return -1;

            return parseISO(b.dateClose).getTime() - parseISO(a.dateClose).getTime();
        });
}
