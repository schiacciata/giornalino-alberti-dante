import { z } from "zod";

export const yearParamSchema = z
  .string()
  .regex(/^\d{4}$/)
  .transform(Number);
