import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { formatter } from '../error/apollo-error-format';

export const apollo: ApolloDriverConfig = {
  driver: ApolloDriver,
  autoSchemaFile: 'schema.gql',
  // formatError: formatter,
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
