import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvTechnicalSheetInput } from './create-inv-technical-sheet.input';

@InputType()
export class UpdateInvTechnicalSheetInput extends PartialType(
  CreateInvTechnicalSheetInput,
) {
  @Field() id: string;
}
