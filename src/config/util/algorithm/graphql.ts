import { parse } from 'graphql/index';

export function getGraphqlMethodsName(graphqlQuery: string): string {
    return parse(graphqlQuery).definitions[0]['selectionSet'].selections[0].name
      .value;
  }
  
  export function excludeGraphqlMethods(
    graphqlQuery: string,
    routes: Array<string>,
  ): boolean {
    if (!graphqlQuery) return true;
    return routes.includes(getGraphqlMethodsName(graphqlQuery));
  }
  