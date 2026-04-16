# README - Recipe Extractor & Meal Planner

This application allows you to extract structured data from any recipe blog URL using AI (Gemini via LangChain).

## Tech Stack
- **Backend:** FastAPI, BeautifulSoup4, LangChain, Google Gemini API, PostgreSQL.
- **Frontend:** React (Vite), Vanilla CSS (Glassmorphism design).

## Setup Instructions

### 1. Prerequisites
- Python 3.9+
- Node.js 18+
- Docker (for PostgreSQL)

### 2. Backend Setup
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`.
3. Activate it: `venv\Scripts\activate`.
4. Install dependencies: `pip install -r requirements.txt`.
5. Update `.env` with your `GOOGLE_API_KEY`.
6. Start the database: `docker-compose up -d` (from the root directory).
7. Run the API: `uvicorn main:app --reload`.

### 3. Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`.
3. Start the dev server: `npm run dev`.

## API Endpoints
- `POST /extract`: Accepts a JSON body with a `url` field. Returns extracted recipe data.
- `GET /recipes`: Returns a list of all saved recipes from the history.
- `GET /recipes/{id}`: Returns details for a specific recipe.

## Folder Structure
- `backend/`: FastAPI source code and extraction logic.
- `frontend/`: React components and styling.
- `prompts/`: LangChain prompt templates.
- `sample_data/`: Example JSON outputs.
