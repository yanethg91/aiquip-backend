import { Field, Float, InputType, Int, ObjectType, Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportGeneratorService } from './report-generator.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { Equipment } from '../equipment/equipment.entity';
import { Depreciation } from '../depreciation/depreciation.entity';
import { LegalPersonWithEquipmentCount } from '../legal-person/legal-person.entity';
import { TechnicalDowngradeRequest } from '../downgrades/technical-downgrade/technical-downgrade.entity';
import { EquipmentStandard } from '../nomenclators/equipment-standard/equipment-standard.entity';

@ObjectType('EquipmentList')
export class EquipmentList {
  @Field(() => Number, { nullable: true })
  count?: number;

  @Field(() => [Equipment], { nullable: 'itemsAndList' })
  items?: Equipment[];
}

@ObjectType('DepreciationList')
export class DepreciationList {
  @Field(() => Number, { nullable: true })
  count?: number;

  @Field(() => [Depreciation], { nullable: 'itemsAndList' })
  items?: Depreciation[];
}

@ObjectType('LegalPersonEquipmentCountList')
export class LegalPersonEquipmentCountList {
  @Field(() => [LegalPersonWithEquipmentCount], { nullable: 'itemsAndList' })
  items?: LegalPersonWithEquipmentCount[];
}

@ObjectType('TransferRequestList')
export class TransferRequestList {
  @Field(() => Number, { nullable: true })
  count?: number;

  @Field(() => [TechnicalDowngradeRequest], { nullable: 'itemsAndList' })
  items?: TechnicalDowngradeRequest[];
}

/** RF-INF-13: nodo de la consolidación jerárquica. */
@ObjectType('NodoConsolidado')
export class NodoConsolidadoDTO {
  @Field(() => String)
  legalPersonId: string;

  @Field(() => String, { nullable: true })
  nombre: string;

  @Field(() => Int)
  equipos: number;

  @Field(() => Float)
  valorAdquisicion: number;

  /** true si el nodo fue pedido explícitamente (no solo descendiente). */
  @Field(() => Boolean)
  esAlcanceDirecto: boolean;
}

/** RF-INF-13: consolidación jerárquica UEB→empresa→OSDE→organismo. */
@ObjectType('ConsolidadoJerarquico')
export class ConsolidadoJerarquicoDTO {
  @Field(() => [NodoConsolidadoDTO], { nullable: 'items' })
  nodos: NodoConsolidadoDTO[];

  @Field(() => Int)
  totalNodos: number;

  /** Equipos del alcance completo (contados una sola vez). */
  @Field(() => Int)
  totalEquipos: number;

  @Field(() => Float)
  totalValorAdquisicion: number;
}

@InputType('ReportInput')@InputType('ReportInput')
export class ReportInput {
  @Field(() => String)
  fileName: string;

  /** JSON stringificado con la forma { title, headers, rows } o { title, columns, rows }. */
  @Field(() => String, { nullable: true })
  data?: string;
}

@ObjectType('ReportOutput')
export class ReportOutput {
  @Field(() => String, { nullable: true })
  pdf?: string;

  @Field(() => String, { nullable: true })
  xls?: string;
}

@Resolver(() => Equipment)
export class ReportsResolver {
  constructor(
    private readonly reportsService: ReportsService,
    private readonly reportGenerator: ReportGeneratorService,
  ) {}

  @Query(() => EquipmentList, { name: 'findAllEquipmentsByLegalPerson' })
  async findAllEquipmentsByLegalPerson(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChilds', { nullable: true }) includeChilds?: boolean,
  ) {
    const res = await this.reportsService.findAllEquipmentsByLegalPerson(paginationDto ?? {}, legalPersonIds ?? [], !!includeChilds);
    return { count: res.count, items: res.items };
  }

  @Query(() => DepreciationList, { name: 'getDepreciationByLegalPersonIds' })
  async getDepreciationByLegalPersonIds(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return this.reportsService.getDepreciationByLegalPersonIds(paginationDto ?? {}, legalPersonIds ?? [], !!includeChildrens);
  }

  @Query(() => [Equipment], { name: 'getEquipmentsEmptyEngineSerialNumber', nullable: 'itemsAndList' })
  async getEquipmentsEmptyEngineSerialNumber(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return await this.reportsService.getEquipmentsEmptyEngineSerialNumber(legalPersonIds ?? [], !!includeChildrens);
  }

  @Query(() => [Equipment], { name: 'getEquipmentsWithRepeatedInventoryNumber', nullable: 'itemsAndList' })
  async getEquipmentsWithRepeatedInventoryNumber(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
  ) {
    return await this.reportsService.getEquipmentsWithRepeatedInventoryNumber(legalPersonIds ?? []);
  }

  @Query(() => EquipmentList, { name: 'getEquipmentsWithoutTuition', nullable: true })
  async getEquipmentsWithoutTuition(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return { items: await this.reportsService.getEquipmentsWithoutTuition(legalPersonIds ?? [], !!includeChildrens) };
  }

  @Query(() => EquipmentList, { name: 'getEquipmentsWithoutSerialNumber', nullable: true })
  async getEquipmentsWithoutSerialNumber(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return { items: await this.reportsService.getEquipmentsWithoutSerialNumber(legalPersonIds ?? [], !!includeChildrens) };
  }

  @Query(() => EquipmentList, { name: 'getEquipmentsWithEngineWithoutSerialNumber', nullable: true })
  async getEquipmentsWithEngineWithoutSerialNumber(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return { items: await this.reportsService.getEquipmentsWithEngineWithoutSerialNumber(legalPersonIds ?? [], !!includeChildrens) };
  }

  @Query(() => EquipmentList, { name: 'getMotorsWithoutSerialNumber', nullable: true })
  async getMotorsWithoutSerialNumber(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return { items: await this.reportsService.getMotorsWithoutSerialNumber(legalPersonIds ?? [], !!includeChildrens) };
  }

  @Query(() => [Equipment], { name: 'getEquipmentsByEquipmentType', nullable: 'itemsAndList' })
  async getEquipmentsByEquipmentType(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
  ) {
    return await this.reportsService.getEquipmentsByEquipmentType(legalPersonIds ?? []);
  }

  @Query(() => [Equipment], { name: 'getEquipmentsReport415', nullable: 'itemsAndList' })
  async getEquipmentsReport415(
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
  ) {
    return await this.reportsService.getEquipmentsReport415(legalPersonIds ?? []);
  }

  /** RF-INF-13: consolidación jerárquica de inventario por el árbol de entidades. */
  @Query(() => ConsolidadoJerarquicoDTO, { name: 'consolidadoJerarquico' })
  async consolidadoJerarquico(
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds: string[],
    @Args('includeChildrens', { nullable: true }) includeChildrens?: boolean,
  ) {
    return this.reportsService.consolidadoJerarquico(legalPersonIds, includeChildrens !== false);
  }

  /**
   * Exportación global a PDF/XLS (RF-INF-09/10).  /**
   * Exportación global a PDF/XLS (RF-INF-09/10).
   * Recibe { fileName, data } con data como JSON stringificado en la forma
   * { title, headers: [..], rows: [[..], ..] } y devuelve base64.
   */
  @Mutation(() => ReportOutput, { name: 'generateReport' })
  async generateReport(@Args('input') input: ReportInput): Promise<ReportOutput> {
    return this.reportGenerator.generate(input);
  }
}
