import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateOilInput } from './create-oil.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, IsOptional, IsEnum } from 'class-validator';
import { OilApplicationType } from '../entities/oil.entity';

@InputType()
export class UpdateOilInput extends PartialType(CreateOilInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Oil id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => OilApplicationType, {
    description: 'Tipo de aplicación del aceite',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsEnum(OilApplicationType)
  applicationType?: OilApplicationType;

  @Field(() => String, { description: 'ID del tipo de aceite', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  oilTypeId?: string;
}
