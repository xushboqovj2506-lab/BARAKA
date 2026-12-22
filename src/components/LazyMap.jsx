import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const CatalogMap = lazy(() => import('./CatalogMap.jsx'));

// The map code and tiles are downloaded only when the map is about to be seen.
export default function LazyMap(props) {
  const holderRef = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setNear(true);
    }, { rootMargin: '400px' });
    observer.observe(holderRef.current);
    return () => observer.disconnect();
  }, [near]);

  const placeholder = <div className="map-placeholder">Xarita yuklanmoqda...</div>;
  return (
    <div ref={holderRef}>
      {near ? <Suspense fallback={placeholder}><CatalogMap {...props} /></Suspense> : placeholder}
    </div>
  );
}
