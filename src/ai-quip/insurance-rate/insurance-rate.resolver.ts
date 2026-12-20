import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { InsuranceRate } from './entities/insurance-rate.entity';
import { InsuranceRateService } from './insurance-rate.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InsuranceRatePaginationDtoOut } from './dto/pagination-insurance-rate.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { InsuranceRateDto } from './dto/insurance-rate.dto';
import { CreateInsuranceRateInput } from './dto/create-insurance-rate.input';
import { UpdateInsuranceRateInput } from './dto/update-insurance-rate.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => InsuranceRate)
export class InsuranceRateResolver {
  constructor(
    private readonly service: InsuranceRateService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => InsuranceRatePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insurance_rate_list')
  async getInsuranceRate(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<InsuranceRatePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => InsuranceRate)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insurance_rate_one')
  async findOneInsuranceRate(
    @Args('id', { type: () => String }) id: string,
  ): Promise<InsuranceRate> {
    return await this.service.findOne(id);
  }

  @Mutation(() => InsuranceRateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insurance_rate_create')
  async createInsuranceRate(
    @Args('createInsuranceRate') input: CreateInsuranceRateInput,
  ): Promise<InsuranceRateDto> {
    return this.mapper.map(
      await this.service.createInsuranceRate(input),
      InsuranceRate,
      InsuranceRateDto,
    );
  }

  @Mutation(() => InsuranceRateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insurance_rate_update')
  async updateInsuranceRate(
    @Args('updateInsuranceRate') input: UpdateInsuranceRateInput,
  ): Promise<InsuranceRateDto> {
    return this.mapper.map(
      await this.service.updateInsuranceRate(input),
      InsuranceRate,
      InsuranceRateDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insurance_rate_delete')
  async removeInsuranceRate(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeInsuranceRate(input);
    return true;
  }
}
