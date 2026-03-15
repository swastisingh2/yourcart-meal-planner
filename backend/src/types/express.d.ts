/**
 * Extend Express Request so auth middleware can attach user and userId.
 */
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      user?: { id: string; email: string; name: string };
    }
  }
}

export {};
