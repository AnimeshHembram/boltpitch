const http = require('http');
const fs = require('fs');
const path = require('path');
const https = require('https');

const API_KEY = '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';

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }

  if (req.method === 'POST' && req.url === '/api/claude') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const options = {
        hostname: 'api.anthropic.com',
        path: '/v1/messages',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
          'anthropic-version': '2023-06-01'
        }
      };
      const apiReq = https.request(options, apiRes => {
        let data = '';
        apiRes.on('data', chunk => data += chunk);
        apiRes.on('end', () => {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(data);
        });
      });
      apiReq.on('error', e => {
        res.writeHead(500);
        res.end(JSON.stringify({ error: { message: e.message } }));
      });
      apiReq.write(body);
      apiReq.end();
    });
    return;
  }

  // Serve static files
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './landing_new.html';
  if (!filePath.endsWith('.html') && !filePath.endsWith('.js') && !filePath.endsWith('.css')) {
    filePath = './landing_new.html';
  }
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      fs.readFile('./landing_new.html', (err2, content2) => {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content2);
      });
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content);
    }
  });
});

server.listen(3000, () => console.log('PitchIQ running at http://localhost:3000'));
