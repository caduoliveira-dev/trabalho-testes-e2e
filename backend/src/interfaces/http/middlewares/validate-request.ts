import { NextFunction, Request, Response } from "express";
import { ZodTypeAny } from "zod";
import { AppError } from "../../../shared/errors/app-error";

type RequestParts = {
  body?: unknown;
  query?: unknown;
  params?: unknown;
};

export const validateRequest =
  (schema: ZodTypeAny) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join("; ");
      next(new AppError(message, 400));
      return;
    }

    const sanitized = result.data as RequestParts;

    if (sanitized.body) {
      req.body = sanitized.body as Request["body"];
    }

    if (sanitized.query) {
      req.query = sanitized.query as Request["query"];
    }

    if (sanitized.params) {
      req.params = sanitized.params as Request["params"];
    }

    next();
  };
