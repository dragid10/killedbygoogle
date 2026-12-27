import { ProductWithHtml } from '@/types/Product';

import Item from '@/components/List/Item';

type Props = {
    items: ProductWithHtml[];
};

const List: React.FC<Props> = ({ items }) => (
    <ul className="mx-auto grid max-w-[1400px] list-none grid-cols-1 gap-y-8 p-0 min-[701px]:px-6 min-[851px]:gap-12 min-[851px]:grid-cols-[repeat(2,minmax(300px,1fr))] min-[1301px]:grid-cols-[repeat(3,minmax(300px,1fr))]">
        {items.map((item) => (
            <Item key={item.slug} {...item} />
        ))}
    </ul>
);

export default List;
