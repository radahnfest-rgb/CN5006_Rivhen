import { useEffect, useState } from 'react';

export function useRequest(read, key) {
  const [result, setResult] = useState({ key, pending: true });

  useEffect(() => {
    const abort = new AbortController();
    read(key, abort.signal).then(data => {
      if (!abort.signal.aborted) setResult({ key, data });
    }, error => {
      if (!abort.signal.aborted) setResult({ key, error: error.message });
    });
    return () => abort.abort();
  }, [read, key]);

  return result.key === key ? result : { pending: true };
}
