import { useEffect } from 'react';

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | TechMarket` : 'TechMarket';
  }, [title]);
}

export default useDocumentTitle;
