export const PRODUCTS_URL = '/api/products.json';

export function productUrl(id) {
  return `/api/products/${id}.json`;
}
