export const getVoterInfo = async (address) => {
  try {
    const response = await fetch(`/api/civic?address=${encodeURIComponent(address)}`);
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch voter info');
    }
    return await response.json();
  } catch (error) {
    console.error('Civic API error:', error);
    return null;
  }
};

export const getUpcomingElections = async () => {
  try {
    const response = await fetch('/api/civic?type=elections');
    if (!response.ok) throw new Error('Failed to fetch elections');
    return await response.json();
  } catch (error) {
    console.error('Elections API error:', error);
    return null;
  }
};
