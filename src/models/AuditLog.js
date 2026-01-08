import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  actorUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  action: String,
  target: String,
  targetName: String,
  targetType: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("AuditLog", auditSchema);