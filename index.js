import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.js";

const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
}));
app.use("/chat", chatRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
