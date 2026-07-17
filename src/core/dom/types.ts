export type UUID = string;

export interface TerminalCapabilities {
  unicode: boolean;
  trueColor: boolean;
  mouse: boolean;
}

export interface TargetProfile {
  id: string;
  name: string; // e.g., 'Modern Terminal', 'DOS Console', 'Web Terminal'
  capabilities: TerminalCapabilities;
}


/**
 * Types of TUI Containers and Widgets
 */
export type NodeType = string;

/**
 * Component States
 */
export type NodeState = 
  | 'Normal'
  | 'Focused'
  | 'Disabled'
  | 'Hovered'
  | 'Active';

/**
 * Layout constraints and coordinates
 */
export interface NodeLayout {
  x: number; // in logical columns
  y: number; // in logical rows
  width: number;
  height: number;
  layoutManager?: 'Absolute' | 'Horizontal' | 'Vertical' | 'Grid' | 'Flex' | 'Dock' | 'Stack';
  constraint?: 'Top' | 'Bottom' | 'Left' | 'Right' | 'Center' | 'Stretch';
  zIndex?: number;
}

export interface NodeStyle {
  fgColor?: string;
  bgColor?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  border?: 'Single' | 'Double' | 'Rounded' | 'ASCII' | 'Heavy' | 'Dashed' | 'Solid' | 'None';
  corner?: 'Rounded' | 'Square';
  padding?: number;
}

/**
 * Base Node for TUI DOM
 */
export interface BaseNode {
  uuid: UUID;
  name: string;
  type: NodeType;
  parentId: UUID | null;
  children: UUID[]; // References to child UUIDs
  
  properties: Record<string, any>;
  events: Record<string, string>; // Event name -> Handler script/id
  
  layout: NodeLayout;
  style: NodeStyle;
  
  state: NodeState;
  visible: boolean;
  
  version: number;
}

// ==========================================
// Chart Widget APIs (Inspired by TOAST UI)
// ==========================================

export interface ChartSeries {
  name: string;        // Name of the series (e.g. "CPU Usage")
  data: number[];      // Array of values
  color?: string;      // Explicit color for this series
}

export interface ChartData {
  categories: string[];  // X-axis labels
  series: ChartSeries[]; // Data points
}

export interface ChartOptions {
  chartType: 'line' | 'bar' | 'pie' | 'scatter';
  xAxis?: {
    title?: string;
    showLabel?: boolean;
  };
  yAxis?: {
    title?: string;
    min?: number;
    max?: number;
  };
  legend?: {
    visible?: boolean;
    position?: 'top' | 'bottom' | 'left' | 'right';
  };
}

export interface ChartNode extends BaseNode {
  type: 'Chart';
  chartData: ChartData;
  chartOptions: ChartOptions;
}

export interface TUIProject {
  uuid: UUID;
  name: string;
  rootId: UUID;
  nodes: Record<UUID, BaseNode>;
  terminalWidth: number;
  terminalHeight: number;
  targetProfile: TargetProfile;
}
