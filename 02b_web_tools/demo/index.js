const express = require('express');
const app = express();
const port = 9000;

app.use(express.static('www'));
app.use(express.urlencoded({extended: false}));

app.post('/login', (request, response) => {
    const username = request.body.username;
    const password = request.body.password;

    if (username === 'admin' && password === '12345') {
        response.sendFile(__dirname + '/www/hidden_dashboard.html');
    } else {
        response.status(401).send('Login incorrect');
    }
});

app.get('/dashboard', (request, response) => {
    response.sendFile(__dirname + '/www/hidden_dashboard.html');
});
app.get('/api/admin/secret-settings.json', (request, response) => {
    response.sendFile(__dirname + '/www/admin-secrecy.html');
});
app.get('/logout', (request, response) => {
    response.sendFile(__dirname + '/www/logout.html');
});
app.get('/login', (request, response) => {
    response.sendFile(__dirname + '/www/login.html');
});

app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}.`)
});