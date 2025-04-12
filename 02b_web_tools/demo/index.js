const express = require('express');
const app = express();
const port = 9000;

app.use(express.static('www'));
app.use(express.urlencoded({extended: false}));

const DEBUG_TOKEN = 'xoijasofubeurtybw1237935787543'

// This route is hidden and not mentioned anywhere else, attacker must discocover it through fuzzing
app.get('/debug', (req, res) => {
    // Itentional vulnerablity: Debug token is hardcoded and exposed in the source code, but it should be securely stored in an environment variable and not sent in the response.
    res.send(`Debug Token: ${DEBUG_TOKEN}`)
})

app.post('/login', (req, res) => {
    // Intentional insecure logic: If the override header is detected, the app will bypass authentication
    if (req.headers['x-http-method-override']) {
        console.log("HTTP Method Override detected. Bypassing authentication.");
        return res.sendFile(__dirname + '/www/admin/secrets.txt')
    }

    // If not detected, just login normally
    const username = req.body.username;
    const password = req.body.password;

    if (username === 'admin' && password === '12345') {
        res.sendFile(__dirname + '/www/admin/secrets.txt');
    } else {
        res.status(401).send('Login incorrect');
    }
});

app.listen(port, () => {
    console.log(`Listening on port ${port}.`)
});