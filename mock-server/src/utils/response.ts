import type {Response} from "express";

export function sendSuccess<T>(res: Response, data: T, meta?: object)
{
  res.json({data, meta: meta ?? null, errors: null});
}

export function sendError(res: Response, status: number, code: string, message: string)
{
  res.status(status).json({data: null, meta: null, errors: [{code, message}]});
}