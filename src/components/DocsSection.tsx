import { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Code, 
  Copy, 
  Check, 
  Terminal, 
  ArrowRight, 
  Lock, 
  Cloud,
  FileText,
  ChevronRight
} from 'lucide-react';
import { DocItem } from '../types';

const DOCUMENTATION_ITEMS: DocItem[] = [
  {
    id: 'intro',
    category: 'Getting Started',
    title: 'Introduction & Architecture',
    content: `quantmetrics is a modular, high-performance SaaS platform developed to deliver real-time quantitative calculations and sequence prediction structures. Built with high-throughput stream buffers, the platform compiles clean market ticks and executes complex machine learning forecasting within a responsive developer environment.

The system handles everything from low-level websocket ingestion to continuous multi-step LSTM predictions. All data pipelines flow sequentially through 8 integrated stages.

Our main domain registry is hosted at https://cryptoquantmetrics.online. All secure REST API calls should be directed to the unified cloud gateway.`,
    codeSnippet: `// Verify connection status with the quantmetrics API gateway
curl -X GET "https://cryptoquantmetrics.online/api/v1/health" \\
  -H "Accept: application/json"`,
    language: 'bash'
  },
  {
    id: 'nav-guide',
    category: 'Getting Started',
    title: 'How to Work with the Website',
    content: `To help you successfully navigate and operate the quantmetrics platform, here is an essential overview of our main features:

1. TOP NAVIGATION MENU
Easily switch between our application's primary portals:
  - Home: Live terminal simulator, asset index listings, and core system telemetry.
  - Data Analysis: The full interactive multi-stage analytical engine.
  - Docs: Comprehensive references (this page) and API codes.
  - Blog & Contact: Read scientific papers and message our developer team.

2. LIGHT & DARK MODE SUPPORT
We support native dual-theme rendering:
  - Locate the Theme Toggle pill in the top header.
  - Click 'Light' or 'Dark' to immediately change the app's visual style. The platform has been fully optimized for eye-safe rendering in both modes.

3. INTERACTIVE TERMINAL EMULATOR (Home Page)
The terminal on the home page is a fully functional command-line simulation. Type 'help' and press Enter to see all available commands, such as:
  - ls                     - List active repository files.
  - cat forecast_engine.py   - Read the Python script that runs predictions.
  - qmetrics backtest        - Trigger an interactive grid trading backtest.
  - qmetrics ml train        - Kick off a simulated neural network training process.
  - qmetrics forecast        - Calculate future price boundary corridors.

4. SEQUENTIAL DATA ANALYSIS PIPELINE (Data Analysis Page)
The Data Analysis section guides you through the core stages of quantitative asset analysis. Switch tabs dynamically to view summaries, fetch data, plot charts, prepare files, scale inputs, run forecasting models, and validate risk-reward parameters.`,
    codeSnippet: `// Press '$' in the terminal or type commands to start
$ help
$ ls
$ cat forecast_engine.py
$ qmetrics backtest`,
    language: 'shell'
  },
  {
    id: 'auth',
    category: 'Getting Started',
    title: 'API Authentication Keys',
    content: `All actions on the quantmetrics API endpoints require an active Bearer Token. You can generate secure tokens in your SaaS developer dashboard under the credentials portal. Keep your secrets hidden server-side, and never expose client-side variables in browsers without custom CORS validation settings.

Always load tokens from environment variables rather than hardcoding.`,
    codeSnippet: `const headers = {
  "Authorization": "Bearer qm_sec_749320d78bfb361",
  "Content-Type": "application/json"
};`,
    language: 'javascript'
  },
  {
    id: 'overview',
    category: 'Data Pipeline (Step-by-Step)',
    title: 'Central Control & Overview Dashboard (overview)',
    content: `The Central Control & Overview Dashboard aggregates status indicators, active pipeline execution pathways, and telemetry metrics from all parts of the application.

Key Operations:
- Stage Progress Inspection: Review active compile status (PENDING, PROCESSING, COMPILED) of each step in the pipeline.
- Telemetry Feeds: Live charts visualizing client memory workloads, core CPU, and REST requests count.
- Pipeline Shortcuts: Directly bind mock or mounted datasets to fast-forward execution paths.`,
    codeSnippet: `import { QuantPipeline } from 'qmetrics-sdk';

// Subscribe to global pipeline telemetry events
const monitor = new QuantPipeline.Telemetry();
monitor.on('metrics', (stats) => {
  console.log(\`[CPU]: \${stats.cpuUsage}% | [Memory]: \${stats.memoryBytes} bytes\`);
});`,
    language: 'javascript'
  },
  {
    id: 'ingestion',
    category: 'Data Pipeline (Step-by-Step)',
    title: '1. Raw Data Ingestion (data-fetch)',
    content: `The first step in the data pipeline is to acquire raw tick sequences. quantmetrics supports two primary ingestion channels:
  - Real-time stream buffers: Connected directly to Binance websockets.
  - Historical REST query gateways: Pulls multi-day historical candles for thorough testing.

Using the 'Data Ingestion' tab, you can enter any custom cryptocurrency pair (e.g. 'BTCUSDT', 'ETHUSDT', 'SOLUSDT'), select your timeframe interval, and customize the fetch limits. This live data is stored in temporary stream frames before being sent to the visual chart and preparing engine.`,
    codeSnippet: `import websocket
import json

def on_message(ws, message):
    data = json.loads(message)
    candle = data['k']
    print(f"[{candle['s']}] Close: {candle['c']} | Volume: {candle['v']}")

ws = websocket.WebSocketApp(
    "wss://stream.binance.com:9443/ws/btcusdt@kline_1h",
    on_message=on_message
)
ws.run_forever()`,
    language: 'python'
  },
  {
    id: 'visualization',
    category: 'Data Pipeline (Step-by-Step)',
    title: '2. Candlestick Charting & Visualization (data-view)',
    content: `Once ticks are successfully loaded, the 'Interactive Visualization' engine renders a beautiful candlestick chart.

Features of our high-contrast visual canvas:
  - Full candlestick charting: Renders open, high, low, and close levels.
  - Moving Average Overlays: Toggle SMA20 or Bollinger Bands directly to highlight dynamic support and resistance lines.
  - Technical Indexes: A dedicated bottom chart calculates and renders the Relative Strength Index (RSI), signaling overbought (>70) or oversold (<30) conditions.
  - Navigational zoom & offsets: Shift and scale the chart window dynamically to inspect specific temporal coordinates.`,
    codeSnippet: `// Calculate Relative Strength Index (RSI) using 14 periods
def calculate_rsi(prices, period=14):
    deltas = np.diff(prices)
    seed = deltas[:period+1]
    up = seed[seed >= 0].sum() / period
    down = -seed[seed < 0].sum() / period
    rs = up / down if down != 0 else 0
    rsi = np.zeros_like(prices)
    rsi[:period] = 100. - 100. / (1. + rs)
    
    for i in range(period, len(prices)):
        delta = deltas[i-1]
        if delta > 0:
            up_val = delta
            down_val = 0.
        else:
            up_val = 0.
            down_val = -delta
        up = (up * (period - 1) + up_val) / period
        down = (down * (period - 1) + down_val) / period
        rs = up / down if down != 0 else 0
        rsi[i] = 100. - 100. / (1. + rs)
    return rsi`,
    language: 'python'
  },
  {
    id: 'data-prep',
    category: 'Data Pipeline (Step-by-Step)',
    title: '3. Pipeline Preparing & Cleansing (data-preparing)',
    content: `Raw financial datasets frequently contain corrupted records, negative volume entries, or missing intervals. The 'Pipeline Preparing' tab allows you to sanitize and interpolate your data:
  - Anomalous tick cleansing: Discards points that exceed 5 standard deviations from the rolling trend.
  - Gaps recovery: Automatically fills missing intervals using backward sequence fill or linear spline interpolation.
  - Output compiling: Structuring the sanitized dataset into a dense sequence matrix.`,
    codeSnippet: `def clean_ticks(raw_sequence):
    # Detect out-of-bounds metrics (z-score threshold n=5)
    rolling_mean = raw_sequence['price'].rolling(window=20).mean()
    rolling_std = raw_sequence['price'].rolling(window=20).std()
    
    anomalies = (raw_sequence['price'] - rolling_mean).abs() > (5 * rolling_std)
    raw_sequence.loc[anomalies, 'price'] = np.nan
    
    # Interpolate missing ticks
    return raw_sequence.interpolate(method='linear')`,
    language: 'python'
  },
  {
    id: 'preprocessing',
    category: 'Data Pipeline (Step-by-Step)',
    title: '4. Signal Preprocessing & Robust Scaling (preprocessing)',
    content: `Before feeding price sequences into Deep Learning structures like recurrent neural networks, raw numeric parameters must be normalized to prevent gradient saturation.

The 'Signal Preprocessing' module handles:
  - Feature Scaling: Choose between Robust Scaling (subtracting the median and dividing by the interquartile range to handle outliers gracefully) or MinMax scaling.
  - Sequence Partitioning: Creating sliding window arrays of size N (default = 32 historical intervals) to generate training frames and target variables.`,
    codeSnippet: `from sklearn.preprocessing import RobustScaler

def preprocess_for_lstm(data_array, sequence_length=32):
    # Scale features using Robust IQR boundaries
    scaler = RobustScaler()
    scaled_data = scaler.fit_transform(data_array.reshape(-1, 1))
    
    # Partition into sliding-window sequences
    X, y = [], []
    for i in range(len(scaled_data) - sequence_length):
        X.append(scaled_data[i:(i + sequence_length)])
        y.append(scaled_data[i + sequence_length])
    return np.array(X), np.array(y)`,
    language: 'python'
  },
  {
    id: 'forecasting-model',
    category: 'Modeling & Validation',
    title: '5. LSTM Neural Price Forecasting (forecasting)',
    content: `The forecasting engine employs an LSTM (Long Short-Term Memory) sequence-to-sequence neural network. By analyzing past sequential price steps, the network maps future trend directions.

In the 'Neural Prediction' tab, you can:
  - Configure hyperparameters: Change learning rates (α), epoch limits, and node dimensions dynamically.
  - Monitor training traces: View live loss convergence graphs.
  - Generate price projections: Render a future prediction boundary band representing confidence corridors.`,
    codeSnippet: `class LSTMRegressor(nn.Module):
    def __init__(self, input_dim, hidden_dim, num_layers):
        super(LSTMRegressor, self).__init__()
        self.lstm = nn.LSTM(input_dim, hidden_dim, num_layers, batch_first=True)
        self.linear = nn.Linear(hidden_dim, 1)
        
    def forward(self, x):
        out, _ = self.lstm(x)
        # Predict the next price node
        return self.linear(out[:, -1, :])`,
    language: 'python'
  },
  {
    id: 'validation',
    category: 'Modeling & Validation',
    title: '6. Strategy Evaluation & Backtesting (evaluation)',
    content: `A deep learning model is only as good as its tested statistics. The 'Model Evaluation' tab computes key trading and financial performance metrics:
  - Statistical Validation: Measures root mean squared error (RMSE) and mean absolute error (MAE) of historical predictions.
  - Quantitative Ratios: Annualized Sharpe Ratio (excess return per unit of volatility) and Sortino Ratio (focusing purely on downside volatility).
  - Portfolio Backtesting: Running simulated trading signals (BUY/SELL/HOLD) derived from forecasts against historical price trajectories to compute cumulative return curves.`,
    codeSnippet: `def compute_sharpe_ratio(returns, risk_free_rate=0.042):
    # Convert daily excess return to annualized metric
    daily_rf = (1.0 + risk_free_rate) ** (1.0 / 252.0) - 1.0
    excess_returns = returns - daily_rf
    
    mean_excess = excess_returns.mean()
    std_excess = excess_returns.std()
    
    daily_sharpe = mean_excess / std_excess if std_excess != 0 else 0
    return daily_sharpe * np.sqrt(252)  # Annualized Sharpe`,
    language: 'python'
  },
  {
    id: 'data-library',
    category: 'Modeling & Validation',
    title: '7. Centralized Data Library Workspace (data-library)',
    content: `The Centralized Data Library is a fully functional, schema-enforced sandbox repository that acts as local persistent memory.

Core Operations:
- Dataset Mounting: Bind tables as active input across the other tabs.
- Interactive Row Appending: Append rows with timestamps, prices, volume levels, and neural confidence intervals.
- Cell Editing & Modification: Click and update fields inside the interactive table view.
- CSV Upload Loader: Submit custom comma-separated structures to register new tables immediately in the sandbox.`,
    codeSnippet: `// Register a custom dataset to the sandbox memory bank
library.registerTable({
  name: "sol_indicators_daily.csv",
  library: "uploaded_data",
  format: "csv",
  columns: ["Timestamp", "Close", "Volume", "Confidence"],
  rows: [
    ["2026-07-26 12:00:00", 184.60, 15000, 0.94]
  ]
});`,
    language: 'javascript'
  }
];

export default function DocsSection() {
  const [activeId, setActiveId] = useState<string>('intro');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeDoc = DOCUMENTATION_ITEMS.find(item => item.id === activeId) || DOCUMENTATION_ITEMS[0];

  // Group documentation by category
  const categories: { [key: string]: DocItem[] } = {};
  DOCUMENTATION_ITEMS.forEach(item => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });

  // Filter items based on search query
  const filteredCategories: { [key: string]: DocItem[] } = {};
  Object.keys(categories).forEach(cat => {
    const matched = categories[cat].filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matched.length > 0) {
      filteredCategories[cat] = matched;
    }
  });

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Left Side Sidebar - Navigation and Search */}
        <div className="md:col-span-1 space-y-6">
          
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400 dark:text-slate-500">
              documentation
            </h2>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              API Reference manuals, pipelines configuration, and quant telemetry.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              id="docs-search-input"
              type="text"
              placeholder="Search docs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-mono pl-9 pr-4 py-2 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded text-zinc-800 dark:text-zinc-200 focus:outline-none"
            />
          </div>

          {/* Menu Categories list */}
          <nav id="docs-sidebar-nav" className="space-y-4">
            {Object.keys(filteredCategories).map(catName => (
              <div key={catName} className="space-y-1.5">
                <h3 className="text-[10px] font-mono font-bold text-zinc-400 dark:text-slate-500 uppercase tracking-widest px-1">
                  {catName}
                </h3>
                <ul className="space-y-1">
                  {filteredCategories[catName].map(item => (
                    <li key={item.id}>
                      <button
                        id={`docs-nav-${item.id}`}
                        onClick={() => setActiveId(item.id)}
                        className={`w-full text-left px-3 py-2 rounded text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                          activeId === item.id
                            ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-semibold border border-zinc-200/50 dark:border-white/5 shadow-sm'
                            : 'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-300'
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        {activeId === item.id && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {Object.keys(filteredCategories).length === 0 && (
              <p className="text-xs font-mono text-zinc-500 italic px-1 pt-2">
                No matching topics found.
              </p>
            )}
          </nav>
        </div>

        {/* Right Side Main Content Panel */}
        <div className="md:col-span-3 space-y-8 border-l border-zinc-100 dark:border-white/5 md:pl-8">
          
          {/* Main Title Block */}
          <div className="space-y-3">
            <span className="px-2.5 py-0.5 rounded border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0E0E11] text-[10px] font-mono text-zinc-500">
              Category: {activeDoc.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white font-sans tracking-tighter">
              {activeDoc.title}
            </h1>
          </div>

          {/* Doc Content (Simulated Paragraphs beautifully) */}
          <div className="text-sm text-zinc-600 dark:text-slate-400 font-sans leading-relaxed space-y-4 max-w-3xl whitespace-pre-wrap">
            {activeDoc.content}
          </div>

          {/* Code Snippet Box */}
          {activeDoc.codeSnippet && (
            <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
              
              <div className="bg-zinc-50 dark:bg-white/5 px-4 py-2.5 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                  <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Integration Code Block ({activeDoc.language})</span>
                </div>
                <button
                  id={`copy-doc-code-${activeDoc.id}`}
                  onClick={() => copyCode(activeDoc.codeSnippet || '', activeDoc.id)}
                  className="p-1.5 rounded-sm hover:bg-zinc-200 dark:hover:bg-white/5 text-zinc-400 hover:text-zinc-700 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copiedId === activeDoc.id ? (
                    <Check className="w-3.5 h-3.5 text-blue-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="bg-zinc-950 dark:bg-black p-5">
                <pre className="text-xs font-mono text-zinc-300 overflow-x-auto select-all leading-relaxed whitespace-pre">
                  {activeDoc.codeSnippet}
                </pre>
              </div>

            </div>
          )}

          {/* Helper alert card */}
          <div className="rounded border border-zinc-200 dark:border-white/5 p-5 bg-zinc-50/50 dark:bg-[#0E0E11]/40 flex items-start gap-4 max-w-3xl">
            <BookOpen className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-300">
                Documentation feedback & community
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                Notice an issue? Pull requests for the telemetry schemas or mathematical documentation are processed within 12 hours. Reach out to developer support at <strong>support@cryptoquantmetrics.online</strong>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
