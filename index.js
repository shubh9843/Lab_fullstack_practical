
const http = require('http');
const fs = require('fs');
const os = require('os');

const PORT = 3000;


const server = http.createServer((req, res) => {


    if (req.method === 'GET' && req.url === '/updateUser') {
        const data = `Visitor at ${new Date().toISOString()}\n`;

        fs.appendFile('visitors.log', data, (err) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Error writing file');
            } else {
                res.writeHead(200, {'Content-Type': 'text/plain'});
                res.end('Visitor added successfully');
            }
        });
    }

    
    else if (req.method === 'GET' && req.url === '/saveLog') {
        fs.readFile('visitors.log', 'utf8', (err, data) => {
            if (err) data = '';

            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end(data);
        });
    }

    
    else if (req.method === 'POST' && req.url === '/backup') {
        fs.copyFile('visitors.log', 'backup.log', (err) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Backup failed');
            } else {
                res.writeHead(200, {'Content-Type': 'text/plain'});
                res.end('Backup created successfully');
            }
        });
    }

    
    else if (req.method === 'GET' && req.url === '/clearLog') {
        fs.writeFile('visitors.log', '', (err) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Error clearing log');
            } else {
                res.writeHead(200, {'Content-Type': 'text/plain'});
                res.end('Log cleared successfully');
            }
        });
    }

    
    else if (req.method === 'GET' && req.url === '/serverInfo') {
        const info = {
            hostname: os.hostname(),
            platform: os.platform(),
            architecture: os.arch(),
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime()
        };

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(info, null, 2));
    }

    
    else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Route Not Found');
    }

});


server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});