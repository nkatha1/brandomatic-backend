# Brandomatic AI - Backend 🚀

This is the **NestJS backend** for Brandomatic AI, a project that generates creative brand name ideas using AI (Hugging Face or a fallback generator).  
The backend exposes a simple REST API for generating brand names based on an **industry** and a **tone**.

---

## ⚙️ Tech Stack
- [NestJS](https://nestjs.com/) (TypeScript)
- [Axios](https://axios-http.com/) for API calls
- [Hugging Face Inference API](https://huggingface.co/inference-api) (optional)
- Fallback name generator (always returns 5 names)

---

## 📡 API Endpoint

### `POST /brand/generate`
Generate 5 unique brand name ideas.

#### Request Body
```json
{
  "industry": "coffee",
  "tone": "playful"
}

Example Response

{
  "ideas": [
    "Pureworks",
    "Echoify",
    "Freshbean",
    "Greenmatic",
    "Boldnest"
  ]
}


🚀 Running Locally

Clone the repo:

git clone https://github.com/YOUR_USERNAME/brandomatic-backend.git
cd brandomatic-backend

Install dependencies:
npm install

Add environment variables:

# .env
PORT=3001
HF_API_KEY=your_huggingface_api_key_here   # optional

Start the server:

npm run start:dev

The backend will be live at:
👉 http://localhost:3001/brand/generate

🌍 Deployment

This backend is ready to be deployed on Render or Railway.
Make sure you set PORT as an environment variable.


---

## 📘 `brandomatic-frontend/README.md`

```markdown
# Brandomatic AI - Frontend 🎨

This is the **Next.js frontend** for Brandomatic AI.  
Users can enter an **industry** and a **tone** and instantly generate creative brand name ideas from the backend API.

---

## ⚙️ Tech Stack
- [Next.js 13+ (App Router)](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Axios](https://axios-http.com/) for API requests

---

## 🖼️ Screenshot

![Brandomatic Screenshot](public/screenshot.png)

---

## 🚀 Running Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/brandomatic-frontend.git
   cd brandomatic-frontend




Install dependencies:
