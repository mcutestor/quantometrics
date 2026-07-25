import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Search, 
  User, 
  Folder, 
  ExternalLink,
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { BlogPost, BlogSubPage } from '../types';

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'co-integration',
    title: 'Multi-Asset Co-integration in High-Volatility Environments',
    excerpt: 'An in-depth review of vector error correction models (VECM) for market-neutral crypto statistical arbitrage.',
    content: `Quantitative financial theory dictates that although separate asset price series might behave in an unpredictable (non-stationary) fashion, certain linear combinations of these price vectors can form a highly stationary relationship. This stationary spread represents a reversion target, making it perfect for automated cross-market arbitrage algorithms.

### 1. Vector Error Correction Models (VECM)
To establish this, we model the cointegration vectors through Johansen's eigenvalue procedure. In the context of assets like BTC/ETH or SOL/AVAX, the transaction intensity shifts our cointegrating coefficients.
We analyze structural break points dynamically to realign the hedging ratios:

Spread = ln(Asset_1) - β * ln(Asset_2) - c

Where β is the optimized co-integration coefficient calculated via Ordinary Least Squares (OLS) over rolling 72-hour Tick Aggregates.

### 2. High-Frequency Order Book Integration
Once the stationary hedge spread is formulated, trading signals are computed by standard deviation offsets (Z-scores).
- Z-score > 2.0: Initiate Short Spread (Sell Asset 1, Buy Asset 2)
- Z-score < -2.0: Initiate Long Spread (Buy Asset 1, Sell Asset 2)
- Z-score = 0.0: Close all positions.

In production environments, execution latency must remain under 15 milliseconds to secure order book margins before spreads revert.`,
    category: 'finance',
    date: 'Jul 09, 2026',
    readTime: '6 min read',
    author: {
      name: 'Dr. Sarah Lin',
      role: 'Lead Quant Researcher',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'lstm-convergence',
    title: 'LSTM Convergence Limits on Order Book Imbalances',
    excerpt: 'Analyzing optimization thresholds of recurrent neural networks when predicting short-horizon order velocities.',
    content: `Recurrent architectures, specifically Long Short-Term Memory (LSTM) networks, are highly proficient at modeling sequential datasets. However, when predicting microsecond tick price trends based on L2 Order Book Imbalances, gradients are prone to rapid vanishing or explosion. This paper details optimal hyperparameter thresholds to prevent training stagnation.

### 1. The Hazard of Massive Batch Sizes
While large batch sizes (e.g. 1024 sequences) speed up PyTorch matrix operations on GPUs, they wash out microsecond order book anomalies. High frequency order books act in non-Gaussian, discrete jumps. Setting batch sizes to 32 or 64 provides localized stochastic noise that forces the LSTM nodes to adapt to immediate liquidity gaps.

### 2. Tuning Learning Rates (α) with Cosine Annealing
Instead of standard static learning rates, we propose a Cosine Annealing scheduler starting at α=0.001, scaling down to α=0.0001:

- **Epoch 1-50**: Explore coarse parameter landscapes. High learning rate allows quick descent.
- **Epoch 51-150**: Fine-tune localized weights. Small adjustments prevent model divergence.

Validation outputs indicate a 14.2% reduction in Mean Absolute Percentage Error (MAPE) when training models with cosine rate decays compared to Adam static learning.`,
    category: 'science',
    date: 'Jul 04, 2026',
    readTime: '8 min read',
    author: {
      name: 'Alex Rivera',
      role: 'Machine Learning Specialist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
    }
  },
  {
    id: 'packet-parsing',
    title: 'Zero-Copy UDP Packet Parsing for Low-Latency Tick Feeds',
    excerpt: 'How we utilize C++ memory-mapped bypass rings to ingest 400k ticks per second under 10 microseconds.',
    content: `Ingesting massive raw network tick feeds from public crypto exchanges is a major bottleneck for quantitative execution clusters. Traditional operating system kernel network stacks require multiple memory copy steps before binary tick streams are readable by application processes. This article outlines low-latency zero-copy designs.

### 1. Kernel Bypass with Intel DPDK
By deploying kernel-bypass network interface cards (NICs), raw UDP packets bypass the OS network buffer entirely. Instead, packets write directly into application user-space memory pools through ring buffers.

### 2. Zero-Copy Struct Casting
In standard Node.js or high-level environments, JSON parsing adds catastrophic garbage collection pauses. Our C++ backend casts binary UDP packet arrays directly into compact packed memory structs:

struct __attribute__((__packed__)) TickPacket {
    uint32_t timestamp_sec;
    uint32_t timestamp_nsec;
    char ticker[8];
    uint64_t price_raw;  // Fixed-point representation
    uint64_t volume_raw;
};

By bypassing memory allocation and string decoding, serialization time drops to 1.8 microseconds per packet, enabling seamless processing of 74,000 tickers/second inside the quantmetrics gateway.`,
    category: 'tech',
    date: 'Jun 28, 2026',
    readTime: '5 min read',
    author: {
      name: 'Elena Rostova',
      role: 'Infrastructure Architect',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120'
    }
  }
];

interface BlogSectionProps {
  activeSubPage: BlogSubPage;
  setActiveSubPage: (sub: BlogSubPage) => void;
}

export default function BlogSection({
  activeSubPage,
  setActiveSubPage
}: BlogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filter blog posts based on category and search query
  const filteredPosts = BLOG_POSTS.filter(post => {
    const categoryMatch = activeSubPage === 'all' || post.category === activeSubPage;
    const queryMatch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && queryMatch;
  });

  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1800px] mx-auto">
        
        {/* IF ARTICLE IS DETAILED / SELECTED */}
        {selectedPost ? (
          <div className="space-y-8 animate-fade-in max-w-3xl mx-auto">
            <button
              id="back-to-blog-list-btn"
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              back to articles
            </button>

            <div className="space-y-4">
              <span className="px-2 py-0.5 rounded-sm bg-zinc-100 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-[10px] font-mono font-bold text-zinc-500 uppercase">
                # {selectedPost.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white tracking-tighter">
                {selectedPost.title}
              </h1>

              {/* Author & Meta Grid */}
              <div className="flex items-center gap-3 pt-2">
                <img 
                  src={selectedPost.author.avatar} 
                  alt={selectedPost.author.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 object-cover"
                />
                <div className="text-xs font-mono">
                  <div className="font-bold text-zinc-800 dark:text-zinc-200">{selectedPost.author.name}</div>
                  <div className="text-zinc-400 text-[10px]">{selectedPost.author.role}</div>
                </div>
                <div className="ml-auto flex items-center gap-3 text-[10px] text-zinc-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedPost.readTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Markdown styled Content Body */}
            <article className="prose dark:prose-invert max-w-none text-sm text-zinc-600 dark:text-slate-400 leading-relaxed space-y-6 pt-6 border-t border-zinc-100 dark:border-white/5">
              {/* Splitting content by double carriage returns to display beautifully formatted paragraphs */}
              {selectedPost.content.split('\n\n').map((para, i) => {
                if (para.startsWith('###')) {
                  return (
                    <h3 key={i} className="text-base font-mono font-bold text-zinc-900 dark:text-white pt-4">
                      {para.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (para.startsWith('-')) {
                  return (
                    <ul key={i} className="list-disc list-inside space-y-1.5 pl-4 font-mono text-xs text-zinc-500 dark:text-slate-400">
                      {para.split('\n').map((li, liIdx) => (
                        <li key={liIdx}>{li.replace('-', '').trim()}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="whitespace-pre-wrap">
                    {para}
                  </p>
                );
              })}
            </article>

            {/* Footer warning */}
            <div className="pt-10 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>Domain: cryptoquantmetrics.online</span>
              <a 
                href="https://cryptoquantmetrics.online" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="flex items-center gap-1 text-[10px] text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                Launch applet <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        ) : (
          /* OTHERWISE: DISPLAY ARTICLE DIRECTORY */
          <div className="space-y-10">
            
            {/* Directory Header & Search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-200 dark:border-white/5 pb-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white tracking-tighter">quantmetrics Research Blog</h1>
                <p className="text-sm text-zinc-500 dark:text-slate-450">
                  Technical updates, statistical theories, and quantitative computational metrics.
                </p>
              </div>

              {/* Sub filters */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex border border-zinc-200 dark:border-white/10 rounded p-0.5 bg-zinc-50 dark:bg-[#0E0E11] text-xs font-mono">
                  {(['all', 'science', 'tech', 'finance'] as BlogSubPage[]).map((tab) => (
                    <button
                      key={tab}
                      id={`blog-tab-${tab}`}
                      onClick={() => setActiveSubPage(tab)}
                      className={`px-3 py-1.5 rounded-sm transition-all cursor-pointer ${
                        activeSubPage === tab
                          ? 'bg-white dark:bg-white/5 text-zinc-950 dark:text-white shadow-sm font-semibold border border-zinc-200/50 dark:border-white/5'
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-400" />
                  <input
                    id="blog-search-input"
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-4 py-1.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded text-xs font-mono text-zinc-800 dark:text-zinc-200 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Articles Grid List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPosts.map(post => (
                <div 
                  key={post.id}
                  id={`blog-card-${post.id}`}
                  onClick={() => setSelectedPost(post)}
                  className="group rounded border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-white/10 transition-all cursor-pointer hover:shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-sm bg-zinc-100 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-[9px] font-mono font-bold text-zinc-450 uppercase">
                        # {post.category}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-450 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-zinc-50 dark:border-white/5 flex items-center gap-3.5 mt-6">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-zinc-200 dark:border-white/10"
                    />
                    <div className="text-[10px] font-mono">
                      <div className="font-bold text-zinc-700 dark:text-zinc-350">{post.author.name}</div>
                      <div className="text-zinc-400">{post.date}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400 ml-auto group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}

              {filteredPosts.length === 0 && (
                <div className="col-span-1 md:col-span-3 text-center py-20 rounded border border-dashed border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-3">
                  <BookOpen className="w-8 h-8 text-zinc-300 mx-auto" />
                  <p className="text-xs font-mono text-zinc-500 italic">
                    No articles match your active filter criteria.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
