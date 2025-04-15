const express = require('express');
const app = express();
const port = 9000;
const cookieParser = require('cookie-parser');

// James Yang's challenge --------------------------------------------------------------------
const path = require('path');
const fs = require('fs');
app.use('/dev/:filename', (req, res, next) => {
    // get access filename
    let requestedFile = path.basename((req.params.filename));

    // check for .txt files
    if (!requestedFile.endsWith('.txt')) {
        return res.status(403).send('Access Denied. Only .txt are allowed.');
    }

    // emulate null byte behaviour that ignores everything after it
    requestedFile = requestedFile.split('%00')[0];

    const filePath = path.join(__dirname, 'www/dev', requestedFile);

    // check if file exists first
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            return res.status(404).send('File not found.');
        }

        // serve the file
        res.sendFile(filePath);
    });
});
// James Yang's challenge --------------------------------------------------------------------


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
        return res.sendFile(__dirname + '/www/hidden_dashboard.html');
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

// James Yang's challenge --------------------------------------------------------------------
const serveIndex = require('serve-index');

// serve static files and directory listing for /dev
app.use('/dev', express.static('www/dev'), serveIndex('www/dev', { icons: true }));


// middleware to add the X-Forwarded-For response header with the request IP for hint
app.use((req, res, next) => {
    if (!req.headers['x-forwarded-for']) {
        const ip = req.ip || req.connection.remoteAddress;
        req.headers['x-forwarded-for'] = ip;
    }
    next();
});


app.get('/devDashboard', (req, res) => {
    // access the 'x-forwarded-for' header from the request
    const userIP = req.headers['x-forwarded-for'];

    // include the 'x-forwarded-for' header in the response to hint to the solver
    res.setHeader('X-Forwarded-For', userIP);

    // if the 'x-forwarded-for' header contains "Ontario.Tech.University", allow access
    if (userIP && userIP.includes("Ontario.Tech.University")) {
        return res.sendFile(__dirname + '/www/betaDashboard.html');
    }

    // otherwise, deny access
    return res.status(403).send('Access Denied. Internal network access only.');
});
// James Yang's challenge --------------------------------------------------------------------





app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}.`)
});
