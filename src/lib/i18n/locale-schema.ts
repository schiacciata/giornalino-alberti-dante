import { z } from "zod/mini";

import { LOCALES } from "./locales";

export const localeSchema = z.enum(LOCALES);
