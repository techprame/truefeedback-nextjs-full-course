import z from "zod";

export const verifyUserSchema = z.object({
  code: z.string().length(6, "Verification code must at least of 6 digits."),
});
