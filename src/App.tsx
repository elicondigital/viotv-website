import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Launcher from './pages/Launcher'
import Remote from './pages/Remote'
import Download from './pages/Download'
import DocsLayout from './pages/docs/DocsLayout'
import { docPages } from './pages/docs/registry'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="launcher" element={<Launcher />} />
          <Route path="remote" element={<Remote />} />
          <Route path="download" element={<Download />} />
          <Route path="docs" element={<DocsLayout />}>
            <Route index element={<Navigate to={docPages[0].slug} replace />} />
            {docPages.map((p) => (
              <Route key={p.slug} path={p.slug} element={<p.Component />} />
            ))}
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
