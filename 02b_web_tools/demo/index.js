const express = require('express');
const app = express();
const port = 9000;

app.use(express.static('www'));
app.use(express.urlencoded({extended: false}));

app.post('/login', (req, res) => {
    // Intentional insecure logic: If the override header is detected, the app will bypass authentication
    if (req.headers['x-http-method-override']) {
        console.log("HTTP Method Override detected. Bypassing authentication.");
        return res.sendFile(__dirname + '/www/admin/secrets.txt')
    }

    // If not detected, just login normally
    const username = request.body.username;
    const password = request.body.password;

    if (username === 'admin' && password === '12345') {
        response.sendFile(__dirname + '/www/admin/secrets.txt');
    } else {
        response.status(401).send('Login incorrect');
    }
});

app.listen(port, () => {
    console.log(`Listening on port ${port}.`)
});