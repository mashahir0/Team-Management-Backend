import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: { type: String, select: false },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },

  roles: [
    {
      roleId: { type: mongoose.Schema.Types.ObjectId, ref: "Role" },
      validFrom: Date,
      validTill: Date
    }
  ],

  directPermissions: [
    {
      permissionKey: String,
      scope: String,
      validFrom: Date,
      validTill: Date
    }
  ]
});

export default mongoose.model("User", userSchema);