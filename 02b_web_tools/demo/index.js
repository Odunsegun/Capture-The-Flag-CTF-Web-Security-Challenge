const express = require('express');
const app = express();
const port = 9000;
const cookieParser = require('cookie-parser');

app.use(express.static('www'));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

const DEBUG_TOKEN = 'secret_debug_token787822'

// Islam - This route is hidden and not mentioned anywhere else, attacker must discover it through fuzzing
app.get('/debug', (req, res) => {
    // Islam - Intentional vulnerablity: Debug token is hardcoded and exposed in the source code, but it should be securely stored in an environment variable and not sent in the response.
    res.send(`Debug Token: ${DEBUG_TOKEN}`)
})

app.post('/login', (req, res) => {
    // Islam - Intentional insecure logic: If the override header is detected, the app will bypass authentication
    if (req.query.debugToken && req.query.debugToken === DEBUG_TOKEN && req.headers['x-http-method-override']) {
        res.cookie('admin', 'true', { httpOnly: true }); //setting a cookie to simulate admin authentication
        console.log("HTTP Method Override detected. Bypassing authentication.");
        return res.sendFile(__dirname + '/www/admin/secrets.html')
    }

    // Islam - If not detected, just login normally
    const username = req.body.username;
    const password = req.body.password;

    if (username === 'admin' && password === '12345') {
        res.sendFile(__dirname + '/www/hidden_dashboard.html');
    } else {
        response.status(401).send('Login incorrect');
    }
});
app.post('/redeem-vault', (req, res) => {
    const token = req.body.token;
    const header = req.headers['x-auth'];
    if (token === 'ava-vip-777' && header === 'internal-verified') {
        res.send("Final Flag: CTF{vault_access_granted}");
    } else {
        res.status(403).send("Invalid access");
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

// Islam - superadmin endpoint, the final flag is hidden here
app.get('/superadmin', (req, res) => {
    if (req.cookies && req.cookies.admin === 'true') {
        return res.send('Superadmin Flag FLAG{superadmin_flag}')
    }
    return res.status(403).send('Forbidden access, only admin can access this page')
})

app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}.`)
});
