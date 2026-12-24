import express, {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from "express";
import z from "zod";
import { TypedRequest } from "../types/express";

/***
 * type. If your schema transforms data, the actual body is the output type. what is that mena and 
): RequestHandler<
  express.ParamsDictionary,
  any,
  z.input<T> this and this validationResult.data as z.input<T>;

Let's break this down. There are two separate TypeScript concepts here:
1. RequestHandler<...> — how Express types your middleware.
2. z.input<T> vs z.output<T> — what data looks like before and after Zod validation.
1. Understanding RequestHandler<...>
Express provides a generic type called RequestHandler.

Its simplified definition looks like this:
RequestHandler<
  Params,
  ResponseBody,
  RequestBody,
  Query,
  Locals
>
So when you write:
RequestHandler<
  express.ParamsDictionary,
  any,
  z.input<T>
>
You're telling TypeScript:
Generic	Meaning
express.ParamsDictionary	Types of URL parameters (req.params)
any	Type of response body (res.json())
z.input<T>	Type of incoming request body (req.body)
For example:
app.post("/users/:id", middleware);
- req.params.id → string
- req.body → z.input<T>
 */

export const validateReqBody = <T extends z.ZodType>(
  schema: T,
): RequestHandler<any, any, z.input<T>> => {
  return (
    req: TypedRequest<z.input<T>>,
    res: Response,
    next: NextFunction,
  ): void => {
    const validationResult = schema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({
        status: false,
        message: "validation failed",
        error: validationResult.error.message,
      });
      return;
    }
    // parsed
    res.locals.validatedReqBody = validationResult.data as z.output<T>;
    next();
  };
};
