import { CartItem } from '../../../domain/entities/CartItem';
import { ICartRepository } from '../../../domain/repositories/CartRepository.interface';

interface AddItemToCartDTO {
  userId: string;
  productId: string;
  quantity: number;
}

export class AddItemToCart {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(data: AddItemToCartDTO) {
    const { userId, productId, quantity } = data;

    let cart = await this.cartRepository.findByUserId(userId);

    if (!cart) {
      cart = await this.cartRepository.create(userId);
    }

    const cartItem = new CartItem(crypto.randomUUID(), productId, quantity);

    cart.addItem(cartItem);

    return this.cartRepository.save(cart);
  }
}
