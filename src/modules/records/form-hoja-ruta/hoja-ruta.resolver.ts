import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { HojaRuta } from './hoja-ruta.entity';
import { HojaRutaService, HojaRutaResumenDTO } from './hoja-ruta.service';
import { CreateHojaRutaInput, UpdateHojaRutaInput } from './hoja-ruta.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('HojaRutaPage')
export class HojaRutaPage {
  @Field(() => Int)
  count: number;

  @Field(() => [HojaRuta], { nullable: 'items' })
  items: HojaRuta[];
}

@Resolver(() => HojaRuta)
export class HojaRutaResolver {
  constructor(private readonly service: HojaRutaService) {}

  @Query(() => HojaRutaPage, { name: 'hojaRutaRecords' })
  async hojaRutaRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-11: cuadros I-IV de la Hoja de Ruta del período. */
  @Query(() => HojaRutaResumenDTO, { name: 'hojaRutaResumen' })
  async hojaRutaResumen(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
    @Args('entityCode', { type: () => String, nullable: true }) entityCode?: string,
  ) {
    return this.service.resumen(year, month, entityCode);
  }

  @Mutation(() => HojaRuta, { name: 'createHojaRuta' })
  async createHojaRuta(@Args('input') input: CreateHojaRutaInput) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => HojaRuta, { name: 'updateHojaRuta' })
  async updateHojaRuta(@Args('input') input: UpdateHojaRutaInput) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteHojaRuta' })
  async deleteHojaRuta(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
