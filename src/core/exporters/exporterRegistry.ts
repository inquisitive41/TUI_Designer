import type { TUIProject } from '../dom/types';
import { TextualExporter } from './TextualExporter';
import { RatatuiExporter } from './RatatuiExporter';
import { BubbleTeaExporter } from './BubbleTeaExporter';

export interface ExporterPlugin {
  id: string;
  name: string;
  language: string;
  platforms: string[];
  mode: 'Structural' | 'Application' | 'Both';
  export: (project: TUIProject, mode: 'Structural' | 'Application') => string;
}

export const EXPORTER_REGISTRY: ExporterPlugin[] = [
  {
    id: 'tui-dom-json',
    name: 'TUI DOM (JSON)',
    language: 'JSON',
    platforms: ['Cross-Platform', 'Web'],
    mode: 'Structural',
    export: (project) => {
      return JSON.stringify(project, null, 2);
    }
  },
  {
    id: 'python-textual',
    name: 'Textual',
    language: 'Python',
    platforms: ['Cross-Platform', 'Linux', 'macOS', 'Windows'],
    mode: 'Application',
    export: (project) => {
      return TextualExporter.generate(project);
    }
  },
  {
    id: 'rust-ratatui',
    name: 'Ratatui',
    language: 'Rust',
    platforms: ['Cross-Platform', 'Linux', 'macOS', 'Windows'],
    mode: 'Application',
    export: (project) => {
      return RatatuiExporter.generate(project);
    }
  },
  {
    id: 'go-bubbletea',
    name: 'Bubble Tea',
    language: 'Go',
    platforms: ['Cross-Platform', 'Linux', 'macOS', 'Windows'],
    mode: 'Application',
    export: (project) => {
      return BubbleTeaExporter.generate(project);
    }
  }
];

export function getExportersByPlatform(platform: string): ExporterPlugin[] {
  return EXPORTER_REGISTRY.filter(p => p.platforms.includes(platform) || p.platforms.includes('Cross-Platform'));
}
