import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { checkPermission } from "../middleware/permission.middleware.js";
import { createTeam, getAllTeams } from "../controllers/team.controller.js";

const router = express.Router();
router.get("/", authMiddleware, checkPermission("TEAM_VIEW"), getAllTeams);
router.post("/", authMiddleware, checkPermission("TEAM_CREATE"), createTeam);
export default router;
