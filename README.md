# Tecnologym - Backend

API REST para **Tecnologym**, una tienda virtual de productos deportivos y tecnológicos. Este backend gestiona la lógica de negocio, la autenticación, la administración de productos y categorías, los pedidos y el carrito de compras.

El proyecto está desarrollado con Node.js, TypeScript, Express y TypeORM, utilizando PostgreSQL como sistema de gestión de base de datos.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **TypeScript:** tipado estático y desarrollo estructurado.
- **Express:** framework para la creación de la API REST.
- **TypeORM:** ORM para la gestión de entidades y operaciones con la base de datos.
- **PostgreSQL:** sistema de gestión de bases de datos relacional.
- **Supabase:** servicio utilizado para alojar la base de datos PostgreSQL.
- **JWT:** autenticación mediante tokens.
- **Zod:** validación de datos de entrada.
- **Bcrypt:** protección de contraseñas mediante hashing.
- **Swagger:** documentación de los endpoints de la API.
- **Cloudinary:** almacenamiento y gestión de imágenes de productos.

## Arquitectura del proyecto

El backend utiliza una estructura basada en los principios de Clean Architecture, separando las responsabilidades para facilitar el mantenimiento, las pruebas y la escalabilidad del sistema.

```text
src/
├── application/
│   ├── use-cases/
│   └── interfaces/
│
├── domain/
│   ├── entities/
│   ├── interfaces/
│   └── errors/
│
├── infrastructure/
│   ├── config/
│   ├── database/
│   ├── entities/
│   ├── repositories/
│   ├── migrations/
│   └── docs/
│
├── presentation/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   └── validators/
│
├── composition/
│
├── app.ts
└── server.ts
```

### Descripción de las capas

- **Domain:** contiene las entidades del dominio, reglas de negocio e interfaces de los repositorios.
- **Application:** contiene los casos de uso que coordinan las operaciones del sistema.
- **Infrastructure:** implementa la persistencia de datos, repositorios, configuración y servicios externos.
- **Presentation:** contiene los controladores, rutas, middlewares y validaciones de las solicitudes HTTP.
- **Composition:** permite conectar las dependencias necesarias para el funcionamiento de los módulos.

## Módulos desarrollados

### 1. Autenticación y usuarios

- Registro de usuarios.
- Inicio de sesión.
- Autenticación mediante JWT.
- Consulta de la información del usuario autenticado.
- Gestión de usuarios y roles.
- Protección de rutas según el rol del usuario.

### 2. Roles

- Administración de roles.
- Asignación de roles a los usuarios.
- Control de permisos para diferenciar usuarios administradores y clientes.

### 3. Categorías

- Creación de categorías.
- Consulta de categorías.
- Actualización de categorías.
- Eliminación de categorías.

### 4. Productos

- Creación de productos.
- Consulta de productos.
- Actualización de información.
- Gestión de precios.
- Gestión de inventario.
- Activación y desactivación de productos.
- Relación de productos con categorías.

### 5. Pedidos

- Creación de pedidos.
- Consulta de pedidos.
- Consulta de pedidos por identificador.
- Consulta de pedidos mediante filtros y paginación.
- Actualización del estado de los pedidos.
- Asociación de pedidos con usuarios y productos.

La creación de pedidos utiliza transacciones de base de datos para mantener la consistencia de la información y controlar la disponibilidad del inventario.

### 6. Carrito de compras

- Consulta del carrito del usuario autenticado.
- Agregar productos al carrito.
- Actualizar cantidades.
- Eliminar productos específicos.
- Vaciar el carrito.

El carrito se encuentra asociado al usuario autenticado.

## Seguridad y validaciones

El backend incorpora diferentes mecanismos para proteger la información y controlar las operaciones:

- Autenticación mediante JSON Web Tokens (JWT).
- Protección de rutas privadas.
- Autorización basada en roles.
- Validación de solicitudes mediante Zod.
- Contraseñas protegidas mediante hashing.
- Manejo centralizado de errores.
- Validación de disponibilidad y existencias de productos.
- Uso de transacciones para operaciones que requieren consistencia de datos.

## Base de datos

La aplicación utiliza PostgreSQL alojado en Supabase.

TypeORM permite gestionar las entidades y las relaciones entre las tablas. Los cambios en la estructura de la base de datos se administran mediante migraciones.

La configuración de TypeORM se encuentra en:

```text
src/infrastructure/config/AppDataSource.ts
```

La sincronización automática de entidades se mantiene deshabilitada para utilizar migraciones como mecanismo de actualización del esquema.

## Documentación de la API

El proyecto incorpora Swagger para documentar los endpoints disponibles.

Una vez iniciado el servidor, la documentación puede consultarse en:

```text
/api-docs
```

Esta documentación permite consultar los endpoints, sus parámetros, las respuestas y los esquemas utilizados por la API.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Acceso a una base de datos PostgreSQL.
- Variables de entorno configuradas.

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al proyecto

```bash
cd Tecnologym-ADSO
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto con los valores correspondientes a la configuración del entorno.

Las variables deben incluir las credenciales de conexión a PostgreSQL, los datos necesarios para JWT y la configuración de los servicios externos utilizados por la aplicación.

No se deben publicar credenciales ni archivos `.env` en el repositorio.

### 5. Ejecutar el servidor en desarrollo

```bash
npm run dev
```

El servidor iniciará utilizando el archivo:

```text
src/server.ts
```

## Scripts disponibles

| Comando                      | Descripción                                                                 |
| ---------------------------- | --------------------------------------------------------------------------- |
| `npm run dev`                | Ejecuta el servidor en desarrollo.                                          |
| `npm run migration:generate` | Genera una migración a partir de los cambios detectados en las entidades.   |
| `npm run migration:run`      | Ejecuta las migraciones en el entorno configurado.                          |
| `npm run migration:run:prod` | Ejecuta las migraciones utilizando los archivos compilados para producción. |

## Despliegue

El backend se encuentra preparado para ejecutarse en un entorno de producción y se ha trabajado con **Render** como plataforma de despliegue.

La base de datos PostgreSQL se encuentra alojada en Supabase.

La aplicación utiliza variables de entorno para configurar la conexión a los servicios externos y evitar exponer información sensible.

## Integración con el frontend

El backend proporciona una API REST que permite al frontend desarrollado en React consumir las funcionalidades de autenticación, consulta de productos, gestión del carrito y operaciones relacionadas con pedidos.

## Autoría

**Proyecto:** Tecnologym  
**Tipo:** Aplicación web de comercio electrónico  
**Tecnologías principales:** Node.js, TypeScript, Express, TypeORM y PostgreSQL.  
**Contexto:** Proyecto de formación SENA.
