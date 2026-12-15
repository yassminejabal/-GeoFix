import { useState } from "react";
import { Crosshair, MapPin, Power, Save } from "lucide-react";
import LocationPicker from "../../components/maps/LocationPicker";
import * as technicianService from "../../services/technicianService";
import "./css/MyLocationPage.css";

export default function MyLocationPage() {
  const [disponible, setDisponible] = useState(false);
  const [position, setPosition] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleToggleAvailability() {
    setError("");
    setMessage("");
    try {
      setSaving(true);
      const newValue = !disponible;
      await technicianService.updateTechnicianAvailability(newValue);
      setDisponible(newValue);
      setMessage(newValue ? "Vous êtes disponible" : "Vous êtes indisponible");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la mise à jour");
    } finally {
      setSaving(false);
    }
  }

  function handleUseMyLocation() {
    setError("");
    setMessage("");

    if (!navigator.geolocation) {
      setError("Géolocalisation non supportée, choisissez sur la carte");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (result) => {
        setPosition({
          lat: result.coords.latitude,
          lng: result.coords.longitude,
        });
      },
      () => {
        setError("Autorisation refusée, choisissez votre position sur la carte");
      }
    );
  }

  async function handleSavePosition() {
    setError("");
    setMessage("");

    if (!position) {
      setError("Choisissez d'abord une position");
      return;
    }

    try {
      setSaving(true);
      await technicianService.updateTechnicianPosition(position.lng, position.lat);
      setMessage("Position enregistrée");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="location-page">
      <header className="location-header">
        <span className="location-eyebrow">GeoFix · Espace technicien</span>
        <h1 className="location-title">Ma disponibilité et ma position</h1>
        <p className="location-subtitle">
          Activez votre disponibilité et indiquez votre position pour recevoir
          les interventions proches de vous.
        </p>
      </header>

      <section className="location-card">
        {message && <p className="location-message">{message}</p>}
        {error && (
          <p className="location-error" role="alert">
            {error}
          </p>
        )}

        <div className="location-grid">
          <div className="location-panel">
            <h2 className="location-section-title">
              <span className="location-section-icon">
                <Power size={19} />
              </span>
              Disponibilité
            </h2>

            <div
              className={`location-status${disponible ? " location-status--on" : ""}`}
            >
              <span className="location-dot" aria-hidden="true" />
              Statut actuel : {disponible ? "Disponible" : "Indisponible"}
            </div>

            <p className="location-help">
              {disponible
                ? "Vous pouvez recevoir des interventions proches de votre position."
                : "Activez votre disponibilité pour apparaître dans les recherches."}
            </p>

            <button
              className={`location-btn ${
                disponible ? "location-btn--unavailable" : "location-btn--available"
              }`}
              type="button"
              onClick={handleToggleAvailability}
              disabled={saving}
            >
              <Power size={18} />
              {disponible ? "Me mettre indisponible" : "Me mettre disponible"}
            </button>
          </div>

          <div className="location-panel">
            <h2 className="location-section-title">
              <span className="location-section-icon">
                <MapPin size={19} />
              </span>
              Ma position
            </h2>

            <button
              className="location-btn location-btn--ghost"
              type="button"
              onClick={handleUseMyLocation}
            >
              <Crosshair size={18} />
              Utiliser ma position actuelle
            </button>

            <div className="location-map">
              <LocationPicker position={position} setPosition={setPosition} />
            </div>

            <div
              className={`location-coordinates${
                position ? "" : " location-coordinates--empty"
              }`}
            >
              <MapPin size={17} />
              {position
                ? `Position choisie : ${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}`
                : "Cliquez sur la carte ou utilisez votre position actuelle."}
            </div>

            <button
              className="location-btn location-btn--save"
              type="button"
              onClick={handleSavePosition}
              disabled={saving}
            >
              <Save size={18} />
              Enregistrer ma position
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
