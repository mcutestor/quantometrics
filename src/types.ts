export type PageType = 
  | 'home' 
  | 'services'
  | 'data-analysis' 
  | 'data-fetch' 
  | 'data-view' 
  | 'data-preparing' 
  | 'preprocessing' 
  | 'forecasting' 
  | 'evaluation' 
  | 'data-library'
  | 'docs' 
  | 'blog' 
  | 'contact' 
  | 'terms' 
  | 'copyright';

export type DataAnalysisSubPage = 'overview' | 'data-fetch' | 'data-view' | 'data-preparing' | 'preprocessing' | 'forecasting' | 'evaluation' | 'data-library';
export type BlogSubPage = 'all' | 'science' | 'tech' | 'finance';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'science' | 'tech' | 'finance';
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface DocItem {
  id: string;
  title: string;
  category: string;
  content: string;
  codeSnippet?: string;
  language?: string;
}

export interface MetricDataPoint {
  timestamp: string;
  price: number;
  volume: number;
  signal: 'BUY' | 'SELL' | 'HOLD';
  ma20: number;
  ma50: number;
}

export type DataLibraryCategory = 'raw_data' | 'uploaded_data' | 'processed_data' | 'outputs';
export type DataFileFormat = 'csv' | 'parquet';

export type DrawingToolType = 'cursor' | 'trendline' | 'horizontal' | 'vertical' | 'channel' | 'curve' | 'eraser';

export interface ChartPoint {
  xIdx: number;
  price: number;
}

export interface ChartDrawing {
  id: string;
  type: 'trendline' | 'horizontal' | 'vertical' | 'channel' | 'curve';
  points: ChartPoint[];
  color: string;
  lineWidth: number;
  lineStyle: 'solid' | 'dashed' | 'dotted';
}

export interface DatasetItem {
  id: string;
  name: string;
  library: DataLibraryCategory;
  format: DataFileFormat;
  size: string;
  rowCount: number;
  columnCount: number;
  createdAt: string;
  updatedAt: string;
  description: string;
  columns: string[];
  rows: Record<string, any>[];
}
