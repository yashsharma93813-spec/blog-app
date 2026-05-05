const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send("My Blog App 🚀");
});

app.get('/posts', (req, res) => {
  res.json([
    { id: 1, title: "First Post" }
  ]);
});

app.listen(3000, () => {
  console.log("Server running");
});