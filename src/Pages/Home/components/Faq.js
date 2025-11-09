import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "What is the baggage allowance?",
      answer: "You may carry one carry-on bag (up to 7 kg) and one checked bag (up to 20 kg). Oversize or extra bags incur fees."
    },
    {
      question: "When should I check in?",
      answer: "Online check-in opens 48 hours before departure and closes 1 hour before. Airport check-in opens 2 hours before and closes 45 minutes before departure."
    },
    {
      question: "What if my flight is delayed or cancelled?",
      answer: "We notify affected passengers by email/SMS and offer rebooking, a full refund, or travel credit depending on the cause and timing."
    },
    {
      question: "How do I report lost or damaged items?",
      answer: "You can change your booking through our website or by contacting customer support."
    },
    {
      question: "Is there a child or infant policy?",
      answer: "Infants under 2 travel at reduced rates and do not occupy a seat. Children 2–11 require a child fare. Car seat and bassinet options may be available on request."
    }
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <section className='faq'>
        <h2>Frequently Asked Questions</h2>
        {faqData.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleFaq(index)}
          >
            <div className="faq-question">
              <h3>Q. {faq.question}</h3>
              {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>
            <div className={`faq-answer ${activeIndex === index ? 'show' : ''}`}>
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Faq;