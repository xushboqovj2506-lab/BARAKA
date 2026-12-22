import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';
import { LocateFixed } from 'lucide-react';
import { placeIcon, TERMIZ_CENTER, TILE_CREDIT, TILE_URL } from './mapIcons.js';

function ClickPicker({ onPick }) {
  useMapEvents({ click(event) { onPick({ lat: event.latlng.lat, lng: event.latlng.lng }); } });
  return null;
}

export default function MapPicker({ coords, onPick, onLocate }) {
  return (
    <div className="location-picker-wrap">
      <div className="location-picker-heading">
        <div><b>Joylashuv</b><span>Xaritani bosib aniq nuqtani belgilang.</span></div>
        <button type="button" className="current-location-btn" onClick={onLocate}><LocateFixed size={15} /> Hozirgi joylashuv</button>
      </div>
      <div className="location-picker-map">
        <MapContainer center={coords ? [coords.lat, coords.lng] : TERMIZ_CENTER} zoom={13} scrollWheelZoom>
          <TileLayer attribution={TILE_CREDIT} url={TILE_URL} />
          <ClickPicker onPick={onPick} />
          {coords && <Marker position={[coords.lat, coords.lng]} icon={placeIcon()} />}
        </MapContainer>
      </div>
      <div className={'coordinates-status ' + (coords ? 'is-set' : '')}>
        {coords ? 'Tanlangan: ' + coords.lat.toFixed(5) + ', ' + coords.lng.toFixed(5) : 'Joylashuv hali tanlanmagan.'}
      </div>
    </div>
  );
}
