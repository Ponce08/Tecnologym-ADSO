import { CreateProduct } from '../../../../../application/uses-cases/product/CreateProduct';
import { Category } from '../../../../../domain/entities/Category';
import { Product } from '../../../../../domain/entities/Products';
import { ICategoryRepository } from '../../../../../domain/repositories/CategoryRepository.interface';
import {
  CreateProductData,
  IProductRepository,
} from '../../../../../domain/repositories/ProductRepository.interface';

describe('CreateProduct', () => {
  let createProduct: CreateProduct;

  // Mocks
  const productRepository: jest.Mocked<IProductRepository> = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const categoryRepository: jest.Mocked<ICategoryRepository> = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    findByName: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    deactivate: jest.fn(),
  };

  // Datos de prueba
  const productData: CreateProductData = {
    name: 'Smartwatch Deportivo',
    description: 'Reloj inteligente para deportistas',
    price: 250000,
    stock: 15,
    image: ['https://example.com/smartwatch.webp'],
    categoryId: 'category-1',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    createProduct = new CreateProduct(productRepository, categoryRepository);
  });

  it('debe crear un producto correctamente', async () => {
    const category = new Category(
      'category-1',
      'Tecnología deportiva',
      'Productos tecnológicos para deportistas',
      true,
      new Date(),
      new Date(),
    );

    const product = new Product({
      id: 'product-1',
      name: productData.name,
      description: productData.description,
      price: productData.price,
      stock: productData.stock,
      image: productData.image,
      active: true,
      category: category.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Simular categoría encontrada
    categoryRepository.findById.mockResolvedValue(category);

    // Simular creación del producto
    productRepository.create.mockResolvedValue(product);

    // Ejecutar caso de uso
    const result = await createProduct.execute(productData);

    // Verificar resultado
    expect(result).toEqual(product);

    // Verificar búsqueda de categoría
    expect(categoryRepository.findById).toHaveBeenCalledTimes(1);
    expect(categoryRepository.findById).toHaveBeenCalledWith(
      productData.categoryId,
    );

    // Verificar creación del producto
    expect(productRepository.create).toHaveBeenCalledTimes(1);
    expect(productRepository.create).toHaveBeenCalledWith({
      ...productData,
      category,
    });
  });

  it('debe lanzar error si la categoría no existe', async () => {
    // Simular categoría no encontrada
    categoryRepository.findById.mockResolvedValue(null);

    await expect(createProduct.execute(productData)).rejects.toMatchObject({
      statusCode: 404,
      code: 'CATEGORY_NOT_EXISTS',
    });

    // Verificar búsqueda de categoría
    expect(categoryRepository.findById).toHaveBeenCalledTimes(1);
    expect(categoryRepository.findById).toHaveBeenCalledWith(
      productData.categoryId,
    );

    // No debe intentar crear el producto
    expect(productRepository.create).not.toHaveBeenCalled();
  });
});
