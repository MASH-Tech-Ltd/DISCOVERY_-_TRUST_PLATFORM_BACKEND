import { z } from 'zod';

export const searchValidationSchema = z.object({
  query: z.object({
    q: z.string().max(200).optional(),
    category: z.string().optional(),
    district: z.string().optional(),
    division: z.string().optional(),
    minPrice: z.coerce.number().nonnegative().optional(),
    maxPrice: z.coerce.number().positive().optional(),
    stockStatus: z.enum(['in_stock', 'out_of_stock', 'pre_order']).optional(),
    verifiedOnly: z.enum(['true', 'false']).transform((v) => v === 'true').optional(),
    sort: z.enum(['relevance', 'newest', 'price_asc', 'price_desc', 'popular']).default('relevance'),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
  }),
});

export const createDictionaryValidationSchema = z.object({
  body: z.object({
    normalizedTerm: z.string().min(1).max(100),
    banglaTerms: z.array(z.string().min(1)).min(1, 'At least one Bangla term required'),
    englishTerms: z.array(z.string().min(1)).min(1, 'At least one English term required'),
    banglishTerms: z.array(z.string().min(1)).min(1, 'At least one Banglish term required'),
    synonyms: z.array(z.string().min(1)).optional().default([]),
    categoryIds: z.array(z.string()).optional().default([]),
    isActive: z.boolean().default(true),
  }),
});

export const updateDictionaryValidationSchema = z.object({
  body: createDictionaryValidationSchema.shape.body.partial(),
});

export const resolveUnknownTermValidationSchema = z.object({
  body: z.object({
    status: z.enum(['resolved', 'ignored']),
    resolvedDictionaryId: z.string().optional(),
  }),
});
