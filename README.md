# BotLeague — India's Ultimate Robotics Arena

BotLeague is a premium, modern, responsive landing page built with React, TypeScript, and Tailwind CSS. It serves as a digital portal for competitive robotics in India, outlining sports categories, competition disciplines, player journeys, and an ecosystem registration system.

## 🚀 Technology Stack

- **Framework**: React 19 (using Vite as the build tool and development server)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite (with support for Hot Module Replacement and TypeScript path compilation)

---

## 🛠️ Project Structure & Features

The project is structured as a single-page application (SPA) with sectioned modules and global helper components:

### 1. Navigation & Layout
- **Header (`src/components/Header.tsx`)**
  - Sticky layout that transitions opacity and shadow upon scrolling.
  - Desktop navigation items: **Events**, **Programs**, **Community**, and **Ranks** with custom hover animation underlines.
  - Mobile drawer menu triggered by a hamburger button which closes automatically upon navigation clicks.
  - **Login** button (displays a demo notice toast).
  - **Register Now** primary call-to-action button that scrolls smoothly to the **Join the Ecosystem** section.
- **Footer (`src/components/Footer.tsx`)**
  - **Sponsors & Partners**: Features an interactive grid of educational and industrial institutions (NIT Delhi, IIT Bombay, NIT Silchar, Indian BIT, Robo Company, Robo Co Global) that trigger info toasts when clicked.
  - **Quick Links**: Duplicate smooth-scroll links (Home, Events, Programs, Community, Ranks) targeting specific sections.
  - **Social Links**: Social icon buttons linking to YouTube, Twitter, LinkedIn, and GitHub.
  - Copyright and credit details.

### 2. Core Notification System
- **Toast System (`src/components/Toast.tsx`)**
  - A context-based React toast notification system (`ToastProvider` and `useToast` hook).
  - Manages a visual stack of bottom-right floating notifications.
  - Supports three styled states:
    - `success` (Emerald green container, checkmark icon)
    - `error` (Rose red container, warning icon)
    - `info` (Dark grey container, blue-hued info icon)
  - Features slide-in animation, automatic auto-dismiss after 4 seconds, and a manual close button.

### 3. Page Sections (`src/sections/`)
- **Hero Section (`src/sections/Hero.tsx`)**
  - Massive banner header showcasing brand typography and overlay gradients.
  - Pulsing live-status banner highlighting the "Bengaluru Regionals" event with a clickable mock "Watch Live" link.
  - "Create Account" primary action button (triggers informational demo toast).
  - "Explore Events" button which smoothly scrolls to the Competitions section.
- **Competitions & Events (`src/sections/Competitions.tsx`)**
  - **Live Now**: Features an interactive tree/bracket visualization for the "Bengaluru Regionals" with Team Alpha, Team Beta, Team Gamma, and Team Delta match nodes, a pulsing "Match Live" tag, and a "Tune In Live" button.
  - **Upcoming**: Lists upcoming tournaments in Mumbai and Delhi inside custom detail cards (displaying Date, Location, and Category) with individual "Register Now" buttons.
  - **Past Results**: A listing of completed tournaments (Bengaluru Regionals, Pune Showdown, Kolkata Qualifiers, National Finals 2025) with detailed champion names and hover-translate chevron icons.
  - **Mobile Filter Tabs**: An interactive tab filter bar visible only on mobile/tablet viewports to toggle the view between *Live Now*, *Upcoming*, and *Past Results*.
- **User Journey (`src/sections/UserJourney.tsx`)**
  - Visual timeline ("Your Path to the League") guiding users through 4 distinct steps:
    1. **Step 1: Build Your Team** (Assemble your crew of engineers, designers, and programmers)
    2. **Step 2: Compete Across India** (Register for regional matches and climb through local brackets)
    3. **Step 3: Earn National Ranking** (Gain points from every victory to establish your official rank)
    4. **Step 4: Join the League** (Qualify for the national championship and professional arena)
  - Styled with circular node indicators, Lucide icons, step badge callouts, and responsive connecting lines.
- **About (`src/sections/About.tsx`)**
  - Introduces the four foundational pillars of BotLeague:
    1. **Structured Events** (From one-off local qualifiers to a year-round national competitive sports season)
    2. **Digital Identity** (Your professional robotics legacy tracked and logged on digital leaderboards)
    3. **National Ranking** (Benchmarking mechanical, electrical, and coding skills)
    4. **Career Pathway** (Bridging the gap between arena victories and top-tier hardware/software industry placements)
  - Includes a styled preview container hosting a robot athlete visual.
- **Categories (`src/sections/Categories.tsx`)**
  - Showcases 4 age/skill categories inside border-glowing glassmorphic cards:
    - **Mini Makers** (with special default border-glow-yellow highlight)
    - **Junior Innovators**
    - **Young Engineers**
    - **Robo Minds**
  - Each card includes a "Learn More" button that triggers a toast alert.
- **Sports Disciplines (`src/sections/Sports.tsx`)**
  - A layout grid highlighting 6 distinct competition formats:
    1. Robo Race
    2. Line Follower
    3. RC Racing
    4. FPV Drone Racing & Aeromodelling
    5. Robo Hockey
    6. Robo War
  - Clicking any discipline card displays a demo guidelines notification toast.
  - Displays a robotic athlete character graphic overlay on wide screen widths.
- **Ecosystem Advantage (`src/sections/Ecosystem.tsx`)**
  - Highlights four core values: **National Recognition**, **Fair Judging**, **Career Ops**, and **High-Energy Eco** using checkmark vectors alongside a detailed mockup illustration.
- **Join the Ecosystem Form (`src/sections/JoinEcosystem.tsx`)**
  - Contains three roles-based registration forms: **Become a Judge**, **Volunteer**, and **Community Member**.
  - **Inputs collected**: Full Name, Location, and Role-specific options (e.g. Specialty Area or Experience Level).
  - **Features**:
    - Complete form input validation showing error styles and inline notifications.
    - Simulated form processing with button loading states ("Signing Up...") lasting 1.5 seconds.
    - Success feedback notifying successful registration inside a toast.
    - Automatic form reset upon submission.

---

## ⚙️ Development & Scripts

### Getting Started

Install the project dependencies:
```bash
npm install
```

### Available Scripts

#### 1. Run the Development Server
Starts the Vite dev server with Hot Module Replacement (HMR) enabled:
```bash
npm run dev
```

#### 2. Build for Production
Compiles TypeScript types and builds the optimized production assets inside the `/dist` directory:
```bash
npm run build
```

#### 3. Lint Source Code
Lints source code files using ESLint rules defined in `eslint.config.js`:
```bash
npm run lint
```

#### 4. Preview the Production Build
Starts a local server to preview the built production bundle:
```bash
npm run preview
```
