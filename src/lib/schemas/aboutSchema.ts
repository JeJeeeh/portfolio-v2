import { z } from "zod";

export const AboutItemSchema = z.object({
  order: z.number().min(1).max(6),
  text: z.string().min(1, { message: "Text is required." }),
});

export const AboutFormSchema = z.object({
  items: z.array(AboutItemSchema).length(6),
});
export type AboutFormType = z.infer<typeof AboutFormSchema>;
