import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, TrendingUp, TrendingDown, Eye, MousePointerClick, DollarSign, BarChart3, PieChart, Target } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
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
        <div className="max-w-4xl mx-auto text-center">
          {/* Announcement Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 glass-card px-5 py-2.5 rounded-full mb-8 border-primary/20">
            <span className="text-sm text-muted-foreground">Gateway to the Future of Marketing</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 text-5xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-6">
            <span className="text-gradient">Digital Marketing</span>
            <br />
            <span className="text-gradient-gold">Sailing the World of Ads</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up delay-200 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore cutting-edge solutions in Meta Ads, Google Ads, and performance marketing.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="default" size="lg" className="min-w-[160px] gap-2">
              Start Now
              <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="min-w-[160px] bg-foreground text-background hover:bg-foreground/90 border-foreground">
              View Services
            </Button>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="animate-fade-up delay-500 mt-16 max-w-5xl mx-auto">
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
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-600 flex items-center justify-center text-xs font-medium text-primary-foreground">
                        AA
                      </div>
                      <span className="text-sm text-foreground hidden sm:block">Admin User</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {/* Ad Spend Card */}
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="text-xs text-muted-foreground mb-1">Ad Spend</div>
                      <div className="text-2xl font-display font-semibold text-foreground">$ 24,580.74</div>
                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/30">
                        <div>
                          <div className="text-xs text-muted-foreground">ROI</div>
                          <div className="text-sm font-medium text-foreground">342%</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">Revenue</div>
                          <div className="text-sm font-medium text-foreground">$ 84,065.12</div>
                        </div>
                      </div>
                    </div>

                    {/* Platforms Card */}
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="text-xs text-muted-foreground mb-3">Platforms</div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full border-4 border-primary flex items-center justify-center">
                          <span className="text-xs text-primary font-medium">55%</span>
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            <span className="text-xs text-foreground">Meta Ads</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-xs text-foreground">Google Ads</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <span className="text-xs text-foreground">TikTok Ads</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Conversions Card */}
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-xs text-muted-foreground">Conversions</div>
                        <span className="text-xs text-primary">View all</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                              <Target className="w-3 h-3 text-blue-400" />
                            </div>
                            <span className="text-xs text-foreground">Lead Gen</span>
                          </div>
                          <span className="text-xs font-medium text-foreground">2,847</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                              <MousePointerClick className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-xs text-foreground">Purchases</span>
                            <TrendingUp className="w-3 h-3 text-green-500" />
                          </div>
                          <span className="text-xs font-medium text-foreground">1,234</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                              <Eye className="w-3 h-3 text-green-400" />
                            </div>
                            <span className="text-xs text-foreground">Sign Ups</span>
                          </div>
                          <span className="text-xs font-medium text-foreground">4,521</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Campaign Performance */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Campaign Performance</div>
                        <span className="text-xs text-primary">View all</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                              <BarChart3 className="w-4 h-4 text-blue-400" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Meta - Awareness</div>
                              <div className="text-xs text-muted-foreground">Active</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">$ 8,245.50</div>
                            <div className="flex items-center gap-1 text-green-500">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">+12.5%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                              <PieChart className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Google - Search</div>
                              <div className="text-xs text-muted-foreground">Active</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">$ 12,890.24</div>
                            <div className="flex items-center gap-1 text-green-500">
                              <TrendingUp className="w-3 h-3" />
                              <span className="text-xs">+8.2%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                              <DollarSign className="w-4 h-4 text-green-400" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">TikTok - Conversion</div>
                              <div className="text-xs text-muted-foreground">Paused</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-foreground">$ 3,445.00</div>
                            <div className="flex items-center gap-1 text-red-500">
                              <TrendingDown className="w-3 h-3" />
                              <span className="text-xs">-2.1%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="glass-card-dark rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-foreground">Recent Activity</div>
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
                              <div className="text-xs text-muted-foreground">Budget increased</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$ 5,000.00</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-primary">G</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">Google Display</div>
                              <div className="text-xs text-muted-foreground">New creative added</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$ 2,150.75</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-green-400">T</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">TikTok Spark</div>
                              <div className="text-xs text-muted-foreground">Campaign paused</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$ 1,840.40</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                              <span className="text-xs font-medium text-purple-400">L</span>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-foreground">LinkedIn Ads</div>
                              <div className="text-xs text-muted-foreground">New campaign</div>
                            </div>
                          </div>
                          <span className="text-xs text-foreground">$ 3,200.00</span>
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
