import type { ErrorRequestHandler, NextFunction, Request, RequestHandler, Response } from "express";
import type { ZodSchema } from "zod";
import { AppError } from "./errors";
import { log } from "../log";

/** Express 4 nie przekazuje odrzuconych Promise do error handlera — ten wrapper to robi. */
export const asyncHandler =
  (
    handler: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
  ): RequestHandler =>
  (req, res, next) => {
    handler(req, res, next).catch(next);
  };

/** Waliduje `req.body` schematem zod i zastępuje je sparsowaną wartością. */
export const validateBody =
  (schema: ZodSchema): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ message: "Invalid request body", issues: result.error.issues });
      return;
    }
    req.body = result.data;
    next();
  };

/** Loguje żądania API bez treści odpowiedzi (mogą zawierać sekrety, np. clientSecret). */
export const requestLogger: RequestHandler = (req, res, next) => {
  if (!req.path.startsWith("/api")) return next();

  const start = Date.now();
  res.on("finish", () => {
    log(`${req.method} ${req.originalUrl} ${res.statusCode} in ${Date.now() - start}ms`);
  });
  next();
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof AppError) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  // Błędy body-parsera (np. niepoprawny JSON) mają własny status 4xx.
  const status = typeof err?.status === "number" && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? "Internal Server Error" : err.message });
};
