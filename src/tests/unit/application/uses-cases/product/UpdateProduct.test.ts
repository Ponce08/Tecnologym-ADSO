import { UpdateProduct } from '../../../../../application/uses-cases/product/UpdateProduct';
import { Product } from '../../../../../domain/entities/Products';
import {
  IProductRepository,
  UpdateProductData,
} from '../../../../../domain/repositories/ProductRepository.interface';

describe('UpdateProduct', () => {
  let updateProduct: UpdateProduct;

  const productRepository: jest.Mocked<IProductRepository> = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const createProduct = (): Product =>
    new Product({
      id: 'product-1',
      name: 'Smartwatch A',
      description: 'Reloj inteligente deportivo',
      price: 150000,
      stock: 10,
      image: null,
      active: true,
      category: 'Accesorios',
    });

  beforeEach(() => {
    jest.clearAllMocks();

    updateProduct = new UpdateProduct(productRepository);
  });

  it('debe actualizar los detalles del producto correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    const data: UpdateProductData = {
      name: 'Smartwatch Pro',
      description: 'Reloj inteligente premium',
      image: ['https://example.com/watch.webp'],
    };

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, data);

    expect(productRepository.findById).toHaveBeenCalledWith(id);

    expect(productRepository.update).toHaveBeenCalledWith(id, {
      name: 'Smartwatch Pro',
      description: 'Reloj inteligente premium',
      price: 150000,
      stock: 10,
      image: ['https://example.com/watch.webp'],
      active: true,
    });
  });

  it('debe actualizar el precio correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    const data: UpdateProductData = {
      price: 200000,
    };

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, data);

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        price: 200000,
      }),
    );
  });

  it('debe aumentar el stock correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    const data: UpdateProductData = {
      stock: 15,
    };

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, data);

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        stock: 15,
      }),
    );
  });

  it('debe disminuir el stock correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    const data: UpdateProductData = {
      stock: 5,
    };

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, data);

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        stock: 5,
      }),
    );
  });

  it('debe desactivar el producto correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    const data: UpdateProductData = {
      active: false,
    };

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, data);

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        active: false,
      }),
    );
  });

  it('debe lanzar un error cuando el producto no existe', async () => {
    const id = 'product-1';

    const data: UpdateProductData = {
      name: 'Smartwatch Pro',
    };

    productRepository.findById.mockResolvedValue(null);

    await expect(updateProduct.execute(id, data)).rejects.toMatchObject({
      statusCode: 404,
      code: 'PRODUCT_NOT_FOUND',
    });

    expect(productRepository.update).not.toHaveBeenCalled();
  });

  it('debe activar el producto correctamente', async () => {
    const id = 'product-1';
    const product = createProduct();

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, { active: true });

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        active: true,
      }),
    );
  });

  it('debe mantener el stock cuando la cantidad no cambia', async () => {
    const id = 'product-1';
    const product = createProduct();

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockResolvedValue(product);

    await updateProduct.execute(id, { stock: 10 });

    expect(productRepository.update).toHaveBeenCalledWith(
      id,
      expect.objectContaining({
        stock: 10,
      }),
    );
  });
});
