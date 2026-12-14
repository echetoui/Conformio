import React, { useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(true);
  const contentId = useId();

  return (
    <div className="bg-white border-b border-gray-100 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full py-4 flex items-center justify-between text-left transition-colors hover:text-blue-700"
      >
        <h3 className="text-lg font-medium text-gray-900">{question}</h3>
        <span
          className={`flex-shrink-0 ml-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
          aria-hidden="true"
        >
          <ChevronDown className="w-5 h-5 text-blue-600" />
        </span>
      </button>
      {isOpen && (
        <div id={contentId} role="region" className="pb-6 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
};

export default FAQItem;