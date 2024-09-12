import { Field, InputType, PickType } from '@nestjs/graphql';
import { CreateStructureInput } from './create-structure.input';

@InputType({ description: 'Datos de entrada' })
export class StructureFindDto extends PickType(CreateStructureInput, [
  'legalPersonId',
  'parentId',
]) {
  @Field({
    description:
      'Código hash único autogenerado por aicros para cada estructura.',
    nullable: true,
  })
  id?: string;
}
