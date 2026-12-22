import React, { useState } from "react";
import "./FAQSection.css";


const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const questions = [
    {
      question: "How long does a gel manicure typically last?",
      answer:
        "A gel manicure typically lasts between two and three weeks, depending on nail growth and care.",
    },
    {
      question: "Do I need to make an appointment in advance?",
      answer:
        "We recommend booking in advance to make sure you get your preferred day and time.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Please contact us at least 24 hours before your appointment if you need to cancel or reschedule.",
    },
    {
      question: "What brand of products do you use?",
      answer:
        "We use professional, high-quality nail care products to provide beautiful and long-lasting results.",
    },
  ];

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-section__header container">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our services.</p>
      </div>

      <div className="faq-section__list container">
        {questions.map((item, index) => (
          <div className="faq-section__item" key={index}>
            <button
              className="faq-section__question"
              onClick={() => toggleQuestion(index)}
              aria-expanded={openIndex === index}
            >
              <span>{item.question}</span>

              <span className="faq-section__icon">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div
                className={`faq-section__answer ${
                  openIndex === index ? "faq-section__answer--open" : ""
                }`}
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
