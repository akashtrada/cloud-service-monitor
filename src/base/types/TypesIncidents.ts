// ============================================================
// TypesIncidents — Incident-related types
// ============================================================

export type TypeIncidentSeverity = "critical" | "high" | "medium" | "low";

export type TypeIncidentStatus = "open" | "acknowledged" | "resolved";

export type TypeIncidentFilters = {
  severity?: TypeIncidentSeverity;
  status?: TypeIncidentStatus;
  service?: string;
};

export type TypeIncidentItem = {
  id: string;
  title: string;
  serviceName: string;
  severity: TypeIncidentSeverity;
  status: TypeIncidentStatus;
  assignee: string;
  description: string;
  notes: string;
  createdAt: number; // seconds ago
  updatedAt?: number; // seconds ago
};
