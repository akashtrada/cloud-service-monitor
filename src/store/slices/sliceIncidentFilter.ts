// ============================================================
// sliceIncidentFilter — Redux slice for incident table filters
// ============================================================

import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {TypeIncidentStatus} from "../../base/types/TypesIncidents";
import {TypeIncidentSeverity} from "../../base/types/TypesIncidents";

export type TypeIncidentFilters = {
  severity?: TypeIncidentSeverity;
  status?: TypeIncidentStatus;
  service?: string;
};

type IncidentFilterState = {
  filters: TypeIncidentFilters;
};

const initialState: IncidentFilterState = {
  filters: {}
};

const sliceIncidentFilter = createSlice({
  name: "incidentFilter",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<TypeIncidentFilters>)
    {
      state.filters = {...state.filters, ...action.payload};
    },
    removeSeverityFilter(state)
    {
      delete state.filters.severity;
    },
    removeStatusFilter(state)
    {
      delete state.filters.status;
    },
    removeServiceFilter(state)
    {
      delete state.filters.service;
    },
    clearAllFilters(state)
    {
      state.filters = {};
    }
  }
});

export const {
  setFilters,
  removeSeverityFilter,
  removeStatusFilter,
  removeServiceFilter,
  clearAllFilters
} = sliceIncidentFilter.actions;

export default sliceIncidentFilter.reducer;
