export const getElectionAssistantResponse = async (prompt, history = []) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: prompt, history }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to get response');
    }

    const data = await response.json();
    return data.reply;
  } catch (error) {
    console.error('Assistant error:', error);
    return "I'm having trouble connecting to the AI service right now. Please try again in a moment.";
  }
};
