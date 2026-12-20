import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index, Unique } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp9_monthly_report' })
@Unique(['brandModel', 'serviceType', 'year', 'month'])
@Index(['brandModel', 'serviceType'])
@Index(['year', 'month'])
export class Mtp9MonthlyReport extends CBaseEntity {
  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo' })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 20, name: 'service_type' })
  @Field({ description: 'Tipo de servicio: MTL, MTPD, MEDIUM_REPAIR, RG' })
  @AutoMap()
  serviceType: 'MTL' | 'MTPD' | 'MEDIUM_REPAIR' | 'RG';

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes' })
  @AutoMap()
  month: string;

  @Column({ type: 'int', default: 0, name: 'monthly_plan' })
  @Field(() => Int, { description: 'Plan del mes (de MTP-1)', defaultValue: 0 })
  @AutoMap()
  monthlyPlan: number;

  @Column({ type: 'int', default: 0, name: 'real_need' })
  @Field(() => Int, {
    description: 'Necesidad real (avisos MTP-6)',
    defaultValue: 0,
  })
  @AutoMap()
  realNeed: number;

  @Column({ type: 'int', default: 0, name: 'executed' })
  @Field(() => Int, {
    description: 'Ejecutados (sellados MTP-6)',
    defaultValue: 0,
  })
  @AutoMap()
  executed: number;

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 0,
    name: 'plan_compliance',
  })
  @Field(() => Int, {
    description: '% Cumplimiento plan = Ejecutados/Plan * 100',
    defaultValue: 0,
  })
  @AutoMap()
  planCompliance: number;

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 0,
    name: 'need_response',
  })
  @Field(() => Int, {
    description: '% Respuesta necesidad = Ejecutados/NecesidadReal * 100',
    defaultValue: 0,
  })
  @AutoMap()
  needResponse: number;
}
