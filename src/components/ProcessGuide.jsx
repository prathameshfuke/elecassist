import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, ClipboardList, Search, Vote } from 'lucide-react';

const ProcessGuide = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { 
      title: 'Check Eligibility', 
      icon: <UserCheck size={24} />, 
      content: 'Most states require you to be a US citizen, at least 18 years old by Election Day, and meet your state\'s residency requirements. Some states allow 17-year-olds to register if they\'ll be 18 by the general election.'
    },
    { 
      title: 'Register to Vote', 
      icon: <ClipboardList size={24} />, 
      content: 'Registration deadlines vary by state — some allow same-day registration. Most states offer online registration through their Secretary of State website. You can also register by mail or in person at your local election office.'
    },
    { 
      title: 'Research Candidates', 
      icon: <Search size={24} />, 
      content: 'Use official voter guides, nonpartisan resources like Vote.org or BallotReady, and candidate websites to understand the issues. Know what federal, state, and local races are on your ballot before you go.'
    },
    { 
      title: 'Cast Your Ballot', 
      icon: <Vote size={24} />, 
      content: 'Vote early, by mail, or at your polling place on Election Day. Check your state\'s ID requirements ahead of time. If there are issues, ask for a provisional ballot — you have the right to vote.'
    }
  ];

  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header">
          <h2>YOUR 4-STEP VOTING GUIDE</h2>
          <p>A clear roadmap from eligibility to ballot.</p>
        </div>

        <div className="glass-card process-container">
          <div className="process-steps">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className={`step-item ${activeStep === idx ? 'active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="step-number">{idx + 1}</div>
                <span className="step-title">{step.title}</span>
              </div>
            ))}
          </div>

          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="step-detail"
          >
            <div className="detail-icon">{steps[activeStep].icon}</div>
            <div className="detail-content">
              <h3>{steps[activeStep].title}</h3>
              <p>{steps[activeStep].content}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessGuide;
