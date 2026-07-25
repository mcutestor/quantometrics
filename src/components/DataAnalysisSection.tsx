import React, { useState, useEffect } from 'react';
import { 
  Upload, 
  Trash2, 
  Sparkles, 
  RefreshCw, 
  FileSpreadsheet, 
  LineChart, 
  ArrowRight, 
  Sliders, 
  Code, 
  Check, 
  Copy, 
  Info, 
  Binary, 
  Activity, 
  AlertTriangle,
  Database,
  Cpu,
  TrendingUp,
  TrendingDown,
  Gauge,
  Terminal as TerminalIcon,
  Settings,
  Search,
  ShieldCheck,
  ChevronRight,
  Clock,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Eye,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronDown,
  Brain,
  Calendar,
  Edit3,
  Save,
  Folder,
  FolderArchive,
  FileCode,
  Lock,
  Unlock,
  Layers,
  Table,
  Plus,
  Download,
  Tag,
  X,
  FileText,
  MousePointer,
  Crosshair,
  Minus,
  MoveVertical,
  Spline,
  Undo,
  Maximize2,
  Minimize2,
  BarChart2,
  Slash,
  Pencil,
  RotateCcw,
  HardDrive
} from 'lucide-react';
import { DataAnalysisSubPage, DataLibraryCategory, DataFileFormat, DatasetItem, DrawingToolType, ChartPoint, ChartDrawing } from '../types';

interface DataAnalysisSectionProps {
  activeSubPage: DataAnalysisSubPage;
  setActiveSubPage: (sub: DataAnalysisSubPage) => void;
}

// ==================== DYNAMIC DATA GENERATOR ====================

interface FetchedCandle {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  fundingRate?: number;
  openInterest?: number;
  bidDepth?: number;
  askDepth?: number;
  sentimentScore?: number;
  socialVolume?: number;
  [key: string]: any;
}

const getColumnsFromMetrics = (metrics: string[] = ['ohlcv', 'funding']): string[] => {
  const cols = ['timestamp'];
  if (metrics.includes('ohlcv') || metrics.length === 0) {
    cols.push('open', 'high', 'low', 'close', 'volume');
  }
  if (metrics.includes('funding')) {
    cols.push('fundingRate', 'openInterest');
  }
  if (metrics.includes('orderbook')) {
    cols.push('bidDepth', 'askDepth');
  }
  if (metrics.includes('sentiment')) {
    cols.push('sentimentScore', 'socialVolume');
  }
  return cols;
};

const formatCandleTimestamp = (date: Date, interval: string): string => {
  const pad = (n: number) => n.toString().padStart(2, '0');
  const year = date.getUTCFullYear();
  const month = pad(date.getUTCMonth() + 1);
  const day = pad(date.getUTCDate());
  const hours = pad(date.getUTCHours());
  const minutes = pad(date.getUTCMinutes());
  const seconds = pad(date.getUTCSeconds());

  if (interval === '1d') {
    return `${year}-${month}-${day}`;
  }
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const generateCandles = (
  ticker: string, 
  interval: string, 
  limit: number = 100,
  startIsoStr?: string,
  endIsoStr?: string,
  metrics: string[] = ['ohlcv', 'funding']
): FetchedCandle[] => {
  let basePrice = 87000;
  const uppercaseTicker = ticker.toUpperCase();
  if (uppercaseTicker.includes('ETH')) basePrice = 3400;
  else if (uppercaseTicker.includes('SOL')) basePrice = 180;
  else if (uppercaseTicker.includes('LINK')) basePrice = 18;
  else if (uppercaseTicker.includes('BTC')) basePrice = 87000;
  else {
    let hash = 0;
    for (let i = 0; i < uppercaseTicker.length; i++) {
      hash = uppercaseTicker.charCodeAt(i) + ((hash << 5) - hash);
    }
    basePrice = Math.abs(hash % 1000) + 10;
  }

  // Delta in minutes
  let baseVolume = 120;
  let volumeMult = 150;
  if (uppercaseTicker.includes('ETH')) { baseVolume = 1200; volumeMult = 1000; }
  else if (uppercaseTicker.includes('SOL')) { baseVolume = 10000; volumeMult = 8000; }
  else if (uppercaseTicker.includes('LINK')) { baseVolume = 35000; volumeMult = 25000; }
  else if (uppercaseTicker.includes('BTC')) { baseVolume = 120; volumeMult = 150; }
  else {
    let hash = 0;
    for (let i = 0; i < uppercaseTicker.length; i++) {
      hash = uppercaseTicker.charCodeAt(i) + ((hash << 5) - hash);
    }
    baseVolume = Math.abs(hash % 500) + 100;
    volumeMult = baseVolume;
  }

  let intervalVolFactor = 1;
  if (interval === '1m') intervalVolFactor = 0.05;
  else if (interval === '5m') intervalVolFactor = 0.2;
  else if (interval === '15m') intervalVolFactor = 0.5;
  else if (interval === '4h') intervalVolFactor = 2.5;
  else if (interval === '1d') intervalVolFactor = 8.0;

  const calcVolume = () => {
    const raw = (baseVolume + Math.random() * volumeMult) * intervalVolFactor;
    return parseFloat(raw.toFixed(2));
  };

  // Delta in minutes
  let deltaMinutes = 60; // 1h default
  if (interval === '1m') deltaMinutes = 1;
  else if (interval === '5m') deltaMinutes = 5;
  else if (interval === '15m') deltaMinutes = 15;
  else if (interval === '4h') deltaMinutes = 240;
  else if (interval === '1d') deltaMinutes = 1440;

  const stepMs = deltaMinutes * 60 * 1000;

  let startDate: Date;
  let endDate: Date;

  if (startIsoStr && endIsoStr) {
    startDate = new Date(startIsoStr.includes('T') ? startIsoStr : `${startIsoStr}T00:00:00Z`);
    endDate = new Date(endIsoStr.includes('T') ? endIsoStr : `${endIsoStr}T00:00:00Z`);
    if (isNaN(startDate.getTime())) startDate = new Date('2020-01-01T00:00:00Z');
    if (isNaN(endDate.getTime())) endDate = new Date('2026-06-01T00:00:00Z');
  } else {
    endDate = new Date();
    startDate = new Date(endDate.getTime() - limit * stepMs);
  }

  const startMs = startDate.getTime();
  const endMs = endDate.getTime();
  const totalRangeMs = Math.max(stepMs, endMs - startMs);
  const totalStepsFromDates = Math.max(1, Math.floor(totalRangeMs / stepMs));
  
  // Calculate exact number of candles to generate (use limit or step count, up to 1500 rows)
  const targetCount = Math.min(Math.max(limit > 0 ? limit : totalStepsFromDates, 10), 1500);

  const candles: FetchedCandle[] = [];
  let currentPrice = basePrice;

  for (let i = 0; i < targetCount; i++) {
    const timeMs = startMs + (i * stepMs);
    const time = new Date(timeMs);

    const changePercent = (Math.random() - 0.495) * 0.015;
    const open = currentPrice;
    const close = currentPrice * (1 + changePercent);
    const high = Math.max(open, close) * (1 + Math.random() * 0.006);
    const low = Math.min(open, close) * (1 - Math.random() * 0.006);
    const volume = calcVolume();

    const candle: FetchedCandle = {
      timestamp: formatCandleTimestamp(time, interval),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume
    };

    if (metrics.includes('funding')) {
      candle.fundingRate = parseFloat(((Math.random() - 0.42) * 0.025).toFixed(4));
      candle.openInterest = parseFloat((close * (110 + Math.random() * 80)).toFixed(2));
    }
    if (metrics.includes('orderbook')) {
      candle.bidDepth = parseFloat((volume * (14 + Math.random() * 10)).toFixed(2));
      candle.askDepth = parseFloat((volume * (15 + Math.random() * 10)).toFixed(2));
    }
    if (metrics.includes('sentiment')) {
      candle.sentimentScore = parseFloat((0.35 + Math.random() * 0.55).toFixed(2));
      candle.socialVolume = Math.round(1200 + Math.random() * 3800);
    }

    candles.push(candle);
    currentPrice = close;
  }

  return candles;
};

const calculateSMA = (data: FetchedCandle[], period: number): (number | null)[] => {
  const sma: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      sma.push(null);
    } else {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j].close;
      }
      sma.push(parseFloat((sum / period).toFixed(2)));
    }
  }
  return sma;
};

const calculateBollingerBands = (data: FetchedCandle[], period: number) => {
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  const middle: (number | null)[] = [];

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      upper.push(null);
      lower.push(null);
      middle.push(null);
    } else {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j].close;
      }
      const mean = sum / period;
      middle.push(parseFloat(mean.toFixed(2)));

      let varianceSum = 0;
      for (let j = 0; j < period; j++) {
        varianceSum += Math.pow(data[i - j].close - mean, 2);
      }
      const stdDev = Math.sqrt(varianceSum / period);
      upper.push(parseFloat((mean + 2 * stdDev).toFixed(2)));
      lower.push(parseFloat((mean - 2 * stdDev).toFixed(2)));
    }
  }
  return { upper, lower, middle };
};

const calculateRSI = (data: FetchedCandle[], period: number = 14): (number | null)[] => {
  const rsi: (number | null)[] = [];
  if (data.length < period + 1) return data.map(() => null);

  let gains = 0;
  let losses = 0;

  // First gain/loss calculation
  for (let i = 1; i <= period; i++) {
    const diff = data[i].close - data[i - 1].close;
    if (diff > 0) gains += diff;
    else losses -= diff;
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  // Fill up to index 'period' with null
  for (let i = 0; i < period; i++) {
    rsi.push(null);
  }
  
  // Calculate first RSI
  if (avgLoss === 0) {
    rsi.push(100);
  } else {
    const rs = avgGain / avgLoss;
    rsi.push(parseFloat((100 - 100 / (1 + rs)).toFixed(2)));
  }

  // Calculate subsequent RSI values using smoothed moving average
  for (let i = period + 1; i < data.length; i++) {
    const diff = data[i].close - data[i - 1].close;
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? -diff : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    if (avgLoss === 0) {
      rsi.push(100);
    } else {
      const rs = avgGain / avgLoss;
      rsi.push(parseFloat((100 - 100 / (1 + rs)).toFixed(2)));
    }
  }
  return rsi;
};

// ==================== MOCK DATA DEFINITIONS ====================

interface MockTickData {
  timestamp: string;
  ticker: string;
  price: number;
  volume: number;
  anomalyScore: number;
  status: 'CLEAN' | 'CORRUPTED' | 'INTERPOLATED' | 'FILTERED';
}

const INITIAL_MOCK_TICKS: MockTickData[] = [
  { timestamp: '14:45:00.012', ticker: 'BTCUSD', price: 87410.50, volume: 1.42, anomalyScore: 0.05, status: 'CLEAN' },
  { timestamp: '14:45:00.145', ticker: 'BTCUSD', price: 87410.55, volume: 0.00, anomalyScore: 0.85, status: 'CORRUPTED' }, // missing volume
  { timestamp: '14:45:01.002', ticker: 'BTCUSD', price: 99999.99, volume: 0.05, anomalyScore: 0.98, status: 'CORRUPTED' }, // out of bounds price spike
  { timestamp: '14:45:01.325', ticker: 'BTCUSD', price: 87412.00, volume: 3.11, anomalyScore: 0.02, status: 'CLEAN' },
  { timestamp: '14:45:02.118', ticker: 'BTCUSD', price: 87411.90, volume: 0.84, anomalyScore: 0.04, status: 'CLEAN' },
  { timestamp: '14:45:02.854', ticker: 'BTCUSD', price: 87412.10, volume: -10.5, anomalyScore: 0.91, status: 'CORRUPTED' }, // negative volume
  { timestamp: '14:45:03.011', ticker: 'BTCUSD', price: 87413.00, volume: 0.12, anomalyScore: 0.01, status: 'CLEAN' },
  { timestamp: '14:45:03.954', ticker: 'BTCUSD', price: 87412.95, volume: 0.98, anomalyScore: 0.03, status: 'CLEAN' }
];

interface FetchedCandle {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const MOCK_CANDLES_BY_TICKER: Record<string, FetchedCandle[]> = {
  'BTC/USD': [
    { timestamp: '14:00', open: 87310.20, high: 87490.50, low: 87280.00, close: 87410.50, volume: 154.20 },
    { timestamp: '13:00', open: 87150.00, high: 87350.20, low: 87020.10, close: 87312.00, volume: 182.10 },
    { timestamp: '12:00', open: 86900.50, high: 87200.00, low: 86850.30, close: 87150.00, volume: 120.50 },
    { timestamp: '11:00', open: 87250.00, high: 87300.00, low: 86800.00, close: 86900.50, volume: 210.80 },
    { timestamp: '10:00', open: 87400.10, high: 87550.00, low: 87150.00, close: 87250.00, volume: 144.30 },
    { timestamp: '09:00', open: 87100.00, high: 87450.00, low: 87050.20, close: 87400.10, volume: 195.60 }
  ],
  'ETH/USD': [
    { timestamp: '14:00', open: 3415.50, high: 3428.90, low: 3410.20, close: 3422.00, volume: 1420.50 },
    { timestamp: '13:00', open: 3395.00, high: 3418.00, low: 3390.50, close: 3415.50, volume: 1845.20 },
    { timestamp: '12:00', open: 3380.20, high: 3402.00, low: 3375.00, close: 3395.00, volume: 1105.80 },
    { timestamp: '11:00', open: 3410.00, high: 3415.00, low: 3370.00, close: 3380.20, volume: 2240.10 },
    { timestamp: '10:00', open: 3425.00, high: 3435.00, low: 3405.00, close: 3410.00, volume: 1530.40 },
    { timestamp: '09:00', open: 3400.00, high: 3430.00, low: 3395.50, close: 3425.00, volume: 1980.70 }
  ],
  'SOL/USD': [
    { timestamp: '14:00', open: 182.40, high: 184.20, low: 181.90, close: 183.85, volume: 12450.00 },
    { timestamp: '13:00', open: 180.10, high: 182.90, low: 179.50, close: 182.40, volume: 15320.40 },
    { timestamp: '12:00', open: 178.50, high: 180.80, low: 177.20, close: 180.10, volume: 9840.10 },
    { timestamp: '11:00', open: 181.20, high: 181.90, low: 177.50, close: 178.50, volume: 18400.50 },
    { timestamp: '10:00', open: 183.00, high: 184.50, low: 180.50, close: 181.20, volume: 13900.20 },
    { timestamp: '09:00', open: 179.80, high: 183.40, low: 179.10, close: 183.00, volume: 16250.80 }
  ],
  'LINK/USD': [
    { timestamp: '14:00', open: 18.20, high: 18.45, low: 18.10, close: 18.32, volume: 45000.00 },
    { timestamp: '13:00', open: 17.90, high: 18.25, low: 17.80, close: 18.20, volume: 51200.40 },
    { timestamp: '12:00', open: 17.65, high: 18.00, low: 17.55, close: 17.90, volume: 38400.10 },
    { timestamp: '11:00', open: 18.00, high: 18.10, low: 17.60, close: 17.65, volume: 62000.50 },
    { timestamp: '10:00', open: 18.30, high: 18.45, low: 17.95, close: 18.00, volume: 41900.20 },
    { timestamp: '09:00', open: 17.85, high: 18.35, low: 17.75, close: 18.30, volume: 48250.80 }
  ]
};

interface PreprocessedFeature {
  name: string;
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  correlation: number;
}

const PREPROCESSED_BY_SCALE_METHOD: Record<string, PreprocessedFeature[]> = {
  'minmax': [
    { name: 'price_scaled', mean: 0.54, stdDev: 0.18, min: 0.00, max: 1.00, correlation: 1.00 },
    { name: 'volume_scaled', mean: 0.38, stdDev: 0.22, min: 0.00, max: 1.00, correlation: 0.14 },
    { name: 'sma_20', mean: 0.51, stdDev: 0.15, min: 0.12, max: 0.88, correlation: 0.96 },
    { name: 'rsi_14', mean: 0.58, stdDev: 0.14, min: 0.28, max: 0.85, correlation: 0.45 },
    { name: 'macd_diff', mean: 0.48, stdDev: 0.11, min: 0.15, max: 0.79, correlation: 0.32 },
    { name: 'log_returns', mean: 0.48, stdDev: 0.12, min: 0.00, max: 1.00, correlation: 0.08 },
    { name: 'lag_1', mean: 0.53, stdDev: 0.17, min: 0.00, max: 1.00, correlation: 0.98 },
    { name: 'lag_2', mean: 0.52, stdDev: 0.17, min: 0.00, max: 1.00, correlation: 0.97 },
    { name: 'rolling_vol_10', mean: 0.32, stdDev: 0.15, min: 0.00, max: 1.00, correlation: -0.21 },
    { name: 'target_returns_24h', mean: 0.50, stdDev: 0.14, min: 0.00, max: 1.00, correlation: 0.12 },
    { name: 'fourier_lowpass', mean: 0.45, stdDev: 0.11, min: 0.10, max: 0.90, correlation: 0.35 },
    { name: 'frac_diff', mean: 0.42, stdDev: 0.18, min: 0.00, max: 1.00, correlation: 0.74 }
  ],
  'standard': [
    { name: 'price_scaled', mean: 0.00, stdDev: 1.00, min: -2.42, max: 2.15, correlation: 1.00 },
    { name: 'volume_scaled', mean: 0.00, stdDev: 1.00, min: -1.84, max: 3.12, correlation: 0.14 },
    { name: 'sma_20', mean: -0.05, stdDev: 0.92, min: -2.10, max: 1.85, correlation: 0.96 },
    { name: 'rsi_14', mean: 0.42, stdDev: 0.88, min: -1.45, max: 2.05, correlation: 0.45 },
    { name: 'macd_diff', mean: -0.12, stdDev: 0.75, min: -1.98, max: 1.62, correlation: 0.32 },
    { name: 'log_returns', mean: 0.00, stdDev: 1.00, min: -3.15, max: 3.42, correlation: 0.08 },
    { name: 'lag_1', mean: 0.00, stdDev: 1.00, min: -2.38, max: 2.12, correlation: 0.98 },
    { name: 'lag_2', mean: -0.01, stdDev: 1.00, min: -2.40, max: 2.10, correlation: 0.97 },
    { name: 'rolling_vol_10', mean: 0.00, stdDev: 1.00, min: -1.50, max: 4.10, correlation: -0.21 },
    { name: 'target_returns_24h', mean: 0.00, stdDev: 1.00, min: -2.90, max: 3.05, correlation: 0.12 },
    { name: 'fourier_lowpass', mean: -0.05, stdDev: 0.80, min: -1.80, max: 1.80, correlation: 0.35 },
    { name: 'frac_diff', mean: 0.00, stdDev: 1.00, min: -2.50, max: 2.40, correlation: 0.74 }
  ],
  'robust': [
    { name: 'price_scaled', mean: 0.12, stdDev: 0.85, min: -1.95, max: 1.82, correlation: 1.00 },
    { name: 'volume_scaled', mean: -0.15, stdDev: 0.91, min: -1.24, max: 2.85, correlation: 0.14 },
    { name: 'sma_20', mean: 0.08, stdDev: 0.80, min: -1.75, max: 1.60, correlation: 0.96 },
    { name: 'rsi_14', mean: 0.25, stdDev: 0.76, min: -1.10, max: 1.90, correlation: 0.45 },
    { name: 'macd_diff', mean: -0.05, stdDev: 0.68, min: -1.65, max: 1.40, correlation: 0.32 },
    { name: 'log_returns', mean: 0.02, stdDev: 0.78, min: -2.10, max: 2.25, correlation: 0.08 },
    { name: 'lag_1', mean: 0.10, stdDev: 0.84, min: -1.90, max: 1.80, correlation: 0.98 },
    { name: 'lag_2', mean: 0.09, stdDev: 0.84, min: -1.92, max: 1.78, correlation: 0.97 },
    { name: 'rolling_vol_10', mean: -0.15, stdDev: 0.88, min: -0.85, max: 3.12, correlation: -0.21 },
    { name: 'target_returns_24h', mean: 0.01, stdDev: 0.81, min: -2.05, max: 2.15, correlation: 0.12 },
    { name: 'fourier_lowpass', mean: -0.02, stdDev: 0.72, min: -1.50, max: 1.50, correlation: 0.35 },
    { name: 'frac_diff', mean: 0.05, stdDev: 0.82, min: -1.95, max: 1.90, correlation: 0.74 }
  ]
};

interface BacktestTrade {
  timestamp: string;
  ticker: string;
  type: 'BUY' | 'SELL';
  price: number;
  pnl: number;
  status: 'CLOSED' | 'ACTIVE';
}

const BACKTEST_TRADES_BY_STRATEGY: Record<string, BacktestTrade[]> = {
  'momentum': [
    { timestamp: '13:00', ticker: 'BTC/USD', type: 'BUY', price: 87150.00, pnl: 0.30, status: 'CLOSED' },
    { timestamp: '11:00', ticker: 'BTC/USD', type: 'SELL', price: 87250.00, pnl: -0.40, status: 'CLOSED' },
    { timestamp: '09:00', ticker: 'BTC/USD', type: 'BUY', price: 87100.00, pnl: 0.34, status: 'CLOSED' },
    { timestamp: '05:00', ticker: 'BTC/USD', type: 'BUY', price: 86950.00, pnl: 0.52, status: 'CLOSED' },
    { timestamp: '01:00', ticker: 'BTC/USD', type: 'SELL', price: 86400.00, pnl: 0.15, status: 'CLOSED' }
  ],
  'mean-reversion': [
    { timestamp: '12:00', ticker: 'BTC/USD', type: 'BUY', price: 86850.00, pnl: 0.69, status: 'CLOSED' },
    { timestamp: '10:00', ticker: 'BTC/USD', type: 'SELL', price: 87250.00, pnl: 0.34, status: 'CLOSED' },
    { timestamp: '06:00', ticker: 'BTC/USD', type: 'BUY', price: 86100.00, pnl: 0.58, status: 'CLOSED' },
    { timestamp: '02:00', ticker: 'BTC/USD', type: 'SELL', price: 86650.00, pnl: -0.12, status: 'CLOSED' }
  ],
  'breakout': [
    { timestamp: '13:15', ticker: 'BTC/USD', type: 'BUY', price: 87350.00, pnl: 0.07, status: 'CLOSED' },
    { timestamp: '09:30', ticker: 'BTC/USD', type: 'BUY', price: 87450.00, pnl: -0.06, status: 'CLOSED' },
    { timestamp: '04:00', ticker: 'BTC/USD', type: 'BUY', price: 86500.00, pnl: 1.15, status: 'CLOSED' },
    { timestamp: '00:30', ticker: 'BTC/USD', type: 'SELL', price: 85900.00, pnl: 0.45, status: 'CLOSED' }
  ]
};

// ==================== DATABASE & DATA LIBRARY CONFIGURATIONS ====================

interface SubPageAccessRule {
  subPage: DataAnalysisSubPage;
  subPageTitle: string;
  levelBadge: string;
  levelNumber: number;
  readLibraries: DataLibraryCategory[];
  writeLibrary: DataLibraryCategory | null;
  description: string;
}

const ACCESSIBILITY_RULES: Record<DataAnalysisSubPage, SubPageAccessRule> = {
  'data-fetch': {
    subPage: 'data-fetch',
    subPageTitle: '1. Data Fetch',
    levelBadge: 'LEVEL 1 - INGEST & WRITE',
    levelNumber: 1,
    readLibraries: ['raw_data'],
    writeLibrary: 'raw_data',
    description: 'Ingests raw exchange streams and writes directly into the raw_data library.'
  },
  'data-view': {
    subPage: 'data-view',
    subPageTitle: '2. Data View',
    levelBadge: 'LEVEL 2 - INSPECT & PREVIEW',
    levelNumber: 2,
    readLibraries: ['raw_data', 'uploaded_data'],
    writeLibrary: null,
    description: 'Read-only inspection and interactive chart rendering for raw_data and uploaded_data.'
  },
  'data-preparing': {
    subPage: 'data-preparing',
    subPageTitle: '3. Data Preparing',
    levelBadge: 'LEVEL 3 - CLEAN & TRANSFORM',
    levelNumber: 3,
    readLibraries: ['raw_data', 'uploaded_data'],
    writeLibrary: 'processed_data',
    description: 'Filters tick anomalies and imputes missing rows, saving output into processed_data.'
  },
  'preprocessing': {
    subPage: 'preprocessing',
    subPageTitle: '4. Preprocessing',
    levelBadge: 'LEVEL 4 - FEATURE ENCODING',
    levelNumber: 4,
    readLibraries: ['raw_data', 'processed_data'],
    writeLibrary: 'processed_data',
    description: 'Scales features and generates indicators, persisting matrices to processed_data.'
  },
  'forecasting': {
    subPage: 'forecasting',
    subPageTitle: '5. Forecasting',
    levelBadge: 'LEVEL 5 - MODEL FIT & PREDICT',
    levelNumber: 5,
    readLibraries: ['processed_data'],
    writeLibrary: 'outputs',
    description: 'Trains neural networks on processed_data and writes predictions/logs to outputs.'
  },
  'evaluation': {
    subPage: 'evaluation',
    subPageTitle: '6. Evaluation',
    levelBadge: 'LEVEL 6 - ANALYZE & TEST RESULTS',
    levelNumber: 6,
    readLibraries: ['processed_data', 'outputs'],
    writeLibrary: 'outputs',
    description: 'Computes backtest metrics, Sharpe ratio, and trade outputs from outputs library.'
  }
};

const INITIAL_DATASETS: DatasetItem[] = [
  {
    id: 'ds-raw-1',
    name: 'BTCUSDT_1h_raw_feed.parquet',
    library: 'raw_data',
    format: 'parquet',
    size: '124.5 KB',
    rowCount: 100,
    columnCount: 8,
    createdAt: '2026-07-25 14:00',
    updatedAt: '2026-07-25 15:10',
    description: 'Raw ingested OHLCV candlestick feed with Funding & Open Interest for BTC/USDT.',
    columns: ['timestamp', 'open', 'high', 'low', 'close', 'volume', 'fundingRate', 'openInterest'],
    rows: generateCandles('BTCUSDT', '1h', 100, '2026-06-01', '2026-07-25', ['ohlcv', 'funding'])
  },
  {
    id: 'ds-raw-2',
    name: 'ETHUSDT_15m_ticks.csv',
    library: 'raw_data',
    format: 'csv',
    size: '88.2 KB',
    rowCount: 60,
    columnCount: 10,
    createdAt: '2026-07-25 12:30',
    updatedAt: '2026-07-25 12:30',
    description: '15m interval raw candlestick stream with Funding and Order Book Depth for Ethereum.',
    columns: ['timestamp', 'open', 'high', 'low', 'close', 'volume', 'fundingRate', 'openInterest', 'bidDepth', 'askDepth'],
    rows: generateCandles('ETHUSDT', '15m', 60, '2026-06-01', '2026-07-25', ['ohlcv', 'funding', 'orderbook'])
  },
  {
    id: 'ds-upload-1',
    name: 'custom_user_portfolio_ticks.csv',
    library: 'uploaded_data',
    format: 'csv',
    size: '14.1 KB',
    rowCount: 8,
    columnCount: 6,
    createdAt: '2026-07-25 10:15',
    updatedAt: '2026-07-25 10:15',
    description: 'User-uploaded high frequency tick sequence with anomaly markers.',
    columns: ['timestamp', 'ticker', 'price', 'volume', 'anomalyScore', 'status'],
    rows: INITIAL_MOCK_TICKS
  },
  {
    id: 'ds-upload-2',
    name: 'binance_archive_orderbook.parquet',
    library: 'uploaded_data',
    format: 'parquet',
    size: '310.4 KB',
    rowCount: 50,
    columnCount: 5,
    createdAt: '2026-07-25 11:20',
    updatedAt: '2026-07-25 11:20',
    description: 'Historical orderbook depth snapshots uploaded from parquet archive.',
    columns: ['timestamp', 'bidPrice', 'bidSize', 'askPrice', 'askSize'],
    rows: [
      { timestamp: '14:45:00.010', bidPrice: 87410.00, bidSize: 12.4, askPrice: 87410.50, askSize: 8.9 },
      { timestamp: '14:45:00.100', bidPrice: 87409.80, bidSize: 15.1, askPrice: 87410.20, askSize: 11.2 }
    ]
  },
  {
    id: 'ds-proc-1',
    name: 'btcusdt_minmax_scaled_features.parquet',
    library: 'processed_data',
    format: 'parquet',
    size: '198.0 KB',
    rowCount: 100,
    columnCount: 5,
    createdAt: '2026-07-25 14:45',
    updatedAt: '2026-07-25 15:00',
    description: 'Cleaned, interpolated and MinMax normalized feature matrix with SMA/RSI/MACD.',
    columns: ['price_scaled', 'volume_scaled', 'sma_20', 'rsi_14', 'macd_diff'],
    rows: PREPROCESSED_BY_SCALE_METHOD['minmax']
  },
  {
    id: 'ds-proc-2',
    name: 'ethusdt_zscore_features.csv',
    library: 'processed_data',
    format: 'csv',
    size: '142.3 KB',
    rowCount: 60,
    columnCount: 5,
    createdAt: '2026-07-25 13:10',
    updatedAt: '2026-07-25 13:10',
    description: 'Standardized Z-Score normalized dataset ready for neural network training.',
    columns: ['price_scaled', 'volume_scaled', 'sma_20', 'rsi_14', 'macd_diff'],
    rows: PREPROCESSED_BY_SCALE_METHOD['standard']
  },
  {
    id: 'ds-out-1',
    name: 'lstm_forecasting_predictions_24h.parquet',
    library: 'outputs',
    format: 'parquet',
    size: '42.0 KB',
    rowCount: 24,
    columnCount: 5,
    createdAt: '2026-07-25 15:05',
    updatedAt: '2026-07-25 15:05',
    description: 'Deep Learning LSTM multi-step price forecast output vector with 95% confidence bounds.',
    columns: ['horizon', 'actual_price', 'pred_lstm', 'lower_ci', 'upper_ci'],
    rows: [
      { horizon: '1h', actual_price: 87410, pred_lstm: 87450, lower_ci: 87380, upper_ci: 87520 },
      { horizon: '2h', actual_price: 87480, pred_lstm: 87510, lower_ci: 87420, upper_ci: 87600 },
      { horizon: '3h', actual_price: 87520, pred_lstm: 87580, lower_ci: 87460, upper_ci: 87700 }
    ]
  },
  {
    id: 'ds-out-2',
    name: 'momentum_backtest_trades.csv',
    library: 'outputs',
    format: 'csv',
    size: '18.5 KB',
    rowCount: 5,
    columnCount: 6,
    createdAt: '2026-07-25 15:15',
    updatedAt: '2026-07-25 15:15',
    description: 'Backtest trade log output from Momentum Strategy execution test.',
    columns: ['timestamp', 'ticker', 'type', 'price', 'pnl', 'status'],
    rows: BACKTEST_TRADES_BY_STRATEGY['momentum']
  }
];

// ==================== LOCAL STORAGE PERSISTENCE KEYS & HELPERS ====================
const STORAGE_KEY_DATASETS = 'crypto_quant_datasets_v3';
const STORAGE_KEY_ACTIVE_DS = 'crypto_quant_active_ds_v3';

const loadDatasetsFromStorage = (): DatasetItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_DATASETS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to load datasets from localStorage:', err);
  }
  return INITIAL_DATASETS;
};

const loadActiveDsIdFromStorage = (): string => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_DS);
    if (saved) return saved;
  } catch (err) {
    // fallback
  }
  return 'ds-raw-1';
};

export default function DataAnalysisSection({ 
  activeSubPage, 
  setActiveSubPage 
}: DataAnalysisSectionProps) {

  // ==================== DATABASE & DATA LIBRARY LAYER STATES ====================
  const [datasets, setDatasets] = useState<DatasetItem[]>(loadDatasetsFromStorage);
  const [selectedLibraryTab, setSelectedLibraryTab] = useState<'all' | DataLibraryCategory>('all');
  const [showOnlyAccessible, setShowOnlyAccessible] = useState<boolean>(false);
  const [databaseSearchQuery, setDatabaseSearchQuery] = useState<string>('');
  const [activeSubpageDatasetId, setActiveSubpageDatasetId] = useState<string>(loadActiveDsIdFromStorage);

  // Synchronize datasets state to browser localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DATASETS, JSON.stringify(datasets));
    } catch (err) {
      console.error('Failed to save datasets to localStorage:', err);
    }
  }, [datasets]);

  // Synchronize active dataset ID to browser localStorage
  useEffect(() => {
    try {
      if (activeSubpageDatasetId) {
        localStorage.setItem(STORAGE_KEY_ACTIVE_DS, activeSubpageDatasetId);
      }
    } catch (err) {
      console.error('Failed to save active dataset ID to localStorage:', err);
    }
  }, [activeSubpageDatasetId]);
  
  // Modals & Editors
  const [isDbManagerOpen, setIsDbManagerOpen] = useState<boolean>(false);
  const [editingDataset, setEditingDataset] = useState<DatasetItem | null>(null); // For Table Row Editor
  const [renamingDataset, setRenamingDataset] = useState<DatasetItem | null>(null); // For Metadata Editor
  const [deletingDatasetId, setDeletingDatasetId] = useState<string | null>(null); // For inline delete confirmation
  const [editingMetadataName, setEditingMetadataName] = useState<string>('');
  const [editingMetadataDesc, setEditingMetadataDesc] = useState<string>('');
  const [editingMetadataCategory, setEditingMetadataCategory] = useState<DataLibraryCategory>('raw_data');
  const [editingMetadataFormat, setEditingMetadataFormat] = useState<DataFileFormat>('parquet');
  const [autoSaveNotification, setAutoSaveNotification] = useState<string | null>(null);
  
  // Custom Table Row Editing State inside Table Editor Modal
  const [tableColumns, setTableColumns] = useState<string[]>([]);
  const [tableRows, setTableRows] = useState<Record<string, any>[]>([]);
  const [newRowDraft, setNewRowDraft] = useState<Record<string, string>>({});

  // Auto-dismiss toast notification
  useEffect(() => {
    if (autoSaveNotification) {
      const timer = setTimeout(() => setAutoSaveNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [autoSaveNotification]);

  // Keep active dataset synced with activeSubPage accessibility rules
  useEffect(() => {
    const rule = ACCESSIBILITY_RULES[activeSubPage];
    if (rule && rule.readLibraries.length > 0) {
      const accessibleDatasets = datasets.filter(d => rule.readLibraries.includes(d.library));
      if (accessibleDatasets.length > 0) {
        const currentDs = datasets.find(d => d.id === activeSubpageDatasetId);
        if (!currentDs || !rule.readLibraries.includes(currentDs.library)) {
          setActiveSubpageDatasetId(accessibleDatasets[0].id);
        }
      }
    }
  }, [activeSubPage, datasets]);

  // Save or Auto-Save data from Data Fetch into raw_data library
  const saveFetchedDataToLibrary = (
    dataToSave: FetchedCandle[],
    tickerStr: string,
    intervalStr: string,
    format: DataFileFormat = 'csv',
    customName?: string,
    overrideRowCount?: number,
    metrics?: string[]
  ) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const name = customName || `${tickerStr}_${intervalStr}_${dateStr}.csv`;
    const calculatedRowCount = overrideRowCount || dataToSave.length;
    
    const activeCols = metrics 
      ? getColumnsFromMetrics(metrics) 
      : (dataToSave[0] ? Object.keys(dataToSave[0]).filter(k => k !== 'id') : ['timestamp', 'open', 'high', 'low', 'close', 'volume']);
    
    const newDataset: DatasetItem = {
      id: `ds-raw-${Date.now()}`,
      name,
      library: 'raw_data',
      format: 'csv',
      size: `${(calculatedRowCount * 0.08 * (activeCols.length / 6)).toFixed(1)} KB`,
      rowCount: calculatedRowCount,
      columnCount: activeCols.length,
      createdAt: new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString(),
      description: `Downloaded via Data Fetch menu for ${tickerStr} (${intervalStr}) feed with [${activeCols.join(', ')}].`,
      columns: activeCols,
      rows: dataToSave
    };

    setDatasets(prev => [newDataset, ...prev]);
    setActiveSubpageDatasetId(newDataset.id);
    setAutoSaveNotification(`Auto-saved dataset "${name}" (${calculatedRowCount.toLocaleString()} rows, ${activeCols.length} cols) as .csv to raw_data library!`);
  };

  // Remove dataset
  const deleteDataset = (id: string) => {
    let deletedName = '';
    setDatasets(prev => {
      const target = prev.find(d => d.id === id);
      if (target) deletedName = target.name;
      const remaining = prev.filter(d => d.id !== id);
      
      // Update active dataset selection if the deleted one was active
      setActiveSubpageDatasetId(currId => {
        if (currId === id) {
          return remaining.length > 0 ? remaining[0].id : '';
        }
        return currId;
      });

      return remaining;
    });
    setDeletingDatasetId(null);
    setAutoSaveNotification(`Deleted dataset "${deletedName || 'Dataset'}" from Database Layer.`);
  };

  // Open metadata rename/edit modal
  const openMetadataEditor = (ds: DatasetItem) => {
    setRenamingDataset(ds);
    setEditingMetadataName(ds.name);
    setEditingMetadataDesc(ds.description);
    setEditingMetadataCategory(ds.library);
    setEditingMetadataFormat(ds.format);
  };

  // Save metadata changes
  const saveMetadataChanges = () => {
    if (!renamingDataset) return;
    setDatasets(prev => prev.map(d => {
      if (d.id === renamingDataset.id) {
        return {
          ...d,
          name: editingMetadataName,
          description: editingMetadataDesc,
          library: editingMetadataCategory,
          format: editingMetadataFormat,
          updatedAt: new Date().toLocaleString()
        };
      }
      return d;
    }));
    setRenamingDataset(null);
    setAutoSaveNotification(`Updated metadata for "${editingMetadataName}"`);
  };

  // Toggle/convert format between .csv and .parquet
  const convertDatasetFormat = (id: string, newFormat: DataFileFormat) => {
    setDatasets(prev => prev.map(d => {
      if (d.id === id) {
        const baseName = d.name.replace(/\.(csv|parquet)$/i, '');
        const updatedName = `${baseName}.${newFormat}`;
        return {
          ...d,
          format: newFormat,
          name: updatedName,
          updatedAt: new Date().toLocaleString()
        };
      }
      return d;
    }));
    setAutoSaveNotification(`Format converted to .${newFormat}`);
  };

  // Open Table Editor
  const openTableEditor = (ds: DatasetItem) => {
    setEditingDataset(ds);
    setTableColumns([...ds.columns]);
    setTableRows(JSON.parse(JSON.stringify(ds.rows)));
    const draft: Record<string, string> = {};
    ds.columns.forEach(col => { draft[col] = ''; });
    setNewRowDraft(draft);
  };

  // Save Table Row Edits
  const saveTableEdits = () => {
    if (!editingDataset) return;
    setDatasets(prev => prev.map(d => {
      if (d.id === editingDataset.id) {
        return {
          ...d,
          columns: tableColumns,
          rows: tableRows,
          rowCount: tableRows.length,
          columnCount: tableColumns.length,
          size: `${(tableRows.length * 0.15).toFixed(1)} KB`,
          updatedAt: new Date().toLocaleString()
        };
      }
      return d;
    }));
    setEditingDataset(null);
    setAutoSaveNotification(`Saved edits for "${editingDataset.name}" (${tableRows.length} rows)`);
  };

  // Add row in Table Editor
  const addTableRow = () => {
    const rowObj: Record<string, any> = {};
    tableColumns.forEach(col => {
      const val = newRowDraft[col];
      rowObj[col] = !isNaN(Number(val)) && val.trim() !== '' ? Number(val) : val || '-';
    });
    setTableRows(prev => [...prev, rowObj]);
    const resetDraft: Record<string, string> = {};
    tableColumns.forEach(col => { resetDraft[col] = ''; });
    setNewRowDraft(resetDraft);
  };

  // Remove row in Table Editor
  const removeTableRow = (idx: number) => {
    setTableRows(prev => prev.filter((_, i) => i !== idx));
  };

  // Remove column in Table Editor
  const removeTableColumn = (colName: string) => {
    if (tableColumns.length <= 1) {
      setAutoSaveNotification('Cannot remove the only remaining column.');
      return;
    }
    setTableColumns(prev => prev.filter(c => c !== colName));
    setTableRows(prev => prev.map(row => {
      const copy = { ...row };
      delete copy[colName];
      return copy;
    }));
    setNewRowDraft(prev => {
      const copy = { ...prev };
      delete copy[colName];
      return copy;
    });
  };

  // Upload custom file (.csv or .parquet)
  const handleUploadNewDataset = (e: React.ChangeEvent<HTMLInputElement>, targetLib: DataLibraryCategory = 'uploaded_data') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isParquet = file.name.endsWith('.parquet');
    const format: DataFileFormat = isParquet ? 'parquet' : 'csv';

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string || '';
      const lines = text.split('\n').filter(l => l.trim().length > 0);
      let cols: string[] = ['col_1', 'col_2', 'col_3'];
      let parsedRows: Record<string, any>[] = [];

      if (lines.length > 0) {
        cols = lines[0].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
        parsedRows = lines.slice(1).map(line => {
          const vals = line.split(',');
          const rowObj: Record<string, any> = {};
          cols.forEach((col, idx) => {
            const val = vals[idx] ? vals[idx].trim().replace(/^"|"$/g, '') : '';
            rowObj[col] = !isNaN(Number(val)) && val !== '' ? Number(val) : val;
          });
          return rowObj;
        });
      }

      if (parsedRows.length === 0) {
        parsedRows = [
          { timestamp: '15:00', price: 87400, volume: 100 },
          { timestamp: '15:05', price: 87420, volume: 120 }
        ];
        cols = ['timestamp', 'price', 'volume'];
      }

      const newDs: DatasetItem = {
        id: `ds-upload-${Date.now()}`,
        name: file.name,
        library: targetLib,
        format,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        rowCount: parsedRows.length,
        columnCount: cols.length,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
        description: `Uploaded file (${format.toUpperCase()}) added to ${targetLib}.`,
        columns: cols,
        rows: parsedRows
      };

      setDatasets(prev => [newDs, ...prev]);
      setActiveSubpageDatasetId(newDs.id);
      setAutoSaveNotification(`Uploaded "${file.name}" to ${targetLib}!`);
    };
    reader.readAsText(file);
  };

  // Export dataset to downloadable .csv file
  const exportDatasetToFile = (ds: DatasetItem) => {
    let filename = ds.name;

    // Ensure extension is .csv
    if (filename.toLowerCase().endsWith('.parquet')) {
      filename = filename.slice(0, -8) + '.csv';
    } else if (filename.toLowerCase().endsWith('.json')) {
      filename = filename.slice(0, -5) + '.csv';
    } else if (!filename.toLowerCase().endsWith('.csv')) {
      filename = `${filename}.csv`;
    }

    // Build clean CSV rows
    const headers = ds.columns;
    const csvLines = [headers.join(',')];

    ds.rows.forEach(row => {
      const line = headers.map(col => {
        const val = row[col];
        if (val === null || val === undefined) return '';
        if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
        const strVal = String(val);
        if (strVal.includes(',') || strVal.includes('"') || strVal.includes('\n')) {
          return `"${strVal.replace(/"/g, '""')}"`;
        }
        return strVal;
      }).join(',');
      csvLines.push(line);
    });

    const content = csvLines.join('\n');
    const mimeType = 'text/csv;charset=utf-8;';

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setAutoSaveNotification(`Saved dataset "${filename}" as .csv file!`);
  };

  // Filter datasets based on tab and current page accessibility rule
  const currentAccessRule = ACCESSIBILITY_RULES[activeSubPage];
  const filteredDatasets = datasets.filter(ds => {
    // Search query
    if (databaseSearchQuery.trim() !== '') {
      const q = databaseSearchQuery.toLowerCase();
      const matchName = ds.name.toLowerCase().includes(q);
      const matchDesc = ds.description.toLowerCase().includes(q);
      const matchLib = ds.library.toLowerCase().includes(q);
      const matchFormat = ds.format.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchLib && !matchFormat) return false;
    }

    // Library tab
    if (selectedLibraryTab !== 'all' && ds.library !== selectedLibraryTab) return false;

    // Accessibility filter
    if (showOnlyAccessible) {
      if (!currentAccessRule.readLibraries.includes(ds.library)) return false;
    }

    return true;
  });

  // Active Dataset for current subpage
  const activeDataset = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];

  // ==================== TAB 1: DATA FETCH STATES ====================
  const [fetchTicker, setFetchTicker] = useState<string>('BTCUSDT');
  const [fetchSource, setFetchSource] = useState<string>('binance-websocket');
  const [fetchInterval, setFetchInterval] = useState<string>('1h');
  const [fetchStartDate, setFetchStartDate] = useState<string>('2020-01-01');
  const [fetchEndDate, setFetchEndDate] = useState<string>('2026-06-01');
  const [selectedFetchMetrics, setSelectedFetchMetrics] = useState<string[]>(['ohlcv', 'funding']);
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchedData, setFetchedData] = useState<FetchedCandle[]>([]);
  const [fetchLogs, setFetchLogs] = useState<string[]>([]);

  // ==================== TAB 1.5: DATA VIEW STATES ====================
  const [chartTicker, setChartTicker] = useState<string>('BTCUSDT');
  const [chartInterval, setChartInterval] = useState<string>('1h');
  const [chartIndicators, setChartIndicators] = useState<string[]>(['sma20', 'bollinger']);
  const [chartStyle, setChartStyle] = useState<'candles' | 'line' | 'area' | 'hollow'>('candles');
  const [zoomFactor, setZoomFactor] = useState<number>(45);
  const [chartOffset, setChartOffset] = useState<number>(0);
  const [hoveredCandleIdx, setHoveredCandleIdx] = useState<number | null>(null);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [hoverY, setHoverY] = useState<number | null>(null);

  // Drawing Tools States
  const [activeDrawingTool, setActiveDrawingTool] = useState<DrawingToolType>('cursor');
  const [drawings, setDrawings] = useState<ChartDrawing[]>([]);
  const [drawingDraftPoints, setDrawingDraftPoints] = useState<ChartPoint[]>([]);
  const [drawingColor, setDrawingColor] = useState<string>('#2962ff');
  const [drawingLineWidth, setDrawingLineWidth] = useState<number>(2);
  const [drawingLineStyle, setDrawingLineStyle] = useState<'solid' | 'dashed' | 'dotted'>('solid');
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [panStartX, setPanStartX] = useState<number | null>(null);
  const [panStartOffset, setPanStartOffset] = useState<number | null>(null);
  const [isFullscreenChart, setIsFullscreenChart] = useState<boolean>(false);

  // Handle ESC key to exit fullscreen chart mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenChart) {
        setIsFullscreenChart(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenChart]);

  // Sync chart selections with fetched dataset and reset offset to prevent out-of-bounds error
  useEffect(() => {
    setChartTicker(fetchTicker);
    setChartInterval(fetchInterval);
    setChartOffset(0);
  }, [fetchedData, fetchTicker, fetchInterval]);

  // ==================== TAB 2: DATA PREPARING STATES ====================
  const [ticks, setTicks] = useState<MockTickData[]>(INITIAL_MOCK_TICKS);
  const [isCleaning, setIsCleaning] = useState<boolean>(false);
  const [cleanedCount, setCleanedCount] = useState<number>(0);
  const [selectedPreset, setSelectedPreset] = useState<string>('BTC-Aggregated-Ticks');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // ==================== TAB 3: PREPROCESSING STATES ====================
  const [scaleMethod, setScaleMethod] = useState<string>('minmax');
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>(['sma', 'rsi', 'macd']);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['log_returns', 'lags', 'volatility', 'target_returns']);
  const [trainTestSplit, setTrainTestSplit] = useState<number>(80);
  const [isPreprocessing, setIsPreprocessing] = useState<boolean>(false);
  const [preprocessLogs, setPreprocessLogs] = useState<string[]>([]);
  const [preprocessComplete, setPreprocessComplete] = useState<boolean>(false);

  // ==================== TAB 4: FORECASTING STATES ====================
  const [selectedModel, setSelectedModel] = useState<'lstm' | 'xgboost'>('lstm');
  const [epochs, setEpochs] = useState<number>(100);
  const [learningRate, setLearningRate] = useState<number>(0.001);
  const [batchSize, setBatchSize] = useState<number>(32);
  const [xgMaxDepth, setXgMaxDepth] = useState<number>(6);
  const [xgEstimators, setXgEstimators] = useState<number>(150);
  const [xgLearningRate, setXgLearningRate] = useState<number>(0.05);
  const [forecastHorizon, setForecastHorizon] = useState<string>('24h');
  const [activeCodeTab, setActiveCodeTab] = useState<'python' | 'javascript'>('python');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // ==================== TAB 5: EVALUATION STATES ====================
  const [evalStrategy, setEvalStrategy] = useState<string>('momentum');
  const [evalMultiplier, setEvalMultiplier] = useState<number>(1);
  const [evalFeeBps, setEvalFeeBps] = useState<number>(5.0);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evalLogs, setEvalLogs] = useState<string[]>([]);
  const [evaluationComplete, setEvaluationComplete] = useState<boolean>(false);


  // Initialize with some default data
  useEffect(() => {
    setFetchedData(generateCandles('BTCUSDT', '1h', 100, fetchStartDate, fetchEndDate, selectedFetchMetrics));
  }, []);

  // ==================== SIMULATION LOGIC: TAB 1 FETCH ====================
  const handleFetchToggle = (metric: string) => {
    setSelectedFetchMetrics(prev => {
      const next = prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric];
      const regenerated = generateCandles(fetchTicker, fetchInterval, 100, fetchStartDate, fetchEndDate, next);
      setFetchedData(regenerated);
      return next;
    });
  };

  const setQuickDatePreset = (days: number) => {
    const end = new Date();
    const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
    setFetchEndDate(end.toISOString().split('T')[0]);
    setFetchStartDate(start.toISOString().split('T')[0]);
  };

  const executeDataFetch = () => {
    setIsFetching(true);
    setFetchLogs([]);
    setFetchedData([]);

    const startMs = new Date(fetchStartDate).getTime() || (Date.now() - 30 * 86400000);
    const endMs = new Date(fetchEndDate).getTime() || Date.now();
    const diffMs = Math.max(86400000, endMs - startMs);

    let intervalMs = 3600000;
    if (fetchInterval === '1m') intervalMs = 60000;
    else if (fetchInterval === '5m') intervalMs = 300000;
    else if (fetchInterval === '15m') intervalMs = 900000;
    else if (fetchInterval === '4h') intervalMs = 14400000;
    else if (fetchInterval === '1d') intervalMs = 86400000;

    const estimatedCount = Math.round(diffMs / intervalMs);
    const renderCount = Math.min(Math.max(estimatedCount, 15), 180);

    const isHistorical = fetchSource === 'binance-historical';
    const messages = isHistorical ? [
      `[INFO] connecting to Binance Historical Data Archive cluster...`,
      `[INFO] authenticated user session for multi-year deep data fetch.`,
      `[INFO] querying historical OHLCV data for ${fetchTicker} (${fetchInterval}) from ${fetchStartDate} to ${fetchEndDate}...`,
      `[DATA] downloading chunk archive partition for range [${fetchStartDate} -> ${fetchEndDate}]...`,
      `[DATA] streaming binary parquet partitions (size: ~12.4 MB compressed)...`,
      `[DATA] verifying SHA-256 checksums on downloaded partitions... [OK]`,
      `[DATA] decompressing and unpacking CSV streams... [OK]`,
      `[OK] parsed ${estimatedCount.toLocaleString()} rows of historical data from Binance with selected overlays!`
    ] : [
      `[INFO] establishing connection to RPC Node: ${fetchSource}...`,
      `[INFO] handshake succeeded. active protocol SSL/TLS 1.3.`,
      `[INFO] querying dataset for ${fetchTicker} from ${fetchStartDate} to ${fetchEndDate}...`,
      `[INFO] interval filter: ${fetchInterval} | selected overlays: ${selectedFetchMetrics.join(', ')}.`,
      `[DATA] parsing candle byte sequence arrays (compressed gzip)...`,
      `[OK] imported ${estimatedCount.toLocaleString()} historical data points safely into cached telemetry.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < messages.length) {
        setFetchLogs(prev => [...prev, messages[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        const fetchLimit = Math.min(Math.max(estimatedCount, 50), 1000);
        const generated = generateCandles(fetchTicker, fetchInterval, fetchLimit, fetchStartDate, fetchEndDate, selectedFetchMetrics);
        setFetchedData(generated);
        setIsFetching(false);
        saveFetchedDataToLibrary(generated, fetchTicker, fetchInterval, isHistorical ? 'parquet' : 'csv', undefined, generated.length, selectedFetchMetrics);
      }
    }, 450);
  };


  // ==================== SIMULATION LOGIC: TAB 2 PREPARING ====================
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateFileUpload(file.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateFileUpload(e.target.files[0].name);
    }
  };

  const simulateFileUpload = (filename: string) => {
    setUploadStatus(`Parsing file: ${filename}...`);
    setTimeout(() => {
      const uploadedTicks: MockTickData[] = [
        { timestamp: '14:50:00.112', ticker: 'ETHUSD', price: 3422.00, volume: 12.50, anomalyScore: 0.02, status: 'CLEAN' },
        { timestamp: '14:50:01.405', ticker: 'ETHUSD', price: 0.00, volume: 44.10, anomalyScore: 0.95, status: 'CORRUPTED' },
        { timestamp: '14:50:02.102', ticker: 'ETHUSD', price: 3423.50, volume: 8.92, anomalyScore: 0.04, status: 'CLEAN' },
        { timestamp: '14:50:03.925', ticker: 'ETHUSD', price: 3421.20, volume: -1.00, anomalyScore: 0.89, status: 'CORRUPTED' }
      ];
      setTicks(uploadedTicks);
      setUploadStatus(`Dataset loaded successfully! Received ${uploadedTicks.length} lines.`);
      setCleanedCount(0);
    }, 1200);
  };

  const executeDataCleaning = () => {
    setIsCleaning(true);
    setTimeout(() => {
      setTicks(prevTicks => 
        prevTicks.map(t => {
          if (t.status === 'CORRUPTED') {
            let nextPrice = t.price;
            let nextVolume = t.volume;
            let nextStatus: 'INTERPOLATED' | 'FILTERED' = 'INTERPOLATED';
            
            if (t.price === 0.00 || t.price > 90000) {
              nextPrice = t.ticker === 'BTCUSD' ? 87411.20 : 3422.45;
              nextStatus = 'FILTERED';
            }
            if (t.volume <= 0) {
              nextVolume = 1.25;
              nextStatus = 'INTERPOLATED';
            }
            return {
              ...t,
              price: nextPrice,
              volume: nextVolume,
              anomalyScore: 0.05,
              status: nextStatus
            };
          }
          return t;
        })
      );
      setIsCleaning(false);
      setCleanedCount(prev => prev + 1);
    }, 1500);
  };

  const resetDataset = () => {
    setTicks(INITIAL_MOCK_TICKS);
    setCleanedCount(0);
    setUploadStatus(null);
  };


  // ==================== SIMULATION LOGIC: TAB 3 PREPROCESSING ====================
  const handleIndicatorToggle = (ind: string) => {
    setSelectedIndicators(prev => 
      prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]
    );
  };

  const handleFeatureToggle = (feat: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    );
  };

  const executePreprocessing = () => {
    setIsPreprocessing(true);
    setPreprocessComplete(false);
    setPreprocessLogs([]);

    const steps = [
      `[PROCESS] checking null values and nan positions...`,
      `[PROCESS] applying ${scaleMethod.toUpperCase()} scaling scaler sequence...`,
      `[PROCESS] calculating technical overlays: ${selectedIndicators.length > 0 ? selectedIndicators.join(', ').toUpperCase() : 'NONE'}...`,
      selectedFeatures.length > 0 
        ? `[PROCESS] engineering advanced ML features: ${selectedFeatures.map(f => f.toUpperCase()).join(', ')}...`
        : `[PROCESS] no custom ML columns selected...`,
      `[PROCESS] performing standard train/test division: ${trainTestSplit}/${100 - trainTestSplit} split.`,
      `[OK] multi-variate feature array processed. tensor cached on server.`
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        setPreprocessLogs(prev => [...prev, steps[stepIdx]]);
        stepIdx++;
      } else {
        clearInterval(interval);
        setIsPreprocessing(false);
        setPreprocessComplete(true);
      }
    }, 400);
  };


  // ==================== SIMULATION LOGIC: TAB 4 FORECASTING ====================
  const getChartPoints = () => {
    const points: { x: number; y: number; actual: number; predicted: number }[] = [];
    const count = 12;
    const actualBase = [87200, 87410, 87380, 87600, 87520, 87800, 87740, 88100, 88020, 88400, 88310, 88600];
    
    let accuracy = 0.8;
    if (selectedModel === 'lstm') {
      const epochFactor = Math.min(1, epochs / 150);
      const lrError = Math.abs(learningRate - 0.001) * 1000;
      accuracy = Math.max(0.2, (epochFactor * 0.8) - (lrError * 0.15));
    } else {
      const depthFactor = Math.min(1, xgMaxDepth / 10);
      const estFactor = Math.min(1, xgEstimators / 500);
      const lrError = Math.abs(xgLearningRate - 0.05) * 4;
      accuracy = Math.max(0.2, (depthFactor * 0.4 + estFactor * 0.4) - lrError);
    }

    // Add a slight boost if preprocessing had more technical features engineered!
    const featureCount = selectedIndicators.length + selectedFeatures.length;
    const featureBoost = Math.min(0.1, featureCount * 0.015);
    accuracy = Math.min(0.98, accuracy + featureBoost);

    for (let i = 0; i < count; i++) {
      const x = (i / (count - 1)) * 400 + 40;
      const actualVal = actualBase[i];
      
      let variance = 0;
      if (selectedModel === 'lstm') {
        variance = (1 - accuracy) * (Math.sin(i) * 180 + 200);
      } else {
        const steppedI = Math.floor(i / 2) * 2;
        variance = (1 - accuracy) * (Math.sin(steppedI) * 190 + 220);
      }
      
      const predictedVal = actualVal - (variance * (1.1 - (i / count)));

      points.push({
        x,
        y: i,
        actual: actualVal,
        predicted: parseFloat(predictedVal.toFixed(2))
      });
    }
    return points;
  };

  const chartPoints = getChartPoints();
  
  const mapY = (val: number) => {
    const minVal = 86800;
    const maxVal = 89000;
    const height = 180;
    const padding = 30;
    return height - ((val - minVal) / (maxVal - minVal)) * height + padding;
  };

  const calculateLossMetrics = () => {
    let baseRMSE = 185.42;
    let baseMAPE = 2.12;
    let finalRMSE = '0.00';
    let finalMAPE = '0.00';

    const featureCount = selectedIndicators.length + selectedFeatures.length;
    const featureBoost = Math.min(45, featureCount * 8);

    if (selectedModel === 'lstm') {
      const epochFactor = Math.min(1, epochs / 150);
      const lrError = Math.abs(learningRate - 0.001) * 1000;
      finalRMSE = Math.max(10.15, baseRMSE - (epochFactor * 160) + (lrError * 15) - featureBoost).toFixed(2);
      finalMAPE = Math.max(0.11, baseMAPE - (epochFactor * 1.8) + (lrError * 0.18) - (featureBoost * 0.02)).toFixed(2);
    } else {
      const depthFactor = Math.min(1, xgMaxDepth / 10);
      const estFactor = Math.min(1, xgEstimators / 500);
      const lrError = Math.abs(xgLearningRate - 0.05) * 50;
      finalRMSE = Math.max(14.85, baseRMSE - (depthFactor * 80 + estFactor * 90) + lrError - featureBoost).toFixed(2);
      finalMAPE = Math.max(0.16, baseMAPE - (depthFactor * 0.9 + estFactor * 1.0) + (lrError * 0.01) - (featureBoost * 0.02)).toFixed(2);
    }
    
    return { rmse: finalRMSE, mape: finalMAPE };
  };

  const { rmse, mape } = calculateLossMetrics();

  const pythonCode = `import requests

# Query quantmetrics API for ${selectedModel === 'lstm' ? 'LSTM' : 'XGBoost'} forecasting sequence
API_URL = "https://cryptoquantmetrics.online/api/v1/forecast"
headers = {
    "Authorization": "Bearer YOUR_ACCESS_TOKEN",
    "Content-Type": "application/json"
}

payload = {
    "model": "${selectedModel === 'lstm' ? 'lstm_regressor_v4' : 'xgboost_ensemble_v2'}",
    "hyperparameters": ${selectedModel === 'lstm' ? `{
        "learning_rate": ${learningRate},
        "epochs": ${epochs},
        "batch_size": ${batchSize}
    }` : `{
        "learning_rate": ${xgLearningRate},
        "max_depth": ${xgMaxDepth},
        "n_estimators": ${xgEstimators}
    }`},
    "forecast_horizon": "${forecastHorizon}"
}

response = requests.post(API_URL, json=payload, headers=headers)
forecast_data = response.json()

print(f"Computed RMSE: {forecast_data['metrics']['rmse']}")
print(f"72h Market Outlook: {forecast_data['prediction']}")`;

  const jsCode = `// Fetch prediction aggregates using modern ESM patterns
const API_URL = "https://cryptoquantmetrics.online/api/v1/forecast";

async function fetchForecast() {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
    },
    body: JSON.stringify({
      model: '${selectedModel === 'lstm' ? 'lstm_regressor_v4' : 'xgboost_ensemble_v2'}',
      hyperparameters: ${selectedModel === 'lstm' ? `{
        learning_rate: ${learningRate},
        epochs: ${epochs},
        batch_size: ${batchSize}
      }` : `{
        learning_rate: ${xgLearningRate},
        max_depth: ${xgMaxDepth},
        n_estimators: ${xgEstimators}
      }`},
      forecast_horizon: '${forecastHorizon}'
    })
  });

  const data = await response.json();
  console.log('RMSE Loss:', data.metrics.rmse);
  console.log('Outlook:', data.prediction);
}`;

  const copyCodeToClipboard = () => {
    const text = activeCodeTab === 'python' ? pythonCode : jsCode;
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };


  // ==================== SIMULATION LOGIC: TAB 5 EVALUATION ====================
  const executeEvaluation = () => {
    setIsEvaluating(true);
    setEvaluationComplete(false);
    setEvalLogs([]);

    const steps = [
      `[SIM] loading validation targets for strategy: ${evalStrategy.toUpperCase()}...`,
      `[SIM] executing trading ledger sequence under ${evalMultiplier}x leverage...`,
      `[SIM] factoring in trading fees slippage: ${evalFeeBps} bps per trade transaction...`,
      `[SIM] compounding ROI and computing out-of-sample sharpe ratio...`,
      `[OK] strategy audit finalized. performance matrix and ledger logs updated.`
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        setEvalLogs(prev => [...prev, steps[stepIdx]]);
        stepIdx++;
      } else {
        clearInterval(interval);
        setIsEvaluating(false);
        setEvaluationComplete(true);
      }
    }, 450);
  };

  const getBacktestPerformance = () => {
    switch (evalStrategy) {
      case 'momentum':
        return { roi: (18.4 * evalMultiplier).toFixed(1), sharpe: '2.42', sortino: '2.85', drawdown: (8.4 * evalMultiplier).toFixed(1), winrate: '58.2' };
      case 'mean-reversion':
        return { roi: (12.1 * evalMultiplier).toFixed(1), sharpe: '1.95', sortino: '2.10', drawdown: (4.2 * evalMultiplier).toFixed(1), winrate: '64.5' };
      case 'breakout':
        return { roi: (24.8 * evalMultiplier).toFixed(1), sharpe: '2.15', sortino: '2.62', drawdown: (12.5 * evalMultiplier).toFixed(1), winrate: '52.1' };
      default:
        return { roi: '15.4', sharpe: '2.12', sortino: '2.45', drawdown: '6.5', winrate: '56.4' };
    }
  };

  const perf = getBacktestPerformance();


  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1800px] mx-auto space-y-10">
        
        {/* Page Header */}
        <div className="border-b border-zinc-200 dark:border-white/5 pb-6 flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0E0E11] text-[11px] font-mono text-zinc-500">
              <Binary className="w-3.5 h-3.5 text-blue-500" />
              PIP_SERVICE: COMPUTE_ENGINE
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white tracking-tighter">Data Analysis Sandbox</h1>
            <p className="text-sm text-zinc-500 dark:text-slate-400 font-sans">
              A high-performance pipeline suite to clean, preprocess, simulate, and evaluate crypto price forecast models.
            </p>
          </div>

          {/* Sub Menu / Tabs (Horizontal Scroll on Mobile) */}
          <div className="flex overflow-x-auto border border-zinc-200 dark:border-white/10 rounded p-1 bg-zinc-50 dark:bg-[#0E0E11] w-fit max-w-full no-scrollbar">
            <div className="flex space-x-1 shrink-0">
              {(['data-fetch', 'data-view', 'data-preparing', 'preprocessing', 'forecasting', 'evaluation'] as DataAnalysisSubPage[]).map((tab, idx) => {
                const label = tab.replace('-', ' ');
                return (
                  <button
                    key={tab}
                    id={`tab-${tab}-btn`}
                    onClick={() => setActiveSubPage(tab)}
                    className={`px-3.5 py-2 rounded-sm text-xs font-mono transition-all cursor-pointer whitespace-nowrap capitalize ${
                      activeSubPage === tab
                        ? 'bg-white dark:bg-white/5 text-zinc-950 dark:text-white shadow-sm font-semibold border border-zinc-200 dark:border-white/5'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {idx + 1}. {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Toast Notification */}
        {autoSaveNotification && (
          <div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded bg-emerald-600 text-white shadow-xl text-xs font-mono border border-emerald-400">
            <Check className="w-4 h-4 text-white" />
            <span>{autoSaveNotification}</span>
            <button onClick={() => setAutoSaveNotification(null)} className="ml-2 hover:opacity-80 cursor-pointer">
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* DATABASE LAYER CONTROL BAR */}
        <div className="rounded border border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20 p-4 space-y-3 font-mono shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Left: Accessibility Level Indicator & Active Rule */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <Database className="w-3.5 h-3.5 text-blue-500" />
                  DATABASE LAYER: {currentAccessRule.levelBadge}
                </span>

                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Accessible: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{currentAccessRule.readLibraries.join(', ')}</span>
                  {currentAccessRule.writeLibrary && (
                    <span> → Target Output: <span className="font-semibold text-emerald-600 dark:text-emerald-400">{currentAccessRule.writeLibrary}</span></span>
                  )}
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans">
                {currentAccessRule.description}
              </p>
            </div>

            {/* Right: Active Dataset Selector & Manage Libraries Button */}
            <div className="flex items-center gap-3 flex-wrap shrink-0">
              <div className="flex items-center gap-2 text-xs">
                <label className="text-zinc-500 dark:text-zinc-400 whitespace-nowrap font-bold">Active Subpage Input:</label>
                <select
                  id="active-subpage-dataset-selector"
                  value={activeSubpageDatasetId}
                  onChange={(e) => setActiveSubpageDatasetId(e.target.value)}
                  className="bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-xs font-mono rounded px-2.5 py-1.5 text-zinc-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  {datasets
                    .filter(d => currentAccessRule.readLibraries.includes(d.library))
                    .map(d => (
                      <option key={d.id} value={d.id}>
                        [{d.format.toUpperCase()}] {d.name} ({d.rowCount} rows - {d.library})
                      </option>
                    ))}
                </select>
              </div>

              <button
                type="button"
                id="open-db-manager-btn"
                onClick={() => setIsDbManagerOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-sm cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Database Libraries ({datasets.length})</span>
              </button>

              <button
                type="button"
                id="save-active-csv-btn"
                onClick={() => {
                  const activeDs = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];
                  if (activeDs) exportDatasetToFile(activeDs);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-sm cursor-pointer"
                title="Save currently selected active dataset as .csv file"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Active (.csv)</span>
              </button>
            </div>
          </div>

          {/* Quick Library Stats Bar */}
          <div className="pt-2 border-t border-blue-500/10 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            <div className="flex items-center justify-between p-2 rounded bg-white/70 dark:bg-black/30 border border-zinc-200/60 dark:border-white/5">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-1">
                <Folder className="w-3 h-3 text-blue-500" />
                raw_data
              </span>
              <span className="font-bold text-blue-600 dark:text-blue-400">{datasets.filter(d => d.library === 'raw_data').length} files</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-white/70 dark:bg-black/30 border border-zinc-200/60 dark:border-white/5">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-1">
                <Upload className="w-3 h-3 text-amber-500" />
                uploaded_data
              </span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{datasets.filter(d => d.library === 'uploaded_data').length} files</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-white/70 dark:bg-black/30 border border-zinc-200/60 dark:border-white/5">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-1">
                <Cpu className="w-3 h-3 text-purple-500" />
                processed_data
              </span>
              <span className="font-bold text-purple-600 dark:text-purple-400">{datasets.filter(d => d.library === 'processed_data').length} files</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-white/70 dark:bg-black/30 border border-zinc-200/60 dark:border-white/5">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-1">
                <LineChart className="w-3 h-3 text-emerald-500" />
                outputs
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{datasets.filter(d => d.library === 'outputs').length} files</span>
            </div>
          </div>
        </div>

        {/* PAGE 1: DATA FETCH */}
        {activeSubPage === 'data-fetch' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Options & Params Panel */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-5">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Feed Intake Config</h3>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono" htmlFor="fetch-ticker-input">Crypto Asset Pair:</label>
                  <input 
                    type="text"
                    id="fetch-ticker-input"
                    value={fetchTicker}
                    onChange={(e) => setFetchTicker(e.target.value.toUpperCase())}
                    placeholder="e.g. BTCUSDT, ETHUSDT"
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-zinc-400 dark:placeholder-zinc-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Node Gateway Source:</label>
                  <select 
                    id="fetch-source-select"
                    value={fetchSource}
                    onChange={(e) => setFetchSource(e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="binance-websocket">Binance Live Websocket Feed</option>
                    <option value="binance-historical">Binance Historical OHLCV Archive (Multi-Year)</option>
                    <option value="coinbase-rest">Coinbase Pro REST Client</option>
                    <option value="glassnode-onchain">Glassnode On-Chain Analytics API</option>
                    <option value="cryptoquant-metrics">CryptoQuant Hub RPC</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Interval Resolution:</label>
                  <select 
                    id="fetch-interval-select"
                    value={fetchInterval}
                    onChange={(e) => setFetchInterval(e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="1m">1 minute</option>
                    <option value="5m">5 minutes</option>
                    <option value="15m">15 minutes</option>
                    <option value="1h">1 hour</option>
                    <option value="4h">4 hours</option>
                    <option value="1d">1 day</option>
                  </select>
                </div>

                {/* User-Selectable Start and End Date Controls */}
                <div className="space-y-2 pt-1 border-t border-zinc-200/60 dark:border-white/5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-zinc-400 font-mono flex items-center gap-1.5 font-bold">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      <span>Date Range Selection:</span>
                    </label>
                  </div>

                  {/* Preset Range Buttons */}
                  <div className="flex items-center gap-1 font-mono">
                    <button
                      type="button"
                      id="preset-7d-btn"
                      onClick={() => setQuickDatePreset(7)}
                      className="px-2 py-1 text-[10px] font-bold rounded bg-zinc-100 dark:bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer border border-zinc-200 dark:border-white/10"
                    >
                      7D
                    </button>
                    <button
                      type="button"
                      id="preset-30d-btn"
                      onClick={() => setQuickDatePreset(30)}
                      className="px-2 py-1 text-[10px] font-bold rounded bg-zinc-100 dark:bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer border border-zinc-200 dark:border-white/10"
                    >
                      30D
                    </button>
                    <button
                      type="button"
                      id="preset-90d-btn"
                      onClick={() => setQuickDatePreset(90)}
                      className="px-2 py-1 text-[10px] font-bold rounded bg-zinc-100 dark:bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer border border-zinc-200 dark:border-white/10"
                    >
                      90D
                    </button>
                    <button
                      type="button"
                      id="preset-1y-btn"
                      onClick={() => setQuickDatePreset(365)}
                      className="px-2 py-1 text-[10px] font-bold rounded bg-zinc-100 dark:bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer border border-zinc-200 dark:border-white/10"
                    >
                      1Y
                    </button>
                    <button
                      type="button"
                      id="preset-5y-btn"
                      onClick={() => setQuickDatePreset(1825)}
                      className="px-2 py-1 text-[10px] font-bold rounded bg-zinc-100 dark:bg-white/5 hover:bg-blue-500/20 hover:text-blue-500 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer border border-zinc-200 dark:border-white/10"
                    >
                      5Y (Max)
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="fetch-start-date-input" className="text-[10px] text-zinc-400 font-mono block">Start Date:</label>
                      <input 
                        type="date"
                        id="fetch-start-date-input"
                        value={fetchStartDate}
                        onChange={(e) => setFetchStartDate(e.target.value)}
                        className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2 text-zinc-800 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fetch-end-date-input" className="text-[10px] text-zinc-400 font-mono block">End Date:</label>
                      <input 
                        type="date"
                        id="fetch-end-date-input"
                        value={fetchEndDate}
                        onChange={(e) => setFetchEndDate(e.target.value)}
                        className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2 text-zinc-800 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-xs text-zinc-400 font-mono">Stream Overlays Checklist:</span>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFetchMetrics.includes('ohlcv')} 
                        onChange={() => handleFetchToggle('ohlcv')}
                        className="accent-blue-500 rounded-sm"
                      />
                      Candlestick OHLCV Data
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFetchMetrics.includes('funding')} 
                        onChange={() => handleFetchToggle('funding')}
                        className="accent-blue-500 rounded-sm"
                      />
                      Perpetuals Funding & Open Interest
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFetchMetrics.includes('orderbook')} 
                        onChange={() => handleFetchToggle('orderbook')}
                        className="accent-blue-500 rounded-sm"
                      />
                      Order Book Liquidity Depth (50 levels)
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFetchMetrics.includes('sentiment')} 
                        onChange={() => handleFetchToggle('sentiment')}
                        className="accent-blue-500 rounded-sm"
                      />
                      Social Index & Sentiment Feeds
                    </label>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    id="execute-fetch-btn"
                    onClick={executeDataFetch}
                    disabled={isFetching}
                    className="w-full py-2.5 rounded-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isFetching ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        listening to streams...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3.5 h-3.5" />
                        initialize fetch pipeline
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Results Table & Logs */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Telemetry log console */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-[#0E0E11] p-4 font-mono text-xs text-zinc-300 space-y-2 h-44 overflow-y-auto shadow-inner">
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 border-b border-white/5 pb-2 uppercase tracking-wider font-bold">
                  <TerminalIcon className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                  <span>Interactive Pipeline Logs</span>
                </div>
                {fetchLogs.length === 0 ? (
                  <p className="text-zinc-500 italic text-[11px] pt-4 text-center">
                    pipeline silent. click "initialize fetch pipeline" above to trigger connection.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-[11px]">
                    {fetchLogs.map((log, idx) => (
                      <div key={idx} className="whitespace-pre-wrap">
                        <span className="text-blue-500 font-bold">&gt;&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Data Table Preview */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      Raw Ingestion Candle Table
                    </span>
                  </div>

                  {/* Dataset Selector for Previewing Library Files & Save CSV Button */}
                  <div className="flex items-center gap-2 text-xs font-mono flex-wrap">
                    <label htmlFor="raw-table-dataset-select" className="text-zinc-500 dark:text-zinc-400 font-bold whitespace-nowrap">Selected File:</label>
                    <select
                      id="raw-table-dataset-select"
                      value={activeSubpageDatasetId}
                      onChange={(e) => setActiveSubpageDatasetId(e.target.value)}
                      className="bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded px-2.5 py-1 text-xs text-zinc-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer max-w-[280px] truncate"
                    >
                      {datasets.map(ds => (
                        <option key={ds.id} value={ds.id}>
                          [{ds.format.toUpperCase()}] {ds.name} ({ds.rowCount.toLocaleString()} rows)
                        </option>
                      ))}
                    </select>
                    <span className="px-2 py-0.5 rounded-sm bg-blue-500/10 text-blue-500 text-[10px] font-mono font-bold whitespace-nowrap">
                      {(() => {
                        const curDs = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];
                        const totalCount = curDs ? curDs.rowCount : fetchedData.length;
                        return `${totalCount.toLocaleString()} ROWS`;
                      })()}
                    </span>
                    <button
                      onClick={() => {
                        const curDs = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];
                        if (curDs) exportDatasetToFile(curDs);
                      }}
                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm ml-1"
                      title="Save current dataset preview as .csv file"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Save as .CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  {(() => {
                    const currentDs = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];
                    const rowsToDisplay = currentDs ? currentDs.rows : fetchedData;
                    const colsToDisplay = currentDs ? currentDs.columns : ['timestamp', 'open', 'high', 'low', 'close', 'volume'];
                    const totalRows = currentDs ? currentDs.rowCount : rowsToDisplay.length;
                    const omittedRows = Math.max(0, totalRows - 12);

                    if (!rowsToDisplay || rowsToDisplay.length === 0) {
                      return (
                        <div className="py-12 text-center text-zinc-400 font-mono text-xs italic">
                          No market rows in selected dataset preview. Trigger ingestion sequence above or select another dataset file from the library.
                        </div>
                      );
                    }

                    const renderRow = (row: Record<string, any>, rKey: string | number) => (
                      <tr key={rKey} className="hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors">
                        {colsToDisplay.map((col, cIdx) => {
                          const val = row[col];
                          if (col === 'timestamp') {
                            return (
                              <td key={cIdx} className="p-3 text-zinc-700 dark:text-zinc-300 font-semibold font-mono whitespace-nowrap">
                                {String(val ?? '')}
                              </td>
                            );
                          }
                          if (col === 'open' || col === 'high' || col === 'low' || col === 'close') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            const colorClass = col === 'high' ? 'text-emerald-500' : col === 'low' ? 'text-red-500' : col === 'close' ? 'font-semibold text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-300';
                            return (
                              <td key={cIdx} className={`p-3 font-mono ${colorClass}`}>
                                {!isNaN(numVal) ? `$${numVal.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'volume' || col === 'volume_scaled' || col === 'bidSize' || col === 'askSize') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            const isScaled = col.includes('scaled');
                            const isCorrupted = !isNaN(numVal) && numVal <= 0;
                            return (
                              <td key={cIdx} className={`p-3 text-right font-mono ${isCorrupted ? 'text-red-500 font-bold bg-red-500/10' : 'text-zinc-600 dark:text-zinc-400'}`}>
                                {!isNaN(numVal) ? (
                                  isScaled ? (
                                    numVal.toFixed(4)
                                  ) : (
                                    numVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                                  )
                                ) : (
                                  String(val ?? '-')
                                )}
                              </td>
                            );
                          }
                          if (col === 'fundingRate') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            return (
                              <td key={cIdx} className="p-3 font-mono">
                                {!isNaN(numVal) ? (
                                  <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${numVal >= 0 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                    {numVal >= 0 ? '+' : ''}{numVal.toFixed(4)}%
                                  </span>
                                ) : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'openInterest') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            return (
                              <td key={cIdx} className="p-3 font-mono text-blue-500 dark:text-blue-400 font-semibold">
                                {!isNaN(numVal) ? `$${numVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'bidDepth') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            return (
                              <td key={cIdx} className="p-3 font-mono text-emerald-500 font-semibold">
                                {!isNaN(numVal) ? `$${numVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'askDepth') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            return (
                              <td key={cIdx} className="p-3 font-mono text-red-500 font-semibold">
                                {!isNaN(numVal) ? `$${numVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'sentimentScore') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            const isBullish = !isNaN(numVal) && numVal >= 0.5;
                            return (
                              <td key={cIdx} className="p-3 font-mono">
                                {!isNaN(numVal) ? (
                                  <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${isBullish ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                                    {numVal.toFixed(2)} ({isBullish ? 'BULL' : 'BEAR'})
                                  </span>
                                ) : String(val ?? '-')}
                              </td>
                            );
                          }
                          if (col === 'socialVolume') {
                            const numVal = typeof val === 'number' ? val : parseFloat(val);
                            return (
                              <td key={cIdx} className="p-3 font-mono text-purple-500 dark:text-purple-400 font-semibold text-right">
                                {!isNaN(numVal) ? numVal.toLocaleString() : String(val ?? '-')}
                              </td>
                            );
                          }
                          return (
                            <td key={cIdx} className={`p-3 font-mono ${cIdx === colsToDisplay.length - 1 ? 'text-right' : ''}`}>
                              {String(val ?? '-')}
                            </td>
                          );
                        })}
                      </tr>
                    );

                    const formatColHeader = (colName: string) => {
                      switch (colName) {
                        case 'timestamp': return 'Timestamp (UTC)';
                        case 'open': return 'Open ($)';
                        case 'high': return 'High ($)';
                        case 'low': return 'Low ($)';
                        case 'close': return 'Close ($)';
                        case 'volume': return 'Volume';
                        case 'fundingRate': return 'Funding Rate';
                        case 'openInterest': return 'Open Interest ($)';
                        case 'bidDepth': return 'Bid Depth ($)';
                        case 'askDepth': return 'Ask Depth ($)';
                        case 'sentimentScore': return 'Sentiment';
                        case 'socialVolume': return 'Social Vol';
                        default: return colName;
                      }
                    };

                    return (
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="bg-zinc-100/50 dark:bg-white/5 text-zinc-500 border-b border-zinc-200 dark:border-white/10">
                          <tr>
                            {colsToDisplay.map((col, cIdx) => (
                              <th key={cIdx} className={`p-3 uppercase font-bold text-[10px] tracking-wider ${cIdx === colsToDisplay.length - 1 ? 'text-right' : ''}`}>
                                {formatColHeader(col)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-white/5">
                          {rowsToDisplay.length <= 12 ? (
                            rowsToDisplay.map((row, idx) => renderRow(row, idx))
                          ) : (
                            <>
                              {rowsToDisplay.slice(0, 6).map((row, idx) => renderRow(row, `first-${idx}`))}
                              <tr className="bg-zinc-50/50 dark:bg-zinc-900/40">
                                <td colSpan={colsToDisplay.length} className="p-3 text-center text-xs font-mono text-zinc-400 italic bg-zinc-50/40 dark:bg-white/5 border-y border-zinc-200/50 dark:border-white/5">
                                  ... [{omittedRows.toLocaleString()} rows omitted for Jupyter-style preview] ...
                                </td>
                              </tr>
                              {rowsToDisplay.slice(-6).map((row, idx) => renderRow(row, `last-${idx}`))}
                            </>
                          )}
                        </tbody>
                      </table>
                    );
                  })()}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* PAGE 1.5: DATA VIEW */}
        {activeSubPage === 'data-view' && (() => {
          const activeTickerData = fetchedData;
          
          if (activeTickerData.length === 0) {
            return (
              <div className="rounded-xl border border-zinc-200 dark:border-white/5 p-12 bg-white dark:bg-[#0E0E11] text-center space-y-4">
                <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto animate-bounce" />
                <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900 dark:text-white">No Ingested Dataset Detected</h3>
                <p className="text-xs text-zinc-500 max-w-md mx-auto">
                  You must first ingest data using the fetch pipeline or click below to generate an elegant 100-candle simulation for active viewing.
                </p>
                <button
                  id="chart-demo-generate-btn"
                  onClick={() => setFetchedData(generateCandles(chartTicker, chartInterval, 100))}
                  className="px-4 py-2 bg-zinc-900 text-white dark:bg-white dark:text-black hover:opacity-85 font-mono text-xs rounded transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Demo Data
                </button>
              </div>
            );
          }

          // Calculate pagination indices based on zoom factor and scrolling offset
          const startIndex = Math.max(0, activeTickerData.length - zoomFactor - chartOffset);
          const endIndex = Math.max(0, activeTickerData.length - chartOffset);
          const visibleCandles = activeTickerData.slice(startIndex, endIndex);

          // Calculate indicators on full dataset
          const fullSMA20 = calculateSMA(activeTickerData, 20);
          const fullSMA50 = calculateSMA(activeTickerData, 50);
          const fullBollinger = calculateBollingerBands(activeTickerData, 20);
          const fullRSI = calculateRSI(activeTickerData, 14);

          // Slice indicators to match visible range
          const visibleSMA20 = fullSMA20.slice(startIndex, endIndex);
          const visibleSMA50 = fullSMA50.slice(startIndex, endIndex);
          const visibleBollingerUpper = fullBollinger.upper.slice(startIndex, endIndex);
          const visibleBollingerLower = fullBollinger.lower.slice(startIndex, endIndex);
          const visibleBollingerMiddle = fullBollinger.middle.slice(startIndex, endIndex);
          const visibleRSI = fullRSI.slice(startIndex, endIndex);

          // Compute min / max values of price in visible range to scale Y axis
          let minPrice = Infinity;
          let maxPrice = -Infinity;
          let maxVolume = 0;

          visibleCandles.forEach(c => {
            if (c.low < minPrice) minPrice = c.low;
            if (c.high > maxPrice) maxPrice = c.high;
            if (c.volume > maxVolume) maxVolume = c.volume;
          });

          // Add padding for Bollinger Bands if enabled
          if (chartIndicators.includes('bollinger')) {
            visibleBollingerUpper.forEach(val => {
              if (val !== null && val > maxPrice) maxPrice = val;
            });
            visibleBollingerLower.forEach(val => {
              if (val !== null && val < minPrice) minPrice = val;
            });
          }

          // Add safety paddings to Y axis
          const priceRange = maxPrice - minPrice;
          const pad = priceRange * 0.1 || 10;
          minPrice = Math.max(0, minPrice - pad);
          maxPrice = maxPrice + pad;

          const chartWidth = isFullscreenChart ? 1200 : 720;
          const chartHeight = isFullscreenChart ? 520 : 320;
          const padLeft = 10;
          const padRight = 65;
          const padTop = 25;
          const padBottom = 30;

          const innerWidth = chartWidth - padLeft - padRight;
          const innerHeight = chartHeight - padTop - padBottom;

          // Mapping helpers
          const getX = (index: number) => {
            if (visibleCandles.length <= 1) return padLeft + innerWidth / 2;
            return padLeft + (index / (visibleCandles.length - 1)) * innerWidth;
          };

          const getY = (price: number) => {
            return padTop + innerHeight - ((price - minPrice) / (maxPrice - minPrice)) * innerHeight;
          };

          const lastClosePrice = activeTickerData.length > 0 ? activeTickerData[activeTickerData.length - 1].close : 0;
          const lastCloseY = getY(lastClosePrice);

          const getVolumeHeight = (volume: number) => {
            return (volume / (maxVolume || 1)) * (innerHeight * 0.16);
          };

          // Mouse move handler
          const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
            const svgRect = e.currentTarget.getBoundingClientRect();
            const mouseX = e.clientX - svgRect.left;
            const mouseY = e.clientY - svgRect.top;

            // map mouseX back to nearest candle index
            const fraction = (mouseX - padLeft) / innerWidth;
            const approxIdx = Math.round(fraction * (visibleCandles.length - 1));
            const boundedIdx = Math.max(0, Math.min(visibleCandles.length - 1, approxIdx));

            setHoveredCandleIdx(boundedIdx);
            setHoverX(mouseX);
            setHoverY(mouseY);
          };

          const handleMouseLeave = () => {
            setHoveredCandleIdx(null);
            setHoverX(null);
            setHoverY(null);
          };

          // Indicator Toggles
          const toggleIndicator = (id: string) => {
            setChartIndicators(prev => 
              prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
            );
          };

          // Active hover candle info
          const hoverCandle = hoveredCandleIdx !== null ? visibleCandles[hoveredCandleIdx] : null;
          const isBullishHover = hoverCandle ? hoverCandle.close >= hoverCandle.open : false;
          const hoverPriceDiff = hoverCandle ? (hoverCandle.close - hoverCandle.open) : 0;
          const hoverPricePercent = hoverCandle ? (hoverPriceDiff / hoverCandle.open) * 100 : 0;

          // Decimal places based on asset price scale
          const fractionDigits = maxPrice < 1000 ? 2 : 0;

          // Helper to map Y coordinate back to price
          const getPriceFromY = (y: number) => {
            const ratio = (padTop + innerHeight - y) / innerHeight;
            return minPrice + ratio * (maxPrice - minPrice);
          };

          // Use hovered candle or fallback to the last/most recent candle
          const displayCandle = hoverCandle || (visibleCandles.length > 0 ? visibleCandles[visibleCandles.length - 1] : null);
          const isBullishDisplay = displayCandle ? displayCandle.close >= displayCandle.open : false;
          const displayPriceDiff = displayCandle ? (displayCandle.close - displayCandle.open) : 0;
          const displayPricePercent = displayCandle ? (displayPriceDiff / displayCandle.open) * 100 : 0;

          // Reference points for Grid
          const priceGridLines = [
            minPrice + priceRange * 0.25,
            minPrice + priceRange * 0.5,
            minPrice + priceRange * 0.75,
          ];

          return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Option column */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* Config panel */}
                <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-5">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-blue-500" />
                    <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Chart Preferences</h3>
                  </div>

                  {/* Read-Only Ingested Feed Summary */}
                  <div className="p-4 rounded border border-blue-500/15 bg-blue-500/5 dark:bg-blue-950/20 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
                      <Database className="w-3.5 h-3.5" />
                      <span>INGESTED FEED STATUS</span>
                    </div>
                    <div className="space-y-1.5 text-[11px] font-mono leading-relaxed">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Active Asset:</span>
                        <span className="text-zinc-800 dark:text-white font-bold">{chartTicker}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Timeframe:</span>
                        <span className="text-zinc-800 dark:text-white font-bold">{chartInterval}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Total Candles:</span>
                        <span className="text-zinc-800 dark:text-white font-bold">{activeTickerData.length} bars</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-normal font-sans pt-2 border-t border-zinc-200 dark:border-white/5">
                      To display a different asset or timeframe resolution, please adjust the parameters in the <strong>1. Data Fetch</strong> menu and initialize the pipeline.
                    </p>
                  </div>

                  {/* Overlay indicators */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs text-zinc-400 font-mono">Indicator Overlays:</span>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={chartIndicators.includes('sma20')} 
                          onChange={() => toggleIndicator('sma20')}
                          className="accent-blue-500 rounded-sm"
                        />
                        SMA (20 Periods) <span className="text-[10px] text-blue-500 font-bold ml-auto">──</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={chartIndicators.includes('sma50')} 
                          onChange={() => toggleIndicator('sma50')}
                          className="accent-blue-500 rounded-sm"
                        />
                        SMA (50 Periods) <span className="text-[10px] text-amber-500 font-bold ml-auto">──</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={chartIndicators.includes('bollinger')} 
                          onChange={() => toggleIndicator('bollinger')}
                          className="accent-blue-500 rounded-sm"
                        />
                        Bollinger Bands (20, 2) <span className="text-[10px] text-purple-500/80 font-bold ml-auto">▒▒</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={chartIndicators.includes('rsi')} 
                          onChange={() => toggleIndicator('rsi')}
                          className="accent-blue-500 rounded-sm"
                        />
                        Relative Strength Index (RSI 14) <span className="text-[10px] text-emerald-500 font-bold ml-auto">▲▼</span>
                      </label>
                    </div>
                  </div>

                  {/* Zoom controls */}
                  <div className="pt-2 border-t border-zinc-200 dark:border-white/5 space-y-2">
                    <span className="text-xs text-zinc-400 font-mono flex justify-between">
                      <span>Zoom / Window Size:</span>
                      <span className="font-bold text-zinc-700 dark:text-white">{zoomFactor} candles</span>
                    </span>
                    <div className="flex gap-2">
                      <button
                        id="zoom-in-btn"
                        onClick={() => setZoomFactor(prev => Math.max(15, prev - 5))}
                        disabled={zoomFactor <= 15}
                        className="flex-1 py-1.5 rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/50 text-zinc-700 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40"
                      >
                        <ZoomIn className="w-3.5 h-3.5" /> Zoom In
                      </button>
                      <button
                        id="zoom-out-btn"
                        onClick={() => setZoomFactor(prev => Math.min(activeTickerData.length, prev + 5))}
                        disabled={zoomFactor >= activeTickerData.length}
                        className="flex-1 py-1.5 rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/50 text-zinc-700 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40"
                      >
                        <ZoomOut className="w-3.5 h-3.5" /> Zoom Out
                      </button>
                    </div>
                  </div>

                  {/* Navigation Offset controls */}
                  <div className="pt-2 space-y-2">
                    <span className="text-xs text-zinc-400 font-mono flex justify-between">
                      <span>Chart Offset Position:</span>
                      <span className="font-bold text-zinc-700 dark:text-white">+{chartOffset} bars back</span>
                    </span>
                    <div className="flex gap-2">
                      <button
                        id="pan-left-btn"
                        onClick={() => setChartOffset(prev => Math.min(activeTickerData.length - zoomFactor, prev + 5))}
                        disabled={chartOffset >= activeTickerData.length - zoomFactor}
                        className="flex-1 py-1.5 rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/50 text-zinc-700 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40"
                      >
                        ← Pan Left
                      </button>
                      <button
                        id="pan-right-btn"
                        onClick={() => setChartOffset(prev => Math.max(0, prev - 5))}
                        disabled={chartOffset <= 0}
                        className="flex-1 py-1.5 rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/50 text-zinc-700 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40"
                      >
                        Pan Right →
                      </button>
                    </div>
                  </div>

                </div>

                {/* Telemetry info summary */}
                <div className="rounded border border-zinc-200 dark:border-white/5 p-5 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-3">
                  <div className="text-xs font-mono font-bold text-zinc-400">MARKET DATA TELEMETRY:</div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between border-b border-zinc-100 dark:border-white/5 pb-1">
                      <span className="text-zinc-500">Asset Class:</span>
                      <span className="text-zinc-800 dark:text-white font-bold">CRYPTO/CURRENCY</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-100 dark:border-white/5 pb-1">
                      <span className="text-zinc-500">Total Pool Records:</span>
                      <span className="text-zinc-800 dark:text-white">{activeTickerData.length} records</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-100 dark:border-white/5 pb-1">
                      <span className="text-zinc-500">Active Zoom Bounds:</span>
                      <span className="text-zinc-800 dark:text-white">Indices {startIndex} - {endIndex}</span>
                    </div>
                    <div className="pt-2">
                      <button
                        id="regenerate-walk-btn"
                        onClick={() => setFetchedData(generateCandles(chartTicker, chartInterval, 100))}
                        className="w-full py-2 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white/10 dark:hover:bg-white/25 text-xs font-mono rounded cursor-pointer transition-all flex items-center justify-center gap-2"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Regenerate Walk Data
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Chart column */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* HUD Panel displaying Hover data (Open, High, Low, Close, Vol, Timestamp) */}
                <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-blue-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-zinc-800 dark:text-slate-200">
                      Interactive HUD: {chartTicker} ({chartInterval}) {hoverCandle ? '• Interactive hover' : '• Last close'}
                    </span>
                  </div>
                  
                  {displayCandle ? (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
                      <div>
                        <span className="text-zinc-500">TIME:</span> <span className="text-zinc-800 dark:text-white font-bold">{displayCandle.timestamp}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">O:</span> <span className="text-zinc-800 dark:text-white">${displayCandle.open.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">H:</span> <span className="text-emerald-500 font-bold">${displayCandle.high.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">L:</span> <span className="text-red-500 font-bold">${displayCandle.low.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">C:</span> <span className="text-zinc-800 dark:text-white font-bold">${displayCandle.close.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">VOL:</span> <span className="text-zinc-800 dark:text-white font-bold">{displayCandle.volume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className={`font-bold ${isBullishDisplay ? 'text-emerald-500' : 'text-red-500'}`}>
                        {displayPriceDiff >= 0 ? '▲' : '▼'} {displayPricePercent.toFixed(2)}%
                      </div>
                    </div>
                  ) : (
                    <div className="font-mono text-[11px] text-zinc-400 italic">
                      Hover cursor over candlesticks to inspect trading values.
                    </div>
                  )}
                </div>

                {/* MAIN CANDLESTICK CHART CONTAINER WITH TRADINGVIEW STYLE DRAWING PALETTE */}
                <div className={`rounded border border-zinc-200 dark:border-white/10 bg-[#131722] overflow-hidden shadow-xl relative flex flex-col ${
                  isFullscreenChart 
                    ? 'fixed inset-0 z-[100] w-screen h-screen rounded-none border-0' 
                    : ''
                }`}>
                  
                  {/* Top TradingView-Style Toolbar with Navigation, Dataset Selector, Chart Styles & Zoom */}
                  <div className="bg-[#1c2030] border-b border-[#2a2e39] px-3 py-2 flex flex-wrap items-center justify-between gap-2.5 text-xs select-none">
                    <div className="flex flex-wrap items-center gap-2 font-bold text-[#d1d4dc] font-mono">
                      <span className="text-emerald-400 font-sans font-extrabold tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded text-[10px] border border-emerald-500/20">
                        TRADINGVIEW
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      
                      {/* Dataset / Ticker Selector Dropdown */}
                      <select
                        id="chart-ticker-selector"
                        value={chartTicker}
                        onChange={(e) => {
                          const val = e.target.value;
                          setChartTicker(val);
                          setFetchTicker(val);
                          const foundDs = datasets.find(d => d.ticker === val || d.name === val);
                          if (foundDs && foundDs.parsedData && foundDs.parsedData.length > 0) {
                            setFetchedData(foundDs.parsedData);
                          } else {
                            setFetchedData(generateCandles(val, chartInterval, 100));
                          }
                          setChartOffset(0);
                        }}
                        className="bg-[#2a2e39] text-[#d1d4dc] text-[11px] font-mono font-bold px-2 py-1 rounded border border-[#363c4e] outline-none cursor-pointer hover:bg-[#363c4e] transition-colors"
                        title="Select active dataset or market ticker"
                      >
                        {datasets.length > 0 && (
                          <optgroup label="Ingested Data Library">
                            {datasets.map(d => (
                              <option key={d.id} value={d.ticker || d.name}>
                                {d.name} ({d.ticker || 'DATASET'})
                              </option>
                            ))}
                          </optgroup>
                        )}
                        <optgroup label="Sample Crypto Markets">
                          <option value="BTCUSDT">BTCUSDT (Bitcoin)</option>
                          <option value="ETHUSDT">ETHUSDT (Ethereum)</option>
                          <option value="SOLUSDT">SOLUSDT (Solana)</option>
                          <option value="LINKUSDT">LINKUSDT (Chainlink)</option>
                        </optgroup>
                      </select>

                      {/* Timeframe Quick Pills */}
                      <div className="hidden sm:flex items-center bg-[#2a2e39] p-0.5 rounded border border-[#363c4e]">
                        {['1m', '5m', '15m', '1h', '4h', '1d'].map(tf => (
                          <button
                            key={tf}
                            onClick={() => {
                              setChartInterval(tf);
                              setFetchedData(generateCandles(chartTicker, tf, activeTickerData.length || 100));
                            }}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono transition-all cursor-pointer ${
                              chartInterval === tf ? 'bg-[#3b82f6] text-white shadow-sm' : 'text-[#848e9c] hover:text-white'
                            }`}
                          >
                            {tf}
                          </button>
                        ))}
                      </div>

                      {/* Chart Style Toggle (Candles, Hollow, Line, Area) */}
                      <div className="flex items-center bg-[#2a2e39] p-0.5 rounded border border-[#363c4e]">
                        <button
                          onClick={() => setChartStyle('candles')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono transition-all cursor-pointer ${
                            chartStyle === 'candles' ? 'bg-[#363c4e] text-emerald-400' : 'text-[#848e9c] hover:text-white'
                          }`}
                          title="Candlestick Chart"
                        >
                          Candles
                        </button>
                        <button
                          onClick={() => setChartStyle('hollow')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono transition-all cursor-pointer ${
                            chartStyle === 'hollow' ? 'bg-[#363c4e] text-emerald-400' : 'text-[#848e9c] hover:text-white'
                          }`}
                          title="Hollow Candlesticks"
                        >
                          Hollow
                        </button>
                        <button
                          onClick={() => setChartStyle('line')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono transition-all cursor-pointer ${
                            chartStyle === 'line' ? 'bg-[#363c4e] text-blue-400' : 'text-[#848e9c] hover:text-white'
                          }`}
                          title="Line Chart"
                        >
                          Line
                        </button>
                        <button
                          onClick={() => setChartStyle('area')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono transition-all cursor-pointer ${
                            chartStyle === 'area' ? 'bg-[#363c4e] text-purple-400' : 'text-[#848e9c] hover:text-white'
                          }`}
                          title="Area Chart"
                        >
                          Area
                        </button>
                      </div>

                      {/* Active Tool Badge / Hint */}
                      {activeDrawingTool !== 'cursor' && (
                        <span className="px-2 py-0.5 rounded bg-blue-600/30 text-blue-400 border border-blue-500/40 text-[10px] flex items-center gap-1 animate-pulse">
                          <span>Tool: {activeDrawingTool.toUpperCase()}</span>
                          {drawingDraftPoints.length > 0 && <span>({drawingDraftPoints.length} Pt)</span>}
                        </span>
                      )}
                    </div>

                    {/* Navigation, Fit All Bars & Fullscreen Buttons */}
                    <div className="flex items-center gap-1.5 font-mono">
                      
                      {/* DISPLAY ALL DATASET BARS BUTTON */}
                      <button
                        id="top-fit-all-btn"
                        onClick={() => {
                          setZoomFactor(activeTickerData.length);
                          setChartOffset(0);
                        }}
                        className="px-2.5 py-1.5 rounded bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 transition-all cursor-pointer text-[10px] font-bold font-mono flex items-center gap-1.5 shadow-sm active:scale-95"
                        title={`Display all ${activeTickerData.length} bars in active dataset`}
                      >
                        <BarChart2 className="w-3.5 h-3.5" />
                        <span>Fit All ({activeTickerData.length} Bars)</span>
                      </button>

                      <button
                        id="top-pan-left-btn"
                        onClick={() => setChartOffset(prev => Math.min(activeTickerData.length - zoomFactor, prev + 5))}
                        disabled={chartOffset >= activeTickerData.length - zoomFactor}
                        className="p-1.5 rounded bg-[#2a2e39] hover:bg-[#363c4e] text-[#d1d4dc] disabled:opacity-30 disabled:hover:bg-[#2a2e39] transition-all cursor-pointer flex items-center justify-center gap-1 border border-transparent"
                        title="Pan Left (Back in time)"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[9px] font-bold">Pan L</span>
                      </button>

                      <button
                        id="top-zoom-out-btn"
                        onClick={() => setZoomFactor(prev => Math.min(activeTickerData.length, prev + 5))}
                        disabled={zoomFactor >= activeTickerData.length}
                        className="p-1.5 rounded bg-[#2a2e39] hover:bg-[#363c4e] text-[#d1d4dc] disabled:opacity-30 disabled:hover:bg-[#2a2e39] transition-all cursor-pointer flex items-center justify-center gap-1 border border-transparent"
                        title="Zoom Out (Show more bars)"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[9px] font-bold">Zoom Out</span>
                      </button>

                      <button
                        id="top-reset-view-btn"
                        onClick={() => {
                          setChartOffset(0);
                          setZoomFactor(45);
                          setActiveDrawingTool('cursor');
                          setDrawingDraftPoints([]);
                        }}
                        className="px-2 py-1.5 rounded bg-[#2a2e39] hover:bg-[#363c4e] text-[#d1d4dc] transition-all cursor-pointer text-[9px] font-bold flex items-center gap-1 border border-transparent"
                        title="Reset Zoom, Offset & Tools"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>

                      <button
                        id="top-zoom-in-btn"
                        onClick={() => setZoomFactor(prev => Math.max(10, prev - 5))}
                        disabled={zoomFactor <= 10}
                        className="p-1.5 rounded bg-[#2a2e39] hover:bg-[#363c4e] text-[#d1d4dc] disabled:opacity-30 disabled:hover:bg-[#2a2e39] transition-all cursor-pointer flex items-center justify-center gap-1 border border-transparent"
                        title="Zoom In (Show fewer bars)"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[9px] font-bold">Zoom In</span>
                      </button>

                      <button
                        id="top-pan-right-btn"
                        onClick={() => setChartOffset(prev => Math.max(0, prev - 5))}
                        disabled={chartOffset <= 0}
                        className="p-1.5 rounded bg-[#2a2e39] hover:bg-[#363c4e] text-[#d1d4dc] disabled:opacity-30 disabled:hover:bg-[#2a2e39] transition-all cursor-pointer flex items-center justify-center gap-1 border border-transparent"
                        title="Pan Right (Forward in time)"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[9px] font-bold">Pan R</span>
                      </button>

                      {/* FULL SCREEN TOGGLE BUTTON */}
                      <button
                        id="top-fullscreen-btn"
                        onClick={() => {
                          const nextVal = !isFullscreenChart;
                          setIsFullscreenChart(nextVal);
                          if (nextVal) {
                            try {
                              if (!document.fullscreenElement) {
                                document.documentElement.requestFullscreen?.().catch(() => {});
                              }
                            } catch (err) {
                              // Fallback to CSS overlay
                            }
                          } else {
                            try {
                              if (document.fullscreenElement) {
                                document.exitFullscreen?.().catch(() => {});
                              }
                            } catch (err) {
                              // Ignore
                            }
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded border font-mono transition-all cursor-pointer text-[10px] font-bold flex items-center gap-1.5 ${
                          isFullscreenChart 
                            ? 'bg-amber-500 text-black border-amber-400 shadow-lg font-extrabold animate-pulse' 
                            : 'bg-[#2a2e39] hover:bg-[#363c4e] text-white border-[#363c4e]'
                        }`}
                        title="Toggle Fullscreen Chart View (ESC to exit)"
                      >
                        {isFullscreenChart ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                        <span>{isFullscreenChart ? 'Exit (ESC)' : 'Fullscreen'}</span>
                      </button>

                    </div>
                  </div>

                  {/* Main Canvas Body Split: Left Drawing Toolbar + SVG Stage */}
                  <div className="flex w-full relative">
                    
                    {/* LEFT VERTICAL TRADINGVIEW DRAWING TOOLBAR */}
                    <div className="w-12 bg-[#1c2030] border-r border-[#2a2e39] flex flex-col items-center py-2 gap-1.5 shrink-0 select-none z-10">
                      
                      {/* Cursor / Pointer */}
                      <button
                        id="tool-cursor-btn"
                        onClick={() => { setActiveDrawingTool('cursor'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'cursor' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Crosshair Cursor / Pan Drag"
                      >
                        <Crosshair className="w-4 h-4" />
                      </button>

                      <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

                      {/* Trend Line */}
                      <button
                        id="tool-trendline-btn"
                        onClick={() => { setActiveDrawingTool('trendline'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'trendline' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Trend Line (Click Start & End Points)"
                      >
                        <Slash className="w-4 h-4 transform -rotate-45" />
                      </button>

                      {/* Horizontal Price Line */}
                      <button
                        id="tool-horizontal-btn"
                        onClick={() => { setActiveDrawingTool('horizontal'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'horizontal' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Horizontal Price Line"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      {/* Vertical Time Line */}
                      <button
                        id="tool-vertical-btn"
                        onClick={() => { setActiveDrawingTool('vertical'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'vertical' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Vertical Time Line"
                      >
                        <MoveVertical className="w-4 h-4" />
                      </button>

                      {/* Parallel Channel */}
                      <button
                        id="tool-channel-btn"
                        onClick={() => { setActiveDrawingTool('channel'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'channel' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Parallel Channel (Click Base Line + Height)"
                      >
                        <Layers className="w-4 h-4" />
                      </button>

                      {/* Curve Line */}
                      <button
                        id="tool-curve-btn"
                        onClick={() => { setActiveDrawingTool('curve'); setDrawingDraftPoints([]); }}
                        className={`p-2 rounded transition-all cursor-pointer ${activeDrawingTool === 'curve' ? 'bg-[#2962ff] text-white shadow' : 'text-[#848e9c] hover:bg-[#2a2e39] hover:text-white'}`}
                        title="Curved Arc Line (Click Start, Peak, End)"
                      >
                        <Spline className="w-4 h-4" />
                      </button>

                      <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

                      {/* Color Palette Selector */}
                      <div className="flex flex-col gap-1 my-1 items-center">
                        {['#2962ff', '#26a69a', '#ef5350', '#f59e0b', '#a855f7', '#ffffff'].map(c => (
                          <button
                            key={c}
                            onClick={() => setDrawingColor(c)}
                            className={`w-3.5 h-3.5 rounded-full transition-transform cursor-pointer ${drawingColor === c ? 'scale-125 ring-2 ring-white' : 'opacity-60 hover:opacity-100'}`}
                            style={{ backgroundColor: c }}
                            title={`Line Color: ${c}`}
                          />
                        ))}
                      </div>

                      <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

                      {/* Line Width / Style Quick Toggles */}
                      <button
                        onClick={() => setDrawingLineWidth(prev => (prev % 3) + 1)}
                        className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#2a2e39] text-[#d1d4dc] hover:text-white transition-all cursor-pointer"
                        title="Toggle Line Thickness"
                      >
                        {drawingLineWidth}px
                      </button>

                      <button
                        onClick={() => setDrawingLineStyle(prev => prev === 'solid' ? 'dashed' : prev === 'dashed' ? 'dotted' : 'solid')}
                        className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-[#2a2e39] text-[#d1d4dc] hover:text-white transition-all cursor-pointer uppercase"
                        title="Toggle Line Style"
                      >
                        {drawingLineStyle.slice(0, 3)}
                      </button>

                      <div className="w-6 h-px bg-[#2a2e39] my-0.5" />

                      {/* Undo Drawing */}
                      <button
                        id="tool-undo-btn"
                        onClick={() => {
                          if (drawings.length > 0) setDrawings(prev => prev.slice(0, -1));
                        }}
                        disabled={drawings.length === 0}
                        className="p-1.5 rounded hover:bg-[#2a2e39] text-[#848e9c] hover:text-white disabled:opacity-20 transition-all cursor-pointer"
                        title="Undo Last Drawing"
                      >
                        <Undo className="w-3.5 h-3.5" />
                      </button>

                      {/* Clear All Drawings */}
                      <button
                        id="tool-clear-btn"
                        onClick={() => { setDrawings([]); setDrawingDraftPoints([]); }}
                        disabled={drawings.length === 0}
                        className="p-1.5 rounded hover:bg-[#2a2e39] text-[#848e9c] hover:text-red-400 disabled:opacity-20 transition-all cursor-pointer"
                        title="Clear All Drawings"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                    </div>

                    {/* SVG CANVESTAGE */}
                    <div className="flex-1 relative overflow-hidden">
                      
                      {/* Active Tool Guidance Overlay Banner */}
                      {activeDrawingTool !== 'cursor' && (
                        <div className="absolute top-2 left-3 z-10 bg-[#1c2030]/90 backdrop-blur border border-blue-500/40 text-blue-300 px-3 py-1 rounded text-[10px] font-mono flex items-center gap-2 shadow-lg">
                          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                          {activeDrawingTool === 'trendline' && (drawingDraftPoints.length === 0 ? 'Click Chart for START point of Trend Line' : 'Click Chart for END point of Trend Line')}
                          {activeDrawingTool === 'horizontal' && 'Click Price Level on Chart for Horizontal Line'}
                          {activeDrawingTool === 'vertical' && 'Click Time Point on Chart for Vertical Line'}
                          {activeDrawingTool === 'channel' && (drawingDraftPoints.length === 0 ? 'Click Base Line START point' : drawingDraftPoints.length === 1 ? 'Click Base Line END point' : 'Click Height/Offset point for Channel')}
                          {activeDrawingTool === 'curve' && (drawingDraftPoints.length === 0 ? 'Click Curve START point' : drawingDraftPoints.length === 1 ? 'Click Curve PEAK vertex point' : 'Click Curve END point')}
                          <button onClick={() => { setActiveDrawingTool('cursor'); setDrawingDraftPoints([]); }} className="ml-2 text-zinc-400 hover:text-white font-bold">✕</button>
                        </div>
                      )}

                      <svg 
                        className={`w-full h-auto select-none bg-[#131722] ${activeDrawingTool !== 'cursor' ? 'cursor-crosshair' : isPanning ? 'cursor-grabbing' : 'cursor-crosshair'}`} 
                        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                        onWheel={(e) => {
                          if (e.deltaY < 0) {
                            setZoomFactor(prev => Math.max(10, prev - 5));
                          } else {
                            setZoomFactor(prev => Math.min(activeTickerData.length, prev + 5));
                          }
                        }}
                        onMouseMove={(e) => {
                          const svgRect = e.currentTarget.getBoundingClientRect();
                          const mouseX = e.clientX - svgRect.left;
                          const mouseY = e.clientY - svgRect.top;

                          const fraction = (mouseX - padLeft) / innerWidth;
                          const approxIdx = Math.round(fraction * (visibleCandles.length - 1));
                          const boundedIdx = Math.max(0, Math.min(visibleCandles.length - 1, approxIdx));

                          setHoveredCandleIdx(boundedIdx);
                          setHoverX(mouseX);
                          setHoverY(mouseY);

                          if (isPanning && panStartX !== null && panStartOffset !== null) {
                            const dx = e.clientX - panStartX;
                            const candleWidth = innerWidth / Math.max(1, visibleCandles.length);
                            const barShift = Math.round(dx / candleWidth);
                            const maxOffset = Math.max(0, activeTickerData.length - zoomFactor);
                            setChartOffset(Math.max(0, Math.min(maxOffset, panStartOffset + barShift)));
                          }
                        }}
                        onMouseDown={(e) => {
                          if (activeDrawingTool === 'cursor') {
                            setIsPanning(true);
                            setPanStartX(e.clientX);
                            setPanStartOffset(chartOffset);
                          }
                        }}
                        onMouseUp={() => {
                          setIsPanning(false);
                          setPanStartX(null);
                          setPanStartOffset(null);
                        }}
                        onMouseLeave={() => {
                          setHoveredCandleIdx(null);
                          setHoverX(null);
                          setHoverY(null);
                          setIsPanning(false);
                          setPanStartX(null);
                          setPanStartOffset(null);
                        }}
                        onClick={(e) => {
                          if (activeDrawingTool === 'cursor') return;

                          const svgRect = e.currentTarget.getBoundingClientRect();
                          const mouseX = e.clientX - svgRect.left;
                          const mouseY = e.clientY - svgRect.top;

                          if (mouseX < padLeft || mouseX > chartWidth - padRight || mouseY < padTop || mouseY > chartHeight - padBottom) {
                            return;
                          }

                          const fraction = (mouseX - padLeft) / innerWidth;
                          const approxIdx = Math.round(fraction * (visibleCandles.length - 1));
                          const boundedIdx = Math.max(0, Math.min(visibleCandles.length - 1, approxIdx));
                          const clickedIdx = startIndex + boundedIdx;
                          const clickedPrice = getPriceFromY(mouseY);

                          const point: ChartPoint = { xIdx: clickedIdx, price: clickedPrice };

                          if (activeDrawingTool === 'horizontal') {
                            const newDw: ChartDrawing = {
                              id: `dw-${Date.now()}`,
                              type: 'horizontal',
                              points: [point],
                              color: drawingColor,
                              lineWidth: drawingLineWidth,
                              lineStyle: drawingLineStyle
                            };
                            setDrawings(prev => [...prev, newDw]);
                          } else if (activeDrawingTool === 'vertical') {
                            const newDw: ChartDrawing = {
                              id: `dw-${Date.now()}`,
                              type: 'vertical',
                              points: [point],
                              color: drawingColor,
                              lineWidth: drawingLineWidth,
                              lineStyle: drawingLineStyle
                            };
                            setDrawings(prev => [...prev, newDw]);
                          } else if (activeDrawingTool === 'trendline') {
                            if (drawingDraftPoints.length === 0) {
                              setDrawingDraftPoints([point]);
                            } else {
                              const newDw: ChartDrawing = {
                                id: `dw-${Date.now()}`,
                                type: 'trendline',
                                points: [drawingDraftPoints[0], point],
                                color: drawingColor,
                                lineWidth: drawingLineWidth,
                                lineStyle: drawingLineStyle
                              };
                              setDrawings(prev => [...prev, newDw]);
                              setDrawingDraftPoints([]);
                            }
                          } else if (activeDrawingTool === 'channel') {
                            if (drawingDraftPoints.length === 0) {
                              setDrawingDraftPoints([point]);
                            } else if (drawingDraftPoints.length === 1) {
                              setDrawingDraftPoints(prev => [...prev, point]);
                            } else {
                              const newDw: ChartDrawing = {
                                id: `dw-${Date.now()}`,
                                type: 'channel',
                                points: [drawingDraftPoints[0], drawingDraftPoints[1], point],
                                color: drawingColor,
                                lineWidth: drawingLineWidth,
                                lineStyle: drawingLineStyle
                              };
                              setDrawings(prev => [...prev, newDw]);
                              setDrawingDraftPoints([]);
                            }
                          } else if (activeDrawingTool === 'curve') {
                            if (drawingDraftPoints.length === 0) {
                              setDrawingDraftPoints([point]);
                            } else if (drawingDraftPoints.length === 1) {
                              setDrawingDraftPoints(prev => [...prev, point]);
                            } else {
                              const newDw: ChartDrawing = {
                                id: `dw-${Date.now()}`,
                                type: 'curve',
                                points: [drawingDraftPoints[0], drawingDraftPoints[1], point],
                                color: drawingColor,
                                lineWidth: drawingLineWidth,
                                lineStyle: drawingLineStyle
                              };
                              setDrawings(prev => [...prev, newDw]);
                              setDrawingDraftPoints([]);
                            }
                          }
                        }}
                      >
                        {/* Background Grids */}
                        <g stroke="#2a2e39" strokeOpacity="0.4">
                          {/* Price Grid horizontal lines */}
                          {priceGridLines.map((lineVal, idx) => (
                            <line 
                              key={idx} 
                              x1={padLeft} 
                              y1={getY(lineVal)} 
                              x2={chartWidth - padRight} 
                              y2={getY(lineVal)} 
                              strokeWidth="0.8"
                              strokeDasharray="2 2"
                            />
                          ))}
                          {/* Time Grid vertical lines (every 6 candles) */}
                          {visibleCandles.map((c, idx) => {
                            if (idx % 6 === 0) {
                              const x = getX(idx);
                              return (
                                <line 
                                  key={idx} 
                                  x1={x} 
                                  y1={padTop} 
                                  x2={x} 
                                  y2={chartHeight - padBottom} 
                                  strokeWidth="0.8"
                                  strokeDasharray="2 2"
                                />
                              );
                            }
                            return null;
                          })}
                        </g>

                        {/* Bollinger Bands Shaded Envelope Overlay */}
                        {chartIndicators.includes('bollinger') && (
                          <g>
                            <path
                              d={`
                                M ${getX(0)} ${getY(visibleBollingerUpper[0] || visibleCandles[0].high)}
                                ${visibleBollingerUpper.map((val, idx) => `L ${getX(idx)} ${getY(val || visibleCandles[idx].high)}`).join(' ')}
                                ${[...visibleBollingerLower].reverse().map((val, idx) => {
                                  const revIdx = visibleBollingerLower.length - 1 - idx;
                                  return `L ${getX(revIdx)} ${getY(val || visibleCandles[revIdx].low)}`;
                                }).join(' ')}
                                Z
                              `}
                              fill="rgba(156, 39, 176, 0.04)"
                            />
                            <path
                              d={visibleBollingerUpper.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(val || visibleCandles[idx].high)}`).join(' ')}
                              fill="none"
                              stroke="rgba(156, 39, 176, 0.35)"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                            <path
                              d={visibleBollingerMiddle.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(val || visibleCandles[idx].close)}`).join(' ')}
                              fill="none"
                              stroke="rgba(156, 39, 176, 0.18)"
                              strokeWidth="0.8"
                            />
                            <path
                              d={visibleBollingerLower.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(val || visibleCandles[idx].low)}`).join(' ')}
                              fill="none"
                              stroke="rgba(156, 39, 176, 0.35)"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                          </g>
                        )}

                        {/* Volume Bar Overlay at the very bottom */}
                        <g opacity="0.12">
                          {visibleCandles.map((c, idx) => {
                            const isBullish = c.close >= c.open;
                            const x = getX(idx);
                            const colWidth = innerWidth / visibleCandles.length;
                            const barWidth = Math.max(1.5, colWidth * 0.7);
                            const h = getVolumeHeight(c.volume);
                            const y = chartHeight - padBottom - h;

                            return (
                              <rect
                                key={idx}
                                x={x - barWidth / 2}
                                y={y}
                                width={barWidth}
                                height={h}
                                fill={isBullish ? '#26a69a' : '#ef5350'}
                              />
                            );
                          })}
                        </g>

                        {/* CANDLESTICKS OR HOLLOW CANDLES */}
                        {(chartStyle === 'candles' || chartStyle === 'hollow') && (
                          <g>
                            {visibleCandles.map((c, idx) => {
                              const isBullish = c.close >= c.open;
                              const x = getX(idx);
                              const colWidth = innerWidth / visibleCandles.length;
                              const barWidth = Math.max(0.6, colWidth * 0.75);

                              const wickY1 = getY(c.high);
                              const wickY2 = getY(c.low);
                              const bodyY1 = getY(Math.max(c.open, c.close));
                              const bodyY2 = getY(Math.min(c.open, c.close));
                              const bodyHeight = Math.max(1, bodyY2 - bodyY1);

                              const highlightColor = isBullish ? '#26a69a' : '#ef5350';

                              return (
                                <g key={idx}>
                                  <line 
                                    x1={x} 
                                    y1={wickY1} 
                                    x2={x} 
                                    y2={wickY2} 
                                    stroke={highlightColor}
                                    strokeWidth={colWidth < 3 ? '0.8' : '1.2'}
                                  />
                                  <rect
                                    x={x - barWidth / 2}
                                    y={bodyY1}
                                    width={barWidth}
                                    height={bodyHeight}
                                    fill={chartStyle === 'hollow' && isBullish ? 'transparent' : highlightColor}
                                    stroke={highlightColor}
                                    strokeWidth={chartStyle === 'hollow' && isBullish ? '1.2' : '0.5'}
                                  />
                                </g>
                              );
                            })}
                          </g>
                        )}

                        {/* LINE CHART */}
                        {chartStyle === 'line' && (
                          <path
                            d={visibleCandles.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(c.close)}`).join(' ')}
                            fill="none"
                            stroke="#2962ff"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        )}

                        {/* AREA CHART */}
                        {chartStyle === 'area' && visibleCandles.length > 0 && (
                          <g>
                            <defs>
                              <linearGradient id="tradingViewAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#2962ff" stopOpacity="0.45" />
                                <stop offset="100%" stopColor="#2962ff" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>
                            <path
                              d={`M ${getX(0)} ${chartHeight - padBottom}
                                  ${visibleCandles.map((c, idx) => `L ${getX(idx)} ${getY(c.close)}`).join(' ')}
                                  L ${getX(visibleCandles.length - 1)} ${chartHeight - padBottom} Z`}
                              fill="url(#tradingViewAreaGrad)"
                            />
                            <path
                              d={visibleCandles.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(c.close)}`).join(' ')}
                              fill="none"
                              stroke="#2962ff"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </g>
                        )}

                        {/* SMA 20 Plot Line */}
                        {chartIndicators.includes('sma20') && (
                          <path
                            d={visibleSMA20
                              .map((val, idx) => {
                                if (val === null) return '';
                                return `${idx === 20 ? 'M' : 'L'} ${getX(idx)} ${getY(val)}`;
                              })
                              .filter(cmd => cmd !== '')
                              .join(' ')
                            }
                            fill="none"
                            stroke="#2962ff"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        )}

                        {/* SMA 50 Plot Line */}
                        {chartIndicators.includes('sma50') && (
                          <path
                            d={visibleSMA50
                              .map((val, idx) => {
                                if (val === null) return '';
                                return `${idx === 50 ? 'M' : 'L'} ${getX(idx)} ${getY(val)}`;
                              })
                              .filter(cmd => cmd !== '')
                              .join(' ')
                            }
                            fill="none"
                            stroke="#ff9800"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        )}

                        {/* USER-DRAWN OVERLAYS: Trendlines, Channels, Horizontal, Vertical, Curves */}
                        {drawings.map(dw => {
                          const pts = dw.points.map(pt => {
                            const visIdx = pt.xIdx - startIndex;
                            const x = getX(visIdx);
                            const y = getY(pt.price);
                            return { x, y, price: pt.price, xIdx: pt.xIdx };
                          });

                          const dashArray = dw.lineStyle === 'dashed' ? '6 4' : dw.lineStyle === 'dotted' ? '2 3' : 'none';

                          if (dw.type === 'horizontal' && pts.length >= 1) {
                            const { y, price } = pts[0];
                            return (
                              <g key={dw.id}>
                                <line
                                  x1={padLeft}
                                  y1={y}
                                  x2={chartWidth - padRight}
                                  y2={y}
                                  stroke={dw.color}
                                  strokeWidth={dw.lineWidth}
                                  strokeDasharray={dashArray}
                                />
                                <rect
                                  x={chartWidth - padRight + 2}
                                  y={y - 7}
                                  width={58}
                                  height={14}
                                  fill={dw.color}
                                  rx={2}
                                />
                                <text
                                  x={chartWidth - padRight + 6}
                                  y={y + 3.5}
                                  textAnchor="start"
                                  className="fill-white font-mono font-bold text-[8px]"
                                >
                                  ${price.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}
                                </text>
                              </g>
                            );
                          }

                          if (dw.type === 'vertical' && pts.length >= 1) {
                            const { x, xIdx } = pts[0];
                            const candleObj = visibleCandles[xIdx - startIndex];
                            return (
                              <g key={dw.id}>
                                <line
                                  x1={x}
                                  y1={padTop}
                                  x2={x}
                                  y2={chartHeight - padBottom}
                                  stroke={dw.color}
                                  strokeWidth={dw.lineWidth}
                                  strokeDasharray={dashArray}
                                />
                                {candleObj && (
                                  <g>
                                    <rect
                                      x={x - 24}
                                      y={chartHeight - padBottom + 2}
                                      width={48}
                                      height={13}
                                      fill={dw.color}
                                      rx={2}
                                    />
                                    <text
                                      x={x}
                                      y={chartHeight - padBottom + 11}
                                      textAnchor="middle"
                                      className="fill-white font-mono font-bold text-[8px]"
                                    >
                                      {candleObj.timestamp}
                                    </text>
                                  </g>
                                )}
                              </g>
                            );
                          }

                          if (dw.type === 'trendline' && pts.length >= 2) {
                            const [p1, p2] = pts;
                            return (
                              <g key={dw.id}>
                                <line
                                  x1={p1.x}
                                  y1={p1.y}
                                  x2={p2.x}
                                  y2={p2.y}
                                  stroke={dw.color}
                                  strokeWidth={dw.lineWidth}
                                  strokeDasharray={dashArray}
                                />
                                <circle cx={p1.x} cy={p1.y} r={3.5} fill={dw.color} stroke="white" strokeWidth="1" />
                                <circle cx={p2.x} cy={p2.y} r={3.5} fill={dw.color} stroke="white" strokeWidth="1" />
                              </g>
                            );
                          }

                          if (dw.type === 'channel' && pts.length >= 3) {
                            const [p1, p2, p3] = pts;
                            const dx = p3.x - p1.x;
                            const dy = p3.y - p1.y;

                            const p1Offset = { x: p1.x + dx, y: p1.y + dy };
                            const p2Offset = { x: p2.x + dx, y: p2.y + dy };
                            const pMid1 = { x: p1.x + dx / 2, y: p1.y + dy / 2 };
                            const pMid2 = { x: p2.x + dx / 2, y: p2.y + dy / 2 };

                            return (
                              <g key={dw.id}>
                                <polygon
                                  points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p2Offset.x},${p2Offset.y} ${p1Offset.x},${p1Offset.y}`}
                                  fill={dw.color}
                                  fillOpacity="0.15"
                                />
                                <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={dw.color} strokeWidth={dw.lineWidth} strokeDasharray={dashArray} />
                                <line x1={p1Offset.x} y1={p1Offset.y} x2={p2Offset.x} y2={p2Offset.y} stroke={dw.color} strokeWidth={dw.lineWidth} strokeDasharray={dashArray} />
                                <line x1={pMid1.x} y1={pMid1.y} x2={pMid2.x} y2={pMid2.y} stroke={dw.color} strokeWidth={dw.lineWidth * 0.7} strokeDasharray="3 3" opacity="0.6" />
                                <circle cx={p1.x} cy={p1.y} r={3} fill={dw.color} />
                                <circle cx={p2.x} cy={p2.y} r={3} fill={dw.color} />
                                <circle cx={p3.x} cy={p3.y} r={3} fill={dw.color} />
                              </g>
                            );
                          }

                          if (dw.type === 'curve' && pts.length >= 3) {
                            const [p1, p2, p3] = pts;
                            return (
                              <g key={dw.id}>
                                <path
                                  d={`M ${p1.x} ${p1.y} Q ${p2.x} ${p2.y} ${p3.x} ${p3.y}`}
                                  fill="none"
                                  stroke={dw.color}
                                  strokeWidth={dw.lineWidth}
                                  strokeDasharray={dashArray}
                                />
                                <circle cx={p1.x} cy={p1.y} r={3} fill={dw.color} />
                                <circle cx={p2.x} cy={p2.y} r={3.5} fill={dw.color} stroke="white" strokeWidth="1" />
                                <circle cx={p3.x} cy={p3.y} r={3} fill={dw.color} />
                              </g>
                            );
                          }

                          return null;
                        })}

                        {/* LIVE DRAFT GHOST PREVIEW WHILE DRAWING */}
                        {drawingDraftPoints.length > 0 && hoverX !== null && hoverY !== null && (
                          <g opacity="0.8">
                            {drawingDraftPoints.map((pt, i) => {
                              const visIdx = pt.xIdx - startIndex;
                              const x = getX(visIdx);
                              const y = getY(pt.price);
                              return (
                                <g key={i}>
                                  <circle cx={x} cy={y} r={4} fill={drawingColor} stroke="white" strokeWidth="1" />
                                  {i === 0 && (
                                    <line x1={x} y1={y} x2={hoverX} y2={hoverY} stroke={drawingColor} strokeWidth={drawingLineWidth} strokeDasharray="4 3" />
                                  )}
                                  {i === 1 && activeDrawingTool === 'channel' && (
                                    <line
                                      x1={getX(drawingDraftPoints[0].xIdx - startIndex)}
                                      y1={getY(drawingDraftPoints[0].price)}
                                      x2={x}
                                      y2={y}
                                      stroke={drawingColor}
                                      strokeWidth={drawingLineWidth}
                                    />
                                  )}
                                  {i === 1 && activeDrawingTool === 'curve' && (
                                    <path
                                      d={`M ${getX(drawingDraftPoints[0].xIdx - startIndex)} ${getY(drawingDraftPoints[0].price)} Q ${x} ${y} ${hoverX} ${hoverY}`}
                                      fill="none"
                                      stroke={drawingColor}
                                      strokeWidth={drawingLineWidth}
                                      strokeDasharray="4 3"
                                    />
                                  )}
                                </g>
                              );
                            })}
                          </g>
                        )}

                        {/* TradingView Dash Line for Last Close Price */}
                        {activeTickerData.length > 0 && (
                          <g>
                            <line 
                              x1={padLeft} 
                              y1={lastCloseY} 
                              x2={chartWidth - padRight} 
                              y2={lastCloseY} 
                              stroke={activeTickerData[activeTickerData.length - 1].close >= activeTickerData[activeTickerData.length - 1].open ? '#26a69a' : '#ef5350'}
                              strokeWidth="0.8"
                              strokeDasharray="4 3"
                              opacity="0.8"
                            />
                            <g>
                              <rect
                                x={chartWidth - padRight + 2}
                                y={lastCloseY - 7}
                                width={58}
                                height={14}
                                rx={1.5}
                                fill={activeTickerData[activeTickerData.length - 1].close >= activeTickerData[activeTickerData.length - 1].open ? '#26a69a' : '#ef5350'}
                              />
                              <text
                                x={chartWidth - padRight + 6}
                                y={lastCloseY + 3.2}
                                textAnchor="start"
                                className="fill-white font-mono font-bold text-[8px]"
                              >
                                ${lastClosePrice.toLocaleString(undefined, { 
                                  minimumFractionDigits: fractionDigits,
                                  maximumFractionDigits: fractionDigits 
                                })}
                              </text>
                            </g>
                          </g>
                        )}

                        {/* Hover Crosshair Overlay */}
                        {hoveredCandleIdx !== null && hoverX !== null && hoverY !== null && (
                          <g>
                            <line
                              x1={getX(hoveredCandleIdx)}
                              y1={padTop}
                              x2={getX(hoveredCandleIdx)}
                              y2={chartHeight - padBottom}
                              stroke="#848e9c"
                              strokeWidth="0.8"
                              strokeDasharray="3 3"
                              opacity="0.6"
                            />
                            <line
                              x1={padLeft}
                              y1={hoverY}
                              x2={chartWidth - padRight}
                              y2={hoverY}
                              stroke="#848e9c"
                              strokeWidth="0.8"
                              strokeDasharray="3 3"
                              opacity="0.6"
                            />
                            <circle
                              cx={getX(hoveredCandleIdx)}
                              cy={getY(visibleCandles[hoveredCandleIdx].close)}
                              r="4"
                              fill="#2962ff"
                              stroke="white"
                              strokeWidth="1.2"
                            />
                            {hoverY >= padTop && hoverY <= padTop + innerHeight && (
                              <g>
                                <rect
                                  x={chartWidth - padRight + 2}
                                  y={hoverY - 7}
                                  width={58}
                                  height={14}
                                  rx={1.5}
                                  fill="#2962ff"
                                />
                                <text
                                  x={chartWidth - padRight + 6}
                                  y={hoverY + 3.2}
                                  textAnchor="start"
                                  className="fill-white font-mono font-bold text-[8px]"
                                >
                                  ${getPriceFromY(hoverY).toLocaleString(undefined, { 
                                    minimumFractionDigits: fractionDigits,
                                    maximumFractionDigits: fractionDigits 
                                  })}
                                </text>
                              </g>
                            )}
                          </g>
                        )}

                        {/* X and Y axes markings */}
                        <g className="text-[9px] font-mono text-[#848e9c] fill-current select-none">
                          <text x={chartWidth - padRight + 6} y={getY(maxPrice) + 8} textAnchor="start">${maxPrice.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</text>
                          <text x={chartWidth - padRight + 6} y={getY(minPrice) - 4} textAnchor="start">${minPrice.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}</text>
                          {priceGridLines.map((lineVal, idx) => (
                            <text key={idx} x={chartWidth - padRight + 6} y={getY(lineVal) + 3} textAnchor="start">
                              ${lineVal.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}
                            </text>
                          ))}

                          {visibleCandles.map((c, idx) => {
                            if (idx % 6 === 0) {
                              const x = getX(idx);
                              return (
                                <text key={idx} x={x} y={chartHeight - 12} textAnchor="middle">
                                  {c.timestamp}
                                </text>
                              );
                            }
                            return null;
                          })}
                        </g>

                        {/* Stage Outer Border */}
                        <rect 
                          x={padLeft} 
                          y={padTop} 
                          width={innerWidth} 
                          height={innerHeight} 
                          fill="none" 
                          stroke="#2a2e39" 
                          strokeOpacity="0.4"
                        />

                      </svg>
                    </div>

                  </div>
                  
                </div>

                {/* SECONDARY RSI CHART PANEL (IF CHECKED) */}
                {chartIndicators.includes('rsi') && (
                  <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-black p-4 space-y-2 animate-fade-in">
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                      <span>RELATIVE STRENGTH INDEX (RSI 14)</span>
                      {hoveredCandleIdx !== null && visibleRSI[hoveredCandleIdx] !== null && (
                        <span className="font-bold text-zinc-800 dark:text-emerald-500">
                          RSI: {visibleRSI[hoveredCandleIdx]?.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <svg viewBox={`0 0 ${chartWidth} 90`} className="w-full h-auto select-none">
                        {/* Background lines for 30, 50, 70 limits */}
                        <line x1={padLeft} y1={18} x2={chartWidth - padRight} y2={18} stroke="rgba(244, 63, 94, 0.2)" strokeWidth="1" strokeDasharray="3 2" />
                        <line x1={padLeft} y1={45} x2={chartWidth - padRight} y2={45} stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="4 4" />
                        <line x1={padLeft} y1={72} x2={chartWidth - padRight} y2={72} stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" strokeDasharray="3 2" />

                        {/* Labels on right */}
                        <g className="text-[8px] font-mono text-zinc-500 dark:text-zinc-400 fill-current">
                          <text x={chartWidth - padRight + 6} y={21} textAnchor="start">70 Overbought</text>
                          <text x={chartWidth - padRight + 6} y={48} textAnchor="start">50 Mid</text>
                          <text x={chartWidth - padRight + 6} y={75} textAnchor="start">30 Oversold</text>
                        </g>

                        {/* RSI line plotting */}
                        <path
                          d={visibleRSI
                            .map((val, idx) => {
                              if (val === null) return '';
                              // Map val (0 to 100) to Y coordinate (90 to 0)
                              const rsiY = 90 - (val / 100) * 90;
                              return `${idx === 14 ? 'M' : 'L'} ${getX(idx)} ${rsiY}`;
                            })
                            .filter(cmd => cmd !== '')
                            .join(' ')
                          }
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />

                        {/* Hover vertical line sync */}
                        {hoveredCandleIdx !== null && (
                          <line
                            x1={getX(hoveredCandleIdx)}
                            y1={0}
                            x2={getX(hoveredCandleIdx)}
                            y2={90}
                            stroke="#a1a1aa"
                            strokeWidth="1"
                            strokeDasharray="2 3"
                          />
                        )}
                      </svg>
                    </div>
                  </div>
                )}

                {/* Interaction Instruction Banner */}
                <div className="text-center text-[10px] text-zinc-500 font-mono flex items-center justify-center gap-1 bg-zinc-50/50 dark:bg-zinc-900/10 p-2.5 rounded border border-zinc-200 dark:border-white/5">
                  <span>Interactive overlay with dynamic zoom offsets. Calculate moving indices instantly.</span>
                </div>

              </div>

            </div>
          );
        })()}

        {/* PAGE 2: DATA PREPARING */}
        {activeSubPage === 'data-preparing' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Control Column */}
            <div className="space-y-6 lg:col-span-1">
              
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-4">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Anomaly & Interpolation</h3>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-mono">Telemetry stream presets:</label>
                  <select 
                    id="preset-dataset-select"
                    value={selectedPreset}
                    onChange={(e) => {
                      setSelectedPreset(e.target.value);
                      resetDataset();
                    }}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="BTC-Aggregated-Ticks">BTC-USD Agg Tick Stream</option>
                    <option value="ETH-Social-Sentiment">ETH-USD Sentiment Scores</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    id="clean-dataset-btn"
                    onClick={executeDataCleaning}
                    disabled={isCleaning || ticks.every(t => t.status !== 'CORRUPTED')}
                    className="w-full py-2.5 rounded-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {isCleaning ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        cleaning pipeline...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                        interpolate anomalies
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-1">
                  <button
                    id="reset-dataset-btn"
                    onClick={resetDataset}
                    className="w-full py-2 rounded-sm border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 font-mono text-xs text-zinc-500 transition-all cursor-pointer"
                  >
                    reset dirty state
                  </button>
                </div>
              </div>

              {/* Chronological Dataset Split Card */}
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Chronological Dataset Split</h3>
                </div>
                
                <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Partition the timeseries chronological stream into continuous segments to preserve temporal dependencies and prevent lookahead leakage.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    id="split-preset-80-20"
                    onClick={() => setTrainTestSplit(80)}
                    className={`py-2 px-3 rounded-sm text-xs font-mono border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      trainTestSplit === 80
                        ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                        : 'border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>80% - 20%</span>
                    <span className="text-[9px] opacity-75 font-normal">Train/Test</span>
                  </button>
                  <button
                    id="split-preset-70-30"
                    onClick={() => setTrainTestSplit(70)}
                    className={`py-2 px-3 rounded-sm text-xs font-mono border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      trainTestSplit === 70
                        ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                        : 'border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>70% - 30%</span>
                    <span className="text-[9px] opacity-75 font-normal">Train/Test</span>
                  </button>
                </div>

                {/* Slider for custom or micro-tuning */}
                <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-400">Custom Split:</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{trainTestSplit}% Train / {100 - trainTestSplit}% Test</span>
                  </div>
                  <input 
                    id="slider-split-preparing"
                    type="range" 
                    min="50" 
                    max="95" 
                    step="5"
                    value={trainTestSplit} 
                    onChange={(e) => setTrainTestSplit(+e.target.value)}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>

                {/* Visual partition indicator */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] text-zinc-400 font-mono">Temporal Allocation Map:</span>
                  <div className="h-4 w-full rounded overflow-hidden flex text-[9px] font-mono font-bold text-white shadow-inner animate-pulse">
                    <div 
                      className="bg-blue-500 flex items-center justify-center transition-all duration-300"
                      style={{ width: `${trainTestSplit}%` }}
                    >
                      {trainTestSplit >= 20 ? `TRAIN (${trainTestSplit}%)` : ''}
                    </div>
                    <div 
                      className="bg-purple-500 flex items-center justify-center transition-all duration-300"
                      style={{ width: `${100 - trainTestSplit}%` }}
                    >
                      {100 - trainTestSplit >= 20 ? `TEST (${100 - trainTestSplit}%)` : ''}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock Drag & Drop Box */}
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`rounded border-2 border-dashed p-8 text-center transition-all flex flex-col items-center justify-center gap-3 ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-500/5' 
                    : 'border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 bg-white dark:bg-[#0E0E11]'
                }`}
              >
                <div className="p-3 rounded-full bg-zinc-50 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10">
                  <Upload className="w-5 h-5 text-zinc-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono text-zinc-700 dark:text-slate-300 font-semibold">
                    Drag & Drop CSV / JSON ticks
                  </p>
                  <p className="text-[10px] font-mono text-zinc-400">
                    Max size: 50MB. Custom pipeline schema.
                  </p>
                </div>
                <label className="px-3 py-1.5 rounded-sm bg-zinc-100 dark:bg-white/5 text-[10px] font-mono text-zinc-600 dark:text-zinc-300 cursor-pointer hover:bg-zinc-200 dark:hover:bg-white/5 transition-all">
                  Browse File
                  <input 
                    type="file" 
                    accept=".csv,.json" 
                    onChange={handleFileSelect} 
                    className="hidden" 
                  />
                </label>
                {uploadStatus && (
                  <p className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                    {uploadStatus}
                  </p>
                )}
              </div>

            </div>

            {/* Interactive Data Table Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
                
                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      Telemetry Record Inspector
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-zinc-200 dark:bg-white/5 text-[9px] font-mono text-zinc-500">
                    ROWS: {ticks.length}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-zinc-100/50 dark:bg-white/5 text-zinc-500 border-b border-zinc-200 dark:border-white/10">
                      <tr>
                        <th className="p-3">Timestamp</th>
                        <th className="p-3">Pair</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Volume</th>
                        <th className="p-3 text-center">Split Set</th>
                        <th className="p-3 text-right">Anomaly Score</th>
                        <th className="p-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-white/5">
                      {ticks.map((t, idx) => {
                        const trainCutoff = Math.round(ticks.length * (trainTestSplit / 100));
                        const isTrain = idx < trainCutoff;
                        return (
                          <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors">
                            <td className="p-3 text-zinc-400">{t.timestamp}</td>
                            <td className="p-3 font-semibold">{t.ticker}</td>
                            <td className="p-3">
                              {t.price === 0 ? (
                                <span className="text-red-500 underline font-bold">NULL</span>
                              ) : (
                                `$${t.price.toLocaleString()}`
                              )}
                            </td>
                            <td className="p-3">
                              {t.volume <= 0 ? (
                                <span className="text-red-500 underline font-bold">{t.volume}</span>
                              ) : (
                                t.volume.toFixed(2)
                              )}
                            </td>
                            <td className="p-3 text-center">
                              <span className={`px-2 py-0.5 rounded-sm text-[9px] font-bold ${
                                isTrain 
                                  ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20' 
                                  : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20'
                              }`}>
                                {isTrain ? 'TRAIN' : 'TEST'}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <span className={t.anomalyScore > 0.8 ? 'text-red-500 font-bold' : 'text-zinc-500'}>
                                {(t.anomalyScore * 100).toFixed(0)}%
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                t.status === 'CLEAN' ? 'bg-emerald-500/10 text-emerald-500' :
                                t.status === 'CORRUPTED' ? 'bg-red-500/10 text-red-500 animate-pulse' :
                                t.status === 'INTERPOLATED' ? 'bg-cyan-500/10 text-cyan-500' :
                                'bg-amber-500/10 text-amber-500'
                              }`}>
                                {t.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Corrupted fields are highlighted in red. Click Interpolate to run filters.</span>
                  </div>
                  {cleanedCount > 0 && (
                    <span className="text-blue-500 font-semibold animate-bounce">
                      ✓ Interpolation sequence {cleanedCount} complete
                    </span>
                  )}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* PAGE 3: PREPROCESSING */}
        {activeSubPage === 'preprocessing' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Options Panel */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Features & Normalization</h3>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Normalization Method:</label>
                  <select 
                    id="scale-method-select"
                    value={scaleMethod}
                    onChange={(e) => setScaleMethod(e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="minmax">MinMax Scaler [0, 1]</option>
                    <option value="standard">Standard Scaler (μ=0, σ=1)</option>
                    <option value="robust">Robust Scaler (Median / IQR)</option>
                  </select>
                </div>

                <div className="space-y-3 pt-1 border-t border-zinc-200 dark:border-white/5">
                  <span className="text-xs text-zinc-400 font-mono">Chronological Split:</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      id="preprocessing-split-80-20"
                      onClick={() => setTrainTestSplit(80)}
                      className={`py-1.5 px-2 rounded-sm text-[11px] font-mono border transition-all cursor-pointer flex flex-col items-center justify-center ${
                        trainTestSplit === 80
                          ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                          : 'border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      80% - 20% Split
                    </button>
                    <button
                      type="button"
                      id="preprocessing-split-70-30"
                      onClick={() => setTrainTestSplit(70)}
                      className={`py-1.5 px-2 rounded-sm text-[11px] font-mono border transition-all cursor-pointer flex flex-col items-center justify-center ${
                        trainTestSplit === 70
                          ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                          : 'border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      70% - 30% Split
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-500">Custom Train Split:</span>
                      <span className="font-bold text-zinc-900 dark:text-white">{trainTestSplit}% train</span>
                    </div>
                    <input 
                      id="slider-split"
                      type="range" 
                      min="50" 
                      max="95" 
                      step="5"
                      value={trainTestSplit} 
                      onChange={(e) => setTrainTestSplit(+e.target.value)}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                      <span>50%</span>
                      <span>95% (Extreme training)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-xs text-zinc-400 font-mono">Technical Indicator Engineering:</span>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedIndicators.includes('sma')} 
                        onChange={() => handleIndicatorToggle('sma')}
                        className="accent-blue-500 rounded-sm"
                      />
                      SMA & EMA Trend Indicators
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedIndicators.includes('rsi')} 
                        onChange={() => handleIndicatorToggle('rsi')}
                        className="accent-blue-500 rounded-sm"
                      />
                      RSI (Relative Strength Index)
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedIndicators.includes('macd')} 
                        onChange={() => handleIndicatorToggle('macd')}
                        className="accent-blue-500 rounded-sm"
                      />
                      MACD Momentum Oscillators
                    </label>
                  </div>
                </div>

                <div className="space-y-2 pt-1 border-t border-zinc-200 dark:border-white/5 mt-3">
                  <span className="text-xs text-zinc-400 font-mono flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                    Advanced ML Features (LSTM/XGBoost):
                  </span>
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('log_returns')} 
                        onChange={() => handleFeatureToggle('log_returns')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Log Returns Transformation</div>
                        <div className="text-[10px] text-zinc-400">Eliminates standard scale trends; models relative change</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('lags')} 
                        onChange={() => handleFeatureToggle('lags')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Autoregressive Lags (t-1, t-2)</div>
                        <div className="text-[10px] text-zinc-400">Offsets historical values as tabular features</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('volatility')} 
                        onChange={() => handleFeatureToggle('volatility')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Rolling Volatility (10p)</div>
                        <div className="text-[10px] text-zinc-400">Measures statistical standard deviation regimes</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('target_returns')} 
                        onChange={() => handleFeatureToggle('target_returns')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Continuous Target Returns (t+24)</div>
                        <div className="text-[10px] text-zinc-400">Yields supervised labels matching 24h horizon</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('fourier')} 
                        onChange={() => handleFeatureToggle('fourier')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Fourier Lowpass Filter</div>
                        <div className="text-[10px] text-zinc-400">Isolates cyclical wavelength patterns and trends</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-700 dark:text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedFeatures.includes('frac_diff')} 
                        onChange={() => handleFeatureToggle('frac_diff')}
                        className="accent-blue-500 rounded-sm mt-0.5"
                      />
                      <div>
                        <div className="font-semibold">Fractional Differentiation (d=0.4)</div>
                        <div className="text-[10px] text-zinc-400">Removes non-stationary scale while preserving memory</div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="execute-preprocessing-btn"
                    onClick={executePreprocessing}
                    disabled={isPreprocessing}
                    className="w-full py-2.5 rounded-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPreprocessing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        compiling matrices...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                        generate preprocessed matrix
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Preprocessed Table Columns Stats */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Telemetry Console */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-[#0E0E11] p-4 font-mono text-xs text-zinc-300 space-y-2 h-44 overflow-y-auto shadow-inner">
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 border-b border-white/5 pb-2 uppercase tracking-wider font-bold">
                  <TerminalIcon className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                  <span>Interactive Telemetry Terminal</span>
                </div>
                {preprocessLogs.length === 0 ? (
                  <p className="text-zinc-500 italic text-[11px] pt-4 text-center">
                    preprocessor idle. select indicators and scale parameters, then run calculation.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-[11px]">
                    {preprocessLogs.map((log, idx) => (
                      <div key={idx} className="whitespace-pre-wrap">
                        <span className="text-blue-500 font-bold">&gt;&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Statistical Summary Grid */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      Feature Co-Variance & Statistics Summary
                    </span>
                  </div>
                  {preprocessComplete && (
                    <span className="px-2 py-0.5 rounded-sm bg-blue-500/10 text-blue-500 text-[10px] font-mono font-semibold">
                      COMPLETE
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-zinc-100/50 dark:bg-white/5 text-zinc-500 border-b border-zinc-200 dark:border-white/10">
                      <tr>
                        <th className="p-3">Engineered Feature Name</th>
                        <th className="p-3">Mean Value</th>
                        <th className="p-3">Std Dev (σ)</th>
                        <th className="p-3">Min Value</th>
                        <th className="p-3">Max Value</th>
                        <th className="p-3 text-right">Target Correlation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-white/5">
                      {(PREPROCESSED_BY_SCALE_METHOD[scaleMethod] || PREPROCESSED_BY_SCALE_METHOD['minmax']).map((feat, idx) => {
                        // Dynamically hide if checkbox unchecked
                        if (feat.name === 'sma_20' && !selectedIndicators.includes('sma')) return null;
                        if (feat.name === 'rsi_14' && !selectedIndicators.includes('rsi')) return null;
                        if (feat.name === 'macd_diff' && !selectedIndicators.includes('macd')) return null;
                        
                        if (feat.name === 'log_returns' && !selectedFeatures.includes('log_returns')) return null;
                        if ((feat.name === 'lag_1' || feat.name === 'lag_2') && !selectedFeatures.includes('lags')) return null;
                        if (feat.name === 'rolling_vol_10' && !selectedFeatures.includes('volatility')) return null;
                        if (feat.name === 'target_returns_24h' && !selectedFeatures.includes('target_returns')) return null;
                        if (feat.name === 'fourier_lowpass' && !selectedFeatures.includes('fourier')) return null;
                        if (feat.name === 'frac_diff' && !selectedFeatures.includes('frac_diff')) return null;

                        return (
                          <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors">
                            <td className="p-3 font-semibold text-zinc-800 dark:text-zinc-200">{feat.name}</td>
                            <td className="p-3 text-zinc-500">{feat.mean.toFixed(2)}</td>
                            <td className="p-3 text-zinc-500">{feat.stdDev.toFixed(2)}</td>
                            <td className="p-3 text-red-400">{feat.min.toFixed(2)}</td>
                            <td className="p-3 text-emerald-400">{feat.max.toFixed(2)}</td>
                            <td className="p-3 text-right text-blue-500 font-bold">
                              {(feat.correlation * 100).toFixed(1)}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* PAGE 4: FORECASTING */}
        {activeSubPage === 'forecasting' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Hyperparameters Sliders Column */}
            <div className="space-y-6 lg:col-span-1">
              
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-5">
                <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/5 pb-3">
                  <Sliders className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Model & Hyperparameters</h3>
                </div>

                {/* Model Selector Selector */}
                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-mono flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-blue-500" />
                    Model Architecture:
                  </label>
                  <div className="grid grid-cols-2 gap-1 bg-zinc-200/50 dark:bg-black p-0.5 rounded border border-zinc-200 dark:border-white/5">
                    <button
                      id="model-lstm-tab"
                      onClick={() => setSelectedModel('lstm')}
                      className={`py-1.5 rounded-sm text-xs font-mono transition-all cursor-pointer font-bold ${
                        selectedModel === 'lstm'
                          ? 'bg-zinc-950 text-white dark:bg-white dark:text-black shadow-sm'
                          : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-350'
                      }`}
                    >
                      LSTM Neural Net
                    </button>
                    <button
                      id="model-xgboost-tab"
                      onClick={() => setSelectedModel('xgboost')}
                      className={`py-1.5 rounded-sm text-xs font-mono transition-all cursor-pointer font-bold ${
                        selectedModel === 'xgboost'
                          ? 'bg-zinc-950 text-white dark:bg-white dark:text-black shadow-sm'
                          : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-355'
                      }`}
                    >
                      XGBoost Ensemble
                    </button>
                  </div>
                </div>

                {selectedModel === 'lstm' ? (
                  <div className="space-y-5">
                    {/* Slider 1: Epochs */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Train Epochs:</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{epochs}</span>
                      </div>
                      <input 
                        id="slider-epochs"
                        type="range" 
                        min="10" 
                        max="150" 
                        step="10"
                        value={epochs} 
                        onChange={(e) => setEpochs(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>10</span>
                        <span>150 (Ideal convergence)</span>
                      </div>
                    </div>

                    {/* Slider 2: Learning Rate */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Learning Rate (α):</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{learningRate}</span>
                      </div>
                      <input 
                        id="slider-lr"
                        type="range" 
                        min="0.0001" 
                        max="0.01" 
                        step="0.0001"
                        value={learningRate} 
                        onChange={(e) => setLearningRate(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>0.0001</span>
                        <span>0.01 (High variance)</span>
                      </div>
                    </div>

                    {/* Slider 3: Batch Size */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Batch Size:</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{batchSize}</span>
                      </div>
                      <input 
                        id="slider-batchsize"
                        type="range" 
                        min="8" 
                        max="128" 
                        step="8"
                        value={batchSize} 
                        onChange={(e) => setBatchSize(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>8 (Noisy)</span>
                        <span>128 (Smooth)</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* XGBoost Slider 1: Max Depth */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Max Tree Depth:</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{xgMaxDepth}</span>
                      </div>
                      <input 
                        id="slider-xg-depth"
                        type="range" 
                        min="3" 
                        max="10" 
                        step="1"
                        value={xgMaxDepth} 
                        onChange={(e) => setXgMaxDepth(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>3 (Low complexity)</span>
                        <span>10 (Overfitting risk)</span>
                      </div>
                    </div>

                    {/* XGBoost Slider 2: Estimators */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Boosting Rounds (Trees):</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{xgEstimators}</span>
                      </div>
                      <input 
                        id="slider-xg-estimators"
                        type="range" 
                        min="50" 
                        max="500" 
                        step="10"
                        value={xgEstimators} 
                        onChange={(e) => setXgEstimators(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>50</span>
                        <span>500 (Deep ensemble)</span>
                      </div>
                    </div>

                    {/* XGBoost Slider 3: Learning Rate (eta) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Learning Rate (η / eta):</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{xgLearningRate}</span>
                      </div>
                      <input 
                        id="slider-xg-lr"
                        type="range" 
                        min="0.01" 
                        max="0.30" 
                        step="0.01"
                        value={xgLearningRate} 
                        onChange={(e) => setXgLearningRate(+e.target.value)}
                        className="w-full accent-zinc-900 dark:accent-white cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                        <span>0.01 (Slow)</span>
                        <span>0.30 (Aggressive)</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tweak Forecast Horizon */}
                <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/5">
                  <label className="text-xs text-zinc-400 font-mono">Forecast Horizon (t+H):</label>
                  <div className="grid grid-cols-3 gap-1">
                    {['12h', '24h', '72h'].map((h) => (
                      <button
                        key={h}
                        id={`horizon-btn-${h}`}
                        onClick={() => setForecastHorizon(h)}
                        className={`py-1.5 rounded-sm text-xs font-mono transition-colors cursor-pointer border ${
                          forecastHorizon === h
                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-black border-zinc-900 dark:border-white font-bold'
                            : 'border-zinc-200 dark:border-white/10 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Loss Metrics Panel */}
              <div className="rounded border border-zinc-200 dark:border-white/5 p-5 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-3">
                <div className="text-xs font-mono font-bold text-zinc-400">OUT-OF-SAMPLE ACCURACY:</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-[#0E0E11] border border-zinc-200/50 dark:border-white/10 rounded p-3 text-center">
                    <div className="text-xs text-zinc-500 font-mono">RMSE loss</div>
                    <div className="text-lg font-mono font-bold text-blue-500">{rmse}</div>
                  </div>
                  <div className="bg-white dark:bg-[#0E0E11] border border-zinc-200/50 dark:border-white/10 rounded p-3 text-center">
                    <div className="text-xs text-zinc-500 font-mono">MAPE err</div>
                    <div className="text-lg font-mono font-bold text-blue-500">{mape}%</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Custom Interactive SVG Forecast Line Chart Column */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LineChart className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      {selectedModel === 'lstm' ? 'LSTM Sequencer Graph' : 'XGBoost Tree Ensemble Graph'} (Actual vs. Predictive Output)
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-mono">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-0.5 bg-zinc-400"></span>
                      Actual Historic Price
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-0.5 bg-blue-500 border-dashed border"></span>
                      {selectedModel === 'lstm' ? 'LSTM' : 'XGBoost'} Predicted Price
                    </span>
                  </div>
                </div>

                {/* SVG Visual Canvas */}
                <div className="w-full h-64 bg-zinc-50 dark:bg-black rounded border border-zinc-100 dark:border-white/5 p-4 relative">
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-x-0 top-1/4 border-b border-zinc-200/30 dark:border-white/5" />
                  <div className="absolute inset-x-0 top-2/4 border-b border-zinc-200/30 dark:border-white/5" />
                  <div className="absolute inset-x-0 top-3/4 border-b border-zinc-200/30 dark:border-white/5" />
                  
                  {/* Left Label Y Axes */}
                  <div className="absolute left-2.5 inset-y-4 flex flex-col justify-between text-[8px] font-mono text-zinc-400 select-none">
                    <span>$89.0k</span>
                    <span>$87.9k</span>
                    <span>$86.8k</span>
                  </div>

                  {/* SVG Line plot */}
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 440 220" preserveAspectRatio="none">
                    {/* Actual price line (smooth curve) */}
                    <path
                      d={chartPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${mapY(p.actual)}`).join(' ')}
                      fill="none"
                      stroke="#888888"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Predicted price line (dashed cyan) */}
                    <path
                      d={chartPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${mapY(p.predicted)}`).join(' ')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                      strokeLinecap="round"
                    />

                    {/* Hover highlights on the last predictive node */}
                    {chartPoints.map((p, idx) => {
                      if (idx === chartPoints.length - 1) {
                        return (
                          <g key={idx}>
                            <circle cx={p.x} cy={mapY(p.predicted)} r="5" fill="#3b82f6" className="animate-ping" />
                            <circle cx={p.x} cy={mapY(p.predicted)} r="4" fill="#3b82f6" />
                            <circle cx={p.x} cy={mapY(p.actual)} r="4" fill="#888888" />
                          </g>
                        );
                      }
                      return null;
                    })}
                  </svg>

                  {/* Dynamic absolute price bubble over last nodes */}
                  <div className="absolute right-4 bottom-4 bg-zinc-900/90 dark:bg-[#0E0E11]/90 text-white p-2.5 rounded border border-zinc-850 dark:border-white/10 text-[10px] font-mono space-y-1">
                    <div className="font-bold text-zinc-400">FORECAST {forecastHorizon}:</div>
                    <div>Actual: ${chartPoints[chartPoints.length - 1]?.actual.toLocaleString()}</div>
                    <div className="text-blue-500 font-bold">
                      Pred: ${chartPoints[chartPoints.length - 1]?.predicted.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                  </div>
                </div>

                <div className="text-center text-[10px] text-zinc-500 font-mono flex items-center justify-center gap-1">
                  <span>Sequence horizon mapped. Accuracy converges when epochs align with optimized rates.</span>
                </div>
              </div>

              {/* Developer Integrations (API Code Block) */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
                
                {/* Code Header Bar */}
                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-zinc-400" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      REST Endpoint Integrations
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-zinc-200/50 dark:bg-[#0E0E11] p-0.5 rounded-sm text-[10px] font-mono border border-zinc-200 dark:border-white/5">
                    <button
                      id="code-python-tab"
                      onClick={() => setActiveCodeTab('python')}
                      className={`px-2 py-0.5 rounded-sm transition-all cursor-pointer ${
                        activeCodeTab === 'python' ? 'bg-white dark:bg-white/5 text-zinc-900 dark:text-white font-semibold border border-zinc-200 dark:border-white/5' : 'text-zinc-400'
                      }`}
                    >
                      Python
                    </button>
                    <button
                      id="code-js-tab"
                      onClick={() => setActiveCodeTab('javascript')}
                      className={`px-2 py-0.5 rounded-sm transition-all cursor-pointer ${
                        activeCodeTab === 'javascript' ? 'bg-white dark:bg-white/5 text-zinc-900 dark:text-white font-semibold border border-zinc-200 dark:border-white/5' : 'text-zinc-400'
                      }`}
                    >
                      Node.js
                    </button>
                  </div>
                </div>

                {/* Code Window */}
                <div className="bg-zinc-950 dark:bg-black p-5 relative">
                  <button
                    id="copy-code-btn"
                    onClick={copyCodeToClipboard}
                    className="absolute right-4 top-4 p-1.5 rounded-sm border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy to clipboard"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-blue-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  <pre className="text-xs font-mono text-zinc-300 overflow-x-auto select-all leading-relaxed whitespace-pre font-medium">
                    {activeCodeTab === 'python' ? pythonCode : jsCode}
                  </pre>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* PAGE 5: EVALUATION */}
        {activeSubPage === 'evaluation' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Options Column */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded border border-zinc-200 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-5">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-blue-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider">Backtest Audit Config</h3>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Simulated Strategy Pattern:</label>
                  <select 
                    id="eval-strategy-select"
                    value={evalStrategy}
                    onChange={(e) => setEvalStrategy(e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="momentum">Long/Short Directional Momentum</option>
                    <option value="mean-reversion">Mean-Reversion Grid Trading</option>
                    <option value="breakout">Volatility Breakout Thresholds</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Risk Multiplier (Leverage):</label>
                  <select 
                    id="eval-leverage-select"
                    value={evalMultiplier}
                    onChange={(e) => setEvalMultiplier(+e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="1">1x (Spot Direct Portfolio)</option>
                    <option value="3">3x (Margin Leveraged Buffer)</option>
                    <option value="5">5x (Perpetuals High Leverage)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-mono">Commission Slip Fee (bps):</label>
                  <select 
                    id="eval-fee-select"
                    value={evalFeeBps}
                    onChange={(e) => setEvalFeeBps(+e.target.value)}
                    className="w-full text-xs font-mono bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm p-2.5 text-zinc-800 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="2.5">2.5 bps (Institutional tier)</option>
                    <option value="5">5.0 bps (Standard API key)</option>
                    <option value="10">10.0 bps (Taker fee retail)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    id="execute-eval-btn"
                    onClick={executeEvaluation}
                    disabled={isEvaluating}
                    className="w-full py-2.5 rounded-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isEvaluating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        auditing strategy...
                      </>
                    ) : (
                      <>
                        <TrendingUp className="w-3.5 h-3.5" />
                        run backtest evaluation
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Sharpe Summary panel */}
              <div className="rounded border border-zinc-200 dark:border-white/5 p-5 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-4">
                <div className="text-xs font-mono font-bold text-zinc-400">OUT-OF-SAMPLE PERFORMANCE SUMMARY:</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-[#0E0E11] border border-zinc-200/50 dark:border-white/10 rounded p-3 text-center">
                    <div className="text-[10px] text-zinc-500 font-mono">Compounded ROI</div>
                    <div className="text-lg font-mono font-bold text-emerald-500">+{perf.roi}%</div>
                  </div>
                  <div className="bg-white dark:bg-[#0E0E11] border border-zinc-200/50 dark:border-white/10 rounded p-3 text-center">
                    <div className="text-[10px] text-zinc-500 font-mono">Sharpe Ratio</div>
                    <div className="text-lg font-mono font-bold text-blue-500">{perf.sharpe}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Results ledger & stats */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Telemetry output logs */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-[#0E0E11] p-4 font-mono text-xs text-zinc-300 space-y-2 h-44 overflow-y-auto shadow-inner">
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 border-b border-white/5 pb-2 uppercase tracking-wider font-bold">
                  <TerminalIcon className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                  <span>Hypothetical Ledger Output</span>
                </div>
                {evalLogs.length === 0 ? (
                  <p className="text-zinc-500 italic text-[11px] pt-4 text-center">
                    ledger dormant. select a strategy and click backtest above.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-[11px]">
                    {evalLogs.map((log, idx) => (
                      <div key={idx} className="whitespace-pre-wrap">
                        <span className="text-blue-500 font-bold">&gt;&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Simulated Trades Ledger table */}
              <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] overflow-hidden shadow-sm">
                <div className="bg-zinc-50 dark:bg-white/5 px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                      Walk-Forward Executed Signal Ledger
                    </span>
                  </div>
                  {evaluationComplete && (
                    <span className="px-2 py-0.5 rounded-sm bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-semibold animate-pulse">
                      ✓ BACKTEST COMPLETED
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-zinc-100/50 dark:bg-white/5 text-zinc-500 border-b border-zinc-200 dark:border-white/10">
                      <tr>
                        <th className="p-3">Time Offset</th>
                        <th className="p-3">Pair</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Executed Price</th>
                        <th className="p-3">Realized PnL</th>
                        <th className="p-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-white/5">
                      {(BACKTEST_TRADES_BY_STRATEGY[evalStrategy] || BACKTEST_TRADES_BY_STRATEGY['momentum']).map((trade, idx) => {
                        const scaledPnl = trade.pnl * evalMultiplier;
                        const isProfit = scaledPnl > 0;
                        return (
                          <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors">
                            <td className="p-3 text-zinc-400">t - {trade.timestamp}</td>
                            <td className="p-3 font-semibold">{trade.ticker}</td>
                            <td className="p-3">
                              <span className={`px-1.5 py-0.5 rounded-[2px] text-[10px] font-bold ${
                                trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                              }`}>
                                {trade.type}
                              </span>
                            </td>
                            <td className="p-3">${trade.price.toLocaleString()}</td>
                            <td className={`p-3 font-semibold ${isProfit ? 'text-emerald-500' : 'text-red-500'}`}>
                              {isProfit ? '+' : ''}{scaledPnl.toFixed(2)}%
                            </td>
                            <td className="p-3 text-right text-zinc-500">
                              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/5 text-[9px] font-bold">
                                {trade.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== MODAL 1: DATABASE LIBRARY MANAGER ==================== */}
        {isDbManagerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden font-mono text-xs">
              
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between bg-zinc-50 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-blue-500" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-zinc-900 dark:text-white">Database Layer & Data Libraries</h2>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                        <HardDrive className="w-3 h-3" />
                        <span>Local Storage Sync Active</span>
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans">
                      Categorized dataset storage (`raw_data`, `uploaded_data`, `processed_data`, `outputs`) saved across browser restarts with full persistent storage.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (window.confirm('Reset Data Library to initial sample datasets? Any custom downloaded data will be cleared.')) {
                        setDatasets(INITIAL_DATASETS);
                        setActiveSubpageDatasetId('ds-raw-1');
                        try {
                          localStorage.setItem(STORAGE_KEY_DATASETS, JSON.stringify(INITIAL_DATASETS));
                          localStorage.setItem(STORAGE_KEY_ACTIVE_DS, 'ds-raw-1');
                        } catch (e) {}
                        setAutoSaveNotification('Data Library reset to default sample datasets!');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-200/80 dark:bg-white/10 hover:bg-amber-500/20 hover:text-amber-500 text-zinc-700 dark:text-zinc-300 font-bold transition-all cursor-pointer"
                    title="Reset library to default sample datasets"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>

                  <button
                    onClick={() => {
                      const targetDs = datasets.find(d => d.id === activeSubpageDatasetId) || datasets[0];
                      if (targetDs) exportDatasetToFile(targetDs);
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all cursor-pointer shadow-sm"
                    title="Save active dataset as .csv file to disk"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Dataset (.csv)</span>
                  </button>

                  <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload File (.csv / .parquet)</span>
                    <input
                      type="file"
                      accept=".csv,.parquet,.txt"
                      onChange={(e) => handleUploadNewDataset(e, 'uploaded_data')}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={() => setIsDbManagerOpen(false)}
                    className="p-1.5 rounded hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Filter Bar */}
              <div className="p-4 border-b border-zinc-200 dark:border-white/10 bg-zinc-100/50 dark:bg-black/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Library Tabs */}
                <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedLibraryTab('all')}
                    className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
                      selectedLibraryTab === 'all'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    All ({datasets.length})
                  </button>
                  <button
                    onClick={() => setSelectedLibraryTab('raw_data')}
                    className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
                      selectedLibraryTab === 'raw_data'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    raw_data ({datasets.filter(d => d.library === 'raw_data').length})
                  </button>
                  <button
                    onClick={() => setSelectedLibraryTab('uploaded_data')}
                    className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
                      selectedLibraryTab === 'uploaded_data'
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    uploaded_data ({datasets.filter(d => d.library === 'uploaded_data').length})
                  </button>
                  <button
                    onClick={() => setSelectedLibraryTab('processed_data')}
                    className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
                      selectedLibraryTab === 'processed_data'
                        ? 'bg-purple-600 text-white shadow-sm'
                        : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    processed_data ({datasets.filter(d => d.library === 'processed_data').length})
                  </button>
                  <button
                    onClick={() => setSelectedLibraryTab('outputs')}
                    className={`px-3 py-1.5 rounded font-bold transition-all cursor-pointer ${
                      selectedLibraryTab === 'outputs'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    outputs ({datasets.filter(d => d.library === 'outputs').length})
                  </button>
                </div>

                {/* Search & Accessibility Checkbox */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <label className="flex items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={showOnlyAccessible}
                      onChange={(e) => setShowOnlyAccessible(e.target.checked)}
                      className="accent-blue-600 rounded"
                    />
                    <span>Only Accessible for "{activeSubPage}"</span>
                  </label>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search dataset..."
                      value={databaseSearchQuery}
                      onChange={(e) => setDatabaseSearchQuery(e.target.value)}
                      className="pl-8 pr-3 py-1.5 rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-xs w-48 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dataset Cards / List */}
              <div className="p-6 overflow-y-auto flex-1 space-y-3">
                {filteredDatasets.length === 0 ? (
                  <div className="py-12 text-center text-zinc-500 dark:text-zinc-400 italic">
                    No datasets match your filters. Download data from Data Fetch or upload a new file.
                  </div>
                ) : (
                  filteredDatasets.map(ds => {
                    const isAccessible = currentAccessRule.readLibraries.includes(ds.library);
                    return (
                      <div
                        key={ds.id}
                        className={`p-4 rounded-lg border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                          activeSubpageDatasetId === ds.id
                            ? 'bg-blue-500/5 border-blue-500/40 shadow-sm'
                            : 'bg-zinc-50/50 dark:bg-white/5 border-zinc-200/80 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/20'
                        }`}
                      >
                        {/* Dataset Info */}
                        <div className="space-y-1.5 max-w-xl">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${
                              ds.format === 'csv'
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                                : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20'
                            }`}>
                              .{ds.format.toUpperCase()}
                            </span>

                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              ds.library === 'raw_data' ? 'bg-blue-500/10 text-blue-500' :
                              ds.library === 'uploaded_data' ? 'bg-amber-500/10 text-amber-500' :
                              ds.library === 'processed_data' ? 'bg-purple-500/10 text-purple-500' :
                              'bg-emerald-500/10 text-emerald-500'
                            }`}>
                              {ds.library}
                            </span>

                            {isAccessible ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-500">
                                ✓ Accessible in {activeSubPage}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-200 dark:bg-white/5 text-zinc-500">
                                Locked in {activeSubPage}
                              </span>
                            )}

                            <span className="text-[10px] text-zinc-400">
                              Updated: {ds.updatedAt}
                            </span>
                          </div>

                          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                            <FileSpreadsheet className="w-4 h-4 text-blue-500 shrink-0" />
                            <span>{ds.name}</span>
                          </h3>

                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans line-clamp-1">
                            {ds.description}
                          </p>

                          <div className="flex items-center gap-4 text-[11px] text-zinc-500 dark:text-zinc-400 pt-0.5">
                            <span>Rows: <strong className="text-zinc-800 dark:text-zinc-200">{ds.rowCount.toLocaleString()}</strong></span>
                            <span>Columns: <strong className="text-zinc-800 dark:text-zinc-200">{ds.columnCount}</strong></span>
                            <span>Size: <strong className="text-zinc-800 dark:text-zinc-200">{ds.size}</strong></span>
                            <span className="truncate max-w-xs">Schema: [{ds.columns.slice(0, 4).join(', ')}{ds.columns.length > 4 ? '...' : ''}]</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1.5 flex-wrap md:justify-end shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-zinc-200 dark:border-white/5">
                          {/* Use as Active Button */}
                          {isAccessible && (
                            <button
                              onClick={() => {
                                setActiveSubpageDatasetId(ds.id);
                                setIsDbManagerOpen(false);
                                setAutoSaveNotification(`Selected "${ds.name}" for ${activeSubPage}`);
                              }}
                              className={`px-2.5 py-1.5 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
                                activeSubpageDatasetId === ds.id
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-zinc-200 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-blue-600 hover:text-white'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{activeSubpageDatasetId === ds.id ? 'Active Input' : 'Select'}</span>
                            </button>
                          )}

                          {/* Edit Rows */}
                          <button
                            onClick={() => openTableEditor(ds)}
                            className="px-2.5 py-1.5 rounded bg-zinc-200/80 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 text-zinc-800 dark:text-zinc-200 font-semibold transition-all cursor-pointer flex items-center gap-1"
                            title="Edit rows and columns"
                          >
                            <Table className="w-3.5 h-3.5 text-blue-500" />
                            <span>Edit Rows</span>
                          </button>

                          {/* Rename / Edit Info */}
                          <button
                            onClick={() => openMetadataEditor(ds)}
                            className="px-2.5 py-1.5 rounded bg-zinc-200/80 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 text-zinc-800 dark:text-zinc-200 font-semibold transition-all cursor-pointer flex items-center gap-1"
                            title="Edit dataset name and library category"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                            <span>Rename</span>
                          </button>

                          {/* Convert Format */}
                          <button
                            onClick={() => convertDatasetFormat(ds.id, ds.format === 'csv' ? 'parquet' : 'csv')}
                            className="px-2.5 py-1.5 rounded bg-zinc-200/80 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 text-zinc-800 dark:text-zinc-200 font-semibold transition-all cursor-pointer flex items-center gap-1"
                            title={`Convert to .${ds.format === 'csv' ? 'parquet' : 'csv'}`}
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-purple-500" />
                            <span>→ .{ds.format === 'csv' ? 'parquet' : 'csv'}</span>
                          </button>

                          {/* Save CSV File */}
                          <button
                            onClick={() => exportDatasetToFile(ds)}
                            className="px-2.5 py-1.5 rounded bg-emerald-500/10 hover:bg-emerald-600 text-emerald-600 dark:text-emerald-400 hover:text-white border border-emerald-500/30 font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                            title="Save dataset as .csv file"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Save (.csv)</span>
                          </button>

                          {/* Remove Dataset */}
                          {deletingDatasetId === ds.id ? (
                            <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 px-2 py-1 rounded text-xs font-mono">
                              <span className="text-red-500 font-bold text-[11px]">Delete?</span>
                              <button
                                onClick={() => deleteDataset(ds.id)}
                                className="px-2 py-0.5 rounded bg-red-600 hover:bg-red-500 text-white font-bold cursor-pointer text-[10px]"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setDeletingDatasetId(null)}
                                className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 text-zinc-700 dark:text-zinc-200 font-bold cursor-pointer text-[10px]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeletingDatasetId(ds.id)}
                              className="p-1.5 rounded bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all cursor-pointer"
                              title="Remove dataset"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 flex items-center justify-between text-zinc-500 text-[11px]">
                <span>Format Compatibility: Parquet (snappy compressed column storage) & CSV (standard comma delimited text).</span>
                <button
                  onClick={() => setIsDbManagerOpen(false)}
                  className="px-4 py-1.5 rounded bg-zinc-800 text-white dark:bg-white dark:text-black font-bold cursor-pointer hover:opacity-90"
                >
                  Close Manager
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ==================== MODAL 2: METADATA / RENAME EDITOR ==================== */}
        {renamingDataset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-xl shadow-2xl w-full max-w-lg p-6 font-mono text-xs space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-3">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-amber-500" />
                  <span>Edit Dataset Metadata & Location</span>
                </h3>
                <button onClick={() => setRenamingDataset(null)} className="text-zinc-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-zinc-400 font-bold">Dataset Name (File Name):</label>
                  <input
                    type="text"
                    value={editingMetadataName}
                    onChange={(e) => setEditingMetadataName(e.target.value)}
                    className="w-full p-2.5 rounded bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-slate-200 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-zinc-400 font-bold">Library List:</label>
                    <select
                      value={editingMetadataCategory}
                      onChange={(e) => setEditingMetadataCategory(e.target.value as DataLibraryCategory)}
                      className="w-full p-2.5 rounded bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-slate-200 font-mono text-xs"
                    >
                      <option value="raw_data">raw_data</option>
                      <option value="uploaded_data">uploaded_data</option>
                      <option value="processed_data">processed_data</option>
                      <option value="outputs">outputs</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-zinc-400 font-bold">File Format:</label>
                    <select
                      value={editingMetadataFormat}
                      onChange={(e) => setEditingMetadataFormat(e.target.value as DataFileFormat)}
                      className="w-full p-2.5 rounded bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-slate-200 font-mono text-xs"
                    >
                      <option value="parquet">parquet (.parquet)</option>
                      <option value="csv">csv (.csv)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400 font-bold">Description / Operations Notes:</label>
                  <textarea
                    rows={3}
                    value={editingMetadataDesc}
                    onChange={(e) => setEditingMetadataDesc(e.target.value)}
                    className="w-full p-2.5 rounded bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-slate-200 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-white/10">
                <button
                  onClick={() => setRenamingDataset(null)}
                  className="px-4 py-2 rounded bg-zinc-200 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={saveMetadataChanges}
                  className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-sm flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Metadata</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== MODAL 3: TABLE ROW DATA EDITOR ==================== */}
        {editingDataset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden font-mono text-xs">
              
              {/* Header */}
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between bg-zinc-50 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <Table className="w-5 h-5 text-blue-500" />
                  <div>
                    <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                      Dataset Row Editor: {editingDataset.name}
                    </h2>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans">
                      Directly view, modify, add, or remove data rows inside this dataset.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={saveTableEdits}
                    className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Table Changes</span>
                  </button>
                  <button
                    onClick={() => setEditingDataset(null)}
                    className="p-1.5 rounded hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Table Body */}
              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                <div className="overflow-x-auto border border-zinc-200 dark:border-white/10 rounded-lg">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-zinc-100 dark:bg-white/5 border-b border-zinc-200 dark:border-white/10 text-zinc-500">
                      <tr>
                        <th className="p-2.5 w-12 text-center">#</th>
                        {tableColumns.map((col, idx) => (
                          <th key={col || idx} className="p-2.5 uppercase font-bold text-zinc-700 dark:text-zinc-300 group">
                            <div className="flex items-center justify-between gap-1">
                              <span>{col}</span>
                              {tableColumns.length > 1 && (
                                <button
                                  onClick={() => removeTableColumn(col)}
                                  className="text-zinc-400 hover:text-red-500 opacity-60 group-hover:opacity-100 transition-opacity p-0.5 cursor-pointer"
                                  title={`Remove column "${col}"`}
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </th>
                        ))}
                        <th className="p-2.5 text-right w-16">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-white/5">
                      {tableRows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-zinc-50 dark:hover:bg-white/5">
                          <td className="p-2.5 text-center text-zinc-400 font-bold">{rIdx + 1}</td>
                          {tableColumns.map((col, cIdx) => (
                            <td key={cIdx} className="p-1.5">
                              <input
                                type="text"
                                value={row[col] !== undefined ? String(row[col]) : ''}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  const updated = [...tableRows];
                                  updated[rIdx][col] = !isNaN(Number(val)) && val.trim() !== '' ? Number(val) : val;
                                  setTableRows(updated);
                                }}
                                className="w-full p-1.5 rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </td>
                          ))}
                          <td className="p-2.5 text-right">
                            <button
                              onClick={() => removeTableRow(rIdx)}
                              className="p-1 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                              title="Delete Row"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Add New Row Box */}
                <div className="p-4 rounded-lg border border-blue-500/20 bg-blue-50/20 dark:bg-blue-950/20 space-y-2">
                  <h4 className="font-bold text-blue-500 flex items-center gap-1.5">
                    <Plus className="w-4 h-4" />
                    <span>Add New Row Draft</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                    {tableColumns.map((col, idx) => (
                      <div key={idx} className="space-y-1">
                        <label className="text-[10px] text-zinc-400 uppercase font-bold">{col}:</label>
                        <input
                          type="text"
                          placeholder={col}
                          value={newRowDraft[col] || ''}
                          onChange={(e) => setNewRowDraft({ ...newRowDraft, [col]: e.target.value })}
                          className="w-full p-1.5 rounded bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-xs font-mono"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={addTableRow}
                      className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Append Row</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-3 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 flex items-center justify-between">
                <span className="text-zinc-500 text-[11px]">Total Rows: {tableRows.length} | Columns: {tableColumns.length}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingDataset(null)}
                    className="px-4 py-1.5 rounded bg-zinc-200 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveTableEdits}
                    className="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
