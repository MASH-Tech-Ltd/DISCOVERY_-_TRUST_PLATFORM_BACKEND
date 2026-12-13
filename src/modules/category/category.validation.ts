import { z } from 'zod';

export const createCategoryValidationSchema = z.object({
  body: z.object({
    name: z.union([
      z.object({
        en: z.string().min(2, 'English name is required'),
        bn: z.string().min(2, 'Bangla name is required'),
      }),
      z.string().min(2),
    ]),
    icon: z.string().optional(),
    parentCategoryId: z.string().nullable().optional(),
    sortOrder: z.coerce.number().int().optional(),
  }),
});

export const updateCategoryValidationSchema = z.object({
  body: z.object({
    name: z
      .union([
        z.object({
          en: z.string().min(2).optional(),
          bn: z.string().min(2).optional(),
        }),
        z.string(),
      ])
      .optional(),
    icon: z.string().optional(),
    parentCategoryId: z.string().nullable().optional(),
    sortOrder: z.coerce.number().int().optional(),
    status: z.enum(['active', 'inactive']).optional(),
  }),
});
