import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';
import GraphQLJSON from 'graphql-type-json';

@InputType()
export class ReportInput {
  @Field(() => String, {
    description: 'Nombre del archivo .jasper con ruta relativa (ej: "aiquip/test.jasper")',
  })
  @IsNotEmpty()
  @IsString()
  fileName: string;

  @Field(() => GraphQLJSON, {
    description: 'Datos dinámicos para el reporte',
    nullable: true,
  })
  @IsOptional()
  data?: any;
}
