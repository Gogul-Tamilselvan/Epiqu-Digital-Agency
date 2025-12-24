import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, TrendingUp, TrendingDown, Eye, MousePointerClick, Users, Play, Heart, MessageCircle, Sparkles } from "lucide-react";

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

          {/* Social Platform Icons */}
          <div className="animate-fade-up delay-200 flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center">
                <Play className="w-3 h-3 text-white fill-white" />
              </div>
              <span className="text-sm text-foreground">YouTube</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-sm text-foreground">Instagram</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <span className="text-sm text-foreground">LinkedIn</span>
            </div>
          </div>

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
        <div className="animate-fade-up delay-500 mt-16 max-w-6xl mx-auto">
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
