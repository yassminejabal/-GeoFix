import api from "./api";
export async function getInterventions(filters = {}) {
  const { data } = await api.get("/interventions", { params: filters });
  return data.data.interventions;
}
export async function createIntervention(intervention) {
  const { data } = await api.post("/interventions", intervention);
  return data.data.intervention;
}
export async function getIntervention(interventionId) {
  const { data } = await api.get(`/interventions/${interventionId}`);
  return data.data.intervention;
}
export async function takeIntervention(interventionId, rayon) {
  const { data } = await api.patch(
    `/interventions/${interventionId}/prise-en-charge`,
    { rayon },
  );
  return data.data.intervention;
}
export async function updateInterventionStatus(interventionId, statut) {
  const { data } = await api.patch(`/interventions/${interventionId}/statut`, { statut });
  return data;
}

export async function addInterventionNote(interventionId, texte) {
  const { data } = await api.post(`/interventions/${interventionId}/notes`, { texte });
  return data;
}