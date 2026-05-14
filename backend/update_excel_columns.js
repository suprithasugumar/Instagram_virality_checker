const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'Instagram_Analytics.xlsx');
const workbook = xlsx.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

let data = xlsx.utils.sheet_to_json(worksheet, { defval: null });

const REQUIRED_COLUMNS = [
  'Post_ID',
  'Upload_Date',
  'Post_Type',
  'Likes',
  'Comments',
  'Shares',
  'Saves',
  'Reach',
  'Engagement_Rate',
  'Virality_Score',
  'Viral_Status',
  'UploadTime',
  'DayOfWeek'
];

// Helper to normalize the keys case-insensitively
const findKeyIgnoreCase = (obj, targetKey) => {
  const keys = Object.keys(obj);
  return keys.find(k => k.toLowerCase().replace(/_/g, '') === targetKey.toLowerCase().replace(/_/g, ''));
};

const updatedData = data.map(row => {
  const newRow = {};
  
  // Try to find each required column or construct it
  REQUIRED_COLUMNS.forEach(col => {
    let existingKey = findKeyIgnoreCase(row, col);
    if (existingKey) {
      newRow[col] = row[existingKey];
    } else {
      newRow[col] = 0; // Default if not found
    }
  });

  // Calculate Engagement_Rate if not present or 0
  const likes = Number(newRow.Likes) || 0;
  const comments = Number(newRow.Comments) || 0;
  const shares = Number(newRow.Shares) || 0;
  const saves = Number(newRow.Saves) || 0;
  const reach = Number(newRow.Reach) || 1; // avoid division by zero

  if (!findKeyIgnoreCase(row, 'Engagement_Rate')) {
    newRow.Engagement_Rate = ((likes + comments + shares + saves) / reach) * 100;
  }

  if (!findKeyIgnoreCase(row, 'Virality_Score')) {
    newRow.Virality_Score = (0.3 * likes) + (0.2 * comments) + (0.3 * shares) + (0.2 * saves);
  }

  return newRow;
});

// Now calculate Viral_Status based on the average Virality_Score
const totalVirality = updatedData.reduce((acc, r) => acc + (Number(r.Virality_Score) || 0), 0);
const avgVirality = updatedData.length > 0 ? totalVirality / updatedData.length : 0;

updatedData.forEach(row => {
  if (!findKeyIgnoreCase(row, 'Viral_Status') || !row.Viral_Status) {
    row.Viral_Status = (Number(row.Virality_Score) > avgVirality) ? 'Viral' : 'Not Viral';
  }
});

// Convert back to sheet
const newWorksheet = xlsx.utils.json_to_sheet(updatedData, { header: REQUIRED_COLUMNS });
workbook.Sheets[sheetName] = newWorksheet;

xlsx.writeFile(workbook, filePath);
console.log('Successfully updated Excel dataset with ONLY the required columns.');
