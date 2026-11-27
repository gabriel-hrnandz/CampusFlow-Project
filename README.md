# CampusFlow – Project Assets

Images, icons, and other design assets used by the CampusFlow prototype.

## Folder Structure

```text
Project-Assets/
├── images/
│   ├── campusflow-logo.svg    Full logo with name and tagline
│   ├── campusflow-mark.svg    Green "P" mark only
│   └── favicon.png            Browser tab icon (96 x 96), same file used by the prototype
├── icons/                     24 x 24 line icons, one per navigation item
│   ├── dashboard.svg
│   ├── user-management.svg
│   ├── traffic-management.svg
│   ├── parking-management.svg
│   ├── schedules-and-events.svg
│   ├── notifications.svg
│   ├── reports-and-analytics.svg
│   ├── system-settings.svg
│   ├── administrator-profile.svg
│   └── sign-in.svg
└── design-assets/
    ├── color-palette.svg      Visual swatches of the brand colors
    └── design-tokens.css      Colors and font as CSS custom properties
```

## Usage Notes

- **Icons** use `stroke="currentColor"`, so they take the text color of
  the element they are placed in.
- **Colors and font** come from `CampusFlow Prototype/src/index.css`.
  The font is Inter, with Arial and sans-serif as fallbacks.
- **`favicon.png`** is a copy of `CampusFlow Prototype/public/favicon.png`.
  The prototype itself still loads its own copy.
- The logo and icons are simple redrawn versions made for documentation.
  The prototype's own icon set lives inside `CampusFlow Prototype/src/App.tsx`,
  so small differences are expected.

> [!NOTE]
> If you have the original logo or exported assets from Figma, replace the
> files in this folder with them and keep the same file names.

---

**Project Name:** CampusFlow

**Document Type:** Project Assets Index

**Project Status:** Academic Prototype
