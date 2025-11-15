import { NextFunction, Request, Response } from "express";
import { AppError } from "../../../shared/errors/app-error";
import { isProduction } from "../../../config/environment";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const message =
    error instanceof AppError ? error.message : "Erro interno do servidor.";

  const responseBody: Record<string, unknown> = {
    message,
  };

  if (!isProduction && !(error instanceof AppError)) {
    responseBody.stack = error.stack;
  }

  res.status(statusCode).json(responseBody);
};
