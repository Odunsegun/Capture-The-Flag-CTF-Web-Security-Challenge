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
app.use(express.json());  // Add this line
app.use(cookieParser());


const DEBUG_TOKEN = 'secret_debug_token787822'

// Islam Nuryyev - superadmin_bypass_hard - This route is hidden and not mentioned anywhere else, attacker must discover it through fuzzing
app.get('/debug', (req, res) => {
    // Islam - Intentional vulnerablity: Debug token is hardcoded and exposed in the source code, but it should be securely stored in an environment variable and not sent in the response.
    res.send(`Debug Token: ${DEBUG_TOKEN}`)
})

app.post('/login', (req, res) => {
    // Islam Nuryyev - superadmin_bypass_hard -  Intentional insecure logic: If the override header is detected, the app will bypass authentication
    if (req.query.debugToken && req.query.debugToken === DEBUG_TOKEN && req.headers['x-http-method-override']) {
        res.cookie('admin', 'true', { httpOnly: true }); // setting a cookie to simulate admin authentication
        console.log("HTTP Method Override detected. Bypassing authentication.");
        return res.sendFile(__dirname + '/www/hidden_dashboard.html');
    }

    // Islam Nuryyev - superadmin_bypass_hard - If not detected, just login normally
    const username = req.body.username;
    const password = req.body.password;

    if (username === 'admin' && password === '12345') {
        res.sendFile(__dirname + '/www/hidden_dashboard.html');
    } else {
        res.status(401).send('Login incorrect');
    }
});

// UPDATED: Enhanced redeem-vault endpoint with HTML response
app.post('/redeem-vault', (req, res) => {
    const token = req.body.token;
    const header = req.headers['x-auth'];
    if (token === 'ava-vip-777' && header === 'internal-verified') {
        // Set proper content type for HTML response
        res.setHeader('Content-Type', 'text/html');
        
        // Return HTML page with the flag and clues to continue
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Vault Access - Credit Card Finder</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 40px auto;
                        padding: 20px;
                        background-color: #f5f5f5;
                    }
                    .success-box {
                        background-color: #dff0d8;
                        border: 1px solid #d6e9c6;
                        color: #3c763d;
                        padding: 15px;
                        border-radius: 4px;
                        margin-bottom: 20px;
                    }
                    .flag {
                        background-color: #f8f9fa;
                        border: 1px solid #ddd;
                        padding: 10px;
                        font-family: monospace;
                        font-size: 18px;
                        text-align: center;
                        margin: 20px 0;
                    }
                    .next-steps {
                        background-color: #d9edf7;
                        border: 1px solid #bce8f1;
                        color: #31708f;
                        padding: 15px;
                        border-radius: 4px;
                    }
                    h2 {
                        color: #333;
                        border-bottom: 1px solid #eee;
                        padding-bottom: 10px;
                    }
                    code {
                        background-color: #f5f5f5;
                        padding: 3px 6px;
                        border-radius: 3px;
                        font-family: monospace;
                        color: #e74c3c;
                    }
                    .terminal-log {
                        background-color: #333;
                        color: #fff;
                        padding: 15px;
                        border-radius: 4px;
                        font-family: monospace;
                        margin: 15px 0;
                        white-space: pre-wrap;
                    }
                </style>
            </head>
            <body>
                <div class="success-box">
                    <h2>Vault Access Granted</h2>
                    <p>Authentication successful. Welcome, Ava Smith!</p>
                </div>
                
                <div class="flag">
                    CTF{vault_access_granted}
                </div>
                
                <h2>Access Log</h2>
                <div class="terminal-log">
[SYSTEM] Access granted to user: Ava Smith
[SYSTEM] Token validated: ava-vip-777
[SYSTEM] Access time: ${new Date().toISOString()}
[WARNING] Community moderation system reports 1 deleted post with sensitive information
[WARNING] Admin flagged content in deleted_posts.json requires review
[SYSTEM] Run maintenance script to properly purge deleted content
                </div>
                
                <div class="next-steps">
                    <h2>Next Steps</h2>
                    <p>While you've successfully accessed the vault, our security audit has identified additional concerns:</p>
                    <p>1. Review <code>/vault/deleted_posts.json</code> for potential sensitive information</p>
                    <p>2. Check community posts page for improperly displayed content: <a href="/posts.html">Community Posts</a></p>
                    <p>3. Consider enabling debug mode for thorough investigation</p>
                </div>
            </body>
            </html>
        `);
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

// Islam Nuryyev - superadmin_bypass_hard - superadmin endpoint, the final flag is hidden here
app.get('/superadmin', (req, res) => {
    if (req.cookies && req.cookies.admin === 'true') {
        return res.send('Superadmin Flag FLAG{superadmin_flag}')
    }
    return res.status(403).send('Forbidden access, only admin can access this page')
})



// James Yang's challenge 
// --------------------------------------------------------------------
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





/// ======== DELETED POSTS CHALLENGE MODULE ========
// Add these routes to the end of your index.js file

// Route to serve the community posts page
app.get('/posts.html', (req, res) => {
    res.sendFile(__dirname + '/www/posts.html');
});

// Route to fetch regular (non-deleted) posts
app.get('/api/community/posts', (req, res) => {
    try {
        // Read the posts JSON file
        const fs = require('fs');
        const postsData = fs.readFileSync(__dirname + '/www/vault/deleted_posts.json', 'utf8');
        const posts = JSON.parse(postsData);
        
        // Filter out deleted posts
        const visiblePosts = posts.filter(post => !post.deleted);
        
        res.json(visiblePosts);
    } catch (error) {
        console.error('Error loading posts:', error);
        res.status(500).send('Server error loading posts');
    }
});

// Special endpoint that shows all posts including deleted ones
// Only accessible with the debug parameter
app.get('/api/community/all-posts', (req, res) => {
    try {
        if (req.query.debug === 'true') {
            // Return all posts including deleted ones
            const fs = require('fs');
            const postsData = fs.readFileSync(__dirname + '/www/vault/deleted_posts.json', 'utf8');
            const posts = JSON.parse(postsData);
            
            res.json(posts);
        } else {
            // If debug parameter is missing, deny access
            res.status(403).send('Access denied');
        }
    } catch (error) {
        console.error('Error loading posts:', error);
        res.status(500).send('Server error loading posts');
    }
});

// Make the deleted posts JSON file directly accessible
// This allows users to find it if they discover the URL
app.get('/vault/deleted_posts.json', (req, res) => {
    res.sendFile(__dirname + '/www/vault/deleted_posts.json');
});

// ======== END DELETED POSTS CHALLENGE MODULE ========
// ======== CREDIT CARD VERIFICATION CHALLENGE ========
app.post('/verify-card', (req, res) => {
    console.log("Request body:", req.body);
    const cardNumber = req.body.cardNumber;
    if (cardNumber === '4444 3333 2222 1111') {
        res.json({
            status: "success",
            message: "Correct! You've found the test credit card number.",
            flag: "CTF{test_card_found}"
        });
    } else {
        res.json({
            status: "error",
            message: "That's not the correct test card number."
        });
    }
});
// ======== END CREDIT CARD VERIFICATION CHALLENGE ========
app.listen(port, () => {
    console.log(`Listening on port http://localhost:http://localhost:${port}.`)
});

