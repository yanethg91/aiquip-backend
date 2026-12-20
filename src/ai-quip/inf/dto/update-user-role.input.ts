import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateUserRoleInput } from './create-user-role.input';

@InputType()
export class UpdateUserRoleInput extends PartialType(CreateUserRoleInput) {
  @Field()
  id: string;
}
