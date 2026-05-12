4AT AI Web Platform

A modern, production-ready web application built using Vite, React, TypeScript, Tailwind CSS, and shadcn-ui.

This project is structured for scalability, performance, and enterprise deployment.

🚀 Tech Stack

Vite – Fast build tool and dev server

React – Component-based frontend architecture

TypeScript – Type-safe JavaScript

Tailwind CSS – Utility-first styling

shadcn-ui – Accessible component system

ESLint – Code quality enforcement

Vitest – Unit testing framework

📁 Project Structure
├── public/                # Static assets
├── src/
│   ├── assets/            # Images, icons, media
│   ├── components/        # Reusable UI components
│   ├── pages/             # Route-based pages
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utility functions
│   ├── App.tsx            # Root component
│   └── main.tsx           # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md

⚙️ Getting Started

1️⃣ Clone the Repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

2️⃣ Install Dependencies
npm install

3️⃣ Run Development Server
npm run dev

Default local server:

http://localhost:5173

📦 Build for Production

Generate optimized production build:

npm run build

This creates a dist/ directory ready for deployment.


🔍 Preview Production Build
npm run preview

🧪 Run Tests
npm run test
