import { useCallback, useEffect, useState } from 'react';

/**
 * useFetch — runs a loading function and tracks its state.
 *
 *   const { data, loading, error, reload } = useFetch(
 *     () => getBatches(),   // the function that fetches
 *     [],                   // re-run when anything in this list changes
 *   );
 *
 * - loading: true while the request is running
 * - error:   a readable message, or '' when there is none
 * - data:    the last successful result (kept while reloading, so lists
 *            don't flash empty when you call reload())
 * - reload:  call it after a create/delete to fetch fresh data
 */
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    // If the page changes (or the component goes away) before the request
    // finishes, "ignore" stops the old response from overwriting new state.
    let ignore = false;

    setLoading(true);
    setError('');

    Promise.resolve()
      .then(fetcher)
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || 'Something went wrong');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [...deps, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return { data, loading, error, reload };
}