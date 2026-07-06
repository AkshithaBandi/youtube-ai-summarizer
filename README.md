# 🎥 YouTube Video to Insightful Article & PDF Generator

An AI-powered web application that converts YouTube videos into well-structured articles and downloadable PDF reports using Google Gemini AI.

## 🚀 Features

* Extracts transcripts from YouTube videos
* Generates detailed articles using Gemini AI
* Creates downloadable PDF reports
* Clean and simple web interface
* Handles long transcripts efficiently
* REST API backend using Flask

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Python
* Flask
* Flask-CORS

### AI & NLP

* Google Gemini API (google-genai)

### Utilities

* yt-dlp
* ReportLab

## 📂 Project Structure

```text
youtube-to-article/
│
├── backend/
│   ├── app.py
│   ├── summarizer.py
│   ├── pdf_generator.py
│
├── frontend/
│   ├── index.html
│   ├── script.js
│
├── requirements.txt
└── README.md
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/youtube-to-article.git
cd youtube-to-article
```

### 2. Create Virtual Environment

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

Mac/Linux:

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

## 🔑 Configure Gemini API

1. Visit Google AI Studio.
2. Generate a Gemini API Key.
3. Open `backend/summarizer.py`.
4. Replace:

```python
client = genai.Client(api_key="YOUR_GEMINI_API_KEY")
```

with:

```python
client = genai.Client(api_key="YOUR_ACTUAL_API_KEY")
```

## ▶️ Running the Application

### Start Backend

```bash
cd backend
python app.py
```

Backend will run at:

```text
http://localhost:5000
```

### Start Frontend

Open `frontend/index.html` using Live Server in VS Code.

Frontend will run at:

```text
http://127.0.0.1:5500
```

## 📖 Usage

1. Paste a YouTube video URL.
2. Click **Generate**.
3. The application:

   * Extracts the video transcript
   * Sends content to Gemini AI
   * Generates a structured article
   * Creates a downloadable PDF
4. Read the generated article or download the PDF.

## 🧠 AI Workflow

```text
YouTube URL
      │
      ▼
Transcript Extraction
      │
      ▼
Gemini AI Processing
      │
      ▼
Structured Article
      │
      ▼
PDF Generation
```

## 📸 Sample Output

The generated article includes:

* Title
* Introduction
* Main Sections
* Key Insights
* Conclusion

## 🔮 Future Enhancements

* Multi-language support
* Dark mode UI
* User authentication
* Article history storage
* Keyword extraction
* Blog-style formatting
* Chrome extension
* Video-to-podcast generation

## 🏆 Learning Outcomes

This project demonstrates:

* API Integration
* Generative AI Applications
* NLP Workflows
* Flask Backend Development
* Frontend-Backend Communication
* PDF Generation
* Error Handling
* Full Stack Development

## 👩‍💻 Author

Akshitha Dhakshayani

B.Tech Artificial Intelligence & Machine Learning

