import { Field, InputType } from '@nestjs/graphql';
import { IsArray, IsNotEmpty } from 'class-validator';
import { SecurityUserDataInput } from './security-user-data.input';

@InputType()
export class ApproveRequestForTransfersDowngradesInput {
  @Field(() => [String], { description: 'IDs de las solicitudes a aprobar' })
  @IsNotEmpty()
  @IsArray()
  ids: string[];

  @Field(() => SecurityUserDataInput, { nullable: true })
  securityUserData?: SecurityUserDataInput | null;
}
