const express = require('express');
const cors = require('cors');          // Import cors middleware
const os = require('os');
const app = express();
const port = 5000;

app.use(cors());                       // Enable CORS for all routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/IPv6', (req, res) => {
  let ip = (req.headers['x-forwarded-for'] || req.connection.remoteAddress || '').split(',')[0].trim();

  if (ip === '::1') ip = '127.0.0.1';
  if (ip.startsWith('::ffff:')) ip = ip.substring(7);

  res.json({ ipv6: ip });             // Send JSON response
});

app.get('/IPv4', (req, res) => {
  const interfaces = os.networkInterfaces();
  const ipv4Addresses = [];

  for (const interfaceName in interfaces) {
    const addresses = interfaces[interfaceName];
    for (const address of addresses) {
      if (address.family === 'IPv4' && !address.internal) {
        ipv4Addresses.push(address.address);
      }
    }
  }

  res.json({ ipv4: ipv4Addresses.join(', ') });  // Send JSON response
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
