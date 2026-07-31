import { Request, Response, NextFunction } from "express";
import User from "../models/User";

const DEMO_USER_ID = "demo-user-123";

/**
 * VAQTINCHA BYPASS — Clerk auth tekshiruvini aylanib o'tadi.
 * Barcha so'rovlarga statik demo user biriktiradi va
 * MongoDB da demo user yo'q bo'lsa avtomatik yaratadi.
 */
export const demoAuthMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  (req as any).auth = {
    userId: DEMO_USER_ID,
    sessionId: "demo-session-456",
    orgId: null,
  };
  try {
    // Demo user MongoDB da bo'lmasa avtomatik yaratamiz
    await User.findOneAndUpdate(
      { clerkId: DEMO_USER_ID },
      {
        clerkId: DEMO_USER_ID,
        email: "demo@example.com",
        fullName: "Demo Foydalanuvchi",
        role: "student",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  } catch {
    // MongoDB xatosi bo'lsa davom etamiz
  }
  next();
};

/**
 * requireAuth() ning demo versiyasi — hech narsa tekshirmaydi, shunchaki o'tkazib yuboradi.
 * @clerk/express dagi requireAuth() o'rniga ishlatiladi.
 */
export const requireAuth = () => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!(req as any).auth) {
      (req as any).auth = {
        userId: DEMO_USER_ID,
        sessionId: "demo-session-456",
        orgId: null,
      };
    }
    next();
  };
};

