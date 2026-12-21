import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { T4Dto } from './dto/t4.dto';
import { CreateT4Input } from './dto/create-t4.input';
import { UpdateT4Input } from './dto/update-t4.input';
import { PaginationT4Dto } from './dto/pagination-t4.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { T4Service } from './t4.service';
import { GqlAuthGuard } from '../../../config/guards/gql-auth.guard';
import { T4DtoPaginateOutDto } from './dto/t4dto-paginate-out.dto';

@Resolver(() => T4Dto)
@UseGuards(GqlAuthGuard)
export class T4Resolver {
  constructor(private readonly service: T4Service) {}

  @Mutation(() => T4Dto)
  async createT4(@Args('input') input: CreateT4Input): Promise<T4Dto> {
    return this.service.create(input);
  }

  @Query(() => T4DtoPaginateOutDto)
  async t4Tags(
    @Args('args', { nullable: true }) args: PaginationT4Dto,
  ): Promise<T4DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationT4Dto());
  }

  @Query(() => T4Dto, { nullable: true })
  async t4Tag(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<T4Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [T4Dto])
  async t4BySigla(@Args('sigla') sigla: string): Promise<T4Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => [T4Dto])
  async t4ByWorkshop(@Args('workshop') workshop: string): Promise<T4Dto[]> {
    return this.service.findByWorkshop(workshop);
  }

  @Mutation(() => T4Dto)
  async updateT4(@Args('input') input: UpdateT4Input): Promise<T4Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteT4(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.service.delete(id);
  }
}
