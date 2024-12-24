import { Field, InputType } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateRequestsForTechnicalDowngradesInput {
  //InventaryNumber
  @Field({
    description: RequestsForTechnicalDowngradesRules.inventaryNumberDescription,
    nullable: RequestsForTechnicalDowngradesRules.inventaryNumberNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  inventaryNumber: string;

  //LegalPersonCode
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonCodeDescription,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonCodeNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  legalPersonCode: string;

  //LegalPersonName
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonNameDescription,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonNameNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  legalPersonName: string;

  //Province
  @Field({
    description: RequestsForTechnicalDowngradesRules.provinceDescription,
    nullable: RequestsForTechnicalDowngradesRules.provinceNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  province: string;

  //RequestDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  requestDate: string;

  //State
  @Field({
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
    nullable: RequestsForTechnicalDowngradesRules.stateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  state: string;
}
