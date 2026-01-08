import { asyncHandler } from "../utils/asyncHandler.js";
import Team from "../models/Team.js";
import AuditLog from "../models/AuditLog.js";
import User from "../models/User.js";

export const createTeam = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Team name is required" });
  }

  const existingTeam = await Team.findOne({ name });
  if (existingTeam) {
    return res.status(400).json({ message: "Team already exists" });
  }

  const team = await Team.create({ name });

  await AuditLog.create({
    actorUserId: req.user._id,
    action: "TEAM_CREATE",
    target: team._id.toString(),
    targetName: team.name,
    targetType: "Team"
  });

  res.json(team);
});

export const getAllTeams = asyncHandler(async (req, res) => {
  let query = {};
  if (req.permissionScope === "team" || req.permissionScope === "self") {
    query = { _id: req.user.teamId };
  }

  const teams = await Team.find(query).lean();

  const teamsWithCounts = await Promise.all(teams.map(async (team) => {
    const memberCount = await User.countDocuments({ teamId: team._id });
    return { ...team, memberCount };
  }));

  res.json(teamsWithCounts);
});
