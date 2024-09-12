import { Inject } from '@nestjs/common';
import { DataSource, MigrationInterface, QueryRunner } from 'typeorm';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';

import { LegalPersonRegistry } from 'src/ai-quip/legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from 'src/ai-quip/legal-person-type/entities/legal-person-type.entity';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
import { LEGAL_PERSON_REGISTRY } from '../legal-person/legal-person-registry.seed';
import { LEGAL_PERSON_TYPE_SEED } from '../legal-person/legal-person-type.seed';
import { LEGAL_PERSON } from '../legal-person/legal-person.seed';
import { LEGAL_PERSON_STRUCTURE } from '../legal-person/legal-person-structure.seed';

export class Seed1576405409740 implements MigrationInterface {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  public async up(_: QueryRunner): Promise<void> {
    // await this.down(_);
    await this.connection
      .getRepository(LegalPersonRegistry)
      .save(LEGAL_PERSON_REGISTRY);
    await this.connection
      .getRepository(LegalPersonType)
      .save(LEGAL_PERSON_TYPE_SEED);
    //await this.connection.getRepository(LegalPerson).save(LEGAL_PERSON);
    await this.connection
      .getRepository(LegalPerson)
      .save(LEGAL_PERSON_STRUCTURE);
    console.log('Legal Person Seeded');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tables: string[] = [
      'legal_person',
      'legal_person_registry',
      'legal_person_type',
    ];
    for (const t of tables) {
      await this.connection.query(`DELETE FROM "${t}"`);
    }
  }
}
