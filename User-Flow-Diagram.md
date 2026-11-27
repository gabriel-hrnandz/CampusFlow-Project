# CampusFlow – User Flow Diagram

This document shows how a user moves through the CampusFlow prototype.
The diagrams are written in Mermaid and render automatically on GitHub.

The flows below follow the behavior of `CampusFlow Prototype/src/App.tsx`.

---

## 1. Main Navigation Flow

Every visitor starts as a **Guest Visitor** with a read-only preview.
All pages are reachable from the sidebar.

```mermaid
flowchart TD
    A(["Open CampusFlow"]) --> B["Dashboard<br/>Guest Visitor, read-only preview"]

    B --> N{"Sidebar navigation"}
    N --> P1["User Management"]
    N --> P2["Traffic Management"]
    N --> P3["Parking Management"]
    N --> P4["Schedules and Events"]
    N --> P5["Notifications"]
    N --> P6["Reports and Analytics"]
    N --> P7["System Settings"]
    N --> P8["Administrator Profile"]

    B --> Q["Quick actions"]
    Q --> P3
    Q --> MD["Opens a dialog<br/>Add User, Create Event, Send Notification"]

    P1 --> D1["Search, filter, sort, Export CSV<br/>Review Pending Administrator Approvals"]
    P2 --> D2["View zone conditions and traffic chart"]
    P3 --> D3["View zone occupancy and availability"]
    P4 --> D4["View calendar and upcoming events"]
    P5 --> D5["Read alerts, filter by tab, mark all as read"]
    P6 --> D6["Switch Overview, Traffic, Parking tabs<br/>Choose date range, Export report"]
    P7 --> D7["Browse General, Appearance, Notifications,<br/>Security, System Information"]
    P8 --> D8["Sign In, Notification Settings,<br/>Privacy and Security"]
```

---

## 2. Authentication Flow

The **Sign In** dialog opens from the sidebar, the header user menu, or the
Administrator Profile page.

```mermaid
flowchart TD
    S(["Guest clicks Sign In"]) --> M["Welcome to CampusFlow dialog"]

    M --> V1{"Choose path"}
    V1 -->|"Have an account"| SI["Enter campus email and password"]
    V1 -->|"New to CampusFlow"| CA["Create an account<br/>Full name, University ID, email,<br/>department, password, confirm password"]
    V1 -->|"Administrator"| AR["Register with an invite code<br/>Same fields plus invite code<br/>and policy acceptance"]

    SI --> C1{"Valid?<br/>Email ends with @unc.edu.ph<br/>Password not empty"}
    C1 -->|"No"| E1["Show field errors"] --> SI
    C1 -->|"Yes"| OK1["Short loading state"] --> SIGNED["Signed in<br/>Opens Administrator Profile"]

    CA --> C2{"Valid?<br/>All fields filled, campus email,<br/>password 8+ characters, passwords match"}
    C2 -->|"No"| E2["Show field errors"] --> CA
    C2 -->|"Yes"| OK2["Account created message"] --> SI

    AR --> C3{"Valid?<br/>Same checks plus invite code<br/>and policy checkbox"}
    C3 -->|"No"| E3["Show field errors"] --> AR
    C3 -->|"Yes"| OK3["Registration submitted<br/>Pending verification"] --> SI

    M -->|"Close button or Escape"| X(["Back to previous page as Guest"])
```

---

## 3. Signed-In Administrator Flow

After signing in, buttons that were disabled for guests become available.

```mermaid
flowchart TD
    SIGNED(["Signed in as System Administrator"]) --> ADM["Administrator Profile"]
    ADM --> NAV["Use sidebar to open any page"]

    NAV --> U["User Management"]
    U --> U1["Add User"]
    U --> U2["Generate Admin Invite<br/>One-time invite code"]
    U --> U3["Edit or open row actions"]
    U --> U4["Approve or reject<br/>Pending Administrator Approvals"]

    NAV --> ST["System Settings"]
    ST --> ST1["Edit general settings and save changes"]

    NAV --> OT["Other pages"]
    OT --> OT1["Parking Management<br/>Add Zone button"]
    OT --> OT2["Create Event"]
    OT --> OT3["Create Notification"]
    OT --> OT4["Export report"]

    ADM --> SO["Sign Out"]
    SO --> G(["Back to Guest Visitor<br/>Administrator Profile page"])
```

---

## 4. Guest Restrictions

| Area | Guest Visitor | Signed-in Administrator |
| --- | --- | --- |
| View all pages | Yes | Yes |
| Add User, Generate Admin Invite | Disabled (tooltip asks to sign in) | Enabled |
| Row actions in User Management | Disabled | Enabled |
| Approve / Reject administrator requests | Disabled | Enabled |
| Save changes in System Settings | Disabled (tooltip asks to sign in) | Enabled |
| Header profile label | Guest Visitor, Read-only preview | Alex Urbano, System Administrator |

> [!NOTE]
> Authentication in the prototype is frontend only. There is no backend,
> so sign-in only checks the form rules above.

---

**Project Name:** CampusFlow

**Document Type:** User Flow Diagram

**Project Status:** Academic Prototype
