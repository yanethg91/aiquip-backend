import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreatePhoneNumberInput {
  @Field({ description: 'Correo' })
  phoneNumber: string;

  @Field({
    description:
      'Identifica la intención del número telefónico. [cliente, oficial, etc]',
  })
  scope?: string;

  @Field(() => String)
  legalPersonId: string;
}
