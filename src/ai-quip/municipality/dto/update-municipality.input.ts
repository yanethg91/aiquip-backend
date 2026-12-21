import { CreateMunicipalityInput } from './create-municipality.input';
import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMunicipalityInput extends PartialType(
  CreateMunicipalityInput,
) {
  @Field(() => Int)
  id: string;
}
