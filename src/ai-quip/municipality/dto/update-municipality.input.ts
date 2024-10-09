import { CreateMunicipalityInput } from './create-municipality.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMunicipalityInput extends PartialType(
  CreateMunicipalityInput,
) {
  @Field(() => Int)
  id: number;
}
