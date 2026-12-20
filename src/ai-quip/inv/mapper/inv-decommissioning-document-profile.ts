import { Mapper, createMap } from '@automapper/core';
import { InvDecommissioningDocument } from '../entities/inv-decommissioning-document.entity';
import { InvDecommissioningDocumentDto } from '../dto/inv-decommissioning-document.dto';

export const invDecommissioningDocumentProfile = (mapper: Mapper) => {
  createMap(mapper, InvDecommissioningDocument, InvDecommissioningDocumentDto);
};
