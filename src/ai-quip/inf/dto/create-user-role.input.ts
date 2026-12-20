import { Field, InputType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateUserRoleInput {
  @Field()
  @IsString()
  @MaxLength(50)
  roleName: string;

  @Field()
  @IsString()
  @MaxLength(20)
  level: string;

  @Field(() => [String])
  permissions: string[];
}
