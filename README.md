# Portfolio Website — React (Props & Component Reusability)

## Overview
This is Day 2 of converting my portfolio website into React. Yesterday I broke the page into components. Today's task was to make those components reusable by passing data through **props** instead of hardcoding content inside each component.

## Topics Covered
- Props
- Passing data between components
- Component reusability
- Clean project structure

## What Changed Today
- Created a `data.js` file that holds all portfolio content (nav links, hero text, skills, projects, contact info, footer info) in one place.
- Updated every section component to receive its content through props instead of defining it internally:
  - `Navbar` → receives `links`
  - `Hero` → receives `eyebrow`, `title`, `description`
  - `Skills` → receives `skills` array + `learning` array
  - `Projects` → receives `projects` array
  - `Contact` → receives `intro`, `email`, `campus`, `regNo`
  - `Footer` → receives `name`, `regNo`, `campus`, `campusLine2`
- Created two new reusable components:
  - `Button` — handles all buttons/links across the site with a `variant` prop
  - `SectionTitle` — handles the repeated section heading pattern (eyebrow + title)
- `App.jsx` is now the single place where data from `data.js` gets connected to components via props.

## Project Structure
