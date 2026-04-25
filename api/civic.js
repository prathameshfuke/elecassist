export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GOOGLE_CIVIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Civic API not configured' });
  }

  const { address, type } = req.query;

  try {
    if (type === 'elections') {
      const response = await fetch(
        `https://www.googleapis.com/civicinfo/v2/elections?key=${apiKey}`
      );
      if (!response.ok) throw new Error('Civic API error');
      const data = await response.json();
      return res.status(200).json(data);
    }

    // Default: voter info lookup
    if (!address || address.trim().length === 0) {
      return res.status(400).json({ error: 'Address is required' });
    }

    const response = await fetch(
      `https://www.googleapis.com/civicinfo/v2/voterinfo?address=${encodeURIComponent(address)}&key=${apiKey}`
    );

    if (!response.ok) {
      const status = response.status;
      if (status === 400) {
        return res.status(404).json({ error: 'No election info found for this address. Try a different address or check back closer to an election.' });
      }
      throw new Error(`Civic API returned ${status}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Civic handler error:', error);
    return res.status(502).json({ error: 'Civic data service temporarily unavailable' });
  }
}
