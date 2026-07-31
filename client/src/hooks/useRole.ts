import { DEMO_USER } from "@/App";

// VAQTINCHA: Clerk auth o'chirilgan — demo user roli qaytariladi
export const useRole = () => {
  const role = DEMO_USER.publicMetadata.role as "teacher" | "student";
  return { role, isLoaded: true };
};

