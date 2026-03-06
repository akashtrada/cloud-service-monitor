import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import {TypeIncidentFilters, TypeIncidentItem, TypeIncidentStatus} from "../../base/types/TypesIncidents";
import type {RootState} from "../rootReducer";

export type {TypeIncidentFilters};

interface IncidenceState
{
  allRows: TypeIncidentItem[];  // full dataset fetched from backend once
  loading: boolean;
  currentPage: number;
  filters: TypeIncidentFilters;
}

const initialState: IncidenceState = {
  allRows: [],
  loading: false,
  currentPage: 1,
  filters: {}
};

const incidenceSlice = createSlice({
  name: "incidence",
  initialState,
  reducers: {
    setAllIncidenceRows(state, action: PayloadAction<TypeIncidentItem[]>)
    {
      state.allRows = action.payload;
    },
    setIncidenceLoading(state, action: PayloadAction<boolean>)
    {
      state.loading = action.payload;
    },
    setIncidenceCurrentPage(state, action: PayloadAction<number>)
    {
      state.currentPage = action.payload;
    },
    updateIncidentStatus(state, action: PayloadAction<{id: string; status: TypeIncidentStatus}>)
    {
      const row = state.allRows.find((r) => r.id === action.payload.id);
      if(row) row.status = action.payload.status;
    },
    updateIncidentAssignee(state, action: PayloadAction<{id: string; assignee: string}>)
    {
      const row = state.allRows.find((r) => r.id === action.payload.id);
      if(row) row.assignee = action.payload.assignee;
    },
    updateIncidentNotes(state, action: PayloadAction<{id: string; notes: string}>)
    {
      const row = state.allRows.find((r) => r.id === action.payload.id);
      if(row)
      {
        row.notes = action.payload.notes;
        row.updatedAt = 0; // 0 seconds ago = "just now"
      }
    },
    stampIncidentUpdatedAt(state, action: PayloadAction<string>)
    {
      const row = state.allRows.find((r) => r.id === action.payload);
      if(row) row.updatedAt = 0; // 0 seconds ago = "just now"
    },
    addIncident(state, action: PayloadAction<TypeIncidentItem>)
    {
      state.allRows = [action.payload, ...state.allRows];
      state.currentPage = 1;
    },
    replaceFilters(state, action: PayloadAction<TypeIncidentFilters>)
    {
      state.filters = action.payload;
      state.currentPage = 1;
    },
    clearAllFilters(state)
    {
      state.filters = {};
      state.currentPage = 1;
    }
  }
});

export const {
  setAllIncidenceRows,
  setIncidenceLoading,
  setIncidenceCurrentPage,
  updateIncidentStatus,
  updateIncidentAssignee,
  updateIncidentNotes,
  stampIncidentUpdatedAt,
  addIncident,
  replaceFilters,
  clearAllFilters
} = incidenceSlice.actions;

export const selectAllIncidenceRows = (state: RootState) => state.incidence.allRows;
export const selectIncidenceLoading = (state: RootState) => state.incidence.loading;
export const selectIncidenceCurrentPage = (state: RootState) => state.incidence.currentPage;
export const selectIncidenceFilters = (state: RootState) => state.incidence.filters;

export default incidenceSlice.reducer;