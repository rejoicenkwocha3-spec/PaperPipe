import { z } from "zod";
export const fieldSchema = z.object({
  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]{0,59}$/, "Field names use letters, numbers and underscores"),
  description: z.string().max(300).optional(),
  type: z.enum(["string", "number", "boolean", "date", "list"]),
});
