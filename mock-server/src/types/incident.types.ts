import type {IncidentSeverity, IncidentStatus} from "./common.types";

export interface Incident
{
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  serviceId: string;
  serviceName: string;
  assignedTo: string | null;
  description: string;
  notes: string | null;
  createdAt: string;  // ISO 8601
  updatedAt: string;  // ISO 8601
  resolvedAt: string | null;
}