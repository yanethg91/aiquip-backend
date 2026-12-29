import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Tariff } from './tariff.entity';
import { TariffService } from './tariff.service';
import { TariffConceptoDTO, TariffCalculoResumenDTO, TariffVariablesInput } from './tariff.service';
import { CreateTariffInput, UpdateTariffInput } from './tariff.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('TariffPage')
export class TariffPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Tariff], { nullable: 'items' })
  items: Tariff[];
}

@Resolver(() => Tariff)
export class TariffResolver {
  constructor(private readonly service: TariffService) {}

  @Query(() => TariffPage, { name: 'tariffRecords' })
  async tariffRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-NOM-10: nomenclador de conceptos del Modelo 2 / 126-254 con UM y fórmula. */
  @Query(() => [TariffConceptoDTO], { name: 'tariffNomencladorConceptos', nullable: 'items' })
  async tariffNomencladorConceptos(
    @Args('year', { type: () => String, nullable: true }) year?: string,
  ) {
    return this.service.nomencladorConceptos(year);
  }

  /** RF-NOM-10: aplicación de las fórmulas por concepto. */
  @Query(() => TariffCalculoResumenDTO, { name: 'tariffCalcularFormulas' })
  async tariffCalcularFormulas(
    @Args('year', { type: () => String, nullable: true }) year?: string,
    @Args('variables', { nullable: true }) variables?: TariffVariablesInput,
  ) {
    return this.service.calcularConFormulas(year, variables);
  }

  @Mutation(() => Tariff, { name: 'createTariff' })
  async createTariff(@Args('input') input: CreateTariffInput) {
    return this.service.create(input);
  }

  @Mutation(() => Tariff, { name: 'updateTariff' })
  async updateTariff(@Args('input') input: UpdateTariffInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteTariff' })
  async deleteTariff(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
