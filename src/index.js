const express = require("express");
const cors = require("cors");

const ownerRoutes = require("./routes/owner");

const app = express();

app.use(cors());
app.use(express.json());

// endpoint utama
app.use("/api/owner", ownerRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🔥 Backend running on http://localhost:${PORT}`);
});
