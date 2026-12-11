import { z } from 'zod';



export const createStaffSchema = z.object({
    email: z
            .string()
            .email('Invalid email address')
            .toLowerCase()
            .trim()
            .refine((email) => email.endsWith('@gurafaster.rw'), {
                message: 'Staff email must end with @gurafaster.rw (e.g., name@gurafaster.rw)',
            }),
        
            password: z 
                        .string()
                        .min(8, 'Password must be at least 8 characters')
                        .max(100, 'Password too long')
                        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
                        .regex(/[a-z]/, 'Password must be contain at least one lowercase letter')
                        .regex(/[0-9]/, 'Password must be contain at least  one number')
                        .regex(/[^a-zA-Z0-9]/, 'Password must be contain at least one special character (e.g., @, #, $, !)'),
            
            firstName: z
                        .string()
                        .min(1, 'First name is required')
                        .max(50, 'First name too long')
                        .trim(),
            lastName: z
                        .string()
                        .min(1, 'Last name is required ')
                        .max(50, 'Last name too long')
                        .trim()

});

export type CreateStaffInput = z.infer<typeof createStaffSchema>;