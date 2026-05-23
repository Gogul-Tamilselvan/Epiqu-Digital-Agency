"use client";
import { Button } from "@/components/ui/button";
import { EpicButton } from "@/components/ui/EpicButton";
import { ArrowRight, ArrowUpRight, TrendingUp, Users, Play, Heart, MessageCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40 pb-16 will-change-transform">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-subtle pointer-events-none" />

      {/* Static glow effects */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-muted/20 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-muted/10 to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">

          {/* Redesigned Badge Pill */}
          <div 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-3 px-1 py-1 pr-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-12 group hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer animate-fade-up"
          >
            <span className="bg-[#0041c1] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(0,65,193,0.3)]">
              New
            </span>
            <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors duration-300">
              360° Growth Solutions for Bold Brands
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6 animate-fade-up delay-100">
            <span className="text-white">Your Brand Was Born</span>
            <br />
            <span className="text-white">to Be </span>
            <span className="inline-block relative px-3 py-1 rounded-xl bg-primary/20 text-primary font-bold">Epic</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
            From magnetic branding and high-impact digital marketing to lightning-fast websites, cinematic videos, UGC that sells itself, and precision ad campaigns. we deliver 360° solutions that don't just grow your business… they make it unforgettable.
          </p>

          {/* Get Started CTA with Trust Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-up delay-300">
            <EpicButton
              className="min-w-[220px] text-base"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ignite Your Epic Era
            </EpicButton>

            {/* Trust Badge */}
            <div className="flex items-center gap-3">
              {/* Company Logo Stack */}
              <div className="flex -space-x-2.5 sm:-space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#1DB954] flex items-center justify-center shadow-md relative z-40 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:z-50 cursor-pointer">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FF5A5F] flex items-center justify-center shadow-md relative z-30 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:z-50 cursor-pointer">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.001 18.275c-1.353-1.194-2.673-2.423-3.783-3.592C6.149 12.534 5.25 10.758 5.25 9c0-3.176 2.574-5.75 5.75-5.75S16.75 5.824 16.75 9c0 1.758-.899 3.534-2.968 5.683-1.11 1.169-2.43 2.398-3.781 3.592zm0 2.174l.567-.486c1.447-1.275 2.878-2.608 4.082-3.876C18.932 13.645 20 11.401 20 9c0-4.418-3.582-8-8-8S4 4.582 4 9c0 2.401 1.068 4.645 3.35 7.087 1.204 1.268 2.635 2.601 4.082 3.876l.569.486z" />
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#635BFF] flex items-center justify-center shadow-md relative z-20 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:z-50 cursor-pointer">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#96BF48] flex items-center justify-center shadow-md relative z-10 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:z-50 cursor-pointer">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.756c-.022-.142-.17-.227-.291-.206l-2.904.455c-.031-.085-.067-.17-.106-.254-.391-.86-1.12-1.311-2.022-1.311-.048 0-.095.002-.143.005-.062-.073-.125-.143-.19-.21-.697-.714-1.593-1.079-2.66-1.079h-.016c-2.287.01-3.926 1.857-4.389 4.971-.364 2.441-1.097 3.97-1.458 4.582-.206-.02-.414-.03-.625-.03-1.33 0-2.485.366-3.308 1.047C.844 13.427.399 14.485.399 15.747c0 2.194 1.387 3.412 2.852 4.012l.325 3.052c.033.31.284.547.596.568l10.844.668c.155.009.305-.042.421-.142.116-.101.182-.246.182-.397l-.282-2.529z" />
                  </svg>
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col items-center text-center gap-1.5">
                <div className="flex items-center justify-center gap-1.5">
                  {[...Array(4)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <svg className="w-4 h-4" viewBox="0 0 20 20">
                    <defs>
                      <linearGradient id="halfStar">
                        <stop offset="50%" stopColor="#fbbf24" />
                        <stop offset="50%" stopColor="#374151" />
                      </linearGradient>
                    </defs>
                    <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="mt-0.5">
                  <span className="text-sm font-medium text-zinc-400 leading-snug">
                    <span className="mr-1">4.9</span>
                    Rated by Brands
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 max-w-[1440px] mx-auto animate-fade-up delay-400">

          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
            <div className="bg-white/[0.03] rounded-xl overflow-hidden border border-white/5">
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden lg:flex flex-col w-52 border-r border-white/10 p-4">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-foreground rounded-sm" />
                      <div className="w-2 h-2 bg-foreground rounded-sm" />
                    </div>
                    <span className="font-display font-semibold text-white">EpiqU</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-400 py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/5 hover:text-white">Profile</div>
                    <div className="text-sm text-white py-2 px-3 bg-white/10 rounded-lg border border-white/15 flex items-center gap-2 cursor-pointer">
                      Dashboard
                      <ArrowRight className="w-3 h-3 ml-auto" />
                    </div>
                    <div className="text-sm text-zinc-400 py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/5 hover:text-white">Campaigns</div>
                    <div className="text-sm text-zinc-400 py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/5 hover:text-white">Analytics</div>
                    <div className="text-sm text-zinc-400 py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/5 hover:text-white">Settings</div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-4 lg:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-semibold text-lg text-white">Growth Dashboard</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center text-xs font-medium text-white">
                        EQ
                      </div>
                      <span className="text-sm text-white hidden sm:block">EpiqU</span>
                    </div>
                  </div>

                  {/* Platform Stats Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
                          <Play className="w-3 h-3 text-white fill-white" />
                        </div>
                        <span className="text-xs text-zinc-400">YouTube</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-white">124K</div>
                      <div className="flex items-center gap-1 text-blue-400">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+18.2%</span>
                      </div>
                    </div>

                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                          <Heart className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-zinc-400">Instagram</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-white">89.5K</div>
                      <div className="flex items-center gap-1 text-blue-400">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+24.8%</span>
                      </div>
                    </div>

                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                          <Users className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-zinc-400">LinkedIn</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-white">45.2K</div>
                      <div className="flex items-center gap-1 text-blue-400">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+12.4%</span>
                      </div>
                    </div>

                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">f</span>
                        </div>
                        <span className="text-xs text-zinc-400">Meta Ads</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-white">$12.4K</div>
                      <div className="flex items-center gap-1 text-blue-400">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+8.5%</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Latest Leads */}
                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-4 transition-all duration-200 hover:bg-white/[0.08]">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-white">Latest Leads</div>
                        <span className="text-xs text-zinc-400 cursor-pointer hover:text-white transition-colors">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.05] cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                              <span className="text-xs font-bold text-blue-400">1</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">Custom Software</div>
                              <div className="text-xs text-zinc-400">New inquiry</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-emerald-400">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">Hot</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.05] cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                              <span className="text-xs font-bold text-purple-400">2</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">Content Creation</div>
                              <div className="text-xs text-zinc-400">New inquiry</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-emerald-400">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">Warm</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.05] cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                              <span className="text-xs font-bold text-orange-400">3</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">Ecommerce Store</div>
                              <div className="text-xs text-zinc-400">New inquiry</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-emerald-400">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">Hot</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Ad Performance */}
                    <div className="hidden lg:block bg-white/[0.05] border border-white/10 rounded-xl p-4 transition-all duration-200 hover:bg-white/[0.08]">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-white">Ad Performance</div>
                        <span className="text-xs text-zinc-400 cursor-pointer hover:text-white transition-colors">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-blue-400">M</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">Meta Campaign</div>
                              <div className="text-xs text-zinc-400">ROI: 342%</div>
                            </div>
                          </div>
                          <span className="text-xs text-white">$8,245.50</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-emerald-400">G</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">Google Ads</div>
                              <div className="text-xs text-zinc-400">ROI: 285%</div>
                            </div>
                          </div>
                          <span className="text-xs text-white">$12,890.24</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-red-400">Y</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-white">YouTube Ads</div>
                              <div className="text-xs text-zinc-400">ROI: 198%</div>
                            </div>
                          </div>
                          <span className="text-xs text-white">$5,432.18</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
