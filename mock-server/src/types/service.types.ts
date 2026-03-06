import type {ServiceStatus} from "./common.types";

export interface Service
{
  id: string;
  name: string;
  status: ServiceStatus;
  uptimePercent: number;
  openIncidentCount: number;
  region: string;
  owner: string;
  lastCheckedAt: string; // ISO 8601
}