import type { TUIProject } from '../dom/types';

export interface Exporter {
  id: 'python-textual' | 'rust-ratatui' | 'go-bubbletea';
  name: string;
  extension: string;
  generate: (project: TUIProject) => string;
}
