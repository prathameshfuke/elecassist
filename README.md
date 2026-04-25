# ElecAssist

![ElecAssist Banner](public/images/banner.png)

ElecAssist is a production-grade interactive platform designed to educate users on the election process, timelines, and voting steps in the United States. It combines modern design with powerful AI capabilities to provide a seamless civic education experience.

## Overview

The application serves as a comprehensive guide for voters, offering real-time information through a secure and private architecture. It leverages the Groq Llama 3.3 model for intelligent conversation and the Google Civic Information API for official election data.

## Key Features

- **Interactive AI Assistant**: A dedicated chat interface that answers questions about voting registration, eligibility, and the democratic process. It includes strict guardrails to ensure non-partisan and focused responses.
- **Polling Place Lookup**: Integrated search functionality that connects users with their official polling locations and ballot information using verified data.
- **Voter Roadmap**: A visual guide and timeline that simplifies the journey from registration to casting a ballot.
- **Secure Architecture**: A proxy-based backend system that ensures all API keys remain server-side and are never exposed to the client browser.

## Technology Stack

- **Frontend**: React with Vite for a fast and responsive user experience.
- **Styling**: Custom CSS with a premium dark editorial aesthetic and glassmorphism elements.
- **AI Engine**: Groq API (Llama 3.3) for high-performance natural language processing.
- **Data Source**: Google Civic Information API for official voter data.
- **Deployment**: Configured for Vercel with integrated Serverless Functions.

## Installation and Local Development

To run this project locally, follow these steps:

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your API keys (refer to `.env.example`).
4. Start the local API server and the frontend:
   ```bash
   npm run dev:api
   npm run dev
   ```

## Security and Deployment

The application is architected to prioritize security. API keys are handled exclusively through serverless functions located in the /api directory. When deploying to platforms like Vercel, ensure that the environment variables (GROQ_API_KEY and GOOGLE_CIVIC_API_KEY) are configured in the dashboard rather than in the source code.

## Disclaimer

ElecAssist is an educational tool and is not affiliated with any government organization. Always verify specific state-level voting requirements through official Secretary of State websites.
