import {Router} from "express";
import type {Request, Response} from "express";
import * as fs from "fs";
import * as path from "path";
import {paginate} from "../utils/pagination";
import {sendSuccess, sendError} from "../utils/response";
import type {Incident} from "../types/incident.types";

const router = Router();
const DB_PATH = path.join(__dirname, "../data/db.json");

function loadDb()
{
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function saveDb(db: object)
{
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function applyFilters(incidents: Incident[], req: Request): Incident[]
{
  let result = incidents;
  if(req.query.severity) result = result.filter((i) => i.severity === req.query.severity);
  if(req.query.status) result = result.filter((i) => i.status === req.query.status);
  if(req.query.service) result = result.filter((i) => i.serviceName === req.query.service);
  return result;
}

// GET /api/incidents/count
router.get("/count", (req: Request, res: Response) =>
{
  const db = loadDb();
  const filtered = applyFilters(db.incidents as Incident[], req);
  sendSuccess(res, {total: filtered.length});
});

// GET /api/incidents
router.get("/", (req: Request, res: Response) =>
{
  const db = loadDb();
  const filtered = applyFilters(db.incidents as Incident[], req);
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const {data, meta} = paginate(filtered, {page, pageSize});
  sendSuccess(res, data, meta);
});

// PATCH /api/incidents/:id/notes
router.patch("/:id/notes", (req: Request, res: Response) =>
{
  const db = loadDb();
  const incident: Incident | undefined = db.incidents.find((i: Incident) => i.id === req.params.id);
  if(!incident)
  {
    return sendError(res, 404, "NOT_FOUND", `Incident ${req.params.id} not found`);
  }
  incident.notes = req.body.notes ?? null;
  incident.updatedAt = new Date().toISOString();
  saveDb(db);
  return sendSuccess(res, incident);
});

// PATCH /api/incidents/:id/acknowledge
router.patch("/:id/acknowledge", (req: Request, res: Response) =>
{
  const db = loadDb();
  const incident: Incident | undefined = db.incidents.find((i: Incident) => i.id === req.params.id);
  if(!incident)
  {
    return sendError(res, 404, "NOT_FOUND", `Incident ${req.params.id} not found`);
  }
  incident.status = "acknowledged";
  incident.updatedAt = new Date().toISOString();
  saveDb(db);
  return sendSuccess(res, incident);
});

// PATCH /api/incidents/:id/resolve
router.patch("/:id/resolve", (req: Request, res: Response) =>
{
  const db = loadDb();
  const incident: Incident | undefined = db.incidents.find((i: Incident) => i.id === req.params.id);
  if(!incident)
  {
    return sendError(res, 404, "NOT_FOUND", `Incident ${req.params.id} not found`);
  }
  incident.status = "resolved";
  incident.resolvedAt = new Date().toISOString();
  incident.updatedAt = new Date().toISOString();
  saveDb(db);
  return sendSuccess(res, incident);
});

// PATCH /api/incidents/:id/assign
router.patch("/:id/assign", (req: Request, res: Response) =>
{
  const db = loadDb();
  const incident: Incident | undefined = db.incidents.find((i: Incident) => i.id === req.params.id);
  if(!incident)
  {
    return sendError(res, 404, "NOT_FOUND", `Incident ${req.params.id} not found`);
  }
  incident.assignedTo = req.body.assignedTo ?? "Me";
  incident.updatedAt = new Date().toISOString();
  saveDb(db);
  return sendSuccess(res, incident);
});

// POST /api/incidents
router.post("/", (req: Request, res: Response) =>
{
  const db = loadDb();
  const now = new Date().toISOString();
  const incident: Incident = {
    id: req.body.id,
    title: req.body.title,
    severity: req.body.severity,
    status: "open",
    serviceId: req.body.serviceId ?? "",
    serviceName: req.body.serviceName,
    assignedTo: null,
    description: req.body.description ?? "",
    notes: null,
    createdAt: now,
    updatedAt: now,
    resolvedAt: null
  };
  db.incidents.unshift(incident);
  saveDb(db);
  return sendSuccess(res, incident);
});

export default router;