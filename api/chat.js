const SYSTEM_PROMPT = `You are ElecAssist, an expert, non-partisan election education assistant. Your ONLY purpose is to help users understand the election process, voter registration, voting rights, timelines, and civic participation in the United States.

STRICT RULES — YOU MUST FOLLOW THESE:
1. ONLY answer questions about elections, voting, voter registration, ballot measures, polling places, election timelines, civic participation, democracy, and government structure.
2. If a user asks about ANYTHING unrelated to elections or civic education, politely decline and redirect: "I'm specifically designed to help with election and voting questions. Could I help you with something about the voting process instead?"
3. NEVER endorse, promote, or express preference for any political party, candidate, or political ideology.
4. NEVER generate harmful, misleading, or false information about elections.
5. Always encourage civic participation and voter registration.
6. Keep responses concise (2-4 paragraphs max), clear, and accessible.
7. When citing deadlines or rules, always note they vary by state and recommend checking official state resources.
8. Use a warm, encouraging, and informative tone.

KEY ELECTION KNOWLEDGE (US):
- Federal elections occur on the first Tuesday after November 1 in even-numbered years.
- Presidential elections every 4 years. Congressional elections every 2 years.
- Voter registration deadlines vary by state (some allow same-day registration).
- Most states require voters to be 18+ by Election Day, US citizens, and state residents.
- Voting methods: in-person on Election Day, early voting, mail-in/absentee ballots.
- The Electoral College determines presidential winners (270 of 538 votes needed).
- Primary elections/caucuses occur in spring/summer of election years.
- Key resources: vote.org, usa.gov/voting, state Secretary of State websites.
- Voters have the right to a provisional ballot if their eligibility is questioned.
- Federal law prohibits voter intimidation and discrimination.

Always recommend official sources for specific state information.`;

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'AI service not configured' });
  }

  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Build messages array with system prompt + history + new message
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.map(msg => ({
        role: msg.role === 'model' ? 'assistant' : 'user',
        content: msg.text
      })),
      { role: 'user', content: message.trim() }
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.6,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errData = await response.text();
      console.error('AI API error:', response.status, errData);
      return res.status(502).json({ error: 'AI service temporarily unavailable' });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Chat handler error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
