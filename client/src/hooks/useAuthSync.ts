import { useEffect } from "react";
import { setAuthToken } from "@/lib/api";

// VAQTINCHA: Clerk auth o'chirilgan — demo token o'rnatiladi
export const useAuthSync = () => {
  useEffect(() => {
    // Demo token — backend bypass bilan ishlaydi
    setAuthToken("demo-bypass-token-123");
  }, []);

  return { isSyncing: false, syncError: null };
};

