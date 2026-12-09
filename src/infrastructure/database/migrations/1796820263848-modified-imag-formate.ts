import { MigrationInterface, QueryRunner } from "typeorm";

export class ModifiedImagFormate1796820263848 implements MigrationInterface {
    name = 'ModifiedImagFormate1796820263848'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "image"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "image" character varying array`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "image"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "image" character varying(500)`);
    }

}
