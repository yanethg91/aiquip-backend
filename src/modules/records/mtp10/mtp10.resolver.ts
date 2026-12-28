import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp10 } from './mtp10.entity';
import { Mtp10Service } from './mtp10.service';
import { Mtp10AvisoRgDTO } from '../mtp9/rg-acumulado.types';
import { CreateMtp10Input, UpdateMtp10Input } from './mtp10.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp10Page')
export class Mtp10Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp10], { nullable: 'items' })
  items: Mtp10[];
}

@Resolver(() => Mtp10)
export class Mtp10Resolver {
  constructor(private readonly service: Mtp10Service) {}

  @Query(() => Mtp10Page, { name: 'mtp10Warnings' })
  async mtp10Warnings(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /**
   * RF-MNT-12/13: contexto RG del aviso — RG previas del equipo, acumulado
   * del semestre y validación de antelación mínima de 30 días.
   */
  @Query(() => Mtp10AvisoRgDTO, { name: 'mtp10RgContext' })
  async mtp10RgContext(@Args('mtp10Id', { type: () => ID }) mtp10Id: string) {
    return this.service.rgContext(Number(mtp10Id));
  }

  @Mutation(() => Mtp10, { name: 'createMtp10' })
  async createMtp10(@Args('input') input: CreateMtp10Input) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => Mtp10, { name: 'updateMtp10' })
  async updateMtp10(@Args('input') input: UpdateMtp10Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp10' })
  async deleteMtp10(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
