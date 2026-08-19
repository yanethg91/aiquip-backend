import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ConsumptionTableType } from '../entities/consumption-table-type.enum';

@InputType()
export class CreateOilConsumptionTableInput {
  @Field({ description: 'Nombre de la tabla', nullable: false })
  @AutoMap()
  @MaxLength(150)
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => ConsumptionTableType, { description: 'Tipo de tabla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  type: ConsumptionTableType;
}
