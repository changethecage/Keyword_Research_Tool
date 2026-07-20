import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import { AppShell } from '@/app/layout/AppShell';
import {
  defaultModule,
  moduleRegistry,
} from '@/app/registry/moduleRegistry';

/**
 * Root application component.
 *
 * Routing is generated from the module registry: each registered tool gets a
 * route, and unknown paths redirect to the default tool.
 */
export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={<Navigate to={defaultModule.route} replace />}
          />
          {moduleRegistry.map((module) => {
            const Page = module.component;
            return (
              <Route
                key={module.id}
                path={module.route}
                element={<Page />}
              />
            );
          })}
          <Route
            path="*"
            element={<Navigate to={defaultModule.route} replace />}
          />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
