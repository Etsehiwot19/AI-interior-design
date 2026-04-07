import express from "express";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API is running" });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
