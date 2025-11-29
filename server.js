const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    response = { "text": "hello mom" }
    res.json(response);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
