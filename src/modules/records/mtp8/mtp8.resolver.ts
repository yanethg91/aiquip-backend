import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp8 } from './mtp8.entity';
import { Mtp8Service } from './mtp8.service';
import { Mtp8AtencionDTO, DemandaPiezasResumenDTO } from './mtp8.service';
import { CreateMtp8Input, UpdateMtp8Input } from './mtp8.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp8Page')
export class Mtp8Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp8], { nullable: 'items' })
  items: Mtp8[];
}

@Resolver(() => Mtp8)
export class Mtp8Resolver {
  constructor(private readonly service: Mtp8Service) {}

  @Query(() => Mtp8Page, { name: 'mtp8SpareParts' })
  async mtp8SpareParts(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-REP-02: atención del MTP-8 (existencia -> gestión de compra -> cierre). */
  @Query(() => Mtp8AtencionDTO, { name: 'mtp8Atencion' })
  async mtp8Atencion(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.atencion(year, month);
  }

  /** RF-REP-03: consolidación de la demanda de piezas del período. */
  @Query(() => DemandaPiezasResumenDTO, { name: 'demandaPiezas' })
  async demandaPiezas(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.demandaPiezas(year, month);
  }

  @Mutation(() => Mtp8, { name: 'createMtp8' })
  async createMtp8(@Args('input') input: CreateMtp8Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp8, { name: 'updateMtp8' })
  async updateMtp8(@Args('input') input: UpdateMtp8Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp8' })
  async deleteMtp8(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
