const xlsx = require('xlsx');
const path = require('path');
const db = require('./database');

// Wait a tiny bit for DB table to be created
setTimeout(() => {
    const filePath = path.join(__dirname, '../Instagram_Analytics.xlsx');
    console.log(`Reading Excel file from ${filePath}...`);
    
    const wb = xlsx.readFile(filePath);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(ws);
    
    console.log(`Found ${data.length} records. Beginning seed process...`);

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    let inserted = 0;

    // Use transaction to vastly speed up inserting 10k rows
    db.serialize(() => {
        db.run('BEGIN TRANSACTION;');
        
        const stmt = db.prepare(`
            INSERT INTO posts (PostType, Likes, Comments, Shares, Saves, Reach, EngagementRate, ViralityScore, ViralStatus, UploadDate, UploadTime, DayOfWeek)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        // Insert first 2000 rows to keep it very fast but statistically significant
        const limit = Math.min(data.length, 2000); 

        for (let i = 0; i < limit; i++) {
            const row = data[i];
            
            // Extract core fields
            const postType = row.media_type || 'Reel';
            const likes = Number(row.likes) || 0;
            const comments = Number(row.comments) || 0;
            const shares = Number(row.shares) || 0;
            const saves = Number(row.saves) || 0;
            const reach = Number(row.reach) || 1; // prevent div by zero

            // Recalculate metrics according to our algorithm
            const curEngagementRate = ((likes + comments + shares + saves) / reach) * 100;
            const curViralityScore = (0.3 * likes) + (0.2 * comments) + (0.3 * shares) + (0.2 * saves);
            const curViralStatus = (curViralityScore >= 500 || curEngagementRate >= 10) ? 'Viral' : 'Not Viral';

            // Randomize Date and Time over the last 90 days for variety
            const randomDaysAgo = Math.floor(Math.random() * 90);
            const randomHour = Math.floor(Math.random() * 24);
            
            const dateObj = new Date();
            dateObj.setDate(dateObj.getDate() - randomDaysAgo);
            dateObj.setHours(randomHour, 0, 0, 0);

            const uploadDate = dateObj.toISOString().split('T')[0]; // YYYY-MM-DD
            const uploadTime = dateObj.getHours(); // 0-23
            const dayOfWeek = daysOfWeek[dateObj.getDay()];

            stmt.run([postType, likes, comments, shares, saves, reach, curEngagementRate, curViralityScore, curViralStatus, uploadDate, uploadTime, dayOfWeek], (err) => {
                if(err) console.error(err);
            });
            inserted++;
        }

        stmt.finalize();
        db.run('COMMIT;', () => {
             console.log(`Successfully seeded ${inserted} records into SQLite!`);
             process.exit(0);
        });
    });
}, 1000);
