import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import YouTubePage from './pages/YouTubePage'
import WebStorePage from './pages/WebStorePage'
import CombinedPage from './pages/CombinedPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/combined" replace />} />
        <Route path="/youtube" element={<YouTubePage />} />
        <Route path="/store" element={<WebStorePage />} />
        <Route path="/combined" element={<CombinedPage />} />
      </Route>
    </Routes>
  )
}

export default App
