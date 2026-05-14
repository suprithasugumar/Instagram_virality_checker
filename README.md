# Instagram Virality Checker — Social Media Analytics Tool

> Find out what makes content go viral — before you post it.

A web-based analytics tool that analyses Instagram content patterns and predicts virality potential using engagement data, statistical modelling, and interactive visualisations.

---

## What It Does

Users input or upload Instagram post data and the tool analyses key virality indicators — engagement rate, posting time, hashtag effectiveness, content type performance — and returns a virality score with visual breakdowns.

---

## Features

- **Virality score analysis** — calculates a score based on engagement patterns from historical data
- **Interactive charts** — engagement trends, best posting times, hashtag performance visualised with Chart.js
- **REST API backend** — clean Express.js API that processes and returns analytics data
- **Excel data integration** — import existing data via XLSX files for batch analysis
- **BI-ready exports** — data structured for Power BI and Tableau dashboards
- **Responsive UI** — works on desktop and mobile browsers

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js + Vite | UI framework and build tool |
| HTML5 + CSS3 | Structure and styling |
| JavaScript (ES6+) | Application logic |
| Chart.js | Interactive data visualisations |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | REST API framework |
| SQLite | Lightweight local database |

### Data & Analytics
| Technology | Purpose |
|---|---|
| Microsoft Excel (XLSX) | Input data source format |
| Power BI | Advanced dashboard reporting |
| Tableau | Visual analytics and exploration |

### Dev Tools
| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor |
| Git | Version control |
| ESLint | Code quality |
| npm | Package management |

---

## Screenshots

> _Add screenshots here — virality score card, engagement chart, hashtag analysis view_

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/suprithas/instagram-virality-checker.git
cd instagram-virality-checker

# Install dependencies
npm install

# Start the backend server
cd server
node index.js

# In a new terminal, start the frontend
cd client
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Project Structure

```
instagram-virality-checker/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Chart components, score cards
│   │   ├── pages/           # Main analysis page
│   │   └── utils/           # Virality scoring logic
├── server/                  # Express backend
│   ├── routes/              # API routes
│   ├── controllers/         # Business logic
│   └── db/                  # SQLite database setup
└── data/                    # Sample Excel datasets
```

---

## API Endpoints

```
POST /api/analyse        — Submit post data, receive virality score
GET  /api/history        — Retrieve past analyses
GET  /api/trends         — Engagement trend data for charts
```

---

## What I Learned

- Building a full REST API with Node.js and Express from scratch
- Processing and analysing structured data from Excel files in a Node.js backend
- Creating interactive, data-driven charts with Chart.js
- Connecting a React frontend to a custom backend API
- Using SQLite for lightweight data persistence without a cloud database

---

## Built By

**Supritha S**
M.Tech Integrated CSE (Business Analytics) — VIT Chennai
[LinkedIn](www.linkedin.com/in/supritha-s-308968300) · [GitHub](https://github.com/suprithasugumar)

---

## License

MIT

