import { useEffect, useState } from 'react';

const read = () => window.location.hash.replace(/^#\/?/, '');

/** Tiny hash router: '' = title, 'map', 'level/<id>'. Hash URLs keep every level linkable. */
export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function go(path: string) {
  window.location.hash = `/${path}`;
}
