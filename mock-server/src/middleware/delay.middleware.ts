import type {Request, Response, NextFunction} from "express";
import {config} from "../config";

export function delayMiddleware(req: Request, res: Response, next: NextFunction)
{
  setTimeout(next, config.simulatedLatencyMs);
}