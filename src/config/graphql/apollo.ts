import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

export const apollo: ApolloDriverConfig = {
  driver: ApolloDriver,
  autoSchemaFile: 'schema.gql',
  // typeDefs:
  installSubscriptionHandlers: true,
  debug: true,
  playground: true,
  introspection: true,
  disableHealthCheck: true,
  buildSchemaOptions: { dateScalarMode: 'isoDate' },
  autoTransformHttpErrors: true,
  cors: ['*'],
  context: ({ req }) => {
    return { request: req };
  },
};
