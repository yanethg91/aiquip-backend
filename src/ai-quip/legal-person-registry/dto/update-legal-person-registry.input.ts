import { CreateLegalPersonRegistryInput } from './create-legal-person-registry.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateLegalPersonRegistryInput extends PartialType(CreateLegalPersonRegistryInput) {
  @Field(() => Int)
  id: number;
}
