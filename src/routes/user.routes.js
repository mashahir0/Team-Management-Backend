import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { checkPermission } from "../middleware/permission.middleware.js";
import {
  createUser,
  getMe,
  assignRole,
  assignTeam,
  getAllUsers,
  deleteUser
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", authMiddleware, checkPermission("USER_VIEW"), getAllUsers);
router.get("/me", authMiddleware, getMe);
router.post("/", authMiddleware, checkPermission("USER_CREATE"), createUser);
router.post("/:id/role", authMiddleware, checkPermission("ROLE_PERMISSION_ASSIGN"), assignRole);
router.post("/:id/team", authMiddleware, checkPermission("TEAM_EDIT"), assignTeam);
router.delete("/:id", authMiddleware, checkPermission("USER_DELETE"), deleteUser);

export default router;
