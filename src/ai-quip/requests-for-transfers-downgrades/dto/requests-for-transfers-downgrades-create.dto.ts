import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateRequestsForTransfersDowngradesDto {
  @Field()
  @AutoMap()
  noSolicitud: string;

  @Field()
  @AutoMap()
  noInventario: string;

  @Field()
  @AutoMap()
  entidadEmisora: string;

  @Field()
  @AutoMap()
  entidadReceptora: string;

  @Field()
  @AutoMap()
  fechaDeSolicitud: string;

  @Field()
  @AutoMap()
  estado: string;

  @Field()
  @AutoMap()
  tipoDeTraslado: string;
}
