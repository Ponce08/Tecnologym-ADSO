/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Gestión de pedidos de los usuarios
 */

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Crear un pedido
 *     description: Crea un pedido para el usuario autenticado. Los precios se obtienen directamente de los productos registrados.
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOrder'
 *     responses:
 *       201:
 *         description: Pedido creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrderSuccessResponse'
 *       400:
 *         description: Pedido vacío, productos duplicados, cantidad inválida, producto no disponible o stock insuficiente
 *       401:
 *         description: Usuario no autenticado
 *       404:
 *         description: Producto no encontrado
 */

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Consultar pedidos
 *     description: Los clientes consultan sus propios pedidos. Los administradores pueden consultar pedidos de todos los usuarios y filtrar por usuario.
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED]
 *         description: Filtrar pedidos por estado
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del usuario. Disponible para administradores.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 10
 *         description: Cantidad de pedidos por página
 *     responses:
 *       200:
 *         description: Pedidos consultados correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrdersPaginatedResponse'
 *       401:
 *         description: Usuario no autenticado
 */

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Consultar un pedido por ID
 *     description: Permite consultar un pedido. Los clientes solamente pueden consultar sus propios pedidos; los administradores pueden consultar cualquiera.
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Identificador del pedido
 *     responses:
 *       200:
 *         description: Pedido consultado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Order'
 *       401:
 *         description: Usuario no autenticado
 *       403:
 *         description: No tienes permiso para consultar este pedido
 *       404:
 *         description: Pedido no encontrado
 */

/**
 * @swagger
 * /orders/{id}/status:
 *   patch:
 *     summary: Actualizar el estado de un pedido
 *     description: Permite a un administrador cambiar el estado de un pedido según las transiciones permitidas por el dominio.
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Identificador del pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateOrderStatus'
 *     responses:
 *       200:
 *         description: Pedido actualizado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrderSuccessResponse'
 *       400:
 *         description: Estado de pedido no válido o transición no permitida
 *       401:
 *         description: Usuario no autenticado
 *       403:
 *         description: Permisos de administrador requeridos
 *       404:
 *         description: Pedido no encontrado
 */
