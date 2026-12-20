import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { forwardRef, Inject } from '@nestjs/common';
import { LegalPerson, LegalPersonWithEquipmentCount } from './legal-person.entity';
import { LegalPersonService } from './legal-person.service';
import { StructureService } from '../structure/structure.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { EquipmentService } from '../equipment/equipment.service';

@ObjectType('LegalPersonPage')
export class LegalPersonPage {
  @Field(() => Int)
  count: number;

  @Field(() => [LegalPerson], { nullable: 'items' })
  items: LegalPerson[];
}

@InputType()
export class CreateLegalPersonInput {
  @Field(() => String, { nullable: true })
  registryCode?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  initials?: string;

  @Field(() => String, { nullable: true })
  address?: string;

  @Field(() => String, { nullable: true })
  titular?: string;

  @Field(() => String, { nullable: true })
  nitCode?: string;

  @Field(() => String, { nullable: true })
  parentId?: string;

  @Field(() => String, { nullable: true })
  municipalityId?: string;

  @Field(() => String, { nullable: true })
  registryId?: string;
}

@InputType()
export class UpdateLegalPersonInput extends PartialType(CreateLegalPersonInput) {
  @Field(() => ID)
  id: string;
}

@Resolver(() => LegalPerson)
export class LegalPersonResolver {
  constructor(
    private readonly service: LegalPersonService,
    @Inject(EquipmentService) private readonly equipmentService: EquipmentService,
    @Inject(forwardRef(() => StructureService)) private readonly structureService: StructureService,
  ) {}

  @Query(() => LegalPersonPage, { name: 'findAllPaginationLegalPerson' })
  async findAllPaginationLegalPerson(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Query(() => LegalPerson, { name: 'findOneLegalPersonById', nullable: true })
  async findOneLegalPersonById(@Args('id') id: string) {
    return this.service.findOneLegalPersonById(id);
  }

  /** Raíz del módulo structure del frontend: lista paginada de entidades. */
  @Query(() => LegalPersonPage, { name: 'findAllStructures' })
  async findAllStructures(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Query(() => LegalPerson, { name: 'findLegalPersonOrganismParent', nullable: true })
  async findLegalPersonOrganismParent(@Args('legalPersonId') legalPersonId: string) {
    return this.service.findLegalPersonOrganismParent(legalPersonId);
  }

  @Query(() => LegalPerson, { name: 'findDirectChildNacionFromBranch', nullable: true })
  async findDirectChildNacionFromBranch(@Args('id') id: string) {
    const lp: any = await this.service.findDirectChildNacionFromBranch(id);
    if (lp) {
      try {
        const structure = await this.structureService['repo'].findOne({
          where: { legalPerson: { id: lp.id } },
          relations: ['legalPerson'],
        });
        if (structure?.parentId) {
          const parent = await this.structureService['repo'].findOne({ where: { id: structure.parentId }, relations: ['legalPerson'] });
          lp.structure = { parent: { id: (parent as any)?.legalPerson?.id ?? structure.parentId } };
        } else if (structure) {
          lp.structure = { parent: null };
        } else {
          lp.structure = { parent: null };
        }
      } catch {
        lp.structure = { parent: null };
      }
    }
    return lp;
  }

  @Query(() => Boolean, { name: 'checkDirectChildNacionById' })
  async checkDirectChildNacionById(@Args('id') id: string) {
    return this.service.checkDirectChildNacionById(id);
  }

  @Query(() => [LegalPerson], { name: 'findLegalPersonInmediateChilds', nullable: 'itemsAndList' })
  async findLegalPersonInmediateChilds(@Args('legalPersonId') legalPersonId: string) {
    return this.service.findLegalPersonInmediateChilds(legalPersonId);
  }

  @Query(() => LegalPersonPage, { name: 'findAllExceptNation' })
  async findAllExceptNation(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findAllExceptNation(paginationDto);
  }

  @Query(() => [String], { name: 'getManyLegalPeopleNames', nullable: 'itemsAndList' })
  async getManyLegalPeopleNames(@Args('ids', { type: () => [String] }) ids: string[]) {
    return this.service.getManyLegalPeopleNames(ids);
  }

  @Query(() => [LegalPersonWithEquipmentCount], { name: 'legalPersonsWithEquipmentCount', nullable: 'itemsAndList' })
  async legalPersonsWithEquipmentCount(
    @Args('ids', { type: () => [String] }) ids: string[],
    @Args('includeChilds', { nullable: true }) includeChilds?: boolean,
  ) {
    return this.service.legalPersonsWithEquipmentCount(ids, !!includeChilds, this.equipmentService['repo']);
  }

  @Mutation(() => LegalPerson, { name: 'createLegalPerson' })
  async createLegalPerson(@Args('input') input: CreateLegalPersonInput) {
    return this.service.create(this.toColumns(input));
  }

  @Mutation(() => LegalPerson, { name: 'updateLegalPerson' })
  async updateLegalPerson(@Args('input') input: UpdateLegalPersonInput) {
    const { id, ...rest } = input;
    await this.service['repo'].update(id, this.toColumns(rest));
    return this.service.findOneById(id);
  }

  @Mutation(() => Boolean, { name: 'deleteLegalPerson' })
  async deleteLegalPerson(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  private toColumns(input: any): any {
    const cols: any = {};
    if (input.registryCode != null) cols.registryCode = input.registryCode;
    if (input.name != null) cols.name = input.name;
    if (input.initials != null) cols.initials = input.initials;
    if (input.address != null) cols.address = input.address;
    if (input.titular != null) cols.titular = input.titular;
    if (input.nitCode != null) cols.nitCode = input.nitCode;
    if (input.parentId != null) cols.parentId = input.parentId;
    if (input.municipalityId != null) cols.municipalityId = input.municipalityId;
    if (input.registryId != null) cols.registryId = input.registryId;
    return cols;
  }
}
