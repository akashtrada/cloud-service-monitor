import {faker} from "@faker-js/faker";
import type {Incident} from "../../types/incident.types";
import type {IncidentSeverity, IncidentStatus} from "../../types/common.types";
import type {Service} from "../../types/service.types";

const SEVERITIES: IncidentSeverity[] = ["critical", "high", "medium", "low"];
const STATUSES: IncidentStatus[] = ["open", "acknowledged", "resolved"];

export function generateIncidents(services: Service[], count = 40): Incident[]
{
  return Array.from({length: count}, () =>
  {
    const service = faker.helpers.arrayElement(services);
    const status = faker.helpers.arrayElement(STATUSES);
    const createdAt = faker.date.recent({days: 7}).toISOString();

    return {
      id: `INC-${faker.string.alphanumeric({length: 6, casing: "upper"})}`,
      title: faker.hacker.phrase(),
      severity: faker.helpers.arrayElement(SEVERITIES),
      status,
      serviceId: service.id,
      serviceName: service.name,
      assignedTo: status === "open" ? null : faker.person.fullName(),
      description: faker.lorem.paragraph(),
      notes: null,
      createdAt,
      updatedAt: faker.date.between({from: createdAt, to: new Date()}).toISOString(),
      resolvedAt: status === "resolved" ? faker.date.recent({days: 1}).toISOString() : null
    };
  });
}