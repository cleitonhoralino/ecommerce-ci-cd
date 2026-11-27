
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
}

export type SortOrder = 'asc' | 'desc';

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProducts(
  products: Product[],
  search: string,
  selectedCategory: string,
  sortOrder: SortOrder = 'asc',
): Product[] {
  const normalizedSearch = normalizeText(search);

  return products
    .filter((product) => {
      const matchesCategory = selectedCategory
        ? product.category === selectedCategory
        : true;

      const matchesSearch =
        normalizeText(product.name).includes(normalizedSearch) ||
        normalizeText(product.description).includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      const difference = a.name.localeCompare(b.name, 'pt-BR', {
        sensitivity: 'base',
      });

      return sortOrder === 'asc' ? difference : -difference;
    });
}
