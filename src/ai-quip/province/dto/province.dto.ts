import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { Province } from '../entities/province.entity';

@ObjectType()
export class ProvinceDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Province id'),
  })
  @AutoMap()
  id: string;

  @Field({})
  @AutoMap()
  name: string;

  @Field(() => Province, { description: 'País', nullable: true })
  @AutoMap()
  country?: Province;
}
