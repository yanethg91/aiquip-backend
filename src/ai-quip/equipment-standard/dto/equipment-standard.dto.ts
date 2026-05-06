import { AutoMap } from "@automapper/classes";
import { Field, ObjectType } from "@nestjs/graphql";
import { Equipment } from "src/ai-quip/equipment/entities/equipment.entity";
import { Uom } from "src/ai-quip/uom/entities/uom.entity";

@ObjectType()
export class EquipmentStandardDto {
    @Field(() => String, {
      description: 'Id de la Depreciacion',
    })
    @AutoMap()
    id: string;

    @Field(() => Number, {
      description: 'Código',
      nullable: false,
    })
    @AutoMap()
    code: number;

    @Field(() => String, {
      description: 'Descripción del equipo',
      nullable: false,
    })
    @AutoMap()
    operationDescription: string;

    @Field(() => Uom, {
      description: 'UM',
      nullable: false,
    })
    @AutoMap()
    uom: Uom;

    @Field(() => Equipment, {
      description: 'Equipos',
      nullable: false,
    })
    @AutoMap()
    equipments: Equipment[];
}