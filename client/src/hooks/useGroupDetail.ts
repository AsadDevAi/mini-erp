import { useState, useEffect } from "react";
import api from "@/lib/api";

export function useGroupDetail(groupId: string | undefined) {
  const [group, setGroup] = useState<any>(null);
  const [topics, setTopics] = useState<any[]>([]);
  const [homeworks, setHomeworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    if (!groupId) return;
    setLoading(true);
    try {
      const [gRes, tRes, hRes] = await Promise.all([
        api.get(`/groups/${groupId}`),
        api.get(`/groups/${groupId}/topics`),
        api.get(`/groups/${groupId}/homeworks`),
      ]);
      setGroup(gRes.data);
      setTopics(tRes.data);
      setHomeworks(hRes.data);
    } catch (error) {
      console.error("Guruh tafsilotlarini yuklashda xatolik:", error);
      setGroup(null);
      setTopics([]);
      setHomeworks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [groupId]);

  return { group, topics, homeworks, loading, refetch: fetch };
}
