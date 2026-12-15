
const isValidCoordinates = (longitude, latitude) => {
  return (
    Number.isFinite(longitude) &&
    Number.isFinite(latitude) &&
    longitude >= -180 &&
    longitude <= 180 &&
    latitude >= -90 &&
    latitude <= 90
  );
};

const createPoint = (longitude, latitude) => {
  if (!isValidCoordinates(longitude, latitude)) {
    throw new Error("Coordonnées GPS invalides");
  }

  return {
    type: "Point",
    coordinates: [longitude, latitude]
  };
};

const calculateDistance = (point1, point2) => {
  const [lon1, lat1] = point1.coordinates;
  const [lon2, lat2] = point2.coordinates;

  const toRadians = (value) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
};

module.exports = {
  isValidCoordinates,
  createPoint,
  calculateDistance
};
