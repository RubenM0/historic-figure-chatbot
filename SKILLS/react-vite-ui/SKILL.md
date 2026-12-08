---
name: react-vite-ui
description: >
  Use this whenever creating or editing a React user interface in a Vite app:
  components, JSX, TSX, CSS, layout, pages, or styling. Use it for this
  assignment and for later webapps, even if the user only says "the page",
  "the component", or "the frontend". Do not use it for backends, API servers,
  or sites that are not React.
---

# React Vite UI

Build the interface the project already has. Read the nearby code before writing new code, and leave unrelated UI alone.

## Before editing

1. Read `package.json` and the component you are changing, plus its CSS.
2. Stay in the language the project already uses. Write `.jsx` when the app is JSX. Write TypeScript only when the project already has `.tsx` files.
3. If a task needs a new dependency, a router, or a backend, stop and say so. Do not add it yourself.

## Components

- Use function components. Match the naming, imports, and quotes of the file you are editing.
- Keep a component and its CSS next to each other, and import that CSS from the component, unless the project already uses another styling system such as CSS modules or Tailwind.
- Wire a new component in from the existing parent. Do not create a new entry point.
- Do not rewrite a component to change code you were not asked to change.

## Styles

- Reuse CSS variables and fonts already defined in the project. Add a new variable only when an existing one does not fit.
- Do not introduce a design system, a CSS framework, or a second font unless asked.
- In Vite, files in `public/` are served from `/`. A background at `public/hero.jpg` is `/hero.jpg`, not `/public/hero.jpg`.

## Boundaries

- Do not edit `package.json`, lockfiles, or Vite config for a component or style change.
- Do not invent an API. If a contract file exists, follow it. If the task needs a new request or response shape, stop and name the decision that is missing.
- Prefer a real button or input with a label over a clickable `div`. Use the button type that matches the form. Let Enter submit a single-line composer.
- Comment only when the reason is not obvious from the code. Do not narrate what a line does.

## Check

After JSX, TSX, or CSS changes, run the project's lint script if it has one. Run that command by itself. Say which files changed, and say what you left undone because it was outside the UI.
