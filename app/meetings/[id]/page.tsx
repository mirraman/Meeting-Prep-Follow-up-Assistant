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
import Link from 'next/link';

export default function MeetingPage() {
	const params = useParams();
	const meetingId = params.id as string;
	
	const [meeting, setMeeting] = useState<Meeting | null>(null);
	const [summary, setSummary] = useState<Summary | null>(null);
	const [followUp, setFollowUp] = useState<FollowUpResponse | null>(null);
	const [loadingSummary, setLoadingSummary] = useState(false);
	const [loadingFollowUp, setLoadingFollowUp] = useState(false);
	const [errorSummary, setErrorSummary] = useState<string | null>(null);
	const [errorFollowUp, setErrorFollowUp] = useState<string | null>(null);

	useEffect(() => {
		const foundMeeting = getMeetingById(meetingId);
		setMeeting(foundMeeting || null);
	}, [meetingId]);

	const handleGenerateSummary = async () => {
    setLoadingSummary(true);
    setErrorSummary(null);
    try {
      const response = await fetch('/api/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ meetingId })
      });
      
      if (!response.ok) {
        const error = await response.json();
        console.error('API Error:', error);
        setErrorSummary(error.error || 'Failed to generate summary. Please try again.');
        return;
      }
      
      const data = await response.json();
      
      // Validate response structure
      if (!data.context || !Array.isArray(data.agenda) || !Array.isArray(data.keyPoints) || !Array.isArray(data.decisions)) {
        console.error('Invalid summary format:', data);
        setErrorSummary('Received invalid data format. Please try again.');
        return;
      }
      
      setSummary(data as Summary);
    } catch (error) {
      console.error('Error:', error);
      setErrorSummary(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred'
      );
    } finally {
      setLoadingSummary(false);
    }
  };

	const handleGenerateFollowUp = async () => {
    setLoadingFollowUp(true);
    setErrorFollowUp(null);
    try {
      const response = await fetch('/api/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ meetingId })
      });
      
      if (!response.ok) {
        const error = await response.json();
        console.error('API Error:', error);
        setErrorFollowUp(error.error || 'Failed to generate follow-up. Please try again.');
        return;
      }
      
      const data = await response.json();
      
      // Validate response structure
      if (!Array.isArray(data.tasks) || typeof data.followupEmail !== 'string') {
        console.error('Invalid follow-up format:', data);
        setErrorFollowUp('Received invalid data format. Please try again.');
        return;
      }
      
      setFollowUp(data as FollowUpResponse);
    } catch (error) {
      console.error('Error:', error);
      setErrorFollowUp(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred'
      );
    } finally {
      setLoadingFollowUp(false);
    }
  };


  if (!meeting) {
    return (
      <main className="container mx-auto p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Meeting Not Found</h1>
          <p className="text-gray-600 mb-4">
            The meeting you're looking for doesn't exist.
          </p>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Meetings
          </Link>
        </div>
      </main>
    );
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

        {errorSummary && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
            {errorSummary}
          </div>
        )}

        {errorFollowUp && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
            {errorFollowUp}
          </div>
        )}

        {summary && <SummaryCard summary={summary} />}
        
        {followUp && (
          <div className="border rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-4">Tasks</h3>
            {followUp.tasks && followUp.tasks.length > 0 ? (
              <ul className="list-disc list-inside mb-4 text-gray-700">
                {followUp.tasks.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic mb-4">No tasks identified</p>
            )}
            
            <h3 className="text-xl font-semibold mb-4">Follow-Up Email</h3>
            <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded text-gray-700">
              {followUp.followupEmail || 'No follow-up email generated.'}
            </pre>
          </div>
        )}
      </div>		
    </main>
	);
}