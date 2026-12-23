import { Repository } from 'typeorm';
import { Product } from '../../../../domain/entities/Products';
import {
  CreateProductTypeOrm,
  IProductRepository,
  PaginatedResult,
  ProductFilters,
  ProductSortField,
  UpdateProductData,
} from '../../../../domain/repositories/ProductRepository.interface';
import { AppDataSource } from '../../../config/AppDataSource';
import { ProductEntity } from '../entities/ProductEntity';
import { ProductMapper } from '../mappers/ProductMapper';

export class ProductRepository implements IProductRepository {
  private readonly repository: Repository<ProductEntity> =
    AppDataSource.getRepository(ProductEntity);

  async create(product: CreateProductTypeOrm): Promise<Product> {
    const newProduct = this.repository.create(product);

    const savedEntity = await this.repository.save(newProduct);

    return ProductMapper.toDomain(savedEntity);
  }

  async findAll(
    filters: ProductFilters = {},
  ): Promise<PaginatedResult<Product>> {
    const {
      search,
      categoryId,
      minPrice,
      maxPrice,
      active,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = filters;

    const query = this.repository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category');

    if (search) {
      query.andWhere(
        '(product.name ILIKE :search OR product.description ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (categoryId) {
      query.andWhere('category.id = :categoryId', {
        categoryId,
      });
    }

    if (minPrice !== undefined) {
      query.andWhere('product.price >= :minPrice', {
        minPrice,
      });
    }

    if (maxPrice !== undefined) {
      query.andWhere('product.price <= :maxPrice', {
        maxPrice,
      });
    }

    if (active !== undefined) {
      query.andWhere('product.active = :active', {
        active,
      });
    }

    const safePage = Math.max(1, page);
    const safeLimit = Math.max(1, Math.min(limit, 100));

    const sortFields: Record<ProductSortField, string> = {
      name: 'product.name',
      price: 'product.price',
      stock: 'product.stock',
      createdAt: 'product.createdAt',
    };

    query
      .skip((safePage - 1) * safeLimit)
      .take(safeLimit)
      .orderBy(sortFields[sortBy], sortOrder === 'asc' ? 'ASC' : 'DESC');

    const [entities, total] = await query.getManyAndCount();

    return {
      data: entities.map(ProductMapper.toDomain),
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  async findById(id: string): Promise<Product | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['category'],
    });

    return entity ? ProductMapper.toDomain(entity) : null;
  }

  async update(id: string, data: UpdateProductData): Promise<Product | null> {
    await this.repository.update(id, data);

    const updatedProduct = await this.repository.findOne({
      where: { id },
      relations: ['category'],
    });

    return updatedProduct ? ProductMapper.toDomain(updatedProduct) : null;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
