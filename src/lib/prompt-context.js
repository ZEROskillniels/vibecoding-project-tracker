export function formatPromptContext({ title, description, context }) {
  const heading = title?.trim().replace(/\s*\r?\n\s*/g, ' ') || 'Untitled task';

  return [
    `# ${heading}`,
    `## Description\n${description || 'No description provided.'}`,
    `## Task context\n${context || 'No context recorded.'}`,
  ].join('\n\n');
}
