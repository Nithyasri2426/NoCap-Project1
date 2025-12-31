# NoCap - AI Image Detection Platform

## Overview

NoCap is a web application that analyzes images to detect AI-generated content, morphing attacks, and verify image authenticity. Users upload images which are analyzed using OpenAI's vision API (GPT-4o) to determine the probability that an image is AI-generated, along with detailed metadata extraction and morphing detection results.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite with HMR support
- **Animations**: Framer Motion for page transitions and UI animations
- **Charts**: Recharts for visualizing confidence scores

The frontend follows a page-based structure with shared components. Key pages include Home (landing), Upload (drag-and-drop image upload), Results (analysis display with PDF export), and Guide (user documentation).

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **AI Integration**: OpenAI API (GPT-4o) for image analysis via vision capabilities
- **File Handling**: Base64 image encoding for transmission

The server handles image analysis requests by sending images to OpenAI's vision model and parsing structured JSON responses containing AI probability scores, verdicts, and detailed analysis.

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts`
- **Main Tables**: 
  - `scans` - Stores analysis results including imageUrl, fileName, aiProbability, verdict, morphDetails (JSON), and metadata (JSON)
  - `conversations` and `messages` - Chat functionality tables (from replit integrations)
- **Migrations**: Drizzle Kit with `db:push` command

### Code Organization
```
├── client/src/          # React frontend
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route-based pages
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities and query client
├── server/              # Express backend
│   ├── routes.ts        # API endpoint handlers
│   ├── storage.ts       # Database abstraction layer
│   └── replit_integrations/  # Pre-built AI integration utilities
├── shared/              # Shared types and schemas
│   ├── schema.ts        # Drizzle database schema
│   └── routes.ts        # API route definitions with Zod
└── migrations/          # Database migration files
```

### Key Design Decisions

**Monorepo Structure**: Client and server share TypeScript types and validation schemas from the `shared/` directory, ensuring type safety across the stack.

**Base64 Image Transfer**: Images are converted to base64 on the client before upload, avoiding file storage complexity while enabling direct OpenAI API integration.

**JSON Storage for Complex Data**: Morph details and metadata are stored as JSON columns, providing flexibility for varied analysis results without schema changes.

## External Dependencies

### AI Services
- **OpenAI API**: GPT-4o model for image analysis. Requires `OPENAI_API_KEY` environment variable. Analyzes images to determine AI generation probability and identify source tools.

### Database
- **PostgreSQL**: Primary database. Requires `DATABASE_URL` environment variable. Used with Drizzle ORM for type-safe queries.

### Third-Party Libraries (Key)
- **jsPDF + jspdf-autotable**: PDF report generation for analysis results
- **react-dropzone**: Drag-and-drop file upload interface
- **OpenAI SDK**: Official client for OpenAI API integration

### Replit Integrations
The project includes pre-built Replit integration modules in `server/replit_integrations/`:
- **batch**: Batch processing utilities with rate limiting
- **chat**: Conversation management with streaming responses
- **image**: Image generation endpoints using gpt-image-1 model