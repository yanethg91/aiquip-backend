import { AutoMap } from "@automapper/classes";
import { Field, InputType } from "@nestjs/graphql";
import { IsNumber, IsString } from "class-validator";

@InputType()
export class CreateEquipmentStandardSelectedEquipmentInput {
    @Field(() => String, { description: 'Id', nullable: true })
    id?: string;

    @Field({ description: 'Id del equipo' })
    @IsString()
    equipmentId: string;

    @Field({ description: 'Código del equipo' })
    @IsString()
    equipmentCode: string;

    @Field({ description: 'Tipo de equipo' })
    @IsString()
    equipmentType: string;

    @Field({ description: 'Branda del equipo' })
    @IsString()
    equipmentBrand: string;

    @Field({ description: 'Modelo del equipo' })
    @IsString()
    equipmentModel: string;

    @Field({ description: 'Norma de Rendimiento Horaria M2' })
    @IsNumber()
    hourlyPerformanceStandardM2: number;

    @Field({ description: 'Norma de Rendimiento Horaria X Viaje' })
    @IsNumber()
    hourlyPerformanceStandardX: number;

    @Field({ description: 'Norma de Tiempo Horaria M2' })
    @IsNumber()
    hourlyTimeStandardM2: number;

    @Field({ description: 'Norma de Tiempo Horaria X Viaje' })
    @IsNumber()
    hourlyTimeStandardX: number;

    @Field({ description: 'Índice de Consumo Km' })
    @IsNumber()
    indexKm: number;

    @Field({ description: 'Índice de Consumo M2' })
    @IsNumber()
    indexM2: number;
}