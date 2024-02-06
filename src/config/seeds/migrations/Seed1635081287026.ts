import { DataSource, MigrationInterface, QueryRunner } from 'typeorm';
import { Inject } from '@nestjs/common';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';
import { Country } from '../../../ai-quip/country/entities/country.entity';

import { COUNTRY_SEED, PROVINCES_SEED } from '../seed';

import { Province } from '../../../ai-quip/province/entities/province.entity';
import { UomSystem } from 'src/ai-quip/uom-system/entities/uom-system.entity';
import { UOM_SEED, UOM_TYPE_SEED } from '../uom-seed/uom';
import { UomType } from 'src/ai-quip/uom-type/entities/uom-type.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';

export class Seed1635081287026 implements MigrationInterface {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  public async up(_: QueryRunner): Promise<void> {
    await this.connection.getRepository(UomSystem).save([
      {
        id: 'fbc19046-53fd-4e09-8ba4-096929312700',
        initials: 'SI',
        name: 'Sistema Internacional',
        isMutable: false,
      },
      {
        id: '80c9eac4-0577-46d9-ae9c-dcd04e07e77f',
        initials: 'US',
        name: 'EEUU',
        isMutable: false,
      },
    ]);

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
