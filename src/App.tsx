import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Hero from './components/Hero'
import Ecosystem from './pages/Ecosystem'
import Economics from './pages/Economics'
import Developers from './pages/Developers'
import Governance from './pages/Governance'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Hero />} />
          <Route path="ecosystem" element={<Ecosystem />} />
          <Route path="economics" element={<Economics />} />
          <Route path="developers" element={<Developers />} />
          <Route path="governance" element={<Governance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
