import { IProductRepository } from '../../../domain/repositories/ProductRepository.interface';
import { AppError } from '../../errors/AppError';

export class DeleteProduct {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(id: string): Promise<void> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new AppError('Producto no encontrado', 404, 'PRODUCT_NOT_FOUND');
    }

    await this.productRepository.delete(id);
  }
}
