import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Province } from '../../../ai-quip/province/entities/province.entity';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class CountryDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Country id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo de país.' })
  @AutoMap()
  name: string;

  @Field({ description: 'Codigo del país.' })
  @AutoMap()
  code: string;

  @Field({ description: 'Codigo iso del país.' })
  @AutoMap()
  codeIsoAlpha3: string;

  @Field(() => [Province], { nullable: true })
  @AutoMap()
  provinces?: Province[];
}
