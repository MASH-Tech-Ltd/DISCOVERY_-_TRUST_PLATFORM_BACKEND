import { z } from 'zod';

export const createProductValidationSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(200),
    shortDescription: z.string().max(500).optional(),
    description: z.string().min(10, 'Description must be at least 10 characters').max(10000),
    categoryId: z.string().min(1, 'Category is required'),
    images: z
      .union([
        z.array(
          z.object({
            public_id: z.string().min(1),
            secure_url: z.string().url('Invalid image URL'),
            isPrimary: z.boolean().optional(),
          })
        ),
        z.string(),
      ])
      .optional(),
    price: z.coerce.number().positive('Price must be greater than zero'),
    originalPrice: z.coerce.number().positive().optional(),
    isNegotiable: z
      .union([z.boolean(), z.string().transform((v) => v === 'true' || v === '1')])
      .default(false),
    stockStatus: z.enum(['in_stock', 'out_of_stock', 'pre_order']).default('in_stock'),
    condition: z.enum(['New', 'Refurbished', 'Used']).default('New'),
    brand: z.string().max(100).optional(),
    specifications: z.union([z.string(), z.array(z.any())]).optional().default([]),
    variants: z.union([z.string(), z.array(z.any())]).optional().default([]),
    tags: z.union([z.string(), z.array(z.string())]).optional().default([]),
    searchTerms: z.union([z.string(), z.record(z.any())]).optional(),
  }),
});

export const updateProductValidationSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(200).optional(),
    shortDescription: z.string().max(500).optional(),
    description: z.string().min(10).max(10000).optional(),
    categoryId: z.string().optional(),
    images: z
      .union([
        z.array(
          z.object({
            public_id: z.string().min(1),
            secure_url: z.string().url('Invalid image URL'),
            isPrimary: z.boolean().optional(),
          })
        ),
        z.string(),
      ])
      .optional(),
    price: z.coerce.number().positive().optional(),
    originalPrice: z.coerce.number().positive().optional(),
    isNegotiable: z
      .union([z.boolean(), z.string().transform((v) => v === 'true' || v === '1')])
      .optional(),
    stockStatus: z.enum(['in_stock', 'out_of_stock', 'pre_order']).optional(),
    condition: z.enum(['New', 'Refurbished', 'Used']).optional(),
    brand: z.string().max(100).optional(),
    specifications: z.union([z.string(), z.array(z.any())]).optional(),
    variants: z.union([z.string(), z.array(z.any())]).optional(),
    tags: z.union([z.string(), z.array(z.string())]).optional(),
    searchTerms: z.union([z.string(), z.record(z.any())]).optional(),
  }),
});

export const moderateProductValidationSchema = z.object({
  body: z.object({
    moderationStatus: z.enum(['approved', 'rejected', 'hidden']),
    moderationNote: z.string().max(500).optional(),
  }),
});
