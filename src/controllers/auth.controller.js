import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/Role.js";
import AuditLog from "../models/AuditLog.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const userRole = await Role.findOne({ name: "watchman" });
  const rolesArr = userRole ? [{ roleId: userRole._id, validFrom: new Date() }] : [];

  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    roles: rolesArr
  });

  await AuditLog.create({
    actorUserId: user._id,
    action: "USER_REGISTER",
    target: user._id.toString(),
    targetName: user.name,
    targetType: "User"
  });

  res.status(201).json({ message: "User registered successfully" });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  if (!(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ message: "Invalid credentials" });

  res.json({
    token: jwt.sign({ id: user._id }, process.env.JWT_SECRET)
  });
});
