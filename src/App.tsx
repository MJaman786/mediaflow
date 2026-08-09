import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MediaProvider, useMediaActivity } from 'media-react'
import { AppShell } from './app/components/AppShell'
import { DiscoverPage } from './app/pages/DiscoverPage'
import { VideosPage } from './app/pages/VideosPage'
import { ReelsPage } from './app/pages/ReelsPage'
import { NoMatchPage } from './app/pages/NoMatchPage'

const apiKey = import.meta.env.VITE_PEXELS_API_KEY ?? ''

function MediaChrome({ searchValue, onSearchChange }: { searchValue: string; onSearchChange: (value: string) => void }) {
  const activity = useMediaActivity()

  return (
    <AppShell
      title="Media Atlas"
      subtitle="A headless media SDK ecosystem built around Pexels, with thin wrappers, pure UI primitives, and a polished web app."
      activity={{
        viewed: activity.viewed,
        downloaded: activity.downloaded,
        recentLabel: activity.events[0] ? `${activity.events[0].type} ${activity.events[0].kind}` : 'Live feed',
      }}
      searchValue={searchValue}
      onSearchChange={onSearchChange}
    >
      <Routes>
        <Route path="/" element={<DiscoverPage searchValue={searchValue} />} />
        <Route path="/videos" element={<VideosPage searchValue={searchValue} />} />
        <Route path="/reels" element={<ReelsPage searchValue={searchValue} />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NoMatchPage />} />
      </Routes>
    </AppShell>
  )
}

export default function App() {
  const [searchValue, setSearchValue] = useState('aurora')

  return (
    <BrowserRouter>
      <MediaProvider
        apiKey={apiKey}
        options={{
          cacheTimeMs: 60_000,
          defaultPageSize: 24,
        }}
      >
        <MediaChrome searchValue={searchValue} onSearchChange={setSearchValue} />
      </MediaProvider>
    </BrowserRouter>
  )
}
