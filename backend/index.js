const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Note = require('./models/Note');



mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


app.use(express.json());

app.get('/notes', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
