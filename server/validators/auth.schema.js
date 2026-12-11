import { z } from 'zod';

// Reusable password rule
const passwordRule = z
  .string({ required_error: 'Password is required' })
  .min(8, 'Password must be at least 8 characters')
  .max(72, 'Password cannot exceed 72 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

// Reusable email rule
const emailRule = z
  .string({ required_error: 'Email is required' })
  .trim()
  .toLowerCase()
  .email('Please provide a valid email address');


export const registerSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'Name is required' })
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name cannot exceed 50 characters'),
    email: emailRule,
    password: passwordRule,
    role: z
      .enum(['attendee', 'organizer'], {
        errorMap: () => ({ message: 'Role must be attendee or organizer' }),
      })
      .optional()
      .default('attendee'),
  }),
});


export const loginSchema = z.object({
  body: z.object({
    email: emailRule,
    password: z.string({ required_error: 'Password is required' }).min(1, 'Password is required'),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: emailRule,
  }),
});


export const resetPasswordSchema = z.object({
  params: z.object({
    token: z.string().min(1, 'Reset token is required'),
  }),
  body: z.object({
    password: passwordRule,
  }),
});


export const updatePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordRule,
  }),
});




