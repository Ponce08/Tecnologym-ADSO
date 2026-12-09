import { ICartRepository } from '../../../domain/repositories/CartRepository.interface';
import { AppError } from '../../errors/AppError';

export class ClearCart {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(userId: string): Promise<void> {
    const cart = await this.cartRepository.findByUserId(userId);

    if (!cart) {
      throw new AppError('Carrito no encontrado', 404, 'CART_NOT_FOUND');
    }

    cart.clearItems();

    await this.cartRepository.save(cart);
  }
}
