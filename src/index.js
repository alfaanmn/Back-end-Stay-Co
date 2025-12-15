import express from "express";
import cors from "cors";
import ownerRoutes from "./routes/owner.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/owners", ownerRoutes);

app.listen(3000, () => {
  console.log("🔥 Backend running on http://localhost:3000");
});
