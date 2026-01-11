import { z } from "zod";
import { AppError } from "../../utils/AppError";
import { Request, Response, NextFunction } from "express";

const searchSchema = z.object({
  query: z
    .string()
    .min(2, "Search query must be at least 2 characters")
    .max(100, "Search query must be at most 100 characters"),
});

const contactGroupSchema = z.object({
  name: z.string().min(1, "Group name is required").max(50),
  description: z.string().optional(),
  contactIds: z.array(z.string()).optional(),
});

const degreeFilterSchema = z.object({
  degrees: z.coerce
    .number()
    .min(1, "Degrees must be at least 1")
    .max(5, "Degrees must be at most 5"),
});

export function validateSearch(req: Request, res: Response, next: NextFunction) {
  try {
    const { query } = searchSchema.parse(req.query);
    req.body.query = query;
    next();
  } catch (error) {
    throw new AppError(
      `Validation error: ${(error as any).errors[0].message}`,
      400
    );
  }
}

export function validateContactGroup(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const validated = contactGroupSchema.parse(req.body);
    req.body = validated;
    next();
  } catch (error) {
    throw new AppError(
      `Validation error: ${(error as any).errors[0].message}`,
      400
    );
  }
}

export function validateDegreeFilter(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { degrees } = degreeFilterSchema.parse(req.query);
    req.body.degrees = degrees;
    next();
  } catch (error) {
    throw new AppError(
      `Validation error: ${(error as any).errors[0].message}`,
      400
    );
  }
}
