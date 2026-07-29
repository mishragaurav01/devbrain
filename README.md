# DevBrain - Project Foundation

## Project Overview

DevBrain is built upon a robust, scalable backend architecture tailored specifically for a feature-based development approach. This foundation implements the necessary directory structures, configuration standards, reusable logic (logger, errors, databases), and environment integrations that pave the way for later packages, including APIs and complex domain logic.

## Tech Stack

- **Next.js 15 (App Router)** - Web framework
- **TypeScript** - Strongly typed programming language
- **Mongoose** - Object Data Modeling (ODM) for Node.js/MongoDB
- **Zod** - Environment and schema validation
- **Tailwind CSS & PostCSS** - Utility-first CSS framework
- **Prettier & ESLint** - Code formatting and static analysis
- **Husky & lint-staged** - Pre-commit Git hooks for ensuring commit quality

## Folder Structure

```
src/
├── app/               # Next.js App Router root
├── components/        # Reusable React components
├── config/            # System configurations and Zod environment validations
├── constants/         # Static global variables and constants
├── features/          # Feature-driven modules carrying specific business logic
├── hooks/             # Custom React hooks
├── lib/
│   ├── database/    # Mongoose connection and caching
│   ├── logger/      # Reusable built-in basic logger
│   ├── responses/   # Standardized API response wrappers
│   ├── errors/      # Application Error hierarchy
│   └── validation/  # Zod validation helpers and reusable types
├── models/            # Mongoose business models (to be implemented)
├── prompts/           # Prompts and LLM templates (to be implemented)
├── services/          # Abstracted services & integrations
├── styles/            # Tailored Global stylesheets
├── types/             # Global generic type declarations
├── utils/             # Lightweight pure functions and utilities
└── index.ts           # Central Barrel Export
```

## Installation

1. Clone the repository
2. Ensure you are using at least Node v18+
3. Run `npm install` inside the project root `devbrain/`

## Development Setup

1. Copy the `.env.example` file and create a `.env` in the root menu.
   ```
   cp .env.example .env
   ```
2. Replace local values in `.env` based on your setup. Do not push `.env` to version control!
3. Pre-commit hooks will automatically attach using Husky via `npm run prepare` (which sets up on `install`).

## Environment Variables

- `NODE_ENV`: The node environment (`development`, `production`, `test`).
- `PORT`: Server port (default: 3000).
- `MONGODB_URI`: The standard MongoDB URI to reach the database instance.

## Available Scripts

- `npm run dev` - Starts the Next.js development server
- `npm run build` - Produces a production-ready Webpack/Turbopack build
- `npm run start` - Starts the production Node.js server
- `npm run lint` - Triggers ESLint across standard file extensions
- `npm run type-check` - Performs a compilation check without emitting files (`tsc --noEmit`)
- `npm run prepare` - Prepares and installs locally specified git hooks

## Development Workflow

When contributing to `devbrain`:

1. Use feature branch development (`feature/<your-feature>`).
2. When creating a commit, `pre-commit` hooks automatically trigger linting (`eslint`), formatting (`prettier`), and type-checking across staged files via `lint-staged`.
3. If an error persists in the logs, correct it before re-committing; bypassing the hook is highly discouraged.
4. Adhere to **SOLID Principles** & **Clean Architecture**, extracting utilities or independent logic into `src/utils` or `src/lib`. Feature-dependent layers must reside within `src/features`.
