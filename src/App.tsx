import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import useReveal from './hooks/useReveal'
import DitherBackground from './components/DitherBackground'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import ServicesPage from './pages/ServicesPage'
import TechStackPage from './pages/TechStackPage'
import FullStackArchitecturePage from './pages/FullStackArchitecturePage'
import FintechSystemsPage from './pages/FintechSystemsPage'
import HealthcarePlatformsPage from './pages/HealthcarePlatformsPage'
import AIIntegrationPage from './pages/AIIntegrationPage'
import TeamPage from './pages/TeamPage'
import ContactPage from './pages/ContactPage'
import YouExtractorCaseStudy from './pages/YouExtractorCaseStudy'
import GigoraNetworkPage from './pages/GigoraNetworkPage'
import DiscountClubCayman from './pages/DiscountClubCaymanCaseStudy'
import SparksVenturesPage from './pages/SparksVenturesPage'
import SparksEFPPage from './pages/SparksEFPPage'
import SparksFunnelPage from './pages/SparksFunnelPage'
import SsabhiPage from './pages/SsabhiPage'
import SadarPropertiesPage from './pages/SadarPropertiesPage'
import JapaCoachPage from './pages/JapaCoachPage'
import SentportalPage from './pages/SentportalPage'

export default function App() {
  const { pathname, hash } = useLocation()
  const navType = useNavigationType()
  useReveal(pathname)

  // Open each new page at the top (or at its #section), instead of keeping the old scroll position.
  // Back/forward (POP) is left alone so the browser can return you to where you were.
  useEffect(() => {
    if (navType === 'POP') return
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, navType])

  return (
    <>
    <DitherBackground />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/tech-stack" element={<TechStackPage />} />
      <Route path="/services/fullstackarchitecture" element={<FullStackArchitecturePage />} />
      <Route path="/services/fintechsystems" element={<FintechSystemsPage />} />
      <Route path="/services/healthcareplatforms" element={<HealthcarePlatformsPage />} />
      <Route path="/services/aiintegration" element={<AIIntegrationPage />} />
      <Route path="/about" element={<TeamPage />} />
      <Route path="/team" element={<Navigate to="/about" replace />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/work/youextractor" element={<YouExtractorCaseStudy />} />
      <Route path="/work/gigora-network" element={<GigoraNetworkPage />} />
      <Route path="/work/discount-club-cayman" element={<DiscountClubCayman />} />
      <Route path="/work/sparks-ventures" element={<SparksVenturesPage />} />
      <Route path="/work/sparks-efp" element={<SparksEFPPage />} />
      <Route path="/work/sparks-funnel" element={<SparksFunnelPage />} />
      <Route path="/work/ssabhi" element={<SsabhiPage />} />
      <Route path="/work/sadar-properties" element={<SadarPropertiesPage />} />
      <Route path="/work/japa-coach" element={<JapaCoachPage />} />
      <Route path="/work/sentportal" element={<SentportalPage />} />
    </Routes>
    </>
  )
}
