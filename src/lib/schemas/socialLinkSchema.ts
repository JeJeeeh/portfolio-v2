import { z } from "zod";

export const SocialLinkItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  url: z.string().url("Must be a valid url"),
  enabled: z.boolean(),
});

export const SocialLinkFormSchema = z.object({
  links: z.array(SocialLinkItemSchema).min(1),
});

export type SocialLinkFormType = z.infer<typeof SocialLinkFormSchema>;
