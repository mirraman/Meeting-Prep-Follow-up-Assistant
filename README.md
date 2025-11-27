## Purpose

** Demonstrate how Pulse could automatically prepare users for meetings and help them perform follow-up actions — reducing context switching and manual effort. **

## Core Features

- Fetch upcoming meetings

- Generate meeting summaries

- Extract tasks from discussions

- Generate follow-up email drafts

- Simple UI to interact with everything

## Data Sources

** For this MVP: **

- mock meetings

- mock email threads

- mock notes


## API Routes
```/api/summary```

Input: ```{ meetingId }```
Output:
```
{
  context: string,
  agenda: string[],
  keyPoints: string[],
  decisions: string[],
}
```
```/api/followup```

Input: ```{ meetingId }```
Output:
```
{
  tasks: string[],
  followupEmail: string
}
```
## UI Components

- MeetingCard → preview meeting + buttons

- SummaryCard → shows summary

- ActionButton → generate summary/follow-up

- MeetingPage → detailed view

## Clean System Diagram
[User]  
   |
   v
[Next.js Frontend]
   |
   |---(POST) /api/summary ---> [LLM Wrapper] ---> [OpenAI API]
   |                                   |
   |                                   v
   |                            [Generated Summary]
   |
   |---(POST) /api/followup --> [LLM Wrapper] ---> [OpenAI API]
                                       |
                                       v
                              [Tasks + Email Draft]
   |
   v
[UI displays results]