import { Field, ID, InputType } from '@nestjs/graphql';
import { WorkshopCategory } from './sie-c-workshops.entity';

@InputType()
export class CreateSieCWorkshopInput {
  @Field(() => String)
  taller: string;

  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => WorkshopCategory, { defaultValue: 'C' })
  categoria: WorkshopCategory;

  @Field(() => String, { nullable: true })
  notes?: string;
}

@InputType()
export class UpdateSieCWorkshopInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  taller?: string;

  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => WorkshopCategory, { nullable: true })
  categoria?: WorkshopCategory;

  @Field(() => String, { nullable: true })
  notes?: string;
}
