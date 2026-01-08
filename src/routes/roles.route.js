import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { checkPermission } from "../middleware/permission.middleware.js";
import {
  createRole,
  addPermissionToRole,
  removePermissionFromRole,
  getAllRoles,
  getAllPermissions
} from "../controllers/role.controller.js";

const router = express.Router();

router.get("/", authMiddleware, checkPermission("ROLE_VIEW"), getAllRoles);
router.get("/permissions", authMiddleware, checkPermission("ROLE_VIEW"), getAllPermissions);
router.post("/", authMiddleware, checkPermission("ROLE_CREATE"), createRole);
router.post("/:id/permissions", authMiddleware, checkPermission("ROLE_PERMISSION_ASSIGN"), addPermissionToRole);
router.delete("/:id/permissions/:permissionKey", authMiddleware, checkPermission("ROLE_PERMISSION_ASSIGN"), removePermissionFromRole);

export default router;
