import path from 'path';
import swaggerJsdoc from 'swagger-jsdoc';

import { env } from '../config/env';

const isProduction = env.NODE_ENV === 'production';

const docsPath = path
  .resolve(
    process.cwd(),
    isProduction
      ? 'dist/infrastructure/docs/*.swagger.js'
      : 'src/infrastructure/docs/*.swagger.ts',
  )
  .replace(/\\/g, '/');

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',

    info: {
      title: 'Tecnologym API',
      version: '1.0.0',
      description: 'Documentación de la API REST de Tecnologym',
    },

    servers: [
      {
        url: 'http://localhost:3000/api-docs',
        description: 'Servidor local',
      },
      {
        url: 'https://tecnologym-adso.onrender.com/api-docs',
        description: 'Servidor de producción',
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Introduce el token JWT',
        },
      },

      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            firstName: {
              type: 'string',
              example: 'Carlos',
            },
            lastName: {
              type: 'string',
              example: 'Ramírez',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'carlos@email.com',
            },
            active: {
              type: 'boolean',
              example: true,
            },
            roleName: {
              type: 'string',
              example: 'Cliente',
            },
          },
        },

        CreateUser: {
          type: 'object',
          required: ['firstName', 'lastName', 'email', 'password'],
          properties: {
            firstName: {
              type: 'string',
              example: 'Carlos',
            },
            lastName: {
              type: 'string',
              example: 'Ramírez',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'carlos@email.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'Password123',
            },
            roleId: {
              type: 'string',
              format: 'uuid',
              description: 'Identificador del rol que se asignará al usuario',
            },
          },
        },

        UpdateUser: {
          type: 'object',
          properties: {
            firstName: {
              type: 'string',
              example: 'Carlos',
            },
            lastName: {
              type: 'string',
              example: 'Ramírez',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'carlos@email.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'NewPassword123',
            },
          },
        },

        UserSuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Usuario creado correctamente',
            },
            data: {
              $ref: '#/components/schemas/User',
            },
          },
        },

        UserSuccessResponse2: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Usuario eliminado correctamente',
            },
          },
        },

        UsersSuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            data: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/User',
              },
            },
          },
        },

        UserErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'UNAUTHENTICATED_USER',
                },
                message: {
                  type: 'string',
                  example: 'Usuario no autenticado',
                },
              },
            },
          },
        },

        UserErrorResponse2: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'PERMISSION_DENIED',
                },
                message: {
                  type: 'string',
                  example: 'Permisos de administrador requeridos',
                },
              },
            },
          },
        },

        UserErrorResponse3: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'USER_NOT_FOUND',
                },
                message: {
                  type: 'string',
                  example: 'Usuario no encontrado',
                },
              },
            },
          },
        },

        UserErrorResponseToken: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'AUTHENTICATION_TOKEN_REQUIRED',
                },
                message: {
                  type: 'string',
                  example: 'Token de autenticación requerido',
                },
              },
            },
          },
        },

        UserErrorResponseToken2: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'INVALID_TOKEN_FORMAT',
                },
                message: {
                  type: 'string',
                  example: 'Formato de token inválido',
                },
              },
            },
          },
        },

        UserErrorResponseToken3: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'INVALID_OR_EXPIRED_TOKEN',
                },
                message: {
                  type: 'string',
                  example: 'Token inválido o expirado',
                },
              },
            },
          },
        },

        AuthResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            result: {
              type: 'object',
              properties: {
                user: {
                  $ref: '#/components/schemas/User',
                },
                token: {
                  type: 'string',
                  example: 'eyJhbGciOiJIUzI1NiIs...',
                },
              },
            },
          },
        },
        AuthErrorResponseInvalid: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'ACCOUNT_DISABLED',
                },
                message: {
                  type: 'string',
                  example: 'La cuenta se encuentra deshabilitada.',
                },
              },
            },
          },
        },
        AuthErrorResponseData: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'INCORRECT_PASSWORD_OR_EMAIL',
                },
                message: {
                  type: 'string',
                  example: 'Correo o contraseña incorrectos.',
                },
              },
            },
          },
        },
        ErrorResponseEmailNotExist: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'EMAIL_NOT_EXISTS',
                },
                message: {
                  type: 'string',
                  example: 'El correo carlos@email.com no existe',
                },
              },
            },
          },
        },

        ErrorResponseEmail: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'EMAIL_ALREADY_EXISTS',
                },
                message: {
                  type: 'string',
                  example: 'El correo ya está registrado',
                },
              },
            },
          },
        },
        ErrorResponseRole: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'ROLE_NOT_EXISTS',
                },
                message: {
                  type: 'string',
                  example: 'El rol no existe.',
                },
              },
            },
          },
        },
        ErrorResponseData: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'VALIDATION_ERROR',
                },
                message: {
                  type: 'string',
                  example: 'Los datos enviados no son válidos',
                },
              },
            },
          },
        },
        Category: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              example: 'Camisetas',
            },
            description: {
              type: 'string',
              maxLength: 255,
              nullable: true,
              example: 'Camisetas deportivas y casuales',
            },
          },
        },

        CategoryInput: {
          type: 'object',
          required: ['name'],
          additionalProperties: false,
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              example: 'Camisetas',
            },
            description: {
              type: 'string',
              maxLength: 255,
              example: 'Camisetas deportivas y casuales',
            },
          },
        },

        CategoryUpdateInput: {
          type: 'object',
          additionalProperties: false,
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              example: 'Camisetas deportivas',
            },
            description: {
              type: 'string',
              maxLength: 255,
              example: 'Camisetas para entrenamiento',
            },
          },
        },

        ErrorResponseCategory: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'CATEGORY_NOT_FOUND',
                },
                message: {
                  type: 'string',
                  example: 'Categoría no encontrada',
                },
              },
            },
          },
        },

        Product: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
              example: 'Mancuernas ajustables',
            },
            description: {
              type: 'string',
              example: 'Mancuernas ajustables para entrenamiento en casa.',
            },
            price: {
              type: 'number',
              example: 150000,
            },
            stock: {
              type: 'integer',
              example: 20,
            },
            image: {
              type: 'array',
              nullable: true,
              items: {
                type: 'string',
                format: 'uri',
              },
              example: [
                'https://example.com/images/mancuernas-1.jpg',
                'https://example.com/images/mancuernas-2.jpg',
              ],
            },
            active: {
              type: 'boolean',
              example: true,
            },
            category: {
              type: 'string',
              example: 'Fuerza',
            },
          },
        },

        ErrorServer: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'INTERNAL_SERVER_ERROR',
                },
                message: {
                  type: 'string',
                  example: 'Ha ocurrido un error interno en el servidor',
                },
              },
            },
          },
        },

        ProductInput: {
          type: 'object',
          required: [
            'name',
            'description',
            'price',
            'stock',
            'image',
            'categoryId',
          ],
          properties: {
            name: {
              type: 'string',
              minLength: 3,
              maxLength: 100,
              example: 'Mancuernas ajustables',
            },
            description: {
              type: 'string',
              minLength: 10,
              maxLength: 1000,
              example: 'Mancuernas ajustables para entrenamiento en casa.',
            },
            price: {
              type: 'number',
              exclusiveMinimum: 0,
              example: 150000,
            },
            stock: {
              type: 'integer',
              minimum: 0,
              example: 20,
            },
            image: {
              type: 'array',
              nullable: true,
              items: {
                type: 'string',
                format: 'uri',
              },
              example: ['https://example.com/images/mancuernas-1.jpg'],
            },
            active: {
              type: 'boolean',
              default: true,
              example: true,
            },
            categoryId: {
              type: 'string',
              format: 'uuid',
            },
          },
        },

        ProductUpdateInput: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              minLength: 3,
              maxLength: 100,
            },
            description: {
              type: 'string',
              minLength: 10,
              maxLength: 1000,
            },
            price: {
              type: 'number',
              exclusiveMinimum: 0,
            },
            stock: {
              type: 'integer',
              minimum: 0,
            },
            image: {
              type: 'array',
              nullable: true,
              items: {
                type: 'string',
                format: 'uri',
              },
            },
            active: {
              type: 'boolean',
            },
            categoryId: {
              type: 'string',
              format: 'uuid',
            },
          },
        },

        ProductsResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            data: {
              type: 'object',
              properties: {
                data: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Product',
                  },
                },
                total: {
                  type: 'integer',
                  example: 45,
                },
                page: {
                  type: 'integer',
                  example: 1,
                },
                limit: {
                  type: 'integer',
                  example: 10,
                },
                totalPages: {
                  type: 'integer',
                  example: 5,
                },
              },
            },
          },
        },

        ProductCreatedResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Producto creado correctamente',
            },
            data: {
              $ref: '#/components/schemas/Product',
            },
          },
        },

        ProductUpdatedResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Producto actualizado correctamente',
            },
            data: {
              $ref: '#/components/schemas/Product',
            },
          },
        },

        ProductDeletedResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Producto eliminado correctamente',
            },
          },
        },

        ErrorResponseProduct: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'PRODUCT_NOT_FOUND',
                },
                message: {
                  type: 'string',
                  example: 'Producto no encontrado',
                },
              },
            },
          },
        },

        Cart: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            userId: {
              type: 'string',
              format: 'uuid',
            },
            items: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/CartItem',
              },
            },
          },
        },

        CartSuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Producto agregado al carrito correctamente.',
            },
            data: {
              $ref: '#/components/schemas/Cart',
            },
          },
        },

        CartItem: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            productId: {
              type: 'string',
              format: 'uuid',
            },
            quantity: {
              type: 'integer',
              example: 2,
            },
          },
        },

        AddItemToCart: {
          type: 'object',
          required: ['productId', 'quantity'],
          properties: {
            productId: {
              type: 'string',
              format: 'uuid',
            },
            quantity: {
              type: 'integer',
              minimum: 1,
              example: 2,
            },
          },
        },

        UpdateCartItem: {
          type: 'object',
          required: ['quantity'],
          properties: {
            quantity: {
              type: 'integer',
              minimum: 1,
              example: 5,
            },
          },
        },

        OrderItem: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '550e8400-e29b-41d4-a716-446655440000',
            },
            productId: {
              type: 'string',
              format: 'uuid',
            },
            productName: {
              type: 'string',
              example: 'Camiseta deportiva inteligente',
            },
            quantity: {
              type: 'integer',
              example: 2,
            },
            unitPrice: {
              type: 'number',
              example: 85000,
            },
            subtotal: {
              type: 'number',
              example: 170000,
            },
          },
        },

        Order: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            userId: {
              type: 'string',
              format: 'uuid',
            },
            items: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/OrderItem',
              },
            },
            total: {
              type: 'number',
              example: 170000,
            },
            status: {
              type: 'string',
              enum: [
                'PENDING',
                'CONFIRMED',
                'SHIPPED',
                'DELIVERED',
                'CANCELLED',
              ],
              example: 'PENDING',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },

        CreateOrder: {
          type: 'object',
          required: ['items'],
          properties: {
            items: {
              type: 'array',
              minItems: 1,
              items: {
                type: 'object',
                required: ['productId', 'quantity'],
                properties: {
                  productId: {
                    type: 'string',
                    format: 'uuid',
                  },
                  quantity: {
                    type: 'integer',
                    minimum: 1,
                    example: 2,
                  },
                },
              },
            },
          },
        },

        UpdateOrderStatus: {
          type: 'object',
          required: ['status'],
          properties: {
            status: {
              type: 'string',
              enum: ['CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
              example: 'CONFIRMED',
            },
          },
        },

        OrderSuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              example: 'Pedido creado correctamente',
            },
            data: {
              $ref: '#/components/schemas/Order',
            },
          },
        },

        OrdersPaginatedResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            data: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Order',
              },
            },
            total: {
              type: 'integer',
              example: 25,
            },
            page: {
              type: 'integer',
              example: 1,
            },
            limit: {
              type: 'integer',
              example: 10,
            },
            totalPages: {
              type: 'integer',
              example: 3,
            },
          },
        },
      },
    },
  },

  apis: [docsPath],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
