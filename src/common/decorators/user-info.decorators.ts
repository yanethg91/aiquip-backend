import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

// eslint-disable-next-line @typescript-eslint/naming-convention
export const GetUserInfo = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const context = GqlExecutionContext.create(ctx);
    const contextData = context.getContext().req.headers.userinfo
      ? // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        (JSON.parse(context.getContext().req.headers.userinfo) as string)
      : 'public';
    return contextData;
  },
);
