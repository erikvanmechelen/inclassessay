import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AdminPage } from './pages/AdminPage'
import { ArchivePage } from './pages/ArchivePage'
import { GetStartedPage } from './pages/GetStartedPage'
import { HomePage } from './pages/HomePage'
import { MembershipPage } from './pages/MembershipPage'
import { ObservatoryPage } from './pages/ObservatoryPage'
import { ProfilePage } from './pages/ProfilePage'
import { StudioPage } from './pages/StudioPage'
import { TinkerPage } from './pages/TinkerPage'
import { WorldMapPage } from './pages/WorldMapPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/get-started" element={<GetStartedPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/studio/:questionId" element={<StudioPage />} />
        <Route path="/map" element={<WorldMapPage />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/observatory" element={<ObservatoryPage />} />
        <Route path="/tinker" element={<TinkerPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
