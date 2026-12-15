import api from "./api";

export async function getSectorStatistics(startDate, endDate) {
  const { data } = await api.get("/statistiques/secteurs", {
    params: { from: startDate, to: endDate },
  });
  return data.data.stats;
}