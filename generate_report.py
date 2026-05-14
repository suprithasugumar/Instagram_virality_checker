from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = Document()
# Configure document
style = doc.styles['Normal']
font = style.font
font.name = 'Arial'
font.size = Pt(11)

# Title
title = doc.add_heading('Project Report: Instagram Virality Analyzer', level=0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_heading('1. Project Overview', level=1)
doc.add_paragraph('This report outlines the design, implementation, and final results of the Instagram Post Virality Analyzer project, developed for the "Data Modelling using Spreadsheet" course. The primary objective is to implement an end-to-end data pipeline where an Excel spreadsheet acts as the centralized data model, while a dynamic web interface acts as the live analytics dashboard.')

doc.add_heading('2. Technology Stack & Architecture', level=1)
p2 = doc.add_paragraph()

p2.add_run('The project utilizes a 3-tier architecture that heavily emphasizes spreadsheet data modeling:\n').bold = True
p2.add_run('• Data Tier (Excel): ').bold = True
p2.add_run('An Excel spreadsheet (Instagram_Analytics.xlsx) serves as the primary database. It stores metrics including likes, comments, shares, saves, reach, and temporal data (upload time, day of week).\n')
p2.add_run('• Backend Tier (Node.js & Express): ').bold = True
p2.add_run('A lightweight REST API server built in JavaScript. It utilizes the "xlsx" library to directly parse and write data to the Excel model. The server handles calculated fields natively, ensuring the "Virality Score" and "Engagement Rates" are accurately mapped from the spreadsheet to the frontend.\n')
p2.add_run('• Frontend Tier (React & Chart.js): ').bold = True
p2.add_run('The dashboard processes real-time JSON payloads from the backend. Instead of relying on a third-party BI tool like Power BI, it natively renders analytical heatmaps and line charts, preserving low-latency performance and a continuous aesthetic.')

doc.add_heading('3. Core Methodologies & Modeling', level=1)
doc.add_paragraph('The Excel-driven data model handles both descriptive and prescriptive analytics. The system calculates engagement patterns to simulate "best post times". The application leverages JavaScript parsing functions to securely extract Excel serial date components and translate them into hour-based windows (0-23) for the real-time heatmap visualization.')

doc.add_heading('4. Final Results & Dashboard Metrics', level=1)
doc.add_paragraph('Upon migrating entirely to the native Excel backend, the final application exhibits the following results and KPIs based on the modeled dataset:')
p4 = doc.add_paragraph()
p4.add_run('• Seamless Data Interaction: ').bold = True
p4.add_run('The application achieved real-time sync with Instagram_Analytics.xlsx. Appending simulated viral posts directly reflects inside the web charts without latency.\n')
p4.add_run('• Validated KPI Calculations: ').bold = True
p4.add_run('Through native data casting, previous errors derived from Excel-string concatenations (producing NaN values) were eliminated. The dashboard consistently evaluates Engagement Rates and Total Virality thresholds.\n')
p4.add_run('• Visual Modeling Success: ').bold = True
p4.add_run('The Heatmap successfully highlights peak performance windows (e.g., Saturday Evenings) based on historical dataset modeling.')


doc.add_heading('5. Conclusion', level=1)
doc.add_paragraph('The Instagram Virality Analyzer successfully demonstrates how a Microsoft Excel spreadsheet can be robustly utilized as a backend data modeling engine for modern web applications. By removing heavy external BI tools and directly relying on real-time programmatic spreadsheet manipulation, this architecture optimally satisfies the requirements of spreadsheet-based data modeling and analysis while presenting findings in a sleek, user-friendly UI.')

# Save Document
doc.save('Project_Report_Instagram_Analyzer.docx')
