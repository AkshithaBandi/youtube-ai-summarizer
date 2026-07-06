# 🎥 YouTube to Article Generator

An AI-powered web application that transforms YouTube videos into well-structured articles and downloadable PDF reports using Google Gemini AI.

## 🚀 Features

- Extract transcripts from YouTube videos
- Generate detailed articles using Gemini AI
- Download generated articles as PDFs
- Clean and responsive web interface
- Flask-based backend API
- Error handling for unavailable transcripts
- AI-generated insights and article structure

---

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS

### AI & NLP
- Google Gemini API (`google-genai`)

### Utilities
- ReportLab
- YouTube Transcript API

---

## 📂 Project Structure

```text
youtube-to-article/
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── venv/
│
├── .env
├── .gitignore
├── app.py
├── Procfile
├── requirements.txt
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/youtube-to-article.git
cd youtube-to-article
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Mac/Linux**

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 Gemini API Setup

### Get API Key

1. Visit Google AI Studio
2. Generate a Gemini API Key
3. Create a `.env` file in the project root

```env
GEMINI_API_KEY=your_api_key_here
```

### Load Environment Variables

```python
from dotenv import load_dotenv
import os

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
```

---

## ▶️ Running the Application

Start the Flask server:

```bash
python app.py
```

The application will be available at:

```text
http://127.0.0.1:5000
```

---

## 📖 How It Works

1. Paste a YouTube video URL.
2. Click **Generate Article**.
3. The application:
   - Extracts the video transcript
   - Sends transcript data to Gemini AI
   - Generates a structured article
   - Creates a downloadable PDF
4. View the generated article.
5. Download the PDF version.

---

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
Article Generation
      │
      ▼
PDF Creation
      │
      ▼
Download PDF
```

---

## 📸 Screenshots

### Home Page

Add a screenshot of your application's home page here.

### Generated Article

Add a screenshot showing the generated article.

### PDF Output

Add a screenshot of the generated PDF.

---

## 🔮 Future Enhancements

- Multi-language support
- Dark mode
- User authentication
- Article history
- Keyword extraction
- Blog-style formatting
- Chrome extension
- Audio summary generation
- Export to DOCX format

---

## 🎯 Learning Outcomes

This project demonstrates:

- Flask Web Development
- REST API Design
- Gemini API Integration
- Natural Language Processing
- Prompt Engineering
- PDF Generation
- Frontend-Backend Communication
- Error Handling
- Full-Stack Development

---

## 💼 Resume Description

**AI-Powered YouTube Article Generator**

Developed a full-stack AI application that converts YouTube videos into structured articles and downloadable PDF reports using Google Gemini AI, Flask, and NLP techniques. Implemented transcript extraction, AI-based content generation, PDF export functionality, and frontend-backend integration.

---

## 👩‍💻 Author

**Akshitha Dhakshayani**

B.Tech – Artificial Intelligence & Machine Learning  
CMR University

GitHub: https://github.com/your-username

LinkedIn: https://linkedin.com/in/your-profile

---

## 📜 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute this project for educational and personal purposes.

