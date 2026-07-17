import type { Exporter } from './types';
import type { TUIProject } from '../dom/types';

export const RatatuiExporter: Exporter = {
  id: 'rust-ratatui',
  name: 'Rust (Ratatui)',
  extension: '.rs',
  generate: (project: TUIProject): string => {
    const rootNode = project.nodes[project.rootId];
    if (!rootNode) return '// Error: Root node not found';

    // Collect widgets and generate UI
    const generateWidget = (nodeId: string, indent: string): string => {
      const node = project.nodes[nodeId];
      if (!node) return '';
      
      let code = '';
      
      // Calculate coordinates (approximate % or fixed based on TUI logic)
      code += `\n${indent}let rect = Rect::new(${node.layout.x}, ${node.layout.y}, ${node.layout.width}, ${node.layout.height});`;
      
      if (node.type === 'Button' || node.type === 'Label') {
        code += `\n${indent}let widget = Paragraph::new("${node.name}")`;
        code += `\n${indent}    .block(Block::default().borders(Borders::ALL));`;
        code += `\n${indent}f.render_widget(widget, rect);`;
      } else if (node.type === 'Chart') {
        code += `\n${indent}let barchart = BarChart::default()`;
        code += `\n${indent}    .block(Block::default().title("${node.name}").borders(Borders::ALL))`;
        code += `\n${indent}    .data(&[("Data1", 10), ("Data2", 20)]); // Mock data from exporter`;
        code += `\n${indent}f.render_widget(barchart, rect);`;
      }

      const childrenCode = node.children.map(cId => generateWidget(cId, indent)).join('\n');
      return code + '\n' + childrenCode;
    };

    const uiCode = rootNode.children.map(cId => generateWidget(cId, '        ')).join('');

    return `
use crossterm::{
    event::{self, DisableMouseCapture, EnableMouseCapture, Event, KeyCode},
    execute,
    terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
};
use ratatui::{
    backend::{Backend, CrosstermBackend},
    layout::Rect,
    widgets::{Block, Borders, Paragraph, BarChart},
    Terminal, Frame,
};
use std::{error::Error, io};

fn main() -> Result<(), Box<dyn Error>> {
    // setup terminal
    enable_raw_mode()?;
    let mut stdout = io::stdout();
    execute!(stdout, EnterAlternateScreen, EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let mut terminal = Terminal::new(backend)?;

    // run app
    let res = run_app(&mut terminal);

    // restore terminal
    disable_raw_mode()?;
    execute!(
        terminal.backend_mut(),
        LeaveAlternateScreen,
        DisableMouseCapture
    )?;
    terminal.show_cursor()?;

    if let Err(err) = res {
        println!("{:?}", err);
    }

    Ok(())
}

fn run_app<B: Backend>(terminal: &mut Terminal<B>) -> io::Result<()> {
    loop {
        terminal.draw(|f| ui(f))?;

        if let Event::Key(key) = event::read()? {
            if let KeyCode::Char('q') = key.code {
                return Ok(());
            }
        }
    }
}

fn ui(f: &mut Frame) {
${uiCode}
}
`;
  }
};
