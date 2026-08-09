import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2800,
          style: {
            borderRadius: '16px',
            background: 'rgba(10, 12, 18, 0.95)',
            color: '#f5f7fb',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          },
        }}
      />
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
