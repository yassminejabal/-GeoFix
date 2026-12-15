import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
// delete url presedant de icon
delete L.Icon.Default.prototype._getIconUrl;
// la configuration de l'affichage de icon marker
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,  
});

const DEFAULT_POSITION = [31.7917, -7.0926];

function MapClickHandler({ setPosition }) {
  useMapEvents({
    click(event) {
      setPosition({
        lat: event.latlng.lat,
        lng: event.latlng.lng,
      });
    },
  });
  return null;
}

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      //map.flyTo([position.lat, position.lng] => configuration de l'annimation de map
        // Math.max(map.getZoom(), 13)) => pour zoom de map apres un click sur une location
      map.flyTo([position.lat, position.lng], Math.max(map.getZoom(), 13));
    }
  }, [position, map]);

  return null;
}

export default function LocationPicker({ position, setPosition }) {
  const handleDragEnd = (event) => {
    const newPosition = event.target.getLatLng();

    setPosition({
      lat: newPosition.lat,
      lng: newPosition.lng,
    });
  };

  const center = position ? [position.lat, position.lng] : DEFAULT_POSITION;

  return (
    <div>
      <MapContainer
        center={center}
        zoom={6}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler setPosition={setPosition} />
        <RecenterMap position={position} />
        {position && (
          <Marker
            position={[position.lat, position.lng]} 
            draggable={true}
            eventHandlers={{ dragend: handleDragEnd }}
          />
        )}
      </MapContainer>
      <p>Cliquez sur la carte pour choisir la position du site.</p>
      {position && (
        <p>
          Latitude : {position.lat.toFixed(6)}
          <br />
          Longitude : {position.lng.toFixed(6)}
        </p>
      )}
    </div>
  );
}