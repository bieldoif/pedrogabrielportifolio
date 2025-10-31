"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed. Please check your input.",
      success: false,
    };
  }

  try {
    // Here you would integrate with Firebase/Firestore or another service.
    // For example: await db.collection("contacts").add(validatedFields.data);
    console.log("Form data submitted:", validatedFields.data);

    return {
      message: "Thank you for your message! I'll get back to you soon.",
      success: true,
      reset: true,
    };
  } catch (e) {
    console.error(e);
    return {
      message: "An unexpected error occurred. Please try again later.",
      success: false,
    };
  }
}
