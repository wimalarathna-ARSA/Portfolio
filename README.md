<p align="center">
  <a href="https://sammani-wimalarathna.vercel.app" target="_blank">
    <img src="https://readme-typing-svg.herokuapp.com?font=Quicksand&size=32&duration=4000&pause=1000&color=DB2777&center=true&vCenter=true&width=600&lines=Sammani+Wimalarathna;Software+Engineering+Portfolio" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <b>Full-stack web apps · AIOps & ML · Cloud microservices · Cross-platform mobile apps</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/Nodemailer-000000?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Nodemailer"/>
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel"/>
</p>

---

<p align="center">
  🌐 <b>Live Demo:</b> <a href="https://portfoliofinal-git-main-sammanis-projects.vercel.app/" target="_blank">sammani-wimalarathna.vercel.app</a> &nbsp;&bull;&nbsp;
  📄 <b>CV:</b> <a href="Sammani_Wimalarathna.pdf" target="_blank">View PDF</a> &nbsp;&bull;&nbsp;
  🐙 <b>GitHub:</b> <a href="https://github.com/wimalarathna-ARSA" target="_blank">wimalarathna-ARSA</a>
</p>

---

## ✨ About

This is a personal software engineering portfolio for **Sammani Wimalarathna**, a BSc (Hons) Software Engineering undergraduate at SLIIT.

Built with a cute pastel aesthetic, the site showcases projects, skills, experience, and education — complete with a working contact form powered by **Node.js, Express, and Nodemailer**.

### 🎀 Highlights
- 💅 Pastel pink/purple/mint theme with glass-morphism cards
- ⚡ Built with Tailwind CSS + vanilla JavaScript (no build step)
- 📬 Working contact form with Nodemailer backend
- 📱 Fully responsive and mobile-friendly
- 🌙 Light/dark theme support
- 🚀 Deployed on Vercel

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, Tailwind CSS (CDN), JavaScript (ES6+) |
| Icons | Font Awesome 6 |
| Fonts | Nunito, Quicksand, JetBrains Mono (Google Fonts) |
| Backend | Node.js, Express.js |
| Email | Nodemailer |
| Env config | dotenv |
| Deployment | Vercel |

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html          # Main portfolio page
│   ├── css/style.css       # Portfolio styles
│   ├── js/script.js        # Frontend interactivity
│   ├── images/             # Hero and profile images
│   └── Sammani_Wimalarathna.pdf  # CV / Resume
├── styles.css              # (legacy/alternate stylesheet)
├── server.js               # Express server (contact form API)
├── vercel.json             # Vercel deployment config
├── package.json            # Node.js dependencies
├── .env.example            # Environment variables template
├── .env                    # Local environment variables (create from .env.example)
├── script.js               # (legacy/alternate script)
├── api/
│   ├── contact.js          # Vercel serverless contact endpoint
│   └── health.js           # Health check endpoint
└── lib/
    └── mailer.js           # Nodemailer transporter config
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/wimalarathna-ARSA/portfolio.git
cd portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your email credentials (see below)
```

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000

# Email (Nodemailer) — use an App Password, not your regular email password
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
```

> 💡 For Gmail, enable 2FA and generate an **App Password** to use as `EMAIL_PASS`.

### Run Locally

```bash
# Development
npm run dev

# Production
npm start
```

Then open <http://localhost:3000> in your browser.

---

## 📬 Contact Form Setup

The contact form sends emails via Nodemailer through the Express server.

**Local:** Submits to `http://localhost:3000/api/contact` (handled by `server.js`).  
**Vercel:** Submits to the serverless function at `api/contact.js`.

Make sure your `.env` email credentials are configured, otherwise emails will fail to send.

---

## 🧩 Available Scripts

```bash
npm start    # Start the production server (node server.js)
npm run dev  # Start the development server (node server.js)
```

---

## ☁️ Deployment (Vercel)

This project is configured for Vercel via `vercel.json`. Static files are in `public/` so Vercel can serve them from its CDN; the Express server and serverless API functions handle backend requests.

1. Push your code to GitHub.
2. Import the repo into [Vercel](https://vercel.com).
3. Add your environment variables (`EMAIL_USER`, `EMAIL_PASS`, etc.) in Vercel project settings.
4. Deploy!

---

## 📸 Screenshots

> Add screenshots of your portfolio here if you'd like:

```markdown
<!-- Example -->
![Home Section](images/screenshots/home.png)
![Projects Section](images/screenshots/projects.png)
![Contact Section](images/screenshots/contact.png)
```

---

## 🤝 Connect

<p align="left">
  <a href="https://github.com/wimalarathna-ARSA" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <a href="https://www.linkedin.com/in/sammani-wimalarathna-arsa/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />
  </a>
  <a href="mailto:wimalarathnasammani@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
  </a>
</p>

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <b>Made with 💖 and lots of pastel colors by Sammani Wimalarathna</b><br>
  © 2026 Sammani Wimalarathna. Crafted with precision.
</p>
