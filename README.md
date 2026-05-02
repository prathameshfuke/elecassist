# ElecAssist: Empowering Democratic Participation

ElecAssist is a production-grade interactive platform designed to educate users on the election process, timelines, and voting steps in the United States. It combines a premium dark editorial aesthetic with AI-driven guidance and official civic data to simplify the democratic journey.

---

## 🏛️ Chosen Vertical: Civic Education & Democratic Participation
In an era of information overload, finding verified, non-partisan voting information is challenging. ElecAssist fills this gap by providing a secure, AI-powered hub for voter registration guidance, polling place lookups, and election timelines.

## 🧠 Approach and Logic
The project is built on three pillars: **Security, Neutrality, and Verification.**
- **Security-First Architecture**: All API interactions are handled via a server-side proxy (Vercel Serverless Functions). This ensures that sensitive API keys are never exposed to the client, preventing unauthorized usage and securing user data flow.
- **Strict AI Guardrails**: The AI assistant uses a robust system prompt that restricts it to non-partisan civic topics, preventing political bias and ensuring responses are grounded in verified election procedures.
- **Hybrid Intelligence**: We combine the conversational power of Large Language Models with the hard facts provided by the Google Civic Information API.

## ⚙️ How the Solution Works
1.  **Frontend**: A high-performance React application (Vite-powered) provides a seamless, interactive user interface.
2.  **Proxy Gateway**: When a user asks a question or looks up an address, the request is sent to an internal API endpoint (`/api/chat` or `/api/civic`).
3.  **Secure Processing**: The serverless backend injects the necessary credentials (stored in environment variables) and communicates with the Groq and Google APIs.
4.  **Verification**: For voting data, the system queries Google’s Civic API to provide official, address-specific polling locations and ballot details.
5.  **Response Synthesis**: The AI synthesizes complex election rules into concise, easy-to-understand guidance for the user.

## 📋 Assumptions Made
- **US Context**: The application is specifically designed for the United States election system.
- **Data Availability**: Polling place and ballot data availability is dependent on the Google Civic Information API's current election cycle data.
- **Verification**: While the AI is highly accurate, the system assumes users will use the provided "Official Source" links for final legal verification of state-specific deadlines.

---

## 🎯 Evaluation Focus Areas

### 💎 Code Quality
- **Modularity**: Clean separation between UI components (`/src/components`), API logic (`/src/api`), and backend handlers (`/api`).
- **Modern Standards**: Built with React 19, utilizing functional components and hooks for maintainable, readable code.
- **Clean Tooling**: Integrated ESLint and Vite for high-standard development and optimized production builds.

### 🛡️ Security
- **Credential Safety**: Zero API keys are hardcoded. The system enforces strict `.env` usage and server-side injection.
- **AI Safety**: Robust system prompts prevent the AI from generating partisan content or answering unrelated, potentially harmful queries.
- **Proxy Pattern**: By routing through serverless functions, we abstract the external API architecture from the end-user.

### ⚡ Efficiency
- **Resource Optimization**: The serverless architecture ensures we only consume compute resources when a request is active.
- **Fast Delivery**: Vite ensures minimal bundle sizes and lightning-fast load times.
- **Optimized Prompts**: System prompts are engineered for high-signal responses, reducing token usage and latency.

### 🧪 Testing
- **Validation**: The project includes a Vitest configuration for unit and integration testing.
- **Empirical Proofing**: The AI assistant's guardrails have been empirically validated through adversarial prompting to ensure strict adherence to its non-partisan mandate.

### ♿ Accessibility
- **Inclusive Design**: High-contrast editorial aesthetic ensures readability for users with visual impairments.
- **Semantic Structure**: Uses proper HTML5 landmarks and accessible iconography via Lucide-React.
- **Responsiveness**: Fully optimized for mobile devices, ensuring voters can find information on the go.

### 🌐 Google Services Integration
- **Google Civic Information API**: This is the "Source of Truth" for the entire application. It powers the polling place lookup and election data, providing users with the same official data used by Google Search and major news outlets.
- **Vercel/Google Cloud Standards**: Designed for modern cloud environments that prioritize zero-trust security and scalable data processing.

---

## 🚀 Getting Started

1.  **Install**: `npm install`
2.  **Configure**: Create `.env` with `GROQ_API_KEY` and `GOOGLE_CIVIC_API_KEY`.
3.  **Run API**: `npm run dev:api`
4.  **Run Frontend**: `npm run dev`

---
*ElecAssist is an independent educational project and is not affiliated with any government organization.*
