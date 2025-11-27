import { Meeting, Email } from '@/types/index';

export const mockMeetings: Meeting[] = [
	{
		id: '1',
		title: 'Product Launch Strategy - Mobile App Release',
		date: '2025-01-15T14:00:00Z',
		participants: ['Sarah Chen', 'Michael Lester', 'Emily Park', 'David Kim'],
		location: 'Conference Room A',
		notes: `Key discussion points:
- Target launch date: March 1st, 2025
- Marketing budget approved: $150,000 for Q1
- Need to finalize app store listings by February 15th
- Beta testing phase begins January 25th
- Decided to focus on iOS first, Android release 2 weeks later
- Need to coordinate with PR team for press release
- Discussed user feedback from focus groups - concerns about onboarding flow
- Action items: David to review analytics dashboard, Emily to prepare marketing materials, Michael to schedule beta tester interviews`
	},
	{
		id: '2',
		title: 'Client Presentation - Acme Corp Proposal',
		date: '2025-01-18T10:00:00Z',
		participants: ['Jennifer Martinez', 'Robert Taylor', 'Lisa Anderson'],
		location: 'Zoom Meeting',
		notes: `Meeting notes:
- Presentation scheduled for January 25th at 2:00 PM
- Client requested custom solution for their inventory management
- Proposed pricing: $85,000 initial implementation + $12,000/month maintenance
- Need to highlight our success with similar clients (TechCorp, Global Logistics)
- Robert will handle technical demo, Jennifer will present case studies
- Client has concerns about integration with their existing ERP system
- Agreed to provide detailed implementation timeline by January 22nd
- Decision: Offer 30-day free trial period to address their concerns
- Next steps: Prepare comparison matrix with competitor solutions`
	},
	{
		id: '3',
		title: 'Sprint Retrospective - Engineering Team',
		date: '2025-01-20T16:00:00Z',
		participants: ['Alex Thompson', 'Maria Garcia', 'James Wilson', 'Priya Patel'],
		location: 'Conference Room B',
		notes: `Retrospective summary:
What went well:
- Successfully shipped 3 major features ahead of schedule
- Code review process improved - average review time reduced by 40%
- Great collaboration between frontend and backend teams

What didn't go well:
- Database migration took longer than expected due to legacy data issues
- Some team members felt overworked during the last week
- Communication gaps between remote and on-site team members

Action items:
- Implement better sprint planning to avoid last-minute rushes
- Schedule regular sync meetings for remote team members
- Allocate time for technical debt reduction in next sprint
- Maria to research better tools for remote collaboration
- Need to improve documentation for new team members`
	},
	{
		id: '4',
		title: 'Budget Review & Resource Allocation Q1',
		date: '2025-01-22T13:00:00Z',
		participants: ['Patricia Lee', 'Thomas Brown', 'Amanda White', 'Christopher Jones'],
		location: 'Conference Room C',
		notes: `Budget review highlights:
- Q1 budget: $2.5M approved
- Marketing: $450K (18% of budget) - slightly over last quarter
- Engineering: $1.2M (48%) - hiring 2 new developers approved
- Sales: $380K (15%) - new commission structure discussed
- Operations: $320K (13%) - office expansion on hold
- R&D: $150K (6%) - new product research initiative

Decisions made:
- Approved hiring for engineering roles (budget allocated)
- Postponed office expansion to Q2
- Increased marketing spend by 5% for new product launch
- All departments to submit detailed expense reports by January 30th
- Next review scheduled for February 15th to track spending`
	},
]

export const mockEmails: Email[] = [
	{
		id: '1',
		meetingId: '1',
		subject: 'Re: Product Launch Strategy - Mobile App Release',
		from: 'Sarah Chen',
		to: ['Michael Lester', 'Emily Park', 'David Kim'],
		body: `Hi team,

I'm scheduling our Product Launch Strategy meeting for January 15th at 2:00 PM in Conference Room A.

We need to finalize:
1. Launch timeline and milestones
2. Marketing budget allocation
3. Beta testing schedule
4. App store optimization strategy
5. PR and press release coordination

Please come prepared with:
- Updated timelines from your respective teams
- Budget requests/proposals
- Any blockers or concerns

Looking forward to aligning on our roadmap.

Best,
Sarah`,
		date: '2025-01-10T09:30:00Z'
	},
	{
		id: '2',
		meetingId: '1',
		subject: 'Re: Product Launch Strategy - Mobile App Release',
		from: 'Emily Park',
		to: ['Sarah Chen', 'Michael Lester', 'David Kim'],
		body: `Hi Sarah,

Thanks for organizing. I've got some concerns I'd like to discuss:

1. The onboarding flow - we got feedback from the last focus group that it's too complex. Users are dropping off at step 3. Should we simplify before launch?

2. Marketing budget - $150K seems tight if we want to cover both iOS and Android launches simultaneously. Can we discuss phasing?

3. Beta testing timeline - I need at least 2 weeks to gather meaningful feedback. Current timeline might be too aggressive.

Can we prioritize these topics in our agenda?

Thanks,
Emily`,
		date: '2025-01-11T14:20:00Z'
	},
	{
		id: '3',
		meetingId: '1',
		subject: 'Re: Product Launch Strategy - Mobile App Release',
		from: 'Michael Lester',
		to: ['Sarah Chen', 'Emily Park', 'David Kim'],
		body: `Emily, great points. I agree on the onboarding flow - it's been a concern for me too.

Sarah, what if we do a phased launch? iOS first (March 1st), then Android 2 weeks later. This would:
- Allow us to learn from iOS launch and apply improvements
- Spread out marketing budget more effectively
- Give beta testers more time for thorough feedback

David, can you confirm if the analytics dashboard will be ready by launch? We'll need real-time data for the launch campaign.

Let's discuss all of this in detail on the 15th.

Michael`,
		date: '2025-01-12T10:15:00Z'
	},
	
	{
		id: '4',
		meetingId: '2',
		subject: 'Re: Client Presentation - Acme Corp Proposal',
		from: 'Jennifer Martinez',
		to: ['Robert Taylor', 'Lisa Anderson'],
		body: `Robert, Lisa,

Acme Corp reached out - they're interested in our proposal and want to schedule a presentation. I've tentatively set it for January 25th at 2:00 PM via Zoom.

Key points to cover:
- Custom inventory management solution tailored to their needs
- Integration capabilities with their existing ERP system
- Pricing structure: $85K implementation + $12K/month

They mentioned they're also evaluating two other vendors, so we need to really differentiate ourselves. Robert, your technical demo should highlight the flexibility of our API. Lisa, can you prepare case studies from TechCorp and Global Logistics? They're in similar industries.

One concern they raised: timeline for implementation. They want to go live by Q2. Let's prepare a detailed implementation roadmap.

Let's sync before the meeting to align on our approach.

Jennifer`,
		date: '2025-01-15T11:00:00Z'
	},
	{
		id: '5',
		meetingId: '2',
		subject: 'Re: Client Presentation - Acme Corp Proposal',
		from: 'Robert Taylor',
		to: ['Jennifer Martinez', 'Lisa Anderson'],
		body: `Jennifer,

Got it. I'll prepare a 20-minute technical demo focusing on:
- Real-time inventory tracking
- ERP integration capabilities
- Custom workflow builder
- API documentation and developer portal

One thing - they mentioned integration concerns. I think we should offer a 30-day free trial or proof of concept. This would address their concerns and give us a competitive edge.

Also, should we prepare a comparison matrix showing our advantages over Competitor A and Competitor B? I can pull together technical comparisons.

Let me know your thoughts.

Robert`,
		date: '2025-01-16T08:45:00Z'
	},
	{
		id: '6',
		meetingId: '2',
		subject: 'Re: Client Presentation - Acme Corp Proposal',
		from: 'Lisa Anderson',
		to: ['Jennifer Martinez', 'Robert Taylor'],
		body: `Team,

I've prepared the case studies. Here's what I'm highlighting:

TechCorp case:
- Similar industry (distribution)
- Reduced inventory costs by 23% in first 6 months
- Integration completed in 4 weeks (ahead of schedule)
- ROI achieved in 8 months

Global Logistics case:
- Handles 2x Acme's volume
- 99.9% uptime
- Saved $180K annually in operational costs

I agree with Robert on the free trial idea. Also, I think we should emphasize our customer support - 24/7 support and dedicated account manager.

Let's make sure we address their timeline concern. I'll prepare a detailed 12-week implementation plan showing we can meet their Q2 deadline.

See you on the 25th!

Lisa`,
		date: '2025-01-17T16:30:00Z'
	},
	
	{
		id: '7',
		meetingId: '3',
		subject: 'Re: Sprint Retrospective - Engineering Team',
		from: 'Alex Thompson',
		to: ['Maria Garcia', 'James Wilson', 'Priya Patel'],
		body: `Team,

Let's do our sprint retrospective on January 20th at 4:00 PM in Conference Room B.

Format: Start/Stop/Continue
- What should we start doing?
- What should we stop doing?
- What should we continue doing?

This sprint we shipped some great features, but I've noticed some pain points:
1. The database migration took longer than expected
2. Some team members seem stretched thin
3. Remote team members mentioned feeling disconnected

Come prepared with honest feedback and constructive suggestions. We'll order pizza!

Alex`,
		date: '2025-01-18T09:00:00Z'
	},
	{
		id: '8',
		meetingId: '3',
		subject: 'Re: Sprint Retrospective - Engineering Team',
		from: 'Maria Garcia',
		to: ['Alex Thompson', 'James Wilson', 'Priya Patel'],
		body: `Alex,

Thanks for organizing. I want to bring up a few things:

Start doing:
- Better sprint planning - we keep committing to too much
- Regular check-ins with remote team members (maybe daily 15-min standups just for them?)
- Allocate time for technical debt reduction (it's accumulating)

Stop doing:
- Last-minute scope changes mid-sprint
- Skipping code reviews when we're "in a hurry"
- Working weekends to catch up (unsustainable)

Continue doing:
- Pair programming sessions (they've been really helpful)
- Weekly tech talks (great for knowledge sharing)
- Code review process improvements

Also, I think we need better documentation. New team members struggle to onboard.

See you Friday!

Maria`,
		date: '2025-01-19T13:20:00Z'
	},
	{
		id: '9',
		meetingId: '3',
		subject: 'Re: Sprint Retrospective - Engineering Team',
		from: 'Priya Patel',
		to: ['Alex Thompson', 'Maria Garcia', 'James Wilson'],
		body: `Team,

Great points Maria. As a remote team member, I second the need for better communication. The time zone difference makes it hard to stay in sync.

I'd like to suggest:
- Async standups via Slack or email (documented, not just verbal)
- Better use of collaboration tools (Slack threads, Loom videos for complex explanations)
- Record important meetings for those who can't attend
- Scheduled "office hours" where remote folks can hop on and ask questions

On the technical side - I agree about technical debt. We're cutting corners to meet deadlines, but it's creating problems later. Can we commit to allocating 20% of each sprint to debt reduction?

Looking forward to the discussion.

Priya`,
		date: '2025-01-19T17:45:00Z'
	},
	
	{
		id: '10',
		meetingId: '4',
		subject: 'Re: Budget Review & Resource Allocation Q1',
		from: 'Patricia Lee',
		to: ['Thomas Brown', 'Amanda White', 'Christopher Jones'],
		body: `Team,

Q1 Budget Review scheduled for January 22nd at 1:00 PM in Conference Room C.

We need to review and approve:
- Department allocations ($2.5M total)
- New hiring requests
- Office expansion plans
- Marketing spend increase for product launch
- R&D initiatives

Each department head, please come prepared with:
1. Your budget proposal with detailed breakdown
2. Justification for any increases
3. Expected ROI or outcomes
4. Any concerns or constraints

I've attached the preliminary budget spreadsheet. Please review and add your comments by January 20th.

Let's make sure we're aligned on priorities.

Patricia`,
		date: '2025-01-18T10:00:00Z'
	},
	{
		id: '11',
		meetingId: '4',
		subject: 'Re: Budget Review & Resource Allocation Q1',
		from: 'Thomas Brown',
		to: ['Patricia Lee', 'Amanda White', 'Christopher Jones'],
		body: `Patricia,

I've reviewed the budget. A few concerns:

Engineering needs:
- We're approved for 2 new developers, but we actually need 3 to meet Q1 commitments
- Infrastructure costs are higher than projected (cloud services increased 15%)
- Need additional budget for security audit ($25K)

I know we're trying to keep costs down, but understaffing will delay product launch. Can we discuss prioritizing engineering hires?

Also, can we postpone the office expansion? The team is mostly remote/hybrid now, and we could reallocate those funds.

Thanks,
Thomas`,
		date: '2025-01-19T11:30:00Z'
	},
	{
		id: '12',
		meetingId: '4',
		subject: 'Re: Budget Review & Resource Allocation Q1',
		from: 'Amanda White',
		to: ['Patricia Lee', 'Thomas Brown', 'Christopher Jones'],
		body: `Patricia, Thomas,

Thomas - I understand your concerns, but marketing really needs that 5% increase. The product launch campaign is critical, and we're already operating on a lean budget.

We need to cover:
- Paid advertising (Google, Facebook, LinkedIn)
- Content creation (videos, blog posts, case studies)
- PR agency retainer
- Event marketing (conferences, webinars)
- Marketing automation tools

Without the full budget, we'll struggle to hit our launch targets.

On office expansion - I agree with Thomas. Let's postpone it. Most of my team prefers working from home anyway.

Let's discuss priorities in the meeting.

Amanda`,
		date: '2025-01-20T09:15:00Z'
	},
]

export function getMeetingById(id: string): Meeting | undefined {
	return mockMeetings.find(meeting => meeting.id === id)
}

export function getEmailsForMeeting(meetingId: string): Email[] {
	return mockEmails.filter(email => email.meetingId === meetingId)
}
