# CampusFlow – Design Specifications

Design reference for the CampusFlow prototype, based on the screenshots in
`UI-Screenshots/` and the source files in `CampusFlow Prototype/src/`.

---

## 1. Brand and Identity

| Item | Value |
| --- | --- |
| System name | UNC CampusFlow |
| Campus | University of Nueva Caceres |
| Tagline | Smarter mobility. Safer campus. |
| System description | Campus Traffic and Parking Management System |
| Logo mark | Green rounded square with a white "P" parking symbol |
| Favicon | `favicon.png`, 96 x 96 PNG |
| Footer message | Keeping UNC Moving Forward |

Logo files are in `Project-Assets/images/`.

---

## 2. Color

All values come from `CampusFlow Prototype/src/index.css`. Swatches are in
`Project-Assets/design-assets/color-palette.svg` and the same values are
available as CSS variables in `design-tokens.css`.

| Role | Color | Where it is used |
| --- | --- | --- |
| Navy | `#0c2248` | Sidebar background |
| Navy hover | `#122f60` | Sidebar hover state |
| Navy active | `#2d56a8` | Sidebar accent |
| Sidebar text | `#97b7ea` | Sidebar labels and section title |
| Ink | `#0c1f41` | Main text and page titles |
| Page background | `#f1f5fa` | Behind the cards |
| Surface | `#ffffff` | Cards and panels |
| Border | `#dce4ef` | Card and input borders |
| Brand green | `#00c887` | Logo mark |
| Primary blue | `#225cf4` | Links and primary actions |
| Alert red | `#e94656` | Notification badges and alerts |
| Normal | bg `#edf8f3`, text `#24805e` | "Normal" and "Available" badges |
| Moderate | bg `#fff7df`, text `#a66a08` | "Moderate" and "Busy" badges |
| Heavy | bg `#fff0f0` | "Heavy" and "Nearly Full" badges |

Status colors are always paired with a text label, so meaning does not
depend on color alone.

---

## 3. Typography

| Item | Value |
| --- | --- |
| Font family | Inter, then Arial, then any sans-serif |
| Page title | Large, bold, navy (`Ink`) |
| Page subtitle | Regular weight, muted blue-grey |
| Card title | Bold, navy |
| Metric value | Extra large and bold |
| Labels and captions | Small, muted blue-grey |
| Sidebar section title | Small uppercase text with wide letter spacing ("WORKSPACE") |

---

## 4. Layout

```text
+------------+--------------------------------------------------+
|            |  Breadcrumb                      Date  Bell  User  |
|  Sidebar   |  Page title                                        |
|  (navy)    |  Page subtitle                                     |
|            |--------------------------------------------------- |
|  Logo      |  Page content (cards, tables, charts)              |
|  Workspace |                                                    |
|  nav items |                                                    |
|            |--------------------------------------------------- |
|  Profile   |  Footer: Keeping UNC Moving Forward                |
|  Sign In   |                                                    |
+------------+--------------------------------------------------+
```

- **Sidebar:** fixed on the left, about 350 px wide at a 1920 px screen.
  It holds the logo, the WORKSPACE navigation, Administrator Profile, and
  Sign In / Sign Out.
- **Header:** breadcrumb (`Workspace / Page`), page title and subtitle on
  the left. On the right: today's date with "Campus local time", a bell
  with an unread dot, and the user chip (avatar, name, role label).
- **Content:** light grey-blue background with white rounded cards.
- **Footer:** logo, "Keeping UNC Moving Forward", and a status line
  "CampusFlow prototype · Frontend only".
- **Small screens:** the sidebar is hidden and opens from a menu button.

### Navigation Items

| Order | Item | Icon file |
| --- | --- | --- |
| 1 | Dashboard | `icons/dashboard.svg` |
| 2 | User Management | `icons/user-management.svg` |
| 3 | Traffic Management | `icons/traffic-management.svg` |
| 4 | Parking Management | `icons/parking-management.svg` |
| 5 | Schedules & Events | `icons/schedules-and-events.svg` |
| 6 | Notifications (red unread count) | `icons/notifications.svg` |
| 7 | Reports & Analytics | `icons/reports-and-analytics.svg` |
| 8 | System Settings | `icons/system-settings.svg` |
| 9 | Administrator Profile | `icons/administrator-profile.svg` |
| 10 | Sign In / Sign Out | `icons/sign-in.svg` |

---

## 5. Components

| Component | Description |
| --- | --- |
| **Stat card** | White card with a label, a small colored icon tile, a large value, and a small helper line. |
| **Panel** | White rounded card with an icon, title, and an optional action link or button in the top right. |
| **Button – primary** | Solid blue with white text (Add User, Create Event, Export report, Add Zone). |
| **Button – secondary** | White with a light border and an icon (quick actions, Generate Admin Invite). |
| **Badge** | Small rounded pill with a colored dot and a label (statuses and impact levels). |
| **Data table** | Header row in light grey, rows separated by thin lines, avatar initials in the Name column. |
| **Search and filters** | Search field with magnifier, status dropdown, sort dropdown. |
| **Area chart** | Smooth blue line with a soft gradient fill and a 0 to 300 axis (Traffic Flow Today, Traffic Volume). |
| **Donut chart** | Ring split into green, amber, and red segments with the total in the center (Traffic Overview). |
| **Progress bar** | Thin blue bar on a light track with a percentage label (zone occupancy). |
| **Capacity banner** | Dark navy card with the occupied count, a green progress bar, and a percentage ring. |
| **Calendar** | Month grid, today highlighted in blue, dots under days that have events, previous / Today / next buttons. |
| **Event row** | Date block, title, place, time, and an impact badge. |
| **Notification item** | Colored icon tile, category label, title, message, relative time, unread blue dot, and a menu. |
| **Tabs** | Text tabs with a light blue pill on the active one. |
| **Modal** | Centered white dialog over a blurred backdrop with a close button. |
| **Avatar** | Circle with initials (GV for Guest Visitor, AU for the signed-in administrator). |

Common corner radii in the stylesheet: circles (`50%`), 6 px, 7 px, 8 px,
9 px, and 14 px.

---

## 6. Page Specifications

### 6.1 Dashboard
- Title: **Administrator Dashboard**. Subtitle: Campus traffic and parking overview.
- Section **Campus at a glance** with a green "Live overview" tag.
- Six stat cards: Total Users, Vehicles Today, Current Traffic, Parking
  Occupancy, Peak Period, Active Alerts.
- Quick actions: Add User, Manage Parking, Create Event, Send Notification.
- Panels: Traffic Overview (donut chart and legend) and Parking Zones
  (zone table with occupied, available, and occupancy).

### 6.2 User Management
- Panel **All Campus Users** with Generate Admin Invite and Add User buttons.
- Search, status filter (All statuses), sort (Name A – Z), Export CSV.
- Table columns: Name, Email, University ID, Department, Role, Status, Actions.
- Roles: Student, Staff, Faculty. Status: Active or Inactive.
- Footer with record count and pagination.
- Panel **Pending Administrator Approvals** with Approve and Reject buttons.

### 6.3 Traffic Management
- Four summary cards: Normal Conditions, Moderate Traffic, Heavy Traffic,
  Vehicles Monitored.
- **Traffic Flow Today** area chart from 6 AM to 9 PM.
- **Current Conditions** list per location (Main Gate, Campus Main Road,
  Engineering Drive, North Exit) with vehicle counts and a status badge.
- **Traffic Monitoring** table with a "Live data" tag below.

### 6.4 Parking Management
- **Campus Parking Capacity** banner with occupied count, progress bar, and percentage.
- Four zone cards: Zone A · Main Building, Zone B · Engineering, Zone C ·
  Gymnasium, Zone D · Faculty. Each shows spaces available, status badge,
  progress bar, and occupied / total.
- **Parking Records** panel with an Add Zone button.

### 6.5 Schedules & Events
- Month calendar (November 2026) and **Upcoming Events** list with a Create Event button.
- Each event has a date block, place, time, and an impact badge
  (High, Moderate, or Low impact).
- **Schedule Overview** table below.

### 6.6 Notifications
- **Notification Center** with tabs: All, Unread, Traffic, Parking, System.
- Mark all as read link and a Create Notification button.
- Side cards: **Notification summary** (Unread, Today, This week) and **Preferences**.
- Notification categories: Traffic Alert, Parking Update, Event Reminder.

### 6.7 Reports & Analytics
- Tabs: Overview, Traffic, Parking. Date range dropdown (Last 7 days, Last 30 days).
- Export report button.
- Four metric cards: Total Vehicles, Average Daily Traffic, Avg. Parking
  Occupancy, Traffic Alerts, each with a change from the previous period.
- **Traffic Volume** area chart and **Parking Occupancy by Zone** bars.

### 6.8 System Settings
- Left menu: General, Appearance, Notifications, Security, System Information.
- General settings form: System name, Campus name, Campus contact email,
  Time zone (Asia/Manila, GMT+8), Date format (MMM DD, YYYY), System
  description, and a save button.

### 6.9 Administrator Profile
- Profile card with avatar, name, access label, and Read-only preview badge.
  Email, University ID, and Department show "Not provided" for guests.
- **Account & Safety Settings** list: Sign In / Create Account,
  Notification Settings, Privacy & Security.

### 6.10 Sign In Dialog
- Title: Welcome to CampusFlow. Text: Use your campus email and password.
  New accounts have student access.
- Fields: Email, Password. Button: Sign In.
- Links: "New to CampusFlow? Create an account" and "Administrator?
  Register with an invite code".

---

## 7. States and Behavior

| State | Behavior |
| --- | --- |
| Guest Visitor | All pages open. Some actions are disabled and show a tooltip asking the user to sign in. |
| Signed in | Header shows Alex Urbano, System Administrator. Disabled actions become available. |
| Loading | Sign-in and registration buttons show a short loading state (about 0.85 seconds). |
| Success | A confirmation dialog appears after account creation or administrator registration. |
| Error | Red message under the field that failed validation. |
| Unread | Blue dot on the notification and a red count badge in the sidebar. |

### Form Rules (Create Account and Administrator Registration)
- All fields are required: full name, University ID, email, department,
  password, confirm password.
- Campus email must end in `@unc.edu.ph`.
- Password must have at least 8 characters, and both passwords must match.
  A password strength indicator is shown.
- Administrator registration also needs a valid invite code and acceptance
  of the policy checkbox. The account stays pending verification.

---

## 8. Accessibility

- Dialogs use `role="dialog"`, `aria-modal`, and labelled titles.
- The sign-in dialog closes with the Escape key.
- Icon-only buttons have `aria-label` text.
- Status badges always include text.
- Text and controls use a readable size and a clear contrast on white surfaces.

---

## 9. Notes for Future Work

These were found while preparing the handoff.

1. **Parking totals do not match.** The Dashboard shows 220 of 324 spaces
   (68%), while Parking Management shows 220 of 311 spaces (71%). The four
   zones add up to 311 (120 + 84 + 65 + 42).
2. **Quick action Add User is not restricted for guests.** The same action
   is disabled on the User Management page.
3. **Add Zone button has no action yet.**
4. **Sign-in is not real authentication.** Any email ending in
   `@unc.edu.ph` with any password signs in as the administrator. The
   administrator invite code is checked in the browser and written in
   `src/App.tsx`, so anyone who can read the page source can find it.
   Move these checks to a backend before using the system with real users
   (see NFR-06 in System-Features-and-Requirements.md).
5. **The package name is still `figma-make-app`** in `package.json`.

---

**Project Name:** CampusFlow

**Document Type:** Design Specifications

**Project Status:** Academic Prototype
