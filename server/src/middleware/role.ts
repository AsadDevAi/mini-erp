import { Request, Response, NextFunction } from "express";
import User from "../models/User";

// VAQTINCHA: demo bypass rejimi — barcha rol tekshiruvlari o'chirilgan
export const requireRole = (role: "teacher" | "student") => {
  return async (req: Request, res: Response, next: NextFunction) => {
    next();
  };
};

export const attachUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    if (!auth || !auth.userId) {
      next();
      return;
    }
    let user = await User.findOne({ clerkId: auth.userId });
    // Demo mode: agar user topilmasa avtomatik yaratamiz
    if (!user) {
      user = await User.findOneAndUpdate(
        { clerkId: auth.userId },
        {
          clerkId: auth.userId,
          email: "demo@example.com",
          fullName: "Demo Foydalanuvchi",
          role: "student",
        },
        { upsert: true, new: true }
      );
    }
    (req as any).dbUser = user;
    next();
  } catch {
    next();
  }
};

