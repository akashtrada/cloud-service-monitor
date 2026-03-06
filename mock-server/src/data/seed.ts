import * as fs from "fs";
import * as path from "path";
import {generateServices} from "./generators/services.gen";
import {generateIncidents} from "./generators/incidents.gen";

const services = generateServices(20);
const incidents = generateIncidents(services, 40);

const db = {services, incidents};

const outPath = path.join(__dirname, "db.json");
fs.writeFileSync(outPath, JSON.stringify(db, null, 2));
console.log(`Seeded: ${services.length} services, ${incidents.length} incidents → ${outPath}`);