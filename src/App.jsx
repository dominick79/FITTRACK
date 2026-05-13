import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Button, Container } from 'react-bootstrap'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { IME_APLIKACIJE, RouteNames } from './constants'
import Home from './pages/Home'
import TreningPregled from './pages/treninzi/TreningPregled'
import TreningNovo from './pages/treninzi/TreningNovo'
import TreningPromjena from './pages/treninzi/TreningPromjena'

function Zaglavlje() {
  const navigate = useNavigate()

  return (
    <header className="app-header">
      <button className="brand-button" type="button" onClick={() => navigate(RouteNames.HOME)}>
        <span className="brand-mark">FT</span>
        <span>
          <span className="brand-title">{IME_APLIKACIJE}</span>
          <span className="brand-subtitle">Dnevnik treninga i forme</span>
        </span>
      </button>

      <div className="header-actions">
        <Button variant="outline-light" size="sm" onClick={() => navigate(RouteNames.TRENINZI)}>
          Pregled
        </Button>
        <Button variant="light" size="sm" onClick={() => navigate(RouteNames.TRENINZI_NOVO)}>
          + Novi trening
        </Button>
      </div>
    </header>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Container>
        <Zaglavlje />
      </Container>
      <Container className="app">
        <Routes>
          <Route path={RouteNames.HOME} element={<Home />} />
          <Route path={RouteNames.TRENINZI} element={<TreningPregled />} />
          <Route path={RouteNames.TRENINZI_NOVO} element={<TreningNovo />} />
          <Route path={RouteNames.TRENINZI_PROMJENA} element={<TreningPromjena />} />
        </Routes>
      </Container>
      <Container>
        <footer className="app-footer">
          &copy; {IME_APLIKACIJE} | Domagoj Kralj
        </footer>
      </Container>
    </div>
  )
}

export default App
