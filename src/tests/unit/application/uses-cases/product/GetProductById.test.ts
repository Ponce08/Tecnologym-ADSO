import { GetProductById } from '../../../../../application/uses-cases/product/GetProductById';
import { Product } from '../../../../../domain/entities/Products';
import { IProductRepository } from '../../../../../domain/repositories/ProductRepository.interface';

describe('GetProductById', () => {
  let getProductById: GetProductById;

  const productRepository: jest.Mocked<IProductRepository> = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    getProductById = new GetProductById(productRepository);
  });

  it('debe retornar el producto correctamente', async () => {
    // Arrange
    const id = 'product-1';

    const product = new Product({
      id,
      name: 'Smartwatch A',
      description: 'Reloj inteligente deportivo',
      price: 150000,
      stock: 10,
      image: null,
      active: true,
      category: 'Accesorios',
    });

    productRepository.findById.mockResolvedValue(product);

    // Act
    const result = await getProductById.execute(id);

    // Assert
    expect(productRepository.findById).toHaveBeenCalledWith(id);
    expect(result).toEqual(product);
  });

  it('debe lanzar un error cuando el producto no existe', async () => {
    // Arrange
    const id = 'product-1';

    productRepository.findById.mockResolvedValue(null);

    // Act & Assert
    await expect(getProductById.execute(id)).rejects.toThrow(
      'Producto no encontrado',
    );

    expect(productRepository.findById).toHaveBeenCalledWith(id);
  });
});
