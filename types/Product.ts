// Kept as a named type for callers that use ProductType, while allowing
// categories outside the original app/service/hardware set.
export type ProductType = string;

export interface Product {
  name: string;
  description: string;
  dateClose?: string;
  dateOpen?: string;
  link: string;
  type?: ProductType;
}

// The UI renders a badge for every processed item, so the data layer uses an
// empty string when an optional category was not supplied.
export type ProductWithSlug = Omit<Product, 'type'> & {
  slug: string;
  type: string;
};
