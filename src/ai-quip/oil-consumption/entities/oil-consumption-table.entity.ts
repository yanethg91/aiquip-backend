import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionRange } from './oil-consumption-range.entity';
import { ConsumptionTableType } from './consumption-table-type.enum';

registerEnumType(ConsumptionTableType, {
  name: 'ConsumptionTableType',
  description: 'Tipo de tabla de consumo de aceite',
});

@ObjectType()
@Entity({ name: 'oil_consumption_table' })
export class OilConsumptionTable extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  @Field({ description: 'Nombre de la tabla', nullable: false })
  @AutoMap()
  name: string;

  @Column({
    type: 'enum',
    enum: ConsumptionTableType,
    nullable: false,
  })
  @Field(() => ConsumptionTableType, {
    description: 'Tipo de tabla (HIDRAULICO o TRANSMISION)',
    nullable: false,
  })
  @AutoMap()
  type: ConsumptionTableType;

  @OneToMany(() => OilConsumptionRange, (range) => range.consumptionTable, {
    cascade: true,
    eager: true,
  })
  @Field(() => [OilConsumptionRange], {
    description: 'Rangos de consumo',
  })
  @AutoMap(() => [OilConsumptionRange])
  ranges: OilConsumptionRange[];
}
