import type { Exporter } from './types';
import type { TUIProject } from '../dom/types';

export const TextualExporter: Exporter = {
  id: 'python-textual',
  name: 'Python (Textual)',
  extension: '.py',
  generate: (project: TUIProject): string => {
    const rootNode = project.nodes[project.rootId];
    if (!rootNode) return '# Error: Root node not found';

    // Collect all imports needed
    const imports = new Set<string>();
    imports.add('from textual.app import App, ComposeResult');
    imports.add('from textual.containers import Container, Horizontal, Vertical');

    // Simple widget mapping
    const widgetMapping: Record<string, string> = {
      'Button': 'from textual.widgets import Button',
      'Label': 'from textual.widgets import Label',
      'Input': 'from textual.widgets import Input',
      'Chart': 'from textual_plotext import PlotextPlot', // Example integration using textual-plotext
    };

    // Traverse to find imports
    const collectImports = (nodeId: string) => {
      const node = project.nodes[nodeId];
      if (!node) return;
      if (widgetMapping[node.type]) {
        imports.add(widgetMapping[node.type]);
      }
      node.children.forEach(collectImports);
    };
    rootNode.children.forEach(collectImports);

    // CSS Generation
    let cssStr = `
Screen {
    background: ${rootNode.style.bgColor || '#0c0c0c'};
    color: ${rootNode.style.fgColor || '#cccccc'};
}
`;

    const generateCSS = (nodeId: string) => {
      const node = project.nodes[nodeId];
      if (!node) return;
      cssStr += `\n#${node.uuid.replace(/-/g, '_')} {`;
      cssStr += `\n    offset-x: ${node.layout.x};`;
      cssStr += `\n    offset-y: ${node.layout.y};`;
      cssStr += `\n    width: ${node.layout.width};`;
      cssStr += `\n    height: ${node.layout.height};`;
      if (node.style.bgColor) cssStr += `\n    background: ${node.style.bgColor};`;
      if (node.style.fgColor) cssStr += `\n    color: ${node.style.fgColor};`;
      cssStr += `\n}`;
      node.children.forEach(generateCSS);
    };
    rootNode.children.forEach(generateCSS);

    // Compose Generation
    const generateCompose = (nodeId: string, indent: string): string => {
      const node = project.nodes[nodeId];
      if (!node) return '';
      
      let widgetStr = '';
      const safeId = node.uuid.replace(/-/g, '_');
      
      if (node.type === 'Button') {
        widgetStr = `${indent}yield Button("${node.name}", id="${safeId}")\n`;
      } else if (node.type === 'Label') {
        widgetStr = `${indent}yield Label("${node.name}", id="${safeId}")\n`;
      } else if (node.type === 'Input') {
        widgetStr = `${indent}yield Input(placeholder="${node.name}", id="${safeId}")\n`;
      } else if (node.type === 'Chart') {
        widgetStr = `${indent}yield PlotextPlot(id="${safeId}") # Render logic goes in on_mount\n`;
      } else {
        widgetStr = `${indent}yield Container(id="${safeId}")\n`;
      }

      const childrenStr = node.children.map(cId => generateCompose(cId, indent)).join('');
      return widgetStr + childrenStr;
    };

    const composeCode = rootNode.children.map(cId => generateCompose(cId, '        ')).join('');

    const className = 'TuiApp';

    return `
${Array.from(imports).join('\n')}

class ${className}(App):
    CSS = """${cssStr}"""

    def compose(self) -> ComposeResult:
${composeCode || '        pass'}

if __name__ == "__main__":
    app = ${className}()
    app.run()
`;
  }
};
