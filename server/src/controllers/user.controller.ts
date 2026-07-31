import { Request, Response, NextFunction } from "express";
import { syncUser } from "../services/user.service";

export const syncUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    if (!auth || !auth.userId) {
      res.status(401).json({ message: "Avtorizatsiya tokeni topilmadi yoki yaroqsiz" });
      return;
    }
    const user = await syncUser(auth.userId);
    res.json(user);
  } catch (err) {
    next(err);
  }
};
