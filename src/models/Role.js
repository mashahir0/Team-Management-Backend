import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({
  name: String,
  permissions: [
    {
      permissionKey: String
    }
  ]
});

export default mongoose.model("Role", roleSchema);