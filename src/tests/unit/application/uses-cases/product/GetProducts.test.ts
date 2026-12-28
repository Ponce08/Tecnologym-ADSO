import { GetProducts } from '../../../../../application/uses-cases/product/GetProducts';
import { Product } from '../../../../../domain/entities/Products';
import {
  IProductRepository,
  PaginatedResult,
  ProductFilters,
} from '../../../../../domain/repositories/ProductRepository.interface';

describe('GetProducts', () => {
  let getProducts: GetProducts;

  const productRepository: jest.Mocked<IProductRepository> = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    getProducts = new GetProducts(productRepository);
  });

  it('debe retornar los productos correctamente', async () => {
    const filters: ProductFilters = {
      search: 'Smartwatch',
      active: true,
      sortBy: 'price',
      sortOrder: 'asc',
      page: 1,
      limit: 10,
    };

    const products: Product[] = [
      new Product({
        id: '1',
        name: 'Smartwatch A',
        description: 'Reloj inteligente deportivo',
        price: 150000,
        stock: 10,
        image: null,
        active: true,
        category: 'Accesorios',
      }),
      new Product({
        id: '2',
        name: 'Smartwatch B',
        description: 'Reloj inteligente premium',
        price: 200000,
        stock: 5,
        image: null,
        active: true,
        category: 'Accesorios',
      }),
    ];

    const paginatedResult: PaginatedResult<Product> = {
      data: products,
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    };

    productRepository.findAll.mockResolvedValue(paginatedResult);

    const result = await getProducts.execute(filters);

    expect(productRepository.findAll).toHaveBeenCalledWith(filters);
    expect(result).toEqual(paginatedResult);
    expect(result.data).toEqual(products);
  });

  it('debe retornar una lista vacía cuando no existen productos', async () => {
    const filters: ProductFilters = {};

    const paginatedResult: PaginatedResult<Product> = {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
      totalPages: 0,
    };

    productRepository.findAll.mockResolvedValue(paginatedResult);

    const result = await getProducts.execute(filters);

    expect(result.data).toEqual([]);
    expect(result.total).toBe(0);
    expect(productRepository.findAll).toHaveBeenCalledWith(filters);
  });

  it('debe propagar los errores del repositorio', async () => {
    const filters: ProductFilters = {};

    const error = new Error('Error al consultar los productos');

    productRepository.findAll.mockRejectedValue(error);

    await expect(getProducts.execute(filters)).rejects.toThrow(
      'Error al consultar los productos',
    );
  });
});
