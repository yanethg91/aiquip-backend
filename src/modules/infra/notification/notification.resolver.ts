import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Notification } from './notification.entity';
import { NotificationService } from './notification.service';
import { CreateNotificationInput, UpdateNotificationInput } from './notification.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('NotificationPage')
export class NotificationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Notification], { nullable: 'items' })
  items: Notification[];
}

@Resolver(() => Notification)
export class NotificationResolver {
  constructor(private readonly service: NotificationService) {}


  @Query(() => NotificationPage, { name: 'notifications' })
  async notifications(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Notification, { name: 'createNotification' })
  async createNotification(@Args('createNotification') input: CreateNotificationInput) {
    return this.service.create(input);
  }

  @Mutation(() => Notification, { name: 'updateNotification' })
  async updateNotification(@Args('updateNotification') input: UpdateNotificationInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteNotification' })
  async deleteNotification(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
