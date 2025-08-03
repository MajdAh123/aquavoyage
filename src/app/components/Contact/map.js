'use client';

import React, { useMemo } from 'react';
import { GoogleMap, useLoadScript, Marker } from '@react-google-maps/api';
import { map_kay } from '@/app/constant/string';

const MapWidget = ({hi,yatchs}) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: map_kay, // Replace with your API key
  });

  // Map center (Jumeirah, Dubai)
  const center = useMemo(
    () => ({
      // lat: yatchs? yatchs[0].lat:25.11320726943863, lng: yatchs? yatchs[0].lon: 55.13437891164361
      lat:  yatchs.length===1? yatchs[0].lat:25.179462567262583,lng:yatchs.length===1? yatchs[0].lon: 55.23079891983886
      // 25.179462567262583, 55.23079891983886
      // lat: 25.11320726943863, lng: 55.13437891164361
    }),
    []
  );

  // Marker locations near Jumeirah with custom icons
  // const markers = useMemo(
  //   () => 
  //     [
  //     {
  //       position: {  lat: 25.09223637658763, lng: 55.14171589999999, }, 
  //       icon: '/static/icons/map.png', // Replace with your image path
  //     },
  //     {
  //       position: { lat: 25.084707827055542, lng: 55.14784463956539 }, // Jumeirah Beach
  //       icon: '/static/icons/map.png',
  //     },
  //     {
  //       position: { lat: 25.11320726943863, lng: 55.13437891164361 }, // Kite Beach
  //       icon: '/static/icons/map.png',
  //     },
  //     {
  //       position: { lat: 25.205489304795922, lng: 55.343036853972336 }, // Mercato Shopping Mall
  //       icon: '/static/icons/map.png',
  //     },
  //     { 
  //       position: { lat: 25.108773381199683, lng: 55.138661025345215 }, // Dubai Water Canal
  //       icon: '/static/icons/map.png',
  //     },
  //     {
  //       position: { lat: 25.08665119429737, lng: 55.14598855099987 }, // Jumeirah Mosque
  //       icon: '/static/icons/map.png',
  //     },
  //   ],
  //   []
  // );
  const markers = useMemo(() => {
    return yatchs?.map((yatch) => ({
      position: { lat: yatch.lat, lng: yatch.lon },
      icon: '/static/icons/map.png', // Replace with your marker icon path
    })) || [];
  }, [yatchs]);

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <GoogleMap
      center={center}
      zoom={11}
      mapContainerStyle={{
        width: '100%',
        height: hi,
      }}
      // mapTypeId="satellite" // Initialize map in satellite view
    >
      {/* Render custom image markers */}
      {markers.map((marker, index) => (
        <Marker
          key={index}
          position={marker.position}
          icon={{
            url: marker.icon,
            scaledSize: new window.google.maps.Size(40, 40), // Scale the image to 40x40 pixels
          }}
        />
      ))}
    </GoogleMap>
  );
};

export default MapWidget;
