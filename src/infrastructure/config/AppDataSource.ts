import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from './env';
import { UserEntity } from '../database/typeorm/entities/UserEntity';
import { RoleEntity } from '../database/typeorm/entities/RoleEntity';
import { CategoryEntity } from '../database/typeorm/entities/CategoryEntity';
import { ProductEntity } from '../database/typeorm/entities/ProductEntity';
import { OrderEntity } from '../database/typeorm/entities/OrderEntity';
import { OrderItemEntity } from '../database/typeorm/entities/OrderItemEntity';
import { CartEntity } from '../database/typeorm/entities/CartEntity';
import { CartItemEntity } from '../database/typeorm/entities/CartItemEntity';
import { join } from 'path';
/**
 * Configuración de la fuente de datos principal de la aplicación.
 *
 * Esta instancia administra la conexión con la base de datos PostgreSQL
 * alojada en Supabase mediante TypeORM. Además, permite ejecutar consultas,
 * gestionar entidades y realizar operaciones sobre la base de datos.
 */

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: env.DB_HOST,
  port: env.DB_PORT,
  username: env.DB_USERNAME,
  password: env.DB_PASSWORD,
  database: env.DB_DATABASE,

  synchronize: false,

  logging: true,

  entities: [
    UserEntity,
    RoleEntity,
    CategoryEntity,
    ProductEntity,
    OrderEntity,
    OrderItemEntity,
    CartEntity,
    CartItemEntity,
  ],

  migrations: [join(__dirname, '../database/migrations/*{.ts,.js}')],
});

export async function connectDatabase(): Promise<void> {
  await AppDataSource.initialize();

  console.log('✅ Base de datos conectada.');
}
