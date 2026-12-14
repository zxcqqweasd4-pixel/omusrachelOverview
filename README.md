# My Lab 1 Project

## Lab 1 answers

1. In Next.js 16, `params` is asynchronous, so we await it before reading values such as a route's slug.
2. `loading.tsx` appears while a route is loading. `error.tsx` appears when rendering that route throws an error.
3. `error.tsx` starts with `"use client"` because Next.js error boundaries need client-side behavior for recovery actions such as the Try again button.

## Searchable Projects page

1. `app/projects/search.tsx`, `app/projects/[slug]/favorite-button.tsx`, and `app/projects/error.tsx` are Client Components. The search box and Favorite button need state and event handlers, while the error boundary needs client-side recovery behavior.
2. The `/projects` page does not need client-side state or browser APIs; it reads the project data and renders the page on the server, keeping client JavaScript limited to the interactive search.
3. The server page imports the project data and passes it to `ProjectSearch` as a serializable `projects` prop. The search component filters that data as the user types and links each result to its project page.
