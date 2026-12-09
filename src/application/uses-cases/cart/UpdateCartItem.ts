import { ICartRepository } from '../../../domain/repositories/CartRepository.interface';
import { AppError } from '../../errors/AppError';

interface UpdateCartItemDTO {
  userId: string;
  productId: string;
  quantity: number;
}

export class UpdateCartItem {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(data: UpdateCartItemDTO) {
    const { userId, productId, quantity } = data;

    const cart = await this.cartRepository.findByUserId(userId);

    if (!cart) {
      throw new AppError('Carrito no encontrado', 404, 'CART_NOT_FOUND');
    }

    cart.updateItemQuantity(productId, quantity);

    return await this.cartRepository.save(cart);
  }
}
