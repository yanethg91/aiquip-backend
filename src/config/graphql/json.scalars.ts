import { CustomScalar, Scalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Json', () => Object)
export class JsonScalar implements CustomScalar<any, any> {
  description = 'Json custom scalar type';

  parseValue(value: any): any {
    return value;
  }

  serialize(value: any): any {
    return value;
  }

  parseLiteral(ast: ValueNode): any {
    switch (ast.kind) {
      case Kind.STRING:
      case Kind.INT:
      case Kind.FLOAT:
      case Kind.BOOLEAN:
        return (ast as { value: any }).value;
      case Kind.NULL:
        return null;
      case Kind.OBJECT:
        const obj: Record<string, any> = {};
        for (const field of ast.fields) {
          obj[field.name.value] = this.parseLiteral(field.value);
        }
        return obj;
      case Kind.LIST:
        return ast.values.map((v) => this.parseLiteral(v));
      default:
        return undefined;
    }
  }
}
