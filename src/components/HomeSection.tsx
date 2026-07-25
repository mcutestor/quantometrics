import { useState, useEffect, useRef, FormEvent } from 'react';
import { 
  Play, 
  Terminal as TerminalIcon, 
  TrendingUp, 
  Cpu, 
  BarChart3, 
  ChevronRight, 
  Copy, 
  Check, 
  ArrowRight, 
  Activity, 
  Database, 
  Settings2, 
  Lock,
  Download,
  Eye,
  ClipboardCheck,
  Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DataAnalysisSubPage } from '../types';

interface HomeSectionProps {
  onNavigateToPage: (page: 'data-analysis' | 'docs' | 'blog' | 'contact') => void;
  setAnalysisSubPage: (sub: DataAnalysisSubPage) => void;
}

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warn' | 'error' | 'input';
  time: string;
}

export default function HomeSection({ onNavigateToPage, setAnalysisSubPage }: HomeSectionProps) {
  const [activeSimulation, setActiveSimulation] = useState<'backtest' | 'ml' | 'forecast' | null>(null);
  const [logs, setLogs] = useState<LogLine[]>([
    { text: 'System initialized. Ready for execution.', type: 'info', time: '14:45:35' },
    { text: 'Logged in as developer@cryptoquantmetrics.online', type: 'success', time: '14:45:36' },
    { text: 'Type a command or select a simulation above to begin computation.', type: 'info', time: '14:45:36' }
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Live real-time stats ticker
  const [tickerData, setTickerData] = useState({
    btcPrice: 87432.50,
    ethPrice: 3422.15,
    solPrice: 184.60,
    sharpeRatio: 3.24,
    winRate: 64.8
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prev => {
        const btcDelta = (Math.random() - 0.49) * 15;
        const ethDelta = (Math.random() - 0.49) * 2;
        const solDelta = (Math.random() - 0.49) * 0.2;
        return {
          btcPrice: +(prev.btcPrice + btcDelta).toFixed(2),
          ethPrice: +(prev.ethPrice + ethDelta).toFixed(2),
          solPrice: +(prev.solPrice + solDelta).toFixed(2),
          sharpeRatio: +(3.2 + Math.sin(Date.now() / 100000) * 0.1).toFixed(2),
          winRate: +(64.5 + Math.cos(Date.now() / 50000) * 0.5).toFixed(1)
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const copyDomainToClipboard = () => {
    navigator.clipboard.writeText('cryptoquantmetrics.online');
    setCopiedDomain(true);
    setTimeout(() => setCopiedDomain(false), 2000);
  };

  const addLog = (text: string, type: 'info' | 'success' | 'warn' | 'error' | 'input') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [...prev, { text, type, time: timeStr }]);
  };

  const runSimulation = async (type: 'backtest' | 'ml' | 'forecast') => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveSimulation(type);
    setLogs([]);

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    if (type === 'backtest') {
      addLog('qmetrics backtest --strategy=momentum_grid --pairs=BTCUSDT,ETHUSDT', 'input');
      await sleep(600);
      addLog('⚡ Connecting to historic aggregate tick stream (Binance, Coinbase, Kraken)...', 'info');
      await sleep(800);
      addLog('📊 Parsing 2.4B ticks spanning Jan 2026 - Present...', 'info');
      await sleep(1000);
      addLog('⚙️ Executing Monte Carlo walk-forward optimization (n=50,000)...', 'info');
      
      for (let i = 1; i <= 4; i++) {
        await sleep(500);
        addLog(`   └ Walk-forward iteration ${i}/4: Sharp Ratio: ${(3.0 + i*0.08).toFixed(2)} | Drawdown: -${(12.4 - i*0.6).toFixed(1)}%`, 'info');
      }
      
      await sleep(600);
      addLog('✅ Momentum Grid Optimization Complete.', 'success');
      addLog('📊 STATS OUTLINE:', 'success');
      addLog('   👉 Expected Sharpe: 3.32 (σ=0.14)', 'success');
      addLog('   👉 Max Drawdown: -10.2%', 'success');
      addLog('   👉 Calmar Ratio: 2.15', 'success');
      addLog('💾 Strategy serialized and published to cluster: /srv/prod/momentum_v2.bin', 'success');

    } else if (type === 'ml') {
      addLog('qmetrics ml train --model=lstm_regressor_v4 --epochs=150 --lr=0.001', 'input');
      await sleep(600);
      addLog('🧬 Initiating PyTorch dynamic graph construction...', 'info');
      await sleep(700);
      addLog('💾 Loading sequence matrices. Shape: [260000, 32, 14] on CUDA:0 (NVIDIA H100)', 'info');
      await sleep(900);
      
      for (let epoch of [1, 25, 50, 75, 100, 125, 150]) {
        await sleep(400);
        const loss = (0.642 - (epoch / 150) * 0.52 + Math.random() * 0.01).toFixed(4);
        const valLoss = (0.671 - (epoch / 150) * 0.51 + Math.random() * 0.015).toFixed(4);
        addLog(`   👉 Epoch ${epoch}/150 - loss: ${loss} - val_loss: ${valLoss}`, 'info');
      }

      await sleep(600);
      addLog('🔮 Running model weights verification (No-gradient mode)...', 'info');
      await sleep(800);
      addLog('✅ LSTM Regressor Model tuning finished successfully.', 'success');
      addLog('🧠 Model Saved: s3://quantmetrics-weights/lstm_regressor_v4_compiled.onnx', 'success');
      addLog('📊 Validation metrics: RMSE: 0.0124 | MAPE: 1.15%', 'success');

    } else if (type === 'forecast') {
      addLog('qmetrics forecast predict --input=onchain_sentiment --horizon=72h', 'input');
      await sleep(600);
      addLog('🌐 Aggregating social feeds, github commits, and transaction flows...', 'info');
      await sleep(900);
      addLog('📈 Generating conditional probability density distribution...', 'info');
      await sleep(800);
      addLog('🔍 Top Predictive Signals Detected:', 'warn');
      addLog('   1. Miner Outflow Volume Shift (Weight: 38%)', 'info');
      addLog('   2. Developer Commits in Core Crypto Repos (Weight: 24%)', 'info');
      addLog('   3. Whale Wallet Net Velocity Variance (Weight: 18%)', 'info');
      await sleep(1000);
      addLog('🎯 FORECAST SUMMARY (72 Hour Outlook):', 'success');
      addLog('   🟢 Sentiment Trend: BULLISH (Confidence: 81.2%)', 'success');
      addLog('   📉 Volatility Estimate: High Variance (±4.2% expected drift)', 'success');
      addLog('   ⚠️ Key Resistances: BTCUSDT $88,200 | Support: $86,400', 'success');
    }

    setIsRunning(false);
  };

  const handleCommandSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isRunning || !commandInput.trim()) return;

    const cmd = commandInput.trim();
    setCommandInput('');
    addLog(cmd, 'input');

    const lowerCmd = cmd.toLowerCase();

    if (lowerCmd === 'clear') {
      setLogs([]);
      return;
    }

    if (lowerCmd === 'help') {
      const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      setIsRunning(true);
      await sleep(150);
      addLog('Available commands:', 'info');
      addLog('  help                     - Display this helpful information', 'info');
      addLog('  clear                    - Clear the terminal history', 'info');
      addLog('  ls                       - List directory files', 'info');
      addLog('  cat forecast_engine.py   - Inspect the forecasting source script', 'info');
      addLog('  qmetrics backtest        - Run high-frequency backtest simulation', 'info');
      addLog('  qmetrics ml train        - Train standard prediction LSTM model', 'info');
      addLog('  qmetrics forecast        - Generate conditional forecasting outlook', 'info');
      setIsRunning(false);
      return;
    }

    if (lowerCmd === 'ls') {
      const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      setIsRunning(true);
      await sleep(200);
      addLog('forecast_engine.py   (python script - 14.2 KB)', 'info');
      addLog('momentum_v2.bin      (binary weights - 24.5 MB)', 'info');
      addLog('onnx_export_v4.onnx  (model export - 110.1 MB)', 'info');
      addLog('package.json         (project manifest - 0.8 KB)', 'info');
      setIsRunning(false);
      return;
    }

    if (lowerCmd === 'cat forecast_engine.py') {
      const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      setIsRunning(true);
      await sleep(300);
      addLog('--- forecast_engine.py source ---', 'warn');
      addLog('import tensorflow as tf', 'info');
      addLog('import numpy as np', 'info');
      addLog('from qmetrics import WebSocketStreamer, LSTMRegressor', 'info');
      addLog('', 'info');
      addLog('def compute_forecast(pair="BTCUSDT", horizon="72h"):', 'info');
      addLog('    streamer = WebSocketStreamer(symbol=pair)', 'info');
      addLog('    model = LSTMRegressor(weights="lstm_regressor_v4_compiled.onnx")', 'info');
      addLog('    raw_ticks = streamer.get_ticks(limit=1000)', 'info');
      addLog('    cleaned_matrix = streamer.clean_gaps(raw_ticks)', 'info');
      addLog('    features = streamer.apply_robust_scaling(cleaned_matrix)', 'info');
      addLog('    predictions = model.predict(features, steps=horizon)', 'info');
      addLog('    return predictions', 'info');
      addLog('', 'info');
      addLog('# Execution entry-point', 'info');
      addLog('if __name__ == "__main__":', 'info');
      addLog('    res = compute_forecast()', 'info');
      addLog('    print(f"Confidence score: {res.confidence:.2%}")', 'success');
      setIsRunning(false);
      return;
    }

    if (lowerCmd.includes('backtest')) {
      runSimulation('backtest');
      return;
    }

    if (lowerCmd.includes('ml train') || lowerCmd.includes('train')) {
      runSimulation('ml');
      return;
    }

    if (lowerCmd.includes('forecast') || lowerCmd.includes('predict')) {
      runSimulation('forecast');
      return;
    }

    // fallback for other qmetrics commands
    if (lowerCmd.startsWith('qmetrics')) {
      addLog(`qmetrics: command not recognized: "${cmd.substring(9)}"`, 'error');
      addLog('Type "help" to see valid options.', 'info');
      return;
    }

    // unknown command
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    setIsRunning(true);
    await sleep(200);
    addLog(`sh: command not found: ${cmd}`, 'error');
    addLog('Type "help" to see available options.', 'info');
    setIsRunning(false);
  };

  return (
    <div className="bg-transparent text-zinc-950 dark:text-slate-300 transition-colors">
      
      {/* 1. Real-time Crypto Metrics Ticker */}
      <div className="border-b border-zinc-200/50 dark:border-white/5 bg-zinc-50 dark:bg-[#0E0E11] py-2.5 overflow-hidden">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
            <span className="text-zinc-400 dark:text-slate-550 font-bold uppercase tracking-wider text-[10px]">live tick streams:</span>
          </div>
          <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
            <span className="flex items-center gap-1">
              <span className="text-zinc-400 dark:text-slate-500">BTCUSD</span>
              <span className="text-zinc-900 dark:text-white font-semibold">${tickerData.btcPrice.toLocaleString()}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="text-zinc-400 dark:text-slate-500">ETHUSD</span>
              <span className="text-zinc-900 dark:text-white font-semibold">${tickerData.ethPrice.toLocaleString()}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="text-zinc-400 dark:text-slate-500">SOLUSD</span>
              <span className="text-zinc-900 dark:text-white font-semibold">${tickerData.solPrice.toLocaleString()}</span>
            </span>
            <span className="flex items-center gap-1 border-l border-zinc-200 dark:border-white/10 pl-4">
              <span className="text-zinc-400 dark:text-slate-500">Sharpe Ratio</span>
              <span className="text-zinc-900 dark:text-white font-semibold text-blue-500">{tickerData.sharpeRatio}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="text-zinc-400 dark:text-slate-500">Sim WinRate</span>
              <span className="text-zinc-900 dark:text-white font-semibold text-blue-500">{tickerData.winRate}%</span>
            </span>
          </div>
        </div>
      </div>
 
      {/* 2. Hero Section */}
      <section className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center relative overflow-hidden">
        
        {/* Subtle geometric grid background lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
 
        <div className="relative z-10 space-y-6">
          
          {/* Active Domain Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-zinc-200 dark:border-white/10 bg-zinc-100/50 dark:bg-[#0E0E11] text-xs font-mono text-zinc-500 dark:text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            cryptoquantmetrics.online
            <button 
              id="copy-domain-hero-btn"
              onClick={copyDomainToClipboard} 
              className="ml-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer p-0.5 rounded transition-colors"
              title="Copy Domain URL"
            >
              {copiedDomain ? <Check className="w-3.5 h-3.5 text-blue-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
 
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-4xl mx-auto leading-tight tracking-tighter">
            Quantitative Finance <br className="hidden sm:block"/><span className="text-zinc-400 dark:text-slate-500 font-medium">Engineered for Speed.</span>
          </h1>
 
          <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Compute real-time correlation matrices, train recurrent forecasting architectures, and backtest high-frequency order book streams inside a high-performance minimalist sandbox.
          </p>
 
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              id="hero-go-analysis"
              onClick={() => {
                setAnalysisSubPage('forecasting');
                onNavigateToPage('data-analysis');
              }}
              className="px-5 py-3 rounded bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black font-semibold text-xs uppercase tracking-widest transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              Start Interactive Forecasting <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-go-docs"
              onClick={() => onNavigateToPage('docs')}
              className="px-5 py-3 rounded border border-zinc-200 dark:border-white/10 hover:bg-zinc-100/50 dark:hover:bg-white/5 text-zinc-700 dark:text-slate-300 font-semibold text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5"
            >
              Read Dev API Docs
            </button>
          </div>
        </div>
      </section>

      {/* 3. Interactive Terminal Terminal Section */}
      <section className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-xl border border-zinc-200 dark:border-white/10 shadow-2xl overflow-hidden bg-white dark:bg-black transition-all">
          
          {/* Terminal Title Bar */}
          <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/30"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/30"></span>
              <span className="text-xs font-mono text-zinc-400 dark:text-slate-500 ml-2">forecast_engine.py</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-sm bg-zinc-200 dark:bg-white/5 text-[10px] font-mono text-zinc-600 dark:text-slate-400">
                ACTIVE_NODE: OREGON_USA
              </span>
            </div>
          </div>

          {/* Simulation Select Trigger Buttons */}
          <div className="bg-zinc-100/50 dark:bg-white/5 px-4 py-2.5 border-b border-zinc-200 dark:border-white/10 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500 dark:text-slate-500 font-medium">Select pipeline simulation:</span>
            <div className="flex flex-wrap gap-2">
              <button
                id="sim-backtest-btn"
                onClick={() => runSimulation('backtest')}
                disabled={isRunning}
                className={`px-3 py-1 rounded-sm text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeSimulation === 'backtest' 
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold' 
                    : 'bg-white dark:bg-transparent text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5 border border-zinc-200 dark:border-white/10'
                } ${isRunning ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <TrendingUp className="w-3 h-3 text-blue-500" />
                run high-freq backtest
              </button>

              <button
                id="sim-ml-btn"
                onClick={() => runSimulation('ml')}
                disabled={isRunning}
                className={`px-3 py-1 rounded-sm text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeSimulation === 'ml' 
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold' 
                    : 'bg-white dark:bg-transparent text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5 border border-zinc-200 dark:border-white/10'
                } ${isRunning ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <Cpu className="w-3 h-3 text-blue-500" />
                train prediction model
              </button>

              <button
                id="sim-forecast-btn"
                onClick={() => runSimulation('forecast')}
                disabled={isRunning}
                className={`px-3 py-1 rounded-sm text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeSimulation === 'forecast' 
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold' 
                    : 'bg-white dark:bg-transparent text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5 border border-zinc-200 dark:border-white/10'
                } ${isRunning ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <BarChart3 className="w-3 h-3 text-blue-500" />
                generate conditional forecast
              </button>
            </div>
          </div>

          {/* Terminal Logs Canvas */}
          <div className="bg-zinc-950 dark:bg-black p-5 h-80 overflow-y-auto font-mono text-xs text-zinc-300 space-y-2">
            <AnimatePresence mode="popLayout">
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-zinc-600 shrink-0 select-none">[{log.time}]</span>
                  <div className="flex-1 whitespace-pre-wrap">
                    {log.type === 'input' && <span className="text-emerald-500 font-bold">$ </span>}
                    <span className={
                      log.type === 'success' ? 'text-emerald-400' :
                      log.type === 'warn' ? 'text-amber-400' :
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'input' ? 'text-zinc-100 font-semibold' : 'text-zinc-300'
                    }>
                      {log.text}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isRunning && (
              <div className="flex items-center gap-1.5 text-zinc-500 italic text-[11px] pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                Processing telemetry metrics...
              </div>
            )}
            <div ref={terminalEndRef} />
          </div>

          {/* Interactive Command Line Bar */}
          <form 
            onSubmit={handleCommandSubmit} 
            className="bg-zinc-100 dark:bg-zinc-950 px-4 py-3 border-t border-zinc-200 dark:border-white/10 flex items-center gap-2.5"
          >
            <span className="text-emerald-500 font-mono text-xs font-bold select-none shrink-0">$</span>
            <input 
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              disabled={isRunning}
              placeholder="Type a command (e.g., help, ls, cat forecast_engine.py, qmetrics backtest)..."
              className="flex-1 bg-transparent text-zinc-900 dark:text-zinc-100 font-mono text-xs outline-none focus:ring-0 placeholder-zinc-400 dark:placeholder-zinc-600 border-none p-0 focus:outline-none"
            />
            <button 
              type="submit"
              disabled={isRunning || !commandInput.trim()}
              className="text-[10px] bg-zinc-200 hover:bg-zinc-300 dark:bg-white/10 dark:hover:bg-white/20 text-zinc-800 dark:text-zinc-300 px-3 py-1.5 rounded font-mono transition-colors disabled:opacity-30 disabled:cursor-not-allowed shrink-0 cursor-pointer font-bold"
            >
              EXECUTE
            </button>
          </form>

        </div>
      </section>

      {/* 4. Core SaaS Dev Topics Feature Section */}
      <section className="bg-zinc-100/30 dark:bg-[#0E0E11]/40 py-20 border-y border-zinc-200/50 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase">
              Robust Developer Architecture
            </h2>
            <p className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Built around our primary topics
            </p>
          </div>
 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1: Data Fetching */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <Download className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Data Ingestion
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Stream real-time asset feeds via live Binance WebSockets or query multi-year historical archives from high-performance REST databases.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ live websocket streaming</div>
                  <div className="text-zinc-400 dark:text-slate-500">└ historical database queries</div>
                </div>
              </div>
              <button
                id="feature-data-fetch-link"
                onClick={() => {
                  setAnalysisSubPage('data-fetch');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Ingest raw datasets <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 2: Interactive Data View */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <Eye className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Interactive Visualization
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Plot asset trajectories on a beautiful interactive canvas with customizable resolution, moving average overlays, and real-time RSI indicators.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ technical indicators overlay</div>
                  <div className="text-zinc-400 dark:text-slate-550">└ interactive candlestick canvas</div>
                </div>
              </div>
              <button
                id="feature-data-view-link"
                onClick={() => {
                  setAnalysisSubPage('data-view');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Open visual chart <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 3: Data Curation */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <ClipboardCheck className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Pipeline Preparing
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Sanitize transaction records, eliminate out-of-bounds metrics, fill time-series gaps, and format neat data matrix streams.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ anomalous tick cleansing</div>
                  <div className="text-zinc-400 dark:text-slate-500">└ gap-filling optimization</div>
                </div>
              </div>
              <button
                id="feature-data-preparing-link"
                onClick={() => {
                  setAnalysisSubPage('data-preparing');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Curate data pipeline <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 4: Feature Scaling */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <Sliders className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Signal Preprocessing
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Transform raw intervals into ML-ready inputs using robust scaling, fractional differentiation, and optimized tensor reshaping blocks.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ z-score & min-max scaling</div>
                  <div className="text-zinc-400 dark:text-slate-500">└ matrix window partitioning</div>
                </div>
              </div>
              <button
                id="feature-preprocessing-link"
                onClick={() => {
                  setAnalysisSubPage('preprocessing');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Run preprocessing <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 5: Sequence Forecasting */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <Cpu className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Neural Prediction
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Deploy sequence-to-sequence recurrent neural networks and compute multi-step forecasts with simulated gradient traces and adjustable confidence bounds.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ lstm predictive models</div>
                  <div className="text-zinc-400 dark:text-slate-500">└ trend boundary mapping</div>
                </div>
              </div>
              <button
                id="feature-forecasting-link"
                onClick={() => {
                  setAnalysisSubPage('forecasting');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Trigger forecasting <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 6: Quantitative Validation */}
            <div className="rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/5 p-6 flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div className="space-y-4">
                <div className="p-2.5 rounded bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 w-fit">
                  <Activity className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  Model Evaluation
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed">
                  Assess forecasting precision, measure loss gradients, compute signal win-rates, and execute historical backtests with risk-adjusted ratios.
                </p>
                <div className="border-t border-zinc-100 dark:border-white/5 pt-3 space-y-1 text-xs font-mono">
                  <div className="text-zinc-400 dark:text-slate-500">└ backtest return profiling</div>
                  <div className="text-zinc-400 dark:text-slate-500">└ loss telemetry mapping</div>
                </div>
              </div>
              <button
                id="feature-evaluation-link"
                onClick={() => {
                  setAnalysisSubPage('evaluation');
                  onNavigateToPage('data-analysis');
                }}
                className="mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer text-left"
              >
                Analyze backtests <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>
 
      {/* 5. Minimalist "Status & Specs" Metrics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 rounded border border-zinc-200 dark:border-white/5 p-8 bg-zinc-100/30 dark:bg-[#0E0E11]/40">
          <div className="space-y-1">
            <div className="text-2xl font-mono font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-500 shrink-0" />
              99.998%
            </div>
            <div className="text-xs text-zinc-500 dark:text-slate-500 font-mono">API GATEWAY UPTIME</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-mono font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-blue-500 shrink-0" />
              &lt; 14ms
            </div>
            <div className="text-xs text-zinc-500 dark:text-slate-500 font-mono">MEAN BACKTEST COMPUTATION</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-mono font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-500 shrink-0" />
              AES-GCM
            </div>
            <div className="text-xs text-zinc-500 dark:text-slate-500 font-mono">API SECURE KEY STORAGE</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-mono font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-500 shrink-0" />
              74,320/s
            </div>
            <div className="text-xs text-zinc-500 dark:text-slate-500 font-mono">PROCESSED TICK RATE</div>
          </div>
        </div>
      </section>

    </div>
  );
}
