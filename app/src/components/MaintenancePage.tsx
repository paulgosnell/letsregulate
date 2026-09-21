import { Wrench } from 'lucide-react';
import { MAINTENANCE_MESSAGE } from '../lib/maintenance';

// This app has no client-side router (single-view SPA), so there is no
// literal "/maintenance route" to add. main.tsx renders this in place
// of <App /> instead, which keeps App.tsx's whole module tree (and
// every Supabase/Gemini call inside it) from ever loading.
export function MaintenancePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-cream">
      <div className="max-w-md w-full text-center card">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-lavender-light">
          <Wrench className="h-6 w-6 text-lavender-dark" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-semibold text-slate">System maintenance</h1>
        <p className="mt-3 text-slate">{MAINTENANCE_MESSAGE}</p>
        <p className="mt-2 text-sm text-slate-light">
          Your data is safe. Nothing is lost, it is just unavailable for a few hours.
        </p>
      </div>
    </main>
  );
}
