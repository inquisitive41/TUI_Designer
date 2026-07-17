import type { Exporter } from './types';
import type { TUIProject } from '../dom/types';

export const BubbleTeaExporter: Exporter = {
  id: 'go-bubbletea',
  name: 'Go (Bubble Tea)',
  extension: '.go',
  generate: (project: TUIProject): string => {
    let code = `package main

import (
\t"fmt"
\t"os"

\ttea "github.com/charmbracelet/bubbletea"
\t"github.com/charmbracelet/lipgloss"
)

// TUI Model
type model struct {
\tw      int
\th      int
}

func initialModel() model {
\treturn model{}
}

func (m model) Init() tea.Cmd {
\treturn nil
}

func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {
\tswitch msg := msg.(type) {
\tcase tea.KeyMsg:
\t\tswitch msg.String() {
\t\tcase "ctrl+c", "q":
\t\t\treturn m, tea.Quit
\t\t}
\tcase tea.WindowSizeMsg:
\t\tm.w = msg.Width
\t\tm.h = msg.Height
\t}
\treturn m, nil
}

func (m model) View() string {
\t// Styles mapped from TUI DOM
\tvar (
\t\tappStyle = lipgloss.NewStyle().Padding(1, 2)
\t)

\tview := "TUI Studio Designer Export\\n\\n"
\tview += "Press 'q' or 'ctrl+c' to quit.\\n\\n"

\t// Render DOM nodes
`;

    // A very simplified render logic for the MVP
    const rootNode = project.nodes[project.rootId];
    if (rootNode && rootNode.children) {
      rootNode.children.forEach(childId => {
        const node = project.nodes[childId];
        if (node) {
          const color = node.style.fgColor || "#FFFFFF";
          code += `\tview += lipgloss.NewStyle().Foreground(lipgloss.Color("${color}")).Render("[ ${node.name} (${node.type}) ]") + "\\n"\n`;
        }
      });
    }

    code += `
\treturn appStyle.Render(view)
}

func main() {
\tp := tea.NewProgram(initialModel(), tea.WithAltScreen())
\tif _, err := p.Run(); err != nil {
\t\tfmt.Printf("Alas, there's been an error: %v", err)
\t\tos.Exit(1)
\t}
}
`;

    return code;
  }
};
