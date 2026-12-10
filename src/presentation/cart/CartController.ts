import { Request, Response } from 'express';
import { AddItemToCart } from '../../application/uses-cases/cart/AddItemToCart';
import { RemoveCartItem } from '../../application/uses-cases/cart/RemoveCartItem';
import { ClearCart } from '../../application/uses-cases/cart/ClearCart';
import { GetCart } from '../../application/uses-cases/cart/GetCart';
import { UpdateCartItem } from '../../application/uses-cases/cart/UpdateCartItem';

export class CartController {
  constructor(
    private readonly addItemToCart: AddItemToCart,
    private readonly getCartByUser: GetCart,
    private readonly removeCartItem: RemoveCartItem,
    private readonly clearCart: ClearCart,
    private readonly updateCartItem: UpdateCartItem,
  ) {}

  addItem = async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.sub;

    const cart = await this.addItemToCart.execute({
      userId,
      ...req.body,
    });

    res.status(200).json({
      success: true,
      message: 'Producto agregado al carrito correctamente.',
      data: cart,
    });
  };

  findMyCart = async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.sub;

    const cart = await this.getCartByUser.execute(userId);

    res.status(200).json({
      success: true,
      data: cart,
    });
  };

  removeItem = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const userId = req.user!.sub;

    await this.removeCartItem.execute(userId, String(id));

    res.status(200).json({
      success: true,
      message: 'Producto eliminado del carrito.',
    });
  };

  clear = async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.sub;

    await this.clearCart.execute(userId);

    res.status(200).json({
      success: true,
      message: 'Carrito vaciado correctamente.',
    });
  };

  updateItem = async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.sub;
    const { id } = req.params;
    const { quantity } = req.body;

    const cart = await this.updateCartItem.execute({
      userId,
      productId: String(id),
      quantity,
    });

    res.status(200).json({
      success: true,
      message: 'Cantidad del producto actualizada correctamente.',
      data: cart,
    });
  };
}
