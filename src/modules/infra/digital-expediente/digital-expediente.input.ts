import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateDigitalExpedienteInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  documentType?: string;
  @Field(() => String, { nullable: true })
  documentNumber?: string;
  @Field(() => String, { nullable: true })
  filePath?: string;
}

@InputType()
export class UpdateDigitalExpedienteInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  documentType?: string;
  @Field(() => String, { nullable: true })
  documentNumber?: string;
  @Field(() => String, { nullable: true })
  filePath?: string;
}
