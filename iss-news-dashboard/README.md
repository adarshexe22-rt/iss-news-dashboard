# ISS Intelligence Dashboard

A COMPLETE production-ready React + Vite web application tracking the International Space Station in real-time, fetching the latest Space & Technology news, and featuring an integrated AI Chatbot powered by Mistral-7B.

## 🚀 Features

- **ISS Live Tracking**: Interactive Leaflet map, updates every 15s, tracks trajectory and speed using the Haversine formula.
- **Astronauts & Reverse Geocoding**: Shows astronauts in space and the nearest location of the ISS over the Earth.
- **News Dashboard**: Caches news using `localStorage`, allows filtering, sorting, and searching.
- **AI Chatbot**: Context-aware AI Chatbot powered by Hugging Face (`Mistral-7B-Instruct-v0.2`). Restricted to answer ONLY based on the live dashboard data.
- **Data Visualization**: Recharts integration for ISS speed history and news distribution.
- **UI/UX**: Dark/Light mode, Glassmorphism design, Framer Motion animations, and Toast notifications.

## 🛠 Tech Stack

- React + Vite
- Tailwind CSS
- React Router
- Leaflet.js (`react-leaflet`)
- Recharts
- Axios
- React Hot Toast
- Lucide React
- Framer Motion

## 📂 Architecture

```
src/
├── api/          # API services (iss, news, ai, geocode)
├── assets/       # Static assets
├── charts/       # Recharts and Leaflet Map components
├── chatbot/      # AI Chatbot components
├── components/   # Reusable UI components
├── hooks/        # Custom React Hooks (useISS, useNews, useTheme)
├── layout/       # App Layout (Navbar, etc.)
├── pages/        # Route Pages (Dashboard)
└── utils/        # Helper functions (storage, haversine speed)
```

## ⚙️ Setup Instructions

1. **Clone the repository** (if not already done).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Variables**:
   Create a `.env` file in the root of the project and add your API keys. Reference the `.env.example`:
   ```env
   VITE_NEWS_API_KEY=your_news_api_key_here
   VITE_AI_TOKEN=your_hugging_face_token_here
   ```
4. **Run the app locally**:
   ```bash
   npm run dev
   ```

## 🌐 API Setup
- **News API**: Get a free API key from [NewsAPI](https://newsapi.org/) and place it in `VITE_NEWS_API_KEY`. (A fallback is configured if you don't have one).
- **Hugging Face AI**: Get a free Access Token from [Hugging Face](https://huggingface.co/settings/tokens) and place it in `VITE_AI_TOKEN`.

## 🚀 Vercel Deployment

This project is fully ready for deployment on Vercel.

1. Install the Vercel CLI or deploy via the Vercel Dashboard.
2. Link your GitHub repository.
3. In the Vercel project settings, add the Environment Variables (`VITE_NEWS_API_KEY`, `VITE_AI_TOKEN`).
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click Deploy!
