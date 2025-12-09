import React, { useState } from 'react';
import '../cssfiles/FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqItems = [
    {
      question: "What kind of gifts do you offer?",
      answer: "We offer handcrafted flower bouquets, custom gift boxes, and personalized items for all occasions including birthdays, anniversaries, and special events."
    },
    {
      question: "Can I personalize a gift box?",
      answer: "Yes! You can choose the items, colors, and even add a custom message. Each gift box is tailored to match your sentiment."
    },
    {
      question: "Do you deliver?",
      answer: "We provide reliable delivery services across select areas. Kindly notify us at least five business days prior to your desired delivery date to ensure timely fulfillment"
    },
    {
      question: "What makes Rosora special?",
      answer: "Our focus on emotion, elegance, and personal touch. Every gift is thoughtfully curated to make your loved ones feel truly special."
    },
    {
      question: "Can I include a personal note?",
      answer: "Absolutely! All gifts can include a custom note or message at no extra cost — just add your message during checkout."
    }
  ];

  const toggleItem = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-dark-container">
      <div className="faq-dark-header">
        <h1>FAQ</h1>
        <p>Common questions about Rosora's gifts and services</p>
      </div>

      <div className="faq-dark-list">
        {faqItems.map((item, index) => (
          <div 
            key={index} 
            className={`faq-dark-item ${activeIndex === index ? 'active' : ''}`}
          >
            <div 
              className="faq-dark-question" 
              onClick={() => toggleItem(index)}
            >
              <h3>{item.question}</h3>
              <div className="faq-dark-toggle"></div>
            </div>
            <div className="faq-dark-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
