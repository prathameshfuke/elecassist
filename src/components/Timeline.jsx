import React from 'react';
import { Calendar } from 'lucide-react';

const Timeline = () => {
  const steps = [
    { title: 'Voter Registration', date: 'Varies by state', description: 'Register to vote online, by mail, or in person. Check your state\'s deadline — some allow same-day registration.' },
    { title: 'Primary Elections', date: 'Spring — Summer', description: 'Parties select their candidates for the general election through primary votes or caucuses.' },
    { title: 'Mail-in Ballot Requests', date: 'Sept — Oct', description: 'Request your absentee or mail-in ballot from your local election office well before deadlines.' },
    { title: 'Early Voting', date: 'Oct — Nov', description: 'Many states offer early voting at designated locations. Avoid lines and vote on your schedule.' },
    { title: 'Election Day', date: 'First Tuesday after Nov 1', description: 'Polls are open for in-person voting. Bring required ID and know your polling place.' }
  ];

  return (
    <section id="timeline" className="timeline-section">
      <div className="container">
        <div className="section-header">
          <h2>ELECTION ROADMAP</h2>
          <p>Key milestones in the democratic cycle.</p>
        </div>

        <div className="timeline-track">
          {steps.map((step, idx) => (
            <div key={idx} className="timeline-item" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="timeline-dot">
                <Calendar size={20} />
              </div>
              <div className="timeline-body">
                <span className="timeline-date">{step.date}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
