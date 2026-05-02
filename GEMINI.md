# ElecAssist: AI-Powered Civic Education

ElecAssist is a production-grade interactive platform designed to educate users on the US election process, timelines, and voting steps. It combines a premium dark editorial aesthetic with AI-driven guidance and official civic data.

## Project Overview

- **Purpose**: To provide a non-partisan, accessible guide for voters, from registration to casting a ballot.
- **Frontend**: React (v19) with Vite. Uses Framer Motion for animations and Lucide React for iconography.
- **AI Engine**: Groq (Llama 3.3-70b-versatile) serves as the primary assistant, though frontend branding refers to "Gemini" for consistency with its civic data source.
- **Data Source**: Google Civic Information API for official voter information and polling place lookups.
- **Architecture**:
  - **Proxy Pattern**: To protect API keys, all client-side requests are proxied through serverless functions in the `api/` directory.
  - **Development Proxy**: A local Express server (`server.js`) facilitates API testing during local development.
  - **Deployment**: Optimized for Vercel with serverless function support.

## Key Technologies

- **React & Vite**: Core frontend framework and build tool.
- **Groq API**: High-performance AI inference for the Chat Assistant.
- **Google Civic Information API**: The source of truth for election dates and voter data.
- **Framer Motion**: Advanced animations and micro-interactions.
- **Express**: Local development proxy for serverless functions.

## Building and Running

### Prerequisites
- Node.js (v18+)
- API Keys: `GROQ_API_KEY` and `GOOGLE_CIVIC_API_KEY`.

### Local Development
1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Setup**:
    Create a `.env` file in the root directory:
    ```env
    GROQ_API_KEY=your_groq_key_here
    GOOGLE_CIVIC_API_KEY=your_google_civic_key_here
    ```
3.  **Start API Proxy**:
    ```bash
    npm run dev:api
    ```
    This starts the local Express server on `http://localhost:3001`.
4.  **Start Frontend**:
    ```bash
    npm run dev
    ```
    This starts the Vite development server on `http://localhost:5173`.

### Other Commands
- **Build**: `npm run build` (Outputs to `dist/`)
- **Lint**: `npm run lint`
- **Testing**: `npm run test` (Note: Vitest is configured, but no test files are currently present in the codebase).

## Development Conventions

### Security & API Keys
- **NEVER** expose API keys in the frontend. All external API calls MUST be routed through the `api/` directory.
- Use the `src/api/` utilities (`gemini.js`, `civic.js`) to interact with the proxy endpoints.

### Coding Style
- **Components**: Use functional components with hooks.
- **Styling**: Prefer custom CSS in `src/index.css`. The project uses a "glassmorphism" aesthetic with dark gradients.
- **Non-Partisanship**: The AI assistant (`api/chat.js`) has a strict `SYSTEM_PROMPT` to maintain non-partisanship. Any updates to the AI behavior should respect these guardrails.

### Project Structure
- `api/`: Serverless functions (Vercel compatible).
- `src/components/`: Reusable React components.
- `src/api/`: Frontend-side API fetchers that call the serverless proxy.
- `public/`: Static assets like icons and favicons.
