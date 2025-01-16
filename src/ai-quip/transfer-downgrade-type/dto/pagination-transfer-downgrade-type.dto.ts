import { Field, ObjectType } from '@nestjs/graphql';
import { TransferDowngradeTypeDto } from './transfer-downgrade-type.dto';

@ObjectType()
export class TransferDowngradeTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [TransferDowngradeTypeDto])
  items: TransferDowngradeTypeDto[];
}
