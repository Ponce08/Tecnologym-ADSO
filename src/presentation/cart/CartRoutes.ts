import { Router } from 'express';
import { CartController } from './CartController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { tokenService } from '../../composition/root';
import { validateMiddleware } from '../middlewares/validateMiddleware';
import { addItemToCartSchema } from '../../infrastructure/schemas-zod/cart/addItemToCartSchema';
import { cartItemIdSchema } from '../../infrastructure/schemas-zod/cart/cartItemIdSchema';
import { updateCartItemSchema } from '../../infrastructure/schemas-zod/cart/updateCartItemSchema';

export const CartRoutes = (cartController: CartController): Router => {
  const router = Router();

  router.use(authMiddleware(tokenService));

  router.get('/', cartController.findMyCart);

  router.post(
    '/items',
    validateMiddleware(addItemToCartSchema),
    cartController.addItem,
  );

  router.patch(
    '/items/:id',
    validateMiddleware(cartItemIdSchema, 'params'),
    validateMiddleware(updateCartItemSchema),
    cartController.updateItem,
  );

  router.delete(
    '/items/:id',
    validateMiddleware(cartItemIdSchema, 'params'),
    cartController.removeItem,
  );

  router.delete('/clear', cartController.clear);

  return router;
};
