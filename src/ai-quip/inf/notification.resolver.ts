import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { NotificationDto } from './dto/notification.dto';
import { CreateNotificationInput } from './dto/create-notification.input';
import { UpdateNotificationInput } from './dto/update-notification.input';
import { PaginationNotificationDto } from './dto/pagination-notification.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { NotificationService } from './notification.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { NotificationDtoPaginateOutDto } from './dto/notificationdto-paginate-out.dto';

@Resolver(() => NotificationDto)
@UseGuards(PermissionsGuard)
export class NotificationResolver {
  constructor(private readonly service: NotificationService) {}

  @Mutation(() => NotificationDto)
  async createNotification(
    @Args('input') input: CreateNotificationInput,
  ): Promise<NotificationDto> {
    return this.service.create(input);
  }

  @Query(() => NotificationDtoPaginateOutDto)
  async notifications(
    @Args('args', { nullable: true }) args: PaginationNotificationDto,
  ): Promise<NotificationDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationNotificationDto());
  }

  @Query(() => NotificationDto, { nullable: true })
  async notification(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<NotificationDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [NotificationDto])
  async notificationsByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<NotificationDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => NotificationDto)
  async updateNotification(
    @Args('input') input: UpdateNotificationInput,
  ): Promise<NotificationDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteNotification(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
