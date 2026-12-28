import { IProductRepository } from '../../../domain/repositories/ProductRepository.interface';
import { AppError } from '../../errors/AppError';

export class GetProductById {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(id: string) {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new AppError('Producto no encontrado', 404, 'PRODUCT_NOT_FOUND');
    }

    return product;
  }
}
