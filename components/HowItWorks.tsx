export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Connect Your Repo',
      description:
        'Link your GitHub, GitLab, or Bitbucket repository in seconds. We auto-detect your stack and configure everything.',
      icon: '🔗',
    },
    {
      step: '02',
      title: 'Configure Your Pipeline',
      description:
        'Set up your CI/CD pipeline with our visual editor or use our intelligent defaults. No YAML expertise required.',
      icon: '⚙️',
    },
    {
      step: '03',
      title: 'Invite Your Team',
      description:
        'Add your teammates with fine-grained role-based access control. Start collaborating in minutes.',
      icon: '👥',
    },
    {
      step: '04',
      title: 'Ship with Confidence',
      description:
        'Deploy to production with automated testing, rollback capabilities, and real-time monitoring.',
      icon: '🚀',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-purple-100 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Up and running in minutes
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Getting started is easy. Follow these simple steps and ship your first deployment today.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
            {steps.map((step, index) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                {/* Step number bubble */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center text-3xl shadow-lg">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-indigo-500 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 text-xs font-bold">{index + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#"
            className="inline-flex items-center space-x-2 gradient-bg text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-lg"
          >
            <span>Start Your Free Trial</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
