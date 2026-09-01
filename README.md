# ✨ ARZO Birthday Wishes 🎂🎉

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Flask](https://img.shields.io/badge/Flask-3.0+-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![SQLite3](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

> **A magical, full-stack interactive birthday celebration web application** designed to deliver unforgettable greetings, interactive cake blowing, dynamic guestbooks, fireworks, and personalized cards.

---

## 🌟 Features

- 🎂 **Interactive 3D Birthday Cake** — Blow out individual candles or all at once with interactive particle animations and relight capabilities.
- 🎆 **Particle Fireworks & Floating Balloons** — High-performance HTML5 canvas particle fireworks engine and floating CSS balloons.
- 💌 **Animated Surprise Greeting Envelope** — Clickable 3D envelope that opens up to reveal a personalized letter.
- 📝 **Live Guestbook & Wishes Wall** — SQLite-powered message board where friends and family can post warm wishes with custom avatar emojis.
- 🔗 **Personalized Share Link Generator** — Built-in modal that creates custom greeting URLs with custom recipient name, age, and personal messages.
- 🎵 **Web Audio Birthday Melody** — Interactive audio player to set the celebratory mood.
- ⏱️ **Live Celebration Countdown Timer** — Dynamic counters tracking hours of joy, minutes of love, and seconds of celebration.
- 📱 **Fully Responsive Glassmorphic UI** — Modern aesthetic built with deep dark mode, neon glow accents, and responsive layout for mobile, tablet, and desktop.

---

## 📁 Project Structure

```text
birthday-wishes/
├── app.py                 # Flask server, API endpoints, SQLite operations & routes
├── wsgi.py                # WSGI application entry point
├── birthday_wishes.db     # SQLite database storing guestbook messages
├── requirements.txt       # Python dependencies (Flask, Gunicorn)
├── Procfile               # Heroku / Dokku deployment configuration
├── render.yaml            # Render deployment blueprint
├── static/
│   ├── style.css          # Glassmorphic styling, animations, 3D cake & envelope
│   └── script.js          # Fireworks engine, candle mechanics, guestbook API client
├── templates/
│   └── index.html         # Main interactive celebration interface (Jinja2)
└── README.md              # Project documentation
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Python 3.10+** installed on your system
- **Git** (optional, for cloning)

### 2. Clone the Repository
```bash
git clone https://github.com/arpitchaturvedi-25/birthday-wishes.git
cd "birthday wishes"
```

### 3. Create & Activate Virtual Environment
- **Windows (PowerShell):**
  ```powershell
  python -m venv venv
  .\venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

### 4. Install Dependencies
```bash
pip install -r requirements.txt
```

### 5. Run the Application
```bash
python app.py
```
Open your browser and navigate to **`http://127.0.0.1:5000`** 🎉

---

## 🎯 URL Parameters & Customization

You can personalize the birthday experience instantly via URL query parameters or custom routes:

| Parameter | Type | Default | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `name` | String | `Birthday Star ⭐` | Recipient's name | `?name=Sophia` or `/wish/Sophia` |
| `age` | Integer | `25` | Recipient's milestone age | `?age=21` |
| `msg` | String | *Default greeting* | Custom message inside envelope | `?msg=Have+the+best+day+ever!` |

### Example Custom URL
```
http://127.0.0.1:5000/?name=Alex&age=24&msg=Wishing+you+an+incredible+year+ahead!
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Payload |
| :--- | :--- | :--- | :--- |
| `GET` | `/` or `/wish/<name>` | Renders the main celebration page | — |
| `GET` | `/api/wishes` | Retrieves all guestbook wishes (JSON) | — |
| `POST` | `/api/wishes` | Adds a new guestbook wish | `{"name": "Indra", "message": "Happy Bday!", "emoji": "🎉"}` |
| `POST` | `/api/share_link` | Generates a shareable URL | `{"name": "Indra", "age": "25", "msg": "Cheers!"}` |

---

## ☁️ Deployment

### Deploy to Render
1. Push this repository to GitHub/GitLab.
2. Link your repository in [Render](https://render.com).
3. The included [render.yaml](file:///c:/Users/chatu/OneDrive/Documents/DATA%20SCIENCE/project-2/birthday%20wishes/render.yaml) will automatically configure the build and start commands:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`

### Deploy to Heroku / Railway
The repository includes a [Procfile](file:///c:/Users/chatu/OneDrive/Documents/DATA%20SCIENCE/project-2/birthday%20wishes/Procfile) ready for one-click deployments:
```bash
web: gunicorn app:app
```

---

## 🛠️ Tech Stack

- **Backend:** [Python](https://www.python.org/), [Flask](https://flask.palletsprojects.com/), [Gunicorn](https://gunicorn.org/)
- **Database:** [SQLite3](https://www.sqlite.org/)
- **Frontend:** [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML), [Vanilla CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) (Glassmorphism & Keyframe Animations), [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **Canvas FX:** Custom Particle Physics Engine for Fireworks & Confetti
- **Icons & Fonts:** [FontAwesome 6](https://fontawesome.com/), [Google Fonts (Outfit, Pacifico, Caveat)](https://fonts.google.com/)

---

## 📄 License

This project is licensed under the MIT License — feel free to customize and share it with your loved ones! 💖
