import { DataSource, MigrationInterface, QueryRunner } from 'typeorm';
import { Inject } from '@nestjs/common';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';
import { Country } from '../../../ai-quip/country/entities/country.entity';
import {
  COUNTRY_SEED,
  LEGAL_PERSON_REGISTRY_SEED,
  LEGAL_PERSON_SEED,
  LEGAL_PERSON_TYPE_SEED,
  PROVINCES_SEED,
} from '../seed';
import { Province } from '../../../ai-quip/province/entities/province.entity';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
import { LegalPersonRegistry } from 'src/ai-quip/legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from 'src/ai-quip/legal-person-type/entities/legal-person-type.entity';

export class Seed1576405409745 implements MigrationInterface {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  public async up(_: QueryRunner): Promise<void> {
    await this.connection.getRepository(Country).save(COUNTRY_SEED);
    await this.connection.getRepository(Province).save(PROVINCES_SEED);
    // await this.connection.getRepository(LegalPerson).save(LEGAL_PERSON_SEED);
    await this.connection
      .getRepository(LegalPersonRegistry)
      .save(LEGAL_PERSON_REGISTRY_SEED);
    await this.connection
      .getRepository(LegalPersonType)
      .save(LEGAL_PERSON_TYPE_SEED);
    console.log('Country and Province Seeded');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tables: string[] = ['country'];
    for (const t of tables) {
      await queryRunner.query(`DELETE FROM "${t}"`);
    }
  }
}
