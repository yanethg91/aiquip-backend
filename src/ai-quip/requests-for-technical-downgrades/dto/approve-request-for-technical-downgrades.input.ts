import { Field, InputType } from '@nestjs/graphql';
import { IsArray, IsNotEmpty } from 'class-validator';
import { SecurityUserDataTechnicalDowngradeInput } from './security-user-data-technical-downgrade.input';

@InputType()
export class ApproveRequestForTechnicalDowngradesInput {
  @Field(() => [String], { description: 'IDs de las solicitudes a aprobar' })
  @IsNotEmpty()
  @IsArray()
  ids: string[];

  @Field(() => SecurityUserDataTechnicalDowngradeInput, { nullable: true })
  securityUserData?: SecurityUserDataTechnicalDowngradeInput | null;
}
