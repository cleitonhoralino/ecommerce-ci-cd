
import { describe, expect, it } from 'vitest';
import {
  filterProducts,
  type Product,
} from './productFilters';

const products: Product[] = [
  {
    _id: '1',
    name: 'Café Artesanal',
    description: 'Café especial torrado',
    price: 25,
    image_url: '',
    category: 'Bebidas',
    stock: 10,
  },
  {
    _id: '2',
    name: 'Caneca de Cerâmica',
    description: 'Caneca feita à mão',
    price: 40,
    image_url: '',
    category: 'Decoração',
    stock: 5,
  },
  {
    _id: '3',
    name: 'Chá Verde',
    description: 'Chá natural',
    price: 15,
    image_url: '',
    category: 'Bebidas',
    stock: 20,
  },
];

describe('Filtros e ordenação de produtos', () => {
  it('deve encontrar produtos ignorando acentos', () => {
    const result = filterProducts(products, 'cafe', '');

    expect(result).toHaveLength(1);
    expect(result[0]._id).toBe('1');
  });

  it('deve filtrar produtos por categoria', () => {
    const result = filterProducts(products, '', 'Bebidas');

    expect(result).toHaveLength(2);
    expect(result.every((product) => product.category === 'Bebidas')).toBe(true);
  });

  it('deve combinar pesquisa textual e categoria', () => {
    const result = filterProducts(products, 'cafe', 'Bebidas');

    expect(result).toHaveLength(1);
    expect(result[0]._id).toBe('1');
  });

  it('deve ordenar produtos em ordem crescente', () => {
    const result = filterProducts(products, '', '', 'asc');

    expect(result.map((product) => product.name)).toEqual([
      'Café Artesanal',
      'Caneca de Cerâmica',
      'Chá Verde',
    ]);
  });

  it('deve ordenar produtos em ordem decrescente', () => {
    const result = filterProducts(products, '', '', 'desc');

    expect(result.map((product) => product.name)).toEqual([
      'Chá Verde',
      'Caneca de Cerâmica',
      'Café Artesanal',
    ]);
  });

  it('deve retornar lista vazia quando não encontrar resultados', () => {
    const result = filterProducts(products, 'computador', '');

    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });
});
