import {MigrationInterface, QueryRunner} from "typeorm";

export class CreateEmployeesAndStorageLocations1796731025247 implements MigrationInterface {
    name = 'CreateEmployeesAndStorageLocations1796731025247'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "storage_locations" (
                "id" SERIAL NOT NULL,
                "name" character varying NOT NULL,
                "employee_id" integer,
                CONSTRAINT "PK_1f8980d88f9ebaba668dddd27cc" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "employees" (
                "id" SERIAL NOT NULL,
                "full_name" character varying NOT NULL,
                "rank" character varying NOT NULL,
                "position" character varying NOT NULL,
                C
ONSTRAINT "PK_b9535a98350d5b26e7eb0c26af4" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            ALTER TABLE "storage_locations"
            ADD CONSTRAINT "FK_8775dcb58ac1f6d94df390f0ef3" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "storage_locations" DROP CONSTRAINT "FK_8775dcb58ac1f6d94df390f0ef3"
        `);
        await queryRunner.query(`
            DROP TABLE "employees"
        `);
        await queryRunner.query(`
            DROP TABLE "storage_locations"
        `);
    }

}