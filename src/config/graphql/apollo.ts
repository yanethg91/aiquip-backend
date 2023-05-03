import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLError, GraphQLFormattedError } from 'graphql';

export const apollo: ApolloDriverConfig = {
  driver: ApolloDriver,
  autoSchemaFile: 'schema.gql',
  // typeDefs:
  installSubscriptionHandlers: true,
  debug: true,
  playground: true,
  introspection: true,
  disableHealthCheck: true,
  buildSchemaOptions: { skipCheck: true, dateScalarMode: 'isoDate' },
  autoTransformHttpErrors: true,
  // formatError: (error) => {
  //   console.log(e rror);
  //   const graphQLFormattedError: GraphQLFormattedError = {
  //     message: 'HOLA',
  //     path: error.path,
  //   };
  //   return graphQLFormattedError;
  // },
  cors: ['*'],
  context: ({ req }) => {
    return { request: req };
  },
};
