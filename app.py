import os
from flask import Flask, render_template, request, jsonify, send_file
import yt_dlp
import requests
from groq import Groq
from dotenv import load_dotenv
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
import io

load_dotenv(dotenv_path=".env") 
print("LOADED KEY:", os.getenv("GROQ_API_KEY"))


app = Flask(__name__)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# 🔹 Extract transcript
def extract_transcript(video_url):
    try:
        ydl_opts = {
            'skip_download': True,
            'writesubtitles': True,
            'writeautomaticsub': True,
            'subtitleslangs': ['en'],
            'subtitlesformat': 'json3',
            'quiet': True
        }

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(video_url, download=False)

            if 'subtitles' in info and 'en' in info['subtitles']:
                subtitles_url = info['subtitles']['en'][0]['url']
            elif 'automatic_captions' in info and 'en' in info['automatic_captions']:
                subtitles_url = info['automatic_captions']['en'][0]['url']
            else:
                return "No subtitles available"

        response = requests.get(subtitles_url)
        data = response.json()

        text = ""
        for event in data.get('events', []):
            if 'segs' in event:
                for seg in event['segs']:
                    text += seg.get('utf8', '')

        return text.strip()

    except Exception as e:
        return str(e)

# 🔹 AI processing
def summarize_and_generate(text):
    short_text = text[:12000]

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "user",
                "content": f"""
                From the following YouTube transcript:

                1. Give a clear summary
                2. Convert it into a structured article with headings

                Transcript:
                {short_text}
                """
            }
        ]
    )

    return response.choices[0].message.content


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/process", methods=["POST"])
def process():
    data = request.json
    url = data.get("url")

    transcript = extract_transcript(url)

    if "No subtitles" in transcript:
        return jsonify({"error": "No captions available"})

    output = summarize_and_generate(transcript)

    return jsonify({"result": output})

@app.route("/download_pdf", methods=["POST"])
def download_pdf():
    try:
        data = request.json
        text = data.get("text", "")

        pdf_buffer = generate_pdf(text)

        return send_file(
            pdf_buffer,
            as_attachment=True,
            download_name="summary.pdf",
            mimetype="application/pdf"
        )

    except Exception as e:
        return jsonify({"error": str(e)})

def generate_pdf(text):
    buffer = io.BytesIO()

    doc = SimpleDocTemplate(buffer)
    styles = getSampleStyleSheet()

    content = []

    for line in text.split("\n"):
        content.append(Paragraph(line, styles["Normal"]))
        content.append(Spacer(1, 10))

    doc.build(content)

    buffer.seek(0)
    return buffer


if __name__ == "__main__":
    app.run(debug=True)