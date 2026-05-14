const xlsx = require('xlsx');
const fs = require('fs');

const wb = xlsx.readFile('C:/Users/supritha/OneDrive/Desktop/STUDY MATERIALS/SEM4/DMS/Website/Instagram_Analytics.xlsx', { cellDates: true });
const ws = wb.Sheets[wb.SheetNames[0]];
const data = xlsx.utils.sheet_to_json(ws).slice(0, 5);

fs.writeFileSync('C:/Users/supritha/OneDrive/Desktop/STUDY MATERIALS/SEM4/DMS/Website/sample_data.json', JSON.stringify(data, null, 2));
