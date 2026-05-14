const express = require('express');
const cors = require('cors');
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const EXCEL_PATH = path.join(__dirname, '..', 'Instagram_Analytics.xlsx');

// Helper to interact with Excel
function getExcelData() {
    if (!fs.existsSync(EXCEL_PATH)) {
        // Create file with headers if it doesn't exist
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet([]);
        xlsx.utils.book_append_sheet(wb, ws, "Analytics");
        xlsx.writeFile(wb, EXCEL_PATH);
        return [];
    }
    const wb = xlsx.readFile(EXCEL_PATH, { cellDates: true });
    const sheetName = wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    return xlsx.utils.sheet_to_json(ws);
}

function saveExcelData(data) {
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Analytics");
    xlsx.writeFile(wb, EXCEL_PATH);
}

// Helpers for calculations
function calculateMetrics(likes, comments, shares, saves, reach, allPosts) {
    const engagementRate = ((likes + comments + shares + saves) / reach) * 100;
    const viralityScore = (0.3 * likes) + (0.2 * comments) + (0.3 * shares) + (0.2 * saves);
    
    // Compute Viral_Status using average threshold from existing data, default to 500 if no data
    let avgVirality = 500;
    if (allPosts && allPosts.length > 0) {
        const sum = allPosts.reduce((acc, p) => acc + (p.Virality_Score || 0), 0);
        avgVirality = sum / allPosts.length;
    }
    
    const viralStatus = (viralityScore >= avgVirality || engagementRate >= 10) ? 'Viral' : 'Not Viral';
    
    return {
        engagementRate: Number(engagementRate.toFixed(2)),
        viralityScore: Number(viralityScore.toFixed(2)),
        viralStatus
    };
}

// Map Backend Excel model to Frontend React model
function mapToFrontend(row) {
    // If the excel sheet has 'Post_Type', we map it to 'PostType' for the frontend.
    // Also handling fallbacks in case the excel has camelCase already or unexpected keys.
    const dateVal = row.Upload_Date || row.UploadDate || new Date();
    const dateObj = new Date(dateVal);
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    let uploadDateStr = row.UploadDate || row.Upload_Date;
    if (dateObj && !isNaN(dateObj.getTime())) {
        uploadDateStr = dateObj.toISOString().split('T')[0];
    }

    let parsedHour = 0;
    if (row.UploadTime !== undefined && row.UploadTime !== null && row.UploadTime !== "") {
        if (typeof row.UploadTime === 'number') {
            if (row.UploadTime < 1 && row.UploadTime > 0) {
                parsedHour = Math.floor(row.UploadTime * 24);
            } else if (row.UploadTime > 24) {
                // Serial date number. Extract time part
                const timeFraction = row.UploadTime - Math.floor(row.UploadTime);
                parsedHour = Math.floor(timeFraction * 24);
            } else {
                parsedHour = Math.floor(row.UploadTime);
            }
        } else if (typeof row.UploadTime === 'string') {
            const timeStr = String(row.UploadTime);
            if (timeStr.includes(':')) {
                parsedHour = parseInt(timeStr.split(':')[0], 10);
            } else {
                parsedHour = parseInt(timeStr, 10);
            }
        }
    } else if (dateObj && !isNaN(dateObj.getTime())) {
        parsedHour = dateObj.getHours();
    }
    
    if (isNaN(parsedHour) || parsedHour < 0 || parsedHour >= 24) {
        parsedHour = 0;
    }

    return {
        id: row.Post_ID || row.id || row.PostID,
        PostType: row.Post_Type || row.PostType || "Unknown",
        Likes: parseInt(row.Likes || 0, 10) || 0,
        Comments: parseInt(row.Comments || 0, 10) || 0,
        Shares: parseInt(row.Shares || 0, 10) || 0,
        Saves: parseInt(row.Saves || 0, 10) || 0,
        Reach: parseInt(row.Reach || 1, 10) || 1,
        EngagementRate: parseFloat(row.Engagement_Rate || row.EngagementRate || 0) || 0,
        ViralityScore: parseFloat(row.Virality_Score || row.ViralityScore || 0) || 0,
        ViralStatus: row.Viral_Status || row.ViralStatus || "Not Viral",
        UploadDate: uploadDateStr,
        UploadTime: parsedHour,
        DayOfWeek: row.DayOfWeek || (dateObj && !isNaN(dateObj.getTime()) ? daysOfWeek[dateObj.getDay()] : 'Monday')
    };
}


// Get all posts
app.get('/api/posts', (req, res) => {
    try {
        const data = getExcelData();
        // Since we want newest posts first usually:
        // Attempt to sort by Date (descending) if Upload_Date exists
        data.sort((a, b) => new Date(b.Upload_Date || b.UploadDate || 0) - new Date(a.Upload_Date || a.UploadDate || 0));
        
        const frontendData = data.map(mapToFrontend);
        res.json(frontendData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create a new post
app.post('/api/posts', (req, res) => {
    try {
        let { likes, comments, shares, saves, reach, postType, uploadDate, uploadTime } = req.body;
        
        const data = getExcelData();
        
        // Calculate metrics based on existing data
        const { engagementRate, viralityScore, viralStatus } = calculateMetrics(likes, comments, shares, saves, reach, data);
        
        // Auto-generate date/time if not provided
        const dateObj = uploadDate ? new Date(uploadDate) : new Date();
        if (!uploadDate) uploadDate = dateObj.toISOString().split('T')[0];
        if (uploadTime === undefined || uploadTime === '') uploadTime = dateObj.getHours();

        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const dayOfWeek = daysOfWeek[dateObj.getDay()];

        const newPostId = "IG" + String(data.length + 1).padStart(7, '0');

        const newRow = {
            Post_ID: newPostId,
            Upload_Date: uploadDate,
            Post_Type: postType,
            Likes: likes,
            Comments: comments,
            Shares: shares,
            Saves: saves,
            Reach: reach,
            Engagement_Rate: engagementRate,
            Virality_Score: viralityScore,
            Viral_Status: viralStatus,
            // Keep Extra fields in Excel so it's fully backwards compatible for UI filters:
            UploadTime: uploadTime,
            DayOfWeek: dayOfWeek
        };
        
        data.push(newRow);
        saveExcelData(data);
        
        res.json(mapToFrontend(newRow));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete all posts (for reset/testing)
app.delete('/api/posts', (req, res) => {
    try {
        saveExcelData([]);
        res.json({ message: "All posts deleted from Excel" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
