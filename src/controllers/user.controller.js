import { asyncHandler } from "../utils/asyncHandler.js";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import Role from "../models/Role.js";
import AuditLog from "../models/AuditLog.js";

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  let roles = req.body.roles;
  if (!roles || roles.length === 0) {
    const defaultRole = await Role.findOne({ name: "watchman" });
    if (defaultRole) {
      roles = [{ roleId: defaultRole._id, validFrom: new Date() }];
    }
  }

  const user = await User.create({
    ...req.body,
    roles,
    password: await bcrypt.hash(password, 10)
  });

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "USER_CREATE",
    target: user._id.toString(),
    targetName: user.name,
    targetType: "User"
  });

  const userObj = user.toObject();
  delete userObj.password;

  res.status(201).json(userObj);
});

export const getMe = asyncHandler(async (req, res) => {
  res.json(req.user);
});

export const assignRole = asyncHandler(async (req, res) => {
  const { roleId, validFrom, validTill } = req.body;

  if (!roleId) {
    return res.status(400).json({ message: "Role ID is required" });
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.roles = [{ roleId, validFrom, validTill }];
  await user.save();

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "USER_ASSIGN_ROLE",
    target: user._id.toString(),
    targetName: user.name,
    targetType: "User"
  });

  res.json(user);
});

export const assignTeam = asyncHandler(async (req, res) => {
  const { teamId } = req.body;
  if (!teamId) {
    return res.status(400).json({ message: "Team ID is required" });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { teamId },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "TEAM_ASSIGN_USER",
    target: user._id.toString(),
    targetName: user.name,
    targetType: "User"
  });

  res.json(user);
});

export const getAllUsers = asyncHandler(async (req, res) => {
  let query = {};
  if (req.permissionScope === "team") {
    query = { teamId: req.user.teamId };
  } else if (req.permissionScope === "self") {
    query = { _id: req.user._id };
  }

  const users = await User.find(query).populate("roles.roleId");
  res.json(users);
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "USER_DELETE",
    target: user._id.toString(),
    targetName: user.name,
    targetType: "User"
  });

  res.json({ message: "User deleted successfully" });
});
