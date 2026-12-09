export class CartItem {
  constructor(
    public readonly id: string,
    public readonly productId: string,
    private _quantity: number,
  ) {
    this.validateQuantity(_quantity);
  }

  get quantity(): number {
    return this._quantity;
  }

  increaseQuantity(amount: number = 1): void {
    this.validateQuantity(amount);
    this._quantity += amount;
  }

  decreaseQuantity(amount: number = 1): void {
    this.validateQuantity(amount);

    if (this._quantity - amount < 1) {
      throw new Error('La cantidad no puede ser menor a 1');
    }

    this._quantity -= amount;
  }

  changeQuantity(quantity: number): void {
    this.validateQuantity(quantity);
    this._quantity = quantity;
  }

  private validateQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('La cantidad debe ser un número entero mayor a cero');
    }
  }
}
