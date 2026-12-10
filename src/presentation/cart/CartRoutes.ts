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

  /**
   * @swagger
   * /api/cart:
   *   get:
   *     summary: Consultar el carrito del usuario autenticado
   *     tags: [Cart]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Carrito consultado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 data:
   *                   $ref: '#/components/schemas/Cart'
   *       401:
   *         description: Usuario no autenticado.
   *       500:
   *         description: Error interno del servidor.
   */

  router.get('/', cartController.findMyCart);

  /**
   * @swagger
   * /api/cart/items:
   *   post:
   *     summary: Agregar un producto al carrito
   *     tags: [Cart]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/AddItemToCart'
   *     responses:
   *       200:
   *         description: Producto agregado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/CartSuccessResponse'
   *       400:
   *         description: Datos inválidos o cantidad incorrecta.
   *       401:
   *         description: Usuario no autenticado.
   *       404:
   *         description: Producto no encontrado.
   *       409:
   *         description: Producto sin disponibilidad o stock insuficiente.
   *       500:
   *         description: Error interno del servidor.
   */

  router.post(
    '/items',
    validateMiddleware(addItemToCartSchema),
    cartController.addItem,
  );

  /**
   * @swagger
   * /api/cart/items/{id}:
   *   patch:
   *     summary: Actualizar la cantidad de un producto del carrito
   *     tags: [Cart]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Identificador del elemento del carrito.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateCartItem'
   *     responses:
   *       200:
   *         description: Cantidad actualizada correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/CartSuccessResponse'
   *       400:
   *         description: Datos inválidos.
   *       401:
   *         description: Usuario no autenticado.
   *       404:
   *         description: Elemento del carrito no encontrado.
   *       409:
   *         description: Stock insuficiente.
   *       500:
   *         description: Error interno del servidor.
   */

  router.patch(
    '/items/:id',
    validateMiddleware(cartItemIdSchema, 'params'),
    validateMiddleware(updateCartItemSchema),
    cartController.updateItem,
  );

  /**
   * @swagger
   * /api/cart/items/{id}:
   *   delete:
   *     summary: Eliminar un producto del carrito
   *     tags: [Cart]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Identificador del elemento del carrito.
   *     responses:
   *       200:
   *         description: Producto eliminado correctamente.
   *       401:
   *         description: Usuario no autenticado.
   *       404:
   *         description: Elemento del carrito no encontrado.
   *       500:
   *         description: Error interno del servidor.
   */

  router.delete(
    '/items/:id',
    validateMiddleware(cartItemIdSchema, 'params'),
    cartController.removeItem,
  );

  /**
   * @swagger
   * /api/cart/clear:
   *   delete:
   *     summary: Vaciar el carrito del usuario autenticado
   *     tags: [Cart]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Carrito vaciado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 message:
   *                   type: string
   *                   example: Carrito vaciado correctamente.
   *       401:
   *         description: Usuario no autenticado.
   *       500:
   *         description: Error interno del servidor.
   */

  router.delete('/clear', cartController.clear);

  return router;
};
