import { Play } from "lucide-react";

const WhoWeAre = () => {
  const stats = [
    { label: "Completed Projects", value: "10k+" },
    { label: "Satisfied Customers", value: "15k" },
    { label: "Years Of Mastery", value: "10k+" },
    { label: "Worldwide Honors", value: "45+" },
  ];

  const teamAvatars = [
    "https://i.pravatar.cc/100?img=12",
    "https://i.pravatar.cc/100?img=32",
    "https://i.pravatar.cc/100?img=45",
  ];

  return (
    <section id="who-we-are" className="relative py-24 overflow-hidden">
      
      {/* Synchronized glow effects with LatestWorks */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[500px] bg-[#0041c1]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
        
        {/* Standardized Header Layout */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
            <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
              OUR STORY
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
              Your Vision Our Expertise <br />
              <span className="text-[#0041c1]">Leads Dominate.</span>
            </h2>
            
            {/* Horizontal Line Connector */}
            <div className="hidden md:block flex-1 h-[1px] bg-white/10 mx-12 mb-4" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column - Large Image */}
          <div className="flex flex-col gap-12">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-white/5 group relative">
              {/* Blue Accent Bar - Re-positioned as an overlay decoration */}
              <div className="absolute top-8 left-0 w-2 h-24 bg-gradient-to-b from-[#0041c1] to-[#001a5e] rounded-r-sm z-20" />
              
              <img 
                src="/about/main.png" 
                alt="Our Team" 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
          </div>

          {/* Right Column - Content & Stats */}
          <div className="flex flex-col gap-12">
            {/* Small Grid of Images */}
            <div className="grid grid-cols-2 gap-6">
              <div className="relative group rounded-2xl overflow-hidden aspect-[4/3] border border-white/5">
                <img src="/about/expert1.png" alt="Expert Working" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-white font-medium border border-white/10">Tech Blog</span>
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-white font-medium border border-white/10">Trends</span>
                </div>
              </div>
              <div className="relative group rounded-2xl overflow-hidden aspect-[4/3] border border-white/5">
                <img src="/about/expert2.png" alt="Team Meeting" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-white font-medium border border-white/10">Tech Blog</span>
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-white font-medium border border-white/10">Trends</span>
                </div>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-zinc-300 text-lg leading-relaxed max-w-2xl">
              At EpiqU, we don't just follow digital trends; we create them. Our journey is fueled by a passion for transforming complex visions into seamless, high-impact digital realities. From bespoke software to cinematic branding, we are the architects of your epic success.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-y border-white/5">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">{stat.value}</span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-medium leading-tight">{stat.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
