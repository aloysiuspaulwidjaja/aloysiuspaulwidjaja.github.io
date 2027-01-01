import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LightboxProvider } from './context/LightboxContext'
import { Lightbox } from './components/Lightbox'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { CreepTesterPage } from './pages/CreepTesterPage'
import { HotEmbossingPage } from './pages/HotEmbossingPage'
import { LevityPage } from './pages/LevityPage'
import { FlakeMetrologyPage } from './pages/FlakeMetrologyPage'
import { EvBatteryFeaPage } from './pages/EvBatteryFeaPage'
import { ImecheHowPage } from './pages/ImecheHowPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <LightboxProvider>
        <div className="min-h-screen bg-[#FAFAFA] text-[#111827]">
          <ScrollToTop />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/creep-tester" element={<CreepTesterPage />} />
              <Route path="/hot-embossing" element={<HotEmbossingPage />} />
              <Route path="/levity" element={<LevityPage />} />
              <Route path="/flake-metrology" element={<FlakeMetrologyPage />} />
              <Route path="/ev-battery-fea" element={<EvBatteryFeaPage />} />
              <Route path="/imeche-how" element={<ImecheHowPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Lightbox />
        </div>
      </LightboxProvider>
    </HashRouter>
  )
}
