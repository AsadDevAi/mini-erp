import { useState, useEffect } from "react";
import api from "@/lib/api";

export function useGroups(role: "teacher" | "student") {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    setLoading(true);
    try {
      const endpoint = role === "teacher" ? "/groups/teacher" : "/groups/student";
      const { data } = await api.get(endpoint);
      setGroups(data);
    } catch (error) {
      console.error("Guruhlarni yuklashda xatolik:", error);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [role]);

  return { groups, loading, refetch: fetch };
}
