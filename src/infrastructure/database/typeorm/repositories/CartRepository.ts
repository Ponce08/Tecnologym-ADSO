import { Cart } from '../../../../domain/entities/Cart';
import { CartItem } from '../../../../domain/entities/CartItem';
import { ICartRepository } from '../../../../domain/repositories/CartRepository.interface';
import { AppDataSource } from '../../../config/AppDataSource';
import { CartEntity } from '../entities/CartEntity';
import { CartItemEntity } from '../entities/CartItemEntity';
import { ProductEntity } from '../entities/ProductEntity';
import { UserEntity } from '../entities/UserEntity';

export class CartRepository implements ICartRepository {
  private readonly cartRepository = AppDataSource.getRepository(CartEntity);

  private readonly cartItemRepository =
    AppDataSource.getRepository(CartItemEntity);

  async findByUserId(userId: string): Promise<Cart | null> {
    const cartEntity = await this.cartRepository.findOne({
      where: {
        user: {
          id: userId,
        },
      },
      relations: {
        items: {
          product: true,
        },
      },
    });

    if (!cartEntity) {
      return null;
    }

    return this.toDomain(cartEntity, userId);
  }

  async create(userId: string): Promise<Cart> {
    const cartEntity = this.cartRepository.create({
      user: {
        id: userId,
      } as UserEntity,
      items: [],
    });

    const savedCart = await this.cartRepository.save(cartEntity);

    return new Cart(savedCart.id, userId, []);
  }

  async save(cart: Cart): Promise<Cart> {
    return AppDataSource.transaction(async (manager) => {
      const cartRepo = manager.getRepository(CartEntity);
      const cartItemRepo = manager.getRepository(CartItemEntity);

      const cartEntity = await cartRepo.findOne({
        where: {
          id: cart.id,
        },
        relations: {
          items: {
            product: true,
          },
        },
      });

      if (!cartEntity) {
        throw new Error('No se encontró el carrito.');
      }

      const existingItems = cartEntity.items ?? [];

      // Identificar los productos que ya no están en el carrito.
      const itemsToRemove = existingItems.filter(
        (existingItem) =>
          !cart.items.some(
            (item) => item.productId === existingItem.product.id,
          ),
      );

      if (itemsToRemove.length > 0) {
        await cartItemRepo.remove(itemsToRemove);
      }

      // Actualizar los productos existentes o agregar nuevos.
      const itemsToSave = cart.items.map((item) => {
        const existingItem = existingItems.find(
          (existing) => existing.product.id === item.productId,
        );

        return cartItemRepo.create({
          ...(existingItem && { id: existingItem.id }),
          cart: cartEntity,
          product: {
            id: item.productId,
          } as ProductEntity,
          quantity: item.quantity,
        });
      });

      if (itemsToSave.length > 0) {
        await cartItemRepo.save(itemsToSave);
      }

      // Recuperar el carrito actualizado.
      const updatedCart = await cartRepo.findOne({
        where: {
          id: cart.id,
        },
        relations: {
          items: {
            product: true,
          },
        },
      });

      if (!updatedCart) {
        throw new Error('No se pudo recuperar el carrito actualizado.');
      }

      return this.toDomain(updatedCart, cart.userId);
    });
  }

  async removeItem(cartItemId: string): Promise<void> {
    await this.cartItemRepository.delete({
      id: cartItemId,
    });
  }

  async clear(cartId: string): Promise<void> {
    await this.cartItemRepository.delete({
      cart: {
        id: cartId,
      },
    });
  }

  private toDomain(entity: CartEntity, userId: string): Cart {
    const items = (entity.items ?? []).map(
      (item) => new CartItem(item.id, item.product.id, item.quantity),
    );

    return new Cart(entity.id, userId, items);
  }
}
