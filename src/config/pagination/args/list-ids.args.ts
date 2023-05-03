import { Field, ArgsType } from '@nestjs/graphql';

@ArgsType()
export class ListIdsDTO {
  @Field(() => [String], { description: 'Listado de identificadores únicos.' })
  ids: string[];
}
