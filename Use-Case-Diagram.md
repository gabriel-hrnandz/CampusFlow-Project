# CampusFlow – Use Case Diagram

This document shows who uses CampusFlow and what each user can do.
The diagram is written in Mermaid and renders automatically on GitHub.

---

## 1. Actors

| Actor | Description |
| --- | --- |
| **Guest Visitor** | Anyone opening the prototype without signing in. Has a read-only preview. |
| **Student** | A campus user who creates an account with a UNC email. New accounts have student access. |
| **Administrator** | A campus staff member who registers with an invite code and manages the system. |

---

## 2. Use Case Diagram

Rounded boxes are use cases. Actors are on the outside. An Administrator can
do everything a Guest Visitor can do, plus the administrator tasks.

```mermaid
flowchart LR
    G(["Guest Visitor"])
    S(["Student"])
    A(["Administrator"])

    subgraph SYS["CampusFlow System"]
        direction TB

        subgraph VIEW["View information"]
            UC1(["View dashboard"])
            UC2(["View traffic conditions"])
            UC3(["View parking availability"])
            UC4(["View schedules and events"])
            UC5(["View notifications"])
            UC6(["View reports and analytics"])
        end

        subgraph ACC["Account"]
            UC7(["Sign in"])
            UC8(["Create student account"])
            UC9(["Register administrator account"])
        end

        subgraph MGT["Manage the system"]
            UC10(["Manage users<br/>add, search, filter, export CSV"])
            UC11(["Generate admin invite"])
            UC12(["Manage parking zones"])
            UC13(["Create event"])
            UC14(["Send notification"])
            UC15(["Export report"])
            UC16(["Update system settings"])
            UC17(["Approve or reject administrator requests"])
        end
    end

    G --- UC1
    G --- UC2
    G --- UC3
    G --- UC4
    G --- UC5
    G --- UC6
    G --- UC7
    G --- UC8
    G --- UC9

    S --- UC7
    S --- UC1
    S --- UC2
    S --- UC3
    S --- UC4
    S --- UC5

    A --- UC7
    A --- UC9
    A --- UC10
    A --- UC11
    A --- UC12
    A --- UC13
    A --- UC14
    A --- UC15
    A --- UC16
    A --- UC17
    A -.->|"also does everything a guest can"| G

    UC9 -.->|"requires"| UC11
```

---

## 3. Use Case Descriptions

| ID | Use Case | Actor | Description |
| --- | --- | --- | --- |
| UC-01 | View dashboard | Guest, Student, Administrator | See campus totals, current traffic, parking occupancy, peak period, and active alerts. |
| UC-02 | View traffic conditions | Guest, Student, Administrator | See zone status (Normal, Moderate, Heavy) and the traffic flow chart. |
| UC-03 | View parking availability | Guest, Student, Administrator | See occupied and available spaces for each parking zone. |
| UC-04 | View schedules and events | Guest, Student, Administrator | See the calendar and upcoming events with traffic impact levels. |
| UC-05 | View notifications | Guest, Student, Administrator | Read traffic alerts, parking updates, and event reminders. |
| UC-06 | View reports and analytics | Guest, Student, Administrator | See summary metrics and charts for a selected date range. |
| UC-07 | Sign in | Guest, Student, Administrator | Enter a campus email and password to sign in. |
| UC-08 | Create student account | Guest | Register with name, University ID, campus email, department, and password. |
| UC-09 | Register administrator account | Guest, Administrator | Register with the same details plus a valid invite code. The account stays pending verification. |
| UC-10 | Manage users | Administrator | Add users, search records, filter by status, sort, and export a CSV file. |
| UC-11 | Generate admin invite | Administrator | Create a one-time invite code for a new administrator. |
| UC-12 | Manage parking zones | Administrator | Review zone occupancy and use the Add Zone button on Parking Management. |
| UC-13 | Create event | Administrator | Add a campus event with its expected traffic impact. |
| UC-14 | Send notification | Administrator | Create a notification for campus users. |
| UC-15 | Export report | Administrator | Download the current report. |
| UC-16 | Update system settings | Administrator | Change general system settings and save the changes. |
| UC-17 | Approve or reject administrator requests | Administrator | Review the Pending Administrator Approvals list on User Management. |

> [!NOTE]
> This diagram shows the intended roles of the design. In the current
> prototype, only some actions are disabled for guests: Add User and
> Generate Admin Invite on User Management, row actions, Approve / Reject,
> and saving System Settings. The Dashboard quick actions (Add User, Create
> Event, Send Notification) and the Create Event and Create Notification
> buttons open dialogs for everyone. Any sign-in, including a student
> account, opens the same signed-in administrator view because the
> prototype has no backend.

---

**Project Name:** CampusFlow

**Document Type:** Use Case Diagram

**Project Status:** Academic Prototype
