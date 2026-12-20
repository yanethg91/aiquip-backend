import { Field, InputType } from '@nestjs/graphql';
import { IsString, IsOptional, MaxLength } from 'class-validator';

@InputType()
export class CreateAuditLogInput {
  @Field()
  @IsString()
  @MaxLength(100)
  entityType: string;

  @Field()
  @IsString()
  @MaxLength(100)
  entityId: string;

  @Field()
  @IsString()
  @MaxLength(20)
  action: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  oldValues?: any;

  @Field(() => String, { nullable: true })
  @IsOptional()
  newValues?: any;

  @Field()
  @IsString()
  @MaxLength(100)
  userId: string;

  @Field(() => Date)
  timestamp: Date;
}
