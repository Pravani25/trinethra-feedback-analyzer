const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.post("/analyze", async (req, res) => {

  const { transcript } = req.body;

  console.log(transcript);

  res.json({
    message: "Analysis completed successfully",
    transcript: transcript,
    score: 8,
    feedback: "Good communication and confidence",
  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});