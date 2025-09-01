import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ReportOutput {
  @Field(() => String, {
    description: 'PDF en formato base64',
    nullable: true,
  })
  pdf?: string;

  @Field(() => String, {
    description: 'Excel en formato base64',
    nullable: true,
  })
  xls?: string;
}
