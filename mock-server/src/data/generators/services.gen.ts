import {faker} from "@faker-js/faker";
import type {Service} from "../../types/service.types";
import type {ServiceStatus} from "../../types/common.types";
import servicesData from "../services-data.json";

const STATUSES: ServiceStatus[] = ["healthy", "degraded", "down"];
const SERVICE_NAMES = servicesData.map((s) => s.name);

export function generateServices(count = 20): Service[]
{
  return Array.from({length: count}, (_, i) =>
  {
    const status = faker.helpers.arrayElement(STATUSES);
    return {
      id: faker.string.uuid(),
      name: SERVICE_NAMES[i % SERVICE_NAMES.length],
      status,
      uptimePercent: status === "down" ? faker.number.float({min: 0, max: 60, fractionDigits: 2})
        : status === "degraded" ? faker.number.float({min: 60, max: 99, fractionDigits: 2})
          : faker.number.float({min: 99, max: 100, fractionDigits: 2}),
      openIncidentCount: status === "healthy" ? 0 : faker.number.int({min: 1, max: 5}),
      region: faker.helpers.arrayElement(["us-east-1", "us-west-2", "eu-west-1", "ap-southeast-1"]),
      owner: faker.person.fullName(),
      lastCheckedAt: faker.date.recent({days: 1}).toISOString()
    };
  });
}