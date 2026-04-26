import Hero from "./Hero"

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030303] selection:bg-blue-500/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-black text-white tracking-tighter uppercase">
            Vanguard <span className="text-blur-500">.</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400 ">
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#resources" className="hover:text-white transition-colors">Resources</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <button className="text-sm font-bold bg-white text-black px-5 py-2.5 rounded-xl hover:bg-gray-200 transition-all">
            Log In
          </button>
        </div>
      </nav>
      <Hero/>
      <section className="py-20 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3].map((i) => (
            <div key={i} className="group p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all duration-500">
              <div className="w-12 h-12 mb-6 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-white mb-3">High Performance</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Optimized for maximum speed and SEO out of the box. No more slow load times.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default LandingPage