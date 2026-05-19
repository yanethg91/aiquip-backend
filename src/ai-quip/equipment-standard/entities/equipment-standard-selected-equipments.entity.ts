import { CBaseEntity } from "@ai-package/nest-common";
import { AutoMap } from "@automapper/classes";
import { Field, ObjectType } from "@nestjs/graphql";
import { IsNumber, IsString } from "class-validator";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { EquipmentStandard } from "./equipment-standard.entity";

@ObjectType()
@Entity({ name: 'equipment_standard_selected_equipments' })
export class EquipmentStandardSelectedEquipments extends CBaseEntity {
    @Column({ type: 'varchar', default: ''})
    @Field({ description: 'Id del equipo' })
    @AutoMap()
    @IsString()
    equipmentId: string;

    @Column({ type: 'varchar', default: '' })
    @Field({ description: 'Código del equipo' })
    @AutoMap()
    @IsString()
    equipmentCode: string;

    @Column({ type: 'varchar', default: '' })
    @Field({ description: 'Tipo de equipo' })
    @AutoMap()
    @IsString()
    equipmentType: string;

    @Column({ type: 'varchar', default: '' })
    @Field({ description: 'Marca de equipo' })
    @AutoMap()
    @IsString()
    equipmentBrand: string;

    @Column({ type: 'varchar', default: '' })
    @Field({ description: 'Modelo de equipo' })
    @AutoMap()
    @IsString()
    equipmentModel: string;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Norma de Rendimiento Horaria M2' })
    @IsNumber()
    @AutoMap()
    hourlyPerformanceStandardM2: number;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Norma de Rendimiento Horaria X Viaje' })
    @IsNumber()
    @AutoMap()
    hourlyPerformanceStandardX: number;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Norma de Tiempo Horaria M2' })
    @IsNumber()
    @AutoMap()
    hourlyTimeStandardM2: number;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Norma de Tiempo Horaria X Viaje' })
    @IsNumber()
    @AutoMap()
    hourlyTimeStandardX: number;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Índice de Consumo Km' })
    @IsNumber()
    @AutoMap()
    indexKm: number;

    @Column({ type: 'float', nullable: false, default: 0 })
    @Field({ description: 'Índice de Consumo M2' })
    @IsNumber()
    @AutoMap()
    indexM2: number;

    @ManyToOne(() => EquipmentStandard, (es) => es.selectedEquipments)
    @JoinColumn({ name: 'equipment_standard' })
    @Field(() => EquipmentStandard, { nullable: false })
    @AutoMap()
    equipmentStandard: EquipmentStandard;
}