const sqlite3 = require('sqlite3').verbose();
const xlsx = require('xlsx');
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const filePath = path.join(__dirname, '..', 'Instagram_Analytics.xlsx');

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
        process.exit(1);
    }
});

db.all('SELECT * FROM posts', [], (err, rows) => {
    if (err) {
        console.error('Error querying database', err.message);
        process.exit(1);
    }

    if (!rows || rows.length === 0) {
        console.log("No data found in SQLite.");
        process.exit(0);
    }

    // Map SQLite to the required Excel format completely
    const excelData = rows.map((row, idx) => {
        const likes = Number(row.Likes) || 0;
        const comments = Number(row.Comments) || 0;
        const shares = Number(row.Shares) || 0;
        const saves = Number(row.Saves) || 0;
        const reach = Number(row.Reach) || 1;

        let er = row.EngagementRate;
        if (!er) {
            er = ((likes + comments + shares + saves) / reach) * 100;
        }

        let vs = row.ViralityScore;
        if (!vs) {
            vs = (0.3 * likes) + (0.2 * comments) + (0.3 * shares) + (0.2 * saves);
        }

        return {
            'Post_ID': `IG${String(idx + 1).padStart(7, '0')}`,
            'Upload_Date': row.UploadDate || new Date().toISOString().split('T')[0],
            'Post_Type': row.PostType || 'Photo',
            'Likes': likes,
            'Comments': comments,
            'Shares': shares,
            'Saves': saves,
            'Reach': reach,
            'Engagement_Rate': Number(er).toFixed(2),
            'Virality_Score': Number(vs).toFixed(2),
            'Viral_Status': row.ViralStatus || 'Not Viral',
            'UploadTime': row.UploadTime || 12,
            'DayOfWeek': row.DayOfWeek || 'Monday'
        };
    });

    const REQUIRED_COLUMNS = [
        'Post_ID', 'Upload_Date', 'Post_Type', 'Likes', 'Comments', 
        'Shares', 'Saves', 'Reach', 'Engagement_Rate', 'Virality_Score', 
        'Viral_Status', 'UploadTime', 'DayOfWeek'
    ];

    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet(excelData, { header: REQUIRED_COLUMNS });
    
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Analytics');
    xlsx.writeFile(workbook, filePath);
    
    console.log(`Successfully restored ${excelData.length} rows to Instagram_Analytics.xlsx from the SQLite backup with perfect columns!`);
});
