import { z } from "zod/mini";

export const yearParamSchema = z.pipe(
	z.string().check(z.regex(/^\d{4}$/u)),
	z.transform(Number)
);
