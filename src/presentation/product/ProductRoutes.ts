import { Router } from 'express';
import { ProductController } from './ProductController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { validateMiddleware } from '../middlewares/validateMiddleware';
import {
  productSchema,
  updateProductSchema,
} from '../../infrastructure/schemas-zod/product/product.schema';
import { tokenService } from '../../composition/root';

export const ProductRoutes = (productController: ProductController): Router => {
  const router = Router();

  /**
   * @swagger
   * /products:
   *   get:
   *     summary: Obtener todos los productos
   *     description: Obtiene productos con opciones de búsqueda, filtros y paginación.
   *     tags: [Products]
   *     parameters:
   *       - in: query
   *         name: search
   *         schema:
   *           type: string
   *         description: Busca productos por nombre o descripción.
   *         example: mancuernas
   *
   *       - in: query
   *         name: categoryId
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Filtra productos por identificador de categoría.
   *
   *       - in: query
   *         name: minPrice
   *         schema:
   *           type: number
   *           minimum: 0
   *         description: Precio mínimo de los productos.
   *         example: 50000
   *
   *       - in: query
   *         name: maxPrice
   *         schema:
   *           type: number
   *           minimum: 0
   *         description: Precio máximo de los productos.
   *         example: 300000
   *
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *           minimum: 1
   *           default: 1
   *         description: Número de página.
   *
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           minimum: 1
   *           maximum: 100
   *           default: 10
   *         description: Cantidad de productos por página.
   *
   *     responses:
   *       200:
   *         description: Productos obtenidos correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductsResponse'
   *       500:
   *         description: Error interno del servidor.
   */

  router.get('/', productController.findAll);

  /**
   * @swagger
   * /products/{id}:
   *   get:
   *     summary: Obtener un producto por ID
   *     description: Busca y devuelve un producto mediante su identificador UUID.
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Identificador del producto.
   *     responses:
   *       200:
   *         description: Producto encontrado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductResponse'
   *       404:
   *         description: Producto no encontrado.
   *       500:
   *         description: Error interno del servidor.
   */

  router.get('/:id', productController.findById);

  /**
   * @swagger
   * /products:
   *   post:
   *     summary: Crear un producto
   *     description: Registra un nuevo producto asociado a una categoría existente.
   *     tags: [Products]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductInput'
   *     responses:
   *       201:
   *         description: Producto creado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductCreatedResponse'
   *       401:
   *         description: Usuario no autenticado.
   *       403:
   *         description: El usuario no tiene permisos de administrador.
   *       404:
   *         description: La categoría no existe.
   *       400:
   *         description: Datos de entrada inválidos.
   *       500:
   *         description: Error interno del servidor.
   */
  router.post(
    '/',
    authMiddleware(tokenService),
    roleMiddleware('Admin'),
    validateMiddleware(productSchema),
    productController.create,
  );

  /**
   * @swagger
   * /products/{id}:
   *   patch:
   *     summary: Actualizar un producto
   *     description: Permite modificar uno o varios campos de un producto existente.
   *     tags: [Products]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Identificador del producto.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductUpdateInput'
   *     responses:
   *       200:
   *         description: Producto actualizado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductUpdatedResponse'
   *       400:
   *         description: Datos de entrada inválidos.
   *       401:
   *         description: Usuario no autenticado.
   *       403:
   *         description: El usuario no tiene permisos de administrador.
   *       404:
   *         description: Producto no encontrado.
   *       500:
   *         description: Error interno del servidor.
   */
  router.patch(
    '/:id',
    authMiddleware(tokenService),
    roleMiddleware('Admin'),
    validateMiddleware(updateProductSchema),
    productController.update,
  );

  /**
   * @swagger
   * /products/{id}:
   *   delete:
   *     summary: Eliminar un producto
   *     description: Elimina un producto existente mediante su identificador.
   *     tags: [Products]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Identificador del producto.
   *     responses:
   *       200:
   *         description: Producto eliminado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductDeletedResponse'
   *       401:
   *         description: Usuario no autenticado.
   *       403:
   *         description: El usuario no tiene permisos de administrador.
   *       404:
   *         description: Producto no encontrado.
   *       500:
   *         description: Error interno del servidor.
   */
  router.delete(
    '/:id',
    authMiddleware(tokenService),
    roleMiddleware('Admin'),
    productController.delete,
  );

  return router;
};
