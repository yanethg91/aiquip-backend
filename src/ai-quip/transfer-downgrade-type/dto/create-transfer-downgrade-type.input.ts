import { InputType, Field } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { TransferDowngradeTypeRules } from '../../../config/rules/transfer-downgrade-type.rules';

@InputType()
export class CreateTransferDowngradeTypeInput {
  @Field({
    description: TransferDowngradeTypeRules.nameDescription,
    nullable: TransferDowngradeTypeRules.nameNull,
  })
  @AutoMap()
  @MaxLength(TransferDowngradeTypeRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  name: string;
}
