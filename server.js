
const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productRoutes = require('./routes/products');
const app = express();
const PORT = 4000;
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
server.on('request', (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});
app.use('/products', productRoutes);
console.log("=== System Information ===");
console.log("Platform:", os.platform());
console.log("CPU Cores:", os.cpus().length);
console.log("Architecture:", os.arch());
console.log("===========================");
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
