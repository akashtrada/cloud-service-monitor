import {Router} from "express";
import type {Request, Response} from "express";
import servicesData from "../data/services-data.json";
import {sendSuccess, sendError} from "../utils/response";

const router = Router();

// GET /api/services
router.get("/", (_req: Request, res: Response) =>
{
  sendSuccess(res, servicesData);
});

// GET /api/services/:id
router.get("/:id", (req: Request, res: Response) =>
{
  const service = servicesData.find(s => s.id === req.params.id);
  if(!service)
  {
    return sendError(res, 404, "NOT_FOUND", `Service ${req.params.id} not found`);
  }
  return sendSuccess(res, service);
});

export default router;
