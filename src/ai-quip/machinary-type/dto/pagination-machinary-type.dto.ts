import { Field, ObjectType } from '@nestjs/graphql';
import { MachinaryTypeDto } from './machinary-type.dto';

@ObjectType()
export class MachinaryTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [MachinaryTypeDto])
  items: MachinaryTypeDto[];
}
