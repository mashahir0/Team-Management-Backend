import express from "express";
import cors from "cors";
import auth from "./routes/auth.route.js";
import users from "./routes/user.routes.js";
import roles from "./routes/roles.route.js";
import teams from "./routes/team.route.js";
import audits from "./routes/logs.route.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", auth);
app.use("/users", users);
app.use("/roles", roles);
app.use("/teams", teams);
app.use("/audit-logs", audits);

app.use((err, req, res, next) => {
    console.error("Unexpected Error:", err.stack);
    res.status(500).json({
        message: "Internal Server Error",
        error: process.env.NODE_ENV === "development" ? err.message : undefined
    });
});

export default app;
