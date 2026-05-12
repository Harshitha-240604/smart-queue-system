const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let currentToken = 0;
let queue = [];

app.get('/', (req, res) => {
    res.send('Queue Server Running');
});

app.post('/generate-token', (req, res) => {

    const token = queue.length + currentToken + 1;

    queue.push(token);

    res.json({
        token,
        waitingTime: queue.length * 5
    });
});

app.get('/current-token', (req, res) => {

    res.json({
        currentToken,
        pending: queue.length
    });
});

app.post('/next-token', (req, res) => {

    if (queue.length > 0) {

        currentToken = queue.shift();

    }

    res.json({
        currentToken
    });
});

app.post('/reset', (req, res) => {

    currentToken = 0;
    queue = [];

    res.json({
        message: 'Queue Reset'
    });
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});