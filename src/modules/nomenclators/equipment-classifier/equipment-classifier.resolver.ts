import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { EquipmentClassifier } from './equipment-classifier.entity';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { forwardRef, Inject } from '@nestjs/common';
import { EquipmentService } from '../../equipment/equipment.service';
import { Uom } from '../../uom/uom.entity';
import { Country } from '../country/country.entity';
import { Brand } from '../brand/brand.entity';
import { Model } from '../model/model.entity';
import { EquipmentType } from '../equipment-type/equipment-type.entity';
import { MachineryType } from '../machinery-type/machinery-type.entity';
import { CurrentSituation } from '../current-situation/current-situation.entity';
import { TechnicalState } from '../technical-state/technical-state.entity';
import { LegalPerson } from '../../legal-person/legal-person.entity';
import { Province } from '../province/province.entity';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EquipmentClassifierPage')
export class EquipmentClassifierPage {
  @Field(() => Int)
  count: number;

  @Field(() => [EquipmentClassifier], { nullable: 'items' })
  items: EquipmentClassifier[];
}

@InputType()
export class CreateEquipmentClassifierInput {
  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  countryId?: string;

  @Field(() => String, { nullable: true })
  brandId?: string;

  @Field(() => String, { nullable: true })
  modelId?: string;

  @Field(() => String, { nullable: true })
  equipmentTypeId?: string;

  @Field(() => String, { nullable: true })
  machineryTypeId?: string;

  @Field(() => String, { nullable: true })
  serial?: string;

  @Field(() => String, { nullable: true })
  tuition?: string;

  @Field(() => Boolean, { nullable: true })
  c32?: boolean;

  @Field(() => Boolean, { nullable: true })
  rutePaper?: boolean;

  @Field(() => Boolean, { nullable: true })
  simpleRutePaper?: boolean;
}

@InputType()
export class UpdateEquipmentClassifierInput extends PartialType(CreateEquipmentClassifierInput) {
  @Field(() => ID)
  id: string;
}

/**
 * Salida combinada para la raíz compartida `findOne(id)`, usada por el módulo
 * de clasificadores (datos del clasificador) y por el módulo de países (name/code).
 */
@ObjectType('FindOneCombinedOutput')
export class FindOneCombinedOutput {
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  codeM49?: string;

  @Field(() => String, { nullable: true })
  countryId?: string;

  @Field(() => Country, { nullable: true })
  country?: Country;

  @Field(() => Brand, { nullable: true })
  brand?: Brand;

  @Field(() => Model, { nullable: true })
  model?: Model;

  @Field(() => EquipmentType, { nullable: true })
  equipmentType?: EquipmentType;

  @Field(() => MachineryType, { nullable: true })
  machineryType?: MachineryType;

  /** Alias con el typo histórico del contrato del frontend. */
  @Field(() => MachineryType, { nullable: true })
  machinaryType?: MachineryType;

  @Field(() => Boolean, { nullable: true })
  c32?: boolean;

  @Field(() => Boolean, { nullable: true })
  rutePaper?: boolean;

  @Field(() => Boolean, { nullable: true })
  simpleRutePaper?: boolean;

  @Field(() => EquipmentClassifier, { nullable: true })
  classifier?: EquipmentClassifier;
  @Field(() => String, { nullable: true })
  serial?: string;

  @Field(() => String, { nullable: true })
  tuition?: string;

  @Field(() => Boolean, { nullable: true })
  original?: boolean;

  @Field(() => String, { nullable: true })
  vin?: string;

  @Field(() => String, { nullable: true })
  sNumber?: string;

  @Field(() => Number, { nullable: true })
  fundamental?: number;

  @Field(() => Number, { nullable: true })
  manofactureYear?: number;

  @Field(() => Number, { nullable: true })
  startUp?: number;

  @Field(() => Number, { nullable: true })
  adqValue?: number;

  @Field(() => String, { nullable: true })
  brandModelE?: string;

  @Field(() => String, { nullable: true })
  sNumberE?: string;
  @Field(() => String, { nullable: true })
  noInventary?: string;

  @Field(() => Number, { nullable: true })
  weigth?: number;

  @Field(() => Number, { nullable: true })
  useLife?: number;

  @Field(() => Number, { nullable: true })
  price?: number;

  @Field(() => Number, { nullable: true })
  weigthG?: number;

  @Field(() => String, { nullable: true })
  observation?: string;

  @Field(() => String, { nullable: true })
  tankCapacity?: string;

  @Field(() => Uom, { nullable: true })
  uomPF?: any;

  @Field(() => Uom, { nullable: true })
  uomW?: any;

  @Field(() => Uom, { nullable: true })
  uomWG?: any;

  @Field(() => Uom, { nullable: true })
  powerUom?: any;

  @Field(() => Number, { nullable: true })
  power?: number;

  @Field(() => String, { nullable: true })
  extent?: string;

  @Field(() => String, { nullable: true })
  rin?: string;

  @Field(() => String, { nullable: true })
  quantityT?: string;

  @Field(() => String, { nullable: true })
  voltage?: string;

  @Field(() => String, { nullable: true })
  amperage?: string;

  @Field(() => String, { nullable: true })
  quantityB?: string;

  @Field(() => CurrentSituation, { nullable: true })
  currentSituation?: any;

  @Field(() => TechnicalState, { nullable: true })
  technicalState?: any;

  @Field(() => LegalPerson, { nullable: true })
  legalPerson?: any;

  @Field(() => Province, { nullable: true })
  province?: any;
}

@Resolver(() => EquipmentClassifier)
export class EquipmentClassifierResolver {
  constructor(
    private readonly service: EquipmentClassifierService,
    @Inject(forwardRef(() => EquipmentService)) private readonly equipmentService: EquipmentService,
  ) {}

  @Query(() => EquipmentClassifierPage, { name: 'getEquipmentClassifier' })
  async getEquipmentClassifier(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /**
   * Raíz compartida `findOne(id)`:
   * - si el id es un clasificador devuelve sus datos;
   * - si no, intenta resolver un país (nombre, código, M49).
   */
  @Query(() => FindOneCombinedOutput, { name: 'findOne', nullable: true })
  async findOne(@Args('id') id: string): Promise<FindOneCombinedOutput> {
    const classifier = await this.service.findOneById(id);
    if (classifier) {
      return {
        id: classifier.id,
        code: classifier.code,
        countryId: classifier.country?.id,
        country: classifier.country,
        brand: classifier.brand,
        model: classifier.model,
        equipmentType: classifier.equipmentType,
        machineryType: classifier.machineryType,
        serial: classifier.serial,
        tuition: classifier.tuition,
        c32: classifier.c32,
        rutePaper: classifier.rutePaper,
        simpleRutePaper: classifier.simpleRutePaper,
        classifier,
      };
    }
    // El id puede corresponder a un equipo (contrato antiguo del módulo equipment)
    try {
      const equipment: any = await this.equipmentService.findOneById(id);
      if (equipment) {
        return {
          id: equipment.id,
          name: equipment.classifier?.equipmentType?.name,
          code: equipment.classifier?.code,
          countryId: equipment.classifier?.country?.id,
          serial: equipment.serial,
          tuition: equipment.tuition,
          noInventary: equipment.noInventary,
          original: equipment.original,
          vin: equipment.vin,
          sNumber: equipment.sNumber,
          fundamental: equipment.fundamental,
          manofactureYear: equipment.manofactureYear,
          startUp: equipment.startUp,
          adqValue: equipment.adqValue,
          weigth: equipment.weigth,
          useLife: equipment.useLife,
          price: equipment.price,
          weigthG: equipment.weigthG,
          observation: equipment.observation,
          tankCapacity: equipment.tankCapacity,
          brandModelE: equipment.equipmentEngine?.[0]?.brandModel,
          sNumberE: equipment.equipmentEngine?.[0]?.serialNumber,
          power: equipment.equipmentEngine?.[0]?.power,
          powerUom: equipment.equipmentEngine?.[0]?.uom,
          uomPF: equipment.uomPF,
          uomW: equipment.uomW,
          uomWG: equipment.uomWG,
          extent: equipment.extent,
          rin: equipment.equipmentWheel?.[0]?.rin,
          quantityT: equipment.equipmentWheel?.length ? String(equipment.equipmentWheel.reduce((a: number, w: any) => a + (w.amount ?? 0), 0)) : null,
          voltage: equipment.equipmentBattery?.[0]?.voltage,
          amperage: equipment.equipmentBattery?.[0]?.amperage,
          quantityB: equipment.equipmentBattery?.length ? String(equipment.equipmentBattery.reduce((a: number, b: any) => a + (b.amount ?? 0), 0)) : null,
          currentSituation: equipment.currentSituation,
          technicalState: equipment.technicalState,
          legalPerson: equipment.legalPerson,
          province: equipment.province,
          classifier: equipment.classifier,
          country: equipment.classifier?.country,
          brand: equipment.classifier?.brand,
          model: equipment.classifier?.model,
          equipmentType: equipment.classifier?.equipmentType,
          machineryType: equipment.classifier?.machineryType,
          machinaryType: equipment.classifier?.machineryType,
          c32: equipment.classifier?.c32,
          rutePaper: equipment.classifier?.rutePaper,
          simpleRutePaper: equipment.classifier?.simpleRutePaper,
        };
      }
    } catch {
      // ignorar y devolver salida vacía
    }
    return { id };
  }

  @Mutation(() => EquipmentClassifier, { name: 'createEquipmentClassifier' })
  async createEquipmentClassifier(@Args('input') input: CreateEquipmentClassifierInput) {
    return this.service.create(this.toColumns(input));
  }

  @Mutation(() => EquipmentClassifier, { name: 'updateEquipmentClassifier' })
  async updateEquipmentClassifier(@Args('input') input: UpdateEquipmentClassifierInput) {
    const { id, ...rest } = input;
    await this.service['repo'].update(id, this.toColumns(rest));
    return this.service.findOneById(id);
  }

  @Mutation(() => Boolean, { name: 'removeEquipmentClassifier' })
  async removeEquipmentClassifier(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  private toColumns(input: any): any {
    const cols: any = {};
    if (input.code != null) cols.code = input.code;
    if (input.serial != null) cols.serial = input.serial;
    if (input.tuition != null) cols.tuition = input.tuition;
    if (input.c32 != null) cols.c32 = input.c32;
    if (input.rutePaper != null) cols.rutePaper = input.rutePaper;
    if (input.simpleRutePaper != null) cols.simpleRutePaper = input.simpleRutePaper;
    if (input.countryId) cols.countryId = input.countryId;
    if (input.brandId) cols.brandId = input.brandId;
    if (input.modelId) cols.modelId = input.modelId;
    if (input.equipmentTypeId) cols.equipmentTypeId = input.equipmentTypeId;
    if (input.machineryTypeId) cols.machineryTypeId = input.machineryTypeId;
    return cols;
  }
}
