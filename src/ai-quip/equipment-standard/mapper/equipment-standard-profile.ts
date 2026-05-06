import { createMap, Mapper, MappingProfile } from "@automapper/core";
import { AutomapperProfile, InjectMapper } from "@automapper/nestjs";
import { EquipmentStandard } from "../entities/equipment-standard.entity";
import { EquipmentStandardDto } from "../dto/equipment-standard.dto";
import { CreateEquipmentStandardInput } from "../dto/create-equipment-standard.input";
import { UpdateEquipmentStandardInput } from "../dto/update-equipment-standard.input";

export class EquipmentStandardProfile extends AutomapperProfile {
    constructor(@InjectMapper() mapper: Mapper) {
        super(mapper);
      }
      
    get profile(): MappingProfile {
        return (mapper) => {
          createMap(mapper, EquipmentStandard, EquipmentStandardDto);
          createMap(mapper, EquipmentStandardDto, EquipmentStandard);
          createMap(mapper, CreateEquipmentStandardInput, EquipmentStandard);
          createMap(mapper, UpdateEquipmentStandardInput, EquipmentStandard);
        };
    }
}