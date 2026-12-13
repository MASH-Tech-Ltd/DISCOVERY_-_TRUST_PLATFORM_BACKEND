import { z } from 'zod';

export const createReviewValidationSchema = z.object({
  body: z.object({
    merchantId: z.string().optional(),
    productId: z.string().optional(),
    rating: z.number().int().min(1).max(5),
    title: z.string().max(100).optional(),
    comment: z.string().min(3, 'Review comment must be at least 3 characters').max(2000),
  }),
});

export const moderateReviewValidationSchema = z.object({
  body: z.object({
    status: z.enum(['approved', 'rejected']),
    moderationNote: z.string().max(500).optional(),
  }),
});
