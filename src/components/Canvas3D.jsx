import { useEffect, useRef, useState } from 'react';
import { mountGlobe } from '../canvas/globe.js';
import { mountGrowth } from '../canvas/growth.js';
import { mountNetwork } from '../canvas/network.js';

function Zoom({ api, step }) {
  return (
    <div className="zoom">
      <button aria-label="Zoom in" onClick={() => api.current?.zoom(step)}>+</button>
      <button aria-label="Zoom out" onClick={() => api.current?.zoom(1 / step)}>−</button>
    </div>
  );
}

export function Globe() {
  const canvas = useRef(null), api = useRef(null);
  const [place, setPlace] = useState(null);

  useEffect(() => {
    api.current = mountGlobe(canvas.current, setPlace);
    return () => api.current.destroy();
  }, []);

  return (
    <div className="canvas-wrap">
      <canvas ref={canvas} className="globe" role="img" aria-label="Interactive globe of places I have worked and hiked. Drag to rotate, tap a pin." aria-describedby="globe-places" />
      <p className="sr" id="globe-places">Places shown on the globe: Delhi-NCR and Sonipat in India, Helsinki and the Hyytiälä forest station in Finland, regions of India I have travelled to, Frankfurt in Germany, Tallinn in Estonia, Istanbul in Turkey, and the Brahmatal trek in the Uttarakhand Himalaya.</p>
      <Zoom api={api} step={1.5} />
      <div className="place" aria-live="polite">
        <b>{place ? place.title : 'Drag the globe, or tap a pin'}</b>
        <span>{place ? place.text : 'Green countries are visited. Zoom in with + to see treks.'}</span>
        {place?.photos.map((p) => <a key={p.u} href={p.u} target="_blank" rel="noopener">{p.t}</a>)}
      </div>
    </div>
  );
}

export function Network() {
  const canvas = useRef(null), api = useRef(null);

  useEffect(() => {
    api.current = mountNetwork(canvas.current);
    return () => api.current.destroy();
  }, []);

  return (
    <div className="canvas-wrap">
      <canvas ref={canvas} className="network" role="img" aria-label="Floating network of supervisors and collaborators. Drag to rotate, click then scroll to zoom, tap a name." />
      <Zoom api={api} step={1.25} />
    </div>
  );
}

export function Growth() {
  const canvas = useRef(null);

  useEffect(() => {
    const growth = mountGrowth(canvas.current);
    return () => growth.destroy();
  }, []);

  return <canvas ref={canvas} className="growth" role="img" aria-label="Animated schematic: vapours form clusters, clusters grow into particles, and a particle seeds a cloud droplet" />;
}
