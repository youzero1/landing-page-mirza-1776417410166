export default function CTA() {
  return (
    <section className="py-24 hero-gradient relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
          Ready to transform your{' '}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            development workflow?
          </span>
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
          Join 10,000+ development teams already using Nexus to build and ship faster.
          Start your free 14-day trial today — no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto bg-white text-indigo-700 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="w-full sm:w-auto border-2 border-white border-opacity-40 text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:bg-opacity-10 transition-colors text-lg"
          >
            Book a Demo
          </a>
        </div>

        <p className="text-gray-400 text-sm mt-6">
          No credit card required &bull; 14-day free trial &bull; Cancel anytime
        </p>
      </div>
    </section>
  );
}
