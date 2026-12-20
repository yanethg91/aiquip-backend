import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { SalaryScaleGrade } from '../entities/salary-scale.entity';

@ObjectType()
export class SalaryScaleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('SalaryScale id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único de la escala' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre descriptivo de la escala' })
  @AutoMap()
  name: string;

  @Field(() => SalaryScaleGrade, {
    description: 'Grado de la escala salarial (II a XIII)',
  })
  @AutoMap()
  grade: SalaryScaleGrade;

  @Field(() => Number, { description: 'Tarifa horaria base' })
  @AutoMap()
  hourlyRate: number;

  @Field({ description: 'Incluye cargos: vacaciones, SS, antigüedad' })
  @AutoMap()
  includesCharges: boolean;

  @Field(() => String, { description: 'Fecha de vigencia' })
  @AutoMap()
  effectiveDate: string;
}
