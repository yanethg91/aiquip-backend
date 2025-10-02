/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { AllowedOperation, PaginateDTO } from '@ai-package/nest-common';
import { forwardRef, Inject } from '@nestjs/common';
import {
  Args,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { PaginateArgs } from '../config/pagination/dto/paginate.args';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { CreateStructureInput } from './dto/create-structure.input';
import { StructurePaginationDtoOut } from './dto/pagination-structure.dto';
import { StructureFindDto } from './dto/structure-find.dto';
import { StructureDto } from './dto/structure.dto';
import { Structure } from './entities/structure.entity';
import { StructureService } from './structure.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Structure)
export class StructureResolver {
  constructor(
    private readonly structureService: StructureService,
    @Inject(forwardRef(() => LegalPersonService))
    private readonly legalPersonService: LegalPersonService,
  ) {}

  @Mutation(() => Structure)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_create')
  createStructure(
    @Args('createStructureInput') createStructureInput: CreateStructureInput,
  ) {
    return this.structureService.create(createStructureInput);
  }

  @Query(() => StructurePaginationDtoOut, {
    description: 'Listado de estructuras organizativas.',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_list')
  async findAllStructures(
    @Args({ name: 'paginationDto' })
    pagination: PaginateDTO,
  ): Promise<StructurePaginationDtoOut> {
    return await this.structureService.findAll(pagination);
  }

  /**
   * Find all structure records active and deleted on database.
   *
   * @param pagination filters
   */
  @Query(() => StructurePaginationDtoOut, {
    description: 'Listado de estructuras organizativas acticas y eliminadas.',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_list_with_deleted')
  async findAllWithDeletedStructures(
    @Args({ name: 'pagination' })
    pagination: PaginateDTO,
  ): Promise<StructurePaginationDtoOut> {
    return await this.structureService.findAllWithDeleted(pagination);
  }

  @Query(() => Structure, {
    description: 'Filtrar por el identificador único.',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_one')
  async findOneStructure(
    @Args('searchFields') structureFindDto: StructureFindDto,
  ): Promise<Structure> {
    return await this.structureService.findOne(structureFindDto);
  }

  /**
   * Find one structure even if it is deleted.
   *
   * @param structureFindDto
   */
  @Query(() => StructureDto, {
    description: 'Filtrar por el identificador único.',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_one_with_deleted')
  async findOneStructureWithDeleted(
    @Args('searchFields') structureFindDto: StructureFindDto,
  ): Promise<StructureDto> {
    return await this.structureService.findOneWithDeleted({
      orSearchFields: [
        {
          field: 'structure.id',
          operation: AllowedOperation.EQUALS,
          values: [structureFindDto.id],
        },
        {
          field: 'structure.legalPersonId',
          operation: AllowedOperation.EQUALS,
          values: [structureFindDto.legalPersonId],
        },
        {
          field: 'structure.parentId',
          operation: AllowedOperation.EQUALS,
          values: [structureFindDto.parentId],
        },
      ],
    });
  }

  /**
   * Field Resolvers
   */
  @ResolveField('parent', () => Structure, { nullable: true })
  async getParent(@Parent() structure: Structure) {
    const { parentId } = structure;
    return await this.structureService.findOne({ id: parentId });
  }

  @ResolveField('organization', () => Structure, { nullable: true })
  async getOrganization(@Parent() structure: Structure) {
    const { organizationId } = structure;
    return await this.structureService.findOne({ id: organizationId });
  }

  @ResolveField('attendedBy', () => Structure, { nullable: true })
  async getAttendedBy(
    @Parent() structure: Structure,
  ): Promise<Structure | undefined> {
    const { attendedById } = structure;
    return await this.structureService.findOne({ id: attendedById });
  }

  @ResolveField('legalPerson', () => LegalPerson)
  async getLegalPerson(@Parent() structure: Structure) {
    const { legalPersonId } = structure;
    return await this.legalPersonService.findOneWithDeleted({
      orSearchFields: [
        {
          field: 'legalPerson.id',
          operation: AllowedOperation.EQUALS,
          values: [legalPersonId],
        },
      ],
    });
  }

  @ResolveField('parentChildren', () => [Structure])
  async getParentChildren(
    @Parent() structure: Structure,
    @Args() pagination: PaginateArgs,
  ) {
    const { parentId } = structure;
    const { skip, take, searchFields, sortField } = pagination;
    return (
      await this.structureService.findAll({
        skip,
        take,
        searchFields: [
          {
            field: 'structure.parentId',
            operation: AllowedOperation.EQUALS,
            values: [parentId],
          },
        ],
        sortField,
        reports: true,
      })
    ).items;
  }

  // @ResolveField('organizationChildren', () => [Structure])
  // async getOrganizationChildren(
  //   @Parent() structure: Structure,
  //   @Args() pagination: PaginateArgs,
  // ) {
  //   const { organizationId } = structure;
  //   const { skip, take, searchFields, sortField } = pagination;
  //   return (
  //     await this.structureService.findAll({
  //       skip,
  //       take,
  //       searchFields: [
  //         {
  //           field: 'structure.organizationId',
  //           operation: AllowedOperation.EQUALS,
  //           values: [organizationId],
  //         },
  //       ],
  //       sortField,
  //       reports: true,
  //     })
  //   ).items;
  // }
  //
  // @ResolveField('attendedByChildren', () => [Structure])
  // async getAttendedByChildren(
  //   @Parent() structure: Structure,
  //   @Args() pagination: PaginateArgs,
  // ) {
  //   const { attendedById } = structure;
  //   const { skip, take, searchFields, sortField } = pagination;
  //   return (
  //     await this.structureService.findAll({
  //       skip,
  //       take,
  //       searchFields: [
  //         {
  //           field: 'structure.attendedById',
  //           operation: AllowedOperation.EQUALS,
  //           values: [attendedById],
  //         },
  //       ],
  //       sortField,
  //       reports: true,
  //     })
  //   ).items;
  // }

  //GetOrganizationIdByLegalPersonId
  @Query(() => String, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('structure_one')
  async organizationIdByLegalPerson(
    @Args('legalPersonId', { type: () => String }) legalPersonId: string,
  ): Promise<string | null> {
    return this.structureService.getOrganizationIdByLegalPersonId(
      legalPersonId,
    );
  }
}
