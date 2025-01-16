import { InputType, Int, Field } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';

@InputType()
export class CreateRequestForDowngradeStateInput {
  @Field({
    description: RequestForDowngradeStateRules.nameDescription,
    nullable: RequestForDowngradeStateRules.nameNull,
  })
  @AutoMap()
  @MaxLength(RequestForDowngradeStateRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  name: string;
}
