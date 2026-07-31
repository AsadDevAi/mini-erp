import { clerkClient } from "@clerk/express";
import User from "../models/User";

export const syncUser = async (clerkId: string) => {
  try {
    const existing = await User.findOne({ clerkId });
    if (existing) return existing;
  } catch (dbError) {
    const err: any = new Error("Ma'lumotlar bazasi bilan aloqa yo'q");
    err.status = 500;
    throw err;
  }

  try {
    const clerkUser = await clerkClient.users.getUser(clerkId);
    if (!clerkUser) {
      const err: any = new Error("Foydalanuvchi ma'lumotlari Clerk'dan olinmadi");
      err.status = 404;
      throw err;
    }

    const role = (clerkUser.publicMetadata?.role as "teacher" | "student") || "student";
    const email = clerkUser.emailAddresses[0]?.emailAddress || "email@mavjud.emas";
    const fullName = `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || "Foydalanuvchi";

    const user = await User.create({ clerkId, email, fullName, role });
    return user;
  } catch (createError: any) {
    const err: any = new Error(createError.message || "Foydalanuvchini bazaga saqlashda xatolik yuz berdi");
    err.status = 500;
    throw err;
  }
};
