import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, TrendingUp, Users, Play, Heart, MessageCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      {/* Static glow effects */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-muted/20 to-transparent blur-3xl" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-muted/10 to-transparent blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Announcement Badge */}
          {/* Announcement Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 border border-border/30 bg-muted/30 animate-fade-up">
            <span className="text-sm text-muted-foreground">Welcome to EpiqU — Your Growth Partner</span>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-6 animate-fade-up delay-100">
            <span className="text-foreground">Elevate Your Brand</span>
            <br />
            <span className="text-foreground">With EpiqU</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
            From digital marketing & branding to web development, video production, and influencer campaigns — we deliver 15+ end-to-end creative solutions to scale your business.
          </p>

          {/* Get Started CTA with Trust Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-up delay-300">
            <Button 
              size="lg" 
              className="min-w-[200px] gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium shadow-lg shadow-foreground/20"
              onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Make Epic You
              <ArrowUpRight className="w-4 h-4" />
            </Button>
            
            {/* Trust Badge */}
            <div className="flex items-center gap-3">
              {/* Avatar Stack */}
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xs font-medium text-white">
                  JD
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-xs font-medium text-white">
                  MK
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-xs font-medium text-white">
                  AS
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-xs font-medium text-white">
                  RW
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">Trusted by 1000+ clients</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 max-w-6xl mx-auto animate-fade-up delay-400">
          <div className="glass-card rounded-2xl p-3 shadow-soft">
            <div className="bg-card rounded-xl overflow-hidden">
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden lg:flex flex-col w-52 border-r border-border/50 p-4">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-foreground rounded-sm" />
                      <div className="w-2 h-2 bg-foreground rounded-sm" />
                    </div>
                    <span className="font-display font-semibold text-foreground">EpiqU</span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-secondary/50 hover:text-foreground">Profile</div>
                    <div className="text-sm text-foreground py-2 px-3 bg-secondary rounded-lg border border-border/30 flex items-center gap-2 cursor-pointer">
                      Dashboard
                      <ArrowRight className="w-3 h-3 ml-auto" />
                    </div>
                    <div className="text-sm text-muted-foreground py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-secondary/50 hover:text-foreground">Campaigns</div>
                    <div className="text-sm text-muted-foreground py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-secondary/50 hover:text-foreground">Analytics</div>
                    <div className="text-sm text-muted-foreground py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-secondary/50 hover:text-foreground">Settings</div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-4 lg:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-semibold text-lg text-foreground">Dashboard</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center text-xs font-medium text-foreground">
                        GT
                      </div>
                      <span className="text-sm text-foreground hidden sm:block">Gogul Tamillselvan</span>
                    </div>
                  </div>

                  {/* Platform Stats Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div className="glass-card-dark rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-secondary/70 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
                          <Play className="w-3 h-3 text-white fill-white" />
                        </div>
                        <span className="text-xs text-muted-foreground">YouTube</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-foreground">124K</div>
                      <div className="flex items-center gap-1 text-green-500">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+18.2%</span>
                      </div>
                    </div>

                    <div className="glass-card-dark rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-secondary/70 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                          <Heart className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-muted-foreground">Instagram</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-foreground">89.5K</div>
                      <div className="flex items-center gap-1 text-green-500">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+24.8%</span>
                      </div>
                    </div>

                    <div className="glass-card-dark rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-secondary/70 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                          <Users className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-muted-foreground">LinkedIn</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-foreground">45.2K</div>
                      <div className="flex items-center gap-1 text-green-500">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+12.4%</span>
                      </div>
                    </div>

                    <div className="glass-card-dark rounded-xl p-3 cursor-pointer transition-all duration-200 hover:bg-secondary/70 hover:scale-[1.02] hover:border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">f</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Meta Ads</span>
                      </div>
                      <div className="text-xl font-display font-semibold text-foreground">$12.4K</div>
                      <div className="flex items-center gap-1 text-green-500">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs">+8.5%</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Social Engagement */}
                    <div className="glass-card-dark rounded-xl p-4 transition-all duration-200 hover:bg-secondary/60">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Social Engagement</div>
                        <span className="text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20 cursor-pointer transition-all duration-200 hover:bg-muted/40 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                              <Play className="w-4 h-4 text-red-400 fill-red-400" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">YouTube Views</div>
                              <div className="text-xs text-muted-foreground">Last 30 days</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">2.4M</div>
                            <div className="flex items-center gap-1 text-green-500">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">+32.1%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20 cursor-pointer transition-all duration-200 hover:bg-muted/40 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                              <Heart className="w-4 h-4 text-pink-400" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Instagram Likes</div>
                              <div className="text-xs text-muted-foreground">Last 30 days</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">856K</div>
                            <div className="flex items-center gap-1 text-green-500">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">+28.4%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20 cursor-pointer transition-all duration-200 hover:bg-muted/40 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                              <MessageCircle className="w-4 h-4 text-blue-400" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">LinkedIn Impressions</div>
                              <div className="text-xs text-muted-foreground">Last 30 days</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">1.2M</div>
                            <div className="flex items-center gap-1 text-green-500">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">+15.7%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Ad Performance */}
                    <div className="glass-card-dark rounded-xl p-4 transition-all duration-200 hover:bg-secondary/60">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Ad Performance</div>
                        <span className="text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-muted/30 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-blue-400">M</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Meta Campaign</div>
                              <div className="text-xs text-muted-foreground">ROI: 342%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$8,245.50</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-muted/30 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-emerald-400">G</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Google Ads</div>
                              <div className="text-xs text-muted-foreground">ROI: 285%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$12,890.24</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-muted/30 hover:scale-[1.01]">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-red-400">Y</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">YouTube Ads</div>
                              <div className="text-xs text-muted-foreground">ROI: 198%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$5,432.18</span>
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
