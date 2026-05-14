const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'Instagram_Analytics.xlsx');
const workbook = xlsx.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

const data = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
const headers = data[0] || [];

const required = [
  'Post_ID', 'Upload_Date', 'Post_Type', 'Likes', 'Comments', 
  'Shares', 'Saves', 'Reach', 'Engagement_Rate', 'Virality_Score', 
  'Viral_Status', 'UploadTime', 'DayOfWeek'
];

let allMatch = true;

console.log("=== Checking Columns ===");
headers.forEach(h => {
  if (!required.includes(h)) {
    console.log("Extra Column or Case mismatch:", h);
    allMatch = false;
  }
});

required.forEach(r => {
  if (!headers.includes(r)) {
    console.log("Missing Column or Case mismatch:", r);
    allMatch = false;
  }
});

if (allMatch && headers.length === required.length) {
  console.log("SUCCESS! The dataset has EXACTLY the right columns.");
} else {
  console.log("Columns need update.");
}
