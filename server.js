const express = require("express");
const multer = require("multer");
const path = require("path");
const { exec } = require("child_process");

const app = express();
const port = 3000;

// Set up file storage
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", { transcript: null });
});

app.post("/upload", upload.single("audio_file"), (req, res) => {
  const filePath = req.file.path;

  // Call the Python script using Whisper
exec(`python transcribe.py "${filePath}"`, (err, stdout, stderr) => {

    if (err) {
      console.error("Error:", err);
      return res.send("Error in transcription");
    }

    res.render("index", { transcript: stdout });
  });
});

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
