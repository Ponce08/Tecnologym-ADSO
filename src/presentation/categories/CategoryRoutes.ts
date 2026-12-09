import { Router } from 'express';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { authMiddleware } from '../middlewares/authMiddleware';
import { CategoryController } from './CategoryController';
import { tokenService } from '../../composition/root';
import { validateMiddleware } from '../middlewares/validateMiddleware';
import {
  categorySchema,
  updateCategorySchema,
} from '../../infrastructure/schemas-zod/categories/category.schema';

export function CategoryRoutes(categoryController: CategoryController): Router {
  const router = Router();

  router.use(authMiddleware(tokenService));
  router.use(roleMiddleware('Admin'));

  /**
   * @swagger
   * /categories:
   *   get:
   *     summary: Obtener todas las categorías
   *     description: Devuelve el listado de categorías registradas.
   *     tags: [Categories]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Categorías obtenidas correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 data:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Category'
   *       401:
   *         description: Token ausente o inválido.
   *       403:
   *         description: Acceso restringido a administradores.
   */

  router.get('/', categoryController.getAll);

  /**
   * @swagger
   * /categories/{id}:
   *   get:
   *     summary: Obtener una categoría por ID
   *     description: Busca una categoría específica mediante su identificador.
   *     tags: [Categories]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador de la categoría.
   *         schema:
   *           type: string
   *           format: uuid
   *     responses:
   *       200:
   *         description: Categoría obtenida correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 data:
   *                   $ref: '#/components/schemas/Category'
   *       401:
   *         description: Token ausente o inválido.
   *       403:
   *         description: Acceso restringido a administradores.
   *       404:
   *         description: Categoría no encontrada.
   */

  router.get('/:id', categoryController.getById);

  /**
   * @swagger
   * /categories:
   *   post:
   *     summary: Crear una categoría
   *     description: Registra una nueva categoría. Solo los administradores pueden realizar esta operación.
   *     tags: [Categories]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CategoryInput'
   *     responses:
   *       201:
   *         description: Categoría creada correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 data:
   *                   $ref: '#/components/schemas/Category'
   *       400:
   *         description: Datos de entrada inválidos.
   *       401:
   *         description: Token ausente o inválido.
   *       403:
   *         description: El usuario no tiene permisos de administrador.
   *       409:
   *         description: La categoría ya existe.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */

  router.post(
    '/',
    validateMiddleware(categorySchema),
    categoryController.create,
  );

  /**
   * @swagger
   * /categories/{id}:
   *   put:
   *     summary: Actualizar una categoría
   *     description: Actualiza los datos de una categoría existente. Solo los administradores pueden realizar esta operación.
   *     tags: [Categories]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador de la categoría.
   *         schema:
   *           type: string
   *           format: uuid
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CategoryUpdateInput'
   *     responses:
   *       200:
   *         description: Categoría actualizada correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 data:
   *                   $ref: '#/components/schemas/Category'
   *       400:
   *         description: Datos de entrada inválidos.
   *       401:
   *         description: Token ausente o inválido.
   *       403:
   *         description: Acceso restringido a administradores.
   *       404:
   *         description: Categoría no encontrada.
   *       409:
   *         description: Ya existe una categoría con ese nombre.
   */

  router.put(
    '/:id',
    validateMiddleware(updateCategorySchema),
    categoryController.update,
  );

  /**
   * @swagger
   * /categories/{id}:
   *   delete:
   *     summary: Eliminar una categoría
   *     description: Elimina una categoría mediante su identificador.
   *     tags: [Categories]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador de la categoría.
   *         schema:
   *           type: string
   *           format: uuid
   *     responses:
   *       204:
   *         description: Categoría eliminada correctamente.
   *       401:
   *         description: Token ausente o inválido.
   *       403:
   *         description: Acceso restringido a administradores.
   *       404:
   *         description: Categoría no encontrada.
   */

  router.delete('/:id', categoryController.delete);

  return router;
}
