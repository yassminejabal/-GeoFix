import api from "./api";

export async function getNearbyInterventions(radius = 10) {
  const { data } = await api.get("/techniciens/interventions-proches", {
    params: { radius },
  });
  return data.data.interventions;
}

export async function updateTechnicianPosition(longitude, latitude) {
  const { data } = await api.patch("/techniciens/me/position", {
    longitude,
    latitude,
  });
  return data.data.technician;
}

export async function updateTechnicianAvailability(disponible) {
  const { data } = await api.patch("/techniciens/me/disponibilite", {
    disponible,
  });
  return data.data.technician;
}
