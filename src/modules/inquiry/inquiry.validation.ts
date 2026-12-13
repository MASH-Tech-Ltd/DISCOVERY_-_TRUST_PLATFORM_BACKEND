import { z } from 'zod';

export const createInquiryValidationSchema = z.object({
  body: z.object({
    productId: z.string().min(1, 'Product is required'),
    customerName: z.string().min(2, 'Customer name must be at least 2 characters').max(100),
    customerPhone: z
      .string()
      .regex(/^(?:\+88|88)?(01[3-9]\d{8})$/, 'Valid Bangladesh mobile number required (e.g. 017XXXXXXXX)'),
    customerEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
    customerCity: z.string().max(100).optional(),
    quantity: z.number().int().positive().default(1),
    message: z.string().max(1000).optional(),
  }),
});

export const updateInquiryStatusValidationSchema = z.object({
  body: z.object({
    status: z.enum(['new', 'viewed', 'contacted', 'in_discussion', 'closed', 'cancelled']),
    merchantNotes: z.string().max(1000).optional(),
    note: z.string().max(500).optional(),
  }),
});
