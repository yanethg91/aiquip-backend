import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { KmAcumuladoMes, KmRecord, KmTransportC33 } from './km-record.entity';
import { KmRecordService } from './km-record.service';
import { CreateKmRecordInput, UpdateKmRecordInput } from './km-record.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('KmRecordPage')
export class KmRecordPage {
  @Field(() => Int)
  count: number;

  @Field(() => [KmRecord], { nullable: 'items' })
  items: KmRecord[];
}

@Resolver(() => KmRecord)
export class KmRecordResolver {
  constructor(private readonly service: KmRecordService) {}

  @Query(() => KmRecordPage, { name: 'kmRecordRecords' })
  async kmRecordRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-12: bitácora diaria de km por equipo (fuente MTP-6). */
  @Query(() => [KmRecord], { name: 'kmRecordsByEquipment' })
  async kmRecordsByEquipment(
    @Args('equipmentId', { type: () => String }) equipmentId: string,
    @Args('year', { type: () => String, nullable: true }) year?: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.byEquipment(equipmentId, year, month);
  }

  /** RF-EXP-12: acumulado mensual recalculable por equipo. */
  @Query(() => KmAcumuladoMes, { name: 'kmAcumuladoMes' })
  async kmAcumuladoMes(
    @Args('equipmentId', { type: () => String }) equipmentId: string,
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String }) month: string,
  ) {
    return this.service.acumuladoMes(equipmentId, year, month);
  }

  /** RF-EXP-12: producción de transporte para el C-33 (viajes x capacidad). */
  @Query(() => [KmTransportC33], { name: 'kmTransportC33' })
  async kmTransportC33(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String }) month: string,
  ) {
    return this.service.transportC33(year, month);
  }

  @Mutation(() => KmRecord, { name: 'createKmRecord' })
  async createKmRecord(@Args('input') input: CreateKmRecordInput) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => KmRecord, { name: 'updateKmRecord' })
  async updateKmRecord(@Args('input') input: UpdateKmRecordInput) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteKmRecord' })
  async deleteKmRecord(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
