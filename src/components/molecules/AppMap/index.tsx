import { useEffect } from 'react';

import { MapClass } from './map';

type AppMapProps = {
  defaultValue?: string;
  onMarkerPlaced: (location: google.maps.LatLngLiteral) => void;
};
const AppMap = (props: AppMapProps) => {
  const { defaultValue, onMarkerPlaced } = props;

  // const getLatLngDefaultValue = (defaultValue: string) => {
  //   if (!defaultValue) {
  //     return { lat: 16.032494973618622, lng: 108.21647772640443 };
  //   }
  //   const [lat = '', lng = ''] = defaultValue.split(',');
  //   return { lat: Number(lat), lng: Number(lng) };
  // };
  // const handleMarkerPlaced = (location: google.maps.LatLngLiteral) => {
  //   onMarkerPlaced(location);
  // };

  // useEffect(() => {
  //   const mapElementId = 'map';
  //   const { lat, lng } = getLatLngDefaultValue(defaultValue);
  //   const initialLocation = { lat, lng };
  //   handleMarkerPlaced(initialLocation);
  //   new MapClass(initialLocation, mapElementId, handleMarkerPlaced);
  // }, [defaultValue]);
  return <div id="map" className="map-view" />;
};

export default AppMap;
