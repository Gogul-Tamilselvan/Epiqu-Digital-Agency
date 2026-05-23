import { useMemo } from "react";
import { Blog } from "@/hooks/useBlogs";
import { Product } from "@/hooks/useProducts";
import { ClientStory } from "@/types/story";
import {
  Heart, Eye, TrendingUp, Package, BookOpen, Users,
  DollarSign, BarChart2, Award, Star, Download, ArrowUp, ArrowDown
} from "lucide-react";

interface Props {
  blogs: Blog[];
  stories: ClientStory[];
  products: Product[];
}

// A small inline bar chart using divs
const MiniBar = ({ value, max, color = "#0041c1" }: { value: number; max: number; color?: string }) => {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
};

// Metric card
const MetricCard = ({
  label, value, icon: Icon, sub, trend, color = "#0041c1"
}: {
  label: string; value: string | number; icon: any; sub?: string;
  trend?: { dir: "up" | "down"; text: string }; color?: string;
}) => (
  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6 flex flex-col gap-3 relative overflow-hidden group hover:border-[#0041c1]/20 transition-colors">
    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none" style={{ backgroundColor: `${color}08` }} />
    <div className="flex items-center justify-between">
      <span className="text-zinc-400 text-sm font-medium">{label}</span>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/5" style={{ backgroundColor: `${color}15` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
    </div>
    <span className="text-4xl font-display font-semibold text-white tracking-tight">{value}</span>
    <div className="flex items-center justify-between mt-auto">
      {sub && <span className="text-zinc-500 text-xs">{sub}</span>}
      {trend && (
        <span className={`flex items-center gap-1 text-xs font-medium ${trend.dir === "up" ? "text-[#0041c1]" : "text-red-400"}`}>
          {trend.dir === "up" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          {trend.text}
        </span>
      )}
    </div>
  </div>
);

// Leaderboard row
const LeaderRow = ({
  rank, title, sub, metric, metricLabel, metricColor, max
}: {
  rank: number; title: string; sub?: string;
  metric: number; metricLabel: string; metricColor: string; max: number;
}) => (
  <div className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
    <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold
      ${rank === 1 ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" :
        rank === 2 ? "bg-zinc-400/10 text-zinc-300 border border-zinc-500/20" :
        rank === 3 ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" :
        "bg-white/5 text-zinc-500 border border-white/5"}`}>
      {rank}
    </span>
    <div className="flex-1 min-w-0">
      <p className="text-white text-sm font-medium truncate">{title}</p>
      {sub && <p className="text-zinc-500 text-xs truncate">{sub}</p>}
    </div>
    <div className="flex items-center gap-3 shrink-0 w-40">
      <MiniBar value={metric} max={max} color={metricColor} />
      <span className="text-xs font-semibold w-12 text-right" style={{ color: metricColor }}>
        {metric.toLocaleString()} <span className="text-zinc-600 font-normal text-[10px]">{metricLabel}</span>
      </span>
    </div>
  </div>
);

export const AdminAnalytics = ({ blogs, stories, products }: Props) => {
  const publishedBlogs = useMemo(() => blogs.filter(b => b.published), [blogs]);
  const publishedStories = useMemo(() => stories.filter(s => s.published), [stories]);
  const publishedProducts = useMemo(() => products.filter(p => p.published), [products]);

  // Aggregated totals
  const totalBlogLikes = useMemo(() => publishedBlogs.reduce((s, b) => s + (b.likes || 0), 0), [publishedBlogs]);
  const totalBlogViews = useMemo(() => publishedBlogs.reduce((s, b) => s + (b.views || 0), 0), [publishedBlogs]);
  const totalStoryLikes = useMemo(() => publishedStories.reduce((s, s2) => s + (s2.likes || 0), 0), [publishedStories]);
  const totalStoryViews = useMemo(() => publishedStories.reduce((s, s2) => s + (s2.views || 0), 0), [publishedStories]);
  const totalDownloads = useMemo(() => publishedProducts.reduce((s, p) => s + (p.downloads || 0), 0), [publishedProducts]);

  // Estimated earnings — prices are stored in INR (e.g. "₹999", "₹1,499")
  const estimatedEarnings = useMemo(() => {
    return publishedProducts.reduce((sum, p) => {
      // Strip everything except digits and dots (handles ₹, $, ,  etc.)
      const price = parseFloat((p.price || "0").replace(/[^0-9.]/g, "")) || 0;
      return sum + price * (p.downloads || 0);
    }, 0);
  }, [publishedProducts]);

  // Sorted leaderboards
  const topBlogsByLikes = useMemo(() => [...publishedBlogs].sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 5), [publishedBlogs]);
  const topBlogsByViews = useMemo(() => [...publishedBlogs].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5), [publishedBlogs]);
  const topStoriesByLikes = useMemo(() => [...publishedStories].sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 5), [publishedStories]);
  const topStoriesByViews = useMemo(() => [...publishedStories].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5), [publishedStories]);
  const topProductsByDownloads = useMemo(() => [...publishedProducts].sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 5), [publishedProducts]);

  const maxBlogLike = topBlogsByLikes[0]?.likes || 1;
  const maxBlogView = topBlogsByViews[0]?.views || 1;
  const maxStoryLike = topStoriesByLikes[0]?.likes || 1;
  const maxStoryView = topStoriesByViews[0]?.views || 1;
  const maxDownload = topProductsByDownloads[0]?.downloads || 1;

  return (
    <div className="space-y-10 animate-fade-in">

      {/* Summary KPI cards */}
      <div>
        <h2 className="text-lg font-display font-medium text-white mb-5 flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-[#0041c1]" /> Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            label="Total Blog Views"
            value={totalBlogViews.toLocaleString()}
            icon={Eye}
            sub={`${publishedBlogs.length} published blogs`}
            color="#60a5fa"
          />
          <MetricCard
            label="Total Likes"
            value={(totalBlogLikes + totalStoryLikes).toLocaleString()}
            icon={Heart}
            sub={`Blogs + Stories`}
            color="#f472b6"
          />
          <MetricCard
            label="Product Downloads"
            value={totalDownloads.toLocaleString()}
            icon={Download}
            sub={`${publishedProducts.length} products live`}
            color="#0041c1"
          />
          <MetricCard
            label="Est. Earnings (INR)"
            value={
              estimatedEarnings > 0
                ? `₹${estimatedEarnings.toLocaleString("en-IN")}`
                : totalDownloads === 0 ? "No sales yet" : "—"
            }
            icon={DollarSign}
            sub="Downloads × product price"
            color="#fbbf24"
          />
        </div>
      </div>

      {/* Second row KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <MetricCard
          label="Published Blogs"
          value={publishedBlogs.length}
          icon={BookOpen}
          sub={`${blogs.length - publishedBlogs.length} drafts`}
          color="#a78bfa"
        />
        <MetricCard
          label="Client Stories"
          value={publishedStories.length}
          icon={Users}
          sub={`${totalStoryViews.toLocaleString()} total views`}
          color="#34d399"
        />
        <MetricCard
          label="Store Products"
          value={publishedProducts.length}
          icon={Package}
          sub={`${products.length - publishedProducts.length} unpublished`}
          color="#fb923c"
        />
      </div>

      {/* Leaderboards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Most Liked Blogs */}
        <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Heart className="w-4 h-4 text-pink-400" />
            <h3 className="text-white font-medium">Most Liked Blogs</h3>
          </div>
          {topBlogsByLikes.length === 0 ? (
            <p className="text-zinc-500 text-sm py-8 text-center">No blog likes data yet</p>
          ) : topBlogsByLikes.map((b, i) => (
            <LeaderRow
              key={b.id} rank={i + 1} title={b.title} sub={b.author}
              metric={b.likes || 0} metricLabel="likes" metricColor="#f472b6" max={maxBlogLike}
            />
          ))}
        </div>

        {/* Most Viewed Blogs */}
        <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Eye className="w-4 h-4 text-blue-400" />
            <h3 className="text-white font-medium">Most Viewed Blogs</h3>
          </div>
          {topBlogsByViews.length === 0 ? (
            <p className="text-zinc-500 text-sm py-8 text-center">No blog view data yet</p>
          ) : topBlogsByViews.map((b, i) => (
            <LeaderRow
              key={b.id} rank={i + 1} title={b.title} sub={b.author}
              metric={b.views || 0} metricLabel="views" metricColor="#60a5fa" max={maxBlogView}
            />
          ))}
        </div>

        {/* Most Liked Client Stories */}
        <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-emerald-400" />
            <h3 className="text-white font-medium">Most Liked Client Stories</h3>
          </div>
          {topStoriesByLikes.length === 0 ? (
            <p className="text-zinc-500 text-sm py-8 text-center">No story likes data yet</p>
          ) : topStoriesByLikes.map((s, i) => (
            <LeaderRow
              key={s.id} rank={i + 1} title={s.title} sub={s.clientName}
              metric={s.likes || 0} metricLabel="likes" metricColor="#34d399" max={maxStoryLike}
            />
          ))}
        </div>

        {/* Most Viewed Client Stories */}
        <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-4 h-4 text-violet-400" />
            <h3 className="text-white font-medium">Most Viewed Client Stories</h3>
          </div>
          {topStoriesByViews.length === 0 ? (
            <p className="text-zinc-500 text-sm py-8 text-center">No story view data yet</p>
          ) : topStoriesByViews.map((s, i) => (
            <LeaderRow
              key={s.id} rank={i + 1} title={s.title} sub={s.clientName}
              metric={s.views || 0} metricLabel="views" metricColor="#a78bfa" max={maxStoryView}
            />
          ))}
        </div>

      </div>

      {/* Product Downloads Leaderboard - full width */}
      <div className="bg-[#111]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Star className="w-4 h-4 text-[#0041c1]" />
          <h3 className="text-white font-medium">Top Downloaded Products</h3>
          {totalDownloads === 0 && <span className="text-zinc-600 text-xs ml-auto">Downloads will populate after purchases via checkout</span>}
        </div>
        {topProductsByDownloads.length === 0 ? (
          <p className="text-zinc-500 text-sm py-8 text-center">No products published yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-x-10">
            <div>
              {topProductsByDownloads.slice(0, 3).map((p, i) => (
                <LeaderRow
                  key={p.id} rank={i + 1} title={p.title} sub={p.price}
                  metric={p.downloads || 0} metricLabel="dl" metricColor="#0041c1" max={maxDownload}
                />
              ))}
            </div>
            <div>
              {topProductsByDownloads.slice(3).map((p, i) => (
                <LeaderRow
                  key={p.id} rank={i + 4} title={p.title} sub={p.price}
                  metric={p.downloads || 0} metricLabel="dl" metricColor="#0041c1" max={maxDownload}
                />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
