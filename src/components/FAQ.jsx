import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Who can participate?',
      answer: 'Any undergraduate or graduate student with a valid student ID can participate. Teams of 2-4 members are allowed.'
    },
    {
      question: 'Is there a registration fee?',
      answer: 'No, HackJNU 4.0 is completely free to attend. Food and beverages will be provided during the event.'
    },
    {
      question: 'Do I need a team?',
      answer: 'Yes, teams of 2-4 members are required. Solo participation is not allowed, but we can help you find teammates.'
    },
    {
      question: 'What should I bring?',
      answer: 'Bring your laptop, charger, student ID, and enthusiasm. We\'ll provide the rest including internet, food, and workspace.'
    },
    {
      question: 'Can I use pre-existing code?',
      answer: 'Open-source libraries are allowed, but your project must be built during the hackathon. Pre-built projects are not permitted.'
    },
    {
      question: 'Is accommodation provided?',
      answer: 'The hackathon is a 48-hour event with overnight hacking allowed. Sleeping arrangements will be available on campus.'
    },
    {
      question: 'How will projects be judged?',
      answer: 'Projects will be evaluated on innovation, technical implementation, design, feasibility, and presentation quality.'
    },
    {
      question: 'Can I work remotely?',
      answer: 'No, HackJNU 4.0 is an in-person event. All participants must be present at the venue throughout the hackathon.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section">
      <div className="binary-divider">
        01000110 01000001 01010001
      </div>
      
      <h2 className="section-title">Frequently Asked Questions</h2>
      <p className="section-subtitle">// Common queries resolved</p>
      
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              <span className="faq-question-text">{faq.question}</span>
            </div>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
