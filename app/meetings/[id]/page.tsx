'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getMeetingById } from '@/lib/pulseMockData';
import { Meeting } from '@/types/index';
import { Summary } from '@/types/index';
import { FollowUpResponse } from '@/types/index';
import MeetingCard from '@/components/MeetingCard';
import SummaryCard from '@/components/SummaryCard';
import ActionButton from '@/components/ActionButton';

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
      const response = await fetch('/api/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ meetingId })
      });
      const data = await response.json();
      setSummary(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoadingSummary(false);
    }
  };

	const handleGenerateFollowUp = async () => {
    setLoadingFollowUp(true);
    try {
      const response = await fetch('/api/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ meetingId })
      });
      const data = await response.json();
      setFollowUp(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoadingFollowUp(false);
    }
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
      </div>		</main>
	)
	
}