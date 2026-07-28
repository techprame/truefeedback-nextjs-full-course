import z from "zod";

export const messageSchema = z.object({
  content: z
    .string()
    .min(2, {
      message: "Please provide a longer message. Your message is too short.",
    })
    .max(500, {
      message: "Please provide a shorter message. Your message is too long.",
    }),
});
