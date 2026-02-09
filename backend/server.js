const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());

const FILE_NAME = "examplefile.txt";

// Write/Create file
app.post("/write", (req, res) => {
  const { content } = req.body;

  fs.writeFile(FILE_NAME, content, (err) => {
    if (err) {
      return res.status(500).json({ message: "Error writing file" });
    }
    res.json({ message: "File written successfully" });
  });
});

// Read file
app.get("/read", (req, res) => {
  fs.readFile(FILE_NAME, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }
    res.json({ content: data });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
