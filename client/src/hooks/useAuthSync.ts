import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api, { setAuthToken } from "@/lib/api";

export const useAuthSync = () => {
  const { getToken, isSignedIn } = useAuth();
  const [isSyncing, setIsSyncing] = useState(!!isSignedIn);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignedIn) {
      setIsSyncing(false);
      return;
    }

    const syncAndSetToken = async () => {
      setIsSyncing(true);
      setSyncError(null);
      try {
        const token = await getToken();
        setAuthToken(token);
        // Vaqtincha backend sync o'chirildi
        // await api.post("/users/sync");
      } catch (err: any) {
        // Ignored for now
        console.error("Token olishda xatolik:", err);
      } finally {
        setIsSyncing(false);
      }
    };

    syncAndSetToken();
  }, [isSignedIn, getToken]);

  return { isSyncing, syncError };
};
