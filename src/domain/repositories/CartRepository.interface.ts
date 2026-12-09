import { Cart } from '../entities/Cart';

export interface ICartRepository {
  findByUserId(userId: string): Promise<Cart | null>;

  create(userId: string): Promise<Cart>;

  save(cart: Cart): Promise<Cart>;

  removeItem(cartItemId: string): Promise<void>;

  clear(cartId: string): Promise<void>;
}
