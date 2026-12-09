import { ICartRepository } from '../../../domain/repositories/CartRepository.interface';

export class GetCart {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(userId: string) {
    let cart = await this.cartRepository.findByUserId(userId);

    if (!cart) {
      cart = await this.cartRepository.create(userId);
    }

    return cart;
  }
}
