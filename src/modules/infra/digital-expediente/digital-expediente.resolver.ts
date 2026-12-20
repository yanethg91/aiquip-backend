import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { DigitalExpediente } from './digital-expediente.entity';
import { DigitalExpedienteService } from './digital-expediente.service';
import { CreateDigitalExpedienteInput, UpdateDigitalExpedienteInput } from './digital-expediente.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('DigitalExpedientePage')
export class DigitalExpedientePage {
  @Field(() => Int)
  count: number;

  @Field(() => [DigitalExpediente], { nullable: 'items' })
  items: DigitalExpediente[];
}

@Resolver(() => DigitalExpediente)
export class DigitalExpedienteResolver {
  constructor(private readonly service: DigitalExpedienteService) {}


  @Query(() => DigitalExpedientePage, { name: 'digitalExpedientes' })
  async digitalExpedientes(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => DigitalExpediente, { name: 'createDigitalExpediente' })
  async createDigitalExpediente(@Args('createDigitalExpediente') input: CreateDigitalExpedienteInput) {
    return this.service.create(input);
  }

  @Mutation(() => DigitalExpediente, { name: 'updateDigitalExpediente' })
  async updateDigitalExpediente(@Args('updateDigitalExpediente') input: UpdateDigitalExpedienteInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteDigitalExpediente' })
  async deleteDigitalExpediente(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
