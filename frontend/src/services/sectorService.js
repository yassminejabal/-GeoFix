import api from "./api";

export async function getSectors() {
  const { data } = await api.get("/secteurs");
  return data.data.secteurs;
}
