import { Router } from "express";
import { getHealth } from "../controllers/healthController.js";

export const routes = Router();

routes.get("/", getHealth);
routes.get("/health", getHealth);
