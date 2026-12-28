import { Category } from '../../../../domain/entities/Category';

describe('Category', () => {
  let category: Category;

  const createCategory = (): Category =>
    new Category(
      'category-1',
      'Accesorios',
      'Productos tecnológicos',
      true,
      new Date('2026-01-01'),
      new Date('2026-01-01'),
    );

  beforeEach(() => {
    category = createCategory();
  });

  // Getters
  describe('Getters', () => {
    it('debe retornar correctamente las propiedades de la categoría', () => {
      expect(category.id).toBe('category-1');
      expect(category.name).toBe('Accesorios');
      expect(category.description).toBe('Productos tecnológicos');
      expect(category.active).toBe(true);
      expect(category.createdAt).toEqual(new Date('2026-01-01'));
      expect(category.updatedAt).toEqual(new Date('2026-01-01'));
    });

    it('debe retornar null cuando la descripción es nula', () => {
      const categoryWithoutDescription = new Category(
        'category-2',
        'Ropa deportiva',
        null,
        true,
        new Date('2026-01-01'),
        new Date('2026-01-01'),
      );

      expect(categoryWithoutDescription.description).toBeNull();
    });
  });

  // rename
  describe('rename', () => {
    it('debe cambiar el nombre de la categoría', () => {
      category.rename('Ropa deportiva');

      expect(category.name).toBe('Ropa deportiva');
    });
  });

  // changeDescription
  describe('changeDescription', () => {
    it('debe cambiar la descripción de la categoría', () => {
      category.changeDescription('Nueva descripción');

      expect(category.description).toBe('Nueva descripción');
    });

    it('debe permitir establecer la descripción en null', () => {
      category.changeDescription(null);

      expect(category.description).toBeNull();
    });
  });

  // deactivate
  describe('deactivate', () => {
    it('debe desactivar la categoría', () => {
      category.deactivate();

      expect(category.active).toBe(false);
    });
  });

  // activate
  describe('activate', () => {
    it('debe activar la categoría', () => {
      category.deactivate();

      category.activate();

      expect(category.active).toBe(true);
    });
  });
});
