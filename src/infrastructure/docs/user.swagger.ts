/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestión de usuarios de Tecnologym
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Consultar todos los usuarios
 *     description: Obtiene el listado de usuarios registrados. Disponible únicamente para administradores.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuarios consultados correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsersSuccessResponse'
 *       401:
 *         description: Usuario no autenticado
 *       403:
 *         description: Permisos de administrador requeridos
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Consultar un usuario por ID
 *     description: Obtiene la información de un usuario registrado. Requiere autenticación.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Identificador del usuario
 *     responses:
 *       200:
 *         description: Usuario consultado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserSuccessResponse'
 *       401:
 *         description: Usuario no autenticado
 *       404:
 *         description: Usuario no encontrado
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un usuario
 *     description: Registra un nuevo usuario. Disponible únicamente para administradores.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUser'
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserSuccessResponse'
 *       400:
 *         description: Datos de usuario inválidos
 *       401:
 *         description: Usuario no autenticado
 *       403:
 *         description: Permisos de administrador requeridos
 *       409:
 *         description: El correo electrónico ya está registrado
 */

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Actualizar un usuario
 *     description: Permite actualizar los datos de un usuario. Requiere autenticación.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Identificador del usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUser'
 *     responses:
 *       200:
 *         description: Usuario actualizado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserSuccessResponse'
 *       400:
 *         description: Datos de actualización inválidos
 *       401:
 *         description: Usuario no autenticado
 *       404:
 *         description: Usuario no encontrado
 */

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Eliminar un usuario
 *     description: Elimina un usuario registrado. Disponible únicamente para administradores.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Identificador del usuario
 *     responses:
 *       200:
 *         description: Usuario eliminado correctamente
 *       401:
 *         description: Usuario no autenticado
 *       403:
 *         description: Permisos de administrador requeridos
 *       404:
 *         description: Usuario no encontrado
 */
