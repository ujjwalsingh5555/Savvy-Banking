# Savvy Banking Sidebar

React + TypeScript starter. Extract the ZIP, open this folder in VS Code, and run:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite. Dashboard and Customers are separate sample pages. The other sidebar links show placeholder headings.

- `src/components/Sidebar.tsx` renders the left menu.
- `src/components/Sidebar.css` controls colors, typography, and layout.
- `src/layouts/AdminLayout.tsx` is the common base. The selected page renders inside `<Outlet />`.
- `src/router/AppRouter.tsx` defines the parent and child routes.

To integrate into an existing React Router app, copy the sidebar, its CSS, menu data, and AdminLayout. Put your existing admin page routes inside `<Route element={<AdminLayout />}>` in your router. Keep a single BrowserRouter. Copy the font links from index.html into your app's index.html.
