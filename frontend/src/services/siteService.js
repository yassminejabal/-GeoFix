import api from "./api";

export async function getSites() {
  const data = await api.get("/sites");
  // console.log(data); 
  return data.data.data.sites;
}

export async function createSite(site) {
  const { data } = await api.post("/sites", site);
  return data.data.site;
}

export async function updateSite(siteId, updates) {
  const { data } = await api.patch(`/sites/${siteId}`, updates);
  return data.data.site;
}