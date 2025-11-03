export const initMap = (
  google,
  currentLat: number,
  currentLng: number,
  mapName,
) => {
  return new google.maps.Map(document.getElementById(mapName) as HTMLElement, {
    center: { lat: currentLat, lng: currentLng },
    zoom: 17,
  });
};
