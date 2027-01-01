const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

const BACKEND_URL =
  process.env.BACKEND_URL || "http://127.0.0.1:5000";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", async (req, res) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/status`);

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    const data = await response.json();

    res.json(data);
    
  } catch (error) {
    res.status(502).json({
      status: "error",
      message: "Unable to connect to Flask backend"
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on port ${PORT}`);
  console.log(`Backend URL: ${BACKEND_URL}`);
});