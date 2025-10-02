/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { EmailService } from './email.service';
import { Email } from './entities/email.entity';
import { CreateEmailInput } from './dto/create-email.input';
import { UpdateEmailInput } from './dto/update-email.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Email)
export class EmailResolver {
  constructor(private readonly emailService: EmailService) {}

  @Mutation(() => Email)
  @UseGuards(PermissionsGuard)
  @Permissions('email_create')
  createEmail(@Args('createEmailInput') createEmailInput: CreateEmailInput) {
    return this.emailService.create(createEmailInput);
  }

  @Query(() => [Email], { name: 'email' })
  @UseGuards(PermissionsGuard)
  @Permissions('email_list')
  findAll() {
    return this.emailService.findAll();
  }

  @Query(() => Email, { name: 'email' })
  @UseGuards(PermissionsGuard)
  @Permissions('email_list')
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.emailService.findOne(id);
  }

  @Mutation(() => Email)
  @UseGuards(PermissionsGuard)
  @Permissions('email_update')
  updateEmail(@Args('updateEmailInput') updateEmailInput: UpdateEmailInput) {
    return this.emailService.update(updateEmailInput.id, updateEmailInput);
  }

  @Mutation(() => Email)
  @UseGuards(PermissionsGuard)
  @Permissions('email_delete')
  removeEmail(@Args('id', { type: () => Int }) id: number) {
    return this.emailService.remove(id);
  }
}
