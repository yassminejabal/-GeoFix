import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as siteService from "../../services/siteService";

export default function SitesPage() {
  const [sites, setSites] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
      // console.log("lLoginog");

  useEffect(() => {
    async function fetchSites() {
      try {
        const data = await siteService.getSites();
        setSites(data);
        setError("");
      } catch (err) {
        setError("Erreur lors de la récupération des sites");
      } finally {
        setLoading(false);
      }
    }

     
    fetchSites();
  }, []);

  if (loading) {
    return <p>Chargement ....</p>;
  }


                  
  if (error) {
    return <p>{error}</p>;
  }

  if (sites.length === 0) {
    return (
      <section>
        <h1>Mes sites</h1>
        <button type="button" onClick={() => navigate("/client/sites/new")}>
          Créer un site
        </button>
        <p>Aucun site trouvé</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Mes sites</h1>

      <button type="button" onClick={() => navigate("/client/sites/new")}>
        Créer un site
      </button>

      {sites.map((site) => (
        <div key={site._id}>
          <h3>{site.nom}</h3>
          <p>{site.adresse}</p>
        </div>
      ))}
    </section>
  );
}