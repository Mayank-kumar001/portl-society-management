import express from "express";
import "dotenv/config";
import cors from "cors";
import { env } from "./env.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./utils/auth.js";
const app = express();
const port = env.port;
app.use(express.json());
app.use(cors({ origin: true }));
app.get("/health", (req, res) => {
    res.status(200).json({ message: "Server is healthy" });
});
// better auth catch all route handler
app.all("/api/auth/{*any}", toNodeHandler(auth));
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map