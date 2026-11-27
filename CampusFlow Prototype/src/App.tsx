import { FormEvent, useEffect, useMemo, useState } from "react";

type Page =
  | "dashboard"
  | "users"
  | "traffic"
  | "parking"
  | "schedules"
  | "notifications"
  | "reports"
  | "settings"
  | "administrator";

type AuthRole = "guest" | "student" | "administrator";

type AdminProfileData = {
  fullName: string;
  department: string;
  phone: string;
};

type IconName =
  | Page
  | "menu"
  | "close"
  | "search"
  | "plus"
  | "bell"
  | "calendar"
  | "car"
  | "parking"
  | "users"
  | "chart"
  | "clock"
  | "filter"
  | "dots"
  | "arrow"
  | "check"
  | "warning"
  | "download"
  | "edit"
  | "logout"
  | "sun"
  | "shield"
  | "mail"
  | "pin"
  | "lock";

const iconPaths: Record<IconName, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  traffic: (
    <>
      <path d="M5 17h14l-1.5-6.3a2 2 0 0 0-1.95-1.55h-7.1A2 2 0 0 0 6.5 10.7L5 17Z" />
      <path d="M7 9l1.3-4h7.4L17 9M5 17v3M19 17v3M8 14h.01M16 14h.01" />
    </>
  ),
  car: (
    <>
      <path d="M3 15l1.8-5.4A2 2 0 0 1 6.7 8.2h10.6a2 2 0 0 1 1.9 1.4L21 15" />
      <path d="M5 15h14a2 2 0 0 1 2 2v3H3v-3a2 2 0 0 1 2-2ZM6 20v2M18 20v2M7 17h.01M17 17h.01" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="2.5" width="16" height="19" rx="3" />
      <path d="M9 17V7h4a3 3 0 0 1 0 6H9M9 13h4" />
    </>
  ),
  schedules: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  notifications: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
    </>
  ),
  reports: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1v.1h-4v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1-.4h-.1v-4H3A1.7 1.7 0 0 0 4.6 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1v-.1h4V3A1.7 1.7 0 0 0 15.5 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.2.36.5.7.9.9.3.18.65.27 1 .28h.1v4h-.1a1.7 1.7 0 0 0-1.9.82Z" />
    </>
  ),
  administrator: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  filter: <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />,
  dots: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  arrow: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  warning: (
    <>
      <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M4 19h16" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const pages: { id: Page; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "users", label: "User Management" },
  { id: "traffic", label: "Traffic Management" },
  { id: "parking", label: "Parking Management" },
  { id: "schedules", label: "Schedules & Events" },
  { id: "notifications", label: "Notifications" },
  { id: "reports", label: "Reports & Analytics" },
  { id: "settings", label: "System Settings" },
];

const pageInfo: Record<Page, { title: string; subtitle: string }> = {
  dashboard: { title: "Administrator Dashboard", subtitle: "Campus traffic and parking overview" },
  users: {
    title: "User Management",
    subtitle: "Manage campus accounts, roles, and access in one place.",
  },
  traffic: {
    title: "Traffic Management",
    subtitle: "Monitor vehicle flow and campus road conditions.",
  },
  parking: {
    title: "Parking Management",
    subtitle: "Track occupancy and availability across campus zones.",
  },
  schedules: {
    title: "Schedules & Events",
    subtitle: "Coordinate campus events and anticipated traffic impact.",
  },
  notifications: {
    title: "Notifications",
    subtitle: "Stay informed about important campus mobility updates.",
  },
  reports: {
    title: "Reports & Analytics",
    subtitle: "Explore performance trends and operational insights.",
  },
  settings: {
    title: "System Settings",
    subtitle: "Configure your CampusFlow workspace and preferences.",
  },
  administrator: {
    title: "Administrator Profile",
    subtitle: "Manage your account information and profile details.",
  },
};

const users = [
  {
    name: "Maria Santos",
    initials: "MS",
    email: "maria.santos@unc.edu.ph",
    id: "2024-01842",
    dept: "College of Engineering",
    role: "Student",
    status: "Active",
  },
  {
    name: "James Rivera",
    initials: "JR",
    email: "james.rivera@unc.edu.ph",
    id: "EMP-0321",
    dept: "Campus Operations",
    role: "Staff",
    status: "Active",
  },
  {
    name: "Elena Cruz",
    initials: "EC",
    email: "elena.cruz@unc.edu.ph",
    id: "FAC-0188",
    dept: "Business Administration",
    role: "Faculty",
    status: "Active",
  },
  {
    name: "Noah Garcia",
    initials: "NG",
    email: "noah.garcia@unc.edu.ph",
    id: "2023-01106",
    dept: "Computer Studies",
    role: "Student",
    status: "Inactive",
  },
  {
    name: "Ana Mendoza",
    initials: "AM",
    email: "ana.mendoza@unc.edu.ph",
    id: "EMP-0285",
    dept: "Security Office",
    role: "Staff",
    status: "Active",
  },
];

const zones = [
  { name: "Main Gate", status: "Moderate", vehicles: 184, speed: "18 km/h", change: "+8%" },
  { name: "Campus Main Road", status: "Normal", vehicles: 126, speed: "28 km/h", change: "-4%" },
  { name: "Engineering Drive", status: "Normal", vehicles: 72, speed: "24 km/h", change: "+2%" },
  { name: "North Exit", status: "Heavy", vehicles: 218, speed: "11 km/h", change: "+16%" },
];

const parking = [
  { name: "Zone A · Main Building", capacity: 120, occupied: 91, status: "Busy" },
  { name: "Zone B · Engineering", capacity: 84, occupied: 46, status: "Available" },
  { name: "Zone C · Gymnasium", capacity: 65, occupied: 58, status: "Nearly Full" },
  { name: "Zone D · Faculty", capacity: 42, occupied: 25, status: "Available" },
];

const events = [
  {
    date: "NOV 28",
    name: "University Foundation Day",
    place: "University Grounds",
    time: "8:00 AM – 5:00 PM",
    impact: "High",
    status: "Confirmed",
  },
  {
    date: "DEC 02",
    name: "Engineering Research Expo",
    place: "Innovation Hall",
    time: "9:00 AM – 3:00 PM",
    impact: "Moderate",
    status: "Confirmed",
  },
  {
    date: "DEC 06",
    name: "Varsity Basketball Finals",
    place: "Campus Gymnasium",
    time: "4:00 PM – 8:00 PM",
    impact: "High",
    status: "Scheduled",
  },
  {
    date: "DEC 12",
    name: "Faculty General Assembly",
    place: "Auditorium",
    time: "1:00 PM – 4:00 PM",
    impact: "Low",
    status: "Scheduled",
  },
];

const notices = [
  {
    type: "Traffic alert",
    title: "Heavy traffic at North Exit",
    text: "Expect delays of 10–15 minutes. Consider using the Main Gate.",
    time: "8 minutes ago",
    unread: true,
    icon: "car" as IconName,
    color: "red",
  },
  {
    type: "Parking update",
    title: "Zone C is nearly full",
    text: "Only 7 parking spaces remain near the Gymnasium.",
    time: "24 minutes ago",
    unread: true,
    icon: "parking" as IconName,
    color: "amber",
  },
  {
    type: "Event reminder",
    title: "Foundation Day tomorrow",
    text: "Temporary road closures begin at 7:00 AM.",
    time: "2 hours ago",
    unread: false,
    icon: "calendar" as IconName,
    color: "blue",
  },
  {
    type: "System",
    title: "Weekly report is ready",
    text: "Your Nov 20–26 traffic and parking summary is available.",
    time: "Yesterday",
    unread: false,
    icon: "chart" as IconName,
    color: "green",
  },
];

function Badge({ children, tone = "green" }: { children: React.ReactNode; tone?: string }) {
  return (
    <span className={`badge badge-${tone}`}>
      <span className="badge-dot" />
      {children}
    </span>
  );
}

function Button({
  children,
  icon,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  title,
}: {
  children: React.ReactNode;
  icon?: IconName;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      className={`button button-${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
      title={title}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

function Sidebar({
  page,
  setPage,
  open,
  close,
  signedIn,
  onAuth,
}: {
  page: Page;
  setPage: (p: Page) => void;
  open: boolean;
  close: () => void;
  signedIn: boolean;
  onAuth: () => void;
}) {
  const navigate = (p: Page) => {
    setPage(p);
    close();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <>
      {open && (
        <button className="sidebar-backdrop" aria-label="Close navigation" onClick={close} />
      )}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Icon name="parking" size={24} />
          </div>
          <div>
            <strong>UNC CampusFlow</strong>
            <span>SMARTER MOBILITY. SAFER CAMPUS.</span>
          </div>
          <button className="mobile-close" onClick={close} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav className="nav-list">
          {pages.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => navigate(item.id)}
            >
              <Icon name={item.id} size={19} />
              <span>{item.label}</span>
              {item.id === "notifications" && <b>2</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            className={page === "administrator" ? "active" : ""}
            onClick={() => navigate("administrator")}
          >
            <Icon name="administrator" size={19} />
            Administrator Profile
          </button>
          <button onClick={onAuth}>
            <Icon name="logout" size={19} />
            {signedIn ? "Sign Out" : "Sign In"}
          </button>
          <div className="sidebar-version">
            <span>CampusFlow v1.0</span>
            <span>UNC</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({
  page,
  onMenu,
  setPage,
  signedIn,
  onSignIn,
}: {
  page: Page;
  onMenu: () => void;
  setPage: (p: Page) => void;
  signedIn: boolean;
  onSignIn: () => void;
}) {
  const [bellOpen, setBellOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const info = pageInfo[page];
  return (
    <header className="page-header">
      <div className="header-copy">
        <button className="menu-button" onClick={onMenu} aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <div>
          <div className="breadcrumb">
            <span>Workspace</span>
            <b>/</b>
            {info.title.replace("Administrator ", "")}
          </div>
          <h1>{info.title}</h1>
          <p>{info.subtitle}</p>
        </div>
      </div>
      <div className="header-tools">
        <div className="date-block">
          <Icon name="calendar" size={19} />
          <div>
            <strong>Nov 27, 2026</strong>
            <span>Campus local time</span>
          </div>
        </div>
        <div className="popover-wrap">
          <button
            className="round-button"
            onClick={() => setBellOpen(!bellOpen)}
            aria-label="Notifications"
          >
            <Icon name="bell" />
            <i />
          </button>
          {bellOpen && (
            <div className="header-popover notification-popover">
              <div className="popover-title">
                <strong>Notifications</strong>
                <button onClick={() => setBellOpen(false)}>Mark all read</button>
              </div>
              {notices.slice(0, 3).map((n) => (
                <div className="mini-notice" key={n.title}>
                  <span className={`notice-icon ${n.color}`}>
                    <Icon name={n.icon} size={16} />
                  </span>
                  <div>
                    <strong>{n.title}</strong>
                    <small>{n.time}</small>
                  </div>
                </div>
              ))}
              <button
                className="popover-footer"
                onClick={() => {
                  setPage("notifications");
                  setBellOpen(false);
                }}
              >
                View all notifications
              </button>
            </div>
          )}
        </div>
        <div className="popover-wrap">
          <button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}>
            <span className="avatar">{signedIn ? "AU" : "GV"}</span>
            <span className="profile-copy">
              <strong>{signedIn ? "Alex Urbano" : "Guest Visitor"}</strong>
              <small>{signedIn ? "System Administrator" : "Read-only preview"}</small>
            </span>
            <Icon name="arrow" size={15} />
          </button>
          {profileOpen && (
            <div className="header-popover profile-popover">
              <button
                onClick={() => {
                  setPage("administrator");
                  setProfileOpen(false);
                }}
              >
                <Icon name="administrator" />
                View profile
              </button>
              <button
                onClick={() => {
                  setPage("settings");
                  setProfileOpen(false);
                }}
              >
                <Icon name="settings" />
                Account settings
              </button>
              <hr />
              <button onClick={signedIn ? onSignIn : onSignIn}>
                <Icon name="logout" />
                {signedIn ? "Sign out" : "Sign in"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function StatCards() {
  const stats = [
    {
      label: "Total Users",
      value: "1,284",
      note: "+32 this month",
      icon: "users" as IconName,
      color: "blue",
    },
    {
      label: "Vehicles Today",
      value: "1,846",
      note: "+6.2% vs yesterday",
      icon: "car" as IconName,
      color: "green",
    },
    {
      label: "Current Traffic",
      value: "Moderate",
      note: "Campus Main Road",
      icon: "traffic" as IconName,
      color: "amber",
    },
    {
      label: "Parking Occupancy",
      value: "68%",
      note: "220 of 324 spaces",
      icon: "parking" as IconName,
      color: "blue",
    },
    {
      label: "Peak Period",
      value: "11AM–1PM",
      note: "Estimated today",
      icon: "chart" as IconName,
      color: "purple",
    },
    {
      label: "Active Alerts",
      value: "3",
      note: "Require your attention",
      icon: "bell" as IconName,
      color: "red",
    },
  ];
  return (
    <div className="stat-grid">
      {stats.map((s) => (
        <article className="stat-card" key={s.label}>
          <div className="stat-top">
            <span>{s.label}</span>
            <i className={`stat-icon ${s.color}`}>
              <Icon name={s.icon} size={17} />
            </i>
          </div>
          <strong className={s.label === "Current Traffic" ? "amber-text" : ""}>{s.value}</strong>
          <small>{s.note}</small>
        </article>
      ))}
    </div>
  );
}

function Panel({
  title,
  icon,
  action,
  children,
  className = "",
}: {
  title: string;
  icon: IconName;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-heading">
        <h2>
          <Icon name={icon} size={20} />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Dashboard({
  setPage,
  openModal,
}: {
  setPage: (p: Page) => void;
  openModal: (s: string) => void;
}) {
  return (
    <>
      <div className="section-intro">
        <div>
          <h2>Campus at a glance</h2>
          <p>A clear view. A smoother campus.</p>
        </div>
        <Badge>Live overview</Badge>
      </div>
      <StatCards />
      <div className="quick-actions">
        <span>QUICK ACTIONS</span>
        <Button variant="secondary" icon="plus" onClick={() => openModal("Add User")}>
          Add User
        </Button>
        <Button variant="secondary" icon="parking" onClick={() => setPage("parking")}>
          Manage Parking
        </Button>
        <Button variant="secondary" icon="calendar" onClick={() => openModal("Create Event")}>
          Create Event
        </Button>
        <Button variant="secondary" icon="bell" onClick={() => openModal("Send Notification")}>
          Send Notification
        </Button>
      </div>
      <div className="dashboard-grid">
        <Panel
          title="Traffic Overview"
          icon="car"
          action={
            <button className="text-link" onClick={() => setPage("traffic")}>
              Manage traffic <Icon name="arrow" size={13} />
            </button>
          }
        >
          <div className="chart-wrap">
            <div className="donut">
              <div>
                <span>Total Zones</span>
                <strong>4</strong>
              </div>
            </div>
            <div className="legend">
              <p>
                <i className="dot green" />
                Normal <strong>2</strong>
              </p>
              <p>
                <i className="dot amber" />
                Moderate <strong>1</strong>
              </p>
              <p>
                <i className="dot red" />
                Heavy <strong>1</strong>
              </p>
            </div>
          </div>
          <div className="info-strip">
            <Icon name="chart" size={16} />
            Traffic conditions are based on the latest monitoring records.
          </div>
        </Panel>
        <Panel
          title="Parking Zones"
          icon="parking"
          action={
            <button className="text-link" onClick={() => setPage("parking")}>
              Manage zones <Icon name="arrow" size={13} />
            </button>
          }
        >
          <div className="compact-table">
            <div className="table-row table-head">
              <span>Parking Zone</span>
              <span>Occupied</span>
              <span>Available</span>
              <span>Occupancy</span>
            </div>
            {parking.map((z) => {
              const pct = Math.round((z.occupied / z.capacity) * 100);
              return (
                <div className="table-row" key={z.name}>
                  <strong>{z.name}</strong>
                  <span>{z.occupied}</span>
                  <span>{z.capacity - z.occupied}</span>
                  <span>
                    <span className="progress">
                      <i style={{ width: `${pct}%` }} />
                    </span>
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
      <Panel
        title="Today’s Traffic Activity"
        icon="chart"
        action={<span className="muted-label">Updated 2 min ago</span>}
      >
        <LineChart />
      </Panel>
    </>
  );
}

function LineChart() {
  return (
    <div className="line-chart">
      <div className="chart-y">
        <span>300</span>
        <span>200</span>
        <span>100</span>
        <span>0</span>
      </div>
      <div className="chart-area">
        <div className="grid-lines">
          <i />
          <i />
          <i />
          <i />
        </div>
        <svg viewBox="0 0 900 180" preserveAspectRatio="none">
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f63ed" stopOpacity=".24" />
              <stop offset="1" stopColor="#2f63ed" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 155 C80 148 110 90 175 112 S260 130 330 74 S430 52 500 88 S590 105 660 58 S760 32 900 56 L900 180 L0 180Z"
            fill="url(#area)"
          />
          <path
            d="M0 155 C80 148 110 90 175 112 S260 130 330 74 S430 52 500 88 S590 105 660 58 S760 32 900 56"
            fill="none"
            stroke="#2f63ed"
            strokeWidth="3"
          />
        </svg>
        <div className="chart-x">
          <span>6 AM</span>
          <span>9 AM</span>
          <span>12 PM</span>
          <span>3 PM</span>
          <span>6 PM</span>
          <span>9 PM</span>
        </div>
      </div>
    </div>
  );
}

function Toolbar({
  search,
  setSearch,
  placeholder = "Search records...",
  action,
  secondary = true,
}: {
  search: string;
  setSearch: (v: string) => void;
  placeholder?: string;
  action?: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <div className="toolbar">
      <label className="search-input">
        <Icon name="search" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={placeholder}
        />
        {search && (
          <button onClick={() => setSearch("")} aria-label="Clear search">
            <Icon name="close" size={14} />
          </button>
        )}
      </label>
      {secondary && (
        <>
          <select aria-label="Filter by status">
            <option>All statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <button className="sort-button">Name A – Z</button>
        </>
      )}
      <div className="toolbar-spacer" />
      {action}
    </div>
  );
}

function UsersPage({ openModal, signedIn }: { openModal: (s: string) => void; signedIn: boolean }) {
  const [search, setSearch] = useState("");
  const [pending, setPending] = useState([
    {
      name: "Patricia Lim",
      email: "patricia.lim@unc.edu.ph",
      department: "Campus Safety",
      date: "Nov 26, 2026",
    },
    {
      name: "Robert Villanueva",
      email: "robert.villanueva@unc.edu.ph",
      department: "Facilities Office",
      date: "Nov 27, 2026",
    },
  ]);
  const list = users.filter((u) =>
    `${u.name} ${u.email} ${u.dept}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <Panel
        title="All Campus Users"
        icon="users"
        action={
          <div className="panel-actions">
            <Button
              variant="secondary"
              icon="shield"
              onClick={() => openModal("Generate Admin Invite")}
              disabled={!signedIn}
              title={!signedIn ? "Sign in as an administrator to generate invites" : undefined}
            >
              Generate Admin Invite
            </Button>
            <Button
              icon="plus"
              onClick={() => openModal("Add User")}
              disabled={!signedIn}
              title={!signedIn ? "Sign in as an administrator to add users" : undefined}
            >
              Add User
            </Button>
          </div>
        }
      >
        <Toolbar
          search={search}
          setSearch={setSearch}
          action={
            <Button variant="secondary" icon="download">
              Export CSV
            </Button>
          }
        />
        <div className="data-table users-table">
          <div className="table-row table-head">
            <span>Name</span>
            <span>Email</span>
            <span>University ID</span>
            <span>Department</span>
            <span>Role</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {list.map((u) => (
            <div className="table-row" key={u.id}>
              <span className="person-cell">
                <i>{u.initials}</i>
                <strong>{u.name}</strong>
              </span>
              <span>{u.email}</span>
              <span>{u.id}</span>
              <span>{u.dept}</span>
              <span>
                <em className="role-pill">{u.role}</em>
              </span>
              <span>
                <Badge tone={u.status === "Active" ? "green" : "gray"}>{u.status}</Badge>
              </span>
              <span className="row-actions">
                <button onClick={() => openModal(`Edit ${u.name}`)} aria-label={`Edit ${u.name}`}>
                  <Icon name="edit" size={16} />
                </button>
                <button>
                  <Icon name="dots" size={17} />
                </button>
              </span>
            </div>
          ))}
        </div>
        <div className="table-footer">
          <span>
            Showing {list.length} of {users.length} records
          </span>
          <div>
            <button disabled>Previous</button>
            <button className="current">1</button>
            <button>Next</button>
          </div>
        </div>
      </Panel>
      <Panel
        title="Pending Administrator Approvals"
        icon="shield"
        action={<Badge tone={pending.length ? "amber" : "green"}>{pending.length} pending</Badge>}
      >
        <div className="data-table approval-table">
          <div className="table-row table-head">
            <span>Name</span>
            <span>Email</span>
            <span>Department</span>
            <span>Date Requested</span>
            <span>Actions</span>
          </div>
          {pending.map((request) => (
            <div className="table-row" key={request.email}>
              <strong>{request.name}</strong>
              <span>{request.email}</span>
              <span>{request.department}</span>
              <span>{request.date}</span>
              <span className="approval-actions">
                <button
                  className="approve"
                  disabled={!signedIn}
                  onClick={() => setPending(pending.filter((p) => p.email !== request.email))}
                >
                  Approve
                </button>
                <button
                  className="reject"
                  disabled={!signedIn}
                  onClick={() => setPending(pending.filter((p) => p.email !== request.email))}
                >
                  Reject
                </button>
              </span>
            </div>
          ))}
          {!pending.length && (
            <div className="empty-approvals">
              <Icon name="check" />
              <strong>All administrator requests have been reviewed.</strong>
            </div>
          )}
        </div>
      </Panel>
    </>
  );
}

function TrafficPage() {
  const [search, setSearch] = useState("");
  const filtered = zones.filter((z) => z.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <div className="mini-stat-grid">
        <article>
          <i className="green">
            <Icon name="check" />
          </i>
          <div>
            <span>Normal Conditions</span>
            <strong>2 zones</strong>
            <small>Free-flowing traffic</small>
          </div>
        </article>
        <article>
          <i className="amber">
            <Icon name="warning" />
          </i>
          <div>
            <span>Moderate Traffic</span>
            <strong>1 zone</strong>
            <small>Minor delays expected</small>
          </div>
        </article>
        <article>
          <i className="red">
            <Icon name="car" />
          </i>
          <div>
            <span>Heavy Traffic</span>
            <strong>1 zone</strong>
            <small>Action recommended</small>
          </div>
        </article>
        <article>
          <i className="blue">
            <Icon name="car" />
          </i>
          <div>
            <span>Vehicles Monitored</span>
            <strong>600</strong>
            <small>Across all zones</small>
          </div>
        </article>
      </div>
      <div className="split-grid traffic-summary">
        <Panel title="Traffic Flow Today" icon="chart">
          <LineChart />
        </Panel>
        <Panel title="Current Conditions" icon="traffic">
          <div className="condition-list">
            {zones.map((z) => (
              <div key={z.name}>
                <span className={`condition-dot ${z.status.toLowerCase()}`} />
                <p>
                  <strong>{z.name}</strong>
                  <small>{z.vehicles} vehicles monitored</small>
                </p>
                <Badge
                  tone={z.status === "Normal" ? "green" : z.status === "Moderate" ? "amber" : "red"}
                >
                  {z.status}
                </Badge>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Traffic Monitoring" icon="car" action={<Badge>Live data</Badge>}>
        <Toolbar search={search} setSearch={setSearch} />
        <div className="data-table traffic-table">
          <div className="table-row table-head">
            <span>Monitoring Zone</span>
            <span>Status</span>
            <span>Vehicles Today</span>
            <span>Average Speed</span>
            <span>24h Change</span>
            <span>Last Updated</span>
          </div>
          {filtered.map((z) => (
            <div className="table-row" key={z.name}>
              <strong>{z.name}</strong>
              <span>
                <Badge
                  tone={z.status === "Normal" ? "green" : z.status === "Moderate" ? "amber" : "red"}
                >
                  {z.status}
                </Badge>
              </span>
              <span>{z.vehicles}</span>
              <span>{z.speed}</span>
              <span className={z.change.startsWith("+") ? "red-text" : "green-text"}>
                {z.change}
              </span>
              <span>Just now</span>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}

function ParkingPage() {
  const [search, setSearch] = useState("");
  const total = parking.reduce((n, z) => n + z.capacity, 0),
    occupied = parking.reduce((n, z) => n + z.occupied, 0);
  return (
    <>
      <div className="parking-hero">
        <div>
          <span>Campus Parking Capacity</span>
          <strong>
            {occupied} <small>/ {total} spaces occupied</small>
          </strong>
          <div className="large-progress">
            <i style={{ width: `${(occupied / total) * 100}%` }} />
          </div>
          <p>
            <b>{total - occupied}</b> spaces currently available across campus
          </p>
        </div>
        <div
          className="occupancy-ring"
          style={{ "--percent": `${(occupied / total) * 100}%` } as React.CSSProperties}
        >
          <span>
            <strong>{Math.round((occupied / total) * 100)}%</strong>occupied
          </span>
        </div>
      </div>
      <div className="zone-card-grid">
        {parking.map((z) => {
          const pct = Math.round((z.occupied / z.capacity) * 100);
          return (
            <article className="zone-card" key={z.name}>
              <div>
                <i>
                  <Icon name="parking" />
                </i>
                <Badge tone={pct > 85 ? "red" : pct > 70 ? "amber" : "green"}>{z.status}</Badge>
              </div>
              <h3>{z.name}</h3>
              <p>
                <strong>{z.capacity - z.occupied}</strong> spaces available
              </p>
              <span className="progress">
                <i style={{ width: `${pct}%` }} />
              </span>
              <small>
                {z.occupied} occupied · {z.capacity} total
              </small>
            </article>
          );
        })}
      </div>
      <Panel title="Parking Records" icon="parking" action={<Button icon="plus">Add Zone</Button>}>
        <Toolbar search={search} setSearch={setSearch} />
        <div className="data-table parking-table">
          <div className="table-row table-head">
            <span>Parking Zone</span>
            <span>Capacity</span>
            <span>Occupied</span>
            <span>Available</span>
            <span>Occupancy</span>
            <span>Status</span>
          </div>
          {parking
            .filter((z) => z.name.toLowerCase().includes(search.toLowerCase()))
            .map((z) => {
              const pct = Math.round((z.occupied / z.capacity) * 100);
              return (
                <div className="table-row" key={z.name}>
                  <strong>{z.name}</strong>
                  <span>{z.capacity}</span>
                  <span>{z.occupied}</span>
                  <span>{z.capacity - z.occupied}</span>
                  <span className="occupancy-cell">
                    <span className="progress">
                      <i style={{ width: `${pct}%` }} />
                    </span>
                    {pct}%
                  </span>
                  <span>
                    <Badge tone={pct > 85 ? "red" : pct > 70 ? "amber" : "green"}>{z.status}</Badge>
                  </span>
                </div>
              );
            })}
        </div>
      </Panel>
    </>
  );
}

function SchedulesPage({ openModal }: { openModal: (s: string) => void }) {
  const [selected, setSelected] = useState(28);
  const days = Array.from({ length: 35 }, (_, i) => (i < 5 ? 26 + i : i - 4));
  return (
    <div className="schedule-layout">
      <Panel
        title="November 2026"
        icon="calendar"
        action={
          <div className="calendar-controls">
            <button>
              <Icon name="arrow" size={16} />
            </button>
            <button>Today</button>
            <button>
              <Icon name="arrow" size={16} />
            </button>
          </div>
        }
      >
        <div className="calendar-grid">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
            <b key={d}>{d}</b>
          ))}
          {days.map((d, i) => (
            <button
              key={i}
              className={`${d === selected ? "selected" : ""} ${i < 5 ? "other-month" : ""}`}
              onClick={() => setSelected(d)}
            >
              <span>{d}</span>
              {[7, 12, 18, 28].includes(d) && i > 4 && <i />}
            </button>
          ))}
        </div>
      </Panel>
      <Panel
        title="Upcoming Events"
        icon="clock"
        action={
          <Button icon="plus" onClick={() => openModal("Create Event")}>
            Create Event
          </Button>
        }
      >
        <div className="event-list">
          {events.map((e) => (
            <article key={e.name}>
              <div className="event-date">
                <strong>{e.date.split(" ")[1]}</strong>
                <span>{e.date.split(" ")[0]}</span>
              </div>
              <div className="event-copy">
                <h3>{e.name}</h3>
                <p>
                  <Icon name="pin" size={14} />
                  {e.place}
                </p>
                <p>
                  <Icon name="clock" size={14} />
                  {e.time}
                </p>
              </div>
              <Badge
                tone={e.impact === "High" ? "red" : e.impact === "Moderate" ? "amber" : "green"}
              >
                {e.impact} impact
              </Badge>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title="Schedule Overview" icon="schedules" className="schedule-table-panel">
        <div className="data-table event-table">
          <div className="table-row table-head">
            <span>Event</span>
            <span>Location</span>
            <span>Date & Time</span>
            <span>Traffic Impact</span>
            <span>Status</span>
          </div>
          {events.map((e) => (
            <div className="table-row" key={e.name}>
              <strong>{e.name}</strong>
              <span>{e.place}</span>
              <span>
                {e.date}, {e.time}
              </span>
              <span>
                <Badge
                  tone={e.impact === "High" ? "red" : e.impact === "Moderate" ? "amber" : "green"}
                >
                  {e.impact}
                </Badge>
              </span>
              <span>{e.status}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function NotificationsPage({ openModal }: { openModal: (s: string) => void }) {
  const [filter, setFilter] = useState("All");
  const [read, setRead] = useState<string[]>([]);
  const shown = notices.filter(
    (n) =>
      filter === "All" ||
      (filter === "Unread" && n.unread && !read.includes(n.title)) ||
      filter === n.type.split(" ")[0],
  );
  return (
    <div className="notifications-layout">
      <Panel
        title="Notification Center"
        icon="bell"
        action={
          <Button icon="plus" onClick={() => openModal("Send Notification")}>
            Create Notification
          </Button>
        }
      >
        <div className="notice-tabs">
          {["All", "Unread", "Traffic", "Parking", "System"].map((t) => (
            <button className={filter === t ? "active" : ""} onClick={() => setFilter(t)} key={t}>
              {t}
              {t === "Unread" && <b>2</b>}
            </button>
          ))}
          <button className="mark-read" onClick={() => setRead(notices.map((n) => n.title))}>
            Mark all as read
          </button>
        </div>
        <div className="notice-list">
          {shown.map((n) => (
            <article
              className={n.unread && !read.includes(n.title) ? "unread" : ""}
              key={n.title}
              onClick={() => setRead([...read, n.title])}
            >
              <span className={`notice-icon ${n.color}`}>
                <Icon name={n.icon} />
              </span>
              <div>
                <span>{n.type}</span>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
                <small>{n.time}</small>
              </div>
              {n.unread && !read.includes(n.title) && <i className="unread-dot" />}
              <button>
                <Icon name="dots" />
              </button>
            </article>
          ))}
        </div>
      </Panel>
      <aside className="notification-side">
        <div className="side-card">
          <span className="side-icon">
            <Icon name="bell" />
          </span>
          <strong>Notification summary</strong>
          <div>
            <span>Unread</span>
            <b>2</b>
          </div>
          <div>
            <span>Today</span>
            <b>3</b>
          </div>
          <div>
            <span>This week</span>
            <b>12</b>
          </div>
        </div>
        <div className="side-card">
          <strong>Preferences</strong>
          <p>Choose which alerts you want to receive.</p>
          <button>
            Manage preferences <Icon name="arrow" size={14} />
          </button>
        </div>
      </aside>
    </div>
  );
}

function ReportsPage() {
  const [range, setRange] = useState("Last 7 days");
  return (
    <>
      <div className="report-bar">
        <div>
          <button className="active">Overview</button>
          <button>Traffic</button>
          <button>Parking</button>
        </div>
        <label>
          <Icon name="calendar" />
          <select value={range} onChange={(e) => setRange(e.target.value)}>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This semester</option>
          </select>
        </label>
        <Button icon="download">Export report</Button>
      </div>
      <div className="report-stat-grid">
        <article>
          <span>Total Vehicles</span>
          <strong>11,842</strong>
          <small className="green-text">
            ↑ 8.4% <em>from previous period</em>
          </small>
        </article>
        <article>
          <span>Average Daily Traffic</span>
          <strong>1,692</strong>
          <small className="green-text">
            ↑ 3.2% <em>from previous period</em>
          </small>
        </article>
        <article>
          <span>Avg. Parking Occupancy</span>
          <strong>64.8%</strong>
          <small className="red-text">
            ↑ 5.1% <em>from previous period</em>
          </small>
        </article>
        <article>
          <span>Traffic Alerts</span>
          <strong>18</strong>
          <small className="green-text">
            ↓ 12.5% <em>from previous period</em>
          </small>
        </article>
      </div>
      <div className="split-grid report-charts">
        <Panel
          title="Traffic Volume"
          icon="chart"
          action={<span className="muted-label">{range}</span>}
        >
          <LineChart />
        </Panel>
        <Panel title="Parking Occupancy by Zone" icon="parking">
          <div className="bar-chart">
            {parking.map((z) => (
              <div key={z.name}>
                <span>{z.name.split("·")[0]}</span>
                <i>
                  <b style={{ width: `${(z.occupied / z.capacity) * 100}%` }} />
                </i>
                <strong>{Math.round((z.occupied / z.capacity) * 100)}%</strong>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="split-grid">
        <Panel title="Peak Traffic Hours" icon="clock">
          <div className="hour-bars">
            {[42, 58, 75, 94, 82, 66, 50].map((n, i) => (
              <div key={i}>
                <i style={{ height: `${n}%` }} className={i === 3 ? "peak" : ""} />
                <span>
                  {7 + i * 2}
                  {7 + i * 2 > 11 ? " PM" : " AM"}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title="Report Preview"
          icon="reports"
          action={
            <Button variant="secondary" icon="download">
              Download PDF
            </Button>
          }
        >
          <div className="report-preview">
            <div>
              <span>CF</span>
              <p>
                <strong>Campus Mobility Summary</strong>
                <small>November 20 – 27, 2026</small>
              </p>
            </div>
            <hr />
            <p>
              Overall campus traffic increased moderately this week, with the busiest period
              recorded between 11:00 AM and 1:00 PM. Parking availability remained stable across
              most zones.
            </p>
            <footer>
              <Badge>Operations stable</Badge>
              <span>Generated Nov 27, 2026</span>
            </footer>
          </div>
        </Panel>
      </div>
    </>
  );
}

function Toggle({ checked = true }: { checked?: boolean }) {
  const [on, setOn] = useState(checked);
  return (
    <button
      className={`toggle ${on ? "on" : ""}`}
      onClick={() => setOn(!on)}
      aria-label={on ? "Disable setting" : "Enable setting"}
    >
      <i />
    </button>
  );
}

function SettingsPage({ signedIn }: { signedIn: boolean }) {
  const [tab, setTab] = useState("General");
  return (
    <div className="settings-layout">
      <aside className="settings-nav">
        {["General", "Appearance", "Notifications", "Security", "System Information"].map(
          (t, i) => (
            <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
              <Icon name={(["settings", "sun", "bell", "shield", "chart"] as IconName[])[i]} />
              {t}
            </button>
          ),
        )}
      </aside>
      <div className="settings-content">
        {tab === "General" && (
          <>
            <Panel title="General Settings" icon="settings">
              <div className="settings-form">
                <label>
                  System name
                  <input defaultValue="UNC CampusFlow" />
                </label>
                <label>
                  Campus name
                  <input defaultValue="University of Nueva Caceres" />
                </label>
                <label>
                  Campus contact email
                  <input type="email" defaultValue="campusflow@unc.edu.ph" />
                </label>
                <div>
                  <label>
                    Time zone
                    <select>
                      <option>Asia/Manila (GMT+8)</option>
                    </select>
                  </label>
                  <label>
                    Date format
                    <select>
                      <option>MMM DD, YYYY</option>
                    </select>
                  </label>
                </div>
                <label>
                  System description
                  <textarea defaultValue="Campus Traffic and Parking Management System" />
                </label>
                <Button
                  disabled={!signedIn}
                  title={!signedIn ? "Sign in as an administrator to save changes" : undefined}
                >
                  Save Settings
                </Button>
              </div>
            </Panel>
            <Panel title="Campus Operations" icon="clock">
              <SettingRow title="Peak period" text="Default daily high-traffic period">
                <select>
                  <option>11:00 AM – 1:00 PM</option>
                </select>
              </SettingRow>
              <SettingRow title="Live data refresh" text="How often dashboard information updates">
                <select>
                  <option>Every 2 minutes</option>
                </select>
              </SettingRow>
            </Panel>
          </>
        )}
        {tab === "Appearance" && (
          <Panel title="Appearance Preferences" icon="sun">
            <div className="theme-options">
              <button className="selected">
                <i className="light-preview" />
                <strong>Light</strong>
                <span>Clean and bright</span>
              </button>
              <button>
                <i className="dark-preview" />
                <strong>Dark</strong>
                <span>Easy on the eyes</span>
              </button>
              <button>
                <i className="system-preview" />
                <strong>System</strong>
                <span>Match your device</span>
              </button>
            </div>
            <SettingRow title="Compact sidebar" text="Reduce spacing in the main navigation">
              <Toggle checked={false} />
            </SettingRow>
            <SettingRow title="Reduce motion" text="Minimize interface animation">
              <Toggle checked={false} />
            </SettingRow>
          </Panel>
        )}
        {tab === "Notifications" && (
          <Panel title="Notification Preferences" icon="bell">
            <SettingRow title="Traffic alerts" text="Heavy traffic and road condition updates">
              <Toggle />
            </SettingRow>
            <SettingRow title="Parking alerts" text="Full and nearly-full zone notifications">
              <Toggle />
            </SettingRow>
            <SettingRow title="Event reminders" text="Upcoming event and schedule alerts">
              <Toggle />
            </SettingRow>
            <SettingRow title="Weekly reports" text="Receive a weekly operations summary">
              <Toggle checked={false} />
            </SettingRow>
          </Panel>
        )}
        {tab === "Security" && (
          <Panel title="Security" icon="shield">
            <SettingRow
              title="Two-factor authentication"
              text="Add an additional layer of account security"
            >
              <Button variant="secondary">Configure</Button>
            </SettingRow>
            <SettingRow
              title="Session timeout"
              text="Automatically sign out inactive administrators"
            >
              <select>
                <option>30 minutes</option>
              </select>
            </SettingRow>
            <SettingRow title="Change password" text="Last changed 34 days ago">
              <Button variant="secondary">Update password</Button>
            </SettingRow>
          </Panel>
        )}
        {tab === "System Information" && (
          <Panel title="System Information" icon="chart">
            <div className="system-info">
              <p>
                <span>Product</span>
                <strong>UNC CampusFlow</strong>
              </p>
              <p>
                <span>Version</span>
                <strong>1.0.0</strong>
              </p>
              <p>
                <span>Environment</span>
                <Badge>Presentation prototype</Badge>
              </p>
              <p>
                <span>Data source</span>
                <strong>Static sample data</strong>
              </p>
              <p>
                <span>Last updated</span>
                <strong>November 27, 2026</strong>
              </p>
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}

function SettingRow({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="setting-row">
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
      {children}
    </div>
  );
}

function AdministratorPage({ signedIn, onSignIn }: { signedIn: boolean; onSignIn: () => void }) {
  const [editing, setEditing] = useState(false);
  if (!signedIn) {
    return (
      <div className="profile-layout guest-profile-layout">
        <aside className="profile-card">
          <div className="large-avatar">G</div>
          <h2>Guest Visitor</h2>
          <p>CampusFlow presentation access</p>
          <Badge>Read-only preview</Badge>
          <hr />
          <div className="guest-details">
            <span>
              <small>Email</small>
              Not provided
            </span>
            <span>
              <small>University ID</small>
              Not provided
            </span>
            <span>
              <small>Department</small>
              Not provided
            </span>
            <span>
              <small>Access</small>
              Sign in to manage your account
            </span>
          </div>
        </aside>
        <Panel title="Account & Safety Settings" icon="settings">
          <div className="account-links">
            <button onClick={onSignIn}>
              <Icon name="administrator" />
              <span>
                <strong>Sign In / Create Account</strong>
                <small>Access your campus account securely.</small>
              </span>
              <Icon name="arrow" />
            </button>
            <button>
              <Icon name="bell" />
              <span>
                <strong>Notification Settings</strong>
                <small>Choose which campus alerts you receive.</small>
              </span>
              <Icon name="arrow" />
            </button>
            <button>
              <Icon name="shield" />
              <span>
                <strong>Privacy & Security</strong>
                <small>Review CampusFlow privacy information.</small>
              </span>
              <Icon name="arrow" />
            </button>
          </div>
        </Panel>
      </div>
    );
  }
  return (
    <div className="profile-layout">
      <aside className="profile-card">
        <div className="large-avatar">AU</div>
        <h2>Alex Urbano</h2>
        <p>Campus Operations</p>
        <Badge>Administrator</Badge>
        <hr />
        <div>
          <span>
            <Icon name="mail" />
            alex.urbano@unc.edu.ph
          </span>
          <span>
            <Icon name="shield" />
            ADM-2026-001
          </span>
          <span>
            <Icon name="pin" />
            Campus Operations
          </span>
        </div>
      </aside>
      <div>
        <Panel
          title="Profile Details"
          icon="administrator"
          action={
            <Button variant="secondary" icon="edit" onClick={() => setEditing(!editing)}>
              {editing ? "Cancel" : "Edit profile"}
            </Button>
          }
        >
          <div className="profile-form">
            <label>
              Full name
              <input defaultValue="Alex Urbano" disabled={!editing} />
            </label>
            <label>
              Email address
              <input defaultValue="alex.urbano@unc.edu.ph" disabled={!editing} />
            </label>
            <div>
              <label>
                Role
                <input defaultValue="System Administrator" disabled />
              </label>
              <label>
                Department
                <input defaultValue="Campus Operations" disabled={!editing} />
              </label>
            </div>
            <label>
              University ID
              <input defaultValue="ADM-2026-001" disabled />
            </label>
            {editing && <Button>Save changes</Button>}
          </div>
        </Panel>
        <Panel title="Account & Access" icon="shield">
          <SettingRow title="Access" text="Full administrator access">
            <Badge>Administrator</Badge>
          </SettingRow>
          <SettingRow title="Password" text="Last changed 34 days ago">
            <Button variant="secondary">Change password</Button>
          </SettingRow>
          <SettingRow
            title="Two-factor authentication"
            text="Protect your account with an extra step"
          >
            <Toggle checked={false} />
          </SettingRow>
        </Panel>
        <Panel title="Recent Activity" icon="clock">
          <div className="activity-list">
            <p>
              <i>
                <Icon name="edit" />
              </i>
              <span>
                <strong>Updated parking zone capacity</strong>
                <small>Today at 9:42 AM</small>
              </span>
            </p>
            <p>
              <i>
                <Icon name="reports" />
              </i>
              <span>
                <strong>Exported weekly traffic report</strong>
                <small>Yesterday at 4:18 PM</small>
              </span>
            </p>
            <p>
              <i>
                <Icon name="bell" />
              </i>
              <span>
                <strong>Created traffic notification</strong>
                <small>Nov 25 at 2:06 PM</small>
              </span>
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}

type AuthView = "signin" | "student" | "administrator";

function AuthModal({
  initialView = "signin",
  close,
  onSignedIn,
}: {
  initialView?: AuthView;
  close: () => void;
  onSignedIn: () => void;
}) {
  const [view, setView] = useState<AuthView>(initialView);
  const [status, setStatus] = useState<"default" | "loading" | "success">("default");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState<Record<string, string | boolean>>({
    fullName: "",
    universityId: "",
    email: "",
    department: "",
    invite: "",
    password: "",
    confirmPassword: "",
    policy: false,
  });
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [close]);

  const update = (name: string, value: string | boolean) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const changeView = (next: AuthView) => {
    setView(next);
    setStatus("default");
    setErrors({});
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (view === "signin") {
      if (!values.email) next.email = "Email is required.";
      else if (!String(values.email).endsWith("@unc.edu.ph"))
        next.email = "Enter a valid UNC campus email.";
      if (!values.password) next.password = "Password is required.";
    } else {
      ["fullName", "universityId", "email", "department", "password", "confirmPassword"].forEach(
        (field) => {
          if (!values[field]) next[field] = "This field is required.";
        },
      );
      if (values.email && !String(values.email).endsWith("@unc.edu.ph"))
        next.email = "Campus email must end in @unc.edu.ph.";
      if (String(values.password).length > 0 && String(values.password).length < 8)
        next.password = "Use at least 8 characters.";
      if (values.password !== values.confirmPassword)
        next.confirmPassword = "Passwords do not match.";
      if (view === "administrator") {
        if (!values.invite) next.invite = "Admin invite code is required.";
        else if (values.invite !== "UNC-ADMIN-2026")
          next.invite = "This invite code is invalid or has expired.";
        if (!values.policy) next.policy = "You must accept the policy to continue.";
      }
    }
    setErrors(next);
    return !Object.keys(next).length;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    window.setTimeout(() => {
      if (view === "signin") {
        onSignedIn();
        close();
      } else {
        setStatus("success");
      }
    }, 850);
  };

  const strength = Math.min(
    4,
    (String(values.password).length >= 8 ? 1 : 0) +
      (/[A-Z]/.test(String(values.password)) ? 1 : 0) +
      (/[0-9]/.test(String(values.password)) ? 1 : 0) +
      (/[^A-Za-z0-9]/.test(String(values.password)) ? 1 : 0),
  );

  if (status === "success") {
    const admin = view === "administrator";
    return (
      <div className="modal-backdrop">
        <div
          className="modal auth-modal auth-success"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-success-title"
        >
          <span className="success-mark">
            <Icon name="check" size={28} />
          </span>
          <h2 id="auth-success-title">{admin ? "Registration submitted" : "Account created"}</h2>
          <p>
            {admin
              ? "Registration submitted. Your administrator account is pending verification."
              : "Your student account is ready. You can now sign in to CampusFlow."}
          </p>
          <Button onClick={() => changeView("signin")}>OK</Button>
        </div>
      </div>
    );
  }

  const title =
    view === "signin"
      ? "Welcome to CampusFlow"
      : view === "student"
        ? "Create your account"
        : "Administrator Registration";
  const description =
    view === "signin"
      ? "Use your campus email and password. New accounts have student access."
      : view === "student"
        ? "Join CampusFlow with your official UNC student details."
        : "Administrator accounts require an invite code issued by an authorized UNC administrator.";

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        className={`modal auth-modal ${view === "administrator" ? "auth-modal-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <div className="auth-modal-heading">
          <div>
            <h2 id="auth-title">{title}</h2>
            <p>{description}</p>
          </div>
          <button onClick={close} aria-label="Close authentication dialog">
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={submit} noValidate>
          {view !== "signin" && (
            <div className="form-grid">
              <AuthField label="Full Name" error={errors.fullName}>
                <input
                  autoFocus
                  value={String(values.fullName)}
                  onChange={(e) => update("fullName", e.target.value)}
                  aria-invalid={!!errors.fullName}
                />
              </AuthField>
              <AuthField label="University ID" error={errors.universityId}>
                <input
                  value={String(values.universityId)}
                  onChange={(e) => update("universityId", e.target.value)}
                  aria-invalid={!!errors.universityId}
                />
              </AuthField>
            </div>
          )}
          <AuthField label={view === "signin" ? "Email" : "Campus Email"} error={errors.email}>
            <input
              autoFocus={view === "signin"}
              type="email"
              placeholder={view === "signin" ? "" : "name@unc.edu.ph"}
              value={String(values.email)}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
            />
          </AuthField>
          {view !== "signin" && (
            <AuthField label="Department" error={errors.department}>
              <select
                value={String(values.department)}
                onChange={(e) => update("department", e.target.value)}
                aria-invalid={!!errors.department}
              >
                <option value="">Select a department</option>
                <option>College of Engineering</option>
                <option>Computer Studies</option>
                <option>Campus Operations</option>
                <option>Campus Safety</option>
                <option>Facilities Office</option>
              </select>
            </AuthField>
          )}
          {view === "administrator" && (
            <AuthField label="Admin Invite Code" error={errors.invite}>
              <input
                value={String(values.invite)}
                onChange={(e) => update("invite", e.target.value.toUpperCase())}
                placeholder="Enter your one-time code"
                aria-invalid={!!errors.invite}
              />
              <small className="prototype-hint">Presentation code: UNC-ADMIN-2026</small>
            </AuthField>
          )}
          <div className={view === "signin" ? "" : "form-grid"}>
            <AuthField label="Password" error={errors.password}>
              <input
                type="password"
                value={String(values.password)}
                onChange={(e) => update("password", e.target.value)}
                aria-invalid={!!errors.password}
              />
              {view === "administrator" && (
                <div
                  className="password-strength"
                  aria-label={`Password strength ${strength} of 4`}
                >
                  {[1, 2, 3, 4].map((level) => (
                    <i key={level} className={strength >= level ? "active" : ""} />
                  ))}
                  <span>{strength < 2 ? "Weak" : strength < 4 ? "Good" : "Strong"}</span>
                </div>
              )}
            </AuthField>
            {view !== "signin" && (
              <AuthField label="Confirm Password" error={errors.confirmPassword}>
                <input
                  type="password"
                  value={String(values.confirmPassword)}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  aria-invalid={!!errors.confirmPassword}
                />
              </AuthField>
            )}
          </div>
          {view === "student" && (
            <div className="auth-helper">
              <Icon name="shield" size={16} />
              New accounts have student access.
            </div>
          )}
          {view === "administrator" && (
            <label className="policy-check">
              <input
                type="checkbox"
                checked={Boolean(values.policy)}
                onChange={(e) => update("policy", e.target.checked)}
              />
              <span>
                I agree to the CampusFlow acceptable use and data privacy policy.
                {errors.policy && <small className="field-error">{errors.policy}</small>}
              </span>
            </label>
          )}
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" && <span className="loading-spinner" />}
            {status === "loading"
              ? "Please wait..."
              : view === "signin"
                ? "Sign In"
                : view === "student"
                  ? "Create Account"
                  : "Register as Administrator"}
          </Button>
          {view === "signin" ? (
            <div className="auth-links">
              <button type="button" onClick={() => changeView("student")}>
                New to CampusFlow? Create an account
              </button>
              <button
                type="button"
                className="admin-register-link"
                onClick={() => changeView("administrator")}
              >
                Administrator? Register with an invite code
              </button>
            </div>
          ) : (
            <button type="button" className="back-signin" onClick={() => changeView("signin")}>
              <Icon name="arrow" size={14} />
              Back to Sign In
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

function AuthField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="auth-field">
      <span>
        {label} <b aria-hidden="true">*</b>
      </span>
      {children}
      {error && (
        <small className="field-error" role="alert">
          {error}
        </small>
      )}
    </label>
  );
}

function InviteModal({ close }: { close: () => void }) {
  const [role, setRole] = useState("Administrator");
  const [expiry, setExpiry] = useState("24 hours");
  const [status, setStatus] = useState<"default" | "loading" | "success">("default");
  const code = "UNC-ADM-7K4P-92QX";
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [close]);

  const generate = () => {
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 650);
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal invite-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="invite-title"
      >
        <div className="modal-header">
          <div>
            <span className="modal-icon">
              <Icon name="shield" />
            </span>
            <div>
              <h2 id="invite-title">Generate Admin Invite</h2>
              <p>Create a secure, one-time registration code.</p>
            </div>
          </div>
          <button onClick={close} aria-label="Close invite dialog">
            <Icon name="close" />
          </button>
        </div>
        <div className="invite-content">
          <div className="form-grid">
            <label>
              Role
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option>Administrator</option>
                <option>Traffic Officer</option>
                <option>Parking Manager</option>
              </select>
            </label>
            <label>
              Expires in
              <select value={expiry} onChange={(e) => setExpiry(e.target.value)}>
                <option>24 hours</option>
                <option>3 days</option>
                <option>7 days</option>
              </select>
            </label>
          </div>
          {status === "success" && (
            <div className="generated-code" aria-live="polite">
              <span>One-time invite code</span>
              <div>
                <strong>{code}</strong>
                <Button variant="secondary" onClick={() => navigator.clipboard?.writeText(code)}>
                  Copy
                </Button>
              </div>
              <small>
                Valid for {expiry} · Assigned role: {role}
              </small>
            </div>
          )}
          <div className="modal-actions">
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button onClick={generate} disabled={status === "loading"}>
              {status === "loading" && <span className="loading-spinner" />}
              {status === "loading"
                ? "Generating..."
                : status === "success"
                  ? "Generate New Code"
                  : "Generate Invite"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Modal({ title, close }: { title: string; close: () => void }) {
  const isEvent = title === "Create Event",
    isNotice = title === "Send Notification",
    isEdit = title.startsWith("Edit");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    close();
  };
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [close]);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
          <div>
            <span className="modal-icon">
              <Icon name={isEvent ? "calendar" : isNotice ? "bell" : "users"} />
            </span>
            <div>
              <h2>{title}</h2>
              <p>
                {isEvent
                  ? "Add an event to the campus schedule."
                  : isNotice
                    ? "Share an update with campus users."
                    : isEdit
                      ? "Update this campus account."
                      : "Create a new campus account."}
              </p>
            </div>
          </div>
          <button onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={submit}>
          {isEvent ? (
            <>
              <label>
                Event name
                <input required placeholder="e.g. Campus Open Day" />
              </label>
              <div className="form-grid">
                <label>
                  Date
                  <input type="date" defaultValue="2026-12-15" />
                </label>
                <label>
                  Traffic impact
                  <select>
                    <option>Low</option>
                    <option>Moderate</option>
                    <option>High</option>
                  </select>
                </label>
              </div>
              <label>
                Location
                <input placeholder="Campus location" />
              </label>
              <div className="form-grid">
                <label>
                  Start time
                  <input type="time" defaultValue="09:00" />
                </label>
                <label>
                  End time
                  <input type="time" defaultValue="15:00" />
                </label>
              </div>
            </>
          ) : isNotice ? (
            <>
              <label>
                Notification title
                <input required placeholder="Enter a clear title" />
              </label>
              <label>
                Category
                <select>
                  <option>Traffic alert</option>
                  <option>Parking update</option>
                  <option>General announcement</option>
                </select>
              </label>
              <label>
                Message
                <textarea required placeholder="Write your notification message..." />
              </label>
              <label className="checkbox-label">
                <input type="checkbox" defaultChecked />
                Mark as priority notification
              </label>
            </>
          ) : (
            <>
              <div className="form-grid">
                <label>
                  First name
                  <input
                    required
                    defaultValue={isEdit ? title.split(" ")[1] : ""}
                    placeholder="First name"
                  />
                </label>
                <label>
                  Last name
                  <input
                    required
                    defaultValue={isEdit ? title.split(" ")[2] : ""}
                    placeholder="Last name"
                  />
                </label>
              </div>
              <label>
                Email address
                <input type="email" required placeholder="name@unc.edu.ph" />
              </label>
              <div className="form-grid">
                <label>
                  University ID
                  <input placeholder="e.g. 2026-00123" />
                </label>
                <label>
                  Role
                  <select>
                    <option>Student</option>
                    <option>Faculty</option>
                    <option>Staff</option>
                  </select>
                </label>
              </div>
              <label>
                Department
                <input placeholder="Select or enter department" />
              </label>
            </>
          )}
          <div className="modal-actions">
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit">
              {isEdit
                ? "Save changes"
                : isEvent
                  ? "Create event"
                  : isNotice
                    ? "Send notification"
                    : "Add user"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const content = useMemo(() => {
    if (page === "dashboard") return <Dashboard setPage={setPage} openModal={setModal} />;
    if (page === "users") return <UsersPage openModal={setModal} signedIn={signedIn} />;
    if (page === "traffic") return <TrafficPage />;
    if (page === "parking") return <ParkingPage />;
    if (page === "schedules") return <SchedulesPage openModal={setModal} />;
    if (page === "notifications") return <NotificationsPage openModal={setModal} />;
    if (page === "reports") return <ReportsPage />;
    if (page === "settings") return <SettingsPage signedIn={signedIn} />;
    return <AdministratorPage signedIn={signedIn} onSignIn={() => setAuthOpen(true)} />;
  }, [page, signedIn]);
  const handleAuthAction = () => {
    if (signedIn) {
      setSignedIn(false);
      setPage("administrator");
    } else {
      setAuthOpen(true);
    }
    setSidebarOpen(false);
  };
  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        setPage={setPage}
        open={sidebarOpen}
        close={() => setSidebarOpen(false)}
        signedIn={signedIn}
        onAuth={handleAuthAction}
      />
      <main className="main-content">
        <Header
          page={page}
          onMenu={() => setSidebarOpen(true)}
          setPage={setPage}
          signedIn={signedIn}
          onSignIn={handleAuthAction}
        />
        <div className="page-content">{content}</div>
        <footer className="app-footer">
          <div>
            <span className="footer-logo">
              <Icon name="car" />
            </span>
            <p>
              <strong>Keeping UNC Moving Forward</strong>
              <small>Smarter traffic, simpler parking, and a safer campus for everyone.</small>
            </p>
          </div>
          <span>
            <i />
            CampusFlow prototype · Frontend only
          </span>
        </footer>
      </main>
      {modal === "Generate Admin Invite" ? (
        <InviteModal close={() => setModal("")} />
      ) : (
        modal && <Modal title={modal} close={() => setModal("")} />
      )}
      {authOpen && (
        <AuthModal
          close={() => setAuthOpen(false)}
          onSignedIn={() => {
            setSignedIn(true);
            setPage("administrator");
          }}
        />
      )}
    </div>
  );
}
