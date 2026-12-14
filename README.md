# Academic Paper Retrieval and Citation Recommendation

A React and Flask application for exploring academic papers, retrieving semantic
recommendations, and generating citations.

## Features

- Recommendation interface for research text
- Paper search interface
- BibTeX, APA, MLA, and Chicago citation options
- Bundled arXiv paper metadata and FAISS index
- React frontend with a Flask API

## Project structure

```text
api.py                  Flask API entry point
src/App.js              React user interface
src/App.css             Frontend styles
data/raw/               Raw paper collection files
data/processed/         Paper metadata and embeddings
data/faiss_index/       FAISS similarity index
test_api.py             Small API smoke test
```

## Prerequisites

- Node.js and npm
- Python 3.9 or newer
- A Python environment with Flask and Flask-CORS
- The dependencies required by `CitationRecommender`

The frontend dependencies are recorded in `package.json`; the Python dependencies
are not currently listed in a requirements file.

## Installation

### Frontend

From the repository root:

```bash
npm install
```

### Backend

Create a virtual environment and install the backend packages needed by the
application:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install flask flask-cors
```

The recommender implementation must also provide the
`src.recommendation.citation_recommender.CitationRecommender` module imported by
`api.py`. Its additional dependencies (for example, embedding and FAISS
packages) must be installed before starting the API.

## Running the application

Start the Flask API from the repository root:

```bash
python api.py
```

The API listens on `http://localhost:5000` by default.

In a second terminal, start the React development server:

```bash
npx react-scripts start
```

Open `http://localhost:3000`. The Create React App package is installed, but this
repository currently has no `scripts` section in `package.json`, so npm scripts
such as `npm start` are not defined.

## API

### `POST /recommendations`

Request body:

```json
{
  "text": "artificial intelligence",
  "k": 5
}
```

Response:

```json
{
  "recommendations": []
}
```

On success, each recommendation is returned as a paper metadata object by the
`CitationRecommender`.

## Smoke test

With the Flask API running, execute:

```bash
python test_api.py
```

## Current limitations

- `src/recommendation/citation_recommender.py` is not present in the repository,
  so `api.py` cannot currently initialize the recommender as written.
- The frontend requests include fields for title, abstract, paper search,
  data collection, and citation styles that are not all implemented by the
  current `api.py` routes.
- The backend and frontend request/response formats should be aligned before
  the UI is considered end-to-end complete.
