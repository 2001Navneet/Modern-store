import { z } from "zod";
export const checkoutSchema = z.object({
  fullName: z.string().trim().min(1, "Full Name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z
    .string()
    .min(1, "Phone Number is required")
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  streetAddress: z.string().min(1, "street Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pinCode: z
    .string()
    .trim()
    .min(1, "PIN code is required")
    .regex(/^[0-9]{6}$/, "Enter a valid 6-digit PIN code"),

  country: z.string().trim().min(1, "Country is required"),
});
