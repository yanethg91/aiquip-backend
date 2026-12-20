import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEquipmentHourlyCostProfilePartida1796062911932
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "equipment_hourly_cost_profile_partida" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "profileId" uuid NOT NULL,
        "grupo" integer NOT NULL,
        "numero" integer NOT NULL,
        "nombre" character varying(150) NOT NULL,
        "formula" text,
        "origen" character varying(20) NOT NULL DEFAULT 'MANUAL',
        "valorDato1" double precision,
        "valorDato2" double precision,
        "valorCalculado" double precision,
        "importeHora" double precision NOT NULL DEFAULT 0,
        "referenciaNomencladorId" uuid,
        "reglaAplicadaId" uuid,
        "orden" integer NOT NULL DEFAULT 0,
        "visible" boolean NOT NULL DEFAULT true,
        "editable" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_equipment_hourly_cost_profile_partida" PRIMARY KEY ("id"),
        CONSTRAINT "FK_partida_profile" FOREIGN KEY ("profileId") REFERENCES "equipment_hourly_cost_profile"("id") ON DELETE CASCADE
      );
      CREATE INDEX "IDX_partida_profile_grupo_numero" ON "equipment_hourly_cost_profile_partida" ("profileId", "grupo", "numero");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_partida_profile_grupo_numero";
      DROP TABLE IF EXISTS "equipment_hourly_cost_profile_partida";
    `);
  }
}
