'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatPromptContext } from '../lib/prompt-context';

export default function CopyContextButton({ getTask, taskTitle }) {
  const [feedback, setFeedback] = useState(null);
  const copied = feedback === 'copied';
  const Icon = copied ? Check : Copy;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyContext() {
    try {
      await navigator.clipboard.writeText(formatPromptContext(getTask()));
      setFeedback('copied');
    } catch {
      setFeedback('error');
    }
  }

  return (
    <div className="grid justify-items-start">
      <button
        type="button"
        aria-label={!copied && taskTitle ? `Copy Context for ${taskTitle}` : undefined}
        className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-control px-2 text-meta font-medium text-brand-primary hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        onClick={copyContext}
      >
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        {copied ? 'Context copied' : 'Copy Context'}
      </button>
      <span role="status" className="sr-only">{copied && 'Context copied.'}</span>
      {feedback === 'error' && (
        <p role="alert" className="max-w-40 px-2 pb-1 text-meta text-due-overdue">
          Could not copy. Check clipboard permissions and try again.
        </p>
      )}
    </div>
  );
}
