'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How does the free trial work?',
      answer:
        'You get full access to all Pro features for 14 days, no credit card required. At the end of your trial, you can choose a plan or downgrade to our free Starter tier.',
    },
    {
      question: 'Can I change my plan at any time?',
      answer:
        "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings. If you upgrade mid-cycle, we'll prorate the difference automatically.",
    },
    {
      question: 'What version control systems do you support?',
      answer:
        'We support GitHub, GitLab, Bitbucket, and Azure DevOps out of the box. If you use a self-hosted solution, our Enterprise plan includes custom VCS integrations.',
    },
    {
      question: 'Is my data secure?',
      answer:
        'Yes. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC2 Type II certified, GDPR compliant, and undergo regular third-party security audits.',
    },
    {
      question: 'Do you offer support for self-hosted deployments?',
      answer:
        'Yes, our Enterprise plan includes an on-premise / self-hosted option. Reach out to our sales team for pricing and setup details.',
    },
    {
      question: 'What happens if I exceed my usage limits?',
      answer:
        "We'll notify you before you hit your limits. If you go over, we don't cut you off — instead, we'll work with you to find the right plan upgrade for your needs.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-500">
            Can&apos;t find what you&apos;re looking for?{' '}
            <a href="#" className="text-indigo-600 font-medium hover:underline">
              Contact our support team
            </a>
            .
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none group"
              >
                <span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-4 ${
                    openIndex === index ? 'rotate-180 text-indigo-500' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
