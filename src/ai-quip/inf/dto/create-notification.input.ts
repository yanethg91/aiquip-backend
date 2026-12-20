import { Field, InputType } from '@nestjs/graphql';
import { IsString, IsOptional, IsBoolean, MaxLength } from 'class-validator';

@InputType()
export class CreateNotificationInput {
  @Field()
  @IsString()
  @MaxLength(50)
  type: string;

  @Field()
  @IsString()
  @MaxLength(200)
  title: string;

  @Field()
  @IsString()
  message: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  entityCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  year?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  readStatus?: boolean;

  @Field()
  @IsString()
  @MaxLength(100)
  targetUser: string;
}
