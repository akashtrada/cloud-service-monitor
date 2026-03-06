import {TypeIncidentItem} from "../base/types/TypesIncidents";
import {fakeDelay} from "../utils/fakeDelay";

const OVERRIDES_KEY = "csm_incident_overrides";
const NEW_KEY = "csm_incidents_new";

function loadOverrides(): Record<string, Record<string, any>>
{
  try
  {
    return JSON.parse(localStorage.getItem(OVERRIDES_KEY) || "{}");
  }
  catch
  {
    return {};
  }
}

export function loadNewIncidentItems(): TypeIncidentItem[]
{
  try
  {
    return JSON.parse(localStorage.getItem(NEW_KEY) || "[]");
  }
  catch
  {
    return [];
  }
}

export async function fetchAllIncidents(): Promise<any[]>
{
  await fakeDelay(600);
  const res = await fetch("/api/incidents.json");
  if(!res.ok) throw new Error(`HTTP ${res.status}`);
  const base: any[] = await res.json();
  const overrides = loadOverrides();
  return base.map(inc => ({...inc, ...(overrides[inc.id] ?? {})}));
}

export function persistIncidentPatch(id: string, patch: Record<string, any>): void
{
  // If it's a user-created incident, update it directly in the new list
  const newOnes = loadNewIncidentItems();
  const idx = newOnes.findIndex(inc => inc.id === id);
  if(idx !== -1)
  {
    const updated = {...newOnes[idx]};
    if(patch.status !== undefined) updated.status = patch.status;
    if(patch.assignedTo !== undefined) updated.assignee = patch.assignedTo;
    if(patch.notes !== undefined) updated.notes = patch.notes;
    updated.updatedAt = 0;
    newOnes[idx] = updated;
    localStorage.setItem(NEW_KEY, JSON.stringify(newOnes));
    return;
  }

  // Otherwise apply as override on base incidents
  const overrides = loadOverrides();
  overrides[id] = {...(overrides[id] ?? {}), ...patch};
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
}

export function persistNewIncidentItem(incident: TypeIncidentItem): void
{
  const existing = loadNewIncidentItems();
  existing.unshift(incident);
  localStorage.setItem(NEW_KEY, JSON.stringify(existing));
}