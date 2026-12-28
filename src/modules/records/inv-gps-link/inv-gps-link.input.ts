import { Field, ID, InputType } from '@nestjs/graphql';

@InputType()
export class CreateInvGpsLinkInput {
  @Field(() => String)
  equipmentId: string;

  @Field(() => String)
  gpsNumber: string;

  @Field(() => String)
  dateFrom: string;

  @Field(() => String, { nullable: true })
  dateTo?: string;

  @Field(() => String, { nullable: true })
  notes?: string;
}

@InputType()
export class UpdateInvGpsLinkInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  equipmentId?: string;

  @Field(() => String, { nullable: true })
  gpsNumber?: string;

  @Field(() => String, { nullable: true })
  dateFrom?: string;

  @Field(() => String, { nullable: true })
  dateTo?: string;

  @Field(() => String, { nullable: true })
  notes?: string;
}
