const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Proxy API calls to FastAPI backend
const axios = require("axios");

app.post("/predict", async (req, res) => {
  try {
    const response = await axios.post("https://churn-1-ulss.onrender.com/predict", req.body);
    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch prediction" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
