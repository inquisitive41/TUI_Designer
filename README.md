
# TUI Studio Designer

<p align="center">

<img src="docs/images/logo.png" alt="TUI Studio Designer" width="180"/>

# TUI Studio Designer

### Dreamweaver for Terminal User Interfaces

**The World's First Professional Visual IDE for Terminal UI Development**

Create Terminal User Interfaces visually using Drag & Drop.
Design once. Export anywhere.

---

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-Development-orange.svg)
![Platform](https://img.shields.io/badge/platform-Web-success.svg)
![Language](https://img.shields.io/badge/frontend-React-blue.svg)
![Version](https://img.shields.io/badge/version-0.1.0-lightgrey.svg)

</p>

---

# Overview

TUI Studio Designer is a professional browser-based Visual IDE for designing Terminal User Interfaces (TUI).

The project brings the same visual workflow to terminal application development that Dreamweaver introduced for HTML and Qt Designer introduced for desktop applications.

Instead of manually writing layouts, calculating coordinates and repeatedly launching applications, developers create interfaces visually and export them to multiple programming languages and TUI frameworks.

---

# Why?

Today, creating Terminal User Interfaces usually requires manually writing layout code.

Developers spend time:

- calculating positions
- resizing widgets
- testing layouts
- fixing alignment
- rewriting interfaces for different languages

TUI Studio Designer eliminates this repetitive work.

Design once.

Export anywhere.

---

# Main Features

- Visual Drag & Drop Editor
- Real Terminal Canvas
- Character Grid Editing
- Property Inspector
- Widget Library
- Layout Manager
- Dockable Panels
- Live Preview
- Undo / Redo
- Project Explorer
- Theme Editor
- Plugin SDK
- Import / Export
- Code Generation
- Cross Platform
- Browser Based
- Open Architecture

---

# Supported Languages

## Python

- Textual
- Urwid
- npyscreen
- Asciimatics

## Rust

- Ratatui
- Cursive

## Go

- Bubble Tea
- tview
- gocui

## C

- ncurses
- PDCurses

## C++

- FTXUI
- Notcurses

## C#

- Terminal.Gui
- Spectre.Console

## Java

- Lanterna

## JavaScript / TypeScript

- Blessed
- Ink

Additional exporters can be installed through the Plugin SDK.

---

# Target Platforms

- Linux Terminal
- Windows Console
- Windows Terminal
- PowerShell
- CMD
- macOS Terminal
- xterm
- Kitty
- WezTerm
- Alacritty
- tmux
- Browser Terminal
- SSH Terminal

---

# Architecture

```

Visual Designer
│
▼
TUI DOM
│
├── Renderer
├── Layout Engine
├── Property System
├── Event System
├── History Manager
├── Plugin System
└── Export Engine
│
▼
Generated Source Code

```

---

# Core Philosophy

TUI Studio Designer never works directly with Python, Rust, Go or C.

The editor stores every project inside its own universal model called **TUI DOM**.

Programming languages are simply export targets.

---

# Widget Categories

- Layout
- Containers
- Text
- Input
- Selection
- Navigation
- Data
- Charts
- File System
- Terminal
- Decorations
- System Widgets
- Custom Widgets

---

# Export

Generate projects for:

- Python
- Rust
- Go
- C
- C++
- Java
- C#
- JavaScript
- TypeScript

---

# Plugin System

Everything inside TUI Studio Designer is extendable.

Plugins can provide:

- Exporters
- Importers
- Themes
- Widgets
- Templates
- Renderers
- Languages

---

# Project Format

Projects use the native format:

```

*.tuis

```

Internally based on the TUI DOM specification.

---

# Roadmap

## Version 0.1

- Project Manager
- Canvas
- Widget Library
- Properties
- Basic Export

## Version 0.5

- Live Preview
- Undo / Redo
- Templates
- Theme Manager
- Plugin SDK

## Version 1.0

- Professional Visual IDE
- Multi Language Export
- Import System
- Marketplace
- Documentation

---

# Documentation

Complete project documentation is available in the `/docs` directory.

- Vision
- SRS
- Architecture
- TUI DOM
- Plugin SDK
- Exporters
- UI/UX
- API

---

# Contributing

Contributions are welcome.

If you would like to improve TUI Studio Designer, please open an Issue or submit a Pull Request.

---

# License

MIT License

---

# Vision

Our goal is simple:

> **Make Terminal UI development as easy as designing a website in Dreamweaver or a desktop application in Qt Designer.**

Design visually.

Generate code automatically.

Build once.

Run everywhere.

---

<p align="center">

Autor Timur - https://t.me/Inqusitive41 

</p>

---

# Quick Start (Development)

```bash
git clone https://github.com/inquisitive41/TUI_Designer.git
cd TUI_Designer
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.