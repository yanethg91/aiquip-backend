import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp11 } from './mtp11.entity';
import { Mtp11Service } from './mtp11.service';
import { ConsumoMarcaModeloDTO, ConsumoMensualEquipoDTO, ConversionLitrosDTO } from './mtp11.service';
import { CreateMtp11Input, UpdateMtp11Input } from './mtp11.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

/** RF-MNT-16: resultado del consumo mensual y consolidación marca-modelo. */
@ObjectType('ConsumoMarcaModeloResumen')
export class ConsumoMarcaModeloResumenDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => [ConsumoMensualEquipoDTO], { nullable: 'items' })
  equipos: ConsumoMensualEquipoDTO[];

  @Field(() => [ConsumoMarcaModeloDTO], { nullable: 'items' })
  marcasModelos: ConsumoMarcaModeloDTO[];
}

@ObjectType('Mtp11Page')
export class Mtp11Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp11], { nullable: 'items' })
  items: Mtp11[];
}

/** RF-MNT-14: registro diario de combustible de la libreta. */
@ObjectType('CombustibleRegistro')
export class CombustibleRegistro {
  @Field(() => String)
  fecha: string;

  @Field(() => Number)
  litros: number;

  @Field(() => String, { nullable: true })
  tipoCombustible: string;
}

/** RF-MNT-14: libreta de combustible agregada por equipo. */
@ObjectType('CombustibleLibreta')
export class CombustibleLibreta {
  @Field(() => String)
  sigla: string;

  /** Días con registro de combustible. */
  @Field(() => Int)
  dias: number;

  /** Litros totales del período consultado. */
  @Field(() => Number)
  litrosTotal: number;

  @Field(() => [CombustibleRegistro], { nullable: 'items' })
  registros: CombustibleRegistro[];
}

@Resolver(() => Mtp11)
export class Mtp11Resolver {
  constructor(private readonly service: Mtp11Service) {}

  @Query(() => Mtp11Page, { name: 'mtp11Logbook' })
  async mtp11Logbook(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-MNT-14: libreta de combustible por equipo (registros diarios tipados). */
  @Query(() => CombustibleLibreta, { name: 'combustibleLibreta' })
  async combustibleLibreta(
    @Args('sigla', { type: () => String }) sigla: string,
    @Args('year', { type: () => String, nullable: true }) year?: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.combustibleLibreta(sigla, year, month);
  }

  /** RF-MNT-16: consumo mensual por equipo y consolidado por marca-modelo. */
  @Query(() => ConsumoMarcaModeloResumenDTO, { name: 'consumoPorMarcaModelo' })
  async consumoPorMarcaModelo(
    @Args('year', { type: () => String, nullable: true }) year?: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.consumoPorMarcaModelo(year, month);
  }

  /** RF-MNT-05: conversión horas/km a litros con el consumo teórico vigente. */
  @Query(() => ConversionLitrosDTO, { name: 'conversionLitros' })
  async conversionLitros(
    @Args('horas', { type: () => Number, nullable: true }) horas?: number,
    @Args('km', { type: () => Number, nullable: true }) km?: number,
    @Args('consumoPorHora', { type: () => Number, nullable: true }) consumoPorHora?: number,
    @Args('consumoPorKm', { type: () => Number, nullable: true }) consumoPorKm?: number,
  ) {
    return this.service.conversionLitros(horas, km, consumoPorHora, consumoPorKm);
  }

  @Mutation(() => Mtp11, { name: 'createMtp11' })
  async createMtp11(@Args('input') input: CreateMtp11Input) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => Mtp11, { name: 'updateMtp11' })
  async updateMtp11(@Args('input') input: UpdateMtp11Input) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp11' })
  async deleteMtp11(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
