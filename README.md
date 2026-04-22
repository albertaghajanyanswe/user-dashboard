# User Dashboard

User dashboard SPA built with React 19, TypeScript 5, Tailwind CSS v4, and ShadcnUI.

## Tech Stack

- **React 19** — UI library
- **TypeScript 5** — strict typing throughout, no `any`
- **Tailwind CSS v4** — styling
- **ShadcnUI** — Component libraries
- **Axios** — HTTP client
- **Lucide React** — icon set
- **ESLint** — linting with strict TypeScript rules
- **Prettier** — code formatting
- **Vite 6** — build tool

## Features

- UserList with avatar, name, email, phone, location, etc.
- Search user by name
- Pagination for Users List
- Skeleton loading states
- Error boundary with readable messages

## Getting Started

### Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager
- **Git** for cloning the repository

You can check your versions by running:

```bash
node --version
npm --version
```

### Installation

1. **Clone the repository:**

```bash
git clone https://github.com/albertaghajanyanswe/user-dashboard.git
cd user-dashboard
```

2. **Install dependencies:**

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

**Available scripts:**

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint for code quality checks
npm run lint:fix # Auto-fix ESLint issues
npm run format   # Format code with Prettier
```

### Environment Variables

The app uses DummyJSON API by default. To use a different API endpoint, create a `.env` file:

```bash
VITE_API_URL=https://your-api-endpoint.com
```

### Building for Production

```bash
npm run build
npm run preview
```

The built files will be in the `dist/` directory.

## Screenshots & Demo

### Main Dashboard

![User Dashboard Main View](./screenshots/dashboard.png)
_The main dashboard showing user cards with pagination and search functionality._

### Search Functionality

![Search Feature](./screenshots/search.png)
_Real-time search with debounced input - type to find users instantly._

### Pagination

![Pagination Controls](./screenshots/pagination.png)
_Clean pagination controls showing current page and total pages._

### Loading States

![Skeleton Loading](./screenshots/search.png)
_Skeleton loading states provide smooth user experience during data fetching._

### Mobile Responsive

![Mobile View](./screenshots/mobile.png)
_Fully responsive design that works perfectly on mobile devices._

## Features Demo

### Real-time Search

- Type in the search box to instantly filter users by name
- Debounced input (500ms delay) for optimal performance
- Search resets pagination to page 1 automatically

### Smart Pagination

- 12 users per page for optimal loading speed
- Page controls with previous/next buttons
- Shows total pages and current position

### Performance Features

- Skeleton loading states during data fetch
- Request cancellation prevents race conditions

### Modern UI/UX

- Clean, accessible design with ShadcnUI components
- Dark theme with consistent color scheme
- Responsive layout for all screen sizes

## Project Structure

```
├── src
│   ├── api
│   │   ├── apiClient.ts            # Axios API client
│   │   ├── api.helper.ts           # Axios API helper functions
│   │   └── services                # Api services
│   │       └── users.ts
│   ├── pages                       # Page components
│   │   ├── UsersListPage           # User List page component
│   ├── components
│   │   ├── custom                  # Custom component
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── UserCardSkeleton.tsx
│   │   │   ├── UserCard.tsx
│   │   │   └── UserList.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── ui                     # ShadcnUI components
│   │       ├── Avatar.tsx
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       └── Input.tsx
├── hooks/
│   ├── useDebounce.ts             # Generic debounce hook
│   └── useUsers.ts                # Data fetching and pagination logic
├── lib/
│   └── utils.ts                   # cn() utility
├── types/
│   └── user.ts                    # API response types
├── App.tsx                        # Root component
├── index.css                      # Tailwind v4 + CSS variables
└── main.tsx                       # Entry point
```

## Generate new components

`npx shadcn@latest add <component_name>`

## Architecture & Design Decisions

### Data Fetching & State Management (`useUsers` hook)

**Why custom hook instead of external state management (Redux, Zustand)?**

- The app has a single data domain (users) with predictable state flow
- External libraries add unnecessary complexity for this scope
- React's built-in hooks (`useState`, `useCallback`, `useEffect`) are sufficient
- Easier to test and debug compared to global state solutions

**Request cancellation with `AbortController`**

- Prevents race conditions when rapid search/pagination changes occur
- Ignores responses from outdated requests (e.g., user types quickly)
- Improves perceived performance by avoiding unnecessary state updates
- Properly handles cleanup on component unmount

**Automatic page reset on search**

- When user searches, pagination resets to page 1 (`currentPage = 1`)
- Provides better UX: search results always start from the beginning

### Debouncing (`useDebounce` hook)

**Why debounce search input?**

- Reduces API calls significantly (e.g., 10 keystrokes = 1 API call instead of 10)
- Implemented as a generic hook for reusability across the app
- Cleanup function prevents memory leaks by clearing timers on unmount

### Component Architecture

**Separation of concerns:**

- `useUsers` + `useDebounce` — pure data layer (no UI)
- `SearchBar` — handles input interaction
- `UserList` + `UserCard` — render data
- `Pagination` — controls pagination state
- `ErrorBoundary` — catches rendering errors without breaking entire app

**Why skeleton loading states?**

- Provides visual feedback during data fetching
- Improves perceived performance (feels faster)
- Better UX than spinner or blank state

**Error handling strategy:**

- `ErrorBoundary` catches rendering errors (prevents white screen)
- `ErrorMessage` component displays API errors to users

### API Layer

**Axios client abstraction (`apiClient.ts`)**

- Centralized configuration for base URL and headers
- Environment variable support (`VITE_API_URL`)
- Easy to add interceptors for authentication, logging, etc.
- Services layer (`users.ts`) exposes domain-specific methods

**Configurable pagination:**

- `PAGE_LIMIT = 12` ensures consistent page size (in each row showed 4 card item)

### Why Pagination?

**Performance benefits:**

- Loads only 12 users per page instead of potentially hundreds/thousands
- Faster initial page load (smaller DOM, quicker rendering)
- Reduced memory usage in browser
- Lower bandwidth consumption for users with slow connections

**User experience benefits:**

- Prevents overwhelming users with too much information at once
- Enables deep linking to specific pages (better for sharing/bookmarking)

**Scalability considerations:**

- API can handle large datasets efficiently
- Frontend remains responsive regardless of total user count
- Easy to implement server-side pagination (API already supports it)

### Why Search Input?

**Findability improvements:**

- Users can quickly locate specific users by name
- Reduces time spent scrolling through pages
- Essential for datasets with more than 20-30 items

**Performance optimization:**

- Debounced search (500ms delay) prevents excessive API calls
- Server-side search offloads filtering to the API
- Combined with pagination for efficient large dataset handling

**User expectations:**

- Standard feature in modern web applications
- Users expect to be able to search/filter content
- Improves accessibility for users with different browsing patterns

**Technical implementation benefits:**

- Demonstrates proper state management (search + pagination)
- Shows request cancellation to prevent race conditions
- Illustrates debouncing for better API efficiency

### Styling Approach

**Tailwind CSS v4 + CSS Variables**

- Utility-first CSS reduces custom CSS files
- CSS variables enable theme consistency (`--background`, `--dark-1`, etc.)

**ShadcnUI components**

- Pre-built, accessible components (Button, Input, Badge)
- Owned copy of components (not a dependency)
- Easy to customize with Tailwind classes

### TypeScript Strategy

**Strict typing, no `any`**

- Prevents runtime errors during development
- Catches mistakes early
- Response types from API (`UsersResponse`, `User`) ensure data validation

## API

Uses [DummyJSON](https://dummyjson.com/docs/users):

- `GET /users?limit=12&skip=0` — paginated list
- `GET /users/search?q=Emily&limit=12&skip=0` — search with pagination
