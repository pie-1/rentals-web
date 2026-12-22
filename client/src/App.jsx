import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false },
  },
});

function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="container-x flex min-h-[80vh] flex-col justify-center py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-500">
          Nepal's modern rental platform
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-ink-900 sm:text-6xl">
          Your Ride. Your Route. Your Nepal.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-600">
          Rent motorcycles, scooters, and bicycles near you — transparent NPR pricing, verified owners, easy pickup.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/vehicles" className="btn-accent px-6 py-3 text-base">
            Browse Vehicles
          </Link>
          <Link to="/become-owner" className="btn-outline px-6 py-3 text-base">
            Become an Owner
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <Toaster position="top-right" />
      </BrowserRouter>
    </QueryClientProvider>
  );
}