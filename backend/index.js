const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/greet', (req, res) => {
  res.json({ message: 'FYAFULLA' });
});

app.put('/api/update', (req, res) => {
  const { data } = req.body;
  res.json({ message: 'message changed' });
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});