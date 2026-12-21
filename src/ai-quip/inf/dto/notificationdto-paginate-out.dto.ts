import { Field, Int, ObjectType } from '@nestjs/graphql';
import { NotificationDto } from './notification.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutNotification')
export class NotificationDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [NotificationDto], { nullable: true })
  items: NotificationDto[];

  constructor(items: NotificationDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
