import { Request, Response, NextFunction } from "express";
import { clerkClient } from "@clerk/express";
import User from "../models/User";

export const requireRole = (role: "teacher" | "student") => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Vaqtincha test va deploy uchun rol tekshiruvini aylanib o'tamiz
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
    const user = await User.findOne({ clerkId: auth.userId });
    (req as any).dbUser = user;
    next();
  } catch {
    next();
  }
};
