import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CreateWorkflowStatusTransitionDto {
  @Field(() => Boolean)
  success: boolean;

  @Field(() => Int)
  createdCount: number;

  @Field(() => Int)
  skippedCount: number;

  @Field(() => [String], { nullable: 'itemsAndList' })
  existingTechLowTypeIds: string[] | null;

  @Field(() => String, { nullable: true })
  message?: string;
}
