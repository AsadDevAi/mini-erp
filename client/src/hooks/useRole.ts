import { useUser } from "@clerk/clerk-react";

export const useRole = () => {
  const { user, isLoaded } = useUser();
  const role = user?.publicMetadata?.role as "teacher" | "student" | undefined;
  return { role, isLoaded };
};
