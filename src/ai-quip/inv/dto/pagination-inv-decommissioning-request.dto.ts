import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength, IsEnum } from 'class-validator';

@InputType()
export class PaginationInvDecommissioningRequestDto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  entityCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum([
    'SOLICITADA',
    'APROBADA_EMPRESA',
    'DENEGADA_EMPRESA',
    'APROBADA_GRUPO',
    'DENEGADA_GRUPO',
  ])
  status?:
    | 'SOLICITADA'
    | 'APROBADA_EMPRESA'
    | 'DENEGADA_EMPRESA'
    | 'APROBADA_GRUPO'
    | 'DENEGADA_GRUPO';
}
