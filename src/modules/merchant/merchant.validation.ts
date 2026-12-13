import { z } from 'zod';

export const createMerchantValidationSchema = z.object({
  body: z.object({
    businessName: z.string().min(2, 'Business name must be at least 2 characters').max(120),
    tagline: z.string().max(200).optional(),
    description: z.string().max(3000).optional(),
    businessCategoryIds: z.array(z.string()).optional(),
    publicContactMethods: z
      .object({
        phone: z.string().optional().or(z.literal('')),
        whatsapp: z.string().optional().or(z.literal('')),
        messengerUrl: z.string().optional().or(z.literal('')),
        websiteUrl: z.string().optional().or(z.literal('')),
        email: z.string().email().optional().or(z.literal('')),
      })
      .optional(),
    address: z
      .object({
        division: z.string().min(2).optional(),
        district: z.string().min(2).optional(),
        thana: z.string().optional(),
        fullAddress: z.string().max(500).optional(),
      })
      .optional(),
  }),
});

export const updateMerchantValidationSchema = z.object({
  body: z.object({
    businessName: z.string().min(2).max(120).optional(),
    tagline: z.string().max(200).optional(),
    description: z.string().max(3000).optional(),
    businessCategoryIds: z.array(z.string()).optional(),
    logo: z
      .union([
        z.string(),
        z.object({
          public_id: z.string().optional(),
          secure_url: z.string(),
        }),
      ])
      .optional(),
    banner: z
      .union([
        z.string(),
        z.object({
          public_id: z.string().optional(),
          secure_url: z.string(),
        }),
      ])
      .optional(),
    tradeLicenseNumber: z.string().optional(),
    verificationStatus: z
      .enum(['unverified', 'pending', 'basic_verified', 'enhanced_verified', 'rejected'])
      .optional(),
    verificationBadges: z.array(z.string()).optional(),
    isFeatured: z.boolean().optional(),
    isSponsored: z.boolean().optional(),
    accountStatus: z.enum(['active', 'suspended']).optional(),
    address: z
      .union([
        z.string(),
        z.object({
          division: z.string().min(2).optional(),
          district: z.string().min(2).optional(),
          thana: z.string().optional(),
          fullAddress: z.string().max(500).optional(),
        }),
      ])
      .optional(),
    publicContactMethods: z
      .union([
        z.string(),
        z.object({
          phone: z.string().optional().or(z.literal('')),
          whatsapp: z.string().optional().or(z.literal('')),
          messengerUrl: z.string().optional().or(z.literal('')),
          websiteUrl: z.string().optional().or(z.literal('')),
          email: z.string().email().optional().or(z.literal('')),
        }),
      ])
      .optional(),
  }),
});

