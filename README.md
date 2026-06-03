# Visentia Intake AI

An AI-powered ophthalmology patient intake system that transforms front-desk workflows into clinical documentation in minutes.

## Overview

Visentia Intake AI is a polished MVP web application designed to automate patient intake for ophthalmology practices. It replaces traditional history-taking processes with an AI-guided conversational experience that generates structured clinical documentation ready for EMR integration.

## Features

- **AI-Powered Intake**: Conversational interview using GPT-4 that feels natural and empathetic
- **Automated Documentation**: Generates Chief Complaint and History of Present Illness in seconds
- **Clinical Review**: Side-by-side comparison of patient responses and generated notes with editing capabilities
- **EMR Integration Options**: 
  - Direct API (FHIR/HL7)
  - Structured JSON Export
  - AI Agent Workflow (conceptual)
- **Follow-Up Patient Support**: Review and pull forward previous visit information
- **Responsive Design**: Optimized for desktop and tablet

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Custom UI components (no external component library)
- **State Management**: Zustand
- **AI Integration**: OpenAI API
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   cd visentia-intake-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-...your-key...
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── page.tsx           # Landing page
│   ├── checkin/           # Patient check-in page
│   ├── chat/              # AI conversation page
│   ├── review/            # Clinical note review page
│   ├── emr/               # EMR integration options page
│   └── api/               # API routes
│       ├── chat/          # Chat endpoint
│       └── generate-note/ # Clinical note generation endpoint
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── Modal.tsx
│   ├── layout/            # Layout components
│   │   └── Header.tsx
│   ├── forms/             # Form components
│   │   └── CheckInForm.tsx
│   ├── chat/              # Chat interface
│   │   └── ChatInterface.tsx
│   └── review/            # Review components
│       └── ClinicalReview.tsx
├── lib/
│   ├── store.ts           # Zustand store
│   ├── prompts.ts         # AI prompts
│   ├── mockData.ts        # Mock patient data
│   └── utils.ts           # Utility functions
└── public/                # Static assets

```

## User Flow

### Step 1: Patient Check-In
- Patient enters: First Name, Last Name, DOB, Patient Type, Appointment Type
- If returning patient: Option to review and pull forward previous visit data

### Step 2: AI Intake Conversation
- Natural conversational interface
- AI asks focused ophthalmology questions
- Real-time streaming responses
- Typing indicators and smooth animations

### Step 3: Clinical Review
- Side-by-side view: Patient responses vs. Generated clinical note
- Edit capability for both Chief Complaint and HPI
- Regenerate option for alternative versions
- Copy to clipboard functionality

### Step 4: EMR Integration
- Display three integration options
- JSON export with download capability
- Conceptual overview of AI agent workflow
- Option to start new intake

## Key Components

### ChatInterface
Handles the conversational intake with:
- Auto-scroll to latest message
- Typing indicators
- Error handling
- Auto-completion detection

### ClinicalReview
Manages the review and editing of clinical notes:
- Edit mode for inline modifications
- Regenerate functionality
- Copy to clipboard
- Comparison view

### CheckInForm
Patient demographic collection with:
- Form validation
- Error display
- Conditional patient type questions
- Appointment type selection

## API Endpoints

### POST /api/chat
Handles conversational messages with OpenAI.

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "systemPrompt": "..."
}
```

**Response:**
```json
{
  "message": "...",
  "isComplete": false
}
```

### POST /api/generate-note
Generates clinical documentation from conversation.

**Request:**
```json
{
  "prompt": "...",
  "patientName": "..."
}
```

**Response:**
```json
{
  "chiefComplaint": "...",
  "hpi": "...",
  "raw": "..."
}
```

## Styling & Design

- **Color Scheme**: Professional healthcare blue (#0066CC) with white interface
- **Spacing**: Consistent 8px grid system
- **Typography**: System fonts for optimal performance
- **Accessibility**: WCAG 2.1 AA compliant
- **Responsive**: Mobile-first approach with breakpoints at 640px, 1024px

## State Management

Uses Zustand for centralized state:
- Patient demographics
- Chat messages
- Clinical notes
- UI state (current step, loading states)
- Completion status

## Mock Data

The application includes mock data for:
- Previous patient visits (for follow-up patients)
- Appointment types
- Default system prompts

In production, this would be replaced with real patient database queries.

## Error Handling

- API error handling with user-friendly messages
- Validation on all forms
- Graceful fallbacks for failed API calls
- Network error recovery

## Performance Optimizations

- Code splitting via Next.js
- Optimized image loading
- CSS-in-JS with Tailwind for minimal bundle size
- Client components only where needed
- Efficient state updates with Zustand

## Future Enhancements

- **Advanced AI**: Multi-modal inputs (voice, images)
- **Enhanced EMR Integration**: Direct integrations with major EMR systems
- **Analytics Dashboard**: Intake completion metrics, AI confidence scores
- **Customization**: Configurable intake questions per practice
- **Security**: HIPAA compliance, encryption, audit logging
- **Localization**: Multi-language support
- **Mobile App**: Native iOS/Android applications

## Production Checklist

- [ ] Configure production OpenAI API settings
- [ ] Set up HIPAA compliance measures
- [ ] Implement proper error logging
- [ ] Add analytics tracking
- [ ] Configure CDN for assets
- [ ] Set up automated backups
- [ ] Implement rate limiting
- [ ] Add authentication/authorization
- [ ] Security audit and penetration testing
- [ ] HIPAA Business Associate Agreement

## Troubleshooting

### OpenAI API Key Issues
Ensure your API key is set in `.env.local` and has proper permissions.

### Chat not responding
Check that the OpenAI API key is valid and has available credits.

### State not persisting
Note: This app uses in-memory Zustand state. For production, implement persistent storage or a backend database.

## Support & Contact

For questions or support, contact: hello@visentia.ai

## License

Proprietary - All rights reserved

---

**Built with ❤️ for modern healthcare**
