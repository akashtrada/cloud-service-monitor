import type {Request, Response, NextFunction} from "express";
import {config} from "../config";
import {sendError} from "../utils/response";

export function randomErrorMiddleware(req: Request, res: Response, next: NextFunction)
{
  if(Math.random() < config.randomErrorRate)
  {
    return sendError(res, 500, "RANDOM_ERROR", "Simulated server error for resilience testing");
  }
  return next();
}