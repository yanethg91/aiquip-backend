import { Field, InputType } from '@nestjs/graphql';
import { IsArray, IsNotEmpty } from 'class-validator';

@InputType()
export class ApproveRequestForTransfersDowngradesInput {
  @Field(() => [String], { description: 'IDs de las solicitudes a aprobar' })
  @IsNotEmpty()
  @IsArray()
  ids: string[];
}
