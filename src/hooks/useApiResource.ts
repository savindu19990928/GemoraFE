import { useCallback, useEffect, useState } from 'react';
import type { ApiResult } from '../utils/api';
import { popBusy, pushBusy } from '../utils/signals';

interface State<T> {
  data: T | null;
  loading: boolean;
  live: boolean;
  error: string | null;
}

/**
 * Loads a resource from the Zevora Custom API. The loader itself resolves with
 * fallback content when the network is unavailable, so `live` communicates
 * whether the user is looking at live data.
 */
export function useApiResource<T>(loader: () => Promise<ApiResult<T>>, deps: unknown[] = []) {
  const [state, setState] = useState<State<T>>({ data: null, loading: true, live: true, error: null });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(loader, deps);

  const load = useCallback(() => {
    let cancelled = false;
    let settled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    // Drives the cursor's loading animation.
    pushBusy();
    const settle = () => {
      if (settled) return;
      settled = true;
      popBusy();
    };
    run().
    then((result) => {
      settle();
      if (cancelled) return;
      setState({ data: result.data, loading: false, live: result.live, error: null });
    }).
    catch((err: unknown) => {
      settle();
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
      settle();
    };
  }, [run]);

  useEffect(() => load(), [load]);

  return { ...state, reload: load };
}