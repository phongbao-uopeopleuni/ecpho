import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export const ScrollToTop = () => {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Back/forward: let the browser restore where the visitor was.
    if (navigationType === 'POP') return;
    if (hash) return;

    window.scrollTo(0, 0);
    // `key` changes on every navigation, including pushes to the current URL.
  }, [key]);

  return null;
};
