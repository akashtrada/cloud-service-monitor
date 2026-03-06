import {useEffect, useState} from "react";
import {DatePlus} from "../../../../base/plus/DatePlus";

const TICK_INTERVAL_MS = 5000;

export function useElapsedSeconds(lastUpdatedTime?: string): number | undefined
{
  const [elapsed, setElapsed] = useState<number | undefined>(
    lastUpdatedTime ? DatePlus.findDateDifference(lastUpdatedTime) : undefined
  );

  useEffect(() =>
  {
    if(!lastUpdatedTime)
    {
      setElapsed(undefined);
      return;
    }

    setElapsed(DatePlus.findDateDifference(lastUpdatedTime));

    const id = setInterval(() =>
    {
      setElapsed(DatePlus.findDateDifference(lastUpdatedTime));
    }, TICK_INTERVAL_MS);

    return () => clearInterval(id);
  }, [lastUpdatedTime]);

  return elapsed;
}
