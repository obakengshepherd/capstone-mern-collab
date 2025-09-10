const express = require('express');
const app = express();

app.use(express.json());

app.get('/notes', (req, res) => {
  res.json([]);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
