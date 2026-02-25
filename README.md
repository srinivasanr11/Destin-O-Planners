# Destin-O-Planners

Premium events and tourism website built with React, TypeScript, and Tailwind CSS.

## 🏗️ Project Structure

```
src/
├── app/                    # App-level configuration
│   ├── providers.tsx       # Context providers
│   └── routes.tsx          # Centralized routing
│
├── components/
│   ├── common/             # Shared reusable components
│   │   ├── Chatbot/
│   │   ├── FloatingSocial/
│   │   └── QuickQuoteDialog/
│   │
│   ├── layout/             # Layout components
│   │   ├── Footer/
│   │   ├── Navbar/
│   │   ├── Layout.tsx
│   │   └── ScrollToTop.tsx
│   │
│   └── ui/                 # Shadcn/UI primitives
│
├── constants/              # App constants
│   ├── navigation.ts
│   └── routes.ts
│
├── features/               # Feature-based modules
│   └── home/
│       └── components/     # Home page sections
│
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── pages/                  # Page components
├── types/                  # TypeScript definitions
└── main.tsx               # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or bun

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start development server on port 8080 |
| `npm run build`   | Build for production                  |
| `npm run preview` | Preview production build              |
| `npm run lint`    | Run ESLint                            |

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod
- **Email**: EmailJS
- **AI Chat**: Google Gemini

## 📁 Import Aliases

Use `@/` prefix for absolute imports:

```tsx
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout";
import { HeroSection } from "@/features/home";
import { ROUTES } from "@/constants";
import { useToast } from "@/hooks";
```

## 🔧 Environment Variables

See `.env.example` for required environment variables.
# Destin-O-Planners
