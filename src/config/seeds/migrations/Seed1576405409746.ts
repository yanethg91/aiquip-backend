import { DataSource, MigrationInterface, QueryRunner } from 'typeorm';
import { Inject } from '@nestjs/common';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';
import {
  LEGAL_PERSON_REGISTRY_SEED,
  LEGAL_PERSON_SEED,
  LEGAL_PERSON_TYPE_SEED,
} from '../seed';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
import { LegalPersonRegistry } from 'src/ai-quip/legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from 'src/ai-quip/legal-person-type/entities/legal-person-type.entity';

export class Seed1576405409746 implements MigrationInterface {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  public async up(_: QueryRunner): Promise<void> {
    await this.connection
      .getRepository(LegalPersonRegistry)
      .save(LEGAL_PERSON_REGISTRY_SEED);
    await this.connection
      .getRepository(LegalPersonType)
      .save(LEGAL_PERSON_TYPE_SEED);
    await this.connection.getRepository(LegalPerson).save(LEGAL_PERSON_SEED);
    console.log('Legal Person Seeded');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tables: string[] = [
      'legal_person',
      'legal_person_registry',
      'legal_person_type',
    ];
    for (const t of tables) {
      await queryRunner.query(`DELETE FROM "${t}"`);
    }
  }
}
