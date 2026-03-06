import {useEffect, useRef} from "react";
import {AUTO_REFRESH_INTERVAL_MIN} from "../../../../base/plus/ConstantPlus";

export function useAutoRefresh(
  enabled: boolean,
  fetchFn: (autoFetch?: boolean) => void
): void
{
  const fetchRef = useRef(fetchFn);
  fetchRef.current = fetchFn;

  useEffect(() =>
  {
    if(!enabled) return;

    const id = setInterval(() =>
    {
      fetchRef.current(true);
    }, AUTO_REFRESH_INTERVAL_MIN * 60 * 1000);

    return () => clearInterval(id);
  }, [enabled]);
}