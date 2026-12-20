import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateSalaryGroupInput } from './create-salary-group.input';

@InputType()
export class UpdateSalaryGroupInput extends PartialType(
  CreateSalaryGroupInput,
) {
  @Field(() => String, { description: 'ID del grupo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
