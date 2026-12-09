import { Router } from 'express';

import { AuthController } from './AuthController';

import { validateMiddleware } from '../middlewares/validateMiddleware';

import { registerSchema } from '../../infrastructure/schemas-zod/auth/register.schema';
import { loginSchema } from '../../infrastructure/schemas-zod/auth/login.schema';

export function AuthRoutes(authController: AuthController): Router {
  const router = Router();

  /**
   * @swagger
   * tags:
   *   name: Auth
   *   description: Autenticación y gestión de acceso de usuarios
   */

  /**
   * @swagger
   * /auth/register:
   *   post:
   *     summary: Registrar un nuevo usuario
   *     description: Registra un usuario con el rol Cliente asignado automáticamente.
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - firstName
   *               - lastName
   *               - email
   *               - password
   *             properties:
   *               firstName:
   *                 type: string
   *                 minLength: 2
   *                 maxLength: 100
   *                 example: Yonathan
   *               lastName:
   *                 type: string
   *                 minLength: 2
   *                 maxLength: 100
   *                 example: Ponce
   *               email:
   *                 type: string
   *                 format: email
   *                 example: usuario@email.com
   *               password:
   *                 type: string
   *                 minLength: 8
   *                 maxLength: 100
   *                 example: Usuario123
   *
   *     responses:
   *       201:
   *         description: Usuario registrado correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 result:
   *                   $ref: '#/components/schemas/User'
   *       400:
   *         description: Datos de entrada inválidos.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: El rol no existe.
   *       409:
   *         description: El correo electrónico ya está registrado.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */

  router.post(
    '/register',
    validateMiddleware(registerSchema),
    authController.register,
  );

  /**
   * @swagger
   * /auth/login:
   *   post:
   *     summary: Iniciar sesión
   *     description: Autentica un usuario y devuelve sus credenciales de acceso.
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *             properties:
   *               email:
   *                 type: string
   *                 format: email
   *                 example: usuario@email.com
   *               password:
   *                 type: string
   *                 example: Usuario123
   *     responses:
   *       200:
   *         description: Inicio de sesión exitoso.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/AuthResponse'
   *       400:
   *         description: Datos de entrada inválidos.
   *       401:
   *         description: Cuenta deshabilitada o credenciales incorrectas.
   *       404:
   *         description: Usuario o rol no encontrado.
   */

  router.post('/login', validateMiddleware(loginSchema), authController.login);

  return router;
}
