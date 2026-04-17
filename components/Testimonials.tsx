export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CTO at Veranova',
      avatar: 'SC',
      avatarColor: 'from-pink-400 to-rose-500',
      quote:
        'Nexus cut our deployment time from hours to minutes. The team collaboration features are simply unmatched. We shipped 3x more features last quarter.',
      stars: 5,
    },
    {
      name: 'Marcus Johnson',
      role: 'Lead Engineer at Prisma Labs',
      avatar: 'MJ',
      avatarColor: 'from-blue-400 to-cyan-500',
      quote:
        "The integration ecosystem is phenomenal. We connected all our tools in one afternoon and haven't looked back. It's the missing piece we needed.",
      stars: 5,
    },
    {
      name: 'Aisha Patel',
      role: 'VP Engineering at Cloudify',
      avatar: 'AP',
      avatarColor: 'from-purple-400 to-violet-500',
      quote:
        'Security was our biggest concern. Nexus gave us enterprise-grade compliance out of the box. Our security team was impressed from day one.',
      stars: 5,
    },
    {
      name: 'Tom Rivera',
      role: 'Founder at DevForge',
      avatar: 'TR',
      avatarColor: 'from-green-400 to-emerald-500',
      quote:
        'As a startup, we needed to move fast without breaking things. Nexus helped us achieve exactly that. Our deploy confidence is through the roof.',
      stars: 5,
    },
    {
      name: 'Elena Kozlov',
      role: 'Senior Dev at StackHQ',
      avatar: 'EK',
      avatarColor: 'from-yellow-400 to-orange-500',
      quote:
        'I evaluated 5 platforms before choosing Nexus. The DX is in another league. Auto-detection saved us days of configuration headaches.',
      stars: 5,
    },
    {
      name: 'Raj Nair',
      role: 'Platform Architect at Synthex',
      avatar: 'RN',
      avatarColor: 'from-indigo-400 to-blue-500',
      quote:
        'The global edge network means our users in Asia finally get sub-100ms response times. That alone made the switch worth every penny.',
      stars: 5,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Trusted by teams worldwide
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col"
            >
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 leading-relaxed flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
