# Trinethra Feedback Analyzer

AI-assisted supervisor feedback analysis tool built for the DeepThought Software Developer Internship Assignment.

This application helps psychology interns analyze supervisor transcripts faster using a local LLM through Ollama.

---

# Features

* Supervisor transcript input
* AI-generated behavioral evidence extraction
* Rubric-based scoring
* KPI mapping
* Gap analysis
* Suggested follow-up questions
* Structured JSON analysis
* Local LLM integration using Ollama

---

# Tech Stack

## Frontend

* React
* Vite
* Tailwind CSS

## Backend

* Node.js
* Express

## AI

* Ollama
* llama3.2 model

---

# Architecture

Frontend (React) sends the supervisor transcript to the Express backend API.

The backend:

1. Builds a structured prompt
2. Sends it to Ollama
3. Receives AI analysis
4. Parses structured JSON
5. Returns the final response to the frontend

The frontend then displays:

* Evidence
* Rubric Score
* KPI Mapping
* Gap Analysis
* Follow-up Questions

---

# Ollama Setup

Download and install Ollama:

https://ollama.com

Pull the model:

```bash
ollama pull llama3.2
```

Run Ollama:

```bash
ollama run llama3.2
```

---

# Backend Setup

Open terminal:

```bash
cd backend
npm install
npm start
```

Backend runs on:

```txt
http://localhost:5000
```

---

# Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# Challenges Tackled

## 1. Structured Output Reliability

LLMs sometimes return inconsistent JSON responses.

To solve this:

* The prompt forces strict JSON output
* Regex fallback extraction is used if parsing fails

---

## 2. Evidence Linking

Each rubric score is supported using extracted transcript quotes.

This helps psychology interns understand why the AI suggested a particular score.

---

## 3. Showing Uncertainty

The UI clearly labels the analysis as:

"AI Suggested Analysis — Review before finalizing"

This prevents automation bias and keeps humans in the decision loop.

---

# Future Improvements

* Editable analysis workflow
* Side-by-side transcript highlighting
* Confidence scoring
* Multi-step prompt chaining
* Database integration
* Transcript history storage

---

# Sample Transcript

```txt
The fellow takes initiative and follows up regularly with the production team.
```

---

# Author

Pravani
