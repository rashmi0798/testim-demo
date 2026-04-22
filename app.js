const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Testim Demo</h1>
    <button id="btn" onclick="document.body.style.background='lightgreen'">
      Click Me
    </button>
  `);
});

app.listen(3001, () => {
  console.log('Running on http://localhost:3001');
});
