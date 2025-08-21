const express = require("express");
const app = express();
const urlRoutes = require("./routes");

const PORT = process.env.PORT || 3001;

app.use(express.json());
app.get("/", (req, res) => res.json({ status: "HELLO" }));
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api", urlRoutes);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
