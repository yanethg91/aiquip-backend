import { Field, ObjectType } from '@nestjs/graphql';
import { StructureDto } from './structure.dto';

@ObjectType()
export class StructurePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [StructureDto])
  items: StructureDto[];
}
