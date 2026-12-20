import { Mapper, createMap } from '@automapper/core';
import { InvOperatorAssignment } from '../entities/inv-operator-assignment.entity';
import { InvOperatorAssignmentDto } from '../dto/inv-operator-assignment.dto';

export const invOperatorAssignmentProfile = (mapper: Mapper) => {
  createMap(mapper, InvOperatorAssignment, InvOperatorAssignmentDto);
};
