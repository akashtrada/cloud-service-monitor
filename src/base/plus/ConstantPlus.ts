// ============================================================
// ConstantPlus — Application-wide constants
// ============================================================

//region routes

export const ROUTE_HOME = "/";

//endregion

//region api

export const AUTO_REFRESH_INTERVAL_MIN = 1;

//endregion

//region strings

export const STR_HEADER_TITLE = "Cloud Service Monitor";
export const STR_SERVICES_HEALTH_OVERVIEW = "Service health overview";

//endregion

//region tabs

export type TypeHomeTab = "services" | "incidents";

export const HOME_TABS: TypeHomeTab[] = ["services", "incidents"];

export const HOME_TAB_LABELS: Record<TypeHomeTab, string> = {
  services: "Services",
  incidents: "Incidents"
};

export const DEFAULT_HOME_TAB: TypeHomeTab = "services";

//endregion

//region pagination

export const INCIDENTS_PAGE_SIZE = 10;

//endregion