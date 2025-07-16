import { Inject } from '@nestjs/common';
import { DataSource, MigrationInterface, QueryRunner } from 'typeorm';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';

import { UomSystem } from '../../../ai-quip/uom-system/entities/uom-system.entity';
import { UomType } from '../../../ai-quip/uom-type/entities/uom-type.entity';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { UOM_SEED, UOM_TYPE_SEED } from '../uom-seed/uom';

export class Seed1635081287026 implements MigrationInterface {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  public async up(_: QueryRunner): Promise<void> {
    await this.connection.getRepository(UomSystem).save({
      id: 'a0317457-bc67-472c-875f-505bf6a6ece4',
      initials: 'MINCONS',
      name: 'MICONS LEGAL PERSON',
      address: 'A direction',
      titular: 'DUMMY ONE',
      legalPersonRegistry: {
        id: '927eccef-1143-4ee3-9e0a-d051ca9a98d2',
      },
    });

    await this.connection.getRepository(UomType).save(UOM_TYPE_SEED);
    await this.connection.getRepository(Uom).save(UOM_SEED);
    console.log('UOM Seeded');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tables: string[] = ['uom', 'uom_type', 'uom_system'];
    for (const t of tables) {
      await queryRunner.query(`DELETE FROM "${t}"`);
    }
  }
}
