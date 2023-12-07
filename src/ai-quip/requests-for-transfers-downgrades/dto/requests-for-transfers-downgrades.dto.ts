import { ObjectType, Field } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class RequestsForTransfersDowngradesDto {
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
