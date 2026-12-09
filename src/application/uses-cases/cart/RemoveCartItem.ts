import { ICartRepository } from '../../../domain/repositories/CartRepository.interface';
import { AppError } from '../../errors/AppError';

export class RemoveCartItem {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(userId: string, productId: string) {
    const cart = await this.cartRepository.findByUserId(userId);

    if (!cart) {
      throw new AppError('Carrito no encontrado', 404, 'CART_NOT_FOUND');
    }

    cart.removeItem(productId);

    return await this.cartRepository.save(cart);
  }
}
