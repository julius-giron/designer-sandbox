# Brand Mentality - Design Preview

This is a standalone design preview package for sharing with designers. It contains the core UI pages with mock data, no backend/API dependencies.

## Pages Included

1. **Home** (`/`) - Main dashboard with dark theme, AI search bar, action cards
2. **Login** (`/login`) - Authentication page with Google OAuth and form
3. **Brand Profiles** (`/brand-profiles`) - List view following the editorial design pattern

## Quick Start

### Option 1: CodeSandbox (Recommended)

1. Go to [codesandbox.io](https://codesandbox.io)
2. Click "Import Project"
3. Drag this entire folder into the upload area
4. Wait for dependencies to install
5. Share the generated URL with your designer

### Option 2: StackBlitz

1. Go to [stackblitz.com](https://stackblitz.com)
2. Click "Open a project"
3. Upload this folder
4. Share the URL

### Option 3: Local Development

```bash
npm install
npm start
```

## Design System

- **Primary Color**: `#0077B6` (Sightly Blue)
- **Font**: Inter (loaded from Google Fonts)
- **Dark Theme**: Home page uses glassmorphism effects
- **Light Theme**: Brand Profiles uses minimal editorial style

## Navigation

A floating nav bar at the bottom lets you switch between pages for easy review.

## What's NOT Included

- No API calls
- No authentication logic
- No state management (Redux, etc.)
- No backend dependencies

This is purely for visual/UI review.
