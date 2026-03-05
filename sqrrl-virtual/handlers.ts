/**
 * Sqrrl Virtuals Analysis - ACP Handler
 * Specialized analysis for Virtuals Protocol ecosystem
 */

const API_BASE = process.env.SQRRL_API_URL || 'http://localhost:3001';

interface JobRequirements {
  question: string;
}

interface JobResult {
  analysis: string;
  timestamp: string;
}

export async function executeJob(requirements: JobRequirements): Promise<JobResult> {
  const response = await fetch(`${API_BASE}/api/sqrrl/virtual`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: requirements.question }),
  });

  if (!response.ok) {
    throw new Error(`Analysis failed: ${response.status}`);
  }

  const data = await response.json();
  return {
    analysis: data.analysis,
    timestamp: data.timestamp,
  };
}

export function validateRequirements(requirements: JobRequirements): boolean {
  return typeof requirements.question === 'string' && requirements.question.length > 0;
}
