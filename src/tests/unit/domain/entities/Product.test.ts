import { Product } from '../../../../domain/entities/Products';
import { DomainError } from '../../../../domain/errors/DomainError';

describe('Product', () => {
  let product: Product;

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
    product = createProduct();
  });

  describe('Getters', () => {
    it('debe retornar correctamente las propiedades del producto', () => {
      expect(product.id).toBe('product-1');
      expect(product.name).toBe('Smartwatch A');
      expect(product.description).toBe('Reloj inteligente deportivo');
      expect(product.price).toBe(150000);
      expect(product.stock).toBe(10);
      expect(product.image).toBeNull();
      expect(product.active).toBe(true);
    });

    it('debe retornar las fechas cuando están definidas', () => {
      const createdAt = new Date();
      const updatedAt = new Date();

      const productWithDates = new Product({
        id: 'product-2',
        name: 'Smartwatch B',
        description: 'Reloj premium',
        price: 200000,
        stock: 5,
        image: null,
        active: true,
        category: 'Accesorios',
        createdAt,
        updatedAt,
      });

      expect(productWithDates.createdAt).toBe(createdAt);
      expect(productWithDates.updatedAt).toBe(updatedAt);
    });
  });

  describe('changePrice', () => {
    it('debe actualizar el precio correctamente', () => {
      product.changePrice(200000);

      expect(product.price).toBe(200000);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });

    it('debe lanzar un error cuando el precio es negativo', () => {
      expect(() => product.changePrice(-100)).toThrow(DomainError);

      expect(product.price).toBe(150000);
    });

    it('debe permitir establecer el precio en cero', () => {
      product.changePrice(0);

      expect(product.price).toBe(0);
    });
  });

  describe('decreaseStock', () => {
    it('debe disminuir el stock correctamente', () => {
      product.decreaseStock(3);

      expect(product.stock).toBe(7);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });

    it('debe lanzar un error si la cantidad es cero', () => {
      expect(() => product.decreaseStock(0)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe lanzar un error si la cantidad es negativa', () => {
      expect(() => product.decreaseStock(-2)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe lanzar un error si la cantidad no es un entero', () => {
      expect(() => product.decreaseStock(1.5)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe lanzar un error si no hay suficiente stock', () => {
      expect(() => product.decreaseStock(15)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe permitir disminuir todo el stock disponible', () => {
      product.decreaseStock(10);

      expect(product.stock).toBe(0);
    });
  });

  describe('increaseStock', () => {
    it('debe aumentar el stock correctamente', () => {
      product.increaseStock(5);

      expect(product.stock).toBe(15);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });

    it('debe lanzar un error si la cantidad es cero', () => {
      expect(() => product.increaseStock(0)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe lanzar un error si la cantidad es negativa', () => {
      expect(() => product.increaseStock(-2)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });

    it('debe lanzar un error si la cantidad no es un entero', () => {
      expect(() => product.increaseStock(1.5)).toThrow(DomainError);
      expect(product.stock).toBe(10);
    });
  });

  describe('activate', () => {
    it('debe activar el producto', () => {
      product.deactivate();

      product.activate();

      expect(product.active).toBe(true);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });
  });

  describe('deactivate', () => {
    it('debe desactivar el producto', () => {
      product.deactivate();

      expect(product.active).toBe(false);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });
  });

  describe('updateDetails', () => {
    it('debe actualizar los detalles correctamente', () => {
      product.updateDetails({
        name: 'Smartwatch Pro',
        description: 'Reloj inteligente premium',
        image: ['https://example.com/watch.webp'],
      });

      expect(product.name).toBe('Smartwatch Pro');
      expect(product.description).toBe('Reloj inteligente premium');
      expect(product.image).toEqual(['https://example.com/watch.webp']);
      expect(product.updatedAt).toBeInstanceOf(Date);
    });

    it('debe permitir establecer la imagen en null', () => {
      product.updateDetails({
        image: null,
      });

      expect(product.image).toBeNull();
    });

    it('no debe modificar las propiedades que no se envían', () => {
      product.updateDetails({
        name: 'Smartwatch Pro',
      });

      expect(product.name).toBe('Smartwatch Pro');
      expect(product.description).toBe('Reloj inteligente deportivo');
      expect(product.price).toBe(150000);
      expect(product.stock).toBe(10);
    });
  });
});
