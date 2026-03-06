import {TypeServiceCardItem} from "../base/types/TypesService";
import {fakeDelay} from "../utils/fakeDelay";

export async function fetchServices(): Promise<TypeServiceCardItem[]>
{
  await fakeDelay(600);
  const res = await fetch("/api/services.json");
  if(!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}