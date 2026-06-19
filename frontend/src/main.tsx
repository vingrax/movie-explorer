import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.tsx'
import { ApiError } from './api/client.ts'
import { FavoritesProvider } from './context/FavoritesProvider.tsx'
import './index.css'

// Sensible query defaults: cache for a minute and don't refetch just because
// the window regained focus (noisy for a browse-style app). Retry once on
// transient errors, but never on a 4xx (e.g. a 404 detail page).
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 60_000,
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          return false
        }
        return failureCount < 1
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </FavoritesProvider>
    </QueryClientProvider>
  </StrictMode>,
)
