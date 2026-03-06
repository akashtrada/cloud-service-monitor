export interface PaginatedResponse<T>
{
  data: T[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
  errors: ErrorEnvelope[] | null;
}

export interface ErrorEnvelope
{
  code: string;
  message: string;
}

export type ServiceStatus = "healthy" | "degraded" | "down";
export type IncidentSeverity = "critical" | "high" | "medium" | "low";
export type IncidentStatus = "open" | "acknowledged" | "resolved";
export type Role = "admin" | "operator" | "viewer";