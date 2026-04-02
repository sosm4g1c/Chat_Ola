import z from 'zod';

export const sessionSchema = z.object({
    refreshToken: z.string().min(20)
});

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

