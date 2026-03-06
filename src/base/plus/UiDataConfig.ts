// ============================================================
// UiDataConfig — UI render configuration objects
// ============================================================

import {RawIndicatorProps} from "../../nucleus/raw/RawIndicator";
import {TypeIncidentSeverity, TypeIncidentStatus} from "../types/TypesIncidents";
import {TypeServiceStatus} from "../types/TypesService";
import theme from "./ThemePlus";

//region services

export const SERVICE_STATUS_INDICATORS: RawIndicatorProps[] = [
  {
    dotColor: theme.common.indicatorHealthy,
    label: "Healthy",
    labelColor: theme.common.indicatorHealthy,
    tooltip: "All services are running normally"
  },
  {
    dotColor: theme.common.indicatorDegraded,
    label: "Degraded",
    labelColor: theme.common.indicatorDegraded,
    tooltip: "Some services experiencing issues"
  },
  {
    dotColor: theme.common.indicatorDown,
    label: "Down",
    labelColor: theme.common.indicatorDown,
    tooltip: "Service is currently down"
  }
];

export const SERVICE_STATUS_CONFIG: Record<TypeServiceStatus, {
  dotColor: string;
  label: string;
  labelColor: string;
  tooltip: string;
}> = {
  healthy: {
    dotColor: theme.common.indicatorHealthy,
    label: "Healthy",
    labelColor: theme.common.indicatorHealthy,
    tooltip: "Service is running normally"
  },
  degraded: {
    dotColor: theme.common.indicatorDegraded,
    label: "Degraded",
    labelColor: theme.common.indicatorDegraded,
    tooltip: "Service is experiencing issues"
  },
  downgrade: {
    dotColor: theme.common.indicatorDown,
    label: "Down",
    labelColor: theme.common.indicatorDown,
    tooltip: "Service is currently down"
  }
};

//endregion

//region incidents

export const INCIDENT_SEVERITY_CONFIG: Record<TypeIncidentSeverity, {
  dotColor: string;
  label: string;
  labelColor: string;
}> = {
  critical: {
    dotColor: theme.common.indicatorDown,
    label: "Critical",
    labelColor: theme.common.indicatorDown
  },
  high: {
    dotColor: theme.common.indicatorDown,
    label: "High",
    labelColor: theme.common.indicatorDown
  },
  medium: {
    dotColor: theme.common.indicatorDegraded,
    label: "Medium",
    labelColor: theme.common.indicatorDegraded
  },
  low: {
    dotColor: theme.common.indicatorHealthy,
    label: "Low",
    labelColor: theme.common.indicatorHealthy
  }
};

export const INCIDENT_STATUS_CONFIG: Record<TypeIncidentStatus, {
  dotColor: string;
  label: string;
  labelColor: string;
}> = {
  open: {
    dotColor: theme.common.indicatorDown,
    label: "Open",
    labelColor: theme.common.indicatorDown
  },
  acknowledged: {
    dotColor: theme.palette.primary.main,
    label: "Acknowledged",
    labelColor: theme.palette.primary.main
  },
  resolved: {
    dotColor: theme.common.indicatorHealthy,
    label: "Resolved",
    labelColor: theme.common.indicatorHealthy
  }
};

//endregion
