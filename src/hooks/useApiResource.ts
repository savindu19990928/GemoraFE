import { useCallback, useEffect, useState } from 'react';
import type { ApiResult } from '../utils/api';

interface State<T> {
  data: T | null;
  loading: boolean;
  live: boolean;
  error: string | null;
}

/**
 * Loads a resource from the Gemora API. The loader itself resolves with
 * fallback content when the network is unavailable, so `live` communicates
 * whether the user is looking at live data.
 */
export function useApiResource<T>(loader: () => Promise<ApiResult<T>>, deps: unknown[] = []) {
  const [state, setState] = useState<State<T>>({ data: null, loading: true, live: true, error: null });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(loader, deps);

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    run().
    then((result) => {
      if (cancelled) return;
      setState({ data: result.data, loading: false, live: result.live, error: null });
    }).
    catch((err: unknown) => {
      if (cancelled) return;
      setState({
        data: null,
        loading: false,
        live: false,
        error: err instanceof Error ? err.message : 'Something went wrong'
      });
    });
    return () => {
      cancelled = true;
    };
  }, [run]);

  useEffect(() => load(), [load]);

  return { ...state, reload: load };
}