import Role from "../models/Role.js";
import AuditLog from "../models/AuditLog.js";
import Permission from "../models/Permission.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createRole = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Role name is required" });
  }

  const existingRole = await Role.findOne({ name });
  if (existingRole) {
    return res.status(400).json({ message: "Role already exists" });
  }

  const role = await Role.create({ name });

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "ROLE_CREATE",
    target: role._id.toString(),
    targetName: role.name,
    targetType: "Role"
  });

  res.json(role);
});

export const addPermissionToRole = asyncHandler(async (req, res) => {
  const { permissionKey } = req.body;
  if (!permissionKey) {
    return res.status(400).json({ message: "Permission key is required" });
  }

  const role = await Role.findById(req.params.id);
  if (!role) {
    return res.status(404).json({ message: "Role not found" });
  }

  role.permissions.push({ permissionKey });
  await role.save();

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "ROLE_ASSIGN_PERMISSION",
    target: role._id.toString(),
    targetName: role.name,
    targetType: "Role"
  });

  res.json(role);
});

export const removePermissionFromRole = asyncHandler(async (req, res) => {
  const { id, permissionKey } = req.params;

  const role = await Role.findById(id);
  if (!role) {
    return res.status(404).json({ message: "Role not found" });
  }

  role.permissions = role.permissions.filter(p => p.permissionKey !== permissionKey);
  await role.save();

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "ROLE_REMOVE_PERMISSION",
    target: role._id.toString(),
    targetName: role.name,
    targetType: "Role"
  });

  res.json(role);
});

export const getAllRoles = asyncHandler(async (req, res) => {
  const roles = await Role.find();
  res.json(roles);
});

export const getAllPermissions = asyncHandler(async (req, res) => {
  const permissions = await Permission.find();
  res.json(permissions);
});
