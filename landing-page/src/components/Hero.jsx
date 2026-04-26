

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[-40%] h-[-40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[-30%] h-[-30%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest uppercase bg-white/5 border border-white/10 rounded-full text-blue-400">
          v2.0 is now live
        </span>
        <h1 className="text-5xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-white">         
         Build faster with <br/> 
         <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
         Neural Architecture</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10 leading-relaxed">
        The next generation of MERN development tools. Shipped with glassmorphic components, real-time synchronization and industry-standard security.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-600/20">
          Start Building Free
          </button>
          <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all backdrop-blur-md">
          View Documentation
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero