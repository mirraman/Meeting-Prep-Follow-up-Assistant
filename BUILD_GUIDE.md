## PHASE 2: Mock Data

**Goal**: Create realistic mock data for development

### Step 2.1: Create Mock Meetings

**File**: `lib/pulseMockData.ts`

**What to create**: Export an array of mock meeting objects

**What to include**:

- At least 3-4 sample meetings
- Mix of upcoming and past meetings
- Varying participants
- Some with notes, some without

**Structure hint**:

```typescript
import { Meeting, Email } from "@/types/...";

export const mockMeetings: Meeting[] = [
  {
    id: "1",
    title: "Q4 Planning Session",
    date: "2024-12-20T14:00:00Z",
    participants: ["Alice Johnson", "Bob Smith", "Carol Williams"],
    location: "Conference Room A",
    notes: "Discussion about Q4 goals and resource allocation...",
  },
  // Add 2-3 more meetings
];

export const mockEmails: Email[] = [
  // Create 2-3 sample email threads related to meetings
];

// Helper function to get meeting by ID
export function getMeetingById(id: string): Meeting | undefined {
  return mockMeetings.find((m) => m.id === id);
}

// Helper function to get emails for a meeting
export function getEmailsForMeeting(meetingId: string): Email[] {
  // Return emails related to this meeting
}
```

**Tips**:

- Make the data realistic but simple
- Use consistent date formats (ISO strings work well)
- Create relationships (emails linked to meetings)

---

## PHASE 3: LLM Wrapper

**Goal**: Create a reusable function to call OpenAI

### Step 3.1: Create LLM Helper

**File**: `lib/llm.ts`

**What to create**: Function that calls OpenAI API

**What it should do**:

1. Accept a prompt string
2. Call OpenAI API (or another LLM)
3. Return the response

**Important considerations**:

- You'll need an OpenAI API key (store in environment variable)
- Use `fetch` to call the API
- Handle errors gracefully
- Return JSON-parsed response

**Basic structure**:

```typescript
export async function callLLM(prompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY not configured");
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini", // or gpt-3.5-turbo for cheaper
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
```

**Note**: For now, this returns a string. We'll parse JSON in the API routes.

---

## PHASE 4: API Routes

**Goal**: Create endpoints that generate summaries and follow-ups

### Step 4.1: Summary API Route

**File**: `app/api/summary/route.ts`

**What to create**: Next.js API route handler

**What it should do**:

1. Accept POST request with `{ meetingId: string }`
2. Fetch meeting data (from mock data)
3. Get related emails/notes
4. Create a prompt for the LLM
5. Call LLM
6. Parse response into Summary format
7. Return JSON

**Structure**:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { getMeetingById, getEmailsForMeeting } from "@/lib/pulseMockData";
import { callLLM } from "@/lib/llm";
import { Summary } from "@/types/summary";

export async function POST(request: NextRequest) {
  try {
    const { meetingId } = await request.json();

    // 1. Get meeting data
    const meeting = getMeetingById(meetingId);
    if (!meeting) {
      return NextResponse.json({ error: "Meeting not found" }, { status: 404 });
    }

    // 2. Get related emails
    const emails = getEmailsForMeeting(meetingId);

    // 3. Build prompt
    const prompt = `Generate a meeting summary for: ${meeting.title}
    
Meeting Date: ${meeting.date}
Participants: ${meeting.participants.join(", ")}
${meeting.notes ? `\nNotes:\n${meeting.notes}` : ""}
${
  emails.length > 0
    ? `\nRelated Emails:\n${emails.map((e) => e.body).join("\n\n")}`
    : ""
}

Please provide a summary in the following JSON format:
{
  "context": "Brief context about the meeting",
  "agenda": ["item1", "item2"],
  "keyPoints": ["point1", "point2"],
  "decisions": ["decision1", "decision2"]
}`;

    // 4. Call LLM
    const llmResponse = await callLLM(prompt);

    // 5. Parse JSON from LLM response
    const summary = JSON.parse(llmResponse) as Summary;

    // 6. Return summary
    return NextResponse.json(summary);
  } catch (error) {
    console.error("Error generating summary:", error);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
```

**Key points**:

- Use `NextRequest` and `NextResponse` from Next.js
- Handle errors with try/catch
- Return proper HTTP status codes
- Parse LLM response as JSON

---

### Step 4.2: Follow-Up API Route

**File**: `app/api/followup/route.ts`

**What to create**: Similar structure to summary route

**What it should do**:

1. Accept POST with `{ meetingId: string }`
2. Get meeting and related data
3. Create prompt asking for tasks and email draft
4. Call LLM
5. Parse and return `FollowUpResponse`

**The prompt should ask for**:

- List of actionable tasks
- A follow-up email draft

**Return format** (from README):

```json
{
  "tasks": ["task1", "task2"],
  "followupEmail": "email content here"
}
```

**Structure is similar to summary route, but prompt focuses on**:

- Extracting actionable items
- Creating a professional follow-up email

---

## PHASE 5: UI Components

**Goal**: Build reusable React components

### Step 5.1: ActionButton Component

**File**: `components/ActionButton.tsx`

**What to create**: A button component for triggering actions

**Props it should accept**:

- `onClick`: function to call when clicked
- `loading`?: boolean (show loading state)
- `children`: button text
- `variant`?: 'primary' | 'secondary' (optional styling)

**Basic structure**:

```typescript
interface ActionButtonProps {
  onClick: () => void;
  loading?: boolean;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function ActionButton({
  onClick,
  loading = false,
  children,
  variant = "primary",
}: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`px-4 py-2 rounded ... ${loading ? "opacity-50" : ""}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
```

**Tips**:

- Use Tailwind CSS classes (already configured)
- Handle disabled state when loading
- Make it visually appealing

---

### Step 5.2: MeetingCard Component

**File**: `components/MeetingCard.tsx`

**What to create**: Card component to display meeting preview

**Props**:

- `meeting`: Meeting object
- `onGenerateSummary`?: function
- `onGenerateFollowUp`?: function

**What to display**:

- Meeting title
- Date/time (formatted nicely)
- Participants list
- Location (if available)
- Action buttons

**Structure hint**:

```typescript
import { Meeting } from "@/types/meeting";
import ActionButton from "./ActionButton";

interface MeetingCardProps {
  meeting: Meeting;
  onGenerateSummary?: () => void;
  onGenerateFollowUp?: () => void;
}

export default function MeetingCard({
  meeting,
  onGenerateSummary,
  onGenerateFollowUp,
}: MeetingCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <h3 className="text-xl font-semibold">{meeting.title}</h3>
      <p className="text-gray-600">{/* format date */}</p>
      <p>Participants: {meeting.participants.join(", ")}</p>
      {/* Action buttons */}
    </div>
  );
}
```

**Date formatting tip**: Use `new Date(meeting.date).toLocaleString()`

---

### Step 5.3: SummaryCard Component

**File**: `components/SummaryCard.tsx`

**What to create**: Component to display generated summary

**Props**:

- `summary`: Summary object

**What to display**:

- Context section
- Agenda (as a list)
- Key Points (as a list)
- Decisions (as a list)

**Structure**:

```typescript
import { Summary } from "@/types/summary";

interface SummaryCardProps {
  summary: Summary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-xl font-semibold mb-4">Meeting Summary</h3>

      <section className="mb-4">
        <h4 className="font-medium">Context</h4>
        <p>{summary.context}</p>
      </section>

      <section className="mb-4">
        <h4 className="font-medium">Agenda</h4>
        <ul className="list-disc list-inside">
          {summary.agenda.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Similar sections for keyPoints and decisions */}
    </div>
  );
}
```

---

## PHASE 6: Pages

**Goal**: Create the main UI pages

### Step 6.1: Landing Page

**File**: `app/page.tsx`

**What to create**: Homepage that lists all meetings

**What it should do**:

1. Import mock meetings
2. Display them in a grid/list using MeetingCard
3. Allow navigation to individual meeting pages

**Structure**:

```typescript
import { mockMeetings } from "@/lib/pulseMockData";
import MeetingCard from "@/components/MeetingCard";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Upcoming Meetings</h1>

      <div className="grid gap-4">
        {mockMeetings.map((meeting) => (
          <Link key={meeting.id} href={`/meetings/${meeting.id}`}>
            <MeetingCard meeting={meeting} />
          </Link>
        ))}
      </div>
    </main>
  );
}
```

**Tips**:

- Use Next.js `Link` component for navigation
- Make cards clickable to navigate to detail page

---

### Step 6.2: Individual Meeting Page

**File**: `app/meetings/[id]/page.tsx`

**What to create**: Dynamic page showing single meeting details

**What it should do**:

1. Get meeting ID from URL params
2. Fetch meeting data
3. Display meeting details
4. Show buttons to generate summary/follow-up
5. Display generated summary/follow-up when available
6. Handle loading and error states

**Structure**:

```typescript
"use client"; // Need client component for state/interactivity

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { getMeetingById } from "@/lib/pulseMockData";
import { Meeting } from "@/types/meeting";
import { Summary } from "@/types/summary";
import { FollowUpResponse } from "@/types/email";
import MeetingCard from "@/components/MeetingCard";
import SummaryCard from "@/components/SummaryCard";
import ActionButton from "@/components/ActionButton";

export default function MeetingPage() {
  const params = useParams();
  const meetingId = params.id as string;

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [followUp, setFollowUp] = useState<FollowUpResponse | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingFollowUp, setLoadingFollowUp] = useState(false);

  useEffect(() => {
    const foundMeeting = getMeetingById(meetingId);
    setMeeting(foundMeeting || null);
  }, [meetingId]);

  const handleGenerateSummary = async () => {
    setLoadingSummary(true);
    try {
      const response = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId }),
      });
      const data = await response.json();
      setSummary(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleGenerateFollowUp = async () => {
    // Similar to handleGenerateSummary but call /api/followup
  };

  if (!meeting) {
    return <div>Meeting not found</div>;
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">{meeting.title}</h1>

      <div className="space-y-6">
        <MeetingCard meeting={meeting} />

        <div className="flex gap-4">
          <ActionButton
            onClick={handleGenerateSummary}
            loading={loadingSummary}
          >
            Generate Summary
          </ActionButton>

          <ActionButton
            onClick={handleGenerateFollowUp}
            loading={loadingFollowUp}
          >
            Generate Follow-Up
          </ActionButton>
        </div>

        {summary && <SummaryCard summary={summary} />}

        {followUp && (
          <div className="border rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-4">Tasks</h3>
            <ul className="list-disc list-inside mb-4">
              {followUp.tasks.map((task, i) => (
                <li key={i}>{task}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold mb-4">Follow-Up Email</h3>
            <pre className="whitespace-pre-wrap">{followUp.followupEmail}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
```

**Key points**:

- Use `'use client'` directive for interactive components
- Use `useParams()` to get dynamic route params
- Manage state for loading, data, and errors
- Make API calls from the client

---

## PHASE 7: Environment Setup

**Goal**: Configure environment variables

### Step 7.1: Create .env.local

**File**: `.env.local` (create this in root directory)

**What to add**:

```
OPENAI_API_KEY=your_api_key_here
```

**Important**:

- Never commit this file to git
- Add `.env.local` to `.gitignore`
- Get your API key from https://platform.openai.com/api-keys

---

## PHASE 8: Polish & Testing

**Goals**:

1. Test all features end-to-end
2. Add error handling
3. Improve UI/UX
4. Handle edge cases

### Things to check:

- [ ] All API routes handle errors gracefully
- [ ] Loading states work correctly
- [ ] Date formatting looks good
- [ ] Components are responsive
- [ ] LLM responses parse correctly (may need JSON cleanup)
- [ ] Empty states (no meetings, no summary yet, etc.)

---

## BUILDING ORDER RECOMMENDATION

I recommend building in this order:

1. **Types** (Phase 1) - Foundation first
2. **Mock Data** (Phase 2) - So you have data to work with
3. **LLM Wrapper** (Phase 3) - Core functionality
4. **One API Route** (Phase 4.1) - Test summary route
5. **Basic UI Components** (Phase 5) - See data visually
6. **Landing Page** (Phase 6.1) - List meetings
7. **Meeting Detail Page** (Phase 6.2) - Full flow
8. **Second API Route** (Phase 4.2) - Complete features
9. **Polish** (Phase 8) - Refine everything

---

## COMMON GOTCHAS & TIPS

### LLM JSON Parsing

LLMs sometimes return markdown-wrapped JSON. You might need to extract JSON from:

````
```json
{ ... }
````

```
Consider adding JSON extraction logic.

### Error Handling
Always wrap API calls in try/catch and show user-friendly error messages.

### Loading States
Disable buttons and show loading indicators during API calls.

### Type Safety
Use TypeScript types everywhere - they'll catch errors early.

### Next.js App Router
Remember: `page.tsx` files are server components by default. Use `'use client'` when you need hooks, state, or event handlers.

---

## NEXT STEPS

Start with **Phase 1: Type Definitions**. Once you've completed a phase, let me know and I'll guide you through the next one!

Good luck! Feel free to ask questions as you build.

```
