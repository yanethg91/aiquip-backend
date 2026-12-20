import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { TechnicalDowngradeRequest, CreateTechnicalDowngradeInput, ApproveTechnicalDowngradesInput, DenyTechnicalDowngradesInput } from './technical-downgrade/technical-downgrade.entity';
import { TechnicalDowngradeService } from './technical-downgrade/technical-downgrade.service';
import { TransferDowngradeRequest, CreateTransferDowngradeInput, ApproveTransferDowngradesInput, DenyTransferDowngradesInput } from './transfer-downgrade/transfer-downgrade.entity';
import { TransferDowngradeService } from './transfer-downgrade/transfer-downgrade.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { LegalPersonService } from '../legal-person/legal-person.service';

@ObjectType('TechnicalDowngradePage')
export class TechnicalDowngradePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TechnicalDowngradeRequest], { nullable: 'items' })
  items: TechnicalDowngradeRequest[];
}

@ObjectType('TransferDowngradePage')
export class TransferDowngradePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TransferDowngradeRequest], { nullable: 'items' })
  items: TransferDowngradeRequest[];
}

@Resolver(() => TechnicalDowngradeRequest)
export class DowngradeResolver {
  constructor(
    private readonly technicalService: TechnicalDowngradeService,
    private readonly transferService: TransferDowngradeService,
    private readonly legalPersonService: LegalPersonService,
  ) {}

  // ============ Baja técnica (RF-INV-14) ============
  @Query(() => TechnicalDowngradePage, { name: 'getRequestsForTechnicalDowngrades' })
  async getRequestsForTechnicalDowngrades(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.technicalService.findPaginated(paginationDto);
  }

  @Mutation(() => TechnicalDowngradeRequest, { name: 'createRequestForTechnicalDowngrade' })
  async createRequestForTechnicalDowngrade(@Args('createRequestForTechnicalDowngradeInput') input: CreateTechnicalDowngradeInput) {
    const entity: any = {
      requestDate: input.requestDate ? new Date(input.requestDate) : new Date(),
      description: input.description,
      techParams: input.techParams,
      otherBasicParams: input.otherBasicParams,
      attBasicParams: input.attBasicParams,
      repairsNumber: input.repairsNumber,
      stoppageDate: input.stoppageDate ? new Date(input.stoppageDate) : null,
      estimatedRepairCost: input.estimatedRepairCost,
      techEvaluation: input.techEvaluation,
      economicEvaluation: input.economicEvaluation,
      commissionConclusions: input.commissionConclusions,
      destination: input.destination,
    };
    if (input.equipmentId) entity.equipmentId = input.equipmentId;
    if (input.techLowTypeId) entity.techLowTypeId = input.techLowTypeId;
    return this.technicalService.create(entity);
  }

  @Mutation(() => Boolean, { name: 'removeRequestsForTechnicalDowngrades' })
  async removeRequestsForTechnicalDowngrades(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.technicalService.remove(ids ?? []);
  }

  @Mutation(() => Boolean, { name: 'approveRequestForTechnicalDowngrades' })
  async approveRequestForTechnicalDowngrades(
    @Args('requestForTechnicalDowngrades') requestForTechnicalDowngrades: ApproveTechnicalDowngradesInput,
  ) {
    return this.technicalService.approve(requestForTechnicalDowngrades.ids ?? [], requestForTechnicalDowngrades.securityUserData);
  }

  @Mutation(() => Boolean, { name: 'denyRequestForTechnicalDowngrades' })
  async denyRequestForTechnicalDowngrades(
    @Args('requestForTechnicalDowngrades') requestForTechnicalDowngrades: DenyTechnicalDowngradesInput,
  ) {
    return this.technicalService.deny(requestForTechnicalDowngrades.ids ?? [], requestForTechnicalDowngrades.securityUserData);
  }

  // ============ Baja por traslado (RF-INV-15) ============
  @Query(() => TransferDowngradePage, { name: 'getRequestsForTransfersDowngrades' })
  async getRequestsForTransfersDowngrades(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.transferService.findPaginated(paginationDto);
  }

  @Mutation(() => TransferDowngradeRequest, { name: 'createRequestForTransferDowngrade' })
  async createRequestForTransferDowngrade(@Args('createRequestForTransferDowngradeInput') input: CreateTransferDowngradeInput) {
    const entity: any = {
      requestDate: input.requestDate ? new Date(input.requestDate) : new Date(),
      saleValue: input.saleValue,
      replacement: input.replacement,
      capRepair: input.capRepair,
      applicantDirectorRol: input.applicantDirectorRol,
      applicantContRol: input.applicantContRol,
      interestedDirectorRol: input.interestedDirectorRol,
      interestedContRol: input.interestedContRol,
      reason: input.reason,
    };
    if (input.issuingLegalPersonId) entity.issuingLegalPersonId = input.issuingLegalPersonId;
    if (input.receivingLegalPersonId) entity.receivingLegalPersonId = input.receivingLegalPersonId;
    if (input.provinceId) entity.provinceId = input.provinceId;
    if (input.downgradeTypeId) entity.downgradeTypeId = input.downgradeTypeId;
    if (input.equipmentId) entity.equipmentId = input.equipmentId;
    return this.transferService.create(entity);
  }

  @Mutation(() => Boolean, { name: 'removeRequestsForTransfersDowngrades' })
  async removeRequestsForTransfersDowngrades(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.transferService.remove(ids ?? []);
  }

  /** OJO: la raíz difiere del nombre de la operación (contrato del frontend). */
  @Mutation(() => Boolean, { name: 'approveTransfersRequestForTransfersDowngrades' })
  async approveTransfersRequestForTransfersDowngrades(
    @Args('requestForTransfersDowngrades') requestForTransfersDowngrades: ApproveTransferDowngradesInput,
  ) {
    return this.transferService.approve(requestForTransfersDowngrades.ids ?? [], requestForTransfersDowngrades.securityUserData);
  }

  @Mutation(() => Boolean, { name: 'denyRequestForTransferDowngrades' })
  async denyRequestForTransferDowngrades(
    @Args('requestForTransfersDowngrades') requestForTransfersDowngrades: DenyTransferDowngradesInput,
  ) {
    return this.transferService.deny(requestForTransfersDowngrades.ids ?? [], requestForTransfersDowngrades.securityUserData);
  }

  // ============ Reportes de solicitudes (RF-INF-01) ============
  @Query(() => TransferDowngradePage, { name: 'findAllTransferDischargeRequests' })
  async findAllTransferDischargeRequests(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('requestType', { nullable: true }) requestType?: string,
    @Args('legalPersonIds', { type: () => [String], nullable: true }) legalPersonIds?: string[],
    @Args('includeChildren', { nullable: true }) includeChildren?: boolean,
  ) {
    return this.transferService.findAllTransferDischargeRequests(
      paginationDto ?? {},
      requestType ?? '',
      legalPersonIds ?? [],
      !!includeChildren,
      this.legalPersonService,
    );
  }

  @Query(() => TransferDowngradePage, { name: 'findAllPaginateLPBranchRequestsTransferTechnicalDowngrades' })
  async findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
    @Args('id') id: string,
    @Args('requestType', { nullable: true }) requestType?: string,
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
  ) {
    return this.transferService.findAllPaginateLPBranchRequests(id, requestType ?? '', paginationDto ?? {});
  }
}
