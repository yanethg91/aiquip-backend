import { Field, Float, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

@InputType()
export class CreateGreaseConsumptionInput {
  @Field(() => String, {
    description: 'ID del tipo de equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  equipmentTypeId: string;

  @Field(() => Float, { description: 'Consumo < 100 HP', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumptionUnder100: number;

  @Field(() => Float, { description: 'Consumo 100-150 HP', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumption100to150: number;

  @Field(() => Float, { description: 'Consumo 150-200 HP', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumption150to200: number;

  @Field(() => Float, { description: 'Consumo > 200 HP', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumptionOver200: number;
}
