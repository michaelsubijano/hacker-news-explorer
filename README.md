# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.




Description:
Nuxt 4 web application that allows users to explore Hacker News stories using the Hacker News API.


Architectural Choices
- Nuxt 4 & Composition API: Utilizes the latest version of Nuxt with the modern, flexible, and type-safe Composition API for all component logic.
- TypeScript: Ensures type safety for all API interactions and component props, reducing runtime errors and improving developer experience.
- File-Based Routing: Leverages Nuxt's powerful file-based routing with the /pages directory. The dynamic route pages/story/[id].vue is used for story detail views.
- Composables (/composables): API logic is encapsulated within useHackerNews.ts. This makes the data-fetching logic reusable, testable, and auto-imported across the application.
- SCSS with Variables: Styling is handled with SCSS for better organization and maintainability, using CSS variables for theming. No external CSS frameworks are used, per requirements.


Performance:
- useAsyncData with { lazy: true } is used to fetch data on the client-side without blocking navigation, improving the user's perceived performance.
- Data fetching is done on demand, ensuring only necessary API calls are made.

Accessibility (WCAG 2.1 AA):
- Semantic HTML (<header>, <article>, <main>) is used.
- aria-label attributes are added to interactive elements for screen reader clarity.
- Focus states are clearly defined in the global CSS for keyboard navigation.