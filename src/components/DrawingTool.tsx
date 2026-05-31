import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-draw';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

interface DrawingMapProps {
  onPolygonCreated: (polygon: Array<{ lat: number; lng: number }>) => void;
}

export default function DrawingTool({ onPolygonCreated }: DrawingMapProps) {
  const map = useMap();
  const drawnItemsRef = useRef(new L.FeatureGroup());

  useEffect(() => {
    if (!map) return;

    const drawnItems = drawnItemsRef.current;
    if (!map.hasLayer(drawnItems)) {
        map.addLayer(drawnItems);
    }

    const drawControl = new L.Control.Draw({
      edit: {
        featureGroup: drawnItems,
      },
      draw: {
        polygon: true,
        polyline: false,
        rectangle: false,
        circle: false,
        marker: false,
        circlemarker: false,
      },
    });

    map.addControl(drawControl);

    const onDrawCreated = (e: any) => {
      const type = e.layerType;
      const layer = e.layer;

      if (type === 'polygon') {
         drawnItems.addLayer(layer);
         const latlngs = layer.getLatLngs()[0];
         if (Array.isArray(latlngs)) {
             const polygon = latlngs.map((latlng: any) => ({ lat: latlng.lat, lng: latlng.lng }));
             onPolygonCreated(polygon);
         }
      }
    };

    map.on(L.Draw.Event.CREATED, onDrawCreated);

    return () => {
      map.removeControl(drawControl);
      map.removeLayer(drawnItems);
      map.off(L.Draw.Event.CREATED, onDrawCreated);
    };
  }, [map, onPolygonCreated]);

  return null;
}
