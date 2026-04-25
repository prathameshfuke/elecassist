import React from 'react';
import Header from './components/Header';
import ChatAssistant from './components/ChatAssistant';
import Timeline from './components/Timeline';
import VoterLookup from './components/VoterLookup';
import ProcessGuide from './components/ProcessGuide';
import { Vote, Shield, Users, HelpCircle, Zap } from 'lucide-react';

function App() {
  return (
    <div className="app">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="hero container animate-fade-up">
          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={12} />
              Powered by Google Gemini AI
            </div>
            <h1 className="hero-title">
              YOUR VOICE<br/>
              YOUR <span className="highlight">VOTE</span>
            </h1>
            <p className="hero-subtitle">
              Democracy works best when everyone participates. Our AI-powered assistant helps you navigate the election process — from registration to ballot.
            </p>
            <div className="hero-btns">
              <a href="#assistant" className="btn btn-primary">Start Chatting</a>
              <a href="#lookup" className="btn btn-secondary">Find Polling Place</a>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-card glass-card">
              <Users size={24} className="stat-icon" />
              <div>
                <span className="stat-value">160M+</span>
                <span className="stat-label">Voters in 2020</span>
              </div>
            </div>
            <div className="stat-card glass-card">
              <Shield size={24} className="stat-icon" />
              <div>
                <span className="stat-value">VERIFIED</span>
                <span className="stat-label">Official Civic Data</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chat Assistant */}
        <ChatAssistant />

        {/* Educational Cards */}
        <section className="edu-section container">
          <div className="section-header">
            <h2>WHY IT MATTERS</h2>
            <p>Understanding democracy is the first step to participating in it.</p>
          </div>
          <div className="edu-grid">
            <div className="glass-card edu-card">
              <div className="edu-icon purple"><HelpCircle size={24} /></div>
              <h3>WHY VOTE?</h3>
              <p>Voting is your opportunity to influence policy and hold leaders accountable. Every election — federal, state, and local — shapes your community.</p>
            </div>
            <div className="glass-card edu-card">
              <div className="edu-icon red"><Vote size={24} /></div>
              <h3>HOW TO REGISTER</h3>
              <p>Most states allow online registration via their Secretary of State website. You typically need to be 18 by Election Day and a US citizen.</p>
            </div>
            <div className="glass-card edu-card">
              <div className="edu-icon amber"><Shield size={24} /></div>
              <h3>YOUR RIGHTS</h3>
              <p>Federal and state laws protect your right to vote. If you face issues at the polls, you can always request a provisional ballot.</p>
            </div>
          </div>
        </section>

        {/* Process Guide */}
        <ProcessGuide />

        {/* Timeline */}
        <Timeline />

        {/* Voter Lookup */}
        <VoterLookup />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© 2026 ElecAssist — Empowering voters through information.</p>
          <p className="footer-note">Data powered by Google Civic Information API & Gemini AI. Not affiliated with any government entity.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
