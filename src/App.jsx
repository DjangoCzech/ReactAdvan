import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import { useAppContext } from './context/AppContext.jsx'
import { ApiPage } from './pages/ApiPage.jsx'
import { ContextPage } from './pages/ContextPage.jsx'
import { HomePage } from './pages/HomePage.jsx'

function App() {
  const { theme } = useAppContext()
  const themeClass = theme === 'light' ? 'theme-light' : 'theme-dark'

  return (
    <div className={`app-shell ${themeClass}`}>
      <header className="header">
        <h1>React pokrocileji - mini lab</h1>
        <p>Jedna aplikace, vice temat: hooky, context, router i API.</p>
      </header>

      <nav className="nav">
        <NavLink to="/" end>
          useState + useEffect
        </NavLink>
        <NavLink to="/context">useContext</NavLink>
        <NavLink to="/api">Custom hook + API</NavLink>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/context" element={<ContextPage />} />
          <Route path="/api" element={<ApiPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
