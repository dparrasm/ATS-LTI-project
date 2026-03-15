import { Request, Response } from "express";

export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    status: "ok",
    service: "ats-lti-backend",
    timestamp: new Date().toISOString(),
  });
}
