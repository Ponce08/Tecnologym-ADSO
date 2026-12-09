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

    cart.addItem(productId);

    return await this.cartRepository.save(cart);
  }
}
