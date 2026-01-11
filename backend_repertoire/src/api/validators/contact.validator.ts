import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { AppError } from "../../utils/AppError";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").optional().nullable(),
  phone: z.string().min(5, "Phone number must be at least 5 digits"),
  imageUrl: z.union([z.string().url("Invalid image URL"), z.literal("")]).optional().nullable(),
  tags: z.array(z.string()).optional(),
});

export const validateCreateContact = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = contactSchema.safeParse(req.body);
    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message).join(", ");
      throw new AppError(`Validation error: ${errors}`, 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};

export const validateUpdateContact = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = contactSchema.partial().safeParse(req.body);
    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message).join(", ");
      throw new AppError(`Validation error: ${errors}`, 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};
