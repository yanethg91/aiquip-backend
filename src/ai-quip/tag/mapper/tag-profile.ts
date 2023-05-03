import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { Injectable } from '@nestjs/common';
import { Tag } from '../entities/tag.entity';
import { CreateTagDto } from '../dto/create-tag.dto';
import { TagDto } from '../dto/tag.dto';
import { UpdateTagDto } from '../dto/update-tag.dto';

@Injectable()
export class TagProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Tag, TagDto);
      createMap(mapper, TagDto, Tag);
      createMap(mapper, CreateTagDto, Tag);
      createMap(mapper, UpdateTagDto, Tag);
    };
  }
}
