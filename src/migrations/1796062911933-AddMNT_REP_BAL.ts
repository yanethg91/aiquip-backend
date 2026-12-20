import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddMNT_REP_BAL1796062911933 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      -- Balance Model 1
      CREATE TABLE IF NOT EXISTS "balance_model1" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "entity_code" character varying(20) NOT NULL,
        "province_code" character varying(20) NOT NULL,
        "year" character varying(10) NOT NULL,
        "period_type" character varying(10) NOT NULL,
        "equipment_code" character varying(50) NOT NULL,
        "equipment_type" character varying(50) NOT NULL,
        "brand_model" character varying(100) NOT NULL,
        "country" character varying(50) NOT NULL,
        "technical_params" jsonb,
        "unit_price" numeric(14, 2) NOT NULL,
        "consumption_index" numeric(10, 2) NOT NULL,
        "total_inventory" integer NOT NULL DEFAULT 0,
        "paralyzed_inventory" integer NOT NULL DEFAULT 0,
        "active_park" integer NOT NULL DEFAULT 0,
        "base_year_quantity" integer NOT NULL DEFAULT 0,
        "base_year_value" numeric(14, 2) NOT NULL DEFAULT 0,
        "surplus" integer NOT NULL DEFAULT 0,
        "write_offs" integer NOT NULL DEFAULT 0,
        "replacement" integer NOT NULL DEFAULT 0,
        "expansion" integer NOT NULL DEFAULT 0,
        "plan_year_total_need" integer NOT NULL DEFAULT 0,
        "plan_year_to_repair" integer NOT NULL DEFAULT 0,
        "age_0_4" integer NOT NULL DEFAULT 0,
        "age_5_9" integer NOT NULL DEFAULT 0,
        "age_10_14" integer NOT NULL DEFAULT 0,
        "age_15_plus" integer NOT NULL DEFAULT 0,
        "plan_inventory_value" numeric(14, 2) NOT NULL DEFAULT 0,
        "is_frozen" boolean NOT NULL DEFAULT false,
        "certified_by" character varying(100),
        "certified_date" date,
        CONSTRAINT "PK_balance_model1" PRIMARY KEY ("id")
      );
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_balance_model1_entity_province_year_period_equipment" ON "balance_model1" ("entity_code", "province_code", "year", "period_type", "equipment_code");
      CREATE INDEX IF NOT EXISTS "IDX_balance_model1_entity_year_period" ON "balance_model1" ("entity_code", "year", "period_type");
      CREATE INDEX IF NOT EXISTS "IDX_balance_model1_brand_model_year" ON "balance_model1" ("brand_model", "year");

      -- Balance Model 2
      CREATE TABLE IF NOT EXISTS "balance_model2" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "entity_code" character varying(20) NOT NULL,
        "year" character varying(10) NOT NULL,
        "column_type" character varying(10) NOT NULL,
        "f1" numeric(18, 2),
        "f2" numeric(18, 2),
        "f3" numeric(10, 4),
        "f4" numeric(14, 2),
        "f5" numeric(14, 2),
        "f6" numeric(10, 4),
        "f7" numeric(14, 2),
        "f8" numeric(14, 2),
        "f9" numeric(14, 2),
        "f10" numeric(14, 2),
        "f11" numeric(14, 2),
        "f12" numeric(14, 2),
        "f13" numeric(14, 2),
        "f14" numeric(14, 2),
        "f15" numeric(14, 2),
        "f16" numeric(14, 2),
        "f17" numeric(14, 2),
        "f18" numeric(14, 2),
        "f19" numeric(14, 2),
        "f20" numeric(14, 2),
        "f21" numeric(14, 2),
        "f22" numeric(14, 2),
        "f23" numeric(14, 2),
        "f24" numeric(14, 2),
        "f25" numeric(14, 2),
        "f26" numeric(14, 2),
        "f27" numeric(14, 2),
        "f28" numeric(14, 2),
        "f29" numeric(14, 2),
        "f30" numeric(14, 2),
        "f31" numeric(14, 2),
        "f32" numeric(18, 2),
        "f33" numeric(14, 2),
        "diff_plan_base" numeric(14, 2),
        "ratio_plan_base" numeric(10, 4),
        CONSTRAINT "PK_balance_model2" PRIMARY KEY ("id")
      );
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_balance_model2_entity_year_column" ON "balance_model2" ("entity_code", "year", "column_type");
      CREATE INDEX IF NOT EXISTS "IDX_balance_model2_entity_year" ON "balance_model2" ("entity_code", "year");

      -- Balance C39-01
      CREATE TABLE IF NOT EXISTS "balance_c39_01_capacity" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "entity_code" character varying(20) NOT NULL,
        "year" character varying(10) NOT NULL,
        "brand_model" character varying(100) NOT NULL,
        "real_capacity" integer NOT NULL,
        "capacity_value" numeric(14, 2) NOT NULL,
        "active_park" integer,
        "inventory_value" numeric(14, 2),
        CONSTRAINT "PK_balance_c39_01_capacity" PRIMARY KEY ("id")
      );
      CREATE INDEX IF NOT EXISTS "IDX_balance_c39_01_entity_year" ON "balance_c39_01_capacity" ("entity_code", "year");

      -- Balance C39-02
      CREATE TABLE IF NOT EXISTS "balance_c39_02_employment" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "entity_code" character varying(20) NOT NULL,
        "year" character varying(10) NOT NULL,
        "brand_model" character varying(100) NOT NULL,
        "employment_index" numeric(14, 2) NOT NULL,
        "employment_value" numeric(14, 2) NOT NULL,
        "average_workers" numeric(14, 2),
        "productivity_per_worker" numeric(14, 2),
        CONSTRAINT "PK_balance_c39_02_employment" PRIMARY KEY ("id")
      );
      CREATE INDEX IF NOT EXISTS "IDX_balance_c39_02_entity_year" ON "balance_c39_02_employment" ("entity_code", "year");

      -- Balance C39-03
      CREATE TABLE IF NOT EXISTS "balance_c39_03_mechanized_work" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "entity_code" character varying(20) NOT NULL,
        "year" character varying(10) NOT NULL,
        "brand_model" character varying(100) NOT NULL,
        "mechanized_work_value" numeric(14, 2) NOT NULL,
        "gross_margin" numeric(14, 2) NOT NULL,
        CONSTRAINT "PK_balance_c39_03_mechanized_work" PRIMARY KEY ("id")
      );
      CREATE INDEX IF NOT EXISTS "IDX_balance_c39_03_entity_year" ON "balance_c39_03_mechanized_work" ("entity_code", "year");

      -- MNT MTP1 Annual Plan
      CREATE TABLE IF NOT EXISTS "mtp1_annual_plan" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "version" integer NOT NULL DEFAULT 1,
        "isMutable" boolean NOT NULL DEFAULT true,
        "sigla" character varying(20) NOT NULL,
        "plan_year" character varying(10) NOT NULL,
        "previous_two_years" jsonb,
        "first_semester_current" jsonb,
        "estimated_current_year" jsonb,
        "estimated_plan_year" jsonb,
        "planned_services" jsonb,
        "pending_rgs" jsonb NOT NULL DEFAULT '[]',
        "status" character varying(20) NOT NULL DEFAULT 'DRAFT',
        CONSTRAINT "PK_mtp1_annual_plan" PRIMARY KEY ("id")
      );
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_mtp1_annual_plan_sigla_year" ON "mtp1_annual_plan" ("sigla", "plan_year");
      CREATE INDEX IF NOT EXISTS "IDX_mtp1_annual_plan_status" ON "mtp1_annual_plan" ("status");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_mtp1_annual_plan_status"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_mtp1_annual_plan_sigla_year"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "mtp1_annual_plan"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_c39_03_entity_year"`,
    );
    await queryRunner.query(
      `DROP TABLE IF EXISTS "balance_c39_03_mechanized_work"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_c39_02_entity_year"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "balance_c39_02_employment"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_c39_01_entity_year"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "balance_c39_01_capacity"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_model2_entity_year"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_model2_entity_year_column"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "balance_model2"`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_model1_brand_model_year"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_model1_entity_year_period"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_balance_model1_entity_province_year_period_equipment"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "balance_model1"`);
  }
}
