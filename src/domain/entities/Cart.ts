import { CartItem } from './CartItem';

export class Cart {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public items: CartItem[] = [],
  ) {}

  addItem(item: CartItem): void {
    const existingItem = this.items.find(
      (currentItem) => currentItem.productId === item.productId,
    );

    if (existingItem) {
      existingItem.increaseQuantity(item.quantity);
      return;
    }

    this.items.push(item);
  }

  removeItem(productId: string): void {
    this.items = this.items.filter((item) => item.productId !== productId);
  }

  updateItemQuantity(productId: string, quantity: number): void {
    const item = this.findItem(productId);
    item.changeQuantity(quantity);
  }

  clear(): void {
    this.items = [];
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  private findItem(productId: string): CartItem {
    const item = this.items.find(
      (currentItem) => currentItem.productId === productId,
    );

    if (!item) {
      throw new Error('El producto no existe en el carrito');
    }

    return item;
  }
}
