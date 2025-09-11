const express = require('express');
const app = express();
const mongoose = require('mongoose');


mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


app.use(express.json());

app.get('/notes', (req, res) => {
  res.json([]);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
