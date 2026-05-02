import React, { useState } from 'react';
import { MapPin, Landmark, ClipboardList, AlertCircle } from 'lucide-react';
import { getVoterInfo } from '../api/civic';

const VoterLookup = () => {
  const [address, setAddress] = useState('');
  const [voterData, setVoterData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    setIsLoading(true);
    setError('');
    setVoterData(null);
    
    const data = await getVoterInfo(address);
    
    if (data) {
      setVoterData(data);
    } else {
      setError('Could not find information for this address. Try a full US street address (e.g. 1600 Pennsylvania Ave NW, Washington, DC 20500).');
    }
    setIsLoading(false);
  };

  return (
    <section id="lookup" className="lookup-section">
      <div className="container">
        <div className="glass-card lookup-card">
          <div className="lookup-header">
            <h2>POLLING PLACE LOOKUP</h2>
            <p>Find where to vote using official Google Civic data.</p>
          </div>

          <form onSubmit={handleSearch} className="lookup-form">
            <div className="input-group">
              <MapPin className="input-icon" size={18} />
              <input 
                type="text" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter a full US address..."
                className="lookup-input"
                aria-label="Full US address for polling place lookup"
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </form>

          {error && (
            <div className="error-msg">
              <AlertCircle size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
              {error}
            </div>
          )}

          {voterData && (
            <div className="results-area">
              <div className="result-grid">
                <div className="result-item">
                  <div className="result-icon"><Landmark size={22} /></div>
                  <div className="result-info">
                    <h4>Polling Locations</h4>
                    {voterData.pollingLocations ? (
                      voterData.pollingLocations.slice(0, 3).map((loc, i) => (
                        <p key={i}>
                          {loc.address?.locationName && <strong>{loc.address.locationName}</strong>}
                          {loc.address?.line1 && <><br/>{loc.address.line1}</>}
                          {loc.address?.city && <>, {loc.address.city}</>}
                        </p>
                      ))
                    ) : <p>No polling locations found for this address.</p>}
                  </div>
                </div>

                <div className="result-item">
                  <div className="result-icon"><ClipboardList size={22} /></div>
                  <div className="result-info">
                    <h4>Upcoming Election</h4>
                    <p>{voterData.election?.name || 'No upcoming elections found.'}</p>
                    {voterData.election?.electionDay && (
                      <span className="date-tag">{voterData.election.electionDay}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default VoterLookup;
