// ########################################
// ########## SETUP

// Express
const express = require('express');
const app = express();

// Middleware
const cors = require('cors');
app.use(cors({ credentials: true, origin: "*" }));
app.use(express.json()); // this is needed for post requests

const PORT = 27232; // backend port

// ########################################
// ########## ROUTE HANDLERS

// test connection
app.get('/', (req, res) => {
  res.send('downloadJSON microservice is running: hello world');
});

// send CSV file using JSON body
app.post('/export-csv', async (req, res) => {
    // 1. Get your data (from DB, another service, etc.)
  const data = req.body; // json payload

  const array = Array.isArray(data) ? data : [data];

  // 2. Convert to CSV
  const header = Object.keys(array[0]).join(",");
  const rows = array.map(row =>
    Object.values(row)
      .map(v => `"${v}"`)
      .join(",")
  );
  const csv = [header, ...rows].join("\n");

  // 3. Set headers so browser treats it as a download
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", 'attachment; filename="export.csv"');

  // 4. Send file content
  res.send(csv);
});

// ########################################
// ########## LISTENER

app.listen(PORT, function () {
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.');
});