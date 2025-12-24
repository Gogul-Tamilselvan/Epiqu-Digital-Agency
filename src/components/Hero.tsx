import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, TrendingUp, Play, Heart, MessageCircle, Users, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden pt-28 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      {/* Golden glow effects */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl opacity-40 animate-pulse-soft" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-3xl opacity-30 animate-pulse-soft delay-200" />
      
      {/* Decorative curved lines */}
      <svg className="absolute top-1/3 right-0 w-1/2 h-auto opacity-20" viewBox="0 0 500 300" fill="none">
        <path d="M0,150 Q125,50 250,150 T500,150" stroke="hsl(45 60% 40%)" strokeWidth="0.5" fill="none" />
        <path d="M0,180 Q125,80 250,180 T500,180" stroke="hsl(45 60% 40%)" strokeWidth="0.3" fill="none" />
      </svg>

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Text Section */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          {/* Headline */}
          <h1 className="animate-fade-up text-5xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.15] tracking-tight mb-6">
            <span className="text-gradient">Crafting Bold Brands with</span>
            <br />
            <span className="text-gradient-gold italic font-light">Strategic, Thoughtful Design</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up delay-100 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            At EpiqU, we're all about helping businesses take on the big challenges out there. We've got your back with personalised solutions, guiding you from your strategy all the way to success in a competitive market.
          </p>

          {/* CTA Section */}
          <div className="animate-fade-up delay-200 flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* CTA Button */}
            <Button variant="default" size="lg" className="min-w-[180px] gap-2 rounded-full px-8">
              Get Started
              <ArrowUpRight className="w-4 h-4" />
            </Button>

            {/* Avatar Stack + Rating */}
            <div className="flex items-center gap-4">
              {/* Avatar Stack */}
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center text-xs font-medium text-primary-foreground">
                  JD
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-medium text-white">
                  SK
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-medium text-white">
                  MR
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-xs font-medium text-white">
                  AL
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">Trusted by 1000+ clients</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="animate-fade-up delay-400 mt-8 max-w-6xl mx-auto">
          <div className="glass-card rounded-2xl p-3 shadow-soft shadow-gold">
            <div className="bg-card/80 rounded-xl overflow-hidden">
              {/* Dashboard Layout */}
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden lg:flex flex-col w-52 border-r border-border/50 p-4">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-primary rounded-sm" />
                      <div className="w-2 h-2 bg-primary rounded-sm" />
                    </div>
                    <span className="font-display font-semibold text-foreground">EpiqU</span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground py-2 px-3">Profile</div>
                    <div className="text-sm text-foreground py-2 px-3 bg-primary/20 rounded-lg border border-primary/30 flex items-center gap-2">
                      Dashboard
                      <ArrowRight className="w-3 h-3 ml-auto" />
                    </div>
                    <div className="text-sm text-muted-foreground py-2 px-3">Campaigns</div>
                    <div className="text-sm text-muted-foreground py-2 px-3">Analytics</div>
                    <div className="text-sm text-muted-foreground py-2 px-3">Settings</div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-4 lg:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-semibold text-lg text-foreground">Dashboard</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center text-xs font-medium text-primary-foreground">
                        AA
                      </div>
                      <span className="text-sm text-foreground hidden sm:block">Admin User</span>
                    </div>
                  </div>

                  {/* Platform Stats Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {/* YouTube Stats */}
                    <div className="glass-card-dark rounded-xl p-3">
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

                    {/* Instagram Stats */}
                    <div className="glass-card-dark rounded-xl p-3">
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

                    {/* LinkedIn Stats */}
                    <div className="glass-card-dark rounded-xl p-3">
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

                    {/* Meta Ads */}
                    <div className="glass-card-dark rounded-xl p-3">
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
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Social Engagement</div>
                        <span className="text-xs text-primary">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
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
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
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
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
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
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Ad Performance</div>
                        <span className="text-xs text-primary">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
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
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-primary">G</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Google Ads</div>
                              <div className="text-xs text-muted-foreground">ROI: 285%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$12,890.24</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-red-400">Y</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">YouTube Ads</div>
                              <div className="text-xs text-muted-foreground">ROI: 198%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$5,420.00</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-purple-400">L</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">LinkedIn Ads</div>
                              <div className="text-xs text-muted-foreground">ROI: 156%</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$3,200.00</span>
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
