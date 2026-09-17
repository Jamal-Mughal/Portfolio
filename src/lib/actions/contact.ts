"use server";

import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validation/contactMessage";

export type ContactFormState = {
  success: boolean;
  message: string;
};

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") || undefined,
    message: formData.get("message"),
  };

  const parsed = contactMessageSchema.safeParse(raw);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? "Invalid input.";
    return { success: false, message: firstError };
  }

  try {
    await prisma.contactMessage.create({ data: parsed.data });
    return { success: true, message: "Thanks! Your message has been sent." };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
