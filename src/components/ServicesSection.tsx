import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Binary, 
  ArrowRight, 
  Database, 
  Cpu, 
  LineChart, 
  Layers, 
  ShieldCheck, 
  Activity, 
  BarChart3, 
  Zap, 
  Search, 
  CheckCircle2, 
  Terminal, 
  Sparkles,
  GitMerge,
  Server,
  Folder,
  ArrowUpRight
} from 'lucide-react';

interface ServicesSectionProps {
  onNavigate: (page: PageType) => void;
}

export default function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const [selectedPhase, setSelectedPhase] = useState<number>(0);

  const servicesList = [
    {
      id: 'data-fetch' as PageType,
      stepNumber: '01',
      title: 'Data Fetching & Exchange Integration',
      badge: 'LEVEL 1 - INGESTION',
      icon: Database,
      summary: 'Automated REST and WebSocket connectivity to major cryptocurrency exchanges for real-time and historical OHLCV market feeds.',
      details: [
        'Multi-exchange connectors (Binance, Coinbase, Kraken, Bybit)',
        'Order book tick depth & historical trade ingestion',
        'Automated rate-limiting and reconnect retry handlers',
        'Direct streaming storage to Raw Data Library'
      ],
      throughput: '< 15ms Latency',
      formats: 'JSON, CSV, WebSocket'
    },
    {
      id: 'data-view' as PageType,
      stepNumber: '02',
      title: 'Data Visualizer & Quality Control',
      badge: 'LEVEL 2 - INSPECTION',
      icon: LineChart,
      summary: 'Interactive financial chart rendering with technical indicator overlays, drawing tools, and automated data gap detection.',
      details: [
        'Interactive candlestick and volume profile displays',
        'Technical overlays: SMA, EMA, RSI, MACD, Bollinger Bands',
        'Custom trendline, channel, and Fibonacci drawing tools',
        'Data integrity diagnostics & timestamp gap auditing'
      ],
      throughput: '60 FPS Canvas',
      formats: 'OHLCV Ticks, Candlesticks'
    },
    {
      id: 'data-preparing' as PageType,
      stepNumber: '03',
      title: 'Data Preparation & Transformation',
      badge: 'LEVEL 3 - CLEANING',
      icon: Layers,
      summary: 'Data cleaning algorithms to handle stationarity transformations, log returns, missing value interpolation, and outlier capping.',
      details: [
        'Log return and percentage return calculations',
        'Forward fill, linear interpolation, & cubic spline smoothing',
        'Winsorization and z-score capping for extreme price spikes',
        'Resampling between tick, 1m, 5m, 1h, and daily timeframes'
      ],
      throughput: '100k rows/sec',
      formats: 'Cleaned DataFrames'
    },
    {
      id: 'data-preprocessing' as PageType,
      stepNumber: '04',
      title: 'Feature Engineering & Preprocessing',
      badge: 'LEVEL 4 - FEATURES',
      icon: Cpu,
      summary: 'Advanced statistical feature extraction and tensor sliding-window preparation tailored for deep learning sequence models.',
      details: [
        'Rolling volatility, Parkinson estimator, & Garman-Klass volatility',
        'Fourier transform frequency breakdown & Hilbert transforms',
        'Sliding window sequence generator (Lookback window = 60 steps)',
        'MinMax, Standard, and Robust scaler feature normalization'
      ],
      throughput: 'Tensor-Ready Arrays',
      formats: 'Numpy Tensors, Parquet'
    },
    {
      id: 'forecasting' as PageType,
      stepNumber: '05',
      title: 'Sequence Forecasting & ML Engines',
      badge: 'LEVEL 5 - PREDICTION',
      icon: Zap,
      summary: 'Neural network architectures (LSTM, Transformer, GRU) and econometric models (ARIMA, GARCH) for multi-horizon price forecasting.',
      details: [
        'Multi-layer Bi-LSTM & Attention Transformer sequence forecasters',
        'ARIMA-GARCH volatility and directional probability estimates',
        'Hyperparameter optimization & Monte Carlo simulation runs',
        'Model loss tracking and residual norm inspection'
      ],
      throughput: '< 50ms Inference',
      formats: 'Forecast Vectors & Confidence'
    },
    {
      id: 'evaluation' as PageType,
      stepNumber: '06',
      title: 'Strategy Evaluation & Backtesting',
      badge: 'LEVEL 6 - BACKTEST',
      icon: BarChart3,
      summary: 'Quantitative backtesting framework to convert forecasting signals into executed trades, computing key risk and performance metrics.',
      details: [
        'Sharpe Ratio, Sortino Ratio, Calmar Ratio computation',
        'Maximum Drawdown, Equity Curve, and Win/Loss distribution',
        'Slippage, trading fee, and spread friction modeling',
        'Trade-by-trade log generation and signal audit trail'
      ],
      throughput: 'Full History Engine',
      formats: 'Equity Curve & Metrics'
    },
    {
      id: 'data-library' as PageType,
      stepNumber: '07',
      title: 'Data Library & Repository Management',
      badge: 'LEVEL 7 - REPOSITORY',
      icon: Folder,
      summary: 'Centralized schema-enforced repository to store, version, edit, and export datasets across all pipeline stages.',
      details: [
        'Categorized storage: raw_data, uploaded_data, processed_data, outputs',
        'CSV/Parquet dataset import, export, and inline metadata editing',
        'Schema validation and row/column count diagnostics',
        'One-click download & seamless cross-operation dataset binding'
      ],
      throughput: 'Persistent Memory',
      formats: 'CSV, Parquet, JSON'
    }
  ];

  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* HERO SECTION */}
        <div className="text-center space-y-6 max-w-4xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>QUANTITATIVE SERVICES & SYSTEM ARCHITECTURE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight font-sans">
            End-to-End Quantitative Crypto Forecasting Services
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-400 font-sans leading-relaxed">
            quantmetrics provides a modular, high-throughput quantitative architecture designed for asset managers, quant researchers, and algorithmic traders. Discover our 7 core pipeline services below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              id="services-launch-pipeline-btn"
              onClick={() => onNavigate('data-fetch')}
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-lg cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Ingestion (1. Data Fetch)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="services-view-docs-btn"
              onClick={() => onNavigate('docs')}
              className="px-6 py-3 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] hover:bg-zinc-50 dark:hover:bg-white/5 text-zinc-900 dark:text-white font-mono text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Terminal className="w-4 h-4 text-blue-500" />
              <span>Read API Documentation</span>
            </button>
          </div>
        </div>

        {/* INTERACTIVE ARCHITECTURE PIPELINE DIAGRAM */}
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] p-8 space-y-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/5 pb-6">
            <div>
              <div className="text-xs font-mono text-blue-500 font-bold uppercase tracking-wider">SYSTEM PIPELINE FLOW</div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white font-sans">
                Forecasting Architecture Workflow
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">
              Click any node in the interactive architecture below to inspect its sub-tasks and data types
            </span>
          </div>

          {/* MODERN INTERACTIVE SVG ARCHITECTURE DIAGRAM */}
          <div className="w-full overflow-x-auto no-scrollbar py-4">
            <div className="min-w-[1000px] h-[360px] relative bg-zinc-50/50 dark:bg-black/30 rounded-xl border border-zinc-200/50 dark:border-white/5 p-4 overflow-hidden">
              {/* Background Tech Grid */}
              <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
              
              <svg className="w-full h-full" viewBox="0 0 1000 320" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Linear Gradients for Nodes */}
                  <linearGradient id="activeNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                  <linearGradient id="inactiveNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#27272a" />
                    <stop offset="100%" stopColor="#09090b" />
                  </linearGradient>
                  <linearGradient id="lightNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f4f4f5" />
                    <stop offset="100%" stopColor="#e4e4e7" />
                  </linearGradient>
                  <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="1" />
                  </linearGradient>
                  
                  {/* Filter for glowing active node */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#3b82f6" floodOpacity="0.35" />
                  </filter>
                  
                  {/* Animated dash effect keyframe */}
                  <style>
                    {`
                      @keyframes flow {
                        to {
                          stroke-dashoffset: -20;
                        }
                      }
                      .flow-line {
                        stroke-dasharray: 6, 4;
                        animation: flow 0.8s linear infinite;
                      }
                      .node-hover:hover {
                        transform: translateY(-2px);
                        transition: all 0.2s ease-out;
                        cursor: pointer;
                      }
                    `}
                  </style>
                </defs>

                {/* --- CONNECTING BEZIER PATHS --- */}
                {/* 1 -> 2 */}
                <path
                  d="M 120 160 C 170 160, 170 160, 220 160"
                  fill="none"
                  stroke={selectedPhase >= 1 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 1 ? '2.5' : '1.5'}
                  className={selectedPhase >= 1 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 1 ? '1' : '0.4'}
                />
                
                {/* 2 -> 3 */}
                <path
                  d="M 240 160 C 290 160, 290 160, 340 160"
                  fill="none"
                  stroke={selectedPhase >= 2 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 2 ? '2.5' : '1.5'}
                  className={selectedPhase >= 2 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 2 ? '1' : '0.4'}
                />
                
                {/* 3 -> 4 */}
                <path
                  d="M 360 160 C 410 160, 410 160, 460 160"
                  fill="none"
                  stroke={selectedPhase >= 3 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 3 ? '2.5' : '1.5'}
                  className={selectedPhase >= 3 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 3 ? '1' : '0.4'}
                />

                {/* 4 -> 5 */}
                <path
                  d="M 480 160 C 530 160, 530 160, 580 160"
                  fill="none"
                  stroke={selectedPhase >= 4 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 4 ? '2.5' : '1.5'}
                  className={selectedPhase >= 4 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 4 ? '1' : '0.4'}
                />

                {/* 5 -> 6 */}
                <path
                  d="M 600 160 C 650 160, 650 160, 700 160"
                  fill="none"
                  stroke={selectedPhase >= 5 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 5 ? '2.5' : '1.5'}
                  className={selectedPhase >= 5 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 5 ? '1' : '0.4'}
                />

                {/* 6 -> 7 */}
                <path
                  d="M 720 160 C 770 160, 770 160, 820 160"
                  fill="none"
                  stroke={selectedPhase >= 6 ? '#3b82f6' : '#d4d4d8'}
                  strokeWidth={selectedPhase >= 6 ? '2.5' : '1.5'}
                  className={selectedPhase >= 6 ? 'flow-line' : ''}
                  opacity={selectedPhase >= 6 ? '1' : '0.4'}
                />

                {/* Secondary Feed Loops (Loopback Database Connections) */}
                <path
                  d="M 880 180 Q 500 280, 120 180"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.3"
                />

                {/* --- PIPELINE PHASE NODES --- */}
                {servicesList.map((service, idx) => {
                  const isSelected = selectedPhase === idx;
                  const colX = 120 + idx * 120; // 120, 240, 360, 480, 600, 720, 840
                  const rowY = 160;
                  
                  return (
                    <g 
                      key={service.stepNumber} 
                      onClick={() => setSelectedPhase(idx)}
                      className="node-hover"
                      id={`svg-node-${idx}`}
                    >
                      {/* Outer Ring Glow */}
                      <circle
                        cx={colX}
                        cy={rowY}
                        r={isSelected ? 36 : 28}
                        fill="none"
                        stroke={isSelected ? '#3b82f6' : '#e4e4e7'}
                        className="dark:stroke-zinc-800"
                        strokeWidth={isSelected ? 3 : 1.5}
                        filter={isSelected ? 'url(#glow)' : ''}
                        opacity={isSelected ? 1 : 0.7}
                      />
                      
                      {/* Node Filled Background */}
                      <circle
                        cx={colX}
                        cy={rowY}
                        r={isSelected ? 30 : 24}
                        fill={isSelected ? 'url(#activeNodeGrad)' : 'currentColor'}
                        className={isSelected ? '' : 'text-zinc-100 dark:text-zinc-900'}
                      />

                      {/* Phase Number Text */}
                      <text
                        x={colX}
                        y={rowY - 45}
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold tracking-wider ${
                          isSelected ? 'fill-blue-500 dark:fill-blue-400 font-extrabold' : 'fill-zinc-400'
                        }`}
                      >
                        PHASE {service.stepNumber}
                      </text>

                      {/* Icon representation (Simple SVG geometric labels inside circles) */}
                      <text
                        x={colX}
                        y={rowY + 4}
                        textAnchor="middle"
                        className={`text-xs font-mono font-bold select-none ${
                          isSelected ? 'fill-white' : 'fill-zinc-600 dark:fill-zinc-300'
                        }`}
                      >
                        {idx === 0 ? 'FETCH' : idx === 1 ? 'VIEW' : idx === 2 ? 'PREP' : idx === 3 ? 'FEAT' : idx === 4 ? 'FIT' : idx === 5 ? 'TEST' : 'DB'}
                      </text>

                      {/* Node Label Below */}
                      <text
                        x={colX}
                        y={rowY + 48}
                        textAnchor="middle"
                        className={`text-[11px] font-bold font-sans ${
                          isSelected ? 'fill-zinc-950 dark:fill-white font-extrabold' : 'fill-zinc-600 dark:fill-zinc-400'
                        }`}
                      >
                        {service.title.split('&')[0].replace(/^\d+\.\s*/, '')}
                      </text>

                      {/* Status Pulse Indicator */}
                      <circle
                        cx={colX + (isSelected ? 22 : 16)}
                        cy={rowY - (isSelected ? 22 : 16)}
                        r="5"
                        fill={isSelected ? '#10b981' : '#3b82f6'}
                        stroke="white"
                        strokeWidth="1"
                        className="dark:stroke-black"
                      />
                    </g>
                  );
                })}

                {/* Auxiliary Labels and Boundaries */}
                <rect x="20" y="240" width="180" height="40" rx="6" fill="#3b82f6" fillOpacity="0.05" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2,2" />
                <text x="30" y="256" className="text-[10px] font-mono font-semibold fill-blue-500">INPUT SOURCE:</text>
                <text x="30" y="271" className="text-[9px] font-mono fill-zinc-500">Live Crypto Websockets / REST</text>

                <rect x="800" y="240" width="180" height="40" rx="6" fill="#10b981" fillOpacity="0.05" stroke="#10b981" strokeWidth="1" strokeDasharray="2,2" />
                <text x="810" y="256" className="text-[10px] font-mono font-semibold fill-emerald-500">DATA LAKE TARGET:</text>
                <text x="810" y="271" className="text-[9px] font-mono fill-zinc-500">Parquet / CSV Repositories</text>
              </svg>
            </div>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {servicesList.map((service, idx) => {
              const IconComp = service.icon;
              const isSelected = selectedPhase === idx;
              return (
                <button
                  key={service.stepNumber}
                  id={`arch-step-${service.stepNumber}`}
                  onClick={() => setSelectedPhase(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-2 flex flex-col justify-between ${
                    isSelected
                      ? 'border-blue-500 bg-blue-500/10 shadow-md ring-1 ring-blue-500'
                      : 'border-zinc-200 dark:border-white/5 bg-zinc-50/50 dark:bg-[#121217] hover:border-blue-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono font-bold">
                    <span className={isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-500'}>
                      {service.stepNumber}
                    </span>
                    <IconComp className={`w-4 h-4 ${isSelected ? 'text-blue-500' : 'text-zinc-400'}`} />
                  </div>
                  <div className={`text-xs font-bold font-mono line-clamp-1 ${isSelected ? 'text-zinc-950 dark:text-white' : 'text-zinc-700 dark:text-slate-300'}`}>
                    {service.title.split('&')[0].replace(/^\d+\.\s*/, '')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Selected Phase Spec Card */}
          <div className="rounded-xl border border-blue-500/20 bg-zinc-50 dark:bg-[#121217] p-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/5 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  {servicesList[selectedPhase].badge}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-mono pt-1">
                  {servicesList[selectedPhase].title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                <div className="px-3 py-1.5 rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10">
                  <span className="text-zinc-500">Latency: </span>
                  <span className="text-emerald-500 font-bold">{servicesList[selectedPhase].throughput}</span>
                </div>
                <div className="px-3 py-1.5 rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10">
                  <span className="text-zinc-500">Formats: </span>
                  <span className="text-blue-500 font-bold">{servicesList[selectedPhase].formats}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-zinc-700 dark:text-slate-300 font-sans leading-relaxed">
              {servicesList[selectedPhase].summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {servicesList[selectedPhase].details.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-800 dark:text-slate-200 font-sans">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                id={`launch-phase-service-${servicesList[selectedPhase].id}`}
                onClick={() => onNavigate(servicesList[selectedPhase].id)}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-2 shadow-sm"
              >
                <span>Launch {servicesList[selectedPhase].title} Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 7 FULL SERVICE CARDS CATALOG */}
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="text-xs font-mono text-blue-500 font-bold uppercase tracking-wider">SERVICES CATALOG</div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white font-sans">
              Complete Quantitative Service Suite
            </h2>
            <p className="text-sm text-zinc-500 dark:text-slate-400 font-sans max-w-2xl">
              Each service operates as an independent, fully functional workspace page with direct dataset integration and persistent state across your research workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service) => {
              const IconComp = service.icon;
              return (
                <div
                  key={service.stepNumber}
                  className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] p-6 space-y-6 flex flex-col justify-between shadow-sm hover:border-blue-500/40 transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-105 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-zinc-500">
                        PHASE {service.stepNumber}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-mono group-hover:text-blue-500 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-slate-400 font-sans leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-zinc-200 dark:border-white/5">
                      {service.details.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-slate-400 font-sans">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    id={`catalog-service-link-${service.id}`}
                    onClick={() => onNavigate(service.id)}
                    className="w-full py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white hover:bg-blue-600 hover:text-white hover:border-blue-600 dark:hover:bg-blue-600 font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>Open {service.title.split('&')[0]} Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* SYSTEM CAPABILITIES & SLA BANNER */}
        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-900/10 via-zinc-900/40 to-purple-900/10 p-8 space-y-6 shadow-md">
          <div className="max-w-3xl space-y-3">
            <h3 className="text-2xl font-bold text-white font-sans">
              Institutional Infrastructure & Guarantees
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Designed to meet institutional research standards with strict reproducible pipeline state, client-side dataset persistence, zero vendor lock-in, and full CSV/Parquet dataset export capability.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 font-mono text-xs">
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="text-zinc-400">Memory Bandwidth</div>
              <div className="text-lg font-bold text-blue-400">100k rows/s</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="text-zinc-400">Forecasting Models</div>
              <div className="text-lg font-bold text-emerald-400">Bi-LSTM / ARIMA</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="text-zinc-400">Export Formats</div>
              <div className="text-lg font-bold text-purple-400">CSV & Parquet</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="text-zinc-400">Data Encryption</div>
              <div className="text-lg font-bold text-amber-400">TLS 1.3 / AES</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
