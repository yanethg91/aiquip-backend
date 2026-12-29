import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Equipment } from './equipment.entity';
import { EquipmentService } from './equipment.service';
import { AuditLog } from '../infra/audit-log/audit-log.entity';
import { PaginateDTO } from '../../common/dto/paginate.dto';

@ObjectType('EquipmentPage')
export class EquipmentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Equipment], { nullable: 'items' })
  items: Equipment[];
}

@InputType()
export class CreateEquipmentInput {
  @Field(() => String, { nullable: true })
  classifier?: string;

  @Field(() => String, { nullable: true })
  noInventary?: string;

  @Field(() => Boolean, { nullable: true })
  original?: boolean;

  @Field(() => String, { nullable: true })
  vin?: string;

  @Field(() => String, { nullable: true })
  tuition?: string;

  @Field(() => String, { nullable: true })
  sNumber?: string;

  @Field(() => Number, { nullable: true })
  fundamental?: number;

  @Field(() => String, { nullable: true })
  uomPF?: string;

  @Field(() => Number, { nullable: true })
  manofactureYear?: number;

  @Field(() => Number, { nullable: true })
  startUp?: number;

  @Field(() => Number, { nullable: true })
  adqValue?: number;

  @Field(() => Number, { nullable: true })
  weigth?: number;

  @Field(() => String, { nullable: true })
  uomW?: string;

  @Field(() => Number, { nullable: true })
  useLife?: number;

  @Field(() => Number, { nullable: true })
  price?: number;

  @Field(() => Number, { nullable: true })
  weigthG?: number;

  @Field(() => String, { nullable: true })
  uomWG?: string;

  @Field(() => String, { nullable: true })
  initialValue?: string;

  @Field(() => String, { nullable: true })
  observation?: string;

  @Field(() => String, { nullable: true })
  currentSituation?: string;

  @Field(() => String, { nullable: true })
  technicalState?: string;

  @Field(() => String, { nullable: true })
  legalPerson?: string;

  @Field(() => String, { nullable: true })
  province?: string;

  @Field(() => String, { nullable: true })
  tankCapacity?: string;

  @Field(() => Boolean, { nullable: true })
  isBlocked?: boolean;

  @Field(() => Boolean, { nullable: true })
  isDecommissioned?: boolean;

  @Field(() => String, { nullable: true })
  downgradeDate?: string;

  @Field(() => String, { nullable: true })
  downgradeType?: string;

  @Field(() => [String], { nullable: true })
  documentIds?: string[];
}

@InputType()
export class UpdateEquipmentInput extends CreateEquipmentInput {
  @Field(() => ID)
  id: string;
}

@InputType('CreateEquipmentWheelInput')
export class CreateEquipmentWheelInput {
  @Field(() => String, { nullable: true })
  measure?: string;

  @Field(() => String, { nullable: true })
  rin?: string;

  @Field(() => Number, { nullable: true })
  amount?: number;
}

@InputType('CreateEquipmentBatteryInput')
export class CreateEquipmentBatteryInput {
  @Field(() => String, { nullable: true })
  voltage?: string;

  @Field(() => String, { nullable: true })
  amperage?: string;

  @Field(() => Number, { nullable: true })
  amount?: number;
}

@InputType('CreateEquipmentEngineInput')
export class CreateEquipmentEngineInput {
  @Field(() => String, { nullable: true })
  engineType?: string;

  @Field(() => String, { nullable: true })
  serialNumber?: string;

  @Field(() => String, { nullable: true })
  brandModel?: string;

  @Field(() => Number, { nullable: true })
  power?: number;

  @Field(() => String, { nullable: true })
  uom?: string;
}

@Resolver(() => Equipment)
export class EquipmentResolver {
  constructor(private readonly service: EquipmentService) {}

  @Query(() => EquipmentPage, { name: 'getEquipment' })
  async getEquipment(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('legalPersonId', { type: () => String, nullable: true }) legalPersonId?: string | null,
  ) {
    return this.service.findPaginated(paginationDto, legalPersonId);
  }

  /** Variante antigua del contrato con la misma respuesta. */
  @Query(() => EquipmentPage, { name: 'getOneEquipment' })
  async getOneEquipment(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('legalPersonId', { type: () => String, nullable: true }) legalPersonId?: string | null,
  ) {
    return this.service.findPaginated(paginationDto, legalPersonId);
  }

  @Query(() => Equipment, { name: 'getEquipmentById', nullable: true })
  async getEquipmentById(@Args('id', { type: () => ID }) id: string) {
    return this.service.findOneById(id);
  }

  @Mutation(() => Equipment, { name: 'createEquipment' })
  async createEquipment(
    @Args('createEquipment') createEquipment: CreateEquipmentInput,
    @Args('equipmentWheel', { type: () => [CreateEquipmentWheelInput], nullable: 'itemsAndList' }) equipmentWheel?: CreateEquipmentWheelInput[],
    @Args('equipmentBattery', { type: () => [CreateEquipmentBatteryInput], nullable: 'itemsAndList' }) equipmentBattery?: CreateEquipmentBatteryInput[],
    @Args('equipmentEngine', { type: () => [CreateEquipmentEngineInput], nullable: 'itemsAndList' }) equipmentEngine?: CreateEquipmentEngineInput[],
  ) {
    return this.service.createEquipment(createEquipment as any, equipmentWheel ?? [], equipmentBattery ?? [], equipmentEngine ?? []);
  }

  @Mutation(() => Equipment, { name: 'updateEquipment' })
  async updateEquipment(
    @Args('updateEquipment') updateEquipment: UpdateEquipmentInput,
    @Args('equipmentWheel', { type: () => [CreateEquipmentWheelInput], nullable: 'itemsAndList' }) equipmentWheel?: CreateEquipmentWheelInput[],
    @Args('equipmentBattery', { type: () => [CreateEquipmentBatteryInput], nullable: 'itemsAndList' }) equipmentBattery?: CreateEquipmentBatteryInput[],
    @Args('equipmentEngine', { type: () => [CreateEquipmentEngineInput], nullable: 'itemsAndList' }) equipmentEngine?: CreateEquipmentEngineInput[],
  ) {
    const { id, ...rest } = updateEquipment;
    return this.service.updateEquipment(id, rest as any, equipmentWheel, equipmentBattery, equipmentEngine);
  }

  @Mutation(() => Boolean, { name: 'removeEquipment' })
  async removeEquipment(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.removeEquipment(ids ?? []);
  }

  /** Vincula una solicitud de baja por traslado al equipo (flujo SICONS). */
  @Mutation(() => Equipment, { name: 'updateRequestForTransferDowngrade', nullable: true })
  async updateRequestForTransferDowngrade(
    @Args('equipmentID') equipmentID: string,
    @Args('downgradeRequestId') downgradeRequestId: string,
  ) {
    return this.service['repo'].save({ id: equipmentID, downgradeType: downgradeRequestId });
  }

  /** Vincula una solicitud de baja técnica al equipo (flujo SICONS). */
  @Mutation(() => Equipment, { name: 'updateRequestTechnicalDowngrade', nullable: true })
  async updateRequestTechnicalDowngrade(
    @Args('equipmentID') equipmentID: string,
    @Args('downgradeRequestId') downgradeRequestId: string,
  ) {
    return this.service['repo'].save({ id: equipmentID, downgradeType: downgradeRequestId });
  }
  /** RF-INV-19: histórico de cambios de situación/estado técnico del equipo. */
  @Query(() => [AuditLog], { name: 'historicoCambiosEquipo', nullable: 'items' })
  async historicoCambiosEquipo(@Args('equipmentId', { type: () => String }) equipmentId: string) {
    return this.service.historicoCambios(equipmentId);
  }

  /** RF-INV-19: cambiar situación actual y estado técnico B/R/M (con histórico). */
  @Mutation(() => Equipment, { name: 'changeEquipmentState' })
  async changeEquipmentState(
    @Args('equipmentId', { type: () => String }) equipmentId: string,
    @Args('currentSituationId', { type: () => String, nullable: true }) currentSituationId?: string,
    @Args('technicalStateId', { type: () => String, nullable: true }) technicalStateId?: string,
    @Args('userId', { type: () => String, nullable: true }) userId?: string,
  ) {
    return this.service.changeState(equipmentId, currentSituationId, technicalStateId, userId);
  }

}
