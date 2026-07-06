<img width="953" height="437" alt="Screenshot 2026-07-06 122842" src="https://github.com/user-attachments/assets/2ea67a3c-3410-4322-86dd-899f71046389" /><img width="1908" height="859" alt="Screenshot 2026-04-07 145238" src="https://github.com/user-attachments/assets/11b8f3be-25eb-4339-8dcc-361ebea19e24" /># 🎥 YouTube Video to Insightful Article & PDF Generator

An AI-powered web application that converts YouTube videos into structured, easy-to-read articles and downloadable PDF reports using the Groq API and Large Language Models (LLMs).

## 🚀 Features

- 🔗 Paste any YouTube video URL
- 📝 Extracts video transcript
- 🤖 Generates a detailed article using Groq LLMs
- 📄 Creates downloadable PDF reports
- ⚡ Fast AI inference with Groq
- 🌐 User-friendly web interface
- 📚 Well-structured output with headings and insights

---

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Flask
- Flask-CORS
- Python

### AI & NLP
- Groq API
- Llama 3 / Gemma Models

### Utilities
- YouTube Transcript API
- ReportLab
- Python-dotenv

---

## 📂 Project Structure

```text
YOUTUBE-TO-ARTICLE/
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

### 1. Clone Repository

```bash
git clone https://github.com/your-username/youtube-to-article.git
cd youtube-to-article
```

### 2. Create Virtual Environment

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Mac/Linux

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Get your API key from:

https://console.groq.com/keys

---

## ▶️ Run the Application

Start the Flask server:

```bash
python app.py
```

Application will run on:

```text
http://127.0.0.1:5000
```

---

## 📖 How It Works

1. User enters a YouTube URL.
2. Transcript is extracted from the video.
3. Transcript is sent to Groq LLM.
4. AI generates a structured article.
5. PDF report is created automatically.
6. User can read the article or download the PDF.

---

## 🔄 Workflow

```text
YouTube URL
      │
      ▼
Transcript Extraction
      │
      ▼
Groq AI Processing
      │
      ▼
Structured Article
      │
      ▼
PDF Generation
      │
      ▼
Download PDF
```

---

## 📸 Screenshots

### Home Page

[Uploading Screenshot 2026-04-07 145238.png…]()


### Generated Article

<img width="953" height="437" alt="Screenshot 2026-07-06 122842" src="https://github.com/user-attachments/assets/d1f149af-4335-47c7-830a-c34e754e2d8f" />

### PDF Output

<img width="337" height="400" alt="Screenshot 2026-07-06 122921" src="https://github.com/user-attachments/assets/277179df-a51f-4fa8-b98f-8179b4148581" />

---

## 🎯 Sample Output

The generated article includes:

- Title
- Introduction
- Main Content Sections
- Key Insights
- Summary
- Conclusion

---

## 🔮 Future Enhancements

- Multi-language article generation
- AI-generated blog titles
- Keyword extraction
- Dark mode
- User authentication
- Article history
- Cloud deployment
- Chrome extension
- Audio summary generation

---

## 💡 Learning Outcomes

This project demonstrates:

- Large Language Model Integration
- Prompt Engineering
- NLP Applications
- REST API Development
- Flask Backend Development
- Frontend-Backend Communication
- PDF Generation
- Environment Variable Management
- Full-Stack AI Development

---

## 🏆 Resume Description

Developed an AI-powered web application that transforms YouTube videos into structured articles and downloadable PDF reports using Groq LLMs, Flask, and NLP techniques. Implemented transcript extraction, prompt engineering, PDF generation, and full-stack integration for an enhanced content consumption experience.

---

## 👩‍💻 Author

**Akshitha Dhakshayani**

B.Tech – Artificial Intelligence & Machine Learning

---
