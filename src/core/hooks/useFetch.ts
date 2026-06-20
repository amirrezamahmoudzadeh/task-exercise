import { useEffect, useState } from "react";
import type { Nullable } from "../types/global.type";

type FetchState<T> = {
  data: Nullable<T>;
  loading: boolean;
  error: Nullable<string>;
};

type Params = {
  url: string;
  enabled?: boolean;
};

export function useFetch<T = unknown>({ url, enabled = true }: Params) {
  const [fetchStates, setFetchStates] = useState<FetchState<T>>({
    data: null,
    error: null,
    loading: false,
  });

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();

    async function fetchData() {
      setFetchStates({
        data: null,
        error: null,
        loading: true,
      });

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const data = (await response.json()) as T;

        setFetchStates({
          data,
          error: null,
          loading: false,
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        if (err.name == "AbortError") return;

        setFetchStates({
          data: null,
          error: err?.message ?? "",
          loading: false,
        });
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [enabled, url]);

  return fetchStates;
}
