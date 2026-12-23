import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveCartModule1798040000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "cart_items"`);
    await queryRunner.query(`DROP TABLE "carts"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Restaurar las tablas y sus relaciones.
  }
}
