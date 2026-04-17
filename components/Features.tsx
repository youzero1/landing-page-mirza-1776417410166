export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast Deploys',
      description:
        'Deploy your applications in seconds with our optimized CI/CD pipeline. Zero downtime, every time.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption, SSO, audit logs, and SOC2 compliance built right in. Your data is always safe.',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: '🤝',
      title: 'Real-time Collaboration',
      description:
        'Work together seamlessly with live code sharing, instant reviews, and team presence indicators.',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description:
        'Deep insights into your team performance, deployment frequency, and application health in one dashboard.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: '🔌',
      title: '200+ Integrations',
      description:
        'Connect with GitHub, Slack, Jira, Figma, and 200+ tools your team already uses. No friction.',
      color: 'from-red-400 to-rose-500',
    },
    {
      icon: '🌍',
      title: 'Global Edge Network',
      description:
        'Deploy to 50+ regions worldwide. Ultra-low latency for your users no matter where they are.',
      color: 'from-indigo-400 to-violet-500',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Everything your team needs
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Powerful features designed to help your team move faster without sacrificing quality or reliability.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
