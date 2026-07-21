const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'server', 'sales.db');
const db = new sqlite3.Database(dbPath);

db.all('SELECT * FROM sales', [], (err, rows) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(Fetched  rows from SQLite.);
  
  // Write JSON
  fs.writeFileSync(path.join(__dirname, 'src', 'data', 'initialSales.json'), JSON.stringify(rows, null, 2));
  console.log('Saved initialSales.json successfully!');
  db.close();
});
