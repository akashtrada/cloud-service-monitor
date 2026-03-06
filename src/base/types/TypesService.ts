export type TypeServiceStatus = "healthy" | "degraded" | "downgrade";

export type TypeServiceCardItem = {
  name: string;
  status: TypeServiceStatus;
  uptime: number;
  incidents: number;
  lastCheckSeconds: number;
};

