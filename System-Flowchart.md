# CampusFlow – System Flowchart

This document describes how the CampusFlow prototype is structured and how
it behaves while running. The diagrams are written in Mermaid and render
automatically on GitHub.

---

## 1. System Architecture

CampusFlow is a **frontend-only** single-page application. There is no
backend server or database. All displayed data is sample data stored in
the source code.

```mermaid
flowchart LR
    U(["User"]) --> BR["Web browser"]
    BR --> HTML["index.html<br/>Title and favicon"]
    HTML --> MAIN["src/main.tsx<br/>React entry point"]
    MAIN --> APP["src/App.tsx<br/>Application component"]

    APP --> STATE["App state<br/>page, modal, signedIn,<br/>authOpen, sidebarOpen"]
    APP --> PAGES["Pages<br/>Dashboard, Users, Traffic, Parking,<br/>Schedules, Notifications, Reports,<br/>Settings, Administrator"]
    APP --> DATA["Sample data<br/>Users, zones, events,<br/>notifications, metrics"]
    APP --> STYLE["src/index.css<br/>Layout and design styles"]

    DEV["Vite dev server and build<br/>Tailwind CSS plugin"] -.->|"serves and bundles"| BR
```

| Layer | Technology |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript |
| Build tool | Vite |
| Styling | CSS in `src/index.css`, Tailwind CSS 4 available through the Vite plugin |
| Package manager | pnpm |
| Data | Sample data inside `src/App.tsx` (no database) |

---

## 2. Application Process Flow

How the app decides what to show on screen.

```mermaid
flowchart TD
    A(["Start: open the app"]) --> B["Load index.html and React"]
    B --> C["Set initial state<br/>page = dashboard, signedIn = false"]
    C --> D["Render layout<br/>Sidebar, Header, Page content, Footer"]
    D --> E{"User action"}

    E -->|"Click sidebar item"| F["Set page"] --> G["Show selected page"] --> D
    E -->|"Click menu button on small screens"| H["Toggle sidebar"] --> D
    E -->|"Click an action button"| I{"Is it available?"}
    I -->|"Guest and action is restricted"| J["Button disabled<br/>Tooltip asks to sign in"] --> D
    I -->|"Allowed"| K["Open modal dialog"] --> L["Submit or close"] --> D
    E -->|"Click Sign In"| M["Open Welcome to CampusFlow dialog"] --> N{"Form valid?"}
    N -->|"No"| O["Show errors"] --> M
    N -->|"Yes"| P["Set signedIn = true<br/>Go to Administrator Profile"] --> D
    E -->|"Click Sign Out"| Q["Set signedIn = false<br/>Go to Administrator Profile"] --> D
```

---

## 3. Page Data Flow

Each page reads its own sample data and displays it with shared components.

```mermaid
flowchart LR
    D1["Sample users"] --> P1["User Management"]
    D2["Traffic zones and readings"] --> P2["Traffic Management"]
    D3["Parking zones<br/>capacity and occupied"] --> P3["Parking Management"]
    D4["Events and calendar"] --> P4["Schedules and Events"]
    D5["Notifications list"] --> P5["Notifications"]
    D2 --> P6["Reports and Analytics"]
    D3 --> P6
    D2 --> P0["Dashboard"]
    D3 --> P0
    D4 --> P0
    D5 --> P0
    D1 --> P0

    P0 --> UI["Shared UI<br/>Cards, badges, tables,<br/>charts, modals"]
    P1 --> UI
    P2 --> UI
    P3 --> UI
    P4 --> UI
    P5 --> UI
    P6 --> UI
```

---

## 4. Future System Flow (Proposed)

Based on the future enhancements listed in
`Documentation/System-Features-and-Requirements.md`.

```mermaid
flowchart LR
    U(["Campus user"]) --> FE["CampusFlow frontend"]
    FE --> API["Backend API<br/>with authentication and authorization"]
    API --> DB[("Database")]
    API --> SEC["Security layer<br/>Protects user information"]
    FE -.-> HOST["Online hosting"]
```

---

**Project Name:** CampusFlow

**Document Type:** System Flowchart

**Project Status:** Academic Prototype
