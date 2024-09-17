import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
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
  code: string;

  @Field({})
  @AutoMap()
  name: string;

  @Field()
  @AutoMap()
  initials: string;

  @Field(() => Province, { description: 'País', nullable: true })
  @AutoMap()
  country?: Province;
}
