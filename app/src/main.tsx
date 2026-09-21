import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { MAINTENANCE_MODE } from './lib/maintenance';
import { MaintenancePage } from './components/MaintenancePage';

const root = createRoot(document.getElementById('root')!);

if (MAINTENANCE_MODE) {
  // Never statically import App.tsx while the database is down: App.tsx
  // and everything under it (ConversationUI, gemini-conversation.ts,
  // lib/supabase.ts) touches Supabase, and a static import would pull
  // that whole module tree into this bundle regardless of whether it
  // ever renders. The dynamic import in the branch below is the only
  // path that reaches it, so this branch never does.
  root.render(
    <StrictMode>
      <MaintenancePage />
    </StrictMode>
  );
} else {
  import('./App.tsx').then(({ default: App }) => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
}
