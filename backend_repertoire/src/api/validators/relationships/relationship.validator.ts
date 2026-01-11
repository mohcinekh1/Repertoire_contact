import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../../../utils/AppError";

export const validateRelationship =
  (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      throw new AppError(result.error.message, 400);
    }

    req.body = result.data;
    next();
  };
