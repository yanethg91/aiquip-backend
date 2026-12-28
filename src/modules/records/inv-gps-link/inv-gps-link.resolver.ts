import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvGpsLink } from './inv-gps-link.entity';
import { InvGpsLinkService } from './inv-gps-link.service';
import { CreateInvGpsLinkInput, UpdateInvGpsLinkInput } from './inv-gps-link.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvGpsLinkPage')
export class InvGpsLinkPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvGpsLink], { nullable: 'items' })
  items: InvGpsLink[];
}

@Resolver(() => InvGpsLink)
export class InvGpsLinkResolver {
  constructor(private readonly service: InvGpsLinkService) {}

  @Query(() => InvGpsLinkPage, { name: 'invGpsLinkRecords' })
  async invGpsLinkRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-INV-07: historial de vinculaciones GPS de un equipo (activa primero). */
  @Query(() => [InvGpsLink], { name: 'invGpsLinksByEquipment' })
  async invGpsLinksByEquipment(@Args('equipmentId', { type: () => String }) equipmentId: string) {
    return this.service.findByEquipment(equipmentId);
  }

  /** RF-INV-07: vínculo GPS activo del equipo (dateTo nulo), si existe. */
  @Query(() => InvGpsLink, { name: 'invGpsActiveLink', nullable: true })
  async invGpsActiveLink(@Args('equipmentId', { type: () => String }) equipmentId: string) {
    return this.service.findActiveByEquipment(equipmentId);
  }

  @Mutation(() => InvGpsLink, { name: 'createInvGpsLink' })
  async createInvGpsLink(@Args('input') input: CreateInvGpsLinkInput) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => InvGpsLink, { name: 'updateInvGpsLink' })
  async updateInvGpsLink(@Args('input') input: UpdateInvGpsLinkInput) {
    return this.service.updateWithValidation(input);
  }

  /** RF-INV-07: cierre (desvinculación) conservando historial. */
  @Mutation(() => InvGpsLink, { name: 'closeInvGpsLink' })
  async closeInvGpsLink(
    @Args('id', { type: () => ID }) id: string,
    @Args('dateTo', { type: () => String }) dateTo: string,
  ) {
    return this.service.closeLink(id, dateTo);
  }

  @Mutation(() => Boolean, { name: 'deleteInvGpsLink' })
  async deleteInvGpsLink(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
