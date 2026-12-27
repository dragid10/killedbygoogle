// Keep the existing filter labels available while allowing callers to use
// arbitrary category values from Product.type.
export const FilterType = {
    ALL: 'all',
    APP: 'app',
    SERVICE: 'service',
    HARDWARE: 'hardware',
} as const;

export type FilterType = string;
