import { z } from "zod";

// Mirrors the backend zod schemas so client-side validation matches the API.
export const messageSchema = z.object({
  par: z.string().trim().optional(),
  title: z.string().trim().min(1, "Subject is required"),
  description: z.string().trim().min(1, "Message is required"),
});

export const employeSchema = z.object({
  nom: z.string().trim().min(1, "Last name is required"),
  prenom: z.string().trim().min(1, "First name is required"),
  email: z.string().trim().email("Enter a valid email"),
  tel: z.coerce.number({ invalid_type_error: "Phone must be a number" }),
  adresse: z.string().trim().min(1, "Address is required"),
  situ_fam: z.string().trim().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// On update, password is optional (only changed if provided).
export const employeUpdateSchema = employeSchema.partial();

export const documentSchema = z.object({
  type: z.string().trim().min(1, "Type is required"),
  description: z.string().trim().min(1, "Description is required"),
});
