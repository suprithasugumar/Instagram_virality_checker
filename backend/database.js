const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        db.serialize(() => {
            // Recreate with Date tracking
            db.run(`CREATE TABLE IF NOT EXISTS posts (
                Post_ID INTEGER PRIMARY KEY AUTOINCREMENT,
                PostType TEXT,
                Likes INTEGER,
                Comments INTEGER,
                Shares INTEGER,
                Saves INTEGER,
                Reach INTEGER,
                EngagementRate REAL,
                ViralityScore REAL,
                ViralStatus TEXT,
                UploadDate TEXT,
                UploadTime INTEGER,
                DayOfWeek TEXT,
                Timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )`, (err) => {
                if (err) {
                    console.error("Error creating table", err);
                } else {
                    console.log("Table 'posts' ready with Time parameters.");
                }
            });
        });
    }
});

module.exports = db;
