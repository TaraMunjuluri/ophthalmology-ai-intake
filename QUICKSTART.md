# 🚀 Quick Start Guide - Visentia Intake AI

## Prerequisites
- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)

## Setup Steps (2 minutes)

### 1. Environment Configuration
```bash
# The .env.local file is already created. 
# Edit it and add your OpenAI API key:
```

Open `.env.local` and update:
```
OPENAI_API_KEY=sk-... (your actual key)
```

### 2. Start Development Server
```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

## Application Workflow

### 🏠 Landing Page (`/`)
- Overview of Visentia Intake AI
- Feature highlights
- Quick links to start intake

### 📋 Patient Check-In (`/checkin`)
- Collect patient demographics
- Patient type selection (new/returning)
- Appointment type selection
- Review previous visits (if returning patient)

### 💬 AI Intake Interview (`/chat`)
- Natural conversational interface
- AI asks ophthalmology-specific questions
- Real-time responses with typing indicators
- Auto-detects when intake is complete

### ✍️ Clinical Review (`/review`)
- Side-by-side view: Patient responses vs. Clinical note
- Edit Chief Complaint and HPI
- Regenerate option for alternative versions
- Copy to clipboard

### 📤 EMR Integration (`/emr`)
- Three integration options shown:
  1. Direct API (FHIR/HL7)
  2. Structured JSON Export
  3. AI Agent Workflow (conceptual)
- Download clinical data in JSON format

## Key Features

✅ **AI-Powered Intake**
- Uses OpenAI GPT-4 for natural conversation
- Contextually appropriate clinical questions
- Streaming responses

✅ **Clinical Documentation**
- Auto-generates Chief Complaint
- Detailed History of Present Illness
- Editable and regeneratable

✅ **Professional Design**
- Healthcare-grade UI
- Responsive (desktop/tablet)
- Progress indicators
- Smooth animations

✅ **State Management**
- Zustand for centralized state
- Persistent across page navigation
- Easy reset functionality

## Project Structure

```
src/
├── app/                 # Next.js pages & layouts
├── components/          # React components (UI, forms, chat, review)
├── lib/                 # Utilities, store, prompts, mock data
└── public/              # Static assets
```

## Available Commands

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm build

# Start production server
npm start

# Lint code
npm run lint
```

## Testing the App

### 1. Start the dev server
```bash
npm run dev
```

### 2. Open browser
```
http://localhost:3000
```

### 3. Follow the flow:
- Click "Start Patient Intake"
- Fill in check-in form
- Have a natural conversation with AI
- Review and edit the generated notes
- Explore EMR integration options

### 4. Sample Test Data
```
First Name: John
Last Name: Smith
DOB: 1980-05-15
Patient Type: New Patient
Appointment: Comprehensive Eye Exam
```

## Important Configuration

### OpenAI API Setup
1. Get your API key: https://platform.openai.com/api-keys
2. Set usage limits to avoid unexpected charges
3. Add key to `.env.local`

### Model Selection
Current: `gpt-4o-mini` (fast, cost-effective)
Alternative: `gpt-4` (more advanced, higher cost)

To change: Edit `/src/app/api/chat/route.ts` and `/src/app/api/generate-note/route.ts`

## Troubleshooting

### "OpenAI API key not configured"
→ Check `.env.local` file exists and has your key

### Chat not responding
→ Verify API key is valid and has available credits

### Port 3000 already in use
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### Build errors
```bash
npm install              # Reinstall dependencies
npm run build           # Try building again
```

## Next Steps for Production

1. **Authentication**: Add user authentication
2. **Database**: Replace mock data with real patient database
3. **HIPAA Compliance**: Implement encryption and audit logs
4. **EMR Integration**: Connect to actual EMR systems
5. **Analytics**: Add usage tracking and metrics
6. **Monitoring**: Set up error tracking and performance monitoring

## Architecture Highlights

- **Frontend-First**: All sensitive operations should move to secure backend
- **Type-Safe**: Full TypeScript implementation
- **Scalable**: Component-based architecture
- **Accessible**: WCAG 2.1 AA compliant (to be enhanced)
- **Performance**: Optimized with Next.js best practices

## Support & Documentation

- Full documentation: See `README.md`
- TypeScript types: Check `src/lib/store.ts`
- API routes: See `src/app/api/`
- Components: Browse `src/components/`

## Demo Credentials (for testing)

The app includes mock patient data for testing the follow-up patient flow. In production, this would be replaced with real patient records.

---

**Ready to see it in action?**
```bash
npm run dev
```
Then visit: http://localhost:3000

Happy building! 🎉
