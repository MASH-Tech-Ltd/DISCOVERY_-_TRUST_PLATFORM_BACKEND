import { z } from 'zod';

export const createComplaintValidationSchema = z.object({
  body: z.object({
    targetType: z.enum(['product', 'merchant']),
    targetId: z.string().min(1, 'Target ID is required'),
    reporterName: z.string().min(2, 'Name is required'),
    reporterPhone: z.string().optional(),
    reporterEmail: z.string().email().optional().or(z.literal('')),
    reason: z.string().min(3, 'Reason is required'),
    description: z.string().min(10, 'Detailed description is required').max(3000),
    evidenceUrls: z.array(z.string().url()).optional().default([]),
  }),
});

export const updateComplaintStatusValidationSchema = z.object({
  body: z.object({
    status: z.enum(['open', 'investigating', 'resolved', 'dismissed']),
    moderatorNotes: z.string().max(1000).optional(),
  }),
});
