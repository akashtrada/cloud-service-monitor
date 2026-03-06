// ============================================================
// StringPlus — String utility helpers
// ============================================================

//region strings

export function px(value: number | string): string
{
  return typeof value === "number" ? `${value}px` : value;
}

/**
 * Convert a camelCase or snake_case string to a human-readable label.
 * e.g. "services" → "Services", "incidentList" → "Incident List"
 */
export function toLabel(value: string): string
{
  return value
  .replace(/([a-z])([A-Z])/g, "$1 $2")
  .replace(/[_-]/g, " ")
  .replace(/\b\w/g, c => c.toUpperCase());
}

export function formatInfoLabel(key: string, value: string): string
{
  return `${key}: ${value}`;
}

//endregion

//region time

export function formatLastUpdated(seconds: number): string
{
  if(seconds < 60)
  {
    return `${seconds}s ago`;
  }
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ago`;
}

export function formatUptime(uptime: number): string
{
  return `${uptime}%`;
}

export function formatTimeAgo(seconds: number): string
{
  if(seconds < 60)
  {
    return `${seconds}s ago`;
  }
  if(seconds < 3600)
  {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m ago`;
  }
  const hours = Math.floor(seconds / 3600);
  return `${hours}h ago`;
}

//endregion
