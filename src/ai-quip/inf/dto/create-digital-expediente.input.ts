import { Field, InputType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateDigitalExpedienteInput {
  @Field()
  @IsString()
  @MaxLength(50)
  equipmentSigla: string;

  @Field()
  @IsString()
  @MaxLength(50)
  category: string;

  @Field()
  @IsString()
  @MaxLength(50)
  documentType: string;

  @Field(() => String)
  documentData: any;

  @Field()
  @IsString()
  @MaxLength(20)
  documentVersion: string;
}
