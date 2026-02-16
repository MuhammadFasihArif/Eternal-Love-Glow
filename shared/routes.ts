import { z } from 'zod';
import { insertLoveNoteSchema, insertCouponSchema, insertMemorySchema, loveNotes, coupons, memories } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  loveNotes: {
    list: {
      method: 'GET' as const,
      path: '/api/love-notes' as const,
      responses: {
        200: z.array(z.custom<typeof loveNotes.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/love-notes' as const,
      input: insertLoveNoteSchema,
      responses: {
        201: z.custom<typeof loveNotes.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  coupons: {
    list: {
      method: 'GET' as const,
      path: '/api/coupons' as const,
      responses: {
        200: z.array(z.custom<typeof coupons.$inferSelect>()),
      },
    },
    redeem: {
      method: 'PATCH' as const,
      path: '/api/coupons/:id/redeem' as const,
      responses: {
        200: z.custom<typeof coupons.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    reset: { // For testing/fun, allow resetting coupons
      method: 'PATCH' as const,
      path: '/api/coupons/:id/reset' as const,
      responses: {
        200: z.custom<typeof coupons.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
  memories: {
    list: {
      method: 'GET' as const,
      path: '/api/memories' as const,
      responses: {
        200: z.array(z.custom<typeof memories.$inferSelect>()),
      },
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/memories/:id' as const,
      input: z.custom<typeof memories.$inferSelect>(),
      responses: {
        200: z.custom<typeof memories.$inferSelect>(),
        404: errorSchemas.notFound,
        400: errorSchemas.validation,
      },
    },
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
