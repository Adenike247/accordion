import React, { useState } from 'react';
import { faqs } from './constant';

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Frequently Asked Questions
      </h2>

      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border-b border-gray-200 py-4 transition-all min-w-2xl"
        >
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full flex justify-between items-center text-left text-lg font-medium text-gray-800 focus:outline-none"
          >
            {faq.question}
            <span className="text-green-600 w-8 h-8 flex justify-center bg-black rounded-full">
            <div>
                  {openIndex === index ? '−' : '+'}
            </div>
            </span>
          </button>

          {openIndex === index && (
            <p className="mt-3 text-gray-600">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
