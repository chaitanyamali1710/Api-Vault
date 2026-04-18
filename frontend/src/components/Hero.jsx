import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">Discover, Test & Integrate</span>
          <br />
          <span className="text-white">Public APIs in Seconds</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">Your one-stop hub for curated public APIs. Test in browser, generate code snippets, and track rate limits — all in one place.</p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="glass px-6 py-3 rounded-full"><span className="text-primary-400">🚀</span> In-Browser Testing</div>
          <div className="glass px-6 py-3 rounded-full"><span className="text-primary-400">💻</span> Auto Code Generation</div>
          <div className="glass px-6 py-3 rounded-full"><span className="text-primary-400">📊</span> Rate Limit Tracking</div>
          <div className="glass px-6 py-3 rounded-full"><span className="text-primary-400">⭐</span> Personal Collections</div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/directory" className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold text-lg transition-all card-hover">Explore APIs →</Link>
          <Link to="/register" className="px-8 py-4 glass hover:bg-white/10 rounded-lg font-semibold text-lg transition-all">Get Started Free</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
