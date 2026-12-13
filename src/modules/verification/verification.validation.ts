import { z } from 'zod';

export const submitVerificationValidationSchema = z.object({
  body: z.object({
    tradeLicenseNumber: z.string().min(1, 'Trade license number is required').max(100),
    tinNumber: z.string().max(50).optional(),
    documentType: z.enum(['trade_license', 'tin_certificate', 'nid_card', 'utility_bill']).optional(),
    documents: z
      .union([
        z.array(
          z.object({
            documentType: z.enum(['trade_license', 'tin_certificate', 'nid_card', 'utility_bill']),
            documentNumber: z.string().optional(),
            documentUrl: z.string().url('Document URL must be valid'),
          })
        ),
        z.string(),
      ])
      .optional(),
  }),
});

export const reviewVerificationValidationSchema = z.object({
  body: z.object({
    status: z.enum(['approved', 'rejected', 'needs_info', 'under_review']),
    reviewerNotes: z.string().min(2).optional(),
    reviewNotes: z.string().min(2).optional(),
    verificationLevel: z.enum(['basic_verified', 'enhanced_verified']).optional(),
    awardedBadges: z.array(z.string()).optional(),
    assignedBadges: z.array(z.string()).optional(),
    tradeLicenseNumber: z.string().optional(),
    tinNumber: z.string().optional(),
  }),
});
