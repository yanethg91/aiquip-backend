import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TireBatteryDto } from './dto/tire-battery.dto';
import { CreateTireBatteryInput } from './dto/create-tire-battery.input';
import { UpdateTireBatteryInput } from './dto/update-tire-battery.input';
import { PaginationTireBatteryDto } from './dto/pagination-tire-battery.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { TireBatteryService } from './tire-battery.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { TireBatteryDtoPaginateOutDto } from './dto/tirebatterydto-paginate-out.dto';

@Resolver(() => TireBatteryDto)
@UseGuards(PermissionsGuard)
export class TireBatteryResolver {
  constructor(private readonly service: TireBatteryService) {}

  @Mutation(() => TireBatteryDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_create')
  async createTireBattery(
    @Args('input') input: CreateTireBatteryInput,
  ): Promise<TireBatteryDto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_list')
  async tireBatteryRecords(
    @Args('args', { nullable: true }) args: PaginationTireBatteryDto,
  ): Promise<TireBatteryDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationTireBatteryDto());
  }

  @Query(() => TireBatteryDto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_list')
  async tireBatteryRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<TireBatteryDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [TireBatteryDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_list')
  async tireBatteryByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<TireBatteryDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => TireBatteryDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_update')
  async updateTireBattery(
    @Args('input') input: UpdateTireBatteryInput,
  ): Promise<TireBatteryDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tire_battery_delete')
  async deleteTireBattery(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
