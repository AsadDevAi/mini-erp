import User from "../models/User";

// VAQTINCHA: Clerk o'chirilgan — demo user MongoDB da yaratiladi
export const syncUser = async (clerkId: string) => {
  const existing = await User.findOne({ clerkId });
  if (existing) return existing;

  const user = await User.create({
    clerkId,
    email: "demo@example.com",
    fullName: "Demo Foydalanuvchi",
    role: "student",
  });
  return user;
};

