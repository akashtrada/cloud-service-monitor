import {useCallback, useEffect, useMemo} from "react";
import {fetchAllIncidents, loadNewIncidentItems, persistIncidentPatch, persistNewIncidentItem} from "../../../../api/incidents.api";
import {TypeIncidentItem} from "../../../../base/types/TypesIncidents";
import {useAppDispatch, useAppSelector} from "../../../../store/hooks";
import {addIncident, selectAllIncidenceRows, selectIncidenceCurrentPage, selectIncidenceFilters, selectIncidenceLoading, setAllIncidenceRows, setIncidenceCurrentPage, setIncidenceLoading, stampIncidentUpdatedAt, updateIncidentAssignee, updateIncidentNotes, updateIncidentStatus} from "../../../../store/slices/incidenceSlice";
import type {AppDispatch} from "../../../../store/store";

function mapApiIncident(raw: any): TypeIncidentItem
{
  const now = Date.now();
  return {
    id: raw.id,
    title: raw.title,
    serviceName: raw.serviceName ?? "",
    severity: raw.severity,
    status: raw.status,
    assignee: raw.assignedTo ?? "",
    description: raw.description ?? "",
    notes: raw.notes ?? "",
    createdAt: Math.floor((now - new Date(raw.createdAt).getTime()) / 1000),
    updatedAt: raw.updatedAt ? Math.floor((now - new Date(raw.updatedAt).getTime()) / 1000) : undefined
  };
}

async function fetchAllIncidentsFromApi(dispatch: AppDispatch): Promise<void>
{
  dispatch(setIncidenceLoading(true));
  try
  {
    const rawIncidents = await fetchAllIncidents();
    const mappedBase: TypeIncidentItem[] = rawIncidents.map(mapApiIncident);
    const newOnes: TypeIncidentItem[] = loadNewIncidentItems();
    dispatch(setAllIncidenceRows([...newOnes, ...mappedBase]));
    dispatch(setIncidenceCurrentPage(1));
  }
  catch
  {
    // silently fail — table will show empty
  }
  finally
  {
    dispatch(setIncidenceLoading(false));
  }
}

// Fetches all incidents once on mount. No filter dependency — filtering is done client-side.
export function useIncidencesLoader(): void
{
  const dispatch = useAppDispatch();

  useEffect(() =>
  {
    fetchAllIncidentsFromApi(dispatch);
  }, [dispatch]); // mount only
}

// Returns filtered rows based on current redux filters — no re-fetch needed.
export function useFilteredIncidenceRows(): TypeIncidentItem[]
{
  const allRows = useAppSelector(selectAllIncidenceRows);
  const filters = useAppSelector(selectIncidenceFilters);

  return useMemo(() =>
  {
    let result = allRows;
    if(filters.severity) result = result.filter((r) => r.severity === filters.severity);
    if(filters.status) result = result.filter((r) => r.status === filters.status);
    if(filters.service) result = result.filter((r) => r.serviceName === filters.service);
    return result;
  }, [allRows, filters]);
}

export function useIncidenceLoading(): boolean
{
  return useAppSelector(selectIncidenceLoading);
}

export function useIncidenceCurrentPage(): number
{
  return useAppSelector(selectIncidenceCurrentPage);
}

export function useAcknowledgeIncident(): (incident: TypeIncidentItem) => void
{
  const dispatch = useAppDispatch();
  return useCallback((incident: TypeIncidentItem) =>
  {
    dispatch(updateIncidentStatus({id: incident.id, status: "acknowledged"}));
    dispatch(stampIncidentUpdatedAt(incident.id));
    persistIncidentPatch(incident.id, {status: "acknowledged", updatedAt: new Date().toISOString()});
  }, [dispatch]);
}

export function useAssignToMe(): (incident: TypeIncidentItem) => void
{
  const dispatch = useAppDispatch();
  return useCallback((incident: TypeIncidentItem) =>
  {
    const assignee = "Me";
    dispatch(updateIncidentAssignee({id: incident.id, assignee}));
    persistIncidentPatch(incident.id, {assignedTo: assignee, updatedAt: new Date().toISOString()});
  }, [dispatch]);
}

export function useResolveIncident(): (incident: TypeIncidentItem) => void
{
  const dispatch = useAppDispatch();
  return useCallback((incident: TypeIncidentItem) =>
  {
    dispatch(updateIncidentStatus({id: incident.id, status: "resolved"}));
    dispatch(stampIncidentUpdatedAt(incident.id));
    persistIncidentPatch(incident.id, {status: "resolved", updatedAt: new Date().toISOString()});
  }, [dispatch]);
}

export function useUpdateIncidentNotes(): (incident: TypeIncidentItem, notes: string) => void
{
  const dispatch = useAppDispatch();
  return useCallback((incident: TypeIncidentItem, notes: string) =>
  {
    dispatch(updateIncidentNotes({id: incident.id, notes}));
    dispatch(stampIncidentUpdatedAt(incident.id));
    persistIncidentPatch(incident.id, {notes, updatedAt: new Date().toISOString()});
  }, [dispatch]);
}

export function useCreateIncident(): (incident: TypeIncidentItem) => void
{
  const dispatch = useAppDispatch();
  return useCallback((incident: TypeIncidentItem) =>
  {
    dispatch(addIncident(incident));
    persistNewIncidentItem(incident);
  }, [dispatch]);
}