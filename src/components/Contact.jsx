import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact section">
      <div className="binary-divider">
        01000011 01001111 01001110 01010100 01000001 01000011 01010100
      </div>
      
      <h2 className="section-title">Contact & Venue</h2>
      <p className="section-subtitle">// Get in touch</p>
      
      <div className="contact-grid">
        <div className="contact-info">
          <h3 className="contact-heading">Venue</h3>
          <p className="contact-text">
            School of Engineering<br />
            Jawaharlal Nehru University<br />
            New Mehrauli Road, New Delhi - 110067<br />
            India
          </p>
          
          <h3 className="contact-heading mt">Contact Information</h3>
          <div className="contact-item">
            <span className="contact-label">Email:</span>
            <span className="contact-value">hello@hackjnu.in</span>
          </div>
          <div className="contact-item">
            <span className="contact-label">Phone:</span>
            <span className="contact-value">+91 98765 43210</span>
          </div>
          
          <h3 className="contact-heading mt">Follow Us</h3>
          <div className="social-links">
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">LinkedIn</a>
            <a href="#" className="social-link">GitHub</a>
          </div>
        </div>
        
        <div className="terminal-contact">
          <div className="terminal-header">
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
          </div>
          <div className="terminal-content">
            <p className="terminal-cmd">$ ./connect_hackjnu</p>
            <p className="terminal-output">Establishing connection...</p>
            <p className="terminal-output">System: ONLINE</p>
            <p className="terminal-output">Status: READY</p>
            <p className="terminal-output success">✓ Connected to HackJNU 4.0</p>
            <p className="terminal-output mt">Awaiting your registration...</p>
            <p className="terminal-prompt">hackjnu@server:~$ <span className="cursor-blink">_</span></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
