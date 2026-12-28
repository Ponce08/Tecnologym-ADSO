import { DeleteProduct } from '../../../../../application/uses-cases/product/DeleteProduct';
import { Product } from '../../../../../domain/entities/Products';
import { IProductRepository } from '../../../../../domain/repositories/ProductRepository.interface';

describe('DeleteProduct', () => {
  let deleteProduct: DeleteProduct;

  const productRepository: jest.Mocked<IProductRepository> = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    deleteProduct = new DeleteProduct(productRepository);
  });

  it('debe eliminar el producto correctamente', async () => {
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
    productRepository.delete.mockResolvedValue(undefined);

    const result = await deleteProduct.execute(id);

    expect(productRepository.findById).toHaveBeenCalledWith(id);
    expect(productRepository.delete).toHaveBeenCalledWith(id);
    expect(result).toBeUndefined();
  });

  it('debe lanzar un error cuando el producto no existe', async () => {
    const id = 'product-1';

    productRepository.findById.mockResolvedValue(null);

    await expect(deleteProduct.execute(id)).rejects.toMatchObject({
      statusCode: 404,
      code: 'PRODUCT_NOT_FOUND',
    });

    expect(productRepository.findById).toHaveBeenCalledWith(id);
    expect(productRepository.delete).not.toHaveBeenCalled();
  });
});
