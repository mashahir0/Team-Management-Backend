import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { checkPermission } from "../middleware/permission.middleware.js";
import { getAuditLogs } from "../controllers/logs.controller.js";

const router = express.Router();
router.get("/", authMiddleware, checkPermission("AUDIT_LOG_VIEW"), getAuditLogs);
export default router;
