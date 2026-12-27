import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((response) => response.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setData(null);
        setError('Не удалось загрузить данные');
        setLoading(false);
      });

    return () => controller.abort();
  }, [url, reload]);

  function refetch() {
    setReload(reload + 1);
  }

  return { data, loading, error, refetch };
}

export default useFetch;
