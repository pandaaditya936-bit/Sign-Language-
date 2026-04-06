# 🤟 SignSense — Real-Time ASL Sign Language Recognition

A full-stack MERN application that uses your **webcam + AI (MediaPipe)** to detect and translate American Sign Language (ASL) hand gestures in real time — directly in the browser.

---

## ✨ Features

- 📷 **Live webcam hand tracking** using Google MediaPipe Hands
- 🤖 **AI gesture classification** — recognizes ASL letters (A–Z) and expressions
- 🖐 **21-point hand landmark overlay** drawn on the video feed
- 💬 **Sentence builder** — compose words from detected letters
- 📚 **Sign dictionary** — browse all supported signs with descriptions
- 💾 **MongoDB history** — detection history saved to database
- 📱 Responsive design, works on desktop & mobile

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, CSS3, Framer Motion |
| Hand Tracking | MediaPipe Hands (CDN) |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| HTTP Client | Axios |

---

## 🚀 Getting Started (Local)

### Prerequisites
- Node.js v16+
- MongoDB running locally OR a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/sign-language-app.git
cd sign-language-app
```

### 2. Install dependencies
```bash
npm run install-all
```

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env and set your MONGO_URI if needed
```

### 4. Run in development
```bash
npm run dev
```

This starts:
- **Backend** → http://localhost:5000
- **Frontend** → http://localhost:3000

---

## 🌐 Deploy to GitHub Pages (Frontend only)

### Step 1 — Add homepage to client/package.json
```json
"homepage": "https://YOUR_USERNAME.github.io/sign-language-app"
```

### Step 2 — Add deploy scripts
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

### Step 3 — Install gh-pages and deploy
```bash
cd client
npm install gh-pages --save-dev
npm run deploy
```

---

## ☁️ Deploy Full Stack (Render.com — Free)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm run install-all && npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:** `MONGO_URI`, `NODE_ENV=production`

---

## 🤚 Supported Signs

### ASL Alphabet
`A B C D E F G H I K L M N O R S U V W Y`

### Expressions
| Gesture | Meaning |
|---------|---------|
| ✋ Open Hand | Hello / Stop |
| 👍 Thumbs Up | Yes / Good |
| 👎 Thumbs Down | No / Bad |
| 🤟 ILY | I Love You (ASL) |
| ✌️ Peace/V | Peace / Letter V |
| 👌 OK | OK / Perfect |
| 🤙 Call Me | Call Me / Y |
| 🤘 Rock On | Rock On / Metal |

---

## 📁 Project Structure

```
sign-language-app/
├── server/
│   ├── index.js              # Express server
│   ├── models/
│   │   ├── Sign.js           # Sign schema
│   │   └── History.js        # Detection history schema
│   └── routes/
│       ├── signs.js          # GET /api/signs
│       └── history.js        # POST/GET /api/history
│
└── client/
    └── src/
        ├── App.js
        ├── components/
        │   ├── Header.js         # Top bar
        │   ├── SignDetector.js   # Webcam + overlay
        │   ├── ResultPanel.js    # Live result + sentence builder
        │   └── SignDictionary.js # Browse all signs
        ├── hooks/
        │   └── useHandTracking.js  # MediaPipe integration
        └── utils/
            └── gestureClassifier.js  # 🧠 Gesture recognition logic
```

---

## 💡 Tips for Best Detection

- 🌞 Use good lighting — avoid backlight
- 📏 Hold hand 30–60 cm from camera
- 🎯 Keep hand centered in frame
- ⏸ Hold each sign steady for ~1 second
- 🖐 Use your dominant hand

---

## 🔧 Extend / Customize

To add new signs, edit `client/src/utils/gestureClassifier.js` — the `classifyHandGesture` function. Each sign is detected by analyzing the 21 MediaPipe hand landmark positions.

---

## 📄 License

MIT License — free to use and modify.
