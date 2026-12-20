import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateAuditLogInput } from './create-audit-log.input';

@InputType()
export class UpdateAuditLogInput extends PartialType(CreateAuditLogInput) {
  @Field()
  id: string;
}
