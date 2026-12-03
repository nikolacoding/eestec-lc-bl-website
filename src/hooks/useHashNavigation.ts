import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PAGE, VALID_PAGES } from '../config';
import { PageId } from '../types';

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return DEFAULT_PAGE;
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : DEFAULT_PAGE;
}

export function useHashNavigation() {
  const [currentPage, setCurrentPage] = useState<PageId>(parseHashPage);

  useEffect(() => {
    const syncFromLocation = () => {
      setCurrentPage(parseHashPage());
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);

    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);

    if (typeof window !== 'undefined') {
      const nextHash = page === DEFAULT_PAGE ? '' : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash || window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { currentPage, navigate };
}
