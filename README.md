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

## Architecture Overview

The system strictly adheres to Clean Architecture and SOLID principles.

- **Domain/Features Layer**: Contains feature-specific business logic (`src/features`).
- **Data Layer**: Database configuration and Mongoose connections (`src/lib/database`).
- **Shared Layer**: Reusable boundaries such as standard responses (`src/lib/responses`), logging (`src/lib/logger`), explicit application errors (`src/lib/errors`), and shared validation helpers (`src/lib/validation`).
  Modules expose `index.ts` (barrel exports) to keep imports minimal and organized. Magic numbers and nested literals are moved into cleanly segregated constants under `src/constants/`.

## Feature Module Philosophy

Rather than building globally scattered `Controllers`, `Services`, and `Routes`, this project follows a feature-centric structure inside `src/features/`.

- Every feature must be cohesive and highly encapsulated.
- Cross-feature calls should rely on decoupled service boundaries or abstract integrations, mapped from explicit system-wide responses.
- Reusability happens only dynamically through abstracted code stored in `src/utils/` and `src/lib/`.

## Branch Strategy

- `main` - Highly protected. Never commit here directly.
- `feature/<name>` - Used for adding brand-new components or systems.
- `bugfix/<name>` - Used for fixing localized bugs.
- `hotfix/<name>` - Urgent fixes responding sequentially to critical application errors.

## Development Workflow

1. Cut a branch from `main` using the appropriate prefix (`feature/`, `bugfix/`).
2. Adhere rigorously to the **Feature Module Philosophy** & **Architecture Overview**.
3. Format edits using `npm run prettier --write .` locally.
4. Execute `npm run type-check` to identify type violations.
5. Create a descriptive commit. Husky git hooks trigger `lint-staged` implicitly to ensure compliance.
6. Submit a PR against `main`.

## Contribution Guide

1. **Do not use magic numbers:** Import pre-defined constraints natively via `src/constants/status.ts`, `app.ts` as needed.
2. **Handle Errors Responsibly:** Never throw random error strings. Instead, leverage `ValidationError`, `NotFoundError`, etc., via the `AppError` base core from `src/lib/errors`.
3. **Strict Typography Responses:** Rely on standard wrappers built into `successResponse` and `errorResponse` within APIs to preserve uniformity.
4. **Environment Mutations:** For any `.env` addition, reflect the required key within the Zod schema housed inside `src/config/env.ts` immediately.

## Domain Events (Future)

_(TODO: Introduce Event-Driven Architecture)_
Event dispatchers should eventually be triggered downstream from Repository bounds. Models and repositories currently operate strictly synchronously but are conceptually isolated to embrace pub/sub models without structural redesign constraints.

Future events to be integrated via Event Bus:

- `ProblemCreated`
- `ProblemUpdated`
- `ProblemArchived`
- `ProblemDeleted`
- `AIGenerationCompleted`
