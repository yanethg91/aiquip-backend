import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { DigitalExpedienteDto } from './dto/digital-expediente.dto';
import { CreateDigitalExpedienteInput } from './dto/create-digital-expediente.input';
import { UpdateDigitalExpedienteInput } from './dto/update-digital-expediente.input';
import { PaginationDigitalExpedienteDto } from './dto/pagination-digital-expediente.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { DigitalExpedienteService } from './digital-expediente.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { DigitalExpedienteDtoPaginateOutDto } from './dto/digitalexpedientedto-paginate-out.dto';

@Resolver(() => DigitalExpedienteDto)
@UseGuards(PermissionsGuard)
export class DigitalExpedienteResolver {
  constructor(private readonly service: DigitalExpedienteService) {}

  @Mutation(() => DigitalExpedienteDto)
  async createDigitalExpediente(
    @Args('input') input: CreateDigitalExpedienteInput,
  ): Promise<DigitalExpedienteDto> {
    return this.service.create(input);
  }

  @Query(() => DigitalExpedienteDtoPaginateOutDto)
  async digitalExpedientes(
    @Args('args', { nullable: true }) args: PaginationDigitalExpedienteDto,
  ): Promise<DigitalExpedienteDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationDigitalExpedienteDto());
  }

  @Query(() => DigitalExpedienteDto, { nullable: true })
  async digitalExpediente(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<DigitalExpedienteDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [DigitalExpedienteDto])
  async digitalExpedientesByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<DigitalExpedienteDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => DigitalExpedienteDto)
  async updateDigitalExpediente(
    @Args('input') input: UpdateDigitalExpedienteInput,
  ): Promise<DigitalExpedienteDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteDigitalExpediente(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
