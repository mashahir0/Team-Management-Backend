import { asyncHandler } from "../utils/asyncHandler.js";
import AuditLog from "../models/AuditLog.js";

export const getAuditLogs = asyncHandler(async (req, res) => {
  const logs = await AuditLog.find()
    .populate("actorUserId", "name email")
    .sort({ createdAt: -1 });
  res.json(logs);
});
