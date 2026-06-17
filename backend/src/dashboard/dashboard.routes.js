
// This file will contain the routes related to the dashboard functionalities, such as fetching reports, analytics, etc.
import { Router } from "express";
import { AdminUserGuard } from "../middleware/guard.middleware.js";
import { getReport } from "./dashboard.controller.js";

// Create a new router instance for dashboard routes.
const DashboardRouter = Router();

// Route to get the dashboard report, protected by AdminUserGuard middleware to ensure only admin users can access it.
DashboardRouter.get("/report", AdminUserGuard, getReport);

export default DashboardRouter;
