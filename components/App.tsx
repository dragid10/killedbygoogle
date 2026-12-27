'use client';

import { FC, useMemo, useState } from 'react';

import { ProductWithHtml } from '@/types/Product';
import { Controls } from '@/components/Controls';
import Filter, {
    ALL_FILTER,
    UNCATEGORIZED_FILTER,
    categoryFilterValue,
    normalizeCategory,
} from '@/components/Filter';
import List from '@/components/List';
import Loader from '@/components/Loader';
import Search from '@/components/Search';
import ThemeToggle from '@/components/ThemeToggle';

const App: FC<{ items: ProductWithHtml[] }> = ({ items }) => {
    const [searchTerm, updateSearchTerm] = useState('');
    const [activeFilter, updateActiveFilter] = useState<string>(ALL_FILTER);

    const listItems = useMemo(() => {
        const base = activeFilter === ALL_FILTER
            ? items
            : items.filter((el) => {
                const category = normalizeCategory((el as ProductWithHtml & { type?: unknown }).type);
                return activeFilter === UNCATEGORIZED_FILTER
                    ? !category
                    : activeFilter === categoryFilterValue(category);
            });

        if (!searchTerm) return base;

        const escaped = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(escaped, 'i');
        return base.filter((el) => re.test(el.name) || re.test(el.description));
    }, [items, activeFilter, searchTerm]);

    return (
        <>
            <ThemeToggle />
            {items.length ? <>
                <Controls>
                    <Search searchCallback={updateSearchTerm} />
                    <Filter
                        filterHandler={updateActiveFilter}
                        value={activeFilter}
                        items={items}
                    />
                </Controls>
                <List items={listItems} />
            </> : <Loader />}
        </>
    );
}
export default App;
