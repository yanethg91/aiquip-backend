import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateDigitalExpedienteInput } from './create-digital-expediente.input';

@InputType()
export class UpdateDigitalExpedienteInput extends PartialType(
  CreateDigitalExpedienteInput,
) {
  @Field()
  id: string;
}
