const express = require("express");
const cors = require("cors");
const executePython = require("./runner/executePython");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Python Compiler Backend Running 🚀");
});

app.post("/run-python", async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Code is required" });
  }

  try {
    const output = await executePython(code);
    res.json({ output });
  } catch (err) {
    res.json({ error: err.toString() });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
