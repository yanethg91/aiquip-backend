import { Args, Field, ID, InputType, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { GraphQLUpload } from 'graphql-upload';
import { StoredFile } from './storage.entity';
import { StorageService } from './storage.service';

@ObjectType('StorageFileOutput')
export class StorageFileOutput {
  @Field(() => ID, { nullable: true })
  id?: string;
}

@ObjectType('MinioFileOutput')
export class MinioFileOutput {
  /** Contenido del documento en base64. */
  @Field(() => String, { nullable: true })
  document?: string;
}

@Resolver(() => StoredFile)
export class StorageResolver {
  constructor(private readonly storageService: StorageService) {}

  @Mutation(() => StorageFileOutput, { name: 'uploadFile', nullable: true })
  async uploadFile(
    @Args({ name: 'uploadFile', type: () => GraphQLUpload }) file: any,
    @Args('bucket', { nullable: true }) bucket?: string,
  ) {
    const stored = await this.storageService.upload(file, bucket ?? 'aiquip');
    return { id: stored.id };
  }

  @Mutation(() => StorageFileOutput, { name: 'uploadMultipleFile', nullable: true })
  async uploadMultipleFile(
    @Args({ name: 'uploadFile', type: () => [GraphQLUpload] }) files: any[],
    @Args('bucket', { nullable: true }) bucket?: string,
  ) {
    const stored = await this.storageService.uploadMany(files, bucket ?? 'aiquip');
    return { id: stored.map((s) => s.id).join(',') };
  }

  @Query(() => MinioFileOutput, { name: 'getMinioFile', nullable: true })
  async getMinioFile(@Args('id') id: string, @Args('bucket', { nullable: true }) bucket?: string) {
    const document = await this.storageService.getMinioFile(id, bucket ?? 'aiquip');
    return { document: document ?? '' };
  }
}
