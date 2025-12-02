# SQL Mentor

A comprehensive SQL learning platform that helps users progress from beginner to expert level through visual lessons, interactive practice exercises, and AI-powered Q&A.

## Features

### 1. Visual SQL Lessons
- Structured lessons from beginner to expert level
- Rich markdown content with syntax highlighting
- Visual diagrams and examples
- Progressive learning path

### 2. Interactive SQL Practice
- Write and execute SQL queries in the browser
- Real-time query execution using SQL.js
- Automated answer verification
- Sample datasets for practice
- Hints and explanations

### 3. AI-Powered Q&A Forum
- Ask SQL questions and get help
- AI-generated answers using Claude API
- Moderation system for answer approval
- Community voting and tagging

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **SQL Engine**: SQL.js (in-browser SQL execution)
- **AI**: Anthropic Claude API
- **Markdown**: React Markdown with syntax highlighting
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sql-mentor
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure AI features:
   - Copy `.env.example` to `.env.local`
   - Add your Anthropic API key to enable AI-powered answers
   - Get an API key from: https://console.anthropic.com/

```bash
cp .env.example .env.local
# Edit .env.local and add your API key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
sql-mentor/
├── app/                          # Next.js App Router pages
│   ├── lessons/                 # SQL lessons section
│   ├── practice/                # Interactive SQL practice
│   ├── questions/               # Q&A forum
│   └── api/                     # API routes
├── lib/                         # Utility functions and data
│   ├── data/                    # In-memory data stores
│   │   ├── lessons.ts          # Lesson content
│   │   ├── exercises.ts        # Practice exercises
│   │   └── questions.ts        # Q&A data
│   └── sql-executor.ts         # SQL query execution engine
├── types/                       # TypeScript type definitions
└── public/                      # Static assets
```

## Features in Detail

### Lessons Section (`/lessons`)
- Browse all available SQL lessons
- Lessons organized by difficulty level
- Rich markdown rendering with code highlighting
- Navigation between lessons

### Practice Section (`/practice`)
- Interactive SQL editor
- Execute queries against sample data
- Automatic answer verification
- Hint system for guidance
- Visual display of query results

### Q&A Section (`/questions`)
- Post SQL questions
- Generate AI-powered answers
- Approve/moderate answers
- Tag-based organization
- Vote on helpful answers

## API Routes

- `GET /api/exercises/:id` - Get exercise by ID
- `POST /api/execute` - Execute SQL query
- `POST /api/verify` - Verify exercise answer
- `GET /api/questions/:id` - Get question by ID
- `POST /api/questions` - Create new question
- `POST /api/generate-answer` - Generate AI answer
- `POST /api/approve-answer` - Approve an answer

## Deployment to Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables (if using AI features):
   - `ANTHROPIC_API_KEY` - Your Anthropic API key
4. Deploy!

The app will work without the API key, but AI answer generation will show a fallback message.

## Future Enhancements

Potential features to add:
- User authentication and progress tracking
- Persistent database (Vercel Postgres)
- More advanced SQL exercises (JOINs, subqueries, etc.)
- Code editor improvements (autocomplete, formatting)
- User-submitted lessons and exercises
- Gamification (badges, streaks, leaderboards)
- SQL visualization tools
- Export progress reports

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

See LICENSE file for details.

## About

SQL Mentor is an educational platform designed to make learning SQL accessible and engaging through visual lessons, hands-on practice, and community support.
