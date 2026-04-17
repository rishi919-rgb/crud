const express = require('express');
const NoteRouter = require('./routes/note.routes');

const app = express();

app.use(express.json());

app.use("/api/notes", NoteRouter);

app.get("/", (req, res) => {
  res.json({ 
    success: true,
    message: "Server is running",
    data: null 
  });
});

module.exports = app;